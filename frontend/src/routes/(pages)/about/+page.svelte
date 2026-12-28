<script lang="ts">
    import { Browser } from '@wailsio/runtime';
</script>

<div class="flex h-full justify-center overflow-y-auto p-4 sm:p-6">
	<div class="card card-border bg-base-200 my-auto w-full max-w-2xl shadow-sm">
		<div class="card-body gap-5 p-6 sm:p-8">
			<h1 class="card-title text-primary justify-center text-center text-2xl font-bold tracking-tight">
				OwO Command Helper
			</h1>

			<div class="divider my-0"></div>

			<div class="text-base-content/90 space-y-4 text-base leading-relaxed">
				<p>
					OwO Command Helper is a project that servers as a more advanced alternative to traditional
					hotkeys. It can be difficult to get used to multiple hot keys mapped to every command.
				</p>

				<p>
					There are some projects like
					<button
						onclick={() => Browser.OpenURL("https://github.com/coopw1/owo")}
                        class="link link-primary"
					>https://github.com/coopw1/owo</button>
					that provides the ability to set timing, but I have not found any project that dynamically
					map one hot key to all command based on cooldown and priority.
				</p>
			</div>

			<div class="alert alert-soft alert-primary flex justify-center text-center text-sm leading-relaxed sm:text-base">
				<span>
					OwO Command Helper aims to be a project that enables players who play legitemately to send
					commands with ease.
				</span>
			</div>
            <div class="divider my-0"></div>
            <div>
                contact: @echoquill (discord)
            </div>
		</div>
	</div>
</div>