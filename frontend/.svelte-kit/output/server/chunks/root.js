import { k as hydration_mismatch, H as HYDRATION_ERROR, l as node_type, C as COMMENT_NODE, m as get_node_value, o as get_next_sibling, S as STATE_SYMBOL, p as COMPONENT_SYMBOL, q as object_prototype, r as array_prototype, t as state_prototype_fixed, v as get, U as UNINITIALIZED, w as has_own_property, x as batch_value, y as is_extensible, z as active_reaction, A as state_descriptors_fixed, B as get_prototype_of, E as is_array, F as get_descriptor, G as is_destroying_effect, I as teardown_version, J as teardown_context, K as batch_values, L as update_version, M as set_active_reaction, N as set_update_version, O as active_effect, P as teardown_write, Q as ERROR_VALUE, R as Batch, T as DERIVED, V as DIRTY, W as ASSIGNED, X as execute_derived, Y as EAGER_EFFECT, Z as untracking, _ as BLOCK_EFFECT, $ as ASYNC, a0 as is_runes, a1 as current_sources, a2 as state_unsafe_mutation, a3 as push_reaction_value, a4 as legacy_updates, a5 as MAYBE_DIRTY, a6 as BRANCH_EFFECT, a7 as ROOT_EFFECT, a8 as record_write, a9 as array_from, aa as define_property, ab as set_active_effect, ac as is_passive_event, ad as BOUNDARY_EFFECT, ae as block, af as branch, ag as queue_micro_task, ah as DESTROYED, ai as DESTROYING, aj as async_mode_flag, ak as create_fragment, al as move_effect, am as pending_boundaries, an as set_component_context, ao as component_context, ap as pause_effect, aq as insert_before, ar as set_signal_status, as as invoke_error_boundary, at as svelte_boundary_reset_noop, au as svelte_boundary_reset_onerror, av as HYDRATION_START_FAILED, aw as EFFECT_TRANSPARENT, ax as EFFECT_PRESERVED, ay as get_first_child, az as HYDRATION_START, aA as current_batch, aB as hydration_failed, aC as clear_text_content, aD as component_root, aE as append_child, aF as create_anchor, aG as push, aH as mark_as_component, aI as HYDRATION_END, aJ as pop, aK as get_parent_node, aL as remove_child, aM as LEGACY_PROPS, aN as flushSync, aO as render, aP as setContext, g as derived } from "./index.js";
import { a as safe_equals, e as equals } from "./equality.js";
let hydrating = false;
function set_hydrating(value) {
  hydrating = value;
}
let hydrate_node;
function set_hydrate_node(node) {
  if (node === null) {
    hydration_mismatch();
    throw HYDRATION_ERROR;
  }
  return hydrate_node = node;
}
function hydrate_next() {
  return set_hydrate_node(get_next_sibling(hydrate_node));
}
function read_hydration_instruction(node) {
  if (!node || node_type(node) !== COMMENT_NODE) {
    hydration_mismatch();
    throw HYDRATION_ERROR;
  }
  return get_node_value(node) ?? "";
}
function observed_value(source2) {
  var entry = is_destroying_effect && true && source2.wv <= teardown_version ? teardown_context?.reverted_values.get(source2) : void 0;
  return (entry ?? batch_values?.get(source2) ?? source2).v;
}
function proxy(value) {
  if (typeof value !== "object" || value === null || STATE_SYMBOL in value || COMPONENT_SYMBOL in value) {
    return value;
  }
  const prototype = get_prototype_of(value);
  if (prototype !== object_prototype && prototype !== array_prototype) {
    return value;
  }
  var sources = /* @__PURE__ */ new Map();
  var is_proxied_array = is_array(value);
  var version = /* @__PURE__ */ state(0);
  var parent_version = update_version;
  var with_parent = (fn) => {
    if (update_version === parent_version) {
      return fn();
    }
    var reaction = active_reaction;
    var version2 = update_version;
    set_active_reaction(null);
    set_update_version(parent_version);
    var result = fn();
    set_active_reaction(reaction);
    set_update_version(version2);
    return result;
  };
  var target = (
    /** @type {any} */
    value
  );
  if (is_proxied_array) {
    sources.set("length", /* @__PURE__ */ state(
      /** @type {any[]} */
      value.length
    ));
  }
  var initial_source = (prop, descriptor) => with_parent(() => {
    var value2 = descriptor?.writable ? descriptor.value : UNINITIALIZED;
    var s = /* @__PURE__ */ state(value2);
    try {
      s.v = proxy(value2);
    } catch {
    }
    return s;
  });
  return new Proxy(target, {
    defineProperty(_, prop, descriptor) {
      if (!("value" in descriptor) || descriptor.configurable === false || descriptor.enumerable === false || descriptor.writable === false) {
        state_descriptors_fixed();
      }
      check_mutation(version);
      var s = sources.get(prop);
      if (s === void 0) {
        with_parent(() => {
          var s2 = /* @__PURE__ */ state(descriptor.value);
          sources.set(prop, s2);
          return s2;
        });
      } else {
        unchecked_set(s, descriptor.value, true);
      }
      return true;
    },
    deleteProperty(target2, prop) {
      check_mutation(version);
      var s = sources.get(prop);
      if (s === void 0) {
        var descriptor = get_descriptor(target2, prop);
        if (descriptor === void 0) return true;
        s = initial_source(prop, descriptor);
        sources.set(prop, s);
      } else if (batch_value(s) === UNINITIALIZED) {
        if (is_destroying_effect) teardown_write(s, version);
        return true;
      }
      unchecked_set(s, UNINITIALIZED);
      unchecked_increment(version);
      return true;
    },
    get(target2, prop, receiver) {
      if (prop === STATE_SYMBOL) {
        return value;
      }
      var s = sources.get(prop);
      if (s === void 0) {
        var exists = prop in target2;
        var descriptor = exists ? get_descriptor(target2, prop) : void 0;
        if (!exists || descriptor?.writable || !descriptor && active_reaction !== null) {
          s = with_parent(() => {
            var p = descriptor ? proxy(target2[prop]) : UNINITIALIZED;
            var s2 = /* @__PURE__ */ state(p);
            return s2;
          });
          sources.set(prop, s);
        }
      }
      if (s !== void 0) {
        var v = get(s);
        if (v !== UNINITIALIZED) return v;
        return Reflect.get(
          prototype,
          prop,
          receiver
        );
      }
      return Reflect.get(target2, prop, receiver);
    },
    getOwnPropertyDescriptor(target2, prop) {
      this.has?.(target2, prop);
      var descriptor = Reflect.getOwnPropertyDescriptor(target2, prop);
      var s = sources.get(prop);
      if (s === void 0 && descriptor === void 0 && active_reaction !== null) {
        s = initial_source(prop, descriptor);
        sources.set(prop, s);
      }
      if (s !== void 0) {
        var value2 = get(s);
        if (value2 === UNINITIALIZED) {
          return void 0;
        }
        if (descriptor && "value" in descriptor) {
          descriptor.value = value2;
        } else {
          return {
            enumerable: true,
            configurable: true,
            value: value2,
            writable: true
          };
        }
      }
      return descriptor;
    },
    has(target2, prop) {
      if (prop === STATE_SYMBOL) {
        return true;
      }
      var s = sources.get(prop);
      var has = s === void 0 && Reflect.has(target2, prop);
      if (s !== void 0 || (active_effect !== null || active_reaction !== null) && (!has || get_descriptor(target2, prop)?.writable)) {
        if (s === void 0) {
          s = with_parent(() => {
            var p = has ? proxy(target2[prop]) : UNINITIALIZED;
            var s2 = /* @__PURE__ */ state(p);
            return s2;
          });
          sources.set(prop, s);
        }
        var value2 = get(s);
        return value2 !== UNINITIALIZED || prop in prototype;
      }
      return has;
    },
    set(target2, prop, value2, receiver) {
      check_mutation(version);
      var s = sources.get(prop);
      var descriptor = get_descriptor(target2, prop);
      var has = s === void 0 ? descriptor !== void 0 : batch_value(s) !== UNINITIALIZED;
      if (!has && descriptor === void 0 && prop in target2) {
        var inherited = get_descriptor(prototype, prop) ?? get_descriptor(object_prototype, prop);
        if (!inherited?.writable || !is_extensible(target2)) return true;
      }
      if (is_proxied_array && prop === "length") {
        for (var i = value2; i < batch_value(
          /** @type {Source<number>} */
          s
        ); i += 1) {
          var other_s = sources.get(i + "");
          if (other_s === void 0 && i in target2) {
            other_s = initial_source(i + "", get_descriptor(target2, i));
            sources.set(i + "", other_s);
          }
          if (other_s !== void 0) {
            unchecked_set(other_s, UNINITIALIZED);
          }
        }
      }
      if (s === void 0) {
        if (!has || descriptor?.writable) {
          s = initial_source(prop, descriptor);
          unchecked_set(s, proxy(value2));
          sources.set(prop, s);
        }
      } else {
        var p = with_parent(() => proxy(value2));
        unchecked_set(s, p);
      }
      if (descriptor?.set) {
        descriptor.set.call(receiver, value2);
      }
      if (!has) {
        if (is_proxied_array && typeof prop === "string") {
          var ls = (
            /** @type {Source<number>} */
            sources.get("length")
          );
          var n = Number(prop);
          if (Number.isInteger(n) && n >= batch_value(ls)) {
            unchecked_set(ls, n + 1);
          }
        }
        unchecked_increment(version);
      }
      return true;
    },
    ownKeys(target2) {
      get(version);
      var own_keys = Reflect.ownKeys(target2).filter((key2) => {
        var source3 = sources.get(key2);
        return source3 === void 0 || observed_value(source3) !== UNINITIALIZED;
      });
      for (var [key, source2] of sources) {
        if (observed_value(source2) !== UNINITIALIZED && !has_own_property.call(target2, key)) {
          own_keys.push(key);
        }
      }
      return own_keys;
    },
    setPrototypeOf() {
      state_prototype_fixed();
    }
  });
}
function source(v, stack) {
  var signal = {
    f: 0,
    v,
    reactions: null,
    equals,
    rv: 0,
    wv: 0
  };
  return signal;
}
// @__NO_SIDE_EFFECTS__
function state(v, stack) {
  const s = source(v);
  push_reaction_value(s);
  return s;
}
// @__NO_SIDE_EFFECTS__
function mutable_source(initial_value, immutable = false, trackable = true) {
  const s = source(initial_value);
  if (!immutable) {
    s.equals = safe_equals;
  }
  return s;
}
function check_mutation(source2) {
  if (active_reaction === null) return;
  var flags2 = active_reaction.f;
  if (((flags2 & EAGER_EFFECT) !== 0 || !untracking && (flags2 & (DERIVED | BLOCK_EFFECT | ASYNC)) !== 0) && is_runes() && (current_sources === null || !current_sources.has(source2))) {
    state_unsafe_mutation();
  }
}
function set(source2, value, should_proxy = false) {
  check_mutation(source2);
  return unchecked_set(source2, value, should_proxy);
}
function unchecked_set(source2, value, should_proxy = false) {
  let new_value = should_proxy ? proxy(value) : value;
  return internal_set(source2, new_value, legacy_updates);
}
function internal_set(source2, value, updated_during_traversal = null) {
  var same = source2.equals(value) && (source2.f & ERROR_VALUE) === 0;
  var entry = batch_values?.get(source2);
  if (!same || entry !== void 0) {
    var batch = Batch.ensure();
    if ((source2.f & (DERIVED | DIRTY | ASSIGNED)) === (DERIVED | DIRTY)) {
      execute_derived(
        /** @type {Derived} */
        source2
      );
    }
    batch.capture(source2, value, same, false, updated_during_traversal);
    if (active_effect !== null && (active_effect.f & (DIRTY | MAYBE_DIRTY | BRANCH_EFFECT | ROOT_EFFECT)) === 0) {
      record_write(source2);
    }
  } else if (is_destroying_effect) {
    teardown_write(source2);
  }
  return value;
}
function unchecked_increment(source2) {
  unchecked_set(source2, source2.v + 1);
}
const event_symbol = /* @__PURE__ */ Symbol("events");
const propagation_stopped_at = /* @__PURE__ */ Symbol("propagation stopped at");
const all_registered_events = /* @__PURE__ */ new Set();
const root_event_handles = /* @__PURE__ */ new Set();
const delegated_listeners = /* @__PURE__ */ new Map();
function listen_to_delegated_events(target) {
  var registered_events = /* @__PURE__ */ new Set();
  var event_handle = (events) => {
    for (var i = 0; i < events.length; i++) {
      var event_name = events[i];
      if (registered_events.has(event_name)) continue;
      registered_events.add(event_name);
      var passive = is_passive_event(event_name);
      for (const node of [target, document]) {
        var counts = delegated_listeners.get(node);
        if (counts === void 0) {
          counts = /* @__PURE__ */ new Map();
          delegated_listeners.set(node, counts);
        }
        var count = counts.get(event_name);
        if (count === void 0) {
          node.addEventListener(event_name, handle_event_propagation, { passive });
          counts.set(event_name, 1);
        } else {
          counts.set(event_name, count + 1);
        }
      }
    }
  };
  event_handle(array_from(all_registered_events));
  root_event_handles.add(event_handle);
  return () => {
    for (var event_name of registered_events) {
      for (const node of [target, document]) {
        var counts = (
          /** @type {Map<string, number>} */
          delegated_listeners.get(node)
        );
        var count = (
          /** @type {number} */
          counts.get(event_name)
        );
        if (--count == 0) {
          node.removeEventListener(event_name, handle_event_propagation);
          counts.delete(event_name);
          if (counts.size === 0) {
            delegated_listeners.delete(node);
          }
        } else {
          counts.set(event_name, count);
        }
      }
    }
    root_event_handles.delete(event_handle);
  };
}
let last_propagated_event = null;
let last_propagated_event_clear_scheduled = false;
function handle_event_propagation(event) {
  var handler_element = this;
  var was_stopped = event.cancelBubble;
  if (was_stopped && event[propagation_stopped_at] === handler_element) return;
  if (!was_stopped) {
    delete event[propagation_stopped_at];
  }
  var owner_document = (
    /** @type {Node} */
    handler_element.ownerDocument
  );
  var event_name = event.type;
  var path = event.composedPath?.() || [];
  var current_target = (
    /** @type {null | Element} */
    path[0] || event.target
  );
  last_propagated_event = event;
  if (!last_propagated_event_clear_scheduled) {
    last_propagated_event_clear_scheduled = true;
    setTimeout(() => {
      last_propagated_event_clear_scheduled = false;
      last_propagated_event = null;
    });
  }
  var path_idx = 0;
  var handled_at = last_propagated_event === event && event[event_symbol];
  if (handled_at) {
    var at_idx = path.indexOf(handled_at);
    if (at_idx !== -1 && (handler_element === document || handler_element === /** @type {any} */
    window)) {
      event[event_symbol] = handler_element;
      return;
    }
    var handler_idx = path.indexOf(handler_element);
    if (handler_idx === -1) {
      return;
    }
    if (at_idx <= handler_idx) {
      path_idx = at_idx;
    }
  }
  current_target = /** @type {Element} */
  path[path_idx] || event.target;
  if (current_target === handler_element) return;
  define_property(event, "currentTarget", {
    configurable: true,
    get() {
      return current_target || owner_document;
    }
  });
  var previous_reaction = active_reaction;
  var previous_effect = active_effect;
  set_active_reaction(null);
  set_active_effect(null);
  try {
    var throw_error;
    var other_errors = [];
    while (current_target !== null) {
      if (current_target === handler_element) break;
      try {
        var delegated = current_target[event_symbol]?.[event_name];
        if (delegated != null && (!/** @type {any} */
        current_target.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
        // -> the target could not have been disabled because it emits the event in the first place
        event.target === current_target)) {
          delegated.call(current_target, event);
        }
      } catch (error) {
        if (throw_error) {
          other_errors.push(error);
        } else {
          throw_error = error;
        }
      }
      if (event.cancelBubble) {
        if (!was_stopped) {
          event[propagation_stopped_at] = handler_element;
        }
        break;
      }
      path_idx++;
      current_target = path_idx < path.length ? (
        /** @type {Element} */
        path[path_idx]
      ) : null;
    }
    if (throw_error) {
      for (let error of other_errors) {
        queueMicrotask(() => {
          throw error;
        });
      }
      throw throw_error;
    }
  } finally {
    current_target = null;
    event[event_symbol] = handler_element;
    delete event.currentTarget;
    set_active_reaction(previous_reaction);
    set_active_effect(previous_effect);
  }
}
function assign_nodes(start, end) {
  var effect = (
    /** @type {Effect} */
    active_effect
  );
  if (effect.nodes === null) {
    effect.nodes = { start, end, a: null, t: null };
  }
}
var flags = EFFECT_TRANSPARENT | EFFECT_PRESERVED;
class Boundary {
  /** @type {Boundary | null} */
  parent;
  is_pending = false;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #anchor;
  /** @type {TemplateNode | null} */
  #hydrate_open = hydrating ? hydrate_node : null;
  /** @type {BoundaryProps} */
  #props;
  /** @type {((anchor: Node) => void)} */
  #children;
  /** @type {Effect} */
  #effect;
  /** @type {Effect | null} */
  #main_effect = null;
  /** @type {Effect | null} */
  #pending_effect = null;
  /** @type {Effect | null} */
  #failed_effect = null;
  /** @type {DocumentFragment | null} */
  #offscreen_fragment = null;
  /**
   * The number of pending async deriveds/expressions. Public so that `pending()` can
   * create the `effect_pending` source with the current count
   */
  local_pending_count = 0;
  #pending_count_update_queued = false;
  /**
   * User effects created inside this boundary. They will run when the boundary is revealed
   * @type {Effect[]}
   */
  #effects = [];
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
   * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
   * @type {Source<number> | null}
   */
  effect_pending = null;
  /**
   * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
   * @type {(() => void) | null}
   */
  effect_pending_subscriber = null;
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(node, props, children, transform_error) {
    this.#anchor = node;
    this.#props = props;
    this.#children = (anchor) => {
      var effect = (
        /** @type {Effect} */
        active_effect
      );
      effect.b = this;
      effect.f |= BOUNDARY_EFFECT;
      children(anchor);
    };
    this.parent = /** @type {Effect} */
    active_effect.b;
    this.transform_error = transform_error ?? this.parent?.transform_error ?? ((e) => e);
    this.#effect = block(() => {
      if (hydrating) {
        const comment_data = read_hydration_instruction(
          /** @type {TemplateNode} */
          this.#hydrate_open
        );
        hydrate_next();
        const server_rendered_failed = comment_data.startsWith(HYDRATION_START_FAILED);
        if (server_rendered_failed) {
          const serialized_error = JSON.parse(comment_data.slice(HYDRATION_START_FAILED.length));
          this.#hydrate_failed_content(serialized_error);
        } else {
          this.#hydrate_resolved_content();
        }
      } else {
        this.#render();
      }
    }, flags);
    if (hydrating) {
      this.#anchor = hydrate_node;
    }
  }
  #hydrate_resolved_content() {
    var was_hydrating = hydrating;
    try {
      this.#main_effect = branch(() => this.#children(this.#anchor));
    } catch (error) {
      if (was_hydrating) set_hydrating(true);
      this.error(error);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #hydrate_failed_content(error) {
    const failed = this.#props.failed;
    const { reset, invoke_onerror } = this.#create_reset(error);
    queue_micro_task(invoke_onerror);
    if (!failed) return;
    this.#failed_effect = branch(() => {
      failed(
        this.#anchor,
        () => error,
        () => reset
      );
    });
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #create_reset(error) {
    var did_reset = false;
    var calling_on_error = false;
    const reset = () => {
      if (this.#is_destroyed()) return;
      if (did_reset) {
        svelte_boundary_reset_noop();
        return;
      }
      did_reset = true;
      if (calling_on_error) {
        svelte_boundary_reset_onerror();
      }
      if (this.#failed_effect !== null) {
        pause_effect(this.#failed_effect, () => {
          this.#failed_effect = null;
        });
      }
      this.#run(() => {
        this.#render();
      });
    };
    const invoke_onerror = () => {
      if (this.#is_destroyed()) return;
      try {
        calling_on_error = true;
        this.#props.onerror?.(error, reset);
        calling_on_error = false;
      } catch (err) {
        invoke_error_boundary(err, this.#effect && this.#effect.parent);
      }
    };
    return { reset, invoke_onerror };
  }
  #is_destroyed() {
    return (this.#effect.f & (DESTROYED | DESTROYING)) !== 0;
  }
  #hydrate_pending_content() {
    this.#props.pending;
    return;
  }
  #render() {
    try {
      this.local_pending_count = 0;
      this.#main_effect = branch(() => {
        this.#children(this.#anchor);
      });
      const pending = async_mode_flag ? this.#props.pending : void 0;
      var batch = Batch.ensure();
      var fragment;
      if (pending && !this.is_ready(batch)) ;
    } catch (error) {
      this.error(error);
    }
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(effect) {
    this.#effects.push(effect);
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #run(fn) {
    var previous_effect = active_effect;
    var previous_reaction = active_reaction;
    var previous_ctx = component_context;
    set_active_effect(this.#effect);
    set_active_reaction(this.#effect);
    set_component_context(this.#effect.ctx);
    try {
      return Batch.ensure().with_view(fn);
    } finally {
      set_active_effect(previous_effect);
      set_active_reaction(previous_reaction);
      set_component_context(previous_ctx);
    }
  }
  /**
   * @param {Batch} batch
   */
  is_ready(batch) {
    return batch.is_boundary_ready(
      /** @type {Effect} */
      this.#main_effect
    );
  }
  reveal() {
    this.is_pending = false;
    if (this.#pending_effect) {
      pause_effect(this.#pending_effect, () => {
        this.#pending_effect = null;
      });
    }
    if (this.#offscreen_fragment) {
      try {
        insert_before(this.#anchor, this.#offscreen_fragment);
        this.#offscreen_fragment = null;
      } finally {
      }
    }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(queue) {
    for (const effect of this.#effects) {
      set_signal_status(effect, DIRTY);
      queue.push(effect);
    }
    this.#effects.length = 0;
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_effect_pending(d) {
    return;
  }
  /** @param {unknown} error */
  error(error) {
    if (error === HYDRATION_ERROR) {
      throw error;
    }
    {
      throw error;
    }
  }
  /**
   * @param {unknown} error
   */
  #handle_error(error) {
    return;
  }
}
function mount(component, options) {
  return _mount(component, options);
}
function hydrate(component, options) {
  options.intro = options.intro ?? false;
  const target = options.target;
  const was_hydrating = hydrating;
  const previous_hydrate_node = hydrate_node;
  try {
    var anchor = get_first_child(target);
    while (anchor && (node_type(anchor) !== COMMENT_NODE || get_node_value(anchor) !== HYDRATION_START)) {
      anchor = get_next_sibling(anchor);
    }
    if (!anchor) {
      throw HYDRATION_ERROR;
    }
    set_hydrating(true);
    set_hydrate_node(
      /** @type {Comment} */
      anchor
    );
    const instance = _mount(component, { ...options, anchor });
    if (async_mode_flag && current_batch !== null) ;
    set_hydrating(false);
    return (
      /**  @type {Exports} */
      instance
    );
  } catch (error) {
    if (error instanceof Error && error.message.split("\n").some((line) => line.startsWith("https://svelte.dev/e/"))) {
      throw error;
    }
    if (error !== HYDRATION_ERROR) {
      console.warn("Failed to hydrate: ", error);
    }
    if (options.recover === false) {
      hydration_failed();
    }
    clear_text_content(target);
    set_hydrating(false);
    return mount(component, options);
  } finally {
    set_hydrating(was_hydrating);
    set_hydrate_node(previous_hydrate_node);
  }
}
function _mount(Component, options) {
  try {
    return _mount_inner(Component, options);
  } finally {
  }
}
function _mount_inner(Component, { target, anchor, props = {}, events, context, intro = true, transformError, renderer }) {
  var component = void 0;
  var unmount2 = component_root(() => {
    var anchor_node = anchor ?? /** @type {Text} */
    append_child(
      /** @type {Node} */
      target,
      create_anchor()
    );
    new Boundary(
      /** @type {TemplateNode} */
      anchor_node,
      {
        pending: () => {
        }
      },
      (anchor_node2) => {
        push({});
        var ctx = (
          /** @type {ComponentContext} */
          component_context
        );
        if (context) ctx.c = context;
        if (events) {
          props.$$events = events;
        }
        if (hydrating) {
          assign_nodes(
            /** @type {TemplateNode} */
            anchor_node2,
            null
          );
        }
        component = Component(anchor_node2, props) || mark_as_component();
        if (hydrating) {
          active_effect.nodes.end = hydrate_node;
          if (hydrate_node === null || node_type(hydrate_node) !== COMMENT_NODE || get_node_value(hydrate_node) !== HYDRATION_END) {
            hydration_mismatch();
            throw HYDRATION_ERROR;
          }
        }
        pop();
      },
      transformError
    );
    var stop_listening = renderer ? null : listen_to_delegated_events(
      /** @type {EventTarget} */
      target
    );
    return () => {
      stop_listening?.();
      if (anchor_node !== anchor) {
        var parent = get_parent_node(
          /** @type {Node} */
          anchor_node
        );
        if (parent) remove_child(
          parent,
          /** @type {ChildNode} */
          anchor_node
        );
      }
    };
  });
  mounted_components.set(component, unmount2);
  return component;
}
let mounted_components = /* @__PURE__ */ new WeakMap();
function unmount(component, options) {
  const fn = mounted_components.get(component);
  if (fn) {
    mounted_components.delete(component);
    return fn(options);
  }
  return Promise.resolve();
}
function asClassComponent$1(component) {
  return class extends Svelte4Component {
    /** @param {any} options */
    constructor(options) {
      super({
        component,
        ...options
      });
    }
  };
}
class Svelte4Component {
  /** @type {any} */
  #events;
  /** @type {Record<string, any>} */
  #instance;
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(options) {
    var sources = /* @__PURE__ */ new Map();
    var add_source = (key, value) => {
      var s = /* @__PURE__ */ mutable_source(value, false, false);
      sources.set(key, s);
      return s;
    };
    const props = new Proxy(
      { ...options.props || {}, $$events: {} },
      {
        get(target, prop) {
          return get(sources.get(prop) ?? add_source(prop, Reflect.get(target, prop)));
        },
        has(target, prop) {
          if (prop === LEGACY_PROPS) return true;
          get(sources.get(prop) ?? add_source(prop, Reflect.get(target, prop)));
          return Reflect.has(target, prop);
        },
        set(target, prop, value) {
          set(sources.get(prop) ?? add_source(prop, value), value);
          return Reflect.set(target, prop, value);
        }
      }
    );
    const render_options = {
      target: options.target,
      anchor: options.anchor,
      props,
      context: options.context,
      intro: options.intro ?? false,
      recover: options.recover,
      transformError: options.transformError
    };
    this.#instance = options.hydrate ? hydrate(options.component, render_options) : mount(options.component, render_options);
    if (!options?.props?.$$host || options.sync === false) {
      flushSync();
    }
    this.#events = props.$$events;
    for (const key of Object.keys(this.#instance)) {
      if (key === "$set" || key === "$destroy" || key === "$on") continue;
      define_property(this, key, {
        get() {
          return this.#instance[key];
        },
        /** @param {any} value */
        set(value) {
          this.#instance[key] = value;
        },
        enumerable: true
      });
    }
    this.#instance.$set = /** @param {Record<string, any>} next */
    (next) => {
      Object.assign(props, next);
    };
    this.#instance.$destroy = () => {
      unmount(this.#instance);
    };
  }
  /** @param {Record<string, any>} props */
  $set(props) {
    this.#instance.$set(props);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(event, callback) {
    this.#events[event] = this.#events[event] || [];
    const cb = (...args) => callback.call(this, ...args);
    this.#events[event].push(cb);
    return () => {
      this.#events[event] = this.#events[event].filter(
        /** @param {any} fn */
        (fn) => fn !== cb
      );
    };
  }
  $destroy() {
    this.#instance.$destroy();
  }
}
function asClassComponent(component) {
  const component_constructor = asClassComponent$1(component);
  const _render = (props, { context, csp, transformError } = {}) => {
    const result = render(component, { props, context, csp, transformError });
    const munged = Object.defineProperties(
      /** @type {LegacyRenderResult & PromiseLike<LegacyRenderResult>} */
      {},
      {
        css: {
          value: { code: "", map: null }
        },
        head: {
          get: () => result.head
        },
        html: {
          get: () => result.body
        },
        then: {
          /**
           * this is not type-safe, but honestly it's the best I can do right now, and it's a straightforward function.
           *
           * @template TResult1
           * @template [TResult2=never]
           * @param { (value: LegacyRenderResult) => TResult1 } onfulfilled
           * @param { (reason: unknown) => TResult2 } onrejected
           */
          value: (onfulfilled, onrejected) => {
            {
              const user_result = onfulfilled({
                css: munged.css,
                head: munged.head,
                html: munged.html
              });
              return Promise.resolve(user_result);
            }
          }
        }
      }
    );
    return munged;
  };
  component_constructor.render = _render;
  return component_constructor;
}
function Root($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      stores,
      page,
      constructors,
      components = [],
      form,
      data_0 = null,
      data_1 = null
    } = $$props;
    {
      setContext("__svelte__", stores);
    }
    {
      stores.page.set(page);
    }
    const Pyramid_1 = derived(() => constructors[1]);
    if (constructors[1]) {
      $$renderer2.push("<!--[0-->");
      const Pyramid_0 = constructors[0];
      if (Pyramid_0) {
        $$renderer2.push("<!--[-->");
        Pyramid_0($$renderer2, {
          data: data_0,
          form,
          params: page.params,
          children: ($$renderer3) => {
            if (Pyramid_1()) {
              $$renderer3.push("<!--[-->");
              Pyramid_1()($$renderer3, { data: data_1, form, params: page.params });
              $$renderer3.push("<!--]-->");
            } else {
              $$renderer3.push("<!--[!-->");
              $$renderer3.push("<!--]-->");
            }
          },
          $$slots: { default: true }
        });
        $$renderer2.push("<!--]-->");
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push("<!--]-->");
      }
    } else {
      $$renderer2.push("<!--[-1-->");
      const Pyramid_0 = constructors[0];
      if (Pyramid_0) {
        $$renderer2.push("<!--[-->");
        Pyramid_0($$renderer2, { data: data_0, form, params: page.params });
        $$renderer2.push("<!--]-->");
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push("<!--]-->");
      }
    }
    $$renderer2.push(`<!--]--> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
const root = asClassComponent(Root);
export {
  root as r
};
