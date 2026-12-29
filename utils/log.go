package utils

import (
	"log"

	"github.com/wailsapp/wails/v3/pkg/application"
)

const (
	Info  string = "INF"
	Error string = "ERR"
)

const (
	colorReset  = "\x1b[0m"
	colorRed    = "\x1b[31m"
	colorPurple = "\x1b[35m"
)

func Log(logType string, context string, msg string) {
	switch logType {
	case Info:
		log.Printf("%sINF%s %s %s\n", colorPurple, colorReset, context, msg)

	case Error:
		log.Printf("%sERR%s %s %s\n", colorRed, colorReset, context, msg)
	}

	/*
		<div>
			<span class="text-success">INF</span>
			<span class="text-primary">System</span>
			<span>Logged in as user successfully!</span>
		</div>
	*/

	app := application.Get()
	if app != nil {
		app.Event.Emit("log", logType, context, msg)
	}
}
