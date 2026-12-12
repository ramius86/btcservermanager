package system

import (
	"btcservermanager/internal/domain/discordbot"
	"btcservermanager/internal/domain/logs"
	"btcservermanager/internal/domain/server"
	"btcservermanager/internal/domain/workshop"
	"context"
	"fmt"
	"log"
	"sync"
	"time"
)

type Scheduler struct {
	serverService      *server.Service
	workshopService    *workshop.Service
	systemService      *Service
	logManager         *logs.LogManager
	discordService     *discordbot.Service
	broadcaster        Broadcaster
	stopCh             chan struct{}
	stopOnce           sync.Once
	workshopIntervalMu sync.RWMutex
	workshopInterval   time.Duration
	workshopResetCh    chan time.Duration
}

type Broadcaster interface {
	Broadcast(eventType string, payload any)
}

type SchedulerDeps struct {
	ServerService   *server.Service
	WorkshopService *workshop.Service
	SystemService   *Service
	LogManager      *logs.LogManager
}

func NewScheduler(deps SchedulerDeps) *Scheduler {
	return &Scheduler{
		serverService:    deps.ServerService,
		workshopService:  deps.WorkshopService,
		systemService:    deps.SystemService,
		logManager:       deps.LogManager,
		stopCh:           make(chan struct{}),
		workshopInterval: 360 * time.Minute,
		workshopResetCh:  make(chan time.Duration, 10),
	}
}

func (s *Scheduler) SetBroadcaster(b Broadcaster) {
	s.broadcaster = b
}

func (s *Scheduler) SetDiscordService(svc *discordbot.Service) {
	s.discordService = svc
}

func (s *Scheduler) UpdateWorkshopInterval(minutes int) {
	if minutes < 5 {
		minutes = 5
	}
	d := time.Duration(minutes) * time.Minute
	s.workshopIntervalMu.Lock()
	s.workshopInterval = d
	s.workshopIntervalMu.Unlock()

	select {
	case s.workshopResetCh <- d:
	default:
	}
}

func (s *Scheduler) Stop() {
	s.stopOnce.Do(func() {
		close(s.stopCh)
	})
}

func (s *Scheduler) Start() {
	ctx := context.Background()
	if settings, err := s.systemService.GetAppSettings(ctx); err == nil && settings.ModUpdateCheckIntervalMinutes > 0 {
		// Same lock as UpdateWorkshopInterval/runWorkshopUpdate: the field is
		// read by a ticker goroutine, so it must not be written bare.
		s.workshopIntervalMu.Lock()
		s.workshopInterval = time.Duration(settings.ModUpdateCheckIntervalMinutes) * time.Minute
		s.workshopIntervalMu.Unlock()
	}

	go s.runLogCleanup()
	go s.runAutoRestartCheck()
	go s.runWorkshopUpdate()
	go s.runMetricsTicker()
	go s.runSourceQueryTicker()
	go s.runDiscordReminders()
}

func (s *Scheduler) runMetricsTicker() {
	tickerSys := time.NewTicker(2 * time.Second)

	defer tickerSys.Stop()

	for {
		select {
		case <-s.stopCh:
			return
		case <-tickerSys.C:
			if shouldCollectSystemInfo(s.broadcaster) {
				bgCtx := context.Background()
				info, err := s.systemService.GetSystemInfo(bgCtx)
				if err != nil {
					log.Printf("[Scheduler] Error getting system info: %v", err)
				} else {
					s.broadcaster.Broadcast("system_info", info)
				}
			}
		}
	}
}

// subscriberAwareBroadcaster is implemented by the WebSocket hub: it can say
// whether anybody is listening to a domain.
type subscriberAwareBroadcaster interface {
	HasSubscribers(domain string) bool
}

// shouldCollectSystemInfo decides whether a system_info sample is worth
// building and serialising. A broadcaster that cannot answer is treated like
// before (collect on every tick).
func shouldCollectSystemInfo(b Broadcaster) bool {
	if b == nil {
		return false
	}

	if aware, ok := b.(subscriberAwareBroadcaster); ok {
		return aware.HasSubscribers("system_info")
	}

	return true
}

func (s *Scheduler) runDiscordReminders() {
	ticker := time.NewTicker(15 * time.Minute)
	defer ticker.Stop()

	for {
		select {
		case <-s.stopCh:
			return
		case <-ticker.C:
			if s.discordService == nil {
				continue // bot not configured, skip silently
			}
			ctx := context.Background()
			settings, err := s.systemService.GetAppSettings(ctx)
			if err != nil || settings.DiscordReminderHours <= 0 {
				continue // disabled or error
			}
			if err := s.discordService.SendEventReminders(ctx, settings.DiscordReminderHours, settings.DiscordReminderMessage, settings.MemberRoleIDs); err != nil {
				log.Printf("[Scheduler] Discord reminder error: %v", err)
			}
		}
	}
}

func (s *Scheduler) runLogCleanup() {
	// Immediate run on start then every 24h
	s.cleanupLogs()

	ticker := time.NewTicker(24 * time.Hour)
	defer ticker.Stop()

	for {
		select {
		case <-s.stopCh:
			return
		case <-ticker.C:
			s.cleanupLogs()
		}
	}
}

