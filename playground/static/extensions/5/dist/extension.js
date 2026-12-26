"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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
var import_vscode = require("vscode");
var import_client = __toESM(require_client());

// src/curlTool.ts
var import_stdio = __toESM(require_stdio());
var USAGE = [
  "Usage: curl [-X METHOD] [-H HEADER]... [-d DATA] [-i] URL",
  "",
  "A plain-JavaScript mock of curl: issues a `fetch` request against URL,",
  "routed through the AWS emulator backend once it is loaded.",
  ""
].join("\n");
function stripQuotes(token) {
  const first = token.at(0);
  const last = token.at(-1);
  if (token.length >= 2 && (first === "'" || first === '"') && first === last) {
    return token.slice(1, -1);
  }
  return token;
}
function parseArgs(args) {
  const headers = [];
  let method;
  let data;
  let includeHeaders = false;
  let url;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "-X" || arg === "--request") {
      method = stripQuotes(args[++i]);
    } else if (arg === "-H" || arg === "--header") {
      const header = args[++i];
      const stripped = header === void 0 ? void 0 : stripQuotes(header);
      const separator = stripped?.indexOf(":") ?? -1;
      if (stripped !== void 0 && separator > 0) {
        headers.push([stripped.slice(0, separator).trim(), stripped.slice(separator + 1).trim()]);
      }
    } else if (arg === "-d" || arg === "--data") {
      data = stripQuotes(args[++i]);
    } else if (arg === "-i" || arg === "--include") {
      includeHeaders = true;
    } else if (!arg.startsWith("-")) {
      url ?? (url = stripQuotes(arg));
    }
  }
  if (url === void 0) {
    throw new Error("no URL specified");
  }
  return { url, method, headers, data, includeHeaders };
}
var EXECUTE_API_HOST = /^([a-z0-9]+)\.execute-api\.[a-z0-9-]+\.amazonaws\.com(\.cn)?$/;
function rewriteExecuteApiUrl(url) {
  const parsed = new URL(url);
  const match = EXECUTE_API_HOST.exec(parsed.hostname);
  if (match === null) {
    return url;
  }
  const [, apiId] = match;
  const path = parsed.pathname.replace(/^\/+/, "");
  return `https://apigateway.local.invalid/_aws/execute-api/${apiId}/${path}${parsed.search}`;
}
var AWS_CONTROL_HOST = /^([a-z0-9-]+)\.(?:[a-z0-9-]+\.)?amazonaws\.com$/;
var AUTHORITY_LABEL_BY_SERVICE_HOST = new Map(Object.entries({
  "acm": "acm",
  "apigateway": "apigateway",
  "appconfig": "appconfig",
  "application-autoscaling": "applicationautoscaling",
  "athena": "athena",
  "cloudformation": "cloudformation",
  "cloudfront": "cloudfront",
  "cloudtrail": "cloudtrail",
  "codebuild": "codebuild",
  "cognito-idp": "cognitoidentityprovider",
  "config": "config",
  "dsql": "dsql",
  "dynamodb": "dynamodb",
  "ec2": "ec2",
  "ecr": "ecr",
  "ecs": "ecs",
  "eks": "eks",
  "elasticache": "elasticache",
  "elasticfilesystem": "efs",
  "elasticloadbalancing": "elasticloadbalancingv2",
  "es": "opensearch",
  "events": "eventbridge",
  "glacier": "glacier",
  "iam": "iam",
  "kinesis": "kinesis",
  "kms": "kms",
  "lambda": "lambda",
  "logs": "cloudwatchlogs",
  "monitoring": "cloudwatch",
  "payment-cryptography": "paymentcryptography",
  "rds": "rds",
  "redshift": "redshift",
  "route53": "route53",
  "s3": "s3",
  "sagemaker": "sagemaker",
  "scheduler": "scheduler",
  "secretsmanager": "secretsmanager",
  "ses": "ses",
  "sns": "sns",
  "sqs": "sqs",
  "ssm": "ssm",
  "states": "sfn",
  "sts": "sts",
  "xray": "xray"
}));
function rewriteAwsControlUrl(url) {
  const parsed = new URL(url);
  const match = AWS_CONTROL_HOST.exec(parsed.hostname);
  const label = match === null ? void 0 : AUTHORITY_LABEL_BY_SERVICE_HOST.get(match[1]);
  if (label === void 0) {
    return url;
  }
  parsed.hostname = `${label}.local.invalid`;
  return parsed.toString();
}
var CurlTool = class {
  contributeHandlers(target) {
    target.registerCommandHandler("curl", async (_command, args, _cwd, stdio) => {
      return this.execute(args, stdio);
    });
  }
  async execute(args, stdio) {
    const out = (0, import_stdio.writeTo)(stdio, "out");
    const err = (0, import_stdio.writeTo)(stdio, "err");
    const encoder = new TextEncoder();
    if (args.length === 0 || args[0] === "--help" || args[0] === "-h") {
      out(encoder.encode(USAGE));
      return 0;
    }
    let parsed;
    try {
      parsed = parseArgs(args);
    } catch (error) {
      err(encoder.encode(`curl: ${error instanceof Error ? error.message : String(error)}
${USAGE}`));
      return 1;
    }
    let url;
    try {
      url = rewriteAwsControlUrl(rewriteExecuteApiUrl(parsed.url));
    } catch (error) {
      err(
        encoder.encode(
          `curl: ${error instanceof Error ? error.message : String(error)}
curl: the URL argument, as received: ${JSON.stringify(parsed.url)}
curl: its character codes: ${[...parsed.url].map((ch) => ch.codePointAt(0)).join(" ")}
`
        )
      );
      return 1;
    }
    try {
      const response = await fetch(url, {
        method: parsed.method ?? (parsed.data === void 0 ? "GET" : "POST"),
        headers: parsed.headers,
        body: parsed.data
      });
      const body = await response.text();
      if (parsed.includeHeaders) {
        const statusLine = `HTTP/1.1 ${response.status} ${response.statusText}
`;
        let headerLines = "";
        response.headers.forEach((value, name) => {
          headerLines += `${name}: ${value}
`;
        });
        out(encoder.encode(`${statusLine}${headerLines}
`));
      }
      out(encoder.encode(body));
      if (!body.endsWith("\n")) {
        out(encoder.encode("\n"));
      }
      return response.ok ? 0 : 22;
    } catch (error) {
      err(encoder.encode(`curl: ${error instanceof Error ? error.message : String(error)}
`));
      return 1;
    }
  }
};

// src/extension.ts
async function getEmulatorApi() {
  const ext = import_vscode.extensions.getExtension("playground.aws-emulator-wasip3");
  if (ext === void 0) {
    throw new Error("playground.aws-emulator-wasip3 not found - check extensionDependencies");
  }
  return ext.isActive ? ext.exports : await ext.activate();
}
async function activate(_context) {
  const webshell = await import_client.WebShell.load();
  const emulator = await getEmulatorApi();
  await emulator.loadEmulator();
  new CurlTool().contributeHandlers(webshell);
}
//# sourceMappingURL=extension.js.map
