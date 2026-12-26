"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// ../../../node_modules/.pnpm/@eduardomourar+vscode-webshell@0.13.0-pre.3/node_modules/@eduardomourar/vscode-webshell/extension/dist/client.js
var require_client = __commonJS({
  "../../../node_modules/.pnpm/@eduardomourar+vscode-webshell@0.13.0-pre.3/node_modules/@eduardomourar/vscode-webshell/extension/dist/client.js"(exports, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var client_exports = {};
    __export2(client_exports, {
      WebShell: () => WebShell2
    });
    module2.exports = __toCommonJS2(client_exports);
    var import_vscode2 = require("vscode");
    var WebShell2;
    ((WebShell22) => {
      let $promise;
      async function load() {
        if ($promise !== void 0) {
          return $promise;
        }
        const webshellExt = import_vscode2.extensions.getExtension("ms-vscode.webshell");
        if (webshellExt === void 0) {
          throw new Error(`Unable to load Webshell extension.`);
        }
        $promise = doLoad(webshellExt);
        return $promise;
      }
      WebShell22.load = load;
      async function doLoad(webshellExt) {
        const loader = await webshellExt.activate();
        return loader.load(1);
      }
    })(WebShell2 || (WebShell2 = {}));
  }
});

// ../../../node_modules/.pnpm/@eduardomourar+vscode-webshell@0.13.0-pre.3/node_modules/@eduardomourar/vscode-webshell/extension/dist/stdio.js
var require_stdio = __commonJS({
  "../../../node_modules/.pnpm/@eduardomourar+vscode-webshell@0.13.0-pre.3/node_modules/@eduardomourar/vscode-webshell/extension/dist/stdio.js"(exports, module2) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var stdio_exports = {};
    __export2(stdio_exports, {
      nextLine: () => nextLine,
      writeTo: () => writeTo2
    });
    module2.exports = __toCommonJS2(stdio_exports);
    function writeTo2(stdio, sink) {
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
  }
});

// src/extension.ts
var extension_exports = {};
__export(extension_exports, {
  activate: () => activate
});
module.exports = __toCommonJS(extension_exports);
var import_client = __toESM(require_client());

// src/emulatorTool.ts
var import_stdio = __toESM(require_stdio());

// src/emulator.ts
var import_vscode = require("vscode");
var EMULATOR_ENDPOINT = "https://emulator.local.invalid";
var emulatorLoaded;
function loadEmulator(extensionUri) {
  if (emulatorLoaded === void 0) {
    const uri = import_vscode.Uri.joinPath(extensionUri, "wasm", "external-dispatch-bridge.js");
    emulatorLoaded = import(`${uri.toString()}`).then(() => {
    });
  }
  return emulatorLoaded;
}

