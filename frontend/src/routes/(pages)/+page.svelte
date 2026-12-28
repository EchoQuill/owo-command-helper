<script lang="ts">
    import logo from "$lib/assets/main_logo_art.png";
    import {
        GetAllowedKeys,
        GetKeyMap,
    } from "@/bindings/github.com/EchoQuill/owo-command-helper/owoservice";
    import { cnf } from "$lib/cnf.svelte";
    import {
        Sparkles,
        HandHeart,
        Settings,
        Squirrel,
        Swords,
        Circle,
        Skull,
        RefreshCcw,
        Trash2,
    } from "lucide-svelte";

    let allowedKeys: string[] = $state([]);
    let oneKeyOnly: string[] = $state([]);

    onMount(async () => {
        allowedKeys = await GetAllowedKeys();
        oneKeyOnly = await GetKeyMap();
    });

    import Command from "$lib/components/Command.svelte";
    import { onMount } from "svelte";
    let commandKeys = $derived(Object.keys(cnf.c.commands));

    let enabledText = $derived(
        cnf.c.enabled
            ? "Enabled, click to disable"
            : "Disabled, Click to Enable",
    );

    const commandIcons = {
        hunt: { label: "Hunt", icon: Squirrel },
        battle: { label: "Battle", icon: Swords },
        owo: { label: "OwO", icon: Circle },
        pray: { label: "Pray", icon: HandHeart },
        curse: { label: "Curse", icon: Skull },
    };

    // Keyboard event tracker
    let keyboardPressedKeyList: string[] = $state([]);
    let keyboardPressedCodeList: string[] = $state([]);

    let isListeningKeyPresses = $state(false);

    function clear_key_presses() {
        keyboardPressedCodeList = [];
        keyboardPressedKeyList = [];
    }

    function remove_non_modifiers() {
        // Remove non-modifiers from slice before we add new key
        // x/hotkey only supports one key and multiple modifiers
        for (let i = keyboardPressedCodeList.length - 1; i >= 0; i--) {
            if (oneKeyOnly.includes(keyboardPressedCodeList[i])) {
                keyboardPressedCodeList.splice(i, 1);
                keyboardPressedKeyList.splice(i, 1);
            }
        }
    }

    function add_key_presses(event: KeyboardEvent) {
        if (!isListeningKeyPresses) return;

        let eventKeyCode = event.code.toLowerCase();

        if (
            eventKeyCode.startsWith("control") ||
            eventKeyCode.startsWith("shift") ||
            eventKeyCode.startsWith("alt")
        ) {
            eventKeyCode = eventKeyCode
                .replace("left", "")
                .replace("right", "");
        }

        // Normalize "control" -> "ctrl"; I hate it being "control" haha
        if (eventKeyCode === "control") eventKeyCode = "ctrl";

        if (!allowedKeys.includes(eventKeyCode)) {
            console.log("could not find ", eventKeyCode);
            return;
        }

        // Ignore duplicates
        if (keyboardPressedCodeList.includes(eventKeyCode)) return;

        // If the new key is a regular key (not a modifier), replace the old one
        if (oneKeyOnly.includes(eventKeyCode)) {
            remove_non_modifiers();
        }

        keyboardPressedKeyList.push(event.key);
        keyboardPressedCodeList.push(eventKeyCode);
    }

    async function save_key_combination() {
        console.log("saving...");
        isListeningKeyPresses = false;
        if (keyboardPressedKeyList) {
            cnf.c.hotkey = keyboardPressedCodeList;
        }
        clear_key_presses();
        await cnf.save();
    }

    function start_listening() {
        isListeningKeyPresses = true;
    }
</script>

<svelte:window onkeydown={add_key_presses} />

<div
    class="flex h-full items-center overflow-hidden overflow-y-scroll gap-3 flex-col scrollbar-thin"
