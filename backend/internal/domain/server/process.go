package server

import (
	"btcservermanager/internal/fastdl"
	"bufio"
	"bytes"
	"context"
	"errors"
	"fmt"
	"io"
	"log"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"sync/atomic"
	"time"
)

type LogPayload struct {
	ServerID int64  `json:"server_id"`
	Message  string `json:"message"`
}

func (p LogPayload) GetServerID() int64 { return p.ServerID }

type ReforgerStatsPayload struct {
	ServerID int64            `json:"server_id"`
	Stats    *ReforgerStatDto `json:"stats"`
}

func (p ReforgerStatsPayload) GetServerID() int64 { return p.ServerID }

var bufferPool = sync.Pool{
	New: func() any {
		return new(bytes.Buffer)
	},
}

type ServerExitListener func(serverID int64, serverName string, serverType Type, isCrash bool, exitErr error)

type Process struct {
	serverID            int64
	serverName          string
	serverType          Type
	cmd                 *exec.Cmd
	info                *ServerInstanceInfo
	mu                  sync.RWMutex
	stopCh              chan struct{}
	port                int
	queryPort           int
	exited              bool
	stopping            bool
	fastDownloadEnabled bool
	stopFastDLSync      sync.Once

	// droppedLogLines counts lines discarded by startPipeScanning because the
	// log channel was full. They are reported to the log stream instead of
	// disappearing.
	droppedLogLines atomic.Int64

	// lastLogAt is the UnixNano of the last line received from the process.
	// The startup restore reads it to tell a slow boot from a stuck server
	// without taking the process lock for every log line.
	lastLogAt atomic.Int64
}

func (p *Process) IsAlive() bool {
	p.mu.RLock()
	defer p.mu.RUnlock()

	return !p.exited
}

type ProcessManager struct {
	processes       sync.Map // map[int64]*Process
	headlessClients sync.Map // map[int64][]*HeadlessClient
	hcMu            sync.Mutex
	startMu         sync.Mutex
	starting        map[int64]startReservation // guarded by startMu
	paths           PathProvider
	launcher        *Launcher
	debugMode       bool
	broadcasterMu   sync.RWMutex
	broadcaster     Broadcaster
	exitListenerMu  sync.RWMutex
	exitListener    ServerExitListener

	diskSpaceMu sync.RWMutex
	diskSpace   DiskSpaceProbe

	fastdlServer      *fastdl.Server
	fastdlActiveCount int
	fastdlPort        int
	fastdlDomain      string
	fastdlMu          sync.Mutex
}

type Broadcaster interface {
	Broadcast(eventType string, payload any)
}

func NewProcessManager(paths PathProvider, launcher *Launcher, debugMode bool) *ProcessManager {
	return &ProcessManager{
		paths:     paths,
		launcher:  launcher,
		debugMode: debugMode,
	}
}

func (m *ProcessManager) SetFastDLConfig(port int, domain string) {
	m.fastdlMu.Lock()
	defer m.fastdlMu.Unlock()
	m.fastdlPort = port
	m.fastdlDomain = domain
}

func (m *ProcessManager) SetBroadcaster(b Broadcaster) {
	m.broadcasterMu.Lock()
	defer m.broadcasterMu.Unlock()
	m.broadcaster = b
}

// DiskSpaceProbe reports the total and free bytes of the volume that holds the
// server installations. A zero total means the platform cannot report it.
type DiskSpaceProbe func() (total, free uint64)

// minFreeDiskBytes is the headroom required before a server is spawned. It is a
// floor that surfaces a full volume before the process fails halfway through
// writing logs and profiles, not an estimate of what the game files need.
const minFreeDiskBytes uint64 = 1 << 30

// gracefulStopTimeout is how long a single server gets to honour SIGINT before
// its process group is killed.
const gracefulStopTimeout = 30 * time.Second

// shutdownStopBudget bounds the whole stop performed by Stop(). Because the
// servers are stopped in parallel, the budget is also the total: docker only
// allows stop_grace_period before it SIGKILLs the container, and a sequential
// stop cost up to gracefulStopTimeout for every running instance, so two
// servers were already enough to be killed mid-write.
const shutdownStopBudget = gracefulStopTimeout

// SetDiskSpaceProbe installs the free-space check used before a start. Without a
// probe the check is skipped: refusing to start because the platform cannot
// report the volume would be worse than not checking at all.
func (m *ProcessManager) SetDiskSpaceProbe(probe DiskSpaceProbe) {
	m.diskSpaceMu.Lock()
	defer m.diskSpaceMu.Unlock()
	m.diskSpace = probe
}

func (m *ProcessManager) checkDiskSpace() error {
	m.diskSpaceMu.RLock()
	probe := m.diskSpace
	m.diskSpaceMu.RUnlock()

	if probe == nil {
		return nil
	}

	total, free := probe()
	if total == 0 {
		return nil
	}

	if free < minFreeDiskBytes {
		return fmt.Errorf("%w: %d MiB free, at least %d MiB required", ErrInsufficientDiskSpace, free>>20, minFreeDiskBytes>>20)
	}

	return nil
}

