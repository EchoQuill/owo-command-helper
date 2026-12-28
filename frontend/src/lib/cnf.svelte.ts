// Stores configuration structure. Enables communication between UI and Backend

import { writable } from "svelte/store";
import { Events } from "@wailsio/runtime";
import {
    FetchConfig,
    UpdateConfig,
} from "@/bindings/github.com/EchoQuill/owo-command-helper/owoservice";

import type { Config } from "@/bindings/github.com/EchoQuill/owo-command-helper/config";

export const logs = writable("");

class Cnf {
    // https://svelte.dev/docs/svelte/bind is soo cool!

    c: Config = $state({} as Config);
    isLoaded: boolean = $state(false);
    /*cnf_snapshot: string = $derived.by(() => {
		const snap = JSON.stringify(this.c);
		console.log("changed by derive", snap);
		return snap;
	});*/

    constructor() {
        this.isLoaded = false;

        // Update config from Go backend
        Events.On("configUpdate", (data: any) => {
            Object.assign(this.c, data.data);
        });
    }

    async save() {
        if (this.isLoaded) {
            await UpdateConfig(this.c);
        }
    }

    async load() {
        const data = await FetchConfig();
        if (data) {
            Object.assign(this.c, data);
            this.isLoaded = true;
        }
    }
}

// check if state is actually needed here!!
export const cnf = $state(new Cnf());
type InstanceState = { index: number; state: string; user: string };
export let instanceStates = $state<Record<number, InstanceState>>({});