>
    <!-- OwO Command Helper - Logo -->
    <img src={logo} alt="logo" class="max-h-lg max-w-lg object-contain" />
    <div class="card bg-base-100 max-w-150 shadow-sm">
        <div class="card-body bg-base-200 border border-base-300 rounded-sm">
            <h2 class="card-title text-tertiary">
                This Auto Hot Key Project is Special! <Sparkles />
            </h2>
            <p>
                Unlike normal hotkeys where you have one hotkey per command,
                this project has only one hotkey for all commands.
            </p>
            <p>
                The program automatically determines the right command to run
                based on the cooldown passed!
            </p>
            <p>
                How to use: Enable commands below, Use the default hot key,
                appropraite command will be pasted automatically!
            </p>
        </div>
    </div>

    <!-- Hot key and enable section -->
    <h2 class="text-3xl text-primary">Configuration:</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 w-full gap-6">
        <!--Command Listen State-->
        <div
            class="border-base-300 bg-base-200
                hover:bg-base-300
                hover:border-base-content/20
                has-[input[type=checkbox]:checked]:bg-secondary/70
                has-[input[type=checkbox]:checked]:border-accent
                has-[input[type=checkbox]:checked]:text-secondary-content
                flex min-w-full flex-col items-center justify-between gap-3 rounded-md border-2 p-4 transition-colors select-none"
        >
            <!-- Icon & Title -->
            <div class="flex items-center gap-1">
                <Sparkles class="h-10 w-10 opacity-80" />
                <h3 class="text-lg font-medium">Enable</h3>
            </div>

            <!-- Cooldown (float) & Enabled controls -->
            <label class="w-full cursor-pointer">
                <input
                    type="checkbox"
                    class="hidden"
                    bind:checked={cnf.c.enabled}
                    onchange={() => cnf.save()}
                />
                <div class="btn btn-neutral w-full gap-3">
                    {enabledText}
                </div>
            </label>
        </div>

        <!--Setup Hot key-->
        <div
            class="border-base-300 bg-base-200
                hover:bg-base-300
                hover:border-base-content/20
                flex min-w-full flex-col items-center justify-between gap-3 rounded-md border-2 p-4 transition-colors select-none"
        >
            <!-- Icon & Title -->
            <div class="flex items-center gap-1">
                <Settings class="h-10 w-10 opacity-80" />
                <h3 class="text-lg font-medium">Hotkey</h3>
            </div>

            {#if !isListeningKeyPresses}
                <div class="flex flex-wrap items-center gap-1">
                    {#each cnf.c.hotkey as key, i}
                        <span class="kbd kbd-lg">{key.replace("key", "")}</span>
                        {#if i < cnf.c.hotkey.length - 1}
                            <span>+</span>
                        {/if}
                    {/each}
                </div>
                <button
                    class="w-full btn btn-primary gap-3"
                    onclick={start_listening}
                >
                    Set Hot Key
                </button>
            {:else}
                <p>Current Hot Key:</p>
                <div class="flex flex-wrap">
                    {#each keyboardPressedKeyList as key}
                        <span class="kbd kbd-lg">{key}</span> +
                    {/each}
                    ...
                </div>
                <div class="grid grid-cols-5 gap-3">
                    <button
                        class="w-full btn btn-primary gap-3 col-span-3"
                        onclick={save_key_combination}
                    >
                        Confirm Hot Key Change
                    </button>
                    <button
                        class="w-full btn btn-warning gap-3 tooltip"
                        data-tip="Reset Chages"
                        onclick={clear_key_presses}
                    >
                        <RefreshCcw />
                    </button>
                    <button
                        class="w-full btn btn-error gap-3 tooltip"
                        data-tip="Cancel Changes"
                        onclick={start_listening}
                    >
                        <Trash2 />
                    </button>
                </div>
            {/if}
        </div>
    </div>

    <!-- Commands section -->
    <!--Any changes are saved automatically!-->
    <h2 class="text-3xl text-primary">Commands:</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 w-full">
        {#if cnf.isLoaded}
            {#each commandKeys as key}
                {const cmdData = $derived(commandIcons[key])}
                <Command
                    Icon={cmdData.icon}
                    content={key}
                    bind:checkbox_state={cnf.c.commands[key].enabled}
                    bind:cooldown={cnf.c.commands[key].cooldown}
                />
            {/each}
        {:else}
            loading.... Please wait!
        {/if}
    </div>
</div>