func (m *ProcessManager) SetExitListener(l ServerExitListener) {
	m.exitListenerMu.Lock()
	defer m.exitListenerMu.Unlock()
	m.exitListener = l
}

func (m *ProcessManager) emitStatus(id int64, alive bool) {
	m.broadcasterMu.RLock()
	b := m.broadcaster
	m.broadcasterMu.RUnlock()

	if b != nil {
		payload := map[string]any{
			"server_id": id,
			"alive":     alive,
		}

		if alive {
			if info := m.GetInstanceInfo(id); info != nil {
				payload["info"] = info
			}
		}

		b.Broadcast("server_status", payload)
	}
}

func (m *ProcessManager) UpdateQueryInfo(id int64, players int, mapName, mission string) {
	if val, ok := m.processes.Load(id); ok {
		p, okProc := val.(*Process)
		if !okProc {
			return
		}
		p.mu.Lock()

		if p.exited || p.stopping {
			p.mu.Unlock()
			return
		}

		// The reply itself is the liveness signal, whether or not it carries a
		// map: Arma 3 reports an empty map while it waits for an admin to start
		// a mission, and that is a correct running state.
		p.info.QueryAnswered = true
		p.info.LastQueryError = ""

		changed := p.info.Players != players || p.info.Map != mapName || p.info.Mission != mission

		if changed {
			p.info.Players = players
			p.info.Map = mapName
			p.info.Mission = mission
			p.mu.Unlock()
			m.emitStatus(id, true)
		} else {
			p.mu.Unlock()
		}
	}
}

// UpdateQueryFailure keeps the last A2S error for the server. It does not clear
// QueryAnswered: a server that answered once is up even if a later poll timed
// out, and the startup restore only needs to know whether it ever came up.
func (m *ProcessManager) UpdateQueryFailure(id int64, queryErr error) {
	if queryErr == nil {
		return
	}

	val, ok := m.processes.Load(id)
	if !ok {
		return
	}

	p, okProc := val.(*Process)
	if !okProc {
		return
	}

	p.mu.Lock()
	defer p.mu.Unlock()

	if p.exited || p.stopping {
		return
	}

	p.info.LastQueryError = queryErr.Error()
}

func (m *ProcessManager) StartServer(ctx context.Context, s any) error {
	id, name, t, maxPlayers, port, queryPort, err := m.parseServerInstance(s)
	if err != nil {
		return err
	}

	// A full volume fails the spawn halfway (log writes, profile locks, mod
	// links). Check before reserving anything, so a refusal costs nothing and
	// does not leave the ports claimed.
	if err := m.checkDiskSpace(); err != nil {
		return err
	}

	// Only the decision is serialized. Holding startMu for the whole start made
	// starting one server wait on another server's disk I/O, template rendering
	// and process spawn, and Lock() has no ctx to honour a cancelled request.
	if err := m.reserveStart(id, port, queryPort); err != nil {
		if errors.Is(err, ErrServerAlreadyRunning) {
			m.emitStatus(id, true)
		}

		return err
	}
	defer m.releaseStart(id)

	fastDLStarted := m.startFastDLIfNeeded(s)
	cleanupFastDLOnError := func() {
		if fastDLStarted {
			m.stopFastDLForServer()
		}
	}

	params, err := m.launcher.GetLaunchParameters(s)
	if err != nil {
		cleanupFastDLOnError()
		return err
	}

	logFilePath, err := m.prepareServerDirectories(t, id)
	if err != nil {
		cleanupFastDLOnError()
		return err
	}

	logFile, err := os.OpenFile(logFilePath, os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0o644)
	if err != nil {
		cleanupFastDLOnError()
		return fmt.Errorf("failed to open log file: %w", err)
	}

	executable := m.paths.GetServerExecutable(t)
	cmd := exec.Command(executable, params...)
	cmd.Dir = m.paths.GetServerPath(t)
	cmd.Env = ChildEnv()

	m.logStartMessage(id, t, executable, params)

	now := time.Now()
	p := &Process{
		serverID:   id,
		serverName: name,
		serverType: t,
		cmd:        cmd,
		info: &ServerInstanceInfo{
			StartedAt:      &now,
			MaxPlayers:     maxPlayers,
			CurrentLogFile: filepath.Base(logFilePath),
		},
		stopCh:              make(chan struct{}),
		port:                port,
		queryPort:           queryPort,
		fastDownloadEnabled: fastDLStarted,
	}
	p.lastLogAt.Store(now.UnixNano())

	// Capture logs for broadcasting and writing to file
	stdout, err := cmd.StdoutPipe()
	if err != nil {
		logFile.Close()
		cleanupFastDLOnError()
		return fmt.Errorf("failed to create stdout pipe: %w", err)
	}

	stderr, err := cmd.StderrPipe()
	if err != nil {
		logFile.Close()
		cleanupFastDLOnError()
		return fmt.Errorf("failed to create stderr pipe: %w", err)
	}

	logChan := make(chan *bytes.Buffer, 1000)
	m.startPipeScanning(stdout, stderr, logChan, &p.droppedLogLines)

	statsFile, isReforger, statIntervalMs := m.openStatsLogIfNeeded(s, params, logFilePath, logFile)

	logsDone := make(chan struct{})
	go func() {
		m.handleServerLogs(
			p,
			logChan,
			logFile,
			statsFile,
			isReforger,
			statIntervalMs,
		)
		close(logsDone)
	}()

	setProcessGroup(cmd)
	if err := cmd.Start(); err != nil {
		<-logsDone
		closeFiles(logFile, statsFile)
		cleanupFastDLOnError()
		return fmt.Errorf("failed to start process: %w", err)
	}

	m.processes.Store(id, p)
	m.emitStatus(id, true)

	m.handlePostWait(p, logsDone, logFile, statsFile)

	return nil
}