func (s *Scheduler) cleanupLogs() {
	ctx := context.Background()
	settings, err := s.systemService.GetAppSettings(ctx)
	if err != nil {
		log.Printf("Failed to get app settings for log cleanup: %v", err)
		return
	}

	var activeLogs []string
	if s.serverService != nil {
		activeLogs = s.serverService.GetActiveLogFiles()
	}

	err = s.logManager.CleanLogs(ctx, settings.LogRetentionDays, settings.LogMaxTotalSizeMB, activeLogs...)
	if err != nil {
		log.Printf("Error cleaning logs: %v", err)
	}
}

func (s *Scheduler) runAutoRestartCheck() {
	ticker := time.NewTicker(1 * time.Minute)
	defer ticker.Stop()

	lastRestart := make(map[int64]string)

	for {
		select {
		case <-s.stopCh:
			return
		case <-ticker.C:
			bgCtx := context.Background()
			servers, err := s.serverService.GetAllServers(bgCtx)
			if err != nil {
				continue
			}

			nowTime := time.Now().Format("15:04")
			nowFull := time.Now().Format("2006-01-02 15:04")

			for _, srv := range servers {
				s.autoRestartSingleServer(bgCtx, srv, nowTime, nowFull, lastRestart)
			}
		}
	}
}

func getServerRestartConfig(srv any) (int64, bool, *string) {
	switch v := srv.(type) {
	case *server.Arma3Server:
		return v.ID, v.RestartAutomatically, v.AutomaticRestartTime
	case *server.DayZServer:
		return v.ID, v.RestartAutomatically, v.AutomaticRestartTime
	case *server.ReforgerServer:
		return v.ID, v.RestartAutomatically, v.AutomaticRestartTime
	default:
		return 0, false, nil
	}
}

func (s *Scheduler) autoRestartSingleServer(_ context.Context, srv any, nowTime, nowFull string, lastRestart map[int64]string) {
	id, autoRestart, restartTime := getServerRestartConfig(srv)
	if id == 0 {
		return
	}

	shouldRestart := autoRestart && restartTime != nil && *restartTime == nowTime && lastRestart[id] != nowFull
	if shouldRestart {
		lastRestart[id] = nowFull
		log.Printf("Auto-restarting server %d...", id)
		go func(serverID int64) {
			ctx, cancel := context.WithTimeout(context.Background(), 5*time.Minute)
			defer cancel()
			if err := s.serverService.RestartServer(ctx, serverID); err != nil {
				log.Printf("Auto-restart failed for server %d: %v", serverID, err)
			}
		}(id)
	}
}

func (s *Scheduler) runSourceQueryTicker() {
	ticker := time.NewTicker(10 * time.Second)
	defer ticker.Stop()

	for {
		select {
		case <-s.stopCh:
			return
		case <-ticker.C:
			s.queryGameServers()
		}
	}
}

func (s *Scheduler) queryGameServers() {
	bgCtx := context.Background()
	servers, err := s.serverService.GetAllServers(bgCtx)
	if err != nil {
		return
	}

	var wg sync.WaitGroup
	for _, srv := range servers {
		var id int64
		var queryPort int
		host := "127.0.0.1"

		switch v := srv.(type) {
		case *server.Arma3Server:
			id = v.ID
			queryPort = v.QueryPort
		case *server.DayZServer:
			id = v.ID
			queryPort = v.QueryPort
		case *server.ReforgerServer:
			id = v.ID
			queryPort = v.QueryPort
		default:
			continue
		}

		if queryPort == 0 {
			continue
		}

		if s.serverService.GetInstanceInfo(id) != nil {
			wg.Add(1)
			go func(serverID int64, qPort int) {
				defer wg.Done()
				addr := fmt.Sprintf("%s:%d", host, qPort)
				if qInfo, err := QueryServerInfo(addr); err == nil {
					s.serverService.UpdateQueryInfo(serverID, int(qInfo.Players), qInfo.Map, qInfo.Mission)
				} else {
					// Keep the failure on the instance: the startup restore
					// reports it when a server never answers. Logging here would
					// repeat the same timeout every 10 seconds.
					s.serverService.UpdateQueryFailure(serverID, err)
				}
			}(id, queryPort)
		}
	}
	wg.Wait()
}

func (s *Scheduler) runWorkshopUpdate() {
	s.workshopIntervalMu.RLock()
	interval := s.workshopInterval
	s.workshopIntervalMu.RUnlock()
	if interval <= 0 {
		interval = 360 * time.Minute
	}
	ticker := time.NewTicker(interval)
	defer ticker.Stop()

	for {
		select {
		case <-s.stopCh:
			return
		case newInterval := <-s.workshopResetCh:
			ticker.Reset(newInterval)
		case <-ticker.C:
			log.Println("Running workshop update cron...")

			bgCtx := context.Background()
			err := s.workshopService.UpdateAllMods(bgCtx)
			if err != nil {
				log.Printf("Failed to update workshop mods: %v", err)
			}
		}
	}
}
