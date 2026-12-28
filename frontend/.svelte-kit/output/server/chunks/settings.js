import { Create, Call, Events } from "@wailsio/runtime";
import { s as sanitize_props, a7 as rest_props, a8 as fallback, a9 as attributes, aa as clsx, f as ensure_array_like, ab as element, b as slot, d as bind_props, a as spread_props } from "./index.js";
class CommandItem {
  /**
   * Creates a new CommandItem instance.
   * @param {Partial<CommandItem>} [$$source = {}] - The source object to create the CommandItem.
   */
  constructor($$source = {}) {
    if (!("enabled" in $$source)) {
      this["enabled"] = false;
    }
    if (!("cooldown" in $$source)) {
      this["cooldown"] = 0;
    }
    Object.assign(this, $$source);
  }
  /**
   * Creates a new CommandItem instance from a string or object.
   * @param {any} [$$source = {}]
   * @returns {CommandItem}
   */
  static createFrom($$source = {}) {
    let $$parsedSource = typeof $$source === "string" ? JSON.parse($$source) : $$source;
    return new CommandItem(
      /** @type {Partial<CommandItem>} */
      $$parsedSource
    );
  }
}
class CommandsConfigStruct {
  /**
   * Creates a new CommandsConfigStruct instance.
   * @param {Partial<CommandsConfigStruct>} [$$source = {}] - The source object to create the CommandsConfigStruct.
   */
  constructor($$source = {}) {
    if (!("prayId" in $$source)) {
      this["prayId"] = "";
    }
    if (!("curseId" in $$source)) {
      this["curseId"] = "";
    }
    if (!("shouldPrayPing" in $$source)) {
      this["shouldPrayPing"] = false;
    }
    if (!("shouldCursePing" in $$source)) {
      this["shouldCursePing"] = false;
    }
    if (!("isPrayForOther" in $$source)) {
      this["isPrayForOther"] = false;
    }
    if (!("isCurseForOther" in $$source)) {
      this["isCurseForOther"] = false;
    }
    Object.assign(this, $$source);
  }
  /**
   * Creates a new CommandsConfigStruct instance from a string or object.
   * @param {any} [$$source = {}]
   * @returns {CommandsConfigStruct}
   */
  static createFrom($$source = {}) {
    let $$parsedSource = typeof $$source === "string" ? JSON.parse($$source) : $$source;
    return new CommandsConfigStruct(
      /** @type {Partial<CommandsConfigStruct>} */
      $$parsedSource
    );
  }
}
class CommandsStruct {
  /**
   * Creates a new CommandsStruct instance.
   * @param {Partial<CommandsStruct>} [$$source = {}] - The source object to create the CommandsStruct.
   */
  constructor($$source = {}) {
    if (!("hunt" in $$source)) {
      this["hunt"] = new CommandItem();
    }
    if (!("battle" in $$source)) {
      this["battle"] = new CommandItem();
    }
    if (!("owo" in $$source)) {
      this["owo"] = new CommandItem();
    }
    if (!("pray" in $$source)) {
      this["pray"] = new CommandItem();
    }
    if (!("curse" in $$source)) {
      this["curse"] = new CommandItem();
    }
    Object.assign(this, $$source);
  }
  /**
   * Creates a new CommandsStruct instance from a string or object.
   * @param {any} [$$source = {}]
   * @returns {CommandsStruct}
   */
  static createFrom($$source = {}) {
    const $$createField0_0 = $$createType0$1;
    const $$createField1_0 = $$createType0$1;
    const $$createField2_0 = $$createType0$1;
    const $$createField3_0 = $$createType0$1;
    const $$createField4_0 = $$createType0$1;
    let $$parsedSource = typeof $$source === "string" ? JSON.parse($$source) : $$source;
    if ("hunt" in $$parsedSource) {
      $$parsedSource["hunt"] = $$createField0_0($$parsedSource["hunt"]);
    }
    if ("battle" in $$parsedSource) {
      $$parsedSource["battle"] = $$createField1_0($$parsedSource["battle"]);
    }
    if ("owo" in $$parsedSource) {
      $$parsedSource["owo"] = $$createField2_0($$parsedSource["owo"]);
    }
    if ("pray" in $$parsedSource) {
      $$parsedSource["pray"] = $$createField3_0($$parsedSource["pray"]);
    }
    if ("curse" in $$parsedSource) {
      $$parsedSource["curse"] = $$createField4_0($$parsedSource["curse"]);
    }
    return new CommandsStruct(
      /** @type {Partial<CommandsStruct>} */
      $$parsedSource
    );
  }
}
class Config {
  /**
   * Creates a new Config instance.
   * @param {Partial<Config>} [$$source = {}] - The source object to create the Config.
   */
  constructor($$source = {}) {
    if (!("enabled" in $$source)) {
      this["enabled"] = false;
    }
    if (!("darkTheme" in $$source)) {
      this["darkTheme"] = false;
    }
    if (!("hotkey" in $$source)) {
      this["hotkey"] = [];
    }
    if (!("commands" in $$source)) {
      this["commands"] = new CommandsStruct();
    }
    if (!("commandsConfigStruct" in $$source)) {
      this["commandsConfigStruct"] = new CommandsConfigStruct();
    }
    Object.assign(this, $$source);
  }
  /**
   * Creates a new Config instance from a string or object.
   * @param {any} [$$source = {}]
   * @returns {Config}
   */
  static createFrom($$source = {}) {
    const $$createField2_0 = $$createType1;
    const $$createField3_0 = $$createType2;
    const $$createField4_0 = $$createType3;
    let $$parsedSource = typeof $$source === "string" ? JSON.parse($$source) : $$source;
    if ("hotkey" in $$parsedSource) {
      $$parsedSource["hotkey"] = $$createField2_0($$parsedSource["hotkey"]);
    }
    if ("commands" in $$parsedSource) {
      $$parsedSource["commands"] = $$createField3_0($$parsedSource["commands"]);
    }
    if ("commandsConfigStruct" in $$parsedSource) {
      $$parsedSource["commandsConfigStruct"] = $$createField4_0($$parsedSource["commandsConfigStruct"]);
    }
    return new Config(
      /** @type {Partial<Config>} */
      $$parsedSource
    );
  }
}
const $$createType0$1 = CommandItem.createFrom;
const $$createType1 = Create.Array(Create.Any);
const $$createType2 = CommandsStruct.createFrom;
const $$createType3 = CommandsConfigStruct.createFrom;
function FetchConfig() {
  return Call.ByID(1076414548).then(
    /** @type {($result: any) => any} */
    (($result) => {
      return $$createType0($result);
    })
  );
}
function UpdateConfig(newCfg) {
  return Call.ByID(489202141, newCfg);
}
const $$createType0 = Config.createFrom;
Create.Array(Create.Any);
class Cnf {
  // https://svelte.dev/docs/svelte/bind is soo cool!
  c = {};
  isLoaded = false;
  /*cnf_snapshot: string = $derived.by(() => {
  	const snap = JSON.stringify(this.c);
  	console.log("changed by derive", snap);
  	return snap;
  });*/
  constructor() {
    this.isLoaded = false;
    Events.On("configUpdate", (data) => {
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
const cnf = new Cnf();
const defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
function Icon($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const $$restProps = rest_props($$sanitized_props, [
    "name",
    "color",
    "size",
    "strokeWidth",
    "absoluteStrokeWidth",
    "iconNode"
  ]);
  $$renderer.component(($$renderer2) => {
    let name = fallback($$props["name"], void 0);
    let color = fallback($$props["color"], "currentColor");
    let size = fallback($$props["size"], 24);
    let strokeWidth = fallback($$props["strokeWidth"], 2);
    let absoluteStrokeWidth = fallback($$props["absoluteStrokeWidth"], false);
    let iconNode = fallback($$props["iconNode"], () => [], true);
    const mergeClasses = (...classes) => classes.filter((className, index, array) => {
      return Boolean(className) && array.indexOf(className) === index;
    }).join(" ");
    $$renderer2.push(`<svg${attributes(
      {
        ...defaultAttributes,
        ...$$restProps,
        width: size,
        height: size,
        stroke: color,
        "stroke-width": absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        class: clsx(mergeClasses("lucide-icon", "lucide", name ? `lucide-${name}` : "", $$sanitized_props.class))
      },
      void 0,
      void 0,
      void 0,
      3
    )}><!--[-->`);
    const each_array = ensure_array_like(iconNode);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let [tag, attrs] = each_array[$$index];
      element($$renderer2, tag, () => {
        $$renderer2.push(`${attributes({ ...attrs }, void 0, void 0, void 0, 3)}`);
      });
    }
    $$renderer2.push(`<!--]--><!--[-->`);
    slot($$renderer2, $$props, "default", {});
    $$renderer2.push(`<!--]--></svg>`);
    bind_props($$props, {
      name,
      color,
      size,
      strokeWidth,
      absoluteStrokeWidth,
      iconNode
    });
  });
}
function Settings($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"
      }
    ],
    ["circle", { "cx": "12", "cy": "12", "r": "3" }]
  ];
  Icon($$renderer, spread_props([
    { name: "settings" },
    $$sanitized_props,
    {
      /**
       * @component @name Settings
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNOS42NzEgNC4xMzZhMi4zNCAyLjM0IDAgMCAxIDQuNjU5IDAgMi4zNCAyLjM0IDAgMCAwIDMuMzE5IDEuOTE1IDIuMzQgMi4zNCAwIDAgMSAyLjMzIDQuMDMzIDIuMzQgMi4zNCAwIDAgMCAwIDMuODMxIDIuMzQgMi4zNCAwIDAgMS0yLjMzIDQuMDMzIDIuMzQgMi4zNCAwIDAgMC0zLjMxOSAxLjkxNSAyLjM0IDIuMzQgMCAwIDEtNC42NTkgMCAyLjM0IDIuMzQgMCAwIDAtMy4zMi0xLjkxNSAyLjM0IDIuMzQgMCAwIDEtMi4zMy00LjAzMyAyLjM0IDIuMzQgMCAwIDAgMC0zLjgzMUEyLjM0IDIuMzQgMCAwIDEgNi4zNSA2LjA1MWEyLjM0IDIuMzQgMCAwIDAgMy4zMTktMS45MTUiIC8+CiAgPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMyIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/settings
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
export {
  Icon as I,
  Settings as S,
  cnf as c
};
