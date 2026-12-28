package utils

import (
	"maps"
	"slices"

	"golang.design/x/hotkey"
)

var KeyMap = map[string]hotkey.Key{
	/*
		This contains hot key map for frontend.
		https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/keyCode
		We convert these to lowercase before saving (as a good measure, we lowercase them via Go part aswell)
	*/
	// Space
	"space": hotkey.KeySpace,

	// Digits (e.code gives "Digit0"-"Digit9")
	"digit0": hotkey.Key0,
	"digit1": hotkey.Key1,
	"digit2": hotkey.Key2,
	"digit3": hotkey.Key3,
	"digit4": hotkey.Key4,
	"digit5": hotkey.Key5,
	"digit6": hotkey.Key6,
	"digit7": hotkey.Key7,
	"digit8": hotkey.Key8,
	"digit9": hotkey.Key9,

	// Letters (e.code gives "KeyA"-"KeyZ")
	"keya": hotkey.KeyA,
	"keyb": hotkey.KeyB,
	"keyc": hotkey.KeyC,
	"keyd": hotkey.KeyD,
	"keye": hotkey.KeyE,
	"keyf": hotkey.KeyF,
	"keyg": hotkey.KeyG,
	"keyh": hotkey.KeyH,
	"keyi": hotkey.KeyI,
	"keyj": hotkey.KeyJ,
	"keyk": hotkey.KeyK,
	"keyl": hotkey.KeyL,
	"keym": hotkey.KeyM,
	"keyn": hotkey.KeyN,
	"keyo": hotkey.KeyO,
	"keyp": hotkey.KeyP,
	"keyq": hotkey.KeyQ,
	"keyr": hotkey.KeyR,
	"keys": hotkey.KeyS,
	"keyt": hotkey.KeyT,
	"keyu": hotkey.KeyU,
	"keyv": hotkey.KeyV,
	"keyw": hotkey.KeyW,
	"keyx": hotkey.KeyX,
	"keyy": hotkey.KeyY,
	"keyz": hotkey.KeyZ,

	// Special keys
	"enter":  hotkey.KeyReturn,
	"escape": hotkey.KeyEscape,
	"delete": hotkey.KeyDelete,
	"tab":    hotkey.KeyTab,

	// Arrow keys : TASK: We atm remove `left` and `right`. Consider a proper fix!
	"arrowleft":  hotkey.KeyLeft,
	"arrowright": hotkey.KeyRight,
	"arrowup":    hotkey.KeyUp,
	"arrowdown":  hotkey.KeyDown,

	// Function keys
	"f1":  hotkey.KeyF1,
	"f2":  hotkey.KeyF2,
	"f3":  hotkey.KeyF3,
	"f4":  hotkey.KeyF4,
	"f5":  hotkey.KeyF5,
	"f6":  hotkey.KeyF6,
	"f7":  hotkey.KeyF7,
	"f8":  hotkey.KeyF8,
	"f9":  hotkey.KeyF9,
	"f10": hotkey.KeyF10,
	"f11": hotkey.KeyF11,
	"f12": hotkey.KeyF12,
	"f13": hotkey.KeyF13,
	"f14": hotkey.KeyF14,
	"f15": hotkey.KeyF15,
	"f16": hotkey.KeyF16,
	"f17": hotkey.KeyF17,
	"f18": hotkey.KeyF18,
	"f19": hotkey.KeyF19,
	"f20": hotkey.KeyF20,
}

var ModMap = map[string]hotkey.Modifier{
	"ctrl":  hotkey.ModCtrl,
	"shift": hotkey.ModShift,
	//"alt":   hotkey.ModAlt, - seems like alt is handled different per system, check!
}

var OneKeyOnly = slices.Collect(maps.Keys(KeyMap))
var ModsMap = slices.Collect(maps.Keys(ModMap))

var AllowedKeys = slices.Concat(
	OneKeyOnly,
	ModsMap,
)
