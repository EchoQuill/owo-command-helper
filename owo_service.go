package main

import (
	"context"
	"fmt"
	"sync"

	"github.com/EchoQuill/owo-command-helper/config"
	"github.com/EchoQuill/owo-command-helper/handler"
	"github.com/EchoQuill/owo-command-helper/utils"
	"github.com/wailsapp/wails/v3/pkg/application"
)

type OwOService struct {
	ready    bool
	wg       *sync.WaitGroup
	mu       sync.Mutex
	CnfLock  sync.Mutex
	Config   *config.Config
	Ctx      context.Context
	Instance *handler.Instance
	Hook     *handler.Hook
}

func (owo *OwOService) Greet(name string) string {
	return "Hello " + name + "!"
}

func (owo *OwOService) SetTheme(isDark bool) {
	// Only two valid themes: `Light` and `Dark`
	owo.mu.Lock()
	defer owo.mu.Unlock()

	owo.Config.SetTheme(isDark)
}

func (owo *OwOService) Start() {
	// Fetch Config to ensure updated
	// This also gets called from frontend once, however safe to call once anyways
	owo.FetchConfig()

	// Set up instance
	owo.Instance = &handler.Instance{
		Config: owo.Config,
	}

	// Setup context
	owo.Ctx = context.Background()

	// Setup hook
	owo.Hook = &handler.Hook{
		Config:   owo.Config,
		Instance: owo.Instance,
		Ctx:      owo.Ctx,
	}

	// Initiate hook
	owo.Hook.Initialise()

	owo.Instance.StartCommands()
}

func (owo *OwOService) GetAllowedKeys() []string {
	return utils.AllowedKeys
}

func (owo *OwOService) GetKeyMap() []string {
	return utils.OneKeyOnly
}

func (d *OwOService) UpdateConfig(newCfg *config.Config) {
	// This function is triggered from Frontend only, so not syncing!!
	d.CnfLock.Lock()
	defer d.CnfLock.Unlock()
	d.mu.Lock()
	defer d.mu.Unlock()
	d.Config = newCfg

	config.Save(*d.Config)

}

func (d *OwOService) FetchConfig() config.Config {
	d.mu.Lock()
	defer d.mu.Unlock()
	if d.Config == nil {
		var err error
		d.Config, err = config.FetchConfig()
		if err != nil {
			fmt.Printf("fetch config failed: %v\n. Starting with default config", err)
			def := config.DefaultConfig()
			d.Config = &def
		}
		return *d.Config
	}

	return *d.Config
}

func (d *OwOService) SyncConfig() {
	// Un-implemented, implement later
	// We currently do not update config locally
	// However it would be good to consider future
	application.Get().Event.Emit("configUpdate", d.Config)
}
