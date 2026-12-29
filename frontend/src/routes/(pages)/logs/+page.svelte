<script lang="ts">
	import { untrack } from 'svelte';
	import { logs } from '$lib/logs.svelte';

	let scrollContainer: HTMLDivElement | undefined = $state();
	let isAtBottom = $state(true);

	function handleScroll() {
		if (!scrollContainer) return;
		const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
		isAtBottom = scrollHeight - scrollTop - clientHeight <= 50;
	}

	function scrollToBottom(behavior: ScrollBehavior = 'smooth') {
		if (!scrollContainer) return;
		scrollContainer.scrollTo({
			top: scrollContainer.scrollHeight,
			behavior
		});
	}

	$effect(() => {
		const count = $logs.length;

		untrack(() => {
			if (count > 0 && isAtBottom) {
				scrollToBottom('smooth');
			}
		});
	});
</script>

<div class="flex h-full min-h-0 justify-center p-4 sm:p-6">
	<div
		class="card card-border bg-base-200 my-auto h-full w-full max-w-2xl overflow-hidden shadow-sm"
	>
		<div class="card-title text-primary shrink-0 justify-center pt-6">
			Debug Logs
		</div>
		<div
			bind:this={scrollContainer}
			onscroll={handleScroll}
			class="card-body min-h-0 flex-1 gap-5 overflow-y-auto p-6 sm:p-8"
		>
			{@html $logs}
		</div>
	</div>
</div>