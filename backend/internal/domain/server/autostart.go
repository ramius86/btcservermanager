package server

import (
	"context"
	"errors"
	"fmt"
	"log"
	"sync"
	"time"
)

const (
	autostartAttempts = 3
	autostartPoll     = 10 * time.Second
	autostartBackoff  = 30 * time.Second
	autostartStagger  = 2 * time.Second

	// A server that keeps producing output is still booting, even past the
	// soft timeout: killing it would throw away minutes of mod loading and
	// restart from zero. After the soft timeout the restore gives up only
	// when the output has been silent for this long.
	autostartStall = 5 * time.Minute

	// Soft timeout: how long a server gets to answer A2S before the restore
	// starts watching for a stall. Hard timeout: the absolute cap, even while
	// the server is still logging.
	autostartServerTimeout     = 10 * time.Minute
	autostartServerHardTimeout = 45 * time.Minute

	// Reforger downloads its mods while starting, so it needs a much larger
	// window before the attempt counts as failed.
	autostartReforgerTimeout     = 60 * time.Minute
	autostartReforgerHardTimeout = 90 * time.Minute
)

// ServerRestoreFailureListener is called once, after the last attempt, when a
// server could not be restored at startup.
type ServerRestoreFailureListener func(serverID int64, serverName string, serverType Type, attempts int, lastErr error)

// autostartConfig keeps the timings injectable so tests do not sleep.
type autostartConfig struct {
	attempts    int
	poll        time.Duration
	backoff     time.Duration
	stagger     time.Duration
	stall       time.Duration
	timeout     func(Type) time.Duration
	hardTimeout func(Type) time.Duration
	sleep       func(context.Context, time.Duration) bool
}

func defaultAutostartConfig() autostartConfig {
	return autostartConfig{
		attempts:    autostartAttempts,
		poll:        autostartPoll,
		backoff:     autostartBackoff,
		stagger:     autostartStagger,
		stall:       autostartStall,
		timeout:     autostartTimeout,
		hardTimeout: autostartHardTimeout,
		sleep:       sleepContext,
	}
}

func autostartTimeout(t Type) time.Duration {
	if t == TypeReforger {
		return autostartReforgerTimeout
	}

	return autostartServerTimeout
}

func autostartHardTimeout(t Type) time.Duration {
	if t == TypeReforger {
		return autostartReforgerHardTimeout
	}

	return autostartServerHardTimeout
}

// sleepContext waits for d, returning false when the context ended first.
func sleepContext(ctx context.Context, d time.Duration) bool {
	timer := time.NewTimer(d)
	defer timer.Stop()

	select {
	case <-ctx.Done():
		return false
	case <-timer.C:
		return true
	}
}

// RestoreDesiredServers starts again the servers that were running before the
// manager stopped. It blocks until every attempt settled; main runs it in a
// goroutine. A server that keeps failing is left stopped and its intent is
// cleared, so the next restart does not try it again.
func (s *Service) RestoreDesiredServers(ctx context.Context) {
	ids, err := s.repo.GetDesiredRunningIDs(ctx)
	if err != nil {
		log.Printf("[Autostart] Failed to read the servers to restore: %v", err)
		return
	}

	if len(ids) == 0 {
		return
	}

	log.Printf("[Autostart] Restoring %d server(s)...", len(ids))

	cfg := defaultAutostartConfig()

	var (
		wg       sync.WaitGroup
		mu       sync.Mutex
		launched int
		restored int
	)

	for i, id := range ids {
		launched++
		wg.Add(1)

		go func(serverID int64) {
			defer wg.Done()

			if s.restoreServer(ctx, serverID, cfg) {
				mu.Lock()
				restored++
				mu.Unlock()
			}
		}(id)

		if i < len(ids)-1 && !cfg.sleep(ctx, cfg.stagger) {
			break
		}
	}

	wg.Wait()

	log.Printf("[Autostart] Finished: %d/%d server(s) started", restored, launched)
}

