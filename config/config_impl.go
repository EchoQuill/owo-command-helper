package config

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"

	"github.com/EchoQuill/owo-command-helper/utils"
)

func configPath() (string, error) {
	/*
		`os.UserConfigDir()` returns folder for respective devices where applications may create their own subfolder for.
		We store our configs at `OwO-Command-Helper` folder.
	*/
	dir, err := os.UserConfigDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(dir, "OwO-Command-Helper", "settings.json"), nil
}

func FetchConfig() (*Config, error) {
	path, err := configPath()
	if err != nil {
		return nil, err
	}

	// Start with defaults so any missing fields keep sensible values
	cnf := DefaultConfig()

	file, err := os.Open(path)
	if errors.Is(err, os.ErrNotExist) {
		// First run: save the defaults and hand them back
		if err := Save(cnf); err != nil {
			return nil, err
		}
		utils.Log(utils.Info, "FetchConfig", fmt.Sprintf("Created new configuration at %s", path))

		return &cnf, nil
	}
	if err != nil {
		return nil, err
	}
	defer file.Close()

	if err := json.NewDecoder(file).Decode(&cnf); err != nil {
		return nil, err
	}

	return &cnf, nil
}

func (c *Config) FetchTheme() string {
	if c.DarkTheme {
		return "Dark"
	}
	return "Light"
}

func (c *Config) SetTheme(dark bool) {
	c.DarkTheme = dark
}

func DefaultConfig() Config {
	return Config{
		DarkTheme: true,
		Enabled:   false,
		Hotkey:    []string{"control", "shift"},
		Commands: CommandsStruct{
			Hunt: CommandItem{
				Cooldown: 15,
				Enabled:  true,
				Priority: 1,
				Alias:    "hunt",
			},
			Battle: CommandItem{
				Cooldown: 15,
				Enabled:  true,
				Priority: 2,
				Alias:    "battle",
			},
			Owo: CommandItem{
				Cooldown: 10,
				Enabled:  true,
				Priority: 3,
				Alias:    "owo",
			},
			Pray: CommandItem{
				Cooldown: 300,
				Enabled:  true,
				Priority: 4,
				Alias:    "pray",
			},
			Curse: CommandItem{
				Cooldown: 300,
				Enabled:  true,
				Priority: 5,
				Alias:    "curse",
			},
		},
	}
}

func Save(cfg Config) error {
	path, err := configPath()
	if err != nil {
		return err
	}

	// Create the app subfolder if it doesn't exist yet
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}

	data, err := json.MarshalIndent(cfg, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(path, data, 0o644)
}

func (c *Config) GetCommand(cmd string) (uint16, bool, uint16, string) {
	// Returns: cooldown, enabled, priority, alias
	switch cmd {
	case "hunt":
		return c.Commands.Hunt.Cooldown, c.Commands.Hunt.Enabled, c.Commands.Hunt.Priority, c.Commands.Hunt.Alias
	case "battle":
		return c.Commands.Battle.Cooldown, c.Commands.Battle.Enabled, c.Commands.Battle.Priority, c.Commands.Battle.Alias
	case "owo":
		return c.Commands.Owo.Cooldown, c.Commands.Owo.Enabled, c.Commands.Owo.Priority, c.Commands.Owo.Alias
	case "pray":
		return c.Commands.Pray.Cooldown, c.Commands.Pray.Enabled, c.Commands.Pray.Priority, c.Commands.Pray.Alias
	case "curse":
		return c.Commands.Curse.Cooldown, c.Commands.Curse.Enabled, c.Commands.Curse.Priority, c.Commands.Curse.Alias
	default:
		return 0, false, 0, ""
	}
}
