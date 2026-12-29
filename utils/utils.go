package utils

/*func RandomSleepTime(min uint16) time.Duration {
	seconds := min + rand.Float64()*(max-min)
	return time.Duration(seconds * float64(time.Second))
}
*/

var AliasMap = map[string][]string{
	"hunt":     {"hunt", "catch", "h"},
	"battle":   {"battle", "fight", "b"},
	"owo":      {"owo", "uwu"},
	"sac":      {"sac", "sacrifice", "essence", "sc"},
	"lottery":  {"lottery", "bet", "lotto"},
	"cookie":   {"cookie", "rep"},
	"shop":     {"shop", "market"},
	"use":      {"use", "equip"}, // consider gem only hotkey
	"lootbox":  {"lootbox", "lb"},
	"crate":    {"crate", "wc"},
	"coinflip": {"cf", "coinflip", "coin", "flip"},
	"slots":    {"s", "slots", "slot"},
	// No available aliases:
	"pray":  {"pray"},
	"curse": {"curse"},
}

func GetAlias(cmdId string) []string {
	// Gets alias slice (string) for given command id
	return AliasMap[cmdId]
}
