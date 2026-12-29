import { s as sanitize_props, a as spread_props, b as slot, c as attr, e as escape_html, f as ensure_array_like, i as attr_class, g as derived } from "../../chunks/index.js";
import { p as page } from "../../chunks/index2.js";
import { I as Icon, c as cnf, S as Settings } from "../../chunks/settings.js";
function Book_open($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "M12 7v14" }],
    [
      "path",
      {
        "d": "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "book-open" },
    $$sanitized_props,
    {
      /**
       * @component @name BookOpen
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgN3YxNCIgLz4KICA8cGF0aCBkPSJNMyAxOGExIDEgMCAwIDEtMS0xVjRhMSAxIDAgMCAxIDEtMWg1YTQgNCAwIDAgMSA0IDQgNCA0IDAgMCAxIDQtNGg1YTEgMSAwIDAgMSAxIDF2MTNhMSAxIDAgMCAxLTEgMWgtNmEzIDMgMCAwIDAtMyAzIDMgMyAwIDAgMC0zLTN6IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/book-open
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Logs($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "M3 5h1" }],
    ["path", { "d": "M3 12h1" }],
    ["path", { "d": "M3 19h1" }],
    ["path", { "d": "M8 5h1" }],
    ["path", { "d": "M8 12h1" }],
    ["path", { "d": "M8 19h1" }],
    ["path", { "d": "M13 5h8" }],
    ["path", { "d": "M13 12h8" }],
    ["path", { "d": "M13 19h8" }]
  ];
  Icon($$renderer, spread_props([
    { name: "logs" },
    $$sanitized_props,
    {
      /**
       * @component @name Logs
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMyA1aDEiIC8+CiAgPHBhdGggZD0iTTMgMTJoMSIgLz4KICA8cGF0aCBkPSJNMyAxOWgxIiAvPgogIDxwYXRoIGQ9Ik04IDVoMSIgLz4KICA8cGF0aCBkPSJNOCAxMmgxIiAvPgogIDxwYXRoIGQ9Ik04IDE5aDEiIC8+CiAgPHBhdGggZD0iTTEzIDVoOCIgLz4KICA8cGF0aCBkPSJNMTMgMTJoOCIgLz4KICA8cGF0aCBkPSJNMTMgMTloOCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/logs
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Moon($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "moon" },
    $$sanitized_props,
    {
      /**
       * @component @name Moon
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjAuOTg1IDEyLjQ4NmE5IDkgMCAxIDEtOS40NzMtOS40NzJjLjQwNS0uMDIyLjYxNy40Ni40MDIuODAzYTYgNiAwIDAgMCA4LjI2OCA4LjI2OGMuMzQ0LS4yMTUuODI1LS4wMDQuODAzLjQwMSIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/moon
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Panel_left_open($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "rect",
      { "width": "18", "height": "18", "x": "3", "y": "3", "rx": "2" }
    ],
    ["path", { "d": "M9 3v18" }],
    ["path", { "d": "m14 9 3 3-3 3" }]
  ];
  Icon($$renderer, spread_props([
    { name: "panel-left-open" },
    $$sanitized_props,
    {
      /**
       * @component @name PanelLeftOpen
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHg9IjMiIHk9IjMiIHJ4PSIyIiAvPgogIDxwYXRoIGQ9Ik05IDN2MTgiIC8+CiAgPHBhdGggZD0ibTE0IDkgMyAzLTMgMyIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/panel-left-open
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Sun_medium($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["circle", { "cx": "12", "cy": "12", "r": "4" }],
    ["path", { "d": "M12 3v1" }],
    ["path", { "d": "M12 20v1" }],
    ["path", { "d": "M3 12h1" }],
    ["path", { "d": "M20 12h1" }],
    ["path", { "d": "m18.364 5.636-.707.707" }],
    ["path", { "d": "m6.343 17.657-.707.707" }],
    ["path", { "d": "m5.636 5.636.707.707" }],
    ["path", { "d": "m17.657 17.657.707.707" }]
  ];
  Icon($$renderer, spread_props([
    { name: "sun-medium" },
    $$sanitized_props,
    {
      /**
       * @component @name SunMedium
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSI0IiAvPgogIDxwYXRoIGQ9Ik0xMiAzdjEiIC8+CiAgPHBhdGggZD0iTTEyIDIwdjEiIC8+CiAgPHBhdGggZD0iTTMgMTJoMSIgLz4KICA8cGF0aCBkPSJNMjAgMTJoMSIgLz4KICA8cGF0aCBkPSJtMTguMzY0IDUuNjM2LS43MDcuNzA3IiAvPgogIDxwYXRoIGQ9Im02LjM0MyAxNy42NTctLjcwNy43MDciIC8+CiAgPHBhdGggZD0ibTUuNjM2IDUuNjM2LjcwNy43MDciIC8+CiAgPHBhdGggZD0ibTE3LjY1NyAxNy42NTcuNzA3LjcwNyIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/sun-medium
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
const logo = "/_app/immutable/assets/new.DLpEW9OM.png";
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children } = $$props;
    let sidebarOpen = false;
    const routes = [
      { path: "#/", label: "Settings", icon: Settings },
      { path: "#/about", label: "About", icon: Book_open },
      { path: "#/logs", label: "Logs", icon: Logs }
    ];
    let currentRoute = derived(() => page.url.hash || "#/");
    function isActive(path, current) {
      if (path === "#/") return current === "#/" || current === "";
      return current === path || current.startsWith(`${path}/`);
    }
    let activeItem = derived(() => routes.find((route) => isActive(route.path, currentRoute())) ?? routes[0]);
    $$renderer2.push(`<div class="drawer drawer-open bg-base-100 h-screen w-full overflow-hidden"><input id="app-sidebar" type="checkbox" class="drawer-toggle"${attr("checked", sidebarOpen, true)}/> <div class="drawer-content flex h-screen min-w-0 flex-col overflow-hidden"><header class="bg-base-100/80 border-base-300 sticky top-0 z-40 flex h-12 shrink-0 items-center gap-3 border-b px-3 backdrop-blur-md select-none"><label for="app-sidebar"${attr("aria-label", "Expand sidebar")}${attr("title", "Expand sidebar")} class="btn btn-ghost btn-square btn-sm text-base-content/70 hover:text-base-content">`);
    {
      $$renderer2.push("<!--[-1-->");
      Panel_left_open($$renderer2, { class: "size-4.5" });
    }
    $$renderer2.push(`<!--]--></label> <div class="bg-base-300 h-4 w-px"></div> <div class="breadcrumbs"><ul><li>OwO-Command-Helper</li> <li>${escape_html(activeItem().label)}</li></ul></div> <label class="ml-auto swap swap-rotate"><input type="checkbox"${attr("checked", cnf.c.darkTheme, true)}/> `);
    Sun_medium($$renderer2, { class: "swap-on" });
    $$renderer2.push(`<!----> `);
    Moon($$renderer2, { class: "swap-off" });
    $$renderer2.push(`<!----></label></header> <main class="flex-1 overflow-y-auto pt-6 pr-6 pl-6">`);
    children($$renderer2);
    $$renderer2.push(`<!----></main></div> <aside class="drawer-side is-drawer-close:overflow-visible z-50"><label for="app-sidebar" aria-label="Close sidebar" class="drawer-overlay"></label> <div class="bg-base-200 border-base-300 is-drawer-close:w-14 is-drawer-open:w-52 flex min-h-full flex-col border-r transition-[width] duration-200 ease-out"><div class="border-base-300 is-drawer-close:justify-center is-drawer-close:px-0 flex h-12 shrink-0 items-center gap-2.5 border-b px-3 select-none"><img${attr("src", logo)} alt="OwO-Command-Helper logo" draggable="false" class="size-8 shrink-0 rounded-lg object-contain"/> <span class="is-drawer-close:hidden truncate text-sm font-semibold tracking-tight whitespace-nowrap">OwO Helper</span></div> <nav class="flex flex-1 flex-col gap-1 p-2" aria-label="Main navigation"><!--[-->`);
    const each_array = ensure_array_like(routes);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let item = each_array[$$index];
      const Icon2 = derived(() => item.icon);
      const active = derived(() => isActive(item.path, currentRoute()));
      $$renderer2.push(`<a${attr("href", item.path)}${attr("aria-current", active() ? "page" : void 0)}${attr("data-tip", item.label)}${attr_class(`is-drawer-close:tooltip is-drawer-close:tooltip-right is-drawer-close:justify-center is-drawer-close:px-0 flex h-10 items-center gap-3 rounded-lg px-2.5 text-sm font-medium transition-colors duration-150 ${active() ? "bg-primary/10 text-primary" : "text-base-content/70 hover:bg-base-300/70 hover:text-base-content"}`)}>`);
      if (Icon2()) {
        $$renderer2.push("<!--[-->");
        Icon2()($$renderer2, { class: "size-4.5 shrink-0" });
        $$renderer2.push("<!--]-->");
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push("<!--]-->");
      }
      $$renderer2.push(` <span class="is-drawer-close:hidden truncate whitespace-nowrap">${escape_html(item.label)}</span></a>`);
    }
    $$renderer2.push(`<!--]--></nav></div></aside></div>`);
  });
}
export {
  _layout as default
};
