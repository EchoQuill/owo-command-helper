<script lang="ts">
    import "./layout.css";
    import {
        Settings,
        PanelLeftOpen,
        PanelLeftClose,
        SunMedium,
        Moon,
        BookOpen,
        Logs,
        House
    } from "lucide-svelte";
    import { page } from "$app/state";
    import { onMount } from "svelte";

    let { children } = $props();
    let sidebarOpen = $state(false);

    import logo from "$lib/assets/new.png";
    import { cnf } from "$lib/cnf.svelte";

    $effect(() => {
		if (!cnf.c.darkTheme) {
            document.documentElement.dataset.theme = "light";
        } else {
            document.documentElement.dataset.theme = "dark";
        }
	});

    const routes = [
        { path: "#/", label: "Home", icon: House },
        { path: "#/settings", label: "Settings", icon: Settings},
        { path: "#/about", label: "About", icon: BookOpen },
        { path: "#/logs", label: "Logs", icon: Logs},
    ];

    // Reactive active route based on the URL hash
    let currentRoute = $derived(page.url.hash || "#/");

    function isActive(path: string, current: string): boolean {
        if (path === "#/") return current === "#/" || current === "";
        return current === path || current.startsWith(`${path}/`);
    }

    let activeItem = $derived(
        routes.find((route) => isActive(route.path, currentRoute)) ?? routes[0],
    );

    onMount(async () => {
		await cnf.load();
	});
</script>

<div class="drawer drawer-open bg-base-100 h-screen w-full overflow-hidden">
    <input
        id="app-sidebar"
        type="checkbox"
        class="drawer-toggle"
        bind:checked={sidebarOpen}
    />

    <!-- Main Content Column -->
    <div class="drawer-content flex h-screen min-w-0 flex-col overflow-hidden">
        <!-- Top Header Bar -->
        <header
            class="bg-base-100/80 border-base-300 sticky top-0 z-40 flex h-12 shrink-0 items-center gap-3 border-b px-3 backdrop-blur-md select-none"
        >
            <label
                for="app-sidebar"
                aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
                title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
                class="btn btn-ghost btn-square btn-sm text-base-content/70 hover:text-base-content"
            >
                {#if sidebarOpen}
                    <PanelLeftClose class="size-4.5" />
                {:else}
                    <PanelLeftOpen class="size-4.5" />
                {/if}
            </label>

            <!--This is a stright line -->
            <div class="bg-base-300 h-4 w-px"></div>

            <div class="breadcrumbs">
                <ul>
                    <li>OwO-Command-Helper</li>
                    <li>{activeItem.label}</li>
                </ul>
            </div>

            <!--Theme control-->
            <label class="ml-auto swap swap-rotate">
                <input type="checkbox" bind:checked={cnf.c.darkTheme} onchange={() => cnf.save()} />
                <SunMedium class="swap-on"/>
                <Moon class="swap-off"/>
            </label>
        </header>

        <!-- Scrollable Page View -->
        <main class="flex-1 overflow-y-auto pt-6 pr-6 pl-6">
            {@render children()}
        </main>
    </div>

    <!-- Collapsible Sidebar -->
    <aside class="drawer-side is-drawer-close:overflow-visible z-50">
        <label
            for="app-sidebar"
            aria-label="Close sidebar"
            class="drawer-overlay"
        ></label>
        <div
            class="bg-base-200 border-base-300 is-drawer-close:w-14 is-drawer-open:w-52 flex min-h-full flex-col border-r transition-[width] duration-200 ease-out"
        >
            <div
                class="border-base-300 is-drawer-close:justify-center is-drawer-close:px-0 flex h-12 shrink-0 items-center gap-2.5 border-b px-3 select-none"
            >
                <img
                    src={logo}
                    alt="OwO-Command-Helper logo"
                    draggable="false"
                    class="size-8 shrink-0 rounded-lg object-contain"
                />
                <span
                    class="is-drawer-close:hidden truncate text-sm font-semibold tracking-tight whitespace-nowrap"
                >
                    OwO Helper
                </span>
            </div>

            <!-- Navigation Links -->
            <nav
                class="flex flex-1 flex-col gap-1 p-2"
                aria-label="Main navigation"
            >
                {#each routes as item (item.path)}
                    {const Icon = $derived(item.icon)}
                    {const active = $derived(isActive(item.path, currentRoute))}
                    <a
                        href={item.path}
                        aria-current={active ? "page" : undefined}
                        data-tip={item.label}
                        class="is-drawer-close:tooltip is-drawer-close:tooltip-right is-drawer-close:justify-center is-drawer-close:px-0 flex h-10 items-center gap-3 rounded-lg px-2.5 text-sm font-medium transition-colors duration-150 {active
                            ? 'bg-primary/10 text-primary'
                            : 'text-base-content/70 hover:bg-base-300/70 hover:text-base-content'}"
                    >
                        <Icon class="size-4.5 shrink-0" />
                        <span
                            class="is-drawer-close:hidden truncate whitespace-nowrap"
                        >
                            {item.label}
                        </span>
                    </a>
                {/each}
            </nav>
        </div>
    </aside>
</div>
