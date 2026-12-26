"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/common/stdio.ts
var stdio_exports = {};
__export(stdio_exports, {
  nextLine: () => nextLine,
  writeTo: () => writeTo
});
module.exports = __toCommonJS(stdio_exports);
function writeTo(stdio, sink) {
  return (buffer) => {
    const descriptor = stdio[sink];
    if (descriptor === void 0 || descriptor.kind !== "terminal") {
      return;
    }
    void descriptor.terminal.write(buffer);
  };
}
var pendingLines = /* @__PURE__ */ new WeakMap();
function nextLine(terminal) {
  let pending = pendingLines.get(terminal);
  if (pending === void 0) {
    pending = terminal.readline().finally(() => pendingLines.delete(terminal));
    pendingLines.set(terminal, pending);
  }
  return pending;
}
//# sourceMappingURL=stdio.js.map
