<script lang="ts">
	import { cnf } from "$lib/cnf.svelte";

	let {
		Icon,
		content,
		checkbox_state = $bindable(false),
		cooldown = $bindable(0)
	} = $props();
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
		<!-- Icon & Title -->
		<div class="flex items-center gap-1">
			<Icon class="h-10 w-10 opacity-80" />
			<h3 class="text-lg font-medium">{content}</h3>
		</div>

		<!-- Cooldown (float) & Enabled controls -->
		<div class="flex w-full items-center justify-between gap-3">
			<label class="flex flex-1 flex-col gap-1 text-xs">
				<span class="opacity-80">Cooldown (s)</span>
				<input
					type="number"
					step="0.1"
					min="0"
					bind:value={cooldown}
					onchange={() => cnf.save()}
					class="input input-sm bg-base-100 text-base-content w-full"
				/>
			</label>

			<label class="flex cursor-pointer flex-col items-center gap-1 text-xs">
				<span class="opacity-80">Enabled</span>
				<input
					type="checkbox"
					class="checkbox checkbox-sm checkbox-accent"
					bind:checked={checkbox_state}
					onchange={() => cnf.save()}
				/>
			</label>
		</div>
	</div>
</div>