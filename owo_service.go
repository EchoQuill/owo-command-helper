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
	owo.CnfLock.Lock()
	defer owo.CnfLock.Unlock()

	owo.Config.SetTheme(isDark)
}

func (owo *OwOService) Start() {
	utils.Log(utils.Info, "StartUp", "Starting up OwO-Command-Handler! :>")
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

func (owo *OwOService) GetAlias(cmdId string) []string {
	return utils.GetAlias(cmdId)
}

func (owo *OwOService) UpdateConfig(newCfg *config.Config) {
	// This function is triggered from Frontend only, so not syncing!!
	owo.CnfLock.Lock()
	defer owo.CnfLock.Unlock()
	owo.mu.Lock()
	defer owo.mu.Unlock()
	if owo.Config == nil {
		owo.Config = newCfg
	} else {
		// I am confused why I have to do this, coming from python :(
		// a note for me: check this again and figure out how pointers/addresses work in go again
		*owo.Config = *newCfg
	}

	if err := config.Save(*owo.Config); err != nil {
		utils.Log(utils.Error, "FetchConfig", fmt.Sprintf("save config failed: %v\n", err))
	}

}

func (owo *OwOService) FetchConfig() config.Config {
	owo.mu.Lock()
	defer owo.mu.Unlock()
	owo.CnfLock.Lock()
	defer owo.CnfLock.Unlock()
	if owo.Config == nil {
		var err error
		owo.Config, err = config.FetchConfig()
		if err != nil {
			utils.Log(utils.Error, "FetchConfig", fmt.Sprintf("fetch config failed: %v\n. Starting with default config", err))
			def := config.DefaultConfig()
			owo.Config = &def
		}
		return *owo.Config
	}

	return *owo.Config
}

func (owo *OwOService) SyncConfig() {
	// Un-implemented, implement later
	// We currently do not update config locally
	// However it would be good to consider future
	application.Get().Event.Emit("configUpdate", owo.Config)
}
