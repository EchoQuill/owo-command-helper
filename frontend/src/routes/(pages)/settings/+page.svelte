<script lang="ts">
    import { cnf } from "$lib/cnf.svelte";
    import CommandConfig from "$lib/components/CommandConfig.svelte";
    import { GetAlias } from "@/bindings/github.com/EchoQuill/owo-command-helper/owoservice";

    let commandKeys = $derived(Object.keys(cnf.c.commands));
    let aliasMap = $state<Record<string, string[]>>({});

    $effect(() => {
        if (!cnf.isLoaded) return;

        for (const key of commandKeys) {
            if (!aliasMap[key]) {
                GetAlias(key).then((list) => {
                    aliasMap[key] = list ?? [];
                });
            }
        }
    });
</script>

<div
    class="flex h-full items-center overflow-hidden overflow-y-scroll gap-3 flex-col scrollbar-thin"
>
    <h2 class="text-3xl text-primary">Command Configuration:</h2>
    <!-- Explanation -->
    <div class="card bg-base-100 max-w-150 shadow-sm">
        <div class="card-body bg-base-200 border border-base-300 rounded-sm">
            <p>
                <b>priorties</b>: the ones with shorter number gets priortised. Say hunt and battle has 1 and 2 priority respectively. Hunt gets send first when using hotkey, even if both hunt and battle are ready to send!
            </p>
            <p>
                <b>Command Alias</b> allows you to select which alias is to be used when sending command. For example <code class="bg-accent/20">owo hunt</code> and <code class="bg-accent/20">owo catch</code> does the same thing!
            </p>
        </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 w-full">
        {#if cnf.isLoaded}
            {#each commandKeys as key}
                <CommandConfig
                    content={key}
                    availableAliases={aliasMap[key] ?? []}
                    bind:priority={cnf.c.commands[key].priority}
                    bind:alias={cnf.c.commands[key].alias}
                />
            {/each}
        {:else}
            loading.... Please wait!
        {/if}
    </div>
</div>