// startReservation is an in-flight start: it holds the server id and the ports
// it claims before any Process exists, so a concurrent start cannot slip through
// the duplicate and port checks in the gap between decision and spawn.
type startReservation struct {
	port      int
	queryPort int
}

func (m *ProcessManager) reserveStart(id int64, port, queryPort int) error {
	m.startMu.Lock()
	defer m.startMu.Unlock()

	if m.isServerAlreadyRunning(id) {
		return ErrServerAlreadyRunning
	}

	if _, inFlight := m.starting[id]; inFlight {
		return ErrServerAlreadyRunning
	}

	// Validate Ports
	if err := m.checkPortConflict(id, port, queryPort); err != nil {
		return err
	}

	// Ports of a start that is still in flight are taken as well: they are not
	// in m.processes yet, so checkPortConflict cannot see them.
	for otherID, res := range m.starting {
		if res.port == port || res.queryPort == port || res.port == queryPort || res.queryPort == queryPort {
			return fmt.Errorf("%w: ports %d or %d are already claimed by server ID %d starting now", ErrPortConflict, port, queryPort, otherID)
		}
	}

	if m.starting == nil {
		m.starting = make(map[int64]startReservation)
	}

	m.starting[id] = startReservation{port: port, queryPort: queryPort}

	return nil
}

func (m *ProcessManager) releaseStart(id int64) {
	m.startMu.Lock()
	delete(m.starting, id)
	m.startMu.Unlock()
}

func (m *ProcessManager) isServerAlreadyRunning(id int64) bool {
	if p, ok := m.processes.Load(id); ok {
		if proc, okProc := p.(*Process); okProc && proc.IsAlive() {
			return true
		}
	}
	return false
}

func (m *ProcessManager) startFastDLIfNeeded(s any) bool {
	a3, isArma3 := s.(*Arma3Server)
	if isArma3 && a3.FastDownloadEnabled {
		if err := m.startFastDLForServer(); err != nil {
			log.Printf("[ProcessManager] Warning: failed to start FastDL for server %d: %v", a3.ID, err)
			return false
		}
		return true
	}
	return false
}

func (m *ProcessManager) cleanupFastDL(p *Process) {
	if p == nil {
		return
	}
	p.stopFastDLSync.Do(func() {
		if p.fastDownloadEnabled {
			m.stopFastDLForServer()
		}
	})
}

func (m *ProcessManager) prepareServerDirectories(t Type, id int64) (string, error) {
	executable := m.paths.GetServerExecutable(t)
	if err := m.validateExecutable(executable); err != nil {
		return "", err
	}

	logFilePath := m.paths.GetServerLogFile(t, id)
	if err := os.MkdirAll(filepath.Dir(logFilePath), 0o755); err != nil {
		return "", fmt.Errorf("failed to create log directory: %w", err)
	}

	if t == TypeReforger {
		if err := m.ensureReforgerModsDir(); err != nil {
			return "", err
		}
	}

	return logFilePath, nil
}

func (m *ProcessManager) logStartMessage(id int64, t Type, executable string, params []string) {
	if m.debugMode {
		log.Printf("[ProcessManager] DEBUG: Executing: %s %s", executable, strings.Join(params, " "))
		log.Printf("[ProcessManager] DEBUG: Working Directory: %s", m.paths.GetServerPath(t))
	} else {
		log.Printf("[ProcessManager] Starting server ID %d: %s (Type: %v)", id, executable, t)
	}
}

func (m *ProcessManager) handlePostWait(p *Process, logsDone chan struct{}, logFile, statsFile *os.File) {
	go func() {
		err := p.cmd.Wait()

		select {
		case <-logsDone:
		case <-time.After(2 * time.Second):
		}

		// Stop FastDL deterministically for this server if active
		m.cleanupFastDL(p)

		// Stop Headless Clients
		m.stopHeadlessClients(p.serverID)

		closeFiles(logFile, statsFile)

		p.mu.Lock()
		wasStopping := p.stopping
		p.exited = true
		p.mu.Unlock()

		if wasStopping {
			log.Printf("[ProcessManager] Server ID %d (Type: %v) stopped by user", p.serverID, p.serverType)
		} else if err != nil {
			log.Printf("[ProcessManager] Server ID %d (Type: %v) exited with error: %v", p.serverID, p.serverType, err)
		} else {
			log.Printf("[ProcessManager] Server ID %d (Type: %v) exited normally (exit code 0)", p.serverID, p.serverType)
		}

		close(p.stopCh)
		m.emitStatus(p.serverID, false)

		if !wasStopping {
			m.exitListenerMu.RLock()
			listener := m.exitListener
			m.exitListenerMu.RUnlock()
			if listener != nil {
				isCrash := err != nil
				go listener(p.serverID, p.serverName, p.serverType, isCrash, err)
			}
		}

		// Pulizia dopo un delay (lascia tempo a GetInstanceInfo di rispondere correttamente)
		time.AfterFunc(5*time.Second, func() {
			if val, ok := m.processes.Load(p.serverID); ok && val == p {
				m.processes.Delete(p.serverID)
			}
		})
	}()
}

