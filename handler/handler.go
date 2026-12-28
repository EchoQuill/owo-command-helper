package handler

import (
	"container/heap"
	"fmt"
	"maps"
	"slices"
	"sync"
	"time"

	"github.com/EchoQuill/owo-command-helper/config"
)

var priorities = map[string]uint16{
	"hunt":   1,
	"battle": 1,
	"owo":    2,
	"pray":   3,
	"curse":  4,
}

var inQueue = map[string]bool{
	"hunt":   false,
	"battle": false,
	"owo":    false,
	"pray":   false,
	"curse":  false,
}

type Instance struct {
	Lock          sync.Mutex
	PriorityQueue *PriorityQueue
	Config        *config.Config
	// Command State
	SendableCommand    *Command
	isCommandAvailable bool
}

func (in *Instance) isLeftToQueue(cmd string) bool {
	in.Lock.Lock()
	defer in.Lock.Unlock()

	isInQueue := inQueue[cmd]
	_, enabled := in.Config.GetCommand(cmd)

	if !isInQueue && enabled {
		return true
	}

	return false
}

func (in *Instance) StartCommands() {
	// Setup a heap
	in.PriorityQueue = &PriorityQueue{}
	heap.Init(in.PriorityQueue)
	// Start loop
	for {
		// We wait till enabled, or we pause if enabled
		// TASK: MOVE THIS TO HOTKEY - IMPORTANT!
		if in.Config.Enabled {
			in.Lock.Lock()
			if in.PriorityQueue.Len() > 0 {
				cmd := heap.Pop(in.PriorityQueue).(*Command)
				cd, enabled := in.Config.GetCommand(cmd.CmdId)
				if enabled && cd > 0 {
					in.Lock.Unlock()
					in.SendAndMonitorCommand(cmd)
				} else {
					inQueue[cmd.CmdId] = false
					in.Lock.Unlock()
				}
			} else {
				in.Lock.Unlock()
			}
		}

		// initiate commands:
		in.InitiateCommands()
		time.Sleep(200 * time.Millisecond)
	}
}

func getCommandName(commandId string) string {
	// TASK: later we will let user customise command
	return fmt.Sprintf("owo %s", commandId)
}

func (in *Instance) QueueCommand(
	commandId string,
	usePrefix bool) {

	cmd := &Command{
		Priority: priorities[commandId],
		CmdName:  getCommandName(commandId),
		CmdId:    commandId,
		Done:     make(chan bool, 1),
	}

	cd, enabled := in.Config.GetCommand(commandId)
	if cd == 0 || !enabled {
		// If command is not enabled we return
		return
	}
	in.Lock.Lock()
	// Since we are going to add it after cooldown anyways, we don't
	// want `InitiateCommands` to run it
	inQueue[commandId] = true
	in.Lock.Unlock()

	go func() {
		time.Sleep(time.Duration(cd) * time.Second)
		in.Lock.Lock()
		cd, enabled := in.Config.GetCommand(commandId)

		// Ensure user does not change state in-between sleep
		if cd > 0 && enabled {
			heap.Push(in.PriorityQueue, cmd)
		} else {
			inQueue[commandId] = false
		}

		in.Lock.Unlock()
	}()
}

func (in *Instance) InitiateCommands() {
	// We will check if commands can be added to queue or whether any must be
	// removed from queue here

	in.Lock.Lock()
	cmds := slices.Collect(maps.Keys(inQueue))
	in.Lock.Unlock()
	for _, value := range cmds {
		canQueue := in.isLeftToQueue(value)
		if canQueue {
			in.QueueCommand(
				value,
				true,
			)
		}
	}
}

func (in *Instance) SendAndMonitorCommand(cmd *Command) {
	// We store the command and wait for responce
	in.Lock.Lock()
	in.SendableCommand = cmd
	in.isCommandAvailable = true
	in.Lock.Unlock()

	status := <-cmd.Done
	if status {
		// Command ran
		in.Lock.Lock()
		in.isCommandAvailable = false
		in.SendableCommand = nil
		inQueue[cmd.CmdId] = false
		in.Lock.Unlock()
	}
}

func (in *Instance) GetHeldCommand() *Command {
	// Returns currently queued item
	in.Lock.Lock()
	defer in.Lock.Unlock()

	if in.isCommandAvailable {
		cmd := in.SendableCommand
		in.isCommandAvailable = false
		in.SendableCommand = nil
		cmd.Done <- true
		return cmd
	}

	return nil
}