// restoreServer runs the attempts for one server and reports whether it came
// back. Every attempt starts the server and then waits for the game to answer
// its query: a live process alone is not enough.
func (s *Service) restoreServer(ctx context.Context, id int64, cfg autostartConfig) bool {
	srv, err := s.repo.GetServerByID(ctx, id)
	if err != nil {
		log.Printf("[Autostart] Cannot load server %d: %v", id, err)
		return false
	}

	name, serverType := autostartServerInfo(srv)
	timeout := cfg.timeout(serverType)
	hardTimeout := cfg.hardTimeout(serverType)
	gamePort, queryPort := autostartPorts(srv)

	// Arma 3 derives its query port from the game port and ignores
	// steamQueryPort since 1.22. A mismatched value means the A2S query can
	// never answer, and the restore would look like a slow start forever.
	if serverType == TypeArma3 && gamePort > 0 && queryPort != gamePort+1 {
		log.Printf("[Autostart] Warning: Arma 3 server %d uses A2S port %d, but Arma 3 answers only on game port+1 (%d)", id, queryPort, gamePort+1)
	}

	var lastErr error

	for attempt := 1; attempt <= cfg.attempts; attempt++ {
		if ctx.Err() != nil {
			return false
		}

		// A manual stop while we were waiting wins over the restore.
		wanted, err := s.repo.IsDesiredRunning(ctx, id)
		if err != nil {
			log.Printf("[Autostart] Cannot read the desired state of server %d: %v", id, err)
			return false
		}
		if !wanted {
			return false
		}

		if s.processManager.GetInstanceInfo(id) != nil {
			return true
		}

		if err := s.StartServer(ctx, id); err != nil {
			lastErr = err
		} else if s.waitUntilReady(ctx, id, timeout, hardTimeout, cfg) {
			log.Printf("[Autostart] Server %d (%s) is up", id, name)
			return true
		} else if info := s.processManager.GetInstanceInfo(id); info == nil {
			lastErr = errors.New("server exited during startup")
		} else {
			lastErr = queryTimeoutError(queryPort, info)

			// The process is alive but stuck: stop it so the next attempt can
			// claim its ports. Use the manager directly, so the desired state
			// stays set.
			if err := s.processManager.StopServer(ctx, id); err != nil {
				log.Printf("[Autostart] Failed to stop server %d before retrying: %v", id, err)
			}
		}

		if ctx.Err() != nil {
			return false
		}

		log.Printf("[Autostart] Server %d (%s) attempt %d/%d failed: %v", id, name, attempt, cfg.attempts, lastErr)

		if attempt < cfg.attempts && !cfg.sleep(ctx, cfg.backoff) {
			return false
		}
	}

	// The user may have stopped it while the attempts were running: in that
	// case there is nothing to report.
	wanted, err := s.repo.IsDesiredRunning(ctx, id)
	if err == nil && !wanted {
		return false
	}

	log.Printf("[Autostart] Giving up on server %d (%s) after %d attempts: %v", id, name, cfg.attempts, lastErr)

	if err := s.repo.SetDesiredRunning(ctx, id, false); err != nil {
		log.Printf("[Autostart] Failed to clear the desired state of server %d: %v", id, err)
	}

	s.notifyRestoreFailure(id, name, serverType, cfg.attempts, lastErr)

	return false
}

// waitUntilReady polls the instance until the game answers its A2S query. The
// scheduler refreshes the query data every 10 seconds.
//
// A non-empty map is accepted too, but it is not required: Arma 3 answers with
// an empty map while it waits for an admin to start a mission, and that is a
// correct running state. Requiring the map made the restore kill a healthy
// server three times and then report it as not answering.
//
// A server that is still writing logs is still booting. Once the soft timeout
// has passed it is kept alive until the output stops for cfg.stall, so a large
// mod set is not thrown away and reloaded from zero. hardTimeout is the cap.
func (s *Service) waitUntilReady(ctx context.Context, id int64, timeout, hardTimeout time.Duration, cfg autostartConfig) bool {
	started := time.Now()
	deadline := started.Add(timeout)
	hardDeadline := started.Add(hardTimeout)

	for {
		info := s.processManager.GetInstanceInfo(id)
		if info == nil {
			return false
		}

		if info.QueryAnswered || info.Map != "" {
			return true
		}

		now := time.Now()
		if !now.Before(hardDeadline) {
			return false
		}

		if !now.Before(deadline) && info.LastLogAt != nil && now.Sub(*info.LastLogAt) > cfg.stall {
			return false
		}

		if !cfg.sleep(ctx, cfg.poll) {
			return false
		}
	}
}

// queryTimeoutError tells the operator why the restore gave up: the A2S port
// and the last transport/parse error, not just "did not answer".
func queryTimeoutError(queryPort int, info *ServerInstanceInfo) error {
	if info != nil && info.LastQueryError != "" {
		return fmt.Errorf("no A2S reply on port %d before the timeout (last error: %s)", queryPort, info.LastQueryError)
	}

	return fmt.Errorf("no A2S reply on port %d before the timeout", queryPort)
}

// autostartPorts returns the game and A2S query ports of a server.
func autostartPorts(srv any) (gamePort, queryPort int) {
	switch v := srv.(type) {
	case *Arma3Server:
		return v.Port, v.QueryPort
	case *DayZServer:
		return v.Port, v.QueryPort
	case *ReforgerServer:
		return v.Port, v.QueryPort
	default:
		return 0, 0
	}
}

// autostartServerInfo returns the name and the type of a server.
func autostartServerInfo(srv any) (string, Type) {
	switch v := srv.(type) {
	case *Arma3Server:
		return v.Name, v.Type
	case *DayZServer:
		return v.Name, v.Type
	case *ReforgerServer:
		return v.Name, v.Type
	default:
		return "", ""
	}
}

func (s *Service) notifyRestoreFailure(id int64, name string, t Type, attempts int, lastErr error) {
	s.restoreFailureMu.RLock()
	listener := s.restoreFailureListener
	s.restoreFailureMu.RUnlock()

	if listener != nil {
		go listener(id, name, t, attempts, lastErr)
	}
}