func closeFiles(mainLog, statsLog *os.File) {
	if mainLog != nil {
		_ = mainLog.Close()
	}
	if statsLog != nil && statsLog != mainLog {
		_ = statsLog.Close()
	}
}

func (m *ProcessManager) parseServerInstance(s any) (id int64, name string, t Type, maxPlayers, port, queryPort int, err error) {
	switch v := s.(type) {
	case *Arma3Server:
		return v.ID, v.Name, v.Type, v.MaxPlayers, v.Port, v.QueryPort, nil
	case *DayZServer:
		return v.ID, v.Name, v.Type, v.MaxPlayers, v.Port, v.QueryPort, nil
	case *ReforgerServer:
		return v.ID, v.Name, v.Type, v.MaxPlayers, v.Port, v.QueryPort, nil
	default:
		return 0, "", "", 0, 0, 0, errors.New("invalid server type for process manager")
	}
}

func (m *ProcessManager) checkPortConflict(id int64, port, queryPort int) error {
	var conflict error

	m.processes.Range(func(key, value any) bool {
		otherID, okID := key.(int64)
		otherProc, okProc := value.(*Process)
		if !okID || !okProc {
			return true
		}
		if otherID == id {
			return true
		}

		if otherProc.IsAlive() {
			portConflict := otherProc.port == port || otherProc.queryPort == port ||
				otherProc.port == queryPort || otherProc.queryPort == queryPort
			if portConflict {
				conflict = fmt.Errorf("%w: ports %d or %d are already in use by running server ID %d", ErrPortConflict, port, queryPort, otherID)
				return false
			}
		}

		return true
	})

	return conflict
}

func (m *ProcessManager) validateExecutable(executable string) error {
	info, err := os.Stat(executable)
	if err != nil {
		return fmt.Errorf("server executable not found at %s: %w", executable, err)
	}
	if runtime.GOOS != "windows" && info.Mode()&0o111 == 0 {
		return fmt.Errorf("server executable at %s is not executable (mode: %o)", executable, info.Mode())
	}
	return nil
}

func (m *ProcessManager) ensureReforgerModsDir() error {
	reforgerModsDir := filepath.Join(m.paths.GetModsBaseDir(), "reforger")
	if err := os.MkdirAll(reforgerModsDir, 0o755); err != nil {
		return fmt.Errorf("failed to create reforger mods directory: %w", err)
	}
	return nil
}

func (m *ProcessManager) startPipeScanning(stdout, stderr io.ReadCloser, logChan chan *bytes.Buffer, dropped *atomic.Int64) {
	go func() {
		var wg sync.WaitGroup
		wg.Add(2)

		scanPipe := func(r io.Reader) {
			defer wg.Done()
			const maxLineSize = 64 * 1024 // 64KB max per line to prevent unbounded memory growth
			scanner := bufio.NewScanner(r)
			scanner.Buffer(make([]byte, 4096), maxLineSize)
			for scanner.Scan() {
				b := scanner.Bytes()
				if len(b) > 0 {
					buf, ok := bufferPool.Get().(*bytes.Buffer)
					if !ok {
						buf = new(bytes.Buffer)
					}
					buf.Reset()
					buf.Write(b)
					select {
					case logChan <- buf:
					default:
						// Buffer full, drop to prevent backpressure on the game server
						// process. The count is reported later instead of losing the
						// fact silently.
						dropped.Add(1)
						bufferPool.Put(buf)
					}
				}
			}
			if err := scanner.Err(); err != nil {
				log.Printf("[ProcessManager] Error scanning pipe: %v", err)
			}
		}

		go scanPipe(stdout)
		go scanPipe(stderr)

		wg.Wait()
		close(logChan)
	}()
}

// statsLogPathFor derives the telemetry file next to the server log.
// Replacing the first ".log" in the whole path also rewrote directory names
// that happen to contain that sequence (e.g. "/data/logs.archive/...").
func statsLogPathFor(logFilePath string) string {
	ext := filepath.Ext(logFilePath)
	if ext == "" {
		return logFilePath + ".stats"
	}

	return strings.TrimSuffix(logFilePath, ext) + ".stats" + ext
}

func (m *ProcessManager) openStatsLogIfNeeded(s any, params []string, logFilePath string, logFile *os.File) (*os.File, bool, int) {
	rs, isReforger := s.(*ReforgerServer)
	if !isReforger {
		return nil, false, 20000
	}

	statIntervalMs := 20000

	if rs.LogStatsIntervalMs != nil && *rs.LogStatsIntervalMs > 0 {
		statIntervalMs = *rs.LogStatsIntervalMs
	}

	var hasLogStats bool
	if rs.LogStats {
		hasLogStats = true
	} else {
		for _, param := range params {
			if strings.EqualFold(param, "-logStats") {
				hasLogStats = true
				break
			}
		}
	}

	if !hasLogStats {
		return nil, true, statIntervalMs
	}

	statsLogPath := statsLogPathFor(logFilePath)
	statsFile, err := os.OpenFile(statsLogPath, os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0o644)
	if err != nil {
		log.Printf("[ProcessManager] Failed to open stats log, telemetry will be dropped: %v", err)
		// Returning the main log made handleReforgerLogLine treat every
		// telemetry sample as normal output and mix it into the server log.
		if devNull, devErr := os.OpenFile(os.DevNull, os.O_WRONLY, 0); devErr == nil {
			return devNull, true, statIntervalMs
		}
		return nil, true, statIntervalMs
	}

	return statsFile, true, statIntervalMs
}

func (m *ProcessManager) stopHeadlessClients(id int64) {
	m.hcMu.Lock()
	defer m.hcMu.Unlock()

	if val, ok := m.headlessClients.Load(id); ok {
		if hcs, ok := val.([]*HeadlessClient); ok {
			for _, hc := range hcs {
				_ = hc.Stop()
			}
		}

		m.headlessClients.Delete(id)
	}
}

// headlessContextErr reports the caller's cancellation before an operation that
// cannot be undone (spawning or killing a process). The request context
// deliberately does not own the client's lifetime: it is cancelled as soon as
// the HTTP response is written, while a headless client has to keep running.
// It only decides whether the operation is still wanted.
func headlessContextErr(ctx context.Context) error {
	if err := ctx.Err(); err != nil {
		return fmt.Errorf("headless client operation aborted: %w", err)
	}

	return nil
}

func (m *ProcessManager) AddHeadlessClient(ctx context.Context, s *Arma3Server) error {
	if err := headlessContextErr(ctx); err != nil {
		return err
	}

	p, ok := m.processes.Load(s.ID)
	if !ok {
		return ErrServerNotRunning
	}
	proc, okProc := p.(*Process)
	if !okProc || !proc.IsAlive() {
		return ErrServerNotRunning
	}

	m.hcMu.Lock()
	defer m.hcMu.Unlock()

	hcs := []*HeadlessClient{}
	if val, ok := m.headlessClients.Load(s.ID); ok {
		if existingHCs, ok := val.([]*HeadlessClient); ok {
			hcs = existingHCs
		}
	}

	nextID := len(hcs) + 1

	onExit := func(serverID int64, hcID int) {
		m.hcMu.Lock()
		defer m.hcMu.Unlock()

		val, ok := m.headlessClients.Load(serverID)
		if !ok {
			return
		}
		currHCs, okHCs := val.([]*HeadlessClient)
		if !okHCs {
			return
		}

		remaining := make([]*HeadlessClient, 0, len(currHCs))
		for _, client := range currHCs {
			if client.ID != hcID && client.IsAlive() {
				remaining = append(remaining, client)
			}
		}

		if len(remaining) > 0 {
			m.headlessClients.Store(serverID, remaining)
		} else {
			m.headlessClients.Delete(serverID)
		}

		if pVal, okPVal := m.processes.Load(serverID); okPVal {
			if pInst, okP := pVal.(*Process); okP {
				pInst.mu.Lock()
				pInst.info.HeadlessClientsCount = len(remaining)
				pInst.mu.Unlock()
				m.emitStatus(serverID, true)
			}
		}
	}

	// The lookup and the caller's mod resolution can take a while; if the
	// request was cancelled in the meantime, do not spawn a client nobody is
	// waiting for.
	if err := headlessContextErr(ctx); err != nil {
		return err
	}

	hc := NewHeadlessClient(nextID, s, m.paths, onExit)
	if err := hc.Start(m.launcher.additionalMods); err != nil {
		return err
	}

	hcs = append(hcs, hc)
	m.headlessClients.Store(s.ID, hcs)

	proc.mu.Lock()
	proc.info.HeadlessClientsCount = len(hcs)
	proc.mu.Unlock()

	m.emitStatus(s.ID, true)

	return nil
}

func (m *ProcessManager) RemoveHeadlessClient(ctx context.Context, id int64) error {
	if err := headlessContextErr(ctx); err != nil {
		return err
	}

	m.hcMu.Lock()
	defer m.hcMu.Unlock()

	val, ok := m.headlessClients.Load(id)
	if !ok {
		return errors.New("no headless clients running")
	}

	hcs, okHCs := val.([]*HeadlessClient)
	if !okHCs || len(hcs) == 0 {
		return errors.New("no headless clients running")
	}

	lastHC := hcs[len(hcs)-1]
	_ = lastHC.Stop()

	hcs = hcs[:len(hcs)-1]
	if len(hcs) > 0 {
		m.headlessClients.Store(id, hcs)
	} else {
		m.headlessClients.Delete(id)
	}

	if p, ok := m.processes.Load(id); ok {
		if proc, okProc := p.(*Process); okProc {
			proc.mu.Lock()
			proc.info.HeadlessClientsCount = len(hcs)
			proc.mu.Unlock()
			m.emitStatus(id, true)
		}
	}

	return nil
}

