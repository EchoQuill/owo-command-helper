<script lang="ts">
    import { cnf } from "$lib/cnf.svelte";

    let { content, alias = $bindable(""), priority = $bindable(0), availableAliases } = $props();
</script>

<div class="p-4">
    <div
        class="border-base-300 bg-base-200
                has-[input[type=checkbox]:checked]:bg-secondary/70
                has-[input[type=checkbox]:checked]:border-accent
                has-[input[type=checkbox]:checked]:text-secondary-content
                hover:bg-base-300
                hover:border-base-content/20
                flex min-w-full flex-col items-center justify-between gap-1 rounded-md border-2 p-4 transition-colors select-none"
    >
        <!-- Title -->
        <div class="flex items-center gap-1">
            <h3 class="text-lg font-medium">{content}</h3>
        </div>

        <!-- Configure alias -->
        <div class="flex w-full items-center justify-between gap-3">
            <label class="flex flex-1 flex-col gap-1 text-xs">
                <span class="opacity-80">Command Alias</span>
                <select
                    class="select select-neutral"
                    bind:value={alias}
                    onchange={() => cnf.save()}
                >
                    <option disabled selected>Select command alias</option>
					{#each availableAliases as alias}
						<option>{alias}</option>
					{/each}
                </select>
            </label>

            <label
                class="flex cursor-pointer flex-col items-center gap-1 text-xs"
            >
                <span class="opacity-80">Priority</span>
                <input
                    type="number"
                    step="1"
                    min="0"
                    max="50"
                    bind:value={priority}
                    onchange={() => cnf.save()}
                    class="input input-sm bg-base-100 text-base-content w-full"
                />
            </label>
        </div>
    </div>
</div>
