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
    var import_vscode3 = require("vscode");
    var WebShell2;
    ((WebShell22) => {
      let $promise;
      async function load() {
        if ($promise !== void 0) {
          return $promise;
        }
        const webshellExt = import_vscode3.extensions.getExtension("ms-vscode.webshell");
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

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/debug.js
var require_debug = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/debug.js"(exports, module2) {
    "use strict";
    var debug = typeof process === "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...args) => console.error("SEMVER", ...args) : () => {
    };
    module2.exports = debug;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/constants.js
var require_constants = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/constants.js"(exports, module2) {
    "use strict";
    var SEMVER_SPEC_VERSION = "2.0.0";
    var MAX_LENGTH = 256;
    var MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
    9007199254740991;
    var MAX_SAFE_COMPONENT_LENGTH = 16;
    var MAX_SAFE_BUILD_LENGTH = MAX_LENGTH - 6;
    var WHITESPACE_CHARACTERS = [
      "	",
      "\n",
      "\v",
      "\f",
      "\r",
      " ",
      "\xA0",
      "\u1680",
      "\u2000",
      "\u2001",
      "\u2002",
      "\u2003",
      "\u2004",
      "\u2005",
      "\u2006",
      "\u2007",
      "\u2008",
      "\u2009",
      "\u200A",
      "\u2028",
      "\u2029",
      "\u202F",
      "\u205F",
      "\u3000",
      "\uFEFF"
    ];
    var RELEASE_TYPES = [
      "major",
      "premajor",
      "minor",
      "preminor",
      "patch",
      "prepatch",
      "prerelease"
    ];
    module2.exports = {
      MAX_LENGTH,
      MAX_SAFE_COMPONENT_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      MAX_SAFE_INTEGER,
      WHITESPACE_CHARACTERS,
      RELEASE_TYPES,
      SEMVER_SPEC_VERSION,
      FLAG_INCLUDE_PRERELEASE: 1,
      FLAG_LOOSE: 2
    };
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/re.js
var require_re = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/re.js"(exports, module2) {
    "use strict";
    var {
      MAX_SAFE_COMPONENT_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      MAX_LENGTH
    } = require_constants();
    var debug = require_debug();
    exports = module2.exports = {};
    var re = exports.re = [];
    var safeRe = exports.safeRe = [];
    var src = exports.src = [];
    var safeSrc = exports.safeSrc = [];
    var t = exports.t = {};
    var R = 0;
    var LETTERDASHNUMBER = "[a-zA-Z0-9-]";
    var safeRegexReplacements = [
      ["\\s", 1],
      ["\\d", MAX_LENGTH],
      [LETTERDASHNUMBER, MAX_SAFE_BUILD_LENGTH]
    ];
    var makeSafeRegex = (value) => {
      for (const [token, max] of safeRegexReplacements) {
        value = value.split(`${token}*`).join(`${token}{0,${max}}`).split(`${token}+`).join(`${token}{1,${max}}`);
      }
      return value;
    };
    var createToken = (name, value, isGlobal) => {
      const safe = makeSafeRegex(value);
      const index = R++;
      debug(name, index, value);
      t[name] = index;
      src[index] = value;
      safeSrc[index] = safe;
      re[index] = new RegExp(value, isGlobal ? "g" : void 0);
      safeRe[index] = new RegExp(safe, isGlobal ? "g" : void 0);
    };
    createToken("NUMERICIDENTIFIER", "0|[1-9]\\d*");
    createToken("NUMERICIDENTIFIERLOOSE", "\\d+");
    createToken("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${LETTERDASHNUMBER}*`);
    createToken("MAINVERSION", `(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})`);
    createToken("MAINVERSIONLOOSE", `(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})`);
    createToken("PRERELEASEIDENTIFIER", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIER]})`);
    createToken("PRERELEASEIDENTIFIERLOOSE", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIERLOOSE]})`);
    createToken("PRERELEASE", `(?:-(${src[t.PRERELEASEIDENTIFIER]}(?:\\.${src[t.PRERELEASEIDENTIFIER]})*))`);
    createToken("PRERELEASELOOSE", `(?:-?(${src[t.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${src[t.PRERELEASEIDENTIFIERLOOSE]})*))`);
    createToken("BUILDIDENTIFIER", `${LETTERDASHNUMBER}+`);
    createToken("BUILD", `(?:\\+(${src[t.BUILDIDENTIFIER]}(?:\\.${src[t.BUILDIDENTIFIER]})*))`);
    createToken("FULLPLAIN", `v?${src[t.MAINVERSION]}${src[t.PRERELEASE]}?${src[t.BUILD]}?`);
    createToken("FULL", `^${src[t.FULLPLAIN]}$`);
    createToken("LOOSEPLAIN", `[v=\\s]*${src[t.MAINVERSIONLOOSE]}${src[t.PRERELEASELOOSE]}?${src[t.BUILD]}?`);
    createToken("LOOSE", `^${src[t.LOOSEPLAIN]}$`);
    createToken("GTLT", "((?:<|>)?=?)");
    createToken("XRANGEIDENTIFIERLOOSE", `${src[t.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
    createToken("XRANGEIDENTIFIER", `${src[t.NUMERICIDENTIFIER]}|x|X|\\*`);
    createToken("XRANGEPLAIN", `[v=\\s]*(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:${src[t.PRERELEASE]})?${src[t.BUILD]}?)?)?`);
    createToken("XRANGEPLAINLOOSE", `[v=\\s]*(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:${src[t.PRERELEASELOOSE]})?${src[t.BUILD]}?)?)?`);
    createToken("XRANGE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAIN]}$`);
    createToken("XRANGELOOSE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("COERCEPLAIN", `${"(^|[^\\d])(\\d{1,"}${MAX_SAFE_COMPONENT_LENGTH}})(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?`);
    createToken("COERCE", `${src[t.COERCEPLAIN]}(?:$|[^\\d])`);
    createToken("COERCEFULL", src[t.COERCEPLAIN] + `(?:${src[t.PRERELEASE]})?(?:${src[t.BUILD]})?(?:$|[^\\d])`);
    createToken("COERCERTL", src[t.COERCE], true);
    createToken("COERCERTLFULL", src[t.COERCEFULL], true);
    createToken("LONETILDE", "(?:~>?)");
    createToken("TILDETRIM", `(\\s*)${src[t.LONETILDE]}\\s+`, true);
    exports.tildeTrimReplace = "$1~";
    createToken("TILDE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAIN]}$`);
    createToken("TILDELOOSE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("LONECARET", "(?:\\^)");
    createToken("CARETTRIM", `(\\s*)${src[t.LONECARET]}\\s+`, true);
    exports.caretTrimReplace = "$1^";
    createToken("CARET", `^${src[t.LONECARET]}${src[t.XRANGEPLAIN]}$`);
    createToken("CARETLOOSE", `^${src[t.LONECARET]}${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("COMPARATORLOOSE", `^${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]})$|^$`);
    createToken("COMPARATOR", `^${src[t.GTLT]}\\s*(${src[t.FULLPLAIN]})$|^$`);
    createToken("COMPARATORTRIM", `(\\s*)${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]}|${src[t.XRANGEPLAIN]})`, true);
    exports.comparatorTrimReplace = "$1$2$3";
    createToken("HYPHENRANGE", `^\\s*(${src[t.XRANGEPLAIN]})\\s+-\\s+(${src[t.XRANGEPLAIN]})\\s*$`);
    createToken("HYPHENRANGELOOSE", `^\\s*(${src[t.XRANGEPLAINLOOSE]})\\s+-\\s+(${src[t.XRANGEPLAINLOOSE]})\\s*$`);
    createToken("STAR", "(<|>)?=?\\s*\\*");
    createToken("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
    createToken("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/parse-options.js
var require_parse_options = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/parse-options.js"(exports, module2) {
    "use strict";
    var looseOption = Object.freeze({ loose: true });
    var emptyOpts = Object.freeze({});
    var parseOptions = (options) => {
      if (!options) {
        return emptyOpts;
      }
      if (typeof options !== "object") {
        return looseOption;
      }
      return options;
    };
    module2.exports = parseOptions;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/identifiers.js
var require_identifiers = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/identifiers.js"(exports, module2) {
    "use strict";
    var numeric = /^[0-9]+$/;
    var compareIdentifiers = (a, b) => {
      if (typeof a === "number" && typeof b === "number") {
        return a === b ? 0 : a < b ? -1 : 1;
      }
      const anum = numeric.test(a);
      const bnum = numeric.test(b);
      if (anum && bnum) {
        a = +a;
        b = +b;
      }
      return a === b ? 0 : anum && !bnum ? -1 : bnum && !anum ? 1 : a < b ? -1 : 1;
    };
    var rcompareIdentifiers = (a, b) => compareIdentifiers(b, a);
    module2.exports = {
      compareIdentifiers,
      rcompareIdentifiers
    };
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/classes/semver.js
var require_semver = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/classes/semver.js"(exports, module2) {
    "use strict";
    var debug = require_debug();
    var { MAX_LENGTH, MAX_SAFE_INTEGER } = require_constants();
    var { safeRe: re, t } = require_re();
    var parseOptions = require_parse_options();
    var { compareIdentifiers } = require_identifiers();
    var isPrereleaseIdentifier = (prerelease, identifier) => {
      const identifiers = identifier.split(".");
      if (identifiers.length > prerelease.length) {
        return false;
      }
      for (let i = 0; i < identifiers.length; i++) {
        if (compareIdentifiers(prerelease[i], identifiers[i]) !== 0) {
          return false;
        }
      }
      return true;
    };
    var SemVer = class _SemVer {
      constructor(version, options) {
        options = parseOptions(options);
        if (version instanceof _SemVer) {
          if (version.loose === !!options.loose && version.includePrerelease === !!options.includePrerelease) {
            return version;
          } else {
            version = version.version;
          }
        } else if (typeof version !== "string") {
          throw new TypeError(`Invalid version. Must be a string. Got type "${typeof version}".`);
        }
        if (version.length > MAX_LENGTH) {
          throw new TypeError(
            `version is longer than ${MAX_LENGTH} characters`
          );
        }
        debug("SemVer", version, options);
        this.options = options;
        this.loose = !!options.loose;
        this.includePrerelease = !!options.includePrerelease;
        const m = version.trim().match(options.loose ? re[t.LOOSE] : re[t.FULL]);
        if (!m) {
          throw new TypeError(`Invalid Version: ${version}`);
        }
        this.raw = version;
        this.major = +m[1];
        this.minor = +m[2];
        this.patch = +m[3];
        if (this.major > MAX_SAFE_INTEGER || this.major < 0) {
          throw new TypeError("Invalid major version");
        }
        if (this.minor > MAX_SAFE_INTEGER || this.minor < 0) {
          throw new TypeError("Invalid minor version");
        }
        if (this.patch > MAX_SAFE_INTEGER || this.patch < 0) {
          throw new TypeError("Invalid patch version");
        }
        if (!m[4]) {
          this.prerelease = [];
        } else {
          this.prerelease = m[4].split(".").map((id) => {
            if (/^[0-9]+$/.test(id)) {
              const num = +id;
              if (num >= 0 && num < MAX_SAFE_INTEGER) {
                return num;
              }
            }
            return id;
          });
        }
        this.build = m[5] ? m[5].split(".") : [];
        this.format();
      }
      format() {
        this.version = `${this.major}.${this.minor}.${this.patch}`;
        if (this.prerelease.length) {
          this.version += `-${this.prerelease.join(".")}`;
        }
        return this.version;
      }
      toString() {
        return this.version;
      }
      compare(other) {
        debug("SemVer.compare", this.version, this.options, other);
        if (!(other instanceof _SemVer)) {
          if (typeof other === "string" && other === this.version) {
            return 0;
          }
          other = new _SemVer(other, this.options);
        }
        if (other.version === this.version) {
          return 0;
        }
        return this.compareMain(other) || this.comparePre(other);
      }
      compareMain(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        if (this.major < other.major) {
          return -1;
        }
        if (this.major > other.major) {
          return 1;
        }
        if (this.minor < other.minor) {
          return -1;
        }
        if (this.minor > other.minor) {
          return 1;
        }
        if (this.patch < other.patch) {
          return -1;
        }
        if (this.patch > other.patch) {
          return 1;
        }
        return 0;
      }
      comparePre(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        if (this.prerelease.length && !other.prerelease.length) {
          return -1;
        } else if (!this.prerelease.length && other.prerelease.length) {
          return 1;
        } else if (!this.prerelease.length && !other.prerelease.length) {
          return 0;
        }
        let i = 0;
        do {
          const a = this.prerelease[i];
          const b = other.prerelease[i];
          debug("prerelease compare", i, a, b);
          if (a === void 0 && b === void 0) {
            return 0;
          } else if (b === void 0) {
            return 1;
          } else if (a === void 0) {
            return -1;
          } else if (a === b) {
            continue;
          } else {
            return compareIdentifiers(a, b);
          }
        } while (++i);
      }
      compareBuild(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        let i = 0;
        do {
          const a = this.build[i];
          const b = other.build[i];
          debug("build compare", i, a, b);
          if (a === void 0 && b === void 0) {
            return 0;
          } else if (b === void 0) {
            return 1;
          } else if (a === void 0) {
            return -1;
          } else if (a === b) {
            continue;
          } else {
            return compareIdentifiers(a, b);
          }
        } while (++i);
      }
      // preminor will bump the version up to the next minor release, and immediately
      // down to pre-release. premajor and prepatch work the same way.
      inc(release, identifier, identifierBase) {
        if (release.startsWith("pre")) {
          if (!identifier && identifierBase === false) {
            throw new Error("invalid increment argument: identifier is empty");
          }
          if (identifier) {
            const match = `-${identifier}`.match(this.options.loose ? re[t.PRERELEASELOOSE] : re[t.PRERELEASE]);
            if (!match || match[1] !== identifier) {
              throw new Error(`invalid identifier: ${identifier}`);
            }
          }
        }
        switch (release) {
          case "premajor":
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor = 0;
            this.major++;
            this.inc("pre", identifier, identifierBase);
            break;
          case "preminor":
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor++;
            this.inc("pre", identifier, identifierBase);
            break;
          case "prepatch":
            this.prerelease.length = 0;
            this.inc("patch", identifier, identifierBase);
            this.inc("pre", identifier, identifierBase);
            break;
          // If the input is a non-prerelease version, this acts the same as
          // prepatch.
          case "prerelease":
            if (this.prerelease.length === 0) {
              this.inc("patch", identifier, identifierBase);
            }
            this.inc("pre", identifier, identifierBase);
            break;
          case "release":
            if (this.prerelease.length === 0) {
              throw new Error(`version ${this.raw} is not a prerelease`);
            }
            this.prerelease.length = 0;
            break;
          case "major":
            if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) {
              this.major++;
            }
            this.minor = 0;
            this.patch = 0;
            this.prerelease = [];
            break;
          case "minor":
            if (this.patch !== 0 || this.prerelease.length === 0) {
              this.minor++;
            }
            this.patch = 0;
            this.prerelease = [];
            break;
          case "patch":
            if (this.prerelease.length === 0) {
              this.patch++;
            }
            this.prerelease = [];
            break;
          // This probably shouldn't be used publicly.
          // 1.0.0 'pre' would become 1.0.0-0 which is the wrong direction.
          case "pre": {
            const base = Number(identifierBase) ? 1 : 0;
            if (this.prerelease.length === 0) {
              this.prerelease = [base];
            } else {
              let i = this.prerelease.length;
              while (--i >= 0) {
                if (typeof this.prerelease[i] === "number") {
                  this.prerelease[i]++;
                  i = -2;
                }
              }
              if (i === -1) {
                if (identifier === this.prerelease.join(".") && identifierBase === false) {
                  throw new Error("invalid increment argument: identifier already exists");
                }
                this.prerelease.push(base);
              }
            }
            if (identifier) {
              let prerelease = [identifier, base];
              if (identifierBase === false) {
                prerelease = [identifier];
              }
              if (isPrereleaseIdentifier(this.prerelease, identifier)) {
                const prereleaseBase = this.prerelease[identifier.split(".").length];
                if (isNaN(prereleaseBase)) {
                  this.prerelease = prerelease;
                }
              } else {
                this.prerelease = prerelease;
              }
            }
            break;
          }
          default:
            throw new Error(`invalid increment argument: ${release}`);
        }
        this.raw = this.format();
        if (this.build.length) {
          this.raw += `+${this.build.join(".")}`;
        }
        return this;
      }
    };
    module2.exports = SemVer;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/parse.js
var require_parse = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/parse.js"(exports, module2) {
    "use strict";
    var SemVer = require_semver();
    var parse = (version, options, throwErrors = false) => {
      if (version instanceof SemVer) {
        return version;
      }
      try {
        return new SemVer(version, options);
      } catch (er) {
        if (!throwErrors) {
          return null;
        }
        throw er;
      }
    };
    module2.exports = parse;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/lrucache.js
var require_lrucache = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/lrucache.js"(exports, module2) {
    "use strict";
    var LRUCache = class {
      constructor() {
        this.max = 1e3;
        this.map = /* @__PURE__ */ new Map();
      }
      get(key) {
        const value = this.map.get(key);
        if (value === void 0) {
          return void 0;
        } else {
          this.map.delete(key);
          this.map.set(key, value);
          return value;
        }
      }
      delete(key) {
        return this.map.delete(key);
      }
      set(key, value) {
        const deleted = this.delete(key);
        if (!deleted && value !== void 0) {
          if (this.map.size >= this.max) {
            const firstKey = this.map.keys().next().value;
            this.delete(firstKey);
          }
          this.map.set(key, value);
        }
        return this;
      }
    };
    module2.exports = LRUCache;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/compare.js
var require_compare = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/compare.js"(exports, module2) {
    "use strict";
    var SemVer = require_semver();
    var compare = (a, b, loose) => new SemVer(a, loose).compare(new SemVer(b, loose));
    module2.exports = compare;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/eq.js
var require_eq = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/eq.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var eq = (a, b, loose) => compare(a, b, loose) === 0;
    module2.exports = eq;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/neq.js
var require_neq = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/neq.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var neq = (a, b, loose) => compare(a, b, loose) !== 0;
    module2.exports = neq;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/gt.js
var require_gt = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/gt.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var gt = (a, b, loose) => compare(a, b, loose) > 0;
    module2.exports = gt;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/gte.js
var require_gte = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/gte.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var gte = (a, b, loose) => compare(a, b, loose) >= 0;
    module2.exports = gte;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/lt.js
var require_lt = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/lt.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var lt = (a, b, loose) => compare(a, b, loose) < 0;
    module2.exports = lt;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/lte.js
var require_lte = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/lte.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var lte = (a, b, loose) => compare(a, b, loose) <= 0;
    module2.exports = lte;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/cmp.js
var require_cmp = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/cmp.js"(exports, module2) {
    "use strict";
    var eq = require_eq();
    var neq = require_neq();
    var gt = require_gt();
    var gte = require_gte();
    var lt = require_lt();
    var lte = require_lte();
    var cmp = (a, op, b, loose) => {
      switch (op) {
        case "===":
          if (typeof a === "object") {
            a = a.version;
          }
          if (typeof b === "object") {
            b = b.version;
          }
          return a === b;
        case "!==":
          if (typeof a === "object") {
            a = a.version;
          }
          if (typeof b === "object") {
            b = b.version;
          }
          return a !== b;
        case "":
        case "=":
        case "==":
          return eq(a, b, loose);
        case "!=":
          return neq(a, b, loose);
        case ">":
          return gt(a, b, loose);
        case ">=":
          return gte(a, b, loose);
        case "<":
          return lt(a, b, loose);
        case "<=":
          return lte(a, b, loose);
        default:
          throw new TypeError(`Invalid operator: ${op}`);
      }
    };
    module2.exports = cmp;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/classes/comparator.js
var require_comparator = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/classes/comparator.js"(exports, module2) {
    "use strict";
    var ANY = /* @__PURE__ */ Symbol("SemVer ANY");
    var Comparator = class _Comparator {
      static get ANY() {
        return ANY;
      }
      constructor(comp, options) {
        options = parseOptions(options);
        if (comp instanceof _Comparator) {
          if (comp.loose === !!options.loose) {
            return comp;
          } else {
            comp = comp.value;
          }
        }
        comp = comp.trim().split(/\s+/).join(" ");
        debug("comparator", comp, options);
        this.options = options;
        this.loose = !!options.loose;
        this.parse(comp);
        if (this.semver === ANY) {
          this.value = "";
        } else {
          this.value = this.operator + this.semver.version;
        }
        debug("comp", this);
      }
      parse(comp) {
        const r = this.options.loose ? re[t.COMPARATORLOOSE] : re[t.COMPARATOR];
        const m = comp.match(r);
        if (!m) {
          throw new TypeError(`Invalid comparator: ${comp}`);
        }
        this.operator = m[1] !== void 0 ? m[1] : "";
        if (this.operator === "=") {
          this.operator = "";
        }
        if (!m[2]) {
          this.semver = ANY;
        } else {
          this.semver = new SemVer(m[2], this.options.loose);
        }
      }
      toString() {
        return this.value;
      }
      test(version) {
        debug("Comparator.test", version, this.options.loose);
        if (this.semver === ANY || version === ANY) {
          return true;
        }
        if (typeof version === "string") {
          try {
            version = new SemVer(version, this.options);
          } catch (er) {
            return false;
          }
        }
        return cmp(version, this.operator, this.semver, this.options);
      }
      intersects(comp, options) {
        if (!(comp instanceof _Comparator)) {
          throw new TypeError("a Comparator is required");
        }
        if (this.operator === "") {
          if (this.value === "") {
            return true;
          }
          return new Range(comp.value, options).test(this.value);
        } else if (comp.operator === "") {
          if (comp.value === "") {
            return true;
          }
          return new Range(this.value, options).test(comp.semver);
        }
        options = parseOptions(options);
        if (options.includePrerelease && (this.value === "<0.0.0-0" || comp.value === "<0.0.0-0")) {
          return false;
        }
        if (!options.includePrerelease && (this.value.startsWith("<0.0.0") || comp.value.startsWith("<0.0.0"))) {
          return false;
        }
        if (this.operator.startsWith(">") && comp.operator.startsWith(">")) {
          return true;
        }
        if (this.operator.startsWith("<") && comp.operator.startsWith("<")) {
          return true;
        }
        if (this.semver.version === comp.semver.version && this.operator.includes("=") && comp.operator.includes("=")) {
          return true;
        }
        if (cmp(this.semver, "<", comp.semver, options) && this.operator.startsWith(">") && comp.operator.startsWith("<")) {
          return true;
        }
        if (cmp(this.semver, ">", comp.semver, options) && this.operator.startsWith("<") && comp.operator.startsWith(">")) {
          return true;
        }
        return false;
      }
    };
    module2.exports = Comparator;
    var parseOptions = require_parse_options();
    var { safeRe: re, t } = require_re();
    var cmp = require_cmp();
    var debug = require_debug();
    var SemVer = require_semver();
    var Range = require_range();
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/trim-comparator-whitespace.js
var require_trim_comparator_whitespace = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/internal/trim-comparator-whitespace.js"(exports, module2) {
    "use strict";
    var {
      MAX_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      WHITESPACE_CHARACTERS
    } = require_constants();
    var whitespace = new Uint8Array(65536);
    for (const char of WHITESPACE_CHARACTERS) {
      whitespace[char.charCodeAt(0)] = 1;
    }
    var isWhitespace = (char) => char !== void 0 && whitespace[char.charCodeAt(0)] === 1;
    var isVersionPrefix = (char) => char === "v" || char === "=" || isWhitespace(char);
    var isDigit = (char) => char !== void 0 && char >= "0" && char <= "9";
    var isLetter = (char) => char !== void 0 && (char >= "a" && char <= "z" || char >= "A" && char <= "Z");
    var isIdentifierCharacter = (char) => isDigit(char) || isLetter(char) || char === "-";
    var isVersionStart = (char) => isDigit(char) || char === "x" || char === "X" || char === "*";
    var findDigitsEndIndex = (range, start, limit, digitRuns) => {
      if (!isDigit(range[start])) {
        return start;
      }
      if (start >= digitRuns.start && start < digitRuns.end) {
        return Math.min(start + limit, digitRuns.end);
      }
      if (start >= digitRuns.previousStart && start < digitRuns.previousEnd) {
        return Math.min(start + limit, digitRuns.previousEnd);
      }
      let end = start + 1;
      while (isDigit(range[end])) {
        end++;
      }
      digitRuns.previousStart = digitRuns.start;
      digitRuns.previousEnd = digitRuns.end;
      digitRuns.start = start;
      digitRuns.end = end;
      return Math.min(start + limit, end);
    };
    var findVersionNumberEndIndex = (range, start, loose, digitRuns) => {
      if (!loose && range[start] === "0") {
        return start + 1;
      }
      return findDigitsEndIndex(range, start, loose ? MAX_LENGTH : MAX_LENGTH + 1, digitRuns);
    };
    var findPrereleaseIdentifierEndIndex = (range, start, loose, digitRuns) => {
      const digitsEnd = findDigitsEndIndex(range, start, MAX_LENGTH, digitRuns);
      if (isLetter(range[digitsEnd]) || range[digitsEnd] === "-") {
        let end = digitsEnd + 1;
        const limit = end + MAX_SAFE_BUILD_LENGTH;
        while (end < limit && isIdentifierCharacter(range[end])) {
          end++;
        }
        return end;
      }
      return findVersionNumberEndIndex(range, start, loose, digitRuns);
    };
    var findPrereleaseEndIndex = (range, start, loose, digitRuns) => {
      const hyphen = range[start] === "-";
      if (!loose && !hyphen) {
        return start;
      }
      const identifierStart = start + (hyphen ? 1 : 0);
      let end = findPrereleaseIdentifierEndIndex(range, identifierStart, loose, digitRuns);
      if (end === identifierStart) {
        if (!loose || !hyphen) {
          return start;
        }
        end = findPrereleaseIdentifierEndIndex(range, start, loose, digitRuns);
      }
      while (range[end] === ".") {
        const next = findPrereleaseIdentifierEndIndex(range, end + 1, loose, digitRuns);
        if (next === end + 1) {
          break;
        }
        end = next;
      }
      return end;
    };
    var findBuildIdentifierEndIndex = (range, start) => {
      let end = start;
      while (end - start < MAX_SAFE_BUILD_LENGTH && isIdentifierCharacter(range[end])) {
        end++;
      }
      return end;
    };
    var findBuildEndIndex = (range, start) => {
      if (range[start] !== "+") {
        return start;
      }
      let end = findBuildIdentifierEndIndex(range, start + 1);
      if (end === start + 1) {
        return start;
      }
      while (range[end] === ".") {
        const next = findBuildIdentifierEndIndex(range, end + 1);
        if (next === end + 1) {
          break;
        }
        end = next;
      }
      return end;
    };
    var findLooseFullVersionEndIndex = (range, start, digitRuns) => {
      let end = start;
      for (let component = 0; component < 3; component++) {
        const next = findVersionNumberEndIndex(range, end, true, digitRuns);
        if (next === end) {
          return start;
        }
        end = next;
        if (component < 2) {
          if (range[end] !== ".") {
            return start;
          }
          end++;
        }
      }
      const prereleaseEnd = findPrereleaseEndIndex(range, end, true, digitRuns);
      return findBuildEndIndex(range, prereleaseEnd);
    };
    var findPartialVersionComponentEndIndex = (range, start, digitRuns) => {
      if (isDigit(range[start])) {
        return findVersionNumberEndIndex(range, start, false, digitRuns);
      }
      return isVersionStart(range[start]) ? start + 1 : start;
    };
    var findPartialVersionEndIndex = (range, start, digitRuns) => {
      let end = findPartialVersionComponentEndIndex(range, start, digitRuns);
      for (let component = 0; component < 2; component++) {
        if (range[end] !== ".") {
          return end;
        }
        const next = findPartialVersionComponentEndIndex(range, end + 1, digitRuns);
        if (next === end + 1) {
          return end;
        }
        end = next;
      }
      const prereleaseEnd = findPrereleaseEndIndex(range, end, false, digitRuns);
      return findBuildEndIndex(range, prereleaseEnd);
    };
    var findVersionEndIndex = (range, start, digitRuns) => {
      const fullVersionEnd = findLooseFullVersionEndIndex(range, start, digitRuns);
      return fullVersionEnd !== start ? fullVersionEnd : findPartialVersionEndIndex(range, start, digitRuns);
    };
    var findRemovableWhitespaceIndex = (range, matchStart) => {
      let position = matchStart;
      if (isWhitespace(range[position])) {
        position++;
      }
      if (range[position] === "<" || range[position] === ">") {
        position++;
      }
      if (range[position] === "=") {
        position++;
      }
      return isWhitespace(range[position]) ? position : -1;
    };
    var trimComparatorWhitespace = (range) => {
      let result = "";
      let copyFrom = 0;
      let cursor = 0;
      const digitRuns = { start: -1, end: -1, previousStart: -1, previousEnd: -1 };
      while (cursor < range.length) {
        const matchStart = cursor;
        if (range[cursor] === "<" || range[cursor] === ">") {
          cursor++;
        } else if (!isVersionPrefix(range[cursor]) && !isVersionStart(range[cursor])) {
          cursor++;
          continue;
        }
        while (cursor < range.length && isVersionPrefix(range[cursor])) {
          cursor++;
        }
        if (!isVersionStart(range[cursor])) {
          continue;
        }
        const whitespacePosition = findRemovableWhitespaceIndex(range, matchStart);
        if (whitespacePosition !== -1) {
          result += range.slice(copyFrom, whitespacePosition);
          copyFrom = whitespacePosition + 1;
        }
        cursor = findVersionEndIndex(range, cursor, digitRuns);
      }
      return result + range.slice(copyFrom);
    };
    module2.exports = trimComparatorWhitespace;
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/classes/range.js
var require_range = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/classes/range.js"(exports, module2) {
    "use strict";
    var SPACE_CHARACTERS = /\s+/g;
    var Range = class _Range {
      constructor(range, options) {
        options = parseOptions(options);
        if (range instanceof _Range) {
          if (range.loose === !!options.loose && range.includePrerelease === !!options.includePrerelease) {
            return range;
          } else {
            return new _Range(range.raw, options);
          }
        }
        if (range instanceof Comparator) {
          this.raw = range.value;
          this.set = [[range]];
          this.formatted = void 0;
          return this;
        }
        this.options = options;
        this.loose = !!options.loose;
        this.includePrerelease = !!options.includePrerelease;
        this.raw = range.trim().replace(SPACE_CHARACTERS, " ");
        this.set = this.raw.split("||").map((r) => this.parseRange(r.trim())).filter((c) => c.length);
        if (!this.set.length) {
          throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
        }
        if (this.set.length > 1) {
          const first = this.set[0];
          this.set = this.set.filter((c) => !isNullSet(c[0]));
          if (this.set.length === 0) {
            this.set = [first];
          } else if (this.set.length > 1) {
            for (const c of this.set) {
              if (c.length === 1 && isAny(c[0])) {
                this.set = [c];
                break;
              }
            }
          }
        }
        this.formatted = void 0;
      }
      get range() {
        if (this.formatted === void 0) {
          this.formatted = "";
          for (let i = 0; i < this.set.length; i++) {
            if (i > 0) {
              this.formatted += "||";
            }
            const comps = this.set[i];
            for (let k = 0; k < comps.length; k++) {
              if (k > 0) {
                this.formatted += " ";
              }
              this.formatted += comps[k].toString().trim();
            }
          }
        }
        return this.formatted;
      }
      format() {
        return this.range;
      }
      toString() {
        return this.range;
      }
      parseRange(range) {
        range = range.replace(BUILDSTRIPRE, "");
        const memoOpts = (this.options.includePrerelease && FLAG_INCLUDE_PRERELEASE) | (this.options.loose && FLAG_LOOSE);
        const memoKey = memoOpts + ":" + range;
        const cached = cache.get(memoKey);
        if (cached) {
          return cached;
        }
        const loose = this.options.loose;
        const hr = loose ? re[t.HYPHENRANGELOOSE] : re[t.HYPHENRANGE];
        range = range.replace(hr, hyphenReplace(this.options.includePrerelease));
        debug("hyphen replace", range);
        range = trimComparatorWhitespace(range);
        debug("comparator trim", range);
        range = range.replace(re[t.TILDETRIM], tildeTrimReplace);
        debug("tilde trim", range);
        range = range.replace(re[t.CARETTRIM], caretTrimReplace);
        debug("caret trim", range);
        let rangeList = range.split(" ").map((comp) => parseComparator(comp, this.options)).join(" ").split(/\s+/).map((comp) => replaceGTE0(comp, this.options));
        if (loose) {
          rangeList = rangeList.filter((comp) => {
            debug("loose invalid filter", comp, this.options);
            return !!comp.match(re[t.COMPARATORLOOSE]);
          });
        }
        debug("range list", rangeList);
        const rangeMap = /* @__PURE__ */ new Map();
        const comparators = rangeList.map((comp) => new Comparator(comp, this.options));
        for (const comp of comparators) {
          if (isNullSet(comp)) {
            return [comp];
          }
          rangeMap.set(comp.value, comp);
        }
        if (rangeMap.size > 1 && rangeMap.has("")) {
          rangeMap.delete("");
        }
        const result = [...rangeMap.values()];
        cache.set(memoKey, result);
        return result;
      }
      intersects(range, options) {
        if (!(range instanceof _Range)) {
          throw new TypeError("a Range is required");
        }
        return this.set.some((thisComparators) => {
          return isSatisfiable(thisComparators, options) && range.set.some((rangeComparators) => {
            return isSatisfiable(rangeComparators, options) && thisComparators.every((thisComparator) => {
              return rangeComparators.every((rangeComparator) => {
                return thisComparator.intersects(rangeComparator, options);
              });
            });
          });
        });
      }
      // if ANY of the sets match ALL of its comparators, then pass
      test(version) {
        if (!version) {
          return false;
        }
        if (typeof version === "string") {
          try {
            version = new SemVer(version, this.options);
          } catch (er) {
            return false;
          }
        }
        for (let i = 0; i < this.set.length; i++) {
          if (testSet(this.set[i], version, this.options)) {
            return true;
          }
        }
        return false;
      }
    };
    module2.exports = Range;
    var LRU = require_lrucache();
    var cache = new LRU();
    var parseOptions = require_parse_options();
    var Comparator = require_comparator();
    var debug = require_debug();
    var SemVer = require_semver();
    var trimComparatorWhitespace = require_trim_comparator_whitespace();
    var {
      safeRe: re,
      src,
      t,
      tildeTrimReplace,
      caretTrimReplace
    } = require_re();
    var { FLAG_INCLUDE_PRERELEASE, FLAG_LOOSE } = require_constants();
    var BUILDSTRIPRE = new RegExp(src[t.BUILD], "g");
    var isNullSet = (c) => c.value === "<0.0.0-0";
    var isAny = (c) => c.value === "";
    var isSatisfiable = (comparators, options) => {
      let result = true;
      const remainingComparators = comparators.slice();
      let testComparator = remainingComparators.pop();
      while (result && remainingComparators.length) {
        result = remainingComparators.every((otherComparator) => {
          return testComparator.intersects(otherComparator, options);
        });
        testComparator = remainingComparators.pop();
      }
      return result;
    };
    var parseComparator = (comp, options) => {
      comp = comp.replace(re[t.BUILD], "");
      debug("comp", comp, options);
      comp = replaceCarets(comp, options);
      debug("caret", comp);
      comp = replaceTildes(comp, options);
      debug("tildes", comp);
      comp = replaceXRanges(comp, options);
      debug("xrange", comp);
      comp = replaceStars(comp, options);
      debug("stars", comp);
      return comp;
    };
    var isX = (id) => !id || id.toLowerCase() === "x" || id === "*";
    var invalidXRangeOrder = (M, m, p) => isX(M) && !isX(m) || isX(m) && p && !isX(p);
    var replaceTildes = (comp, options) => {
      return comp.trim().split(/\s+/).map((c) => replaceTilde(c, options)).join(" ");
    };
    var replaceTilde = (comp, options) => {
      const r = options.loose ? re[t.TILDELOOSE] : re[t.TILDE];
      const z = options.includePrerelease ? "-0" : "";
      return comp.replace(r, (_, M, m, p, pr) => {
        debug("tilde", comp, _, M, m, p, pr);
        let ret;
        if (isX(M)) {
          ret = "";
        } else if (isX(m)) {
          ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
        } else if (isX(p)) {
          ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
        } else if (pr) {
          debug("replaceTilde pr", pr);
          ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
        } else {
          ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
        }
        debug("tilde return", ret);
        return ret;
      });
    };
    var replaceCarets = (comp, options) => {
      return comp.trim().split(/\s+/).map((c) => replaceCaret(c, options)).join(" ");
    };
    var replaceCaret = (comp, options) => {
      debug("caret", comp, options);
      const r = options.loose ? re[t.CARETLOOSE] : re[t.CARET];
      const z = options.includePrerelease ? "-0" : "";
      return comp.replace(r, (_, M, m, p, pr) => {
        debug("caret", comp, _, M, m, p, pr);
        let ret;
        if (isX(M)) {
          ret = "";
        } else if (isX(m)) {
          ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
        } else if (isX(p)) {
          if (M === "0") {
            ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
          } else {
            ret = `>=${M}.${m}.0${z} <${+M + 1}.0.0-0`;
          }
        } else if (pr) {
          debug("replaceCaret pr", pr);
          if (M === "0") {
            if (m === "0") {
              ret = `>=${M}.${m}.${p}-${pr} <${M}.${m}.${+p + 1}-0`;
            } else {
              ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
            }
          } else {
            ret = `>=${M}.${m}.${p}-${pr} <${+M + 1}.0.0-0`;
          }
        } else {
          debug("no pr");
          if (M === "0") {
            if (m === "0") {
              ret = `>=${M}.${m}.${p} <${M}.${m}.${+p + 1}-0`;
            } else {
              ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
            }
          } else {
            ret = `>=${M}.${m}.${p} <${+M + 1}.0.0-0`;
          }
        }
        debug("caret return", ret);
        return ret;
      });
    };
    var replaceXRanges = (comp, options) => {
      debug("replaceXRanges", comp, options);
      return comp.split(/\s+/).map((c) => replaceXRange(c, options)).join(" ");
    };
    var replaceXRange = (comp, options) => {
      comp = comp.trim();
      const r = options.loose ? re[t.XRANGELOOSE] : re[t.XRANGE];
      return comp.replace(r, (ret, gtlt, M, m, p, pr) => {
        debug("xRange", comp, ret, gtlt, M, m, p, pr);
        if (invalidXRangeOrder(M, m, p)) {
          return comp;
        }
        const xM = isX(M);
        const xm = xM || isX(m);
        const xp = xm || isX(p);
        const anyX = xp;
        if (gtlt === "=" && anyX) {
          gtlt = "";
        }
        pr = options.includePrerelease ? "-0" : "";
        if (xM) {
          if (gtlt === ">" || gtlt === "<") {
            ret = "<0.0.0-0";
          } else {
            ret = "*";
          }
        } else if (gtlt && anyX) {
          if (xm) {
            m = 0;
          }
          p = 0;
          if (gtlt === ">") {
            gtlt = ">=";
            if (xm) {
              M = +M + 1;
              m = 0;
              p = 0;
            } else {
              m = +m + 1;
              p = 0;
            }
          } else if (gtlt === "<=") {
            gtlt = "<";
            if (xm) {
              M = +M + 1;
            } else {
              m = +m + 1;
            }
          }
          if (gtlt === "<") {
            pr = "-0";
          }
          ret = `${gtlt + M}.${m}.${p}${pr}`;
        } else if (xm) {
          ret = `>=${M}.0.0${pr} <${+M + 1}.0.0-0`;
        } else if (xp) {
          ret = `>=${M}.${m}.0${pr} <${M}.${+m + 1}.0-0`;
        }
        debug("xRange return", ret);
        return ret;
      });
    };
    var replaceStars = (comp, options) => {
      debug("replaceStars", comp, options);
      return comp.trim().replace(re[t.STAR], "");
    };
    var replaceGTE0 = (comp, options) => {
      debug("replaceGTE0", comp, options);
      return comp.trim().replace(re[options.includePrerelease ? t.GTE0PRE : t.GTE0], "");
    };
    var hyphenReplace = (incPr) => ($0, from, fM, fm, fp, fpr, fb, to, tM, tm, tp, tpr) => {
      if (isX(fM)) {
        from = "";
      } else if (isX(fm)) {
        from = `>=${fM}.0.0${incPr ? "-0" : ""}`;
      } else if (isX(fp)) {
        from = `>=${fM}.${fm}.0${incPr ? "-0" : ""}`;
      } else if (fpr) {
        from = `>=${from}`;
      } else {
        from = `>=${from}${incPr ? "-0" : ""}`;
      }
      if (isX(tM)) {
        to = "";
      } else if (isX(tm)) {
        to = `<${+tM + 1}.0.0-0`;
      } else if (isX(tp)) {
        to = `<${tM}.${+tm + 1}.0-0`;
      } else if (tpr) {
        to = `<=${tM}.${tm}.${tp}-${tpr}`;
      } else if (incPr) {
        to = `<${tM}.${tm}.${+tp + 1}-0`;
      } else {
        to = `<=${to}`;
      }
      return `${from} ${to}`.trim();
    };
    var testSet = (set, version, options) => {
      for (let i = 0; i < set.length; i++) {
        if (!set[i].test(version)) {
          return false;
        }
      }
      if (version.prerelease.length && !options.includePrerelease) {
        for (let i = 0; i < set.length; i++) {
          debug(set[i].semver);
          if (set[i].semver === Comparator.ANY) {
            continue;
          }
          if (set[i].semver.prerelease.length > 0) {
            const allowed = set[i].semver;
            if (allowed.major === version.major && allowed.minor === version.minor && allowed.patch === version.patch) {
              return true;
            }
          }
        }
        return false;
      }
      return true;
    };
  }
});

// ../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/satisfies.js
var require_satisfies = __commonJS({
  "../../../node_modules/.pnpm/semver@7.8.6/node_modules/semver/functions/satisfies.js"(exports, module2) {
    "use strict";
    var Range = require_range();
    var satisfies = (version, range, options) => {
      try {
        range = new Range(range, options);
      } catch (er) {
        return false;
      }
      return range.test(version);
    };
    module2.exports = satisfies;
  }
});

// ../../../node_modules/.pnpm/@eduardomourar+vscode-wasm-wasi@1.0.3-pre.3/node_modules/@eduardomourar/vscode-wasm-wasi/lib/api/v2.js
var require_v2 = __commonJS({
  "../../../node_modules/.pnpm/@eduardomourar+vscode-wasm-wasi@1.0.3-pre.3/node_modules/@eduardomourar/vscode-wasm-wasi/lib/api/v2.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Wasm2 = void 0;
    var vscode_1 = require("vscode");
    var semverParse = require_parse();
    var semverSatisfies = require_satisfies();
    var Wasm22;
    (function(Wasm23) {
      let $api = void 0;
      let $promise = void 0;
      function api() {
        if ($api === null) {
          throw new Error(`Unable to activate WASM WASI Core extension`);
        }
        if ($api === void 0) {
          throw new Error(`Wasm2 API not yet loaded. Call await Wasm2.load() first.`);
        }
        return $api;
      }
      Wasm23.api = api;
      async function load() {
        if ($promise === null) {
          throw new Error(`Unable to activate WASM WASI Core extension`);
        }
        if ($promise !== void 0) {
          return $promise;
        }
        const wasiCoreExt = vscode_1.extensions.getExtension("ms-vscode.wasm-wasi-core");
        if (wasiCoreExt === void 0) {
          throw new Error(`Unable to load WASM WASI Core extension.`);
        }
        $promise = doLoad(wasiCoreExt);
        return $promise;
      }
      Wasm23.load = load;
      async function doLoad(wasiCoreExt) {
        try {
          const loader = await wasiCoreExt.activate();
          const api2 = loader.load(2);
          if (api2.versions.api === void 0 || api2.versions.api < 2 || api2.preview3 === void 0) {
            throw new Error(`WASM WASI Core extension version ${api2.versions.extension} does not provide API version 2`);
          }
          const extVersion = semverParse(api2.versions.extension);
          if (extVersion === null) {
            throw new Error(`Unable to parse WASM WASI Core extension version: ${api2.versions.extension}`);
          }
          if (!semverSatisfies(extVersion, "^1.0.4")) {
            throw new Error(`WASM WASI Core extension version ${api2.versions.extension} is not compatible with this API version 2`);
          }
          $api = api2;
          return $api;
        } catch (error) {
          $api = null;
          throw error;
        }
      }
    })(Wasm22 || (exports.Wasm2 = Wasm22 = {}));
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
var import_vscode2 = require("vscode");
var import_client = __toESM(require_client());

// src/cdktnTool.ts
var import_vscode = require("vscode");
var import_v2 = __toESM(require_v2());
var import_stdio = __toESM(require_stdio());
var OUT_DIR = "cdktf.out";
var REAL_SYNTH_FILE_NAME = "cdk.tf.json";
var TOFU_SERIAL_FLAG = "-parallelism=1";
var WORKSPACE_MOUNT_POINT = "/workspace";
var TMP_MOUNT_POINT = "/tmp";
var LAMBDA_ASSET_DIR = "lambda";
var LAZY_BARREL_SCOPE = "@cdktn";
var LAZY_BARREL_PACKAGE_PREFIX = "provider-";
var LAZY_BARREL_MARKER = "// cdktn-wasip2: lazy barrel (see applyNodeModulesPatches in cdktnTool.ts)";
var CHANGE_CASE_PATCH_MARKER = "// cdktn-wasip2: ASCII-only CJS replacement (see CHANGE_CASE_DEPENDENCY_PATHS in cdktnTool.ts)";
var CHANGE_CASE_DEPENDENCY_PATHS = ["terraconstructs/node_modules/change-case"];
var CHANGE_CASE_CJS_REPLACEMENT = `${CHANGE_CASE_PATCH_MARKER}
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function snakeCase(value) {
	return value
		.replace(/([a-z\\d])([A-Z])/g, "$1_$2")
		.replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2")
		.replace(/[^A-Za-z0-9]+/g, "_")
		.toLowerCase();
}
exports.snakeCase = snakeCase;
exports.default = { snakeCase };
`;
var ALIASES = {
  ls: "list-stacks",
  list: "list-stacks"
};
var SUBCOMMANDS = /* @__PURE__ */ new Set(["synth", "deploy", "diff", "destroy", "list-stacks"]);
var HELP_ALIASES = /* @__PURE__ */ new Set(["help", "--help", "-h", ""]);
var HELP_TEXT = [
  "cdktn - CDK Terrain playground tool",
  "",
  `  synth         Compile and synthesize to ${OUT_DIR}/stacks/<stack>/${REAL_SYNTH_FILE_NAME}`,
  "  deploy        synth, then `tofu init` + `tofu apply -auto-approve`",
  "  diff          synth, then `tofu init` + `tofu plan`",
  "  destroy       synth, then `tofu init` + `tofu destroy -auto-approve`",
  "  list-stacks   Print the synthesized stack ids (alias: ls, list)",
  "  version       Print the CDK Terrain component's package version",
  "  help          This text"
].join("\n");
function createUnsupportedTerraformExecutor() {
  const unsupported = (name) => () => {
    throw `cdktn: terraform-executor.${name} is unreachable in this host - deploy/diff/destroy run against the real tofu component directly instead`;
  };
  return { init: unsupported("init"), plan: unsupported("plan"), apply: unsupported("apply"), destroy: unsupported("destroy") };
}
function adjustForWasiTofu(json) {
  const parsed = JSON.parse(json);
  if (parsed.terraform?.backend !== void 0) {
    delete parsed.terraform.backend;
  }
  for (const [name, provider] of Object.entries(parsed.terraform?.required_providers ?? {})) {
    provider.source = `terraform.io/builtin/${name}`;
    delete provider.version;
  }
  return JSON.stringify(parsed, void 0, 2);
}
var CdktnTool = class {
  constructor(context, tofu, tsc, esbuild) {
    __publicField(this, "context");
    __publicField(this, "tofu");
    __publicField(this, "tsc");
    __publicField(this, "esbuild");
    __publicField(this, "terraformExecutor", createUnsupportedTerraformExecutor());
    __publicField(this, "component");
    this.context = context;
    this.tofu = tofu;
    this.tsc = tsc;
    this.esbuild = esbuild;
  }
  contributeHandlers(target) {
    target.registerCommandHandler("cdktn", async (_command, args, cwd, stdio, rootFileSystem) => {
      return this.execute(args, cwd, stdio, rootFileSystem);
    });
  }
  async getComponent() {
    if (this.component === void 0) {
      const uri = import_vscode.Uri.joinPath(this.context.extensionUri, "wasm", "cdktn-wasip2", "cdktn.js");
      this.component = import(`${uri.toString()}`);
    }
    return this.component;
  }
  getCoreModuleLoader() {
    const extensionUri = this.context.extensionUri;
    return (name) => WebAssembly.compileStreaming(fetch(import_vscode.Uri.joinPath(extensionUri, "wasm", "cdktn-wasip2", name).toString()));
  }
  async createFilesystem(wasm2, workspaceUri) {
    return {
      adapter: await wasm2.preview3.createFilesystemAdapter(),
      preopens: {
        [TMP_MOUNT_POINT]: await wasm2.preview3.loadDirectoryCapability(await wasm2.preview3.createInMemoryDirectoryHandle()),
        [WORKSPACE_MOUNT_POINT]: await wasm2.preview3.loadDirectoryCapability(wasm2.createVSCodeDirectoryHandle(workspaceUri))
      }
    };
  }
  /** Whether `cwdUri` is a CDKTF app root at all - cdk-terrain's own `synthesize()` reads `cdktf.json` itself to find the (already-`tsc`-compiled) entry point, so this tool only needs to know one exists before calling in, for a clear error instead of an opaque one from inside the component. */
  async hasCdktfJson(cwdUri) {
    try {
      await import_vscode.workspace.fs.stat(import_vscode.Uri.joinPath(cwdUri, "cdktf.json"));
      return true;
    } catch {
      return false;
    }
  }
  /** Reads `node_modules/<packagePath>/<relativeFile>` under the app's own root, or `undefined` if that package isn't one of this app's dependencies at all - `packagePath` may itself cross a nested `node_modules` (see `CHANGE_CASE_DEPENDENCY_PATHS`). */
  async readPackageFile(cwdUri, packagePath, relativeFile) {
    try {
      const bytes = await import_vscode.workspace.fs.readFile(import_vscode.Uri.joinPath(cwdUri, "node_modules", packagePath, relativeFile));
      return new TextDecoder().decode(bytes);
    } catch {
      return void 0;
    }
  }
  async writePackageFile(cwdUri, packagePath, relativeFile, content) {
    await import_vscode.workspace.fs.writeFile(import_vscode.Uri.joinPath(cwdUri, "node_modules", packagePath, relativeFile), new TextEncoder().encode(content));
  }
  /**
   * Patches the handful of real dependencies known not to work as-is
   * under the CDKTN component's own CommonJS loader, in place, directly
   * in this app's own `node_modules` - once this tool stopped bundling
   * the app itself (see the class doc), there's no scratch copy or
   * alias indirection left to apply these to instead. A no-op for any
   * package that isn't actually one of this app's dependencies, and
   * (see `LAZY_BARREL_MARKER`'s own doc) for one already patched.
   */
  async applyNodeModulesPatches(cwdUri) {
    for (const dependencyPath of CHANGE_CASE_DEPENDENCY_PATHS) {
      const source = await this.readPackageFile(cwdUri, dependencyPath, "dist/index.js");
      if (source === void 0 || source.startsWith(CHANGE_CASE_PATCH_MARKER)) {
        continue;
      }
      await this.writePackageFile(cwdUri, dependencyPath, "dist/index.js", CHANGE_CASE_CJS_REPLACEMENT);
    }
    let scopedPackages;
    try {
      scopedPackages = await import_vscode.workspace.fs.readDirectory(import_vscode.Uri.joinPath(cwdUri, "node_modules", LAZY_BARREL_SCOPE));
    } catch {
      scopedPackages = [];
    }
    for (const [name] of scopedPackages) {
      if (!name.startsWith(LAZY_BARREL_PACKAGE_PREFIX)) {
        continue;
      }
      const packageName = `${LAZY_BARREL_SCOPE}/${name}`;
      const barrelSource = await this.readPackageFile(cwdUri, packageName, "lib/index.js");
      if (barrelSource === void 0 || barrelSource.startsWith(LAZY_BARREL_MARKER)) {
        continue;
      }
      const lazyBarrelSource = await this.readPackageFile(cwdUri, packageName, "lib/lazy-index.js");
      if (lazyBarrelSource === void 0) {
        continue;
      }
      await this.writePackageFile(cwdUri, packageName, "lib/index.js", `${LAZY_BARREL_MARKER}
${lazyBarrelSource}`);
    }
  }
  /**
   * Transpiles every `.ts` file directly inside `LAMBDA_ASSET_DIR` (if
   * that directory exists at all - most apps have no Lambda assets of
   * their own) to a sibling `.js`, via the real `esbuild` component -
   * see `LAMBDA_ASSET_DIR`'s own doc for why `esbuild`, not `tsc`.
   * `--outdir` rather than per-file `--outfile`s: with every entry
   * point sharing one directory, esbuild's own `outbase` inference
   * already writes each output right back into that same directory.
   */
  async transpileLambdaAssets(cwd, cwdUri, stdio, rootFileSystem) {
    const lambdaDirUri = import_vscode.Uri.joinPath(cwdUri, LAMBDA_ASSET_DIR);
    let entries;
    try {
      entries = await import_vscode.workspace.fs.readDirectory(lambdaDirUri);
    } catch {
      return true;
    }
    const tsFiles = entries.filter(([name, type]) => type === import_vscode.FileType.File && name.endsWith(".ts")).map(([name]) => name);
    if (tsFiles.length === 0) {
      return true;
    }
    const code = await this.esbuild.run(
      [...tsFiles.map((name) => `${LAMBDA_ASSET_DIR}/${name}`), `--outdir=${LAMBDA_ASSET_DIR}`, "--platform=node", "--format=cjs"],
      cwd,
      stdio,
      rootFileSystem
    );
    return code === 0;
  }
  /**
   * Compiles the app's TypeScript sources with the real `tsc` component
   * (bare invocation - picks up the app's own `tsconfig.json`), transpiles
   * any Lambda asset sources with the real `esbuild` component (see
   * `transpileLambdaAssets`'s own doc), then applies
   * `applyNodeModulesPatches`. There's no app-bundling step: every CDKTN
   * export reads the app's own (now-compiled) entry point and its real
   * `node_modules` directly off the `/workspace` mount itself (see the
   * class doc).
   */
  async compileApp(cwd, cwdUri, stdio, rootFileSystem) {
    const tscCode = await this.tsc.run([], cwd, stdio, rootFileSystem);
    if (tscCode !== 0) {
      return false;
    }
    if (!await this.transpileLambdaAssets(cwd, cwdUri, stdio, rootFileSystem)) {
      return false;
    }
    await this.applyNodeModulesPatches(cwdUri);
    return true;
  }
  /**
   * Instantiates the CDKTN component once for one call into it, with the
   * real workspace mounted at `/workspace` (see `createFilesystem`) and
   * `local:cdktn/terraform-executor` satisfied by `terraformExecutor` -
   * unreachable through this tool's own call pattern (see
   * `createUnsupportedTerraformExecutor`'s doc), but required for the
   * component to instantiate at all.
   *
   * `wasi:clocks/monotonic-clock` is patched with a real (preview3) import
   * scope's `waitFor`/`waitUntil` on top of the preview2 one, same as
   * `tofuTool.ts`'s own `wasi:http/client`/`wasi:http/types` overlay and
   * for the same reason: jco's own sync-call bridge (needed because
   * `local:cdktn/terraform-executor`'s functions are plain synchronous WIT
   * funcs - see `TerraformExecutor`'s doc) calls a `waitFor`/`waitUntil`
   * pair on this import that `@bytecodealliance/preview2-shim`'s clock
   * never defines, only `@bytecodealliance/preview3-shim`'s does
   * (confirmed directly: without this, instantiation fails with
   * "unexpectedly undefined instance import 'waitFor'"). Patched onto the
   * same unversioned key `createPreview2ImportScope` itself uses
   * (confirmed directly: its own keys have no `@0.2.12` suffix) rather
   * than a versioned alias nobody reads, and merged rather than replaced
   * outright - the preview3 shim's clock object only adds `waitFor`/
   * `waitUntil`; it doesn't implement `subscribeDuration`/
   * `subscribeInstant` at all, which this component still needs from the
   * preview2 one.
   */
  async runComponent(stdio, use, workspaceUri) {
    const component = await this.getComponent();
    const wasm2 = await import_v2.Wasm2.load();
    return wasm2.preview3.runPreview2Component(
      component,
      this.getCoreModuleLoader(),
      async () => {
        const cli = {
          arguments: [],
          environment: {},
          initialCwd: WORKSPACE_MOUNT_POINT,
          stdin: { blockingRead: () => new Uint8Array() },
          stdout: { write: (0, import_stdio.writeTo)(stdio, "out") },
          stderr: { write: (0, import_stdio.writeTo)(stdio, "err") }
        };
        const filesystem = await this.createFilesystem(wasm2, workspaceUri);
        const preview2Scope = await wasm2.preview3.createPreview2ImportScope({ cli, filesystem });
        const preview3Scope = await wasm2.preview3.createImportScope({ cli, filesystem });
        const monotonicClock = {
          ...preview2Scope.imports["wasi:clocks/monotonic-clock"],
          ...preview3Scope.imports["wasi:clocks/monotonic-clock"]
        };
        return {
          imports: {
            ...preview2Scope.imports,
            "wasi:clocks/monotonic-clock": monotonicClock,
            "local:cdktn/terraform-executor": this.terraformExecutor
          },
          dispose: async () => {
            await preview2Scope.dispose();
            await preview3Scope.dispose();
          }
        };
      },
      use
    );
  }
  async callExport(name, cwdUri, stdio) {
    return this.runComponent(stdio, async (exports) => {
      try {
        const result = await exports[name]();
        (0, import_stdio.writeTo)(stdio, "out")(new TextEncoder().encode(`${result}
`));
        return 0;
      } catch (error) {
        const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
        (0, import_stdio.writeTo)(stdio, "err")(new TextEncoder().encode(`${message}
`));
        return 1;
      }
    }, cwdUri);
  }
  /** `cdktf.out/manifest.json`, written by `synthesize`'s own `app.synth()` call - the same file a real `cdktn-cli` run reads to find each stack's own working directory. */
  async readManifest(cwdUri) {
    try {
      const bytes = await import_vscode.workspace.fs.readFile(import_vscode.Uri.joinPath(cwdUri, OUT_DIR, "manifest.json"));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch {
      return void 0;
    }
  }
  /** `deploy`/`diff`/`destroy` only support an app that synthesizes exactly one stack - there's no stack selector, matching the CDKTN component's own `deploy`/`diff`/`destroy` restriction (see cdk-terrain's `world.wit`). */
  async singleStack(cwdUri, stdio) {
    const manifest = await this.readManifest(cwdUri);
    if (manifest === void 0) {
      (0, import_stdio.writeTo)(stdio, "err")(new TextEncoder().encode(`cdktn: cannot read ${OUT_DIR}/manifest.json
`));
      return void 0;
    }
    const ids = Object.keys(manifest.stacks ?? {});
    if (ids.length !== 1) {
      (0, import_stdio.writeTo)(stdio, "err")(new TextEncoder().encode(`cdktn: deploy/diff/destroy need exactly one synthesized stack, found ${ids.length}${ids.length ? ` (${ids.join(", ")})` : ""}
`));
      return void 0;
    }
    const [stackId] = ids;
    const workingDirectory = manifest.stacks?.[stackId]?.workingDirectory;
    if (workingDirectory === void 0) {
      (0, import_stdio.writeTo)(stdio, "err")(new TextEncoder().encode(`cdktn: ${OUT_DIR}/manifest.json's stack '${stackId}' has no workingDirectory
`));
      return void 0;
    }
    return { stackId, workingDirectory };
  }
  /** Same adjustment the fixed demo stack previously needed, applied in place to the real app's own synthesized file on disk - `tofu init` otherwise fails on the `http` backend CDKTF writes, and on a real `hashicorp/aws` provider source `tofu init` can't download here (see git history for the fuller rationale). */
  async adjustStackFileOnDisk(cwdUri, stack, stdio) {
    const fileUri = import_vscode.Uri.joinPath(cwdUri, OUT_DIR, stack.workingDirectory, REAL_SYNTH_FILE_NAME);
    const json = new TextDecoder().decode(await import_vscode.workspace.fs.readFile(fileUri));
    await import_vscode.workspace.fs.writeFile(fileUri, new TextEncoder().encode(adjustForWasiTofu(json)));
    (0, import_stdio.writeTo)(stdio, "out")(new TextEncoder().encode(`Adjusted ${OUT_DIR}/${stack.workingDirectory}/${REAL_SYNTH_FILE_NAME} for the WASI tofu build
`));
  }
  /**
   * `deploy`/`diff`/`destroy`: synthesizes the app through the CDKTN
   * component, then drives the real `tofu` component - `init` then
   * `apply`/`plan`/`destroy` - against the one synthesized stack's
   * working directory, in place of the component's own `deploy`/`diff`/
   * `destroy` exports (see `createUnsupportedTerraformExecutor`'s doc).
   */
  async runLifecycle(subcommand, cwd, cwdUri, stdio, rootFileSystem) {
    const synthCode = await this.callExport("synthesize", cwdUri, stdio);
    if (synthCode !== 0) {
      return synthCode;
    }
    const stack = await this.singleStack(cwdUri, stdio);
    if (stack === void 0) {
      return 1;
    }
    await this.adjustStackFileOnDisk(cwdUri, stack, stdio);
    const stackDir = `${cwd.replace(/\/$/, "")}/${OUT_DIR}/${stack.workingDirectory}`;
    const initCode = await this.tofu.run(["init"], stackDir, stdio, rootFileSystem);
    if (initCode !== 0) {
      return initCode;
    }
    if (subcommand === "deploy") {
      return this.tofu.run(["apply", "-auto-approve", TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
    }
    if (subcommand === "diff") {
      return this.tofu.run(["plan", TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
    }
    return this.tofu.run(["destroy", "-auto-approve", TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
  }
  async execute(args, cwd, stdio, rootFileSystem) {
    const subcommand = args[0] ?? "";
    if (HELP_ALIASES.has(subcommand)) {
      (0, import_stdio.writeTo)(stdio, "out")(new TextEncoder().encode(`${HELP_TEXT}
`));
      return 0;
    }
    const cwdUri = await rootFileSystem.toVSCode(cwd);
    if (cwdUri === void 0) {
      (0, import_stdio.writeTo)(stdio, "err")(new TextEncoder().encode(`cdktn: cannot resolve working directory '${cwd}'
`));
      return 1;
    }
    if (subcommand === "version" || subcommand === "--version") {
      return this.runComponent(stdio, async (exports) => {
        try {
          const result = await exports.version();
          (0, import_stdio.writeTo)(stdio, "out")(new TextEncoder().encode(`${result}
`));
          return 0;
        } catch (error) {
          const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
          (0, import_stdio.writeTo)(stdio, "err")(new TextEncoder().encode(`${message}
`));
          return 1;
        }
      }, cwdUri);
    }
    const resolved = ALIASES[subcommand] ?? subcommand;
    if (!SUBCOMMANDS.has(resolved)) {
      (0, import_stdio.writeTo)(stdio, "err")(new TextEncoder().encode(`cdktn: unknown command '${subcommand}'. Run "cdktn help" for the list of commands.
`));
      return 1;
    }
    if (!await this.hasCdktfJson(cwdUri)) {
      (0, import_stdio.writeTo)(stdio, "err")(new TextEncoder().encode(`cdktn: no cdktf.json found in '${cwd}' - run this command from a CDKTF app's root directory
`));
      return 1;
    }
    if (!await this.compileApp(cwd, cwdUri, stdio, rootFileSystem)) {
      return 1;
    }
    if (resolved === "synth") {
      return this.callExport("synthesize", cwdUri, stdio);
    }
    if (resolved === "list-stacks") {
      return this.callExport("listStacks", cwdUri, stdio);
    }
    return this.runLifecycle(resolved, cwd, cwdUri, stdio, rootFileSystem);
  }
};

// src/extension.ts
async function getExtensionApi(id) {
  const ext = import_vscode2.extensions.getExtension(id);
  if (ext === void 0) {
    throw new Error(`${id} not found - check extensionDependencies`);
  }
  return ext.isActive ? ext.exports : await ext.activate();
}
async function activate(context) {
  const webshell = await import_client.WebShell.load();
  const [tofu, tsc, esbuild] = await Promise.all([
    getExtensionApi("playground.opentofu-wasip3"),
    getExtensionApi("playground.typescript-wasip1"),
    getExtensionApi("playground.esbuild-wasip1")
  ]);
  new CdktnTool(context, tofu, tsc, esbuild).contributeHandlers(webshell);
}
//# sourceMappingURL=extension.js.map