func (m *ProcessManager) StopServer(ctx context.Context, id int64) error {
	p, ok := m.processes.Load(id)
	if !ok {
		return nil
	}
	proc, okProc := p.(*Process)
	if !okProc {
		return nil
	}

	shouldStop, err := m.trySetStopping(proc, ctx)
	if err != nil || !shouldStop {
		return err
	}

	// FastDL Logic
	m.cleanupFastDL(proc)

	// Try graceful shutdown
	stopped, gracefulErr := m.gracefulShutdown(proc, ctx)
	if !stopped {
		// If graceful shutdown didn't stop the process (timed out, failed, or caller ctx expired),
		// escalate to killProcess to guarantee the process group is terminated and not left in limbo.
		if killErr := m.killProcess(proc); killErr != nil {
			log.Printf("[ProcessManager] killProcess failed for server ID %d: %v", id, killErr)
			return killErr
		}
	}

	// Wait for the cleanup goroutine to finish and close stopCh.
	select {
	case <-proc.stopCh:
		return nil
	case <-time.After(5 * time.Second):
		if gracefulErr != nil {
			return gracefulErr
		}
		if ctx.Err() != nil {
			return ctx.Err()
		}
		return errors.New("timed out waiting for process cleanup")
	}
}

func (m *ProcessManager) trySetStopping(proc *Process, ctx context.Context) (bool, error) {
	proc.mu.Lock()
	if proc.exited {
		proc.mu.Unlock()
		return false, nil
	}

	if proc.stopping {
		proc.mu.Unlock()
		// Already stopping, wait for it to finish
		select {
		case <-proc.stopCh:
			return false, nil
		case <-ctx.Done():
			return false, ctx.Err()
		}
	}

	proc.stopping = true
	proc.mu.Unlock()
	return true, nil
}

func (m *ProcessManager) gracefulShutdown(proc *Process, ctx context.Context) (bool, error) {
	if proc.cmd == nil || proc.cmd.Process == nil {
		return true, nil
	}
	// Try graceful shutdown (SIGINT/Interrupt)
	if err := proc.cmd.Process.Signal(os.Interrupt); err != nil {
		return false, err
	}

	// Wait for a bit
	select {
	case <-proc.stopCh:
		return true, nil
	case <-ctx.Done():
		return false, ctx.Err()
	case <-time.After(gracefulStopTimeout):
		// Fallback to Kill
		return false, nil
	}
}

func (m *ProcessManager) killProcess(proc *Process) error {
	if proc.cmd == nil || proc.cmd.Process == nil {
		return nil
	}
	if err := killProcessGroup(proc.cmd); err != nil {
		proc.mu.Lock()
		if !proc.exited {
			proc.stopping = false
		}
		proc.mu.Unlock()
		return err
	}
	return nil
}

func (m *ProcessManager) startFastDLForServer() error {
	m.fastdlMu.Lock()
	defer m.fastdlMu.Unlock()

	if m.fastdlServer == nil {
		// Serve directly from the mpmissions directory.
		// This ensures new .pbo files uploaded at runtime are immediately available
		// without requiring a server restart.
		mpmissionsDir := m.paths.GetScenariosBasePath()
		if err := os.MkdirAll(mpmissionsDir, 0o755); err != nil {
			return fmt.Errorf("failed to ensure mpmissions directory exists: %w", err)
		}

		srv := fastdl.NewServer(m.fastdlPort, mpmissionsDir)
		m.fastdlServer = srv

		// The server is captured instead of reading m.fastdlServer from the
		// goroutine: stopFastDLForServer clears that field, and reading it here
		// without the lock was a data race.
		go func() {
			if err := srv.Start(); err != nil {
				log.Printf("[ProcessManager] FastDL server error: %v", err)

				// The listener never came up (port already taken, permission
				// denied). Clearing it lets the next start retry instead of
				// keeping a dead server nothing can restart.
				m.fastdlMu.Lock()
				if m.fastdlServer == srv {
					m.fastdlServer = nil
				}
				m.fastdlMu.Unlock()
			}
		}()
	}

	// Counted only once the server exists. Incrementing before the error return
	// above leaked the counter by one forever: startFastDLIfNeeded then reported
	// the start as failed and nobody ever decremented it again, so the FastDL
	// listener was never stopped for the life of the process.
	m.fastdlActiveCount++

	return nil
}

func (m *ProcessManager) stopFastDLForServer() {
	m.fastdlMu.Lock()
	defer m.fastdlMu.Unlock()

	if m.fastdlActiveCount > 0 {
		m.fastdlActiveCount--
	}

	if m.fastdlActiveCount > 0 {
		return
	}

	if m.fastdlServer != nil {
		srv := m.fastdlServer
		m.fastdlServer = nil

		ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		_ = srv.Stop(ctx)
	}
}

