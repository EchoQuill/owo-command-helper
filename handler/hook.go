package handler

import (
	"context"
	"fmt"
	"runtime"
	"slices"
	"sync"
	"time"

	"github.com/EchoQuill/owo-command-helper/config"
	"github.com/EchoQuill/owo-command-helper/utils"
	"github.com/micmonay/keybd_event"
	"golang.design/x/clipboard"
	"golang.design/x/hotkey"
)

type Hook struct {
	Config         *config.Config
	Instance       *Instance
	Lock           sync.Mutex
	hotkeySnapshot []string
	hk             *hotkey.Hotkey
	kb             keybd_event.KeyBonding
	Ctx            context.Context
}

func (h *Hook) getModifierSlice() []hotkey.Modifier {
	modifierSlice := make([]hotkey.Modifier, 0, 10)
	for _, value := range h.Config.Hotkey {
		hotKeyCnf, ok := utils.ModMap[value]
		if ok {
			modifierSlice = append(modifierSlice, hotKeyCnf)
		}
	}
	return modifierSlice
}

func (h *Hook) getKey() (hotkey.Key, bool) {
	for _, value := range h.Config.Hotkey {
		if slices.Contains(utils.OneKeyOnly, value) {
			return utils.KeyMap[value], true
		}
	}
	return 0, false
}

func (h *Hook) RegisterHotKey() error {
	h.Lock.Lock()
	defer h.Lock.Unlock()

	h.revokeHotKey()
	modifierSlice := h.getModifierSlice()
	key, status := h.getKey()

	if !status {
		// Handle this properly later
		return nil
	}

	hk := hotkey.New(modifierSlice, key)
	if err := hk.Register(); err != nil {
		return err
	}

	h.hk = hk
	go h.listenForPress(h.hk)
	return nil
}

func (h *Hook) revokeHotKey() {
	if h.hk == nil {
		return
	}

	if err := h.hk.Unregister(); err != nil {
		utils.Log(utils.Error, "HotKey", fmt.Sprintf("failed to unregister hotkey:", err))
	}
	h.hk = nil
}

func (h *Hook) checkChange() {
	if !slices.Equal(h.hotkeySnapshot, h.Config.Hotkey) {
		utils.Log(utils.Info, "HotKey", "hotkey change detected")
		h.hotkeySnapshot = slices.Clone(h.Config.Hotkey)
		if err := h.RegisterHotKey(); err != nil {
			utils.Log(utils.Error, "HotKey", fmt.Sprintf("failed to register hotkey:", err))
		}
	}
}

// Call this once at startup
func (h *Hook) Initialise() error {
	// Setup clipboard
	if err := clipboard.Init(); err != nil {
		return err
	}

	// Setup keyboard
	kb, err := keybd_event.NewKeyBonding()
	if err != nil {
		return err
	}

	// Linux needs ~2s once for the virtual keyboard device to register
	if runtime.GOOS == "linux" {
		time.Sleep(2 * time.Second)
	}
	h.kb = kb

	h.hotkeySnapshot = slices.Clone(h.Config.Hotkey)
	if err := h.RegisterHotKey(); err != nil {
		return err
	}
	go h.watchHotKeyChange()

	return nil
}

func (h *Hook) watchHotKeyChange() {
	// This listens to hot key changes every 200ms
	for {
		h.checkChange()
		time.Sleep(200 * time.Millisecond)
	}
}

func (h *Hook) listenForPress(hk *hotkey.Hotkey) {
	for {
		// Wait until the key is released so held modifiers are less likely to collide
		_, ok := <-hk.Keyup()
		if !ok {
			return
		}

		if h.Config.Enabled {
			cmd := h.Instance.GetHeldCommand()
			if cmd == nil {
				utils.Log(utils.Info, "Hotkey", "No Commands with finished cooldowns available yet.")
				continue
			}

			if err := h.pasteText(cmd.CmdName); err != nil {
				utils.Log(utils.Error, "HotKey", fmt.Sprintf("paste failed:", err))
			}
		}
	}
}

func (h *Hook) pasteText(text string) error {
	// 1. Save whatever text was already copied
	prev, readErr := clipboard.Read(h.Ctx, clipboard.FmtText)

	// 2. Write the command and give the OS clipboard time to settle
	clipboard.Write(h.Ctx, clipboard.FmtText, []byte(text))
	time.Sleep(100 * time.Millisecond)

	// 3. Reset virtual keyboard state, then press/hold/release Ctrl+V
	h.kb.Clear()
	h.kb.SetKeys(keybd_event.VK_V)
	h.kb.HasCTRL(true)
	if err := h.kb.Press(); err != nil {
		return err
	}
	time.Sleep(30 * time.Millisecond)
	if err := h.kb.Release(); err != nil {
		return err
	}
	h.kb.Clear()
	utils.Log(utils.Info, "Hotkey", fmt.Sprintf("Send command %s", text))

	// 4. Give Discord time to read the clipboard before restoring old text
	time.Sleep(300 * time.Millisecond)

	if readErr == nil && len(prev) > 0 {
		clipboard.Write(h.Ctx, clipboard.FmtText, prev)
	}

	return nil
}
