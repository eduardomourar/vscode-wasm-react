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

// src/common/client.ts
var client_exports = {};
__export(client_exports, {
  WebShell: () => WebShell
});
module.exports = __toCommonJS(client_exports);
var import_vscode = require("vscode");
var WebShell;
((WebShell2) => {
  let $promise;
  async function load() {
    if ($promise !== void 0) {
      return $promise;
    }
    const webshellExt = import_vscode.extensions.getExtension("ms-vscode.webshell");
    if (webshellExt === void 0) {
      throw new Error(`Unable to load Webshell extension.`);
    }
    $promise = doLoad(webshellExt);
    return $promise;
  }
  WebShell2.load = load;
  async function doLoad(webshellExt) {
    const loader = await webshellExt.activate();
    return loader.load(1);
  }
})(WebShell || (WebShell = {}));
//# sourceMappingURL=client.js.map