// Stop terminates every running server.
//
// The servers are stopped in parallel over one shared budget: stopping them one
// after another cost up to gracefulStopTimeout each, so with two instances the
// container was SIGKILLed by docker before the loop was over. The shared
// context also gives every server the same deadline, so the last one does not
// silently lose its graceful window.
func (m *ProcessManager) Stop() {
	log.Println("[ProcessManager] Stopping all running servers...")

	ctx, cancel := context.WithTimeout(context.Background(), shutdownStopBudget)
	defer cancel()

	var wg sync.WaitGroup

	m.processes.Range(func(key, _ any) bool {
		id, okID := key.(int64)
		if !okID {
			return true
		}

		wg.Add(1)

		go func(serverID int64) {
			defer wg.Done()

			if err := m.StopServer(ctx, serverID); err != nil {
				log.Printf("[ProcessManager] Failed to stop server ID %d: %v", serverID, err)
			}
		}(id)

		return true
	})

	wg.Wait()
}

func (m *ProcessManager) GetInstanceInfo(id int64) *ServerInstanceInfo {
	if p, ok := m.processes.Load(id); ok {
		if proc, okProc := p.(*Process); okProc && proc.IsAlive() {
			proc.mu.RLock()
			infoCopy := *proc.info
			proc.mu.RUnlock()

			infoCopy.Alive = true
			infoCopy.LastLogAt = proc.lastLogTime()

			return &infoCopy
		}
	}

	return nil
}

// lastLogTime returns the last output timestamp without taking the process
// lock: log lines arrive far more often than status reads.
func (p *Process) lastLogTime() *time.Time {
	nanos := p.lastLogAt.Load()
	if nanos == 0 {
		return nil
	}

	at := time.Unix(0, nanos)

	return &at
}

func (m *ProcessManager) GetAllRunningInstances() map[int64]*ServerInstanceInfo {
	instances := make(map[int64]*ServerInstanceInfo)
	m.processes.Range(func(key, value any) bool {
		id, okID := key.(int64)
		proc, okProc := value.(*Process)
		if okID && okProc && proc.IsAlive() {
			proc.mu.RLock()
			infoCopy := *proc.info
			proc.mu.RUnlock()
			infoCopy.LastLogAt = proc.lastLogTime()
			instances[id] = &infoCopy
		}
		return true
	})
	return instances
}

func (m *ProcessManager) GetServerLogFile(t Type, id int64) string {
	return m.paths.GetServerLogFile(t, id)
}

func (m *ProcessManager) handleServerLogs(p *Process, logChan <-chan *bytes.Buffer, mainLog, statsLog *os.File, isReforger bool, statIntervalMs int) {
	tracker := &reforgerTimeTracker{
		statInterval: time.Duration(statIntervalMs) * time.Millisecond,
	}

	for buf := range logChan {
		// Any output is progress: the startup restore uses this timestamp to
		// keep a slow-booting server alive instead of killing it at the soft
		// timeout.
		p.lastLogAt.Store(time.Now().UnixNano())

		m.broadcasterMu.RLock()
		b := m.broadcaster
		m.broadcasterMu.RUnlock()

		m.emitDroppedLogNotice(p, b, mainLog)

		bLine := buf.Bytes()
		// trim \r (scanner already strips \n)
		if len(bLine) > 0 && bLine[len(bLine)-1] == '\r' {
			bLine = bLine[:len(bLine)-1]
		}

		if isReforger {
			m.handleReforgerLogLine(p, bLine, b, mainLog, statsLog, tracker)
		} else {
			m.handleGenericLogLine(p, bLine, b, mainLog)
		}

		bufferPool.Put(buf)
	}

	// The last lines can be dropped while the pipes are closing, after which no
	// further line arrives to trigger the report.
	m.broadcasterMu.RLock()
	b := m.broadcaster
	m.broadcasterMu.RUnlock()
	m.emitDroppedLogNotice(p, b, mainLog)
}

// emitDroppedLogNotice reports lines that startPipeScanning had to discard.
// Dropping is deliberate (the game server must never block on log I/O), but a
// silently truncated log made the reader believe the server printed nothing else.
func (m *ProcessManager) emitDroppedLogNotice(p *Process, b Broadcaster, mainLog *os.File) {
	dropped := p.droppedLogLines.Swap(0)
	if dropped == 0 {
		return
	}

	message := fmt.Sprintf("[manager] %d log line(s) were dropped: output arrived faster than it could be persisted", dropped)
	if b != nil {
		b.Broadcast("server_log", LogPayload{ServerID: p.serverID, Message: message})
	}
	if mainLog != nil {
		_, _ = mainLog.WriteString(message + "\n")
	}
}

const reforgerTimeFormat = "2006-01-02 15:04:05"

type reforgerTimeTracker struct {
	lastTimestamp          time.Time
	lastFormattedTimestamp string
	lastUnix               int64
	lastStatTime           time.Time
	statInterval           time.Duration
}

func updateReforgerStatTracker(tracker *reforgerTimeTracker) string {
	now := time.Now()
	if tracker.lastStatTime.IsZero() {
		tracker.lastStatTime = now
		return now.Format(reforgerTimeFormat)
	}

	next := tracker.lastStatTime.Add(tracker.statInterval)

	if now.Sub(next) > 5*time.Minute {
		next = now.Add(-4 * time.Minute)
	}

	if next.After(now) {
		next = now
	}

	tracker.lastStatTime = next
	return next.Format(reforgerTimeFormat)
}

