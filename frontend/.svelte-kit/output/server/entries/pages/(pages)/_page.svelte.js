import { s as sanitize_props, a as spread_props, b as slot, e as escape_html, c as attr, d as bind_props, f as ensure_array_like, g as derived } from "../../../chunks/index.js";
import { I as Icon, c as cnf, S as Settings } from "../../../chunks/settings.js";
const logo = "/_app/immutable/assets/main_logo_art.F2-QnNXG.png";
function Circle($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [["circle", { "cx": "12", "cy": "12", "r": "10" }]];
  Icon($$renderer, spread_props([
    { name: "circle" },
    $$sanitized_props,
    {
      /**
       * @component @name Circle
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/circle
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
function Hand_heart($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      { "d": "M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" }
    ],
    [
      "path",
      {
        "d": "m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95"
      }
    ],
    ["path", { "d": "m2 15 6 6" }],
    [
      "path",
      {
        "d": "m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "hand-heart" },
    $$sanitized_props,
    {
      /**
       * @component @name HandHeart
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTEgMTRoMmEyIDIgMCAwIDAgMC00aC0zYy0uNiAwLTEuMS4yLTEuNC42TDMgMTYiIC8+CiAgPHBhdGggZD0ibTE0LjQ1IDEzLjM5IDUuMDUtNC42OTRDMjAuMTk2IDggMjEgNi44NSAyMSA1Ljc1YTIuNzUgMi43NSAwIDAgMC00Ljc5Ny0xLjgzNy4yNzYuMjc2IDAgMCAxLS40MDYgMEEyLjc1IDIuNzUgMCAwIDAgMTEgNS43NWMwIDEuMi44MDIgMi4yNDggMS41IDIuOTQ2TDE2IDExLjk1IiAvPgogIDxwYXRoIGQ9Im0yIDE1IDYgNiIgLz4KICA8cGF0aCBkPSJtNyAyMCAxLjYtMS40Yy4zLS40LjgtLjYgMS40LS42aDRjMS4xIDAgMi4xLS40IDIuOC0xLjJsNC42LTQuNGExIDEgMCAwIDAtMi43NS0yLjkxIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/hand-heart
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
function Skull($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "m12.5 17-.5-1-.5 1h1z" }],
    [
      "path",
      {
        "d": "M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"
      }
    ],
    ["circle", { "cx": "15", "cy": "12", "r": "1" }],
    ["circle", { "cx": "9", "cy": "12", "r": "1" }]
  ];
  Icon($$renderer, spread_props([
    { name: "skull" },
    $$sanitized_props,
    {
      /**
       * @component @name Skull
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTIuNSAxNy0uNS0xLS41IDFoMXoiIC8+CiAgPHBhdGggZD0iTTE1IDIyYTEgMSAwIDAgMCAxLTF2LTFhMiAyIDAgMCAwIDEuNTYtMy4yNSA4IDggMCAxIDAtMTEuMTIgMEEyIDIgMCAwIDAgOCAyMHYxYTEgMSAwIDAgMCAxIDF6IiAvPgogIDxjaXJjbGUgY3g9IjE1IiBjeT0iMTIiIHI9IjEiIC8+CiAgPGNpcmNsZSBjeD0iOSIgY3k9IjEyIiByPSIxIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/skull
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
function Sparkles($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"
      }
    ],
    ["path", { "d": "M20 2v4" }],
    ["path", { "d": "M22 4h-4" }],
    ["circle", { "cx": "4", "cy": "20", "r": "2" }]
  ];
  Icon($$renderer, spread_props([
    { name: "sparkles" },
    $$sanitized_props,
    {
      /**
       * @component @name Sparkles
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTEuMDE3IDIuODE0YTEgMSAwIDAgMSAxLjk2NiAwbDEuMDUxIDUuNTU4YTIgMiAwIDAgMCAxLjU5NCAxLjU5NGw1LjU1OCAxLjA1MWExIDEgMCAwIDEgMCAxLjk2NmwtNS41NTggMS4wNTFhMiAyIDAgMCAwLTEuNTk0IDEuNTk0bC0xLjA1MSA1LjU1OGExIDEgMCAwIDEtMS45NjYgMGwtMS4wNTEtNS41NThhMiAyIDAgMCAwLTEuNTk0LTEuNTk0bC01LjU1OC0xLjA1MWExIDEgMCAwIDEgMC0xLjk2Nmw1LjU1OC0xLjA1MWEyIDIgMCAwIDAgMS41OTQtMS41OTR6IiAvPgogIDxwYXRoIGQ9Ik0yMCAydjQiIC8+CiAgPHBhdGggZD0iTTIyIDRoLTQiIC8+CiAgPGNpcmNsZSBjeD0iNCIgY3k9IjIwIiByPSIyIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/sparkles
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
function Squirrel($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "M15.236 22a3 3 0 0 0-2.2-5" }],
    [
      "path",
      {
        "d": "M16 20a3 3 0 0 1 3-3h1a2 2 0 0 0 2-2v-2a4 4 0 0 0-4-4V4"
      }
    ],
    ["path", { "d": "M18 13h.01" }],
    [
      "path",
      {
        "d": "M18 6a4 4 0 0 0-4 4 7 7 0 0 0-7 7c0-5 4-5 4-10.5a4.5 4.5 0 1 0-9 0 2.5 2.5 0 0 0 5 0C7 10 3 11 3 17c0 2.8 2.2 5 5 5h10"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "squirrel" },
    $$sanitized_props,
    {
      /**
       * @component @name Squirrel
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTUuMjM2IDIyYTMgMyAwIDAgMC0yLjItNSIgLz4KICA8cGF0aCBkPSJNMTYgMjBhMyAzIDAgMCAxIDMtM2gxYTIgMiAwIDAgMCAyLTJ2LTJhNCA0IDAgMCAwLTQtNFY0IiAvPgogIDxwYXRoIGQ9Ik0xOCAxM2guMDEiIC8+CiAgPHBhdGggZD0iTTE4IDZhNCA0IDAgMCAwLTQgNCA3IDcgMCAwIDAtNyA3YzAtNSA0LTUgNC0xMC41YTQuNSA0LjUgMCAxIDAtOSAwIDIuNSAyLjUgMCAwIDAgNSAwQzcgMTAgMyAxMSAzIDE3YzAgMi44IDIuMiA1IDUgNWgxMCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/squirrel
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
function Swords($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["polyline", { "points": "14.5 17.5 3 6 3 3 6 3 17.5 14.5" }],
    ["line", { "x1": "13", "x2": "19", "y1": "19", "y2": "13" }],
    ["line", { "x1": "16", "x2": "20", "y1": "16", "y2": "20" }],
    ["line", { "x1": "19", "x2": "21", "y1": "21", "y2": "19" }],
    ["polyline", { "points": "14.5 6.5 18 3 21 3 21 6 17.5 9.5" }],
    ["line", { "x1": "5", "x2": "9", "y1": "14", "y2": "18" }],
    ["line", { "x1": "7", "x2": "4", "y1": "17", "y2": "20" }],
    ["line", { "x1": "3", "x2": "5", "y1": "19", "y2": "21" }]
  ];
  Icon($$renderer, spread_props([
    { name: "swords" },
    $$sanitized_props,
    {
      /**
       * @component @name Swords
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cG9seWxpbmUgcG9pbnRzPSIxNC41IDE3LjUgMyA2IDMgMyA2IDMgMTcuNSAxNC41IiAvPgogIDxsaW5lIHgxPSIxMyIgeDI9IjE5IiB5MT0iMTkiIHkyPSIxMyIgLz4KICA8bGluZSB4MT0iMTYiIHgyPSIyMCIgeTE9IjE2IiB5Mj0iMjAiIC8+CiAgPGxpbmUgeDE9IjE5IiB4Mj0iMjEiIHkxPSIyMSIgeTI9IjE5IiAvPgogIDxwb2x5bGluZSBwb2ludHM9IjE0LjUgNi41IDE4IDMgMjEgMyAyMSA2IDE3LjUgOS41IiAvPgogIDxsaW5lIHgxPSI1IiB4Mj0iOSIgeTE9IjE0IiB5Mj0iMTgiIC8+CiAgPGxpbmUgeDE9IjciIHgyPSI0IiB5MT0iMTciIHkyPSIyMCIgLz4KICA8bGluZSB4MT0iMyIgeDI9IjUiIHkxPSIxOSIgeTI9IjIxIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/swords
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
function Command($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { Icon: Icon2, content, checkbox_state = false, cooldown = 0 } = $$props;
    $$renderer2.push(`<div class="p-4"><div class="border-base-300 bg-base-200 has-[input[type=checkbox]:checked]:bg-secondary/70 has-[input[type=checkbox]:checked]:border-accent has-[input[type=checkbox]:checked]:text-secondary-content hover:bg-base-300 hover:border-base-content/20 flex min-w-full flex-col items-center justify-between gap-1 rounded-md border-2 p-4 transition-colors select-none"><div class="flex items-center gap-1">`);
    if (Icon2) {
      $$renderer2.push("<!--[-->");
      Icon2($$renderer2, { class: "h-10 w-10 opacity-80" });
      $$renderer2.push("<!--]-->");
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push("<!--]-->");
    }
    $$renderer2.push(` <h3 class="text-lg font-medium">${escape_html(content)}</h3></div> <div class="flex w-full items-center justify-between gap-3"><label class="flex flex-1 flex-col gap-1 text-xs"><span class="opacity-80">Cooldown (s)</span> <input type="number" step="0.1" min="0"${attr("value", cooldown)} class="input input-sm bg-base-100 text-base-content w-full"/></label> <label class="flex cursor-pointer flex-col items-center gap-1 text-xs"><span class="opacity-80">Enabled</span> <input type="checkbox" class="checkbox checkbox-sm checkbox-accent"${attr("checked", checkbox_state, true)}/></label></div></div></div>`);
    bind_props($$props, { checkbox_state, cooldown });
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let commandKeys = derived(() => Object.keys(cnf.c.commands));
    let enabledText = derived(() => cnf.c.enabled ? "Enabled, click to disable" : "Disabled, Click to Enable");
    const commandIcons = {
      hunt: { label: "Hunt", icon: Squirrel },
      battle: { label: "Battle", icon: Swords },
      owo: { label: "OwO", icon: Circle },
      pray: { label: "Pray", icon: Hand_heart },
      curse: { label: "Curse", icon: Skull }
    };
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<div class="flex h-full items-center overflow-hidden overflow-y-scroll gap-3 flex-col scrollbar-thin"><img${attr("src", logo)} alt="logo" class="max-h-lg max-w-lg object-contain"/> <div class="card bg-base-100 max-w-150 shadow-sm"><div class="card-body bg-base-200 border border-base-300 rounded-sm"><h2 class="card-title text-tertiary">This Auto Hot Key Project is Special! `);
      Sparkles($$renderer3, {});
      $$renderer3.push(`<!----></h2> <p>Unlike normal hotkeys where you have one hotkey per command,
                this project has only one hotkey for all commands.</p> <p>The program automatically determines the right command to run
                based on the cooldown passed!</p> <p>How to use: Enable commands below, Use the default hot key,
                appropraite command will be pasted automatically!</p></div></div> <h2 class="text-3xl text-primary">Configuration:</h2> <div class="grid grid-cols-1 md:grid-cols-2 w-full gap-6"><div class="border-base-300 bg-base-200 hover:bg-base-300 hover:border-base-content/20 has-[input[type=checkbox]:checked]:bg-secondary/70 has-[input[type=checkbox]:checked]:border-accent has-[input[type=checkbox]:checked]:text-secondary-content flex min-w-full flex-col items-center justify-between gap-3 rounded-md border-2 p-4 transition-colors select-none"><div class="flex items-center gap-1">`);
      Sparkles($$renderer3, { class: "h-10 w-10 opacity-80" });
      $$renderer3.push(`<!----> <h3 class="text-lg font-medium">Enable</h3></div> <label class="w-full cursor-pointer"><input type="checkbox" class="hidden"${attr("checked", cnf.c.enabled, true)}/> <div class="btn btn-neutral w-full gap-3">${escape_html(enabledText())}</div></label></div> <div class="border-base-300 bg-base-200 hover:bg-base-300 hover:border-base-content/20 flex min-w-full flex-col items-center justify-between gap-3 rounded-md border-2 p-4 transition-colors select-none"><div class="flex items-center gap-1">`);
      Settings($$renderer3, { class: "h-10 w-10 opacity-80" });
      $$renderer3.push(`<!----> <h3 class="text-lg font-medium">Hotkey</h3></div> `);
      {
        $$renderer3.push(`<!--[0--><div class="flex flex-wrap items-center gap-1"><!--[-->`);
        const each_array = ensure_array_like(cnf.c.hotkey);
        for (let i = 0, $$length = each_array.length; i < $$length; i++) {
          let key = each_array[i];
          $$renderer3.push(`<span class="kbd kbd-lg">${escape_html(key.replace("key", ""))}</span> `);
          if (i < cnf.c.hotkey.length - 1) {
            $$renderer3.push(`<!--[0--><span>+</span>`);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]-->`);
        }
        $$renderer3.push(`<!--]--></div> <button class="w-full btn btn-primary gap-3">Set Hot Key</button>`);
      }
      $$renderer3.push(`<!--]--></div></div>  <h2 class="text-3xl text-primary">Commands:</h2> <div class="grid grid-cols-1 md:grid-cols-2 w-full">`);
      if (cnf.isLoaded) {
        $$renderer3.push(`<!--[0--><!--[-->`);
        const each_array_2 = ensure_array_like(commandKeys());
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let key = each_array_2[$$index_2];
          const cmdData = derived(() => commandIcons[key]);
          Command($$renderer3, {
            Icon: cmdData().icon,
            content: key,
            get checkbox_state() {
              return cnf.c.commands[key].enabled;
            },
            set checkbox_state($$value) {
              cnf.c.commands[key].enabled = $$value;
              $$settled = false;
            },
            get cooldown() {
              return cnf.c.commands[key].cooldown;
            },
            set cooldown($$value) {
              cnf.c.commands[key].cooldown = $$value;
              $$settled = false;
            }
          });
        }
        $$renderer3.push(`<!--]-->`);
      } else {
        $$renderer3.push(`<!--[-1-->loading.... Please wait!`);
      }
      $$renderer3.push(`<!--]--></div></div>`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
export {
  _page as default
};
