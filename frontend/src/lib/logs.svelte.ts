import { writable } from "svelte/store";
import { Events } from "@wailsio/runtime";

export const logs = writable("");

function getCurrentTime(): string {
    return new Date().toLocaleTimeString();
}

Events.On("log", (event) => {
    var data = event.data;
    var logType = data[0];
    var user = data[1];
    var msg = data[2];
    if (logType === "INF") {
        var type = "success";
    } else {
        var type = "error";
    }

    var msgHtml = `<div class="flex justify-between"><div><span class="text-${type}">[${logType}]</span>&nbsp;<span class="text-primary">${user}</span>&nbsp;<span>${msg}</span></div><div><span class="text-accent">[${getCurrentTime()}]</span></div></div>`;
    console.log("yay logg!");

    logs.update((current) => current + msgHtml);
});