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

// ../wasm-wasi/node_modules/semver/internal/debug.js
var require_debug = __commonJS({
  "../wasm-wasi/node_modules/semver/internal/debug.js"(exports, module2) {
    "use strict";
    var debug = typeof process === "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...args) => console.error("SEMVER", ...args) : () => {
    };
    module2.exports = debug;
  }
});

// ../wasm-wasi/node_modules/semver/internal/constants.js
var require_constants = __commonJS({
  "../wasm-wasi/node_modules/semver/internal/constants.js"(exports, module2) {
    "use strict";
    var SEMVER_SPEC_VERSION = "2.0.0";
    var MAX_LENGTH = 256;
    var MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
    9007199254740991;
    var MAX_SAFE_COMPONENT_LENGTH = 16;
    var MAX_SAFE_BUILD_LENGTH = MAX_LENGTH - 6;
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
      RELEASE_TYPES,
      SEMVER_SPEC_VERSION,
      FLAG_INCLUDE_PRERELEASE: 1,
      FLAG_LOOSE: 2
    };
  }
});

// ../wasm-wasi/node_modules/semver/internal/re.js
var require_re = __commonJS({
  "../wasm-wasi/node_modules/semver/internal/re.js"(exports, module2) {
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

// ../wasm-wasi/node_modules/semver/internal/parse-options.js
var require_parse_options = __commonJS({
  "../wasm-wasi/node_modules/semver/internal/parse-options.js"(exports, module2) {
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

// ../wasm-wasi/node_modules/semver/internal/identifiers.js
var require_identifiers = __commonJS({
  "../wasm-wasi/node_modules/semver/internal/identifiers.js"(exports, module2) {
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

// ../wasm-wasi/node_modules/semver/classes/semver.js
var require_semver = __commonJS({
  "../wasm-wasi/node_modules/semver/classes/semver.js"(exports, module2) {
    "use strict";
    var debug = require_debug();
    var { MAX_LENGTH, MAX_SAFE_INTEGER } = require_constants();
    var { safeRe: re, t } = require_re();
    var parseOptions = require_parse_options();
    var { compareIdentifiers } = require_identifiers();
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
              if (compareIdentifiers(this.prerelease[0], identifier) === 0) {
                if (isNaN(this.prerelease[1])) {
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

// ../wasm-wasi/node_modules/semver/functions/parse.js
var require_parse = __commonJS({
  "../wasm-wasi/node_modules/semver/functions/parse.js"(exports, module2) {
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

// ../wasm-wasi/node_modules/semver/internal/lrucache.js
var require_lrucache = __commonJS({
  "../wasm-wasi/node_modules/semver/internal/lrucache.js"(exports, module2) {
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

// ../wasm-wasi/node_modules/semver/functions/compare.js
var require_compare = __commonJS({
  "../wasm-wasi/node_modules/semver/functions/compare.js"(exports, module2) {
    "use strict";
    var SemVer = require_semver();
    var compare = (a, b, loose) => new SemVer(a, loose).compare(new SemVer(b, loose));
    module2.exports = compare;
  }
});

// ../wasm-wasi/node_modules/semver/functions/eq.js
var require_eq = __commonJS({
  "../wasm-wasi/node_modules/semver/functions/eq.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var eq = (a, b, loose) => compare(a, b, loose) === 0;
    module2.exports = eq;
  }
});

// ../wasm-wasi/node_modules/semver/functions/neq.js
var require_neq = __commonJS({
  "../wasm-wasi/node_modules/semver/functions/neq.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var neq = (a, b, loose) => compare(a, b, loose) !== 0;
    module2.exports = neq;
  }
});

// ../wasm-wasi/node_modules/semver/functions/gt.js
var require_gt = __commonJS({
  "../wasm-wasi/node_modules/semver/functions/gt.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var gt = (a, b, loose) => compare(a, b, loose) > 0;
    module2.exports = gt;
  }
});

// ../wasm-wasi/node_modules/semver/functions/gte.js
var require_gte = __commonJS({
  "../wasm-wasi/node_modules/semver/functions/gte.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var gte = (a, b, loose) => compare(a, b, loose) >= 0;
    module2.exports = gte;
  }
});

// ../wasm-wasi/node_modules/semver/functions/lt.js
var require_lt = __commonJS({
  "../wasm-wasi/node_modules/semver/functions/lt.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var lt = (a, b, loose) => compare(a, b, loose) < 0;
    module2.exports = lt;
  }
});

// ../wasm-wasi/node_modules/semver/functions/lte.js
var require_lte = __commonJS({
  "../wasm-wasi/node_modules/semver/functions/lte.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var lte = (a, b, loose) => compare(a, b, loose) <= 0;
    module2.exports = lte;
  }
});

// ../wasm-wasi/node_modules/semver/functions/cmp.js
var require_cmp = __commonJS({
  "../wasm-wasi/node_modules/semver/functions/cmp.js"(exports, module2) {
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

// ../wasm-wasi/node_modules/semver/classes/comparator.js
var require_comparator = __commonJS({
  "../wasm-wasi/node_modules/semver/classes/comparator.js"(exports, module2) {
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

// ../wasm-wasi/node_modules/semver/classes/range.js
var require_range = __commonJS({
  "../wasm-wasi/node_modules/semver/classes/range.js"(exports, module2) {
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
        range = range.replace(re[t.COMPARATORTRIM], comparatorTrimReplace);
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
    var {
      safeRe: re,
      src,
      t,
      comparatorTrimReplace,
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
    var replaceTildes = (comp, options) => {
      return comp.trim().split(/\s+/).map((c) => replaceTilde(c, options)).join(" ");
    };
    var replaceTilde = (comp, options) => {
      const r = options.loose ? re[t.TILDELOOSE] : re[t.TILDE];
      return comp.replace(r, (_, M, m, p, pr) => {
        debug("tilde", comp, _, M, m, p, pr);
        let ret;
        if (isX(M)) {
          ret = "";
        } else if (isX(m)) {
          ret = `>=${M}.0.0 <${+M + 1}.0.0-0`;
        } else if (isX(p)) {
          ret = `>=${M}.${m}.0 <${M}.${+m + 1}.0-0`;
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
              ret = `>=${M}.${m}.${p}${z} <${M}.${m}.${+p + 1}-0`;
            } else {
              ret = `>=${M}.${m}.${p}${z} <${M}.${+m + 1}.0-0`;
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

// ../wasm-wasi/node_modules/semver/functions/satisfies.js
var require_satisfies = __commonJS({
  "../wasm-wasi/node_modules/semver/functions/satisfies.js"(exports, module2) {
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

// ../wasm-wasi/lib/api/v1.js
var require_v1 = __commonJS({
  "../wasm-wasi/lib/api/v1.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Wasm = exports.Filetype = exports.OpenFlags = exports.PseudoterminalState = void 0;
    var vscode_1 = require("vscode");
    var semverParse = require_parse();
    var semverSatisfies = require_satisfies();
    var PseudoterminalState2;
    (function(PseudoterminalState3) {
      PseudoterminalState3[PseudoterminalState3["free"] = 1] = "free";
      PseudoterminalState3[PseudoterminalState3["idle"] = 2] = "idle";
      PseudoterminalState3[PseudoterminalState3["busy"] = 3] = "busy";
    })(PseudoterminalState2 || (exports.PseudoterminalState = PseudoterminalState2 = {}));
    var OpenFlags;
    (function(OpenFlags2) {
      OpenFlags2.none = 0;
      OpenFlags2.create = 1 << 0;
      OpenFlags2.directory = 1 << 1;
      OpenFlags2.exclusive = 1 << 2;
      OpenFlags2.truncate = 1 << 3;
    })(OpenFlags || (exports.OpenFlags = OpenFlags = {}));
    var Filetype2;
    (function(Filetype3) {
      Filetype3[Filetype3["unknown"] = 0] = "unknown";
      Filetype3[Filetype3["directory"] = 1] = "directory";
      Filetype3[Filetype3["regular_file"] = 2] = "regular_file";
      Filetype3[Filetype3["character_device"] = 3] = "character_device";
    })(Filetype2 || (exports.Filetype = Filetype2 = {}));
    var Wasm4;
    (function(Wasm5) {
      let $api = void 0;
      let $promise = void 0;
      function api() {
        if ($api === null) {
          throw new Error(`Unable to activate WASM WASI Core extension`);
        }
        if ($api === void 0) {
          throw new Error(`Wasm API not yet loaded. Call await Wasm.load() first.`);
        }
        return $api;
      }
      Wasm5.api = api;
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
      Wasm5.load = load;
      async function doLoad(wasiCoreExt) {
        try {
          const loader = await wasiCoreExt.activate();
          try {
            let api2;
            let extVersion;
            if (isAPILoader(loader)) {
              api2 = loader.load(1);
              extVersion = semverParse(api2.versions.extension);
            } else if (isWasmLiteral(loader)) {
              api2 = ensureVersions(loader, 1);
              extVersion = semverParse(api2.versions.extension);
            } else {
              throw new Error(`Invalid WASM WASI Core extension API. Expected to find a 'load' function or a WASM namespace literal.`);
            }
            if (extVersion === null) {
              throw new Error(`Unable to parse WASM WASI Core extension version: ${api2.versions.extension}`);
            }
            if (semverSatisfies(extVersion, "^0.13.3")) {
              $api = api2;
              return $api;
            }
            if (semverSatisfies(extVersion, "^1.0.0")) {
              $api = api2;
              return $api;
            }
            throw new Error(`WASM WASI Core extension version ${api2.versions.extension} is not compatible with this API version ${1}`);
          } catch (error) {
            $api = null;
            throw error;
          }
        } catch (err) {
          $promise = null;
          throw new Error(`Unable to activate WASM WASI Core extension: ${err}`);
        }
      }
      function isAPILoader(value) {
        return typeof value.load === "function";
      }
      function isWasmLiteral(value) {
        return typeof value.createProcess === "function";
      }
      function ensureVersions(wasm, api2) {
        const value = wasm;
        if (value.versions === void 0) {
          if (value.version === void 0) {
            throw new Error(`Invalid WASM WASI Core API. Expected to find a 'version' property.`);
          }
          value.versions = { api: api2, extension: value.version };
        }
        return wasm;
      }
    })(Wasm4 || (exports.Wasm = Wasm4 = {}));
  }
});

// ../wasm-wasi/lib/api/v2.js
var require_v2 = __commonJS({
  "../wasm-wasi/lib/api/v2.js"(exports) {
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

// src/web/extension.ts
var extension_exports = {};
__export(extension_exports, {
  activate: () => activate2,
  deactivate: () => deactivate2
});
module.exports = __toCommonJS(extension_exports);

// src/web/path.ts
var CHAR_DOT = 46;
var CHAR_FORWARD_SLASH = 47;
var ErrorInvalidArgType = class extends Error {
  constructor(name, expected, actual) {
    let determiner;
    if (typeof expected === "string" && expected.indexOf("not ") === 0) {
      determiner = "must not be";
      expected = expected.replace(/^not /, "");
    } else {
      determiner = "must be";
    }
    const type = name.indexOf(".") !== -1 ? "property" : "argument";
    let msg = `The "${name}" ${type} ${determiner} of type ${expected}`;
    msg += `. Received type ${typeof actual}`;
    super(msg);
    __publicField(this, "code");
    this.code = "ERR_INVALID_ARG_TYPE";
  }
};
function validateString(value, name) {
  if (typeof value !== "string") {
    throw new ErrorInvalidArgType(name, "string", value);
  }
}
function isPosixPathSeparator(code) {
  return code === CHAR_FORWARD_SLASH;
}
function normalizeString(path, allowAboveRoot, separator, isPathSeparator) {
  let res = "";
  let lastSegmentLength = 0;
  let lastSlash = -1;
  let dots = 0;
  let code = 0;
  for (let i = 0; i <= path.length; ++i) {
    if (i < path.length) {
      code = path.charCodeAt(i);
    } else if (isPathSeparator(code)) {
      break;
    } else {
      code = CHAR_FORWARD_SLASH;
    }
    if (isPathSeparator(code)) {
      if (lastSlash === i - 1 || dots === 1) {
      } else if (dots === 2) {
        if (res.length < 2 || lastSegmentLength !== 2 || res.charCodeAt(res.length - 1) !== CHAR_DOT || res.charCodeAt(res.length - 2) !== CHAR_DOT) {
          if (res.length > 2) {
            const lastSlashIndex = res.lastIndexOf(separator);
            if (lastSlashIndex === -1) {
              res = "";
              lastSegmentLength = 0;
            } else {
              res = res.slice(0, lastSlashIndex);
              lastSegmentLength = res.length - 1 - res.lastIndexOf(separator);
            }
            lastSlash = i;
            dots = 0;
            continue;
          } else if (res.length !== 0) {
            res = "";
            lastSegmentLength = 0;
            lastSlash = i;
            dots = 0;
            continue;
          }
        }
        if (allowAboveRoot) {
          res += res.length > 0 ? `${separator}..` : "..";
          lastSegmentLength = 2;
        }
      } else {
        if (res.length > 0) {
          res += `${separator}${path.slice(lastSlash + 1, i)}`;
        } else {
          res = path.slice(lastSlash + 1, i);
        }
        lastSegmentLength = i - lastSlash - 1;
      }
      lastSlash = i;
      dots = 0;
    } else if (code === CHAR_DOT && dots !== -1) {
      ++dots;
    } else {
      dots = -1;
    }
  }
  return res;
}
var posix = {
  normalize(path) {
    validateString(path, "path");
    if (path.length === 0) {
      return ".";
    }
    const isAbsolute2 = path.charCodeAt(0) === CHAR_FORWARD_SLASH;
    const trailingSeparator = path.charCodeAt(path.length - 1) === CHAR_FORWARD_SLASH;
    path = normalizeString(path, !isAbsolute2, "/", isPosixPathSeparator);
    if (path.length === 0) {
      if (isAbsolute2) {
        return "/";
      }
      return trailingSeparator ? "./" : ".";
    }
    if (trailingSeparator) {
      path += "/";
    }
    return isAbsolute2 ? `/${path}` : path;
  },
  isAbsolute(path) {
    validateString(path, "path");
    return path.length > 0 && path.charCodeAt(0) === CHAR_FORWARD_SLASH;
  },
  join(...paths2) {
    if (paths2.length === 0) {
      return ".";
    }
    let joined;
    for (let i = 0; i < paths2.length; ++i) {
      const arg = paths2[i];
      validateString(arg, "path");
      if (arg.length > 0) {
        if (joined === void 0) {
          joined = arg;
        } else {
          joined += `/${arg}`;
        }
      }
    }
    if (joined === void 0) {
      return ".";
    }
    return posix.normalize(joined);
  },
  dirname(path) {
    validateString(path, "path");
    if (path.length === 0) {
      return ".";
    }
    const hasRoot = path.charCodeAt(0) === CHAR_FORWARD_SLASH;
    let end = -1;
    let matchedSlash = true;
    for (let i = path.length - 1; i >= 1; --i) {
      if (path.charCodeAt(i) === CHAR_FORWARD_SLASH) {
        if (!matchedSlash) {
          end = i;
          break;
        }
      } else {
        matchedSlash = false;
      }
    }
    if (end === -1) {
      return hasRoot ? "/" : ".";
    }
    if (hasRoot && end === 1) {
      return "//";
    }
    return path.slice(0, end);
  },
  basename(path, ext) {
    if (ext !== void 0) {
      validateString(ext, "ext");
    }
    validateString(path, "path");
    let start = 0;
    let end = -1;
    let matchedSlash = true;
    let i;
    if (ext !== void 0 && ext.length > 0 && ext.length <= path.length) {
      if (ext === path) {
        return "";
      }
      let extIdx = ext.length - 1;
      let firstNonSlashEnd = -1;
      for (i = path.length - 1; i >= 0; --i) {
        const code = path.charCodeAt(i);
        if (code === CHAR_FORWARD_SLASH) {
          if (!matchedSlash) {
            start = i + 1;
            break;
          }
        } else {
          if (firstNonSlashEnd === -1) {
            matchedSlash = false;
            firstNonSlashEnd = i + 1;
          }
          if (extIdx >= 0) {
            if (code === ext.charCodeAt(extIdx)) {
              if (--extIdx === -1) {
                end = i;
              }
            } else {
              extIdx = -1;
              end = firstNonSlashEnd;
            }
          }
        }
      }
      if (start === end) {
        end = firstNonSlashEnd;
      } else if (end === -1) {
        end = path.length;
      }
      return path.slice(start, end);
    }
    for (i = path.length - 1; i >= 0; --i) {
      if (path.charCodeAt(i) === CHAR_FORWARD_SLASH) {
        if (!matchedSlash) {
          start = i + 1;
          break;
        }
      } else if (end === -1) {
        matchedSlash = false;
        end = i + 1;
      }
    }
    if (end === -1) {
      return "";
    }
    return path.slice(start, end);
  },
  extname(path) {
    validateString(path, "path");
    let startDot = -1;
    let startPart = 0;
    let end = -1;
    let matchedSlash = true;
    let preDotState = 0;
    for (let i = path.length - 1; i >= 0; --i) {
      const code = path.charCodeAt(i);
      if (code === CHAR_FORWARD_SLASH) {
        if (!matchedSlash) {
          startPart = i + 1;
          break;
        }
        continue;
      }
      if (end === -1) {
        matchedSlash = false;
        end = i + 1;
      }
      if (code === CHAR_DOT) {
        if (startDot === -1) {
          startDot = i;
        } else if (preDotState !== 1) {
          preDotState = 1;
        }
      } else if (startDot !== -1) {
        preDotState = -1;
      }
    }
    if (startDot === -1 || end === -1 || // We saw a non-dot character immediately before the dot
    preDotState === 0 || // The (right-most) trimmed path component is exactly '..'
    preDotState === 1 && startDot === end - 1 && startDot === startPart + 1) {
      return "";
    }
    return path.slice(startDot, end);
  },
  sep: "/",
  delimiter: ":"
};
var normalize = posix.normalize;
var isAbsolute = posix.isAbsolute;
var join = posix.join;
var dirname = posix.dirname;
var basename = posix.basename;
var extname = posix.extname;
var sep = posix.sep;
var delimiter = posix.delimiter;

// src/common/ral.ts
var _ral;
function RAL() {
  if (_ral === void 0) {
    throw new Error(`No runtime abstraction layer installed`);
  }
  return _ral;
}
((RAL2) => {
  function install(ral) {
    if (ral === void 0) {
      throw new Error(`No runtime abstraction layer provided`);
    }
    _ral = ral;
  }
  RAL2.install = install;
  function isInstalled() {
    return _ral !== void 0;
  }
  RAL2.isInstalled = isInstalled;
})(RAL || (RAL = {}));
var ral_default = RAL;

// src/web/ril.ts
var _ril = Object.freeze({
  path: posix,
  webAssembly: Object.freeze({
    async compile(Uri3) {
      return WebAssembly.compileStreaming(fetch(Uri3.toString()));
    }
  })
});
function RIL() {
  return _ril;
}
((RIL2) => {
  function install() {
    ral_default.install(_ril);
  }
  RIL2.install = install;
})(RIL || (RIL = {}));
if (!ral_default.isInstalled()) {
  ral_default.install(_ril);
}
var ril_default = RIL;

// src/common/extension.ts
var import_vscode4 = require("vscode");
var import_v12 = __toESM(require_v1());

// src/common/webShell.ts
var import_vscode = require("vscode");
var import_v1 = __toESM(require_v1());

// src/common/stdio.ts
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

// src/common/webShell.ts
var paths = ral_default().path;
var _WebShell = class _WebShell {
  constructor(wasm, cwd, prompt = "$ ") {
    __publicField(this, "wasm");
    __publicField(this, "pty");
    __publicField(this, "terminal");
    __publicField(this, "prompt");
    __publicField(this, "cwd");
    this.wasm = wasm;
    this.prompt = prompt;
    this.pty = this.wasm.createPseudoterminal({ history: true });
    this.terminal = import_vscode.window.createTerminal({ name: "wesh", pty: this.pty, isTransient: true });
    this.terminal.show();
    this.cwd = cwd;
  }
  static async initialize(wasm, contributions) {
    this.contributions = contributions;
    this.commandHandlers = /* @__PURE__ */ new Map();
    this.userBin = await wasm.createMemoryFileSystem();
    const fsContributions = _WebShell.contributions.getDirectoryMountPoints().map((entry) => ({ kind: "extensionLocation", extension: entry.extension, path: entry.path, mountPoint: entry.mountPoint }));
    const mountPoints = [
      { kind: "workspaceFolder" },
      { kind: "memoryFileSystem", fileSystem: this.userBin, mountPoint: "/usr/bin" },
      ...fsContributions
    ];
    this.rootFs = await wasm.createRootFileSystem(mountPoints);
    for (const contribution of this.contributions.getCommandMountPoints()) {
      this.registerCommandContribution(contribution);
    }
    this.contributions.onChanged((event) => {
      for (const add of event.commands.added) {
        this.registerCommandContribution(add);
      }
      for (const remove of event.commands.removed) {
        this.unregisterCommandContribution(remove);
      }
    });
  }
  static registerCommandContribution(contribution) {
    const basename2 = paths.basename(contribution.mountPoint);
    const dirname2 = paths.dirname(contribution.mountPoint);
    if (dirname2 === "/usr/bin") {
      this.registerCommandHandler(basename2, async (command, args, cwd, stdio, rootFileSystem) => {
        await contribution.extension.activate();
        return import_vscode.commands.executeCommand(contribution.command, command, args, cwd, stdio, rootFileSystem);
      });
    }
  }
  static unregisterCommandContribution(contribution) {
    const basename2 = paths.basename(contribution.mountPoint);
    this.unregisterCommandHandler(basename2);
  }
  static registerCommandHandler(command, handler) {
    this.userBin.createFile(command, { size: 0n, reader: () => {
      throw new Error("No permissions");
    } });
    this.commandHandlers.set(command, handler);
    this._onDidChangeCommands.fire();
  }
  static unregisterCommandHandler(command) {
    this.commandHandlers.delete(command);
    this._onDidChangeCommands.fire();
  }
  async runCommandLoop() {
    while (true) {
      void this.pty.prompt(this.getPrompt());
      const line = await nextLine(this.pty);
      if (line.length === 0) {
        await this.pty.write("\r\n");
        this.terminal.dispose();
        return;
      }
      await this.pty.write(vscSeq("C"));
      const { command, args } = this.parseCommand(line);
      if (command.trim().length === 0) {
        continue;
      }
      this.pty.setState(import_v1.PseudoterminalState.busy);
      let exitCode;
      switch (command) {
        case "exit":
          this.terminal.dispose();
          return;
        case "pwd":
          void this.pty.write(`${this.cwd}\r
`);
          exitCode = 0;
          break;
        case "cd":
          exitCode = await this.handleCd(args);
          break;
        default:
          const handler = _WebShell.commandHandlers.get(command);
          if (handler !== void 0) {
            try {
              exitCode = await handler(command, args, this.cwd, this.pty.stdio, _WebShell.rootFs);
            } catch (error) {
              const message = error.message ?? error.toString();
              void this.pty.write(`-wesh: executing ${command} failed: ${message}\r
`);
              exitCode = 1;
            }
          } else {
            void this.pty.write(`-wesh: ${command}: command not found\r
`);
            exitCode = 1;
          }
          break;
      }
      this.pty.setState(import_v1.PseudoterminalState.idle);
      await this.pty.write(vscSeq(`E;${line}`));
      await this.pty.write(vscSeq(`D;${exitCode}`));
    }
  }
  async handleCd(args) {
    if (args.length > 1) {
      void this.pty.write(`-wesh: cd: too many arguments\r
`);
      return 1;
    }
    const path = ral_default().path;
    let target = args[0];
    if (!path.isAbsolute(target)) {
      target = path.join(this.cwd, target);
    }
    try {
      const stat = await _WebShell.rootFs.stat(target);
      if (stat.filetype === import_v1.Filetype.directory) {
        this.cwd = target;
        return 0;
      }
    } catch (error) {
    }
    await this.pty.write(`-wesh: cd: ${target}: No such file or directory\r
`);
    return 1;
  }
  parseCommand(line) {
    if (line.endsWith("\n")) {
      line = line.slice(0, -1);
    }
    const items = line.split(" ");
    return { command: items[0], args: items.slice(1).map((arg) => arg.trim()).filter((arg) => arg.length > 0) };
  }
  getPrompt() {
    return (
      // Prompt start
      vscSeq(`A`) + // Cwd property
      vscSeq(`P;Cwd=${this.cwd}`) + // User-visible prompt
      `\x1B[01;34m${this.cwd}\x1B[0m ${this.prompt}` + // Command start
      vscSeq(`B`)
    );
  }
};
__publicField(_WebShell, "contributions");
__publicField(_WebShell, "commandHandlers");
__publicField(_WebShell, "rootFs");
__publicField(_WebShell, "userBin");
// Fired whenever a command handler is registered or unregistered, since that mutates the
// `/usr/bin` memory mount directly rather than through `workspace.fs` - a caller that
// caches a snapshot of the whole root filesystem (see `CoreUtils.filesystemBridge`) has no
// other way to learn that `/usr/bin`'s contents just changed.
__publicField(_WebShell, "_onDidChangeCommands", new import_vscode.EventEmitter());
__publicField(_WebShell, "onDidChangeCommands", _WebShell._onDidChangeCommands.event);
var WebShell = _WebShell;
function vscSeq(data) {
  return `\x1B]633;${data}\x1B\\`;
}

// src/common/api.ts
var ApiLoader = class {
  constructor(context) {
    __publicField(this, "context");
    this.context = context;
  }
  load(_apiVersion) {
    const version = this.context.extension.packageJSON?.version;
    if (typeof version !== "string") {
      throw new Error(`Failed to determine extension version. Found ${version}`);
    }
    return {
      versions: { api: 1, extension: version },
      registerCommandHandler(command, handler) {
        WebShell.registerCommandHandler(command, handler);
      },
      unregisterCommandHandler(command) {
        WebShell.unregisterCommandHandler(command);
      }
    };
  }
};

// src/common/coreUtils.ts
var import_vscode2 = require("vscode");
var import_v2 = __toESM(require_v2());
var EXIT_CODE_INTERRUPTED = 130;
var COMMANDS = {
  basenc: { filesystem: true, addCwd: false, mutatesFilesystem: false },
  cat: { filesystem: true, addCwd: false, mutatesFilesystem: false },
  comm: { filesystem: true, addCwd: false, mutatesFilesystem: false },
  cp: { filesystem: true, addCwd: false, mutatesFilesystem: true },
  date: { filesystem: false, addCwd: false, mutatesFilesystem: false },
  dir: { filesystem: true, addCwd: true, mutatesFilesystem: false },
  echo: { filesystem: false, addCwd: false, mutatesFilesystem: false },
  expand: { filesystem: true, addCwd: false, mutatesFilesystem: false },
  factor: { filesystem: false, addCwd: false, mutatesFilesystem: false },
  head: { filesystem: true, addCwd: false, mutatesFilesystem: false },
  ls: { filesystem: true, addCwd: true, mutatesFilesystem: false },
  mkdir: { filesystem: true, addCwd: false, mutatesFilesystem: true },
  mv: { filesystem: true, addCwd: false, mutatesFilesystem: true },
  printenv: { filesystem: false, addCwd: false, mutatesFilesystem: false },
  realpath: { filesystem: true, addCwd: false, mutatesFilesystem: false },
  rm: { filesystem: true, addCwd: false, mutatesFilesystem: true },
  rmdir: { filesystem: true, addCwd: false, mutatesFilesystem: true },
  sleep: { filesystem: false, addCwd: false, mutatesFilesystem: false },
  tail: { filesystem: true, addCwd: false, mutatesFilesystem: false },
  touch: { filesystem: true, addCwd: false, mutatesFilesystem: true },
  unexpand: { filesystem: true, addCwd: false, mutatesFilesystem: false },
  unlink: { filesystem: true, addCwd: false, mutatesFilesystem: true },
  vdir: { filesystem: true, addCwd: true, mutatesFilesystem: false },
  wc: { filesystem: true, addCwd: false, mutatesFilesystem: false }
};
var CoreUtils = class {
  constructor(context) {
    __publicField(this, "context");
    __publicField(this, "coreUtils");
    // Reused across commands that only read the filesystem: `loadDeviceDriverCapability`
    // walks the whole mounted tree up front, so rebuilding it for every `cat`/`ls` makes
    // even a single small file cost O(entire workspace). Dropped whenever a coreutils command
    // might have changed the structure it describes (see `mutatesFilesystem`), whenever a raw
    // filesystem watcher observes *any* change under a workspace folder - a VS Code editor
    // save, another extension, a Preview 1 process, a direct `workspace.fs` call, all the same
    // as an external one, none of which fire the higher-level `workspace.onDid*Files` events -
    // or after a failed dispose, so the next command rebuilds a fresh one instead of reusing a
    // stale or possibly-corrupted one. The capability also caches file sizes and modification
    // times, so content-only changes (`onDidChange`) must invalidate it too, not just
    // create/delete/rename.
    __publicField(this, "filesystemBridge");
    // Bumped by every invalidation, so `getFilesystemBridge` can tell whether one happened
    // while it was still building a bridge (see there).
    __publicField(this, "filesystemGeneration", 0);
    // Compiling a .wasm core module (unlike importing the generated JS wrapper cached in
    // `coreUtils`) is itself the expensive step; cached by name so repeated commands reuse the
    // same compiled module instead of recompiling the same binaries on every invocation. A
    // failed compile is dropped so the next command retries instead of failing forever.
    __publicField(this, "coreModules", /* @__PURE__ */ new Map());
    this.context = context;
    const watcher = import_vscode2.workspace.createFileSystemWatcher("**/*");
    context.subscriptions.push(
      watcher,
      watcher.onDidCreate(() => this.invalidateFilesystemBridge()),
      watcher.onDidDelete(() => this.invalidateFilesystemBridge()),
      watcher.onDidChange(() => this.invalidateFilesystemBridge()),
      // The workspace filesystem watcher above never fires for this: registering or
      // unregistering a command mutates the `/usr/bin` memory mount directly, not through
      // `workspace.fs`.
      WebShell.onDidChangeCommands(() => this.invalidateFilesystemBridge())
    );
  }
  invalidateFilesystemBridge() {
    this.filesystemBridge = void 0;
    this.filesystemGeneration++;
  }
  contributeHandlers(target) {
    for (const [name, { filesystem, addCwd, mutatesFilesystem }] of Object.entries(COMMANDS)) {
      target.registerCommandHandler(name, async (command, args, cwd, stdio, rootFileSystem) => {
        return this.execute(command, args, cwd, filesystem, addCwd, mutatesFilesystem, stdio, rootFileSystem);
      });
    }
  }
  async getFilesystemBridge(wasm2, rootFileSystem) {
    if (this.filesystemBridge?.rootFileSystem === rootFileSystem) {
      return this.filesystemBridge;
    }
    const generation = this.filesystemGeneration;
    const bridge = await wasm2.preview3.createDeviceDriverFilesystemAdapterForRootFileSystem(rootFileSystem);
    if (this.filesystemGeneration === generation) {
      this.filesystemBridge = { rootFileSystem, ...bridge };
    }
    return bridge;
  }
  async getCoreUtils() {
    if (this.coreUtils === void 0) {
      const uri = import_vscode2.Uri.joinPath(this.context.extensionUri, "wasm", "coreutils-preview3", "coreutils.js");
      const loaded = import(`${uri.toString()}`);
      loaded.catch(() => {
        this.coreUtils = void 0;
      });
      this.coreUtils = loaded;
    }
    return this.coreUtils;
  }
  getCoreModuleLoader() {
    const extensionUri = this.context.extensionUri;
    return (name) => {
      let compiled = this.coreModules.get(name);
      if (compiled === void 0) {
        compiled = ral_default().webAssembly.compile(import_vscode2.Uri.joinPath(extensionUri, "wasm", "coreutils-preview3", name));
        compiled.catch(() => {
          this.coreModules.delete(name);
        });
        this.coreModules.set(name, compiled);
      }
      return compiled;
    };
  }
  async execute(command, args, cwd, needsFilesystem, addCwd, mutatesFilesystem, stdio, rootFileSystem) {
    const abort = new AbortController();
    const ptyTerminal = terminalOf(stdio);
    const ctrlC = ptyTerminal?.onDidCtrlC(() => abort.abort());
    const closed = ptyTerminal?.onDidCloseTerminal(() => abort.abort());
    try {
      const wasm2 = await import_v2.Wasm2.load();
      let newArgs = args;
      let fileFound = false;
      let stdinOperandFound = false;
      if (needsFilesystem) {
        const path = ral_default().path;
        newArgs = args.map((arg) => {
          if (arg === "-") {
            stdinOperandFound = true;
            return arg;
          }
          if (arg.startsWith("-")) {
            return arg;
          }
          fileFound = true;
          return path.isAbsolute(arg) ? arg : path.join(cwd, arg);
        });
        if (!fileFound && !stdinOperandFound && addCwd) {
          newArgs = [...newArgs, cwd];
        }
      }
      newArgs = [command, ...newArgs];
      const stdioIn = stdio.in;
      const terminal = stdioIn?.kind === "terminal" ? stdioIn.terminal : void 0;
      const component = await this.getCoreUtils();
      const exitCode = await this.run(wasm2, component, newArgs, needsFilesystem ? rootFileSystem : void 0, stdio, terminal, abort);
      return abort.signal.aborted ? EXIT_CODE_INTERRUPTED : exitCode;
    } catch (error) {
      this.invalidateFilesystemBridge();
      if (abort.signal.aborted) {
        return EXIT_CODE_INTERRUPTED;
      }
      throw error;
    } finally {
      if (mutatesFilesystem) {
        this.invalidateFilesystemBridge();
      }
      ctrlC?.dispose();
      closed?.dispose();
    }
  }
  run(wasm2, component, newArgs, rootFileSystem, stdio, terminal, abort) {
    return wasm2.preview3.runCommand(
      component,
      this.getCoreModuleLoader(),
      async () => {
        const { adapter, capability } = rootFileSystem !== void 0 ? await this.getFilesystemBridge(wasm2, rootFileSystem) : { adapter: await wasm2.preview3.createFilesystemAdapter(), capability: void 0 };
        return wasm2.preview3.createImportScope({
          cli: {
            arguments: newArgs,
            environment: {},
            // Not the shell's cwd: a cwd equal to a preopen's mount name breaks path resolution.
            // Relative arguments are already made absolute above.
            initialCwd: "/",
            stdin: { blockingRead: terminal !== void 0 ? readlineFrom(terminal, abort.signal) : closedBlockingRead },
            stdout: { write: writeTo(stdio, "out") },
            stderr: { write: writeTo(stdio, "err") }
          },
          filesystem: {
            adapter,
            preopens: capability !== void 0 ? { "/": capability } : {}
          }
        });
      },
      { signal: abort.signal }
    );
  }
};
function terminalOf(stdio) {
  for (const descriptor of [stdio.in, stdio.out, stdio.err]) {
    if (descriptor?.kind === "terminal") {
      return descriptor.terminal;
    }
  }
  return void 0;
}
function closedBlockingRead() {
  throw { tag: "closed" };
}
function readlineFrom(terminal, signal) {
  return async () => {
    let onAbort;
    const aborted = new Promise((resolve) => {
      onAbort = () => resolve(null);
      if (signal.aborted) {
        resolve(null);
      } else {
        signal.addEventListener("abort", onAbort, { once: true });
      }
    });
    let line;
    try {
      line = await Promise.race([nextLine(terminal), aborted]);
    } finally {
      signal.removeEventListener("abort", onAbort);
    }
    if (line === null || line === "") {
      throw { tag: "closed" };
    }
    return new TextEncoder().encode(line);
  };
}

// src/common/webShellContributions.ts
var import_vscode3 = require("vscode");
var CommandMountPointContribution;
((CommandMountPointContribution2) => {
  function is(value) {
    const candidate = value;
    return candidate && typeof candidate.command === "string" && typeof candidate.mountPoint === "string";
  }
  CommandMountPointContribution2.is = is;
})(CommandMountPointContribution || (CommandMountPointContribution = {}));
var DirectoryMountPointContribution;
((DirectoryMountPointContribution2) => {
  function is(value) {
    const candidate = value;
    return candidate && typeof candidate.path === "string" && typeof candidate.mountPoint === "string";
  }
  DirectoryMountPointContribution2.is = is;
})(DirectoryMountPointContribution || (DirectoryMountPointContribution = {}));
var WebShellContributionsImpl = class {
  constructor() {
    __publicField(this, "commandMountPoints");
    __publicField(this, "directoryMountPoints");
    __publicField(this, "_onChanged");
    this.commandMountPoints = [];
    this.directoryMountPoints = [];
    this._onChanged = new import_vscode3.EventEmitter();
  }
  get onChanged() {
    return this._onChanged.event;
  }
  initialize() {
    const { commands: commands3, directories } = this.parseExtensions();
    this.commandMountPoints = commands3;
    this.directoryMountPoints = directories;
    import_vscode3.extensions.onDidChange(() => {
      this.handleExtensionsChanged();
    });
  }
  getCommandMountPoints() {
    return this.commandMountPoints;
  }
  getDirectoryMountPoints() {
    return this.directoryMountPoints;
  }
  parseExtensions() {
    const result = { commands: [], directories: [] };
    for (const extension of import_vscode3.extensions.all) {
      const packageJSON = extension.packageJSON;
      const mountPoints = packageJSON?.contributes?.webShellMountPoints;
      if (mountPoints !== void 0) {
        for (const mountPoint of mountPoints) {
          if (CommandMountPointContribution.is(mountPoint)) {
            result.commands.push(Object.assign({ extension }, mountPoint));
          } else if (DirectoryMountPointContribution.is(mountPoint)) {
            result.directories.push(Object.assign({}, mountPoint, { extension }));
          }
        }
      }
    }
    return result;
  }
  handleExtensionsChanged() {
    const { commands: commands3, directories } = this.parseExtensions();
    const oldCommands = new Map(this.commandMountPoints.map((command) => [command.command, command]));
    const newCommands = new Map(commands3.map((command) => [command.command, command]));
    const addedCommands = [];
    const removedCommands = [];
    for (const [command, newCommand] of newCommands) {
      if (oldCommands.has(command)) {
        oldCommands.delete(command);
      } else {
        addedCommands.push(newCommand);
      }
    }
    for (const oldCommand of oldCommands.values()) {
      removedCommands.push(oldCommand);
    }
    const oldDirectories = new Map(this.directoryMountPoints.map((directory) => [import_vscode3.Uri.joinPath(directory.extension.extensionUri, directory.path).toString(), directory]));
    const newDirectories = new Map(directories.map((directory) => [import_vscode3.Uri.joinPath(directory.extension.extensionUri, directory.path).toString(), directory]));
    const addedDirectories = [];
    const removedDirectories = [];
    for (const [path, newDirectory] of newDirectories) {
      if (oldDirectories.has(path)) {
        oldDirectories.delete(path);
      } else {
        addedDirectories.push(newDirectory);
      }
    }
    for (const oldDirectory of oldDirectories.values()) {
      removedDirectories.push(oldDirectory);
    }
    this._onChanged.fire({ commands: { added: addedCommands, removed: removedCommands }, directories: { added: addedDirectories, removed: removedDirectories } });
  }
};
var WebShellContributions = new WebShellContributionsImpl();
WebShellContributions.initialize();

// src/common/extension.ts
async function activate(context) {
  const wasm = await import_v12.Wasm.load();
  await WebShell.initialize(wasm, WebShellContributions);
  new CoreUtils(context).contributeHandlers(WebShell);
  import_vscode4.commands.registerCommand("ms-vscode.webshell.create", async () => {
    const webShell = new WebShell(wasm, "/workspace");
    void webShell.runCommandLoop();
  });
  return new ApiLoader(context);
}
function deactivate() {
  return Promise.resolve();
}

// src/web/extension.ts
ril_default.install();
var activate2 = activate;
var deactivate2 = deactivate;
//# sourceMappingURL=extension.js.map
