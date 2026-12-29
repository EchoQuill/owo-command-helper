import { h as store_get, u as unsubscribe_stores } from "../../../../chunks/index.js";
import { w as writable } from "../../../../chunks/index3.js";
import { Events } from "@wailsio/runtime";
function html(value) {
  var html2 = String(value ?? "");
  var open = "<!---->";
  return open + html2 + "<!---->";
}
const logs = writable("");
function getCurrentTime() {
  return /* @__PURE__ */ (/* @__PURE__ */ new Date()).toLocaleTimeString();
}
Events.On("log", (event) => {
  var data = event.data;
  var logType = data[0];
  var user = data[1];
  var msg = data[2];
  if (logType === "INF") {
    var type = "success";
  } else {
    var type = "error";
  }
  var msgHtml = `<div class="flex justify-between"><div><span class="text-${type}">[${logType}]</span>&nbsp;<span class="text-primary">${user}</span>&nbsp;<span>${msg}</span></div><div><span class="text-accent">[${getCurrentTime()}]</span></div></div>`;
  console.log("yay logg!");
  logs.update((current) => current + msgHtml);
});
function _page($$renderer) {
  var $$store_subs;
  $$renderer.push(`<div class="flex h-full justify-center p-4 sm:p-6"><div class="card card-border bg-base-200 my-auto w-full h-full max-w-2xl shadow-sm"><div class="card-body gap-5 p-6 sm:p-8">${html(store_get($$store_subs ??= {}, "$logs", logs))}</div></div></div>`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
}
export {
  _page as default
};