func updateReforgerTracker(tracker *reforgerTimeTracker) string {
	now := time.Now()
	if !now.After(tracker.lastTimestamp) {
		now = tracker.lastTimestamp.Add(time.Millisecond)
	}
	tracker.lastTimestamp = now

	unix := now.Unix()
	if unix != tracker.lastUnix {
		tracker.lastFormattedTimestamp = now.Format(reforgerTimeFormat)
		tracker.lastUnix = unix
	}
	return tracker.lastFormattedTimestamp
}

func (m *ProcessManager) broadcastReforgerStats(p *Process, stat *ReforgerStatDto, rawLine string, b Broadcaster) {
	if m.debugMode {
		log.Printf("[DEBUG-STATS] ParsedTime: %s | FPS: %.1f | Players: %d | Raw: %s", stat.Timestamp, stat.FPS, stat.Players, rawLine)
	}
	p.mu.Lock()
	p.info.LastReforgerStat = stat
	players := int(stat.Players)
	playersChanged := !p.exited && !p.stopping && p.info.Players != players
	if playersChanged {
		p.info.Players = players
	}
	p.mu.Unlock()

	if playersChanged {
		m.emitStatus(p.serverID, true)
	}

	if b != nil {
		b.Broadcast("reforger_stats", ReforgerStatsPayload{
			ServerID: p.serverID,
			Stats:    stat,
		})
	}
}

// isReforgerSpam detects the cyclic tick lines that Reforger emits around
// each telemetry sample. These carry no diagnostic value and would flood
// both the main log file and the WebSocket stream.
func isReforgerSpam(line []byte) bool {
	if !bytes.Contains(line, []byte("UpdateEntities")) && !bytes.Contains(line, []byte("Frame")) {
		return false
	}
	s := strings.ReplaceAll(string(bytes.TrimSpace(line)), " ", "")
	return s == "WORLD:UpdateEntities" || s == "WORLD:Frame"
}

func (m *ProcessManager) handleReforgerLogLine(p *Process, line []byte, b Broadcaster, mainLog, statsLog *os.File, tracker *reforgerTimeTracker) {
	if isReforgerSpam(line) {
		return
	}

	timestampStr := updateReforgerTracker(tracker)

	var stat *ReforgerStatDto
	isStatLine := false
	var lineStr string // lazily set once if the line is a stat line
	if bytes.Contains(line, []byte("FPS:")) && bytes.Contains(line, []byte("Mem:")) {
		lineStr = string(line) // single conversion — reused by both ParseReforgerStatLine and broadcastReforgerStats
		statTimestampStr := updateReforgerStatTracker(tracker)
		stat = ParseReforgerStatLine(statTimestampStr, lineStr)
		isStatLine = stat != nil
		if isStatLine {
			timestampStr = statTimestampStr
		}
	}

	if isStatLine {
		m.broadcastReforgerStats(p, stat, lineStr, b)
	}

	// Get buffer from pool to avoid allocation
	outBuf, ok := bufferPool.Get().(*bytes.Buffer)
	if !ok {
		outBuf = new(bytes.Buffer)
	}
	outBuf.Reset()
	outBuf.WriteString(timestampStr)
	outBuf.WriteString(": ")
	outBuf.Write(line)
	outBuf.WriteByte('\n')
	lineBytes := outBuf.Bytes()

	// Divert to stats log and SKIP broadcasting to main log if it's telemetry
	if isStatLine && statsLog != nil {
		_, _ = statsLog.Write(lineBytes)
	} else {
		// Broadcast to UI only if NOT a stat line
		if b != nil {
			b.Broadcast("server_log", LogPayload{
				ServerID: p.serverID,
				Message:  string(line),
			})
		}

		_, _ = mainLog.Write(lineBytes)
	}

	bufferPool.Put(outBuf)
}

func (m *ProcessManager) handleGenericLogLine(p *Process, line []byte, b Broadcaster, mainLog *os.File) {
	if b != nil {
		b.Broadcast("server_log", LogPayload{
			ServerID: p.serverID,
			Message:  string(line),
		})
	}

	// Use buffer pool even for generic logs to avoid line + "\n" allocation
	outBuf, ok := bufferPool.Get().(*bytes.Buffer)
	if !ok {
		outBuf = new(bytes.Buffer)
	}
	outBuf.Reset()
	outBuf.Write(line)
	outBuf.WriteByte('\n')

	_, _ = mainLog.Write(outBuf.Bytes())

	bufferPool.Put(outBuf)
}

// GetActiveLogFiles returns the log files of the servers that are currently
// running. info is read under the process lock, like every other reader of
// proc.info: reading it unlocked would turn into a data race the moment log
// rotation starts updating info.CurrentLogFile.
func (m *ProcessManager) GetActiveLogFiles() []string {
	var files []string
	m.processes.Range(func(_, value any) bool {
		proc, ok := value.(*Process)
		if !ok {
			return true
		}

		proc.mu.RLock()
		if !proc.exited && proc.info != nil && proc.info.CurrentLogFile != "" {
			files = append(files, proc.info.CurrentLogFile)
		}
		proc.mu.RUnlock()

		return true
	})
	return files
}