// src/emulatorTool.ts
var USAGE = [
  "Usage: emulator <command>",
  "",
  "Commands:",
  "  emulator stacks             List CloudFormation stacks and their status",
  "  emulator resources STACK    List the resources of a stack",
  "  emulator objects BUCKET     List the objects of an S3 bucket",
  ""
].join("\n");
function scopeHeader(service) {
  return `AWS4-HMAC-SHA256 Credential=test/20260101/us-east-1/${service}/aws4_request, SignedHeaders=host, Signature=0`;
}
function unescapeXml(value) {
  return value.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
}
function rawTag(xml, name) {
  const match = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`).exec(xml);
  return match === null ? "" : match[1];
}
function tag(xml, name) {
  return unescapeXml(rawTag(xml, name));
}
function children(xml, listName, itemName) {
  const list = rawTag(xml, listName);
  const items = [];
  const marker = new RegExp(`<(/?)${itemName}(?:\\s[^>]*)?>`, "g");
  let depth = 0;
  let start = 0;
  for (const match of list.matchAll(marker)) {
    if (match[1] === "") {
      if (depth === 0) {
        start = match.index + match[0].length;
      }
      depth++;
    } else {
      depth--;
      if (depth === 0) {
        items.push(list.slice(start, match.index));
      }
    }
  }
  return items;
}
function table(rows) {
  const widths = rows[0].map((_, column) => Math.max(...rows.map((row) => row[column].length)));
  return rows.map((row) => row.map((cell, column) => cell.padEnd(widths[column])).join("  ").trimEnd()).join("\n");
}
async function cloudFormation(action, parameters = {}) {
  const body = new URLSearchParams({ Action: action, Version: "2010-05-15", ...parameters });
  const response = await fetch(`${EMULATOR_ENDPOINT}/`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", authorization: scopeHeader("cloudformation") },
    body: body.toString()
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(tag(text, "Message") || `${action} failed with status ${response.status}`);
  }
  return text;
}
async function listStacks() {
  const xml = await cloudFormation("ListStacks");
  const rows = children(xml, "StackSummaries", "member").map((summary) => [tag(summary, "StackName"), tag(summary, "StackStatus"), tag(summary, "CreationTime")]);
  return rows.length === 0 ? "No stacks" : table([["STACK", "STATUS", "CREATED"], ...rows]);
}
async function listResources(stackName) {
  const xml = await cloudFormation("DescribeStackResources", { StackName: stackName });
  const rows = children(xml, "StackResources", "member").map((resource) => [
    tag(resource, "LogicalResourceId"),
    tag(resource, "ResourceType"),
    tag(resource, "PhysicalResourceId"),
    tag(resource, "ResourceStatus")
  ]);
  return rows.length === 0 ? `No resources in stack ${stackName}` : table([["LOGICAL ID", "TYPE", "PHYSICAL ID", "STATUS"], ...rows]);
}
async function listObjects(bucket) {
  const response = await fetch(`${EMULATOR_ENDPOINT}/${encodeURIComponent(bucket)}?list-type=2`, { headers: { authorization: scopeHeader("s3") } });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(tag(text, "Message") || `ListObjectsV2 failed with status ${response.status}`);
  }
  const rows = [...text.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)].map((match) => [tag(match[1], "Key"), tag(match[1], "Size"), tag(match[1], "LastModified")]);
  return rows.length === 0 ? `No objects in bucket ${bucket}` : table([["KEY", "SIZE", "MODIFIED"], ...rows]);
}
var EmulatorTool = class {
  constructor(context) {
    __publicField(this, "context");
    this.context = context;
  }
  contributeHandlers(target) {
    target.registerCommandHandler("emulator", async (_command, args, _cwd, stdio) => {
      return this.execute(args, stdio);
    });
  }
  async execute(args, stdio) {
    const out = (0, import_stdio.writeTo)(stdio, "out");
    const err = (0, import_stdio.writeTo)(stdio, "err");
    const encoder = new TextEncoder();
    const [subcommand, argument] = args;
    try {
      if (subcommand === "stacks") {
        await loadEmulator(this.context.extensionUri);
        out(encoder.encode(`${await listStacks()}
`));
      } else if (subcommand === "resources" && argument !== void 0) {
        await loadEmulator(this.context.extensionUri);
        out(encoder.encode(`${await listResources(argument)}
`));
      } else if (subcommand === "objects" && argument !== void 0) {
        await loadEmulator(this.context.extensionUri);
        out(encoder.encode(`${await listObjects(argument)}
`));
      } else if (subcommand === void 0 || subcommand === "help" || subcommand === "--help" || subcommand === "-h") {
        out(encoder.encode(USAGE));
      } else {
        err(encoder.encode(`emulator: invalid arguments
${USAGE}`));
        return 1;
      }
      return 0;
    } catch (error) {
      err(encoder.encode(`emulator: ${error instanceof Error ? error.message : String(error)}
`));
      return 1;
    }
  }
};

// src/extension.ts
async function activate(context) {
  const webshell = await import_client.WebShell.load();
  new EmulatorTool(context).contributeHandlers(webshell);
  return {
    EMULATOR_ENDPOINT,
    loadEmulator: () => loadEmulator(context.extensionUri)
  };
}
//# sourceMappingURL=extension.js.map
