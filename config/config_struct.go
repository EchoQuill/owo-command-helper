package config

type Config struct {
	Enabled        bool                 `json:"enabled"`
	DarkTheme      bool                 `json:"darkTheme"`
	Hotkey         []string             `json:"hotkey"`
	Commands       CommandsStruct       `json:"commands"`
	CommandsConfig CommandsConfigStruct `json:"commandsConfigStruct"`
}

type CommandItem struct {
	Enabled  bool   `json:"enabled"`
	Cooldown uint16 `json:"cooldown"`
	Priority uint16 `json:"priority"`
	Alias    string `json:"alias"`
}

type CommandsStruct struct {
	Hunt   CommandItem `json:"hunt"`
	Battle CommandItem `json:"battle"`
	Owo    CommandItem `json:"owo"`
	Pray   CommandItem `json:"pray"`
	Curse  CommandItem `json:"curse"`
}

type CommandsConfigStruct struct {
	PrayId          string `json:"prayId"`
	CurseId         string `json:"curseId"`
	ShouldPrayPing  bool   `json:"shouldPrayPing"`
	ShouldCursePing bool   `json:"shouldCursePing"`
	IsPrayForOther  bool   `json:"isPrayForOther"`
	IsCurseForOther bool   `json:"isCurseForOther"`
}
