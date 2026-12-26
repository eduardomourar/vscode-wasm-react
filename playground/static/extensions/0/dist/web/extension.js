"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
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
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var __privateWrapper = (obj, member, setter, getter) => ({
  set _(value) {
    __privateSet(obj, member, value, setter);
  },
  get _() {
    return __privateGet(obj, member, getter);
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/common/resource.js
function ResourceBase() {
}
var WasiResource;
var init_resource = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/common/resource.js"() {
    ResourceBase.prototype = null;
    WasiResource = Object.setPrototypeOf(ResourceBase, null);
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/common.js
function checkedU64(value, name) {
  if (typeof value !== "bigint" || value < 0n || value > MAX_U64) {
    throw new TypeError(`${name} must be a valid u64`);
  }
  return value;
}
function checkedU64AsNumber(value, name) {
  checkedU64(value, name);
  if (value > BigInt(Number.MAX_SAFE_INTEGER)) {
    throw new RangeError(`${name} exceeds JavaScript's safe integer range`);
  }
  return Number(value);
}
var MAX_U64;
var init_common = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/common.js"() {
    MAX_U64 = (1n << 64n) - 1n;
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/io.js
function closed() {
  throw { tag: "closed" };
}
var id, symbolDispose, checkedLength, IoError, ioErrorCreate, _open, _children, _InputStream, InputStream, inputStreamCreate, _permit, _children2, _OutputStream, OutputStream, outputStreamCreate, _source, _invalid, _disposed, _wait, _abortWait, _disposeCallbacks, _Pollable_instances, unusableError_fn, assertUsable_fn, _Pollable, Pollable, pollableCreate;
var init_io = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/io.js"() {
    init_resource();
    init_common();
    id = 0;
    symbolDispose = Symbol.dispose || /* @__PURE__ */ Symbol.for("dispose");
    checkedLength = (len, name = "length") => checkedU64AsNumber(len, name);
    IoError = class extends WasiResource {
      constructor(message = "") {
        super();
        __publicField(this, "message");
        this.message = message;
      }
      toDebugString() {
        return this.message;
      }
    };
    ioErrorCreate = (message) => new IoError(message);
    _InputStream = class _InputStream extends WasiResource {
      constructor() {
        super(...arguments);
        __publicField(this, "id");
        __publicField(this, "handler");
        __privateAdd(this, _open, true);
        __privateAdd(this, _children, /* @__PURE__ */ new Set());
      }
      static _create(handler2) {
        const stream = new _InputStream();
        if (!handler2) {
          console.trace("no handler");
        }
        stream.id = ++id;
        stream.handler = handler2;
        return stream;
      }
      read(len) {
        checkedLength(len);
        if (!__privateGet(this, _open)) {
          closed();
        }
        if (this.handler.read) {
          return this.handler.read.call(this, len);
        }
        return this.handler.blockingRead.call(this, len);
      }
      blockingRead(len) {
        checkedLength(len);
        if (!__privateGet(this, _open)) {
          closed();
        }
        return this.handler.blockingRead.call(this, len);
      }
      skip(len) {
        checkedLength(len);
        if (!__privateGet(this, _open)) {
          closed();
        }
        if (this.handler.skip) {
          return this.handler.skip.call(this, len);
        }
        if (this.handler.read) {
          const bytes = this.handler.read.call(this, len);
          return BigInt(bytes.byteLength);
        }
        return this.blockingSkip.call(this, len);
      }
      blockingSkip(len) {
        checkedLength(len);
        if (!__privateGet(this, _open)) {
          closed();
        }
        if (this.handler.blockingSkip) {
          return this.handler.blockingSkip.call(this, len);
        }
        const bytes = this.handler.blockingRead.call(this, len);
        return BigInt(bytes.byteLength);
      }
      subscribe() {
        if (!__privateGet(this, _open)) {
          return pollableCreate();
        }
        const pollable = this.handler.subscribe ? this.handler.subscribe.call(this) : pollableCreate();
        if (pollable instanceof Pollable) {
          __privateGet(this, _children).add(pollable);
          pollable._onDispose(() => __privateGet(this, _children).delete(pollable));
        }
        return pollable;
      }
      [symbolDispose]() {
        if (!__privateGet(this, _open)) {
          return;
        }
        __privateSet(this, _open, false);
        for (const child2 of __privateGet(this, _children)) {
          child2._invalidate();
        }
        __privateGet(this, _children).clear();
        if (this.handler.drop) {
          this.handler.drop.call(this);
        }
      }
    };
    _open = new WeakMap();
    _children = new WeakMap();
    InputStream = _InputStream;
    inputStreamCreate = InputStream._create;
    delete InputStream._create;
    _OutputStream = class _OutputStream extends WasiResource {
      constructor() {
        super(...arguments);
        __publicField(this, "id");
        __publicField(this, "open");
        __publicField(this, "handler");
        __privateAdd(this, _permit, 0n);
        __privateAdd(this, _children2, /* @__PURE__ */ new Set());
      }
      static _create(handler2) {
        const stream = new _OutputStream();
        if (!handler2) {
          console.trace("no handler");
        }
        stream.id = ++id;
        stream.open = true;
        stream.handler = handler2;
        return stream;
      }
      checkWrite() {
        if (!this.open) {
          closed();
        }
        if (this.handler.checkWrite) {
          const permit = this.handler.checkWrite.call(this);
          checkedLength(permit, "write permit");
          __privateSet(this, _permit, permit);
          return permit;
        }
        __privateSet(this, _permit, 1000000n);
        return __privateGet(this, _permit);
      }
      write(buf) {
        if (!this.open) {
          closed();
        }
        if (BigInt(buf.byteLength) > __privateGet(this, _permit)) {
          throw new Error("write exceeds the permit returned by checkWrite");
        }
        __privateSet(this, _permit, __privateGet(this, _permit) - BigInt(buf.byteLength));
        this.handler.write.call(this, buf);
      }
      blockingWriteAndFlush(buf) {
        if (!this.open) {
          closed();
        }
        if (buf.byteLength > 4096) {
          throw new RangeError("blockingWriteAndFlush accepts at most 4096 bytes");
        }
        if (this.handler.blockingWriteAndFlush) {
          return this.handler.blockingWriteAndFlush.call(this, buf);
        }
        this.handler.write.call(this, buf);
        if (this.handler.blockingFlush) {
          this.handler.blockingFlush.call(this);
        } else {
          this.handler.flush?.call(this);
        }
      }
      flush() {
        if (!this.open) {
          closed();
        }
        __privateSet(this, _permit, 0n);
        if (this.handler.flush) {
          this.handler.flush.call(this);
        }
      }
      blockingFlush() {
        if (!this.open) {
          closed();
        }
        if (this.handler.blockingFlush) {
          this.handler.blockingFlush.call(this);
        } else {
          this.handler.flush?.call(this);
        }
      }
      writeZeroes(len) {
        const length = checkedLength(len);
        if (len > __privateGet(this, _permit)) {
          throw new Error("write exceeds the permit returned by checkWrite");
        }
        this.write.call(this, new Uint8Array(length));
      }
      blockingWriteZeroesAndFlush(len) {
        const length = checkedLength(len);
        if (length > 4096) {
          throw new RangeError("blockingWriteZeroesAndFlush accepts at most 4096 bytes");
        }
        this.blockingWriteAndFlush.call(this, new Uint8Array(length));
      }
      splice(src, len) {
        const spliceLen = Math.min(checkedLength(len), Number(this.checkWrite.call(this)));
        const bytes = src.read(BigInt(spliceLen));
        this.write.call(this, bytes);
        return BigInt(bytes.byteLength);
      }
      blockingSplice(src, len) {
        const spliceLen = Math.min(checkedLength(len), Number(this.checkWrite.call(this)));
        const bytes = src.blockingRead(BigInt(spliceLen));
        this.write.call(this, bytes);
        return BigInt(bytes.byteLength);
      }
      subscribe() {
        if (!this.open) {
          return pollableCreate();
        }
        const pollable = this.handler.subscribe ? this.handler.subscribe.call(this) : pollableCreate();
        if (pollable instanceof Pollable) {
          __privateGet(this, _children2).add(pollable);
          pollable._onDispose(() => __privateGet(this, _children2).delete(pollable));
        }
        return pollable;
      }
      [symbolDispose]() {
        if (!this.open) {
          return;
        }
        this.open = false;
        __privateSet(this, _permit, 0n);
        for (const child2 of __privateGet(this, _children2)) {
          child2._invalidate();
        }
        __privateGet(this, _children2).clear();
        this.handler.drop?.call(this);
      }
    };
    _permit = new WeakMap();
    _children2 = new WeakMap();
    OutputStream = _OutputStream;
    outputStreamCreate = OutputStream._create;
    delete OutputStream._create;
    _Pollable = class _Pollable extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _Pollable_instances);
        __privateAdd(this, _source, { ready: () => true, wait: () => Promise.resolve() });
        __privateAdd(this, _invalid, false);
        __privateAdd(this, _disposed, false);
        __privateAdd(this, _wait, null);
        __privateAdd(this, _abortWait, null);
        __privateAdd(this, _disposeCallbacks, []);
      }
      static _create(source) {
        const pollable = new _Pollable();
        if (source instanceof Promise) {
          let ready = false;
          const wait = source.then(() => {
            ready = true;
          }, () => {
            ready = true;
          });
          __privateSet(pollable, _source, { ready: () => ready, wait: () => wait });
        } else if (source) {
          __privateSet(pollable, _source, source);
        }
        return pollable;
      }
      ready() {
        __privateMethod(this, _Pollable_instances, assertUsable_fn).call(this);
        return __privateGet(this, _source).ready();
      }
      block() {
        __privateMethod(this, _Pollable_instances, assertUsable_fn).call(this);
        if (__privateGet(this, _source).ready()) {
          return Promise.resolve();
        }
        if (!__privateGet(this, _wait)) {
          const sourceWait = Promise.resolve(__privateGet(this, _source).wait());
          __privateSet(this, _wait, new Promise((resolve, reject) => {
            __privateSet(this, _abortWait, resolve);
            sourceWait.then(() => resolve(), reject);
          }).finally(() => {
            __privateSet(this, _wait, null);
            __privateSet(this, _abortWait, null);
          }));
        }
        return __privateGet(this, _wait);
      }
      _onDispose(callback) {
        if (__privateGet(this, _disposed)) {
          callback();
        } else {
          __privateGet(this, _disposeCallbacks).push(callback);
        }
      }
      _invalidate() {
        var _a2;
        if (__privateGet(this, _invalid) || __privateGet(this, _disposed)) {
          return;
        }
        __privateSet(this, _invalid, true);
        (_a2 = __privateGet(this, _abortWait)) == null ? void 0 : _a2.call(this);
      }
      [symbolDispose]() {
        var _a2;
        if (__privateGet(this, _disposed)) {
          return;
        }
        __privateSet(this, _disposed, true);
        (_a2 = __privateGet(this, _abortWait)) == null ? void 0 : _a2.call(this);
        for (const callback of __privateGet(this, _disposeCallbacks).splice(0)) {
          callback();
        }
      }
    };
    _source = new WeakMap();
    _invalid = new WeakMap();
    _disposed = new WeakMap();
    _wait = new WeakMap();
    _abortWait = new WeakMap();
    _disposeCallbacks = new WeakMap();
    _Pollable_instances = new WeakSet();
    unusableError_fn = function() {
      if (__privateGet(this, _disposed)) {
        return new Error("pollable has been disposed");
      }
      if (__privateGet(this, _invalid)) {
        return new Error("pollable's parent resource has been disposed");
      }
      return null;
    };
    assertUsable_fn = function() {
      const error2 = __privateMethod(this, _Pollable_instances, unusableError_fn).call(this);
      if (error2) {
        throw error2;
      }
    };
    Pollable = _Pollable;
    pollableCreate = Pollable._create;
    delete Pollable._create;
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/config.js
function _setCwd(cwd) {
  _cwd = cwd;
}
function _getCwd() {
  return _cwd;
}
var _cwd;
var init_config = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/config.js"() {
    _cwd = "/";
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/environment.js
function _setEnv(envObj) {
  _env = Object.entries(envObj);
}
function _setArgs(args) {
  _args = args;
}
var _env, _args, _cwd2, environment;
var init_environment = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/environment.js"() {
    init_config();
    _env = [];
    _args = [];
    _cwd2 = "/";
    environment = {
      getEnvironment() {
        return _env;
      },
      getArguments() {
        return _args;
      },
      initialCwd() {
        return _cwd2;
      }
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/cli.js
function createExit(onExit) {
  return {
    exit(status) {
      const code2 = status.tag === "err" ? 1 : 0;
      onExit?.(code2);
      throw new ComponentExit(code2);
    },
    exitWithCode(code2) {
      onExit?.(code2);
      throw new ComponentExit(code2);
    }
  };
}
function _setStdin(handler2) {
  stdinStream.handler = handler2;
}
function _setStderr(handler2) {
  stderrStream.handler = handler2;
}
function _setStdout(handler2) {
  stdoutStream.handler = handler2;
}
function consoleStream(writeLine) {
  const decoder2 = new TextDecoder();
  let pending = "";
  const emitCompleteLines = () => {
    const lines = pending.split("\n");
    pending = lines.pop();
    for (const line of lines) {
      writeLine(line.endsWith("\r") ? line.slice(0, -1) : line);
    }
  };
  const flush = () => {
    pending += decoder2.decode();
    if (pending) {
      writeLine(pending);
    }
    pending = "";
  };
  return {
    write(contents) {
      pending += decoder2.decode(contents, { stream: true });
      emitCompleteLines();
    },
    flush,
    blockingFlush() {
      this.flush?.();
    },
    // OutputStream marks itself closed before calling the handler's drop.
    drop: flush
  };
}
var symbolDispose2, ComponentExit, exit, stdinStream, stdoutStream, stderrStream, stdin, stdout, stderr, terminalStderr, terminalStdin, terminalStdout;
var init_cli = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/cli.js"() {
    init_resource();
    init_io();
    init_environment();
    init_config();
    symbolDispose2 = Symbol.dispose ?? /* @__PURE__ */ Symbol.for("dispose");
    ComponentExit = class extends Error {
      constructor(code2) {
        super(`Component exited ${code2 === 0 ? "successfully" : "with error"}`);
        __publicField(this, "exitError", true);
        __publicField(this, "code");
        this.code = code2;
      }
    };
    exit = createExit();
    stdinStream = inputStreamCreate({
      blockingRead() {
        throw { tag: "closed" };
      },
      subscribe() {
        return pollableCreate();
      },
      [symbolDispose2]() {
      }
    });
    stdoutStream = outputStreamCreate(consoleStream((line) => console.log(line)));
    stderrStream = outputStreamCreate(consoleStream((line) => console.error(line)));
    stdin = {
      getStdin() {
        return stdinStream;
      }
    };
    stdout = {
      getStdout() {
        return stdoutStream;
      }
    };
    stderr = {
      getStderr() {
        return stderrStream;
      }
    };
    terminalStderr = {
      getTerminalStderr() {
        return void 0;
      }
    };
    terminalStdin = {
      getTerminalStdin() {
        return void 0;
      }
    };
    terminalStdout = {
      getTerminalStdout() {
        return void 0;
      }
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/environment.js
function _setCwd2(cwd) {
  initialCwd = cwd;
  _setCwd(cwd);
}
function getEnvironment() {
  return environment.getEnvironment();
}
function getArguments() {
  return environment.getArguments();
}
function getInitialCwd() {
  return initialCwd;
}
var initialCwd, environment_default;
var init_environment2 = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/environment.js"() {
    init_cli();
    initialCwd = environment.initialCwd();
    environment_default = {
      getEnvironment,
      getArguments,
      getInitialCwd
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/exit.js
function exit2(status) {
  exit.exit(status);
}
function exitWithCode(statusCode) {
  exitWithCodeV2.exitWithCode(statusCode);
}
var exitWithCodeV2, exit_default;
var init_exit = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/exit.js"() {
    init_cli();
    exitWithCodeV2 = exit;
    exit_default = {
      exit: exit2,
      exitWithCode
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/run.js
async function run() {
  if (!handler) {
    throw new Error("wasi:cli/run import is not configured");
  }
  await handler();
}
function _setRun(next) {
  const previous = handler;
  handler = next;
  return previous;
}
var handler, run_default;
var init_run = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/run.js"() {
    run_default = {
      run
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/streams.js
function byteChunk(value) {
  if (value instanceof Uint8Array) {
    return value;
  }
  if (value instanceof ArrayBuffer) {
    return new Uint8Array(value);
  }
  if (Array.isArray(value)) {
    return Uint8Array.from(value);
  }
  if (typeof value === "number") {
    if (!Number.isInteger(value) || value < 0 || value > 255) {
      throw new RangeError(`invalid byte stream value: ${value}`);
    }
    return Uint8Array.of(value);
  }
  if (typeof value === "string") {
    return new TextEncoder().encode(value);
  }
  throw new TypeError("byte stream values must be bytes or byte arrays");
}
function isIteratorResult(value) {
  return value !== null && typeof value === "object" && "done" in value;
}
async function* byteChunks(data) {
  const stream = data;
  if (typeof stream.read === "function") {
    while (true) {
      const value = await stream.read({ count: BYTE_CHUNK_SIZE });
      if (isIteratorResult(value)) {
        if (value.done) {
          return;
        }
        yield byteChunk(value.value);
      } else if (value === null) {
        return;
      } else {
        yield byteChunk(value);
      }
    }
  }
  if (typeof stream[Symbol.asyncIterator] === "function") {
    for await (const value of stream) {
      yield byteChunk(value);
    }
    return;
  }
  throw new TypeError("byte stream must provide read() or [Symbol.asyncIterator]()");
}
async function writeToPreview2Output(data, output) {
  for await (const bytes of byteChunks(data)) {
    for (let offset = 0; offset < bytes.byteLength; offset += P2_WRITE_CHUNK_SIZE) {
      output.blockingWriteAndFlush(bytes.subarray(offset, offset + P2_WRITE_CHUNK_SIZE));
    }
  }
  output.blockingFlush();
}
function readableFromPreview2Input(input, errorCode) {
  let resolveResult = () => {
  };
  const result = new Promise((resolve) => resolveResult = resolve);
  let settled = false;
  const settle = (value) => {
    if (!settled) {
      settled = true;
      resolveResult(value);
    }
  };
  const readable = new ReadableStream({
    async pull(controller) {
      try {
        const bytes = await input.blockingRead(BigInt(BYTE_CHUNK_SIZE));
        for (const byte of bytes) {
          controller.enqueue(byte);
        }
      } catch (error2) {
        if (error2?.tag === "closed") {
          controller.close();
          settle({ tag: "ok", val: void 0 });
          return;
        }
        settle({ tag: "err", val: errorCode(error2) });
        controller.error(error2);
      }
    },
    cancel() {
      settle({ tag: "ok", val: void 0 });
    }
  });
  return [readable, result];
}
function preview2StreamErrorCode(error2) {
  const code2 = error2?.code;
  if (code2 === "EPIPE" || code2 === "ERR_STREAM_PREMATURE_CLOSE") {
    return "pipe";
  }
  if (code2 === "ERR_ENCODING_INVALID_ENCODED_DATA") {
    return "illegal-byte-sequence";
  }
  return "io";
}
var BYTE_CHUNK_SIZE, P2_WRITE_CHUNK_SIZE;
var init_streams = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/streams.js"() {
    BYTE_CHUNK_SIZE = 64 * 1024;
    P2_WRITE_CHUNK_SIZE = 4096;
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/output.js
function outputReader(data) {
  let next;
  let dispose;
  let interrupt = false;
  if (typeof data.read === "function") {
    const reader = data;
    next = (options) => reader.read(options);
    const close = reader[SYMBOL_DISPOSE] ?? reader.close ?? reader.cancel;
    dispose = () => close?.call(reader);
    interrupt = !close;
  } else if (typeof data.getReader === "function") {
    const reader = data.getReader();
    next = async () => {
      try {
        const result = await reader.read();
        if (result.done) {
          reader.releaseLock();
        }
        return result;
      } catch (error2) {
        reader.releaseLock();
        throw error2;
      }
    };
    dispose = () => {
      const cancelled = reader.cancel();
      reader.releaseLock();
      return cancelled;
    };
  } else {
    const iterator = data[Symbol.asyncIterator]();
    next = () => iterator.next();
    dispose = () => iterator.return?.();
    interrupt = true;
  }
  let ended = false;
  let finishRead;
  return {
    /** Read one chunk, allowing shutdown to interrupt a suspended async iterator. */
    async read(options) {
      if (ended) {
        return null;
      }
      const closed3 = new Promise((resolve) => {
        finishRead = () => resolve(null);
      });
      try {
        const reading = next(options);
        const result = await (interrupt ? Promise.race([reading, closed3]) : reading);
        if (result === null || result && typeof result === "object" && "done" in result && result.done) {
          ended = true;
        }
        return result;
      } finally {
        finishRead = void 0;
      }
    },
    /** Stop further reads while preserving an in-flight generated stream copy. */
    close() {
      if (ended) {
        return;
      }
      ended = true;
      if (interrupt) {
        finishRead?.();
      }
      Promise.resolve(dispose()).catch(() => {
      });
    }
  };
}
function createOutput(getOutput, setOutput) {
  const transfers = /* @__PURE__ */ new Set();
  let drain;
  function setHandler(handler2, acknowledge) {
    setOutput(handler2);
    drain = acknowledge;
  }
  const output = {
    /** Transfer stream bytes using the existing synchronous output handler contract. */
    async writeViaStream(data) {
      try {
        const reader = outputReader(data);
        const transfer = { close: () => reader.close(), finished: null };
        transfers.add(transfer);
        const finished = writeToPreview2Output(reader, getOutput()).then(() => ({ tag: "ok", val: void 0 })).catch((error2) => {
          reader.close();
          return { tag: "err", val: preview2StreamErrorCode(error2) };
        }).finally(() => transfers.delete(transfer));
        transfer.finished = finished;
        return await finished;
      } catch (error2) {
        return { tag: "err", val: preview2StreamErrorCode(error2) };
      }
    },
    /** Flush the destination and await its optional acknowledgement without guest EOF. */
    async _flush() {
      const acknowledge = drain;
      getOutput().blockingFlush();
      await acknowledge?.();
    },
    /** Close active host readers and drain accepted output, leaving the destination open. */
    async _shutdown() {
      const pending = [...transfers];
      for (const transfer of pending) {
        transfer.close();
      }
      await Promise.all(pending.map((transfer) => transfer.finished));
      await output._flush();
    }
  };
  return { output, setHandler };
}
var SYMBOL_DISPOSE;
var init_output = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/output.js"() {
    init_streams();
    SYMBOL_DISPOSE = Symbol.dispose ?? /* @__PURE__ */ Symbol.for("dispose");
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/stderr.js
var OUTPUT, SET_HANDLER, stderr_default;
var init_stderr = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/stderr.js"() {
    init_cli();
    init_output();
    ({ output: OUTPUT, setHandler: SET_HANDLER } = createOutput(() => stderr.getStderr(), _setStderr));
    stderr_default = OUTPUT;
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/stdin.js
function readViaStream() {
  return readableFromPreview2Input(stdin.getStdin(), () => "io");
}
var stdin_default;
var init_stdin = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/stdin.js"() {
    init_cli();
    init_streams();
    stdin_default = {
      readViaStream
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/stdout.js
var OUTPUT2, SET_HANDLER2, stdout_default;
var init_stdout = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/stdout.js"() {
    init_cli();
    init_output();
    ({ output: OUTPUT2, setHandler: SET_HANDLER2 } = createOutput(() => stdout.getStdout(), _setStdout));
    stdout_default = OUTPUT2;
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-input.js
var TerminalInput, terminal_input_default;
var init_terminal_input = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-input.js"() {
    TerminalInput = class {
    };
    terminal_input_default = {
      TerminalInput
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-output.js
var TerminalOutput, terminal_output_default;
var init_terminal_output = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-output.js"() {
    TerminalOutput = class {
    };
    terminal_output_default = {
      TerminalOutput
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-stderr.js
function getTerminalStderr() {
  return terminalStderr.getTerminalStderr();
}
var terminal_stderr_default;
var init_terminal_stderr = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-stderr.js"() {
    init_cli();
    terminal_stderr_default = {
      getTerminalStderr
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-stdin.js
function getTerminalStdin() {
  return terminalStdin.getTerminalStdin();
}
var terminal_stdin_default;
var init_terminal_stdin = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-stdin.js"() {
    init_cli();
    terminal_stdin_default = {
      getTerminalStdin
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-stdout.js
function getTerminalStdout() {
  return terminalStdout.getTerminalStdout();
}
var terminal_stdout_default;
var init_terminal_stdout = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-stdout.js"() {
    init_cli();
    terminal_stdout_default = {
      getTerminalStdout
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/cli.js
var cli_exports = {};
__export(cli_exports, {
  _flush: () => _flush,
  _setArgs: () => _setArgs,
  _setCwd: () => _setCwd2,
  _setEnv: () => _setEnv,
  _setRun: () => _setRun,
  _setStderr: () => SET_HANDLER,
  _setStdin: () => _setStdin,
  _setStdout: () => SET_HANDLER2,
  _shutdown: () => _shutdown,
  environment: () => environment_default,
  exit: () => exit_default,
  run: () => run_default,
  stderr: () => stderr_default,
  stdin: () => stdin_default,
  stdout: () => stdout_default,
  terminalInput: () => terminal_input_default,
  terminalOutput: () => terminal_output_default,
  terminalStderr: () => terminal_stderr_default,
  terminalStdin: () => terminal_stdin_default,
  terminalStdout: () => terminal_stdout_default
});
async function _flush() {
  await Promise.all([stdout_default._flush(), stderr_default._flush()]);
}
async function _shutdown() {
  await Promise.all([stdout_default._shutdown(), stderr_default._shutdown()]);
}
var init_cli2 = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/cli.js"() {
    init_environment2();
    init_environment2();
    init_exit();
    init_run();
    init_run();
    init_stderr();
    init_stderr();
    init_stdin();
    init_stdout();
    init_stdout();
    init_terminal_input();
    init_terminal_output();
    init_terminal_stderr();
    init_terminal_stdin();
    init_terminal_stdout();
    init_cli();
    init_stdout();
    init_stderr();
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/clocks.js
function timeout(durationNs) {
  let remainingMs = Number((durationNs + 999999n) / 1000000n);
  return new Promise((resolve) => {
    const next = () => {
      if (remainingMs <= 0) {
        resolve();
        return;
      }
      const delay = Math.min(remainingMs, MAX_TIMEOUT_MS);
      remainingMs -= delay;
      setTimeout(next, delay);
    };
    next();
  });
}
var MAX_TIMEOUT_MS, monotonicClock, wallClock;
var init_clocks = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/clocks.js"() {
    init_common();
    init_io();
    MAX_TIMEOUT_MS = 2147483647;
    monotonicClock = {
      resolution() {
        return BigInt(1e6);
      },
      now() {
        return BigInt(Math.floor(performance.now() * 1e6));
      },
      subscribeInstant(instant) {
        instant = checkedU64(instant, "instant");
        const now3 = monotonicClock.now();
        if (instant <= now3) {
          return pollableCreate();
        }
        return monotonicClock.subscribeDuration(instant - now3);
      },
      subscribeDuration(duration) {
        duration = checkedU64(duration, "duration");
        if (duration === 0n) {
          return pollableCreate();
        }
        return pollableCreate(timeout(duration));
      }
    };
    wallClock = {
      now() {
        let now3 = Date.now();
        const seconds = BigInt(Math.floor(now3 / 1e3));
        const nanoseconds = now3 % 1e3 * 1e6;
        return { seconds, nanoseconds };
      },
      resolution() {
        return { seconds: 0n, nanoseconds: 1e6 };
      }
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/clocks/monotonic-clock.js
function now() {
  return monotonicClock.now();
}
function getResolution() {
  return monotonicClock.resolution();
}
function waitUntil(when) {
  const pollable = monotonicClock.subscribeInstant(when);
  if (!pollable.ready()) {
    return pollable.block();
  }
}
function waitFor(howLong) {
  const pollable = monotonicClock.subscribeDuration(howLong);
  if (!pollable.ready()) {
    return pollable.block();
  }
}
var monotonic_clock_default;
var init_monotonic_clock = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/clocks/monotonic-clock.js"() {
    init_clocks();
    monotonic_clock_default = {
      now,
      getResolution,
      waitUntil,
      waitFor
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/clocks/system-clock.js
function now2() {
  return wallClock.now();
}
function getResolution2() {
  const resolution = wallClock.resolution();
  return resolution.seconds * 1000000000n + BigInt(resolution.nanoseconds);
}
var system_clock_default;
var init_system_clock = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/clocks/system-clock.js"() {
    init_clocks();
    system_clock_default = {
      now: now2,
      getResolution: getResolution2
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/clocks/types.js
var types_default;
var init_types = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/clocks/types.js"() {
    types_default = {};
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/clocks.js
var clocks_exports = {};
__export(clocks_exports, {
  monotonicClock: () => monotonic_clock_default,
  systemClock: () => system_clock_default,
  types: () => types_default
});
var init_clocks2 = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/clocks.js"() {
    init_monotonic_clock();
    init_system_clock();
    init_types();
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/in-memory-filesystem.js
function coerceToSafeIntegerNumber(obj) {
  let n;
  if (typeof obj === "number") {
    n = obj;
  } else if (typeof obj == "bigint") {
    n = Number(obj);
  } else {
    throw new TypeError(`unexpected non-numeric type: ${obj}`);
  }
  if (n > Number.MAX_SAFE_INTEGER) {
    throw new TypeError(`excessively large number: ${n}`);
  }
  return n;
}
function resolveEntry(root, path, followFinal, allowMissingFinal = false) {
  const directories = [root];
  const pending = path.split("/").reverse();
  let followed = 0;
  while (pending.length) {
    const parent = directories[directories.length - 1];
    if (!parent.dir) {
      throw "not-directory";
    }
    const name = pending.pop();
    if (name === "" || name === ".") {
      continue;
    }
    if (name === "..") {
      if (directories.length === 1) {
        throw "not-permitted";
      }
      directories.pop();
      continue;
    }
    const entry2 = parent.dir[name];
    const isFinal = pending.length === 0;
    if (!entry2) {
      if (isFinal && allowMissingFinal) {
        return { entry: void 0, parent, name };
      }
      throw "no-entry";
    }
    if (entry2.symlink !== void 0 && (!isFinal || followFinal)) {
      if (++followed > MAX_SYMLINK_DEPTH) {
        throw "loop";
      }
      if (entry2.symlink.startsWith("/")) {
        throw "not-permitted";
      }
      for (const segment of entry2.symlink.split("/").reverse()) {
        pending.push(segment);
      }
      continue;
    }
    if (isFinal) {
      return { entry: entry2, parent, name };
    }
    directories.push(entry2);
  }
  const entry = directories[directories.length - 1];
  return { entry, parent: entry, name: "" };
}
function lookupPath(root, path) {
  if (path === "." && rootEntries.has(root)) {
    return _getCwd();
  }
  return path;
}
function getChildEntry(parentEntry, subpath, followFinal) {
  return resolveEntry(parentEntry, lookupPath(parentEntry, subpath), !!followFinal).entry;
}
function getParentEntry(root, path) {
  const segments = path.split("/").filter((segment) => segment !== "" && segment !== ".");
  const name = segments.pop();
  if (!name || name === "..") {
    throw "invalid";
  }
  const parent = resolveEntry(root, segments.join("/"), true).entry;
  if (!parent.dir) {
    throw "not-directory";
  }
  return [parent, name];
}
function getSource(fileEntry) {
  if (typeof fileEntry.source === "string") {
    fileEntry.source = new TextEncoder().encode(fileEntry.source);
  }
  return fileEntry.source;
}
function describeEntry(entry) {
  if (entry.symlink !== void 0) {
    return {
      type: "symbolic-link",
      size: BigInt(new TextEncoder().encode(entry.symlink).byteLength)
    };
  }
  if (entry.dir) {
    return { type: "directory", size: 0n };
  }
  return { type: "regular-file", size: BigInt(getSource(entry).byteLength) };
}
function containsEntry(root, target) {
  if (root === target) {
    return true;
  }
  return root.dir ? Object.values(root.dir).some((entry) => containsEntry(entry, target)) : false;
}
function metadata(entry) {
  let value = entryMetadata.get(entry);
  if (!value) {
    value = { id: ++nextEntryId, version: 0n, linkCount: 1n };
    entryMetadata.set(entry, value);
  }
  return value;
}
function lockState(entry) {
  let state = fileLocks.get(entry);
  if (!state) {
    state = { exclusiveHolder: null, sharedHolders: /* @__PURE__ */ new Set() };
    fileLocks.set(entry, state);
  }
  return state;
}
function _onTouch(listener) {
  touchListeners.add(listener);
  return () => touchListeners.delete(listener);
}
function touch(entry) {
  metadata(entry).version++;
  for (const listener of touchListeners) {
    listener(entry);
  }
}
function getFileWriteBuffer(entry, source, requiredLength) {
  let buffer = fileWriteBuffers.get(entry);
  if (!buffer || buffer.buffer !== source.buffer || buffer.byteOffset !== source.byteOffset) {
    buffer = source;
  }
  if (requiredLength <= buffer.byteLength) {
    return buffer;
  }
  const newBuffer = new Uint8Array(Math.max(requiredLength, source.byteLength * 2));
  newBuffer.set(source);
  fileWriteBuffers.set(entry, newBuffer);
  return newBuffer;
}
function unwrapDescriptor(descriptor) {
  let current = descriptor;
  for (; ; ) {
    const inner = current[UNWRAP_DESCRIPTOR];
    if (!inner || inner === current) {
      return current;
    }
    current = inner;
  }
}
var rootEntries, timeZero, MAX_SYMLINK_DEPTH, fileWriteBuffers, nextEntryId, entryMetadata, fileLocks, touchListeners, DirectoryEntryStream, descriptorEntryStreamCreate, _stream, _entry, _flags, _advice, _Descriptor, Descriptor, descriptorGetEntry, descriptorCreate, UNWRAP_DESCRIPTOR, InMemoryFilesystemAdapter;
var init_in_memory_filesystem = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/in-memory-filesystem.js"() {
    init_resource();
    init_config();
    init_io();
    rootEntries = /* @__PURE__ */ new WeakSet();
    timeZero = {
      seconds: 0n,
      nanoseconds: 0
    };
    MAX_SYMLINK_DEPTH = 40;
    fileWriteBuffers = /* @__PURE__ */ new WeakMap();
    nextEntryId = 0n;
    entryMetadata = /* @__PURE__ */ new WeakMap();
    fileLocks = /* @__PURE__ */ new WeakMap();
    touchListeners = /* @__PURE__ */ new Set();
    DirectoryEntryStream = class _DirectoryEntryStream3 extends WasiResource {
      constructor() {
        super(...arguments);
        __publicField(this, "idx", 0);
        __publicField(this, "entries", []);
      }
      static _create(entries) {
        const stream = new _DirectoryEntryStream3();
        stream.entries = entries;
        return stream;
      }
      readDirectoryEntry() {
        if (this.idx === this.entries.length) {
          return void 0;
        }
        const [name, entry] = this.entries[this.idx];
        this.idx += 1;
        return {
          name,
          type: describeEntry(entry).type
        };
      }
    };
    descriptorEntryStreamCreate = DirectoryEntryStream._create;
    delete DirectoryEntryStream._create;
    _Descriptor = class _Descriptor extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _stream);
        __privateAdd(this, _entry);
        __privateAdd(this, _flags, {
          read: true,
          write: true,
          mutateDirectory: true
        });
        __privateAdd(this, _advice, "normal");
      }
      _getEntry(descriptor) {
        return __privateGet(descriptor, _entry);
      }
      static _create(entry, isStream) {
        const descriptor = new _Descriptor();
        if (isStream) {
          __privateSet(descriptor, _stream, entry);
        } else {
          __privateSet(descriptor, _entry, entry);
        }
        return descriptor;
      }
      readViaStream(_offset) {
        const source = getSource(__privateGet(this, _entry));
        let offset = Number(_offset);
        return inputStreamCreate({
          blockingRead(len) {
            if (offset === source.byteLength) {
              throw { tag: "closed" };
            }
            const bytes = source.slice(offset, offset + Number(len));
            offset += bytes.byteLength;
            return bytes;
          }
        });
      }
      writeViaStream(_offset) {
        const entry = __privateGet(this, _entry);
        let offset = coerceToSafeIntegerNumber(_offset);
        return outputStreamCreate({
          write(buf) {
            if (buf.byteLength === 0) {
              return;
            }
            const source = getSource(entry);
            const end = offset + buf.byteLength;
            if (!Number.isSafeInteger(end)) {
              throw new TypeError(`excessively large number: ${end}`);
            }
            const buffer = getFileWriteBuffer(entry, source, end);
            if (offset > source.byteLength) {
              buffer.fill(0, source.byteLength, offset);
            }
            buffer.set(buf, offset);
            entry.source = buffer.subarray(0, Math.max(source.byteLength, end));
            offset = end;
            touch(entry);
          }
        });
      }
      appendViaStream() {
        return this.writeViaStream(this.stat().size);
      }
      advise(_offset, _length, advice) {
        if (this.getType() === "directory") {
          throw "bad-descriptor";
        }
        __privateSet(this, _advice, advice);
      }
      syncData() {
      }
      getFlags() {
        return { ...__privateGet(this, _flags) };
      }
      getType() {
        if (__privateGet(this, _stream)) {
          return "fifo";
        }
        if (__privateGet(this, _entry).symlink !== void 0) {
          return "symbolic-link";
        }
        if (__privateGet(this, _entry).dir) {
          return "directory";
        }
        if (__privateGet(this, _entry).source) {
          return "regular-file";
        }
        return "unknown";
      }
      setSize(size) {
        if (this.getType() === "directory") {
          throw "is-directory";
        }
        const length = coerceToSafeIntegerNumber(size);
        const source = getSource(__privateGet(this, _entry));
        const resized = new Uint8Array(length);
        resized.set(source.subarray(0, length));
        __privateGet(this, _entry).source = resized;
        touch(__privateGet(this, _entry));
      }
      setTimes(dataAccessTimestamp, dataModificationTimestamp) {
        if (dataAccessTimestamp?.tag !== "no-change" || dataModificationTimestamp?.tag !== "no-change") {
          touch(__privateGet(this, _entry));
        }
      }
      read(length, offset) {
        const source = getSource(__privateGet(this, _entry));
        const off = coerceToSafeIntegerNumber(offset);
        const len = coerceToSafeIntegerNumber(length);
        const result = [
          source.slice(off, off + len),
          off + len >= source.byteLength
        ];
        return result;
      }
      write(buffer, offset) {
        if (this.getType() === "directory") {
          throw "is-directory";
        }
        const off = coerceToSafeIntegerNumber(offset);
        const source = getSource(__privateGet(this, _entry));
        const end = off + buffer.byteLength;
        if (!Number.isSafeInteger(end)) {
          throw "file-too-large";
        }
        const target = new Uint8Array(Math.max(source.byteLength, end));
        target.set(source);
        target.set(buffer, off);
        __privateGet(this, _entry).source = target;
        touch(__privateGet(this, _entry));
        return BigInt(buffer.byteLength);
      }
      readDirectory() {
        if (!__privateGet(this, _entry)?.dir) {
          throw "bad-descriptor";
        }
        return descriptorEntryStreamCreate(Object.entries(__privateGet(this, _entry).dir).sort(([a], [b]) => a > b ? 1 : -1));
      }
      sync() {
      }
      createDirectoryAt(path) {
        try {
          getChildEntry(__privateGet(this, _entry), path, false);
          throw "exist";
        } catch (error2) {
          if (error2 !== "no-entry") {
            throw error2;
          }
        }
        const [parent, name] = getParentEntry(__privateGet(this, _entry), path);
        parent.dir[name] = { dir: {} };
        touch(parent);
      }
      stat() {
        const { type, size } = describeEntry(__privateGet(this, _entry));
        return {
          type,
          linkCount: metadata(__privateGet(this, _entry)).linkCount,
          size,
          dataAccessTimestamp: timeZero,
          dataModificationTimestamp: timeZero,
          statusChangeTimestamp: timeZero
        };
      }
      statAt(pathFlags, path) {
        const entry = getChildEntry(__privateGet(this, _entry), path, pathFlags.symlinkFollow);
        const { type, size } = describeEntry(entry);
        return {
          type,
          linkCount: metadata(entry).linkCount,
          size,
          dataAccessTimestamp: timeZero,
          dataModificationTimestamp: timeZero,
          statusChangeTimestamp: timeZero
        };
      }
      setTimesAt(pathFlags, path, _atime, mtime) {
        const entry = getChildEntry(__privateGet(this, _entry), path, pathFlags.symlinkFollow);
        if (mtime?.tag !== "no-change") {
          fileWriteBuffers.delete(entry);
          touch(entry);
        }
      }
      linkAt(oldPathFlags, oldPath, newDescriptor, newPath) {
        const entry = getChildEntry(__privateGet(this, _entry), oldPath, oldPathFlags.symlinkFollow);
        if (entry.dir) {
          throw "not-permitted";
        }
        const [newParent, newName] = getParentEntry(descriptorGetEntry(unwrapDescriptor(newDescriptor)), newPath);
        if (newParent.dir[newName]) {
          throw "exist";
        }
        newParent.dir[newName] = entry;
        metadata(entry).linkCount++;
        touch(newParent);
      }
      openAt(pathFlags, path, openFlags, _flags4) {
        const exclusiveCreate = !!(openFlags.create && openFlags.exclusive);
        const resolved = resolveEntry(__privateGet(this, _entry), lookupPath(__privateGet(this, _entry), path), !!pathFlags.symlinkFollow && !exclusiveCreate, !!openFlags.create);
        let childEntry = resolved.entry;
        if (childEntry && exclusiveCreate) {
          throw "exist";
        }
        if (!childEntry) {
          const { parent, name } = resolved;
          childEntry = parent.dir[name] = openFlags.directory ? { dir: {} } : { source: new Uint8Array() };
          touch(parent);
        }
        if (childEntry.symlink !== void 0) {
          throw "loop";
        }
        if (openFlags.directory && !childEntry.dir) {
          throw "not-directory";
        }
        if (openFlags.truncate) {
          if (childEntry.dir) {
            throw "is-directory";
          }
          childEntry.source = new Uint8Array();
          touch(childEntry);
        }
        return descriptorCreate(childEntry);
      }
      readlinkAt(path) {
        const entry = getChildEntry(__privateGet(this, _entry), path, false);
        if (entry.symlink === void 0) {
          throw "invalid";
        }
        if (entry.symlink.startsWith("/")) {
          throw "not-permitted";
        }
        return entry.symlink;
      }
      removeDirectoryAt(path) {
        const [parent, name] = getParentEntry(__privateGet(this, _entry), path);
        const entry = parent.dir?.[name];
        if (!entry) {
          throw "no-entry";
        }
        if (!entry.dir) {
          throw "not-directory";
        }
        if (Object.keys(entry.dir).length) {
          throw "not-empty";
        }
        delete parent.dir[name];
        metadata(entry).linkCount--;
        touch(parent);
      }
      renameAt(oldPath, newDescriptor, newPath) {
        const [oldParent, oldName] = getParentEntry(__privateGet(this, _entry), oldPath);
        const entry = oldParent.dir?.[oldName];
        if (!entry) {
          throw "no-entry";
        }
        const [newParent, newName] = getParentEntry(descriptorGetEntry(unwrapDescriptor(newDescriptor)), newPath);
        const replaced = newParent.dir[newName];
        if (oldParent === newParent && oldName === newName || replaced === entry) {
          return;
        }
        if (entry.dir && containsEntry(entry, newParent)) {
          throw "invalid";
        }
        if (replaced) {
          if (entry.dir && !replaced.dir) {
            throw "not-directory";
          }
          if (!entry.dir && replaced.dir) {
            throw "is-directory";
          }
          if (replaced.dir && Object.keys(replaced.dir).length > 0) {
            throw "not-empty";
          }
          metadata(replaced).linkCount--;
        }
        newParent.dir[newName] = entry;
        delete oldParent.dir[oldName];
        touch(oldParent);
        if (newParent !== oldParent) {
          touch(newParent);
        }
      }
      symlinkAt(oldPath, newPath) {
        if (oldPath.startsWith("/")) {
          throw "not-permitted";
        }
        const [parent, name] = getParentEntry(__privateGet(this, _entry), newPath);
        if (parent.dir[name]) {
          throw "exist";
        }
        parent.dir[name] = { symlink: oldPath };
        touch(parent);
      }
      unlinkFileAt(path) {
        const [parent, name] = getParentEntry(__privateGet(this, _entry), path);
        const entry = parent.dir?.[name];
        if (!entry) {
          throw "no-entry";
        }
        if (entry.dir) {
          throw "is-directory";
        }
        delete parent.dir[name];
        metadata(entry).linkCount--;
        touch(parent);
      }
      isSameObject(other) {
        return descriptorGetEntry(unwrapDescriptor(other)) === __privateGet(this, _entry);
      }
      metadataHash() {
        const value = metadata(__privateGet(this, _entry));
        return { upper: value.id, lower: value.version };
      }
      metadataHashAt(pathFlags, path) {
        const value = metadata(getChildEntry(__privateGet(this, _entry), path, pathFlags.symlinkFollow));
        return { upper: value.id, lower: value.version };
      }
      /**
       * Default advisory-locking implementation: a same-process reader/writer lock
       * keyed on the underlying entry. There's no real contention to wait out in a
       * single-threaded environment, so `lockShared`/`lockExclusive` don't block -
       * they throw `would-block` immediately when the lock isn't free, same as the
       * `tryLock*` variants report `false`.
       */
      tryLockShared() {
        const state = lockState(__privateGet(this, _entry));
        if (state.exclusiveHolder && state.exclusiveHolder !== this) {
          return false;
        }
        state.sharedHolders.add(this);
        return true;
      }
      tryLockExclusive() {
        const state = lockState(__privateGet(this, _entry));
        if (state.exclusiveHolder && state.exclusiveHolder !== this) {
          return false;
        }
        const otherReaders = state.sharedHolders.size - (state.sharedHolders.has(this) ? 1 : 0);
        if (otherReaders > 0) {
          return false;
        }
        state.sharedHolders.delete(this);
        state.exclusiveHolder = this;
        return true;
      }
      lockShared() {
        if (!this.tryLockShared()) {
          throw "would-block";
        }
      }
      lockExclusive() {
        if (!this.tryLockExclusive()) {
          throw "would-block";
        }
      }
      unlock() {
        const state = fileLocks.get(__privateGet(this, _entry));
        if (!state) {
          return;
        }
        state.sharedHolders.delete(this);
        if (state.exclusiveHolder === this) {
          state.exclusiveHolder = null;
        }
      }
    };
    _stream = new WeakMap();
    _entry = new WeakMap();
    _flags = new WeakMap();
    _advice = new WeakMap();
    Descriptor = _Descriptor;
    descriptorGetEntry = Descriptor.prototype._getEntry;
    delete Descriptor.prototype._getEntry;
    descriptorCreate = Descriptor._create;
    delete Descriptor._create;
    UNWRAP_DESCRIPTOR = /* @__PURE__ */ Symbol("browserFilesystemDescriptor.unwrap");
    InMemoryFilesystemAdapter = class {
      getRoot(capability) {
        if (!capability.dir) {
          throw new TypeError("an in-memory preopen root must be a directory");
        }
        rootEntries.add(capability);
        return descriptorCreate(capability);
      }
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/opfs-filesystem.js
async function readSymlinksFile(handle2) {
  try {
    const fileHandle = await handle2.getFileHandle(SYMLINKS_FILE);
    const file = await fileHandle.getFile();
    return JSON.parse(await file.text());
  } catch {
    return {};
  }
}
async function writeSymlinksFile(handle2, symlinks) {
  if (Object.keys(symlinks).length === 0) {
    try {
      await handle2.removeEntry(SYMLINKS_FILE);
    } catch {
    }
    return;
  }
  const fileHandle = await handle2.getFileHandle(SYMLINKS_FILE, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(JSON.stringify(symlinks));
  await writable.close();
}
function collectSymlinks(dir, prefix, out) {
  for (const [name, entry] of Object.entries(dir)) {
    const path = prefix ? `${prefix}/${name}` : name;
    if (entry.symlink !== void 0) {
      out[path] = entry.symlink;
    } else if (entry.dir) {
      collectSymlinks(entry.dir, path, out);
    }
  }
}
function injectSymlinks(root, symlinks) {
  for (const [path, target] of Object.entries(symlinks)) {
    const parts = path.split("/").filter(Boolean);
    const name = parts.pop();
    if (!name) {
      continue;
    }
    let dir = root;
    for (const part of parts) {
      dir = dir[part]?.dir;
      if (!dir) {
        break;
      }
    }
    if (dir && !(name in dir)) {
      dir[name] = { symlink: target };
    }
  }
}
async function readEntries(handle2) {
  const dir = {};
  for await (const [name, child2] of handle2.entries()) {
    if (name === SYMLINKS_FILE) {
      continue;
    }
    if (child2.kind === "directory") {
      dir[name] = { dir: await readEntries(child2) };
    } else {
      const file = await child2.getFile();
      dir[name] = { source: new Uint8Array(await file.arrayBuffer()) };
    }
  }
  return dir;
}
async function writeEntries(handle2, dir) {
  const seen = new Set(Object.keys(dir));
  seen.add(SYMLINKS_FILE);
  for await (const [name] of handle2.entries()) {
    if (!seen.has(name)) {
      await handle2.removeEntry(name, { recursive: true });
    }
  }
  for (const [name, entry] of Object.entries(dir)) {
    if (entry.symlink !== void 0) {
      continue;
    }
    if (entry.dir) {
      await writeEntries(await handle2.getDirectoryHandle(name, { create: true }), entry.dir);
      continue;
    }
    const fileHandle = await handle2.getFileHandle(name, { create: true });
    const writable = await fileHandle.createWritable();
    const source = entry.source ?? new Uint8Array();
    const bytes = typeof source === "string" ? new TextEncoder().encode(source) : source;
    await writable.write(bytes.slice());
    await writable.close();
  }
}
async function loadOpfsCapability(handle2) {
  const dir = await readEntries(handle2);
  injectSymlinks(dir, await readSymlinksFile(handle2));
  return { handle: handle2, data: { dir } };
}
function lockModeOf(prop) {
  return prop.endsWith("Exclusive") ? "exclusive" : "shared";
}
function joinLockPath(base, segment) {
  let path = base;
  for (const part of segment.split("/")) {
    if (part === "" || part === ".") {
      continue;
    }
    if (part === "..") {
      path = path.slice(0, path.lastIndexOf("/"));
      continue;
    }
    path = path ? `${path}/${part}` : part;
  }
  return path;
}
function withCrossTabLocking(descriptor, lockName, lockManager) {
  let release = null;
  function requestCrossTabLock(mode) {
    if (!lockManager) {
      return;
    }
    lockManager.request(lockName, { mode }, () => new Promise((resolve) => release = resolve)).catch(() => {
    });
  }
  function releaseCrossTabLock() {
    release?.();
    release = null;
  }
  return new Proxy(descriptor, {
    get(target, prop, receiver) {
      if (prop === UNWRAP_DESCRIPTOR) {
        return target;
      }
      const value = Reflect.get(target, prop, receiver);
      if (prop === "openAt") {
        return (...args) => {
          const child2 = Reflect.apply(value, target, args);
          return withCrossTabLocking(child2, joinLockPath(lockName, args[1]), lockManager);
        };
      }
      if (typeof prop === "string" && LOCK_METHODS.has(prop) && typeof value === "function") {
        return (...args) => {
          const result = Reflect.apply(value, target, args);
          if (prop === "unlock") {
            releaseCrossTabLock();
          } else if (prop.startsWith("tryLock")) {
            if (result) {
              requestCrossTabLock(lockModeOf(prop));
            }
          } else {
            requestCrossTabLock(lockModeOf(prop));
          }
          return result;
        };
      }
      return typeof value === "function" ? value.bind(target) : value;
    }
  });
}
var SYMLINKS_FILE, LOCK_METHODS, _inMemory, _roots, _lockManager, _flushScheduled, _flushPromise, _disposal, _unsubscribeTouch, _OpfsFilesystemAdapter_instances, scheduleFlush_fn, OpfsFilesystemAdapter;
var init_opfs_filesystem = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/opfs-filesystem.js"() {
    init_in_memory_filesystem();
    SYMLINKS_FILE = ".__wasi_symlinks__.json";
    LOCK_METHODS = /* @__PURE__ */ new Set([
      "lockShared",
      "lockExclusive",
      "tryLockShared",
      "tryLockExclusive",
      "unlock"
    ]);
    OpfsFilesystemAdapter = class {
      constructor(options = {}) {
        __privateAdd(this, _OpfsFilesystemAdapter_instances);
        __privateAdd(this, _inMemory, new InMemoryFilesystemAdapter());
        __privateAdd(this, _roots, []);
        __privateAdd(this, _lockManager);
        __privateAdd(this, _flushScheduled, false);
        __privateAdd(this, _flushPromise, Promise.resolve());
        __privateAdd(this, _disposal);
        __privateAdd(this, _unsubscribeTouch);
        __privateSet(this, _lockManager, options.lockManager);
        __privateSet(this, _unsubscribeTouch, _onTouch(() => __privateMethod(this, _OpfsFilesystemAdapter_instances, scheduleFlush_fn).call(this)));
      }
      getRoot(capability) {
        __privateGet(this, _roots).push(capability);
        const descriptor = __privateGet(this, _inMemory).getRoot(capability.data);
        return __privateGet(this, _lockManager) ? withCrossTabLocking(descriptor, capability.handle.name, __privateGet(this, _lockManager)) : descriptor;
      }
      /** Persist every loaded root, waiting for earlier automatic and explicit writes to close. */
      flush() {
        __privateSet(this, _flushScheduled, false);
        const flushed = __privateGet(this, _flushPromise).catch(() => {
        }).then(async () => {
          await Promise.all(__privateGet(this, _roots).map(async (root) => {
            const dir = root.data.dir ?? {};
            await writeEntries(root.handle, dir);
            const symlinks = {};
            collectSymlinks(dir, "", symlinks);
            await writeSymlinksFile(root.handle, symlinks);
          }));
        });
        __privateSet(this, _flushPromise, flushed);
        return flushed;
      }
      /** Stop automatic persistence and wait for the final flush before releasing the backing store. */
      dispose() {
        if (!__privateGet(this, _disposal)) {
          __privateGet(this, _unsubscribeTouch).call(this);
          __privateSet(this, _disposal, this.flush());
        }
        return __privateGet(this, _disposal);
      }
    };
    _inMemory = new WeakMap();
    _roots = new WeakMap();
    _lockManager = new WeakMap();
    _flushScheduled = new WeakMap();
    _flushPromise = new WeakMap();
    _disposal = new WeakMap();
    _unsubscribeTouch = new WeakMap();
    _OpfsFilesystemAdapter_instances = new WeakSet();
    scheduleFlush_fn = function() {
      if (__privateGet(this, _flushScheduled)) {
        return;
      }
      __privateSet(this, _flushScheduled, true);
      queueMicrotask(() => {
        if (!__privateGet(this, _flushScheduled)) {
          return;
        }
        __privateSet(this, _flushScheduled, false);
        void this.flush();
      });
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/filesystem.js
function createFilesystem({ adapter, preopens: configuredPreopens }) {
  const entries = Object.entries(configuredPreopens).map(([guestPath, capability]) => [descriptorCreate2(adapter.getRoot(capability)), guestPath]);
  let disposed = false;
  let disposal;
  return {
    types,
    preopens: {
      getDirectories() {
        if (disposed) {
          throw new Error("filesystem adapter has been disposed");
        }
        return [...entries];
      }
    },
    dispose() {
      if (disposed) {
        return disposal;
      }
      disposed = true;
      disposal = adapter.dispose?.();
      return disposal;
    }
  };
}
function _setFileData(fileData) {
  _fileData = fileData;
  if (_rootPreopen) {
    _rootPreopen[0] = descriptorCreate2(defaultAdapter.getRoot(fileData));
  } else {
    _setPreopens({ "/": fileData });
  }
  const cwd = environment.initialCwd();
  _setCwd(cwd || "/");
}
function _getFileData() {
  return JSON.stringify(_fileData);
}
function _setPreopens(preopensConfig) {
  _preopens = [];
  _rootPreopen = null;
  for (const [virtualPath, fileData] of Object.entries(preopensConfig)) {
    _addPreopen(virtualPath, fileData);
  }
}
function _addPreopen(virtualPath, fileData) {
  const descriptor = descriptorCreate2(defaultAdapter.getRoot(fileData));
  const entry = [descriptor, virtualPath];
  _preopens.push(entry);
  if (virtualPath === "/") {
    _rootPreopen = entry;
  }
}
function _addPreopenWithAdapter(virtualPath, adapter, capability) {
  const descriptor = descriptorCreate2(adapter.getRoot(capability));
  const entry = [descriptor, virtualPath];
  _preopens.push(entry);
  if (virtualPath === "/") {
    _rootPreopen = entry;
  }
}
function _clearPreopens() {
  _preopens = [];
  _rootPreopen = null;
}
function _getPreopens() {
  return [..._preopens];
}
function convertFsError(e) {
  switch (e.code) {
    case "EACCES":
      return "access";
    case "EAGAIN":
    case "EWOULDBLOCK":
      return "would-block";
    case "EALREADY":
      return "already";
    case "EBADF":
      return "bad-descriptor";
    case "EBUSY":
      return "busy";
    case "EDEADLK":
      return "deadlock";
    case "EDQUOT":
      return "quota";
    case "EEXIST":
      return "exist";
    case "EFBIG":
      return "file-too-large";
    case "EILSEQ":
      return "illegal-byte-sequence";
    case "EINPROGRESS":
      return "in-progress";
    case "EINTR":
      return "interrupted";
    case "EINVAL":
      return "invalid";
    case "EIO":
      return "io";
    case "EISDIR":
      return "is-directory";
    case "ELOOP":
      return "loop";
    case "EMLINK":
      return "too-many-links";
    case "EMSGSIZE":
      return "message-size";
    case "ENAMETOOLONG":
      return "name-too-long";
    case "ENODEV":
      return "no-device";
    case "ENOENT":
      return "no-entry";
    case "ENOLCK":
      return "no-lock";
    case "ENOMEM":
      return "insufficient-memory";
    case "ENOSPC":
      return "insufficient-space";
    case "ENOTDIR":
    case "ERR_FS_EISDIR":
      return "not-directory";
    case "ENOTEMPTY":
      return "not-empty";
    case "ENOTRECOVERABLE":
      return "not-recoverable";
    case "ENOTSUP":
      return "unsupported";
    case "ENOTTY":
      return "no-tty";
    // windows gives this error for badly structured `//` reads
    // this seems like a slightly better error than unknown given
    // that it's a common footgun
    case -4094:
    case "ENXIO":
      return "no-such-device";
    case "EOVERFLOW":
      return "overflow";
    case "EPERM":
      return "not-permitted";
    case "EPIPE":
      return "pipe";
    case "EROFS":
      return "read-only";
    case "ESPIPE":
      return "invalid-seek";
    case "ETXTBSY":
      return "text-file-busy";
    case "EXDEV":
      return "cross-device";
    case "UNKNOWN":
      switch (e.errno) {
        case -4094:
          return "no-such-device";
        default:
          throw e;
      }
    default:
      throw e;
  }
}
var _implementation, _DirectoryEntryStream, DirectoryEntryStream2, directoryEntryStreamCreate, _implementation2, _Descriptor2, Descriptor2, descriptorGetImplementation, descriptorCreate2, defaultAdapter, _fileData, _preopens, _rootPreopen, preopens, types;
var init_filesystem = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/filesystem.js"() {
    init_resource();
    init_environment();
    init_in_memory_filesystem();
    init_config();
    init_config();
    init_in_memory_filesystem();
    init_opfs_filesystem();
    _DirectoryEntryStream = class _DirectoryEntryStream extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _implementation);
      }
      static _create(implementation) {
        const stream = new _DirectoryEntryStream();
        __privateSet(stream, _implementation, implementation);
        return stream;
      }
      readDirectoryEntry() {
        return __privateGet(this, _implementation).readDirectoryEntry();
      }
    };
    _implementation = new WeakMap();
    DirectoryEntryStream2 = _DirectoryEntryStream;
    directoryEntryStreamCreate = DirectoryEntryStream2._create;
    delete DirectoryEntryStream2._create;
    _Descriptor2 = class _Descriptor2 extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _implementation2);
      }
      _getImplementation(descriptor) {
        return __privateGet(descriptor, _implementation2);
      }
      static _create(implementation) {
        const descriptor = new _Descriptor2();
        __privateSet(descriptor, _implementation2, implementation);
        return descriptor;
      }
      readViaStream(offset) {
        return __privateGet(this, _implementation2).readViaStream(offset);
      }
      writeViaStream(offset) {
        return __privateGet(this, _implementation2).writeViaStream(offset);
      }
      appendViaStream() {
        return __privateGet(this, _implementation2).appendViaStream();
      }
      advise(offset, length, advice) {
        return __privateGet(this, _implementation2).advise(offset, length, advice);
      }
      syncData() {
        return __privateGet(this, _implementation2).syncData();
      }
      getFlags() {
        return __privateGet(this, _implementation2).getFlags();
      }
      getType() {
        return __privateGet(this, _implementation2).getType();
      }
      setSize(size) {
        return __privateGet(this, _implementation2).setSize(size);
      }
      setTimes(dataAccessTimestamp, dataModificationTimestamp) {
        return __privateGet(this, _implementation2).setTimes(dataAccessTimestamp, dataModificationTimestamp);
      }
      read(length, offset) {
        return __privateGet(this, _implementation2).read(length, offset);
      }
      write(buffer, offset) {
        return __privateGet(this, _implementation2).write(buffer, offset);
      }
      readDirectory() {
        return directoryEntryStreamCreate(__privateGet(this, _implementation2).readDirectory());
      }
      sync() {
        return __privateGet(this, _implementation2).sync();
      }
      createDirectoryAt(path) {
        return __privateGet(this, _implementation2).createDirectoryAt(path);
      }
      stat() {
        return __privateGet(this, _implementation2).stat();
      }
      statAt(pathFlags, path) {
        return __privateGet(this, _implementation2).statAt(pathFlags, path);
      }
      setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp) {
        return __privateGet(this, _implementation2).setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp);
      }
      linkAt(oldPathFlags, oldPath, newDescriptor, newPath) {
        return __privateGet(this, _implementation2).linkAt(oldPathFlags, oldPath, descriptorGetImplementation(newDescriptor), newPath);
      }
      openAt(pathFlags, path, openFlags, flags) {
        return descriptorCreate2(__privateGet(this, _implementation2).openAt(pathFlags, path, openFlags, flags));
      }
      readlinkAt(path) {
        return __privateGet(this, _implementation2).readlinkAt(path);
      }
      removeDirectoryAt(path) {
        return __privateGet(this, _implementation2).removeDirectoryAt(path);
      }
      renameAt(oldPath, newDescriptor, newPath) {
        return __privateGet(this, _implementation2).renameAt(oldPath, descriptorGetImplementation(newDescriptor), newPath);
      }
      symlinkAt(oldPath, newPath) {
        return __privateGet(this, _implementation2).symlinkAt(oldPath, newPath);
      }
      unlinkFileAt(path) {
        return __privateGet(this, _implementation2).unlinkFileAt(path);
      }
      isSameObject(other) {
        return __privateGet(this, _implementation2).isSameObject(descriptorGetImplementation(other));
      }
      metadataHash() {
        return __privateGet(this, _implementation2).metadataHash();
      }
      metadataHashAt(pathFlags, path) {
        return __privateGet(this, _implementation2).metadataHashAt(pathFlags, path);
      }
      lockShared() {
        return __privateGet(this, _implementation2).lockShared?.();
      }
      lockExclusive() {
        return __privateGet(this, _implementation2).lockExclusive?.();
      }
      tryLockShared() {
        return __privateGet(this, _implementation2).tryLockShared?.() ?? false;
      }
      tryLockExclusive() {
        return __privateGet(this, _implementation2).tryLockExclusive?.() ?? false;
      }
      unlock() {
        return __privateGet(this, _implementation2).unlock?.();
      }
    };
    _implementation2 = new WeakMap();
    Descriptor2 = _Descriptor2;
    descriptorGetImplementation = Descriptor2.prototype._getImplementation;
    delete Descriptor2.prototype._getImplementation;
    descriptorCreate2 = Descriptor2._create;
    delete Descriptor2._create;
    defaultAdapter = new InMemoryFilesystemAdapter();
    _fileData = { dir: {} };
    _preopens = [];
    _rootPreopen = null;
    preopens = {
      getDirectories() {
        return _preopens;
      }
    };
    types = {
      Descriptor: Descriptor2,
      DirectoryEntryStream: DirectoryEntryStream2,
      filesystemErrorCode: (err) => {
        let message;
        if ("payload" in err) {
          message = err.payload;
        } else if ("message" in err) {
          message = err.message;
        }
        return convertFsError(message);
      }
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/filesystem/types.js
function descriptorType(type) {
  if (TYPE_TAGS.has(type)) {
    return { tag: type };
  }
  return { tag: "other", val: type === "unknown" ? void 0 : type };
}
function filesystemErrorCode(error2) {
  let tag = typeof error2 === "string" ? error2 : error2?.tag;
  if (!tag && error2 instanceof Error) {
    tag = error2.message;
  }
  if (tag === "would-block") {
    return { tag: "other", val: tag };
  }
  if (tag) {
    return { tag };
  }
  return { tag: "other", val: String(error2) };
}
function filesystemCall(operation) {
  try {
    return operation();
  } catch (error2) {
    throw error2 instanceof FilesystemError ? error2 : new FilesystemError(error2);
  }
}
function stat(value) {
  return { ...value, type: descriptorType(value.type) };
}
function wrapDescriptor(descriptor) {
  return Descriptor3._wrap(descriptor);
}
var symbolDispose3, TYPE_TAGS, FilesystemError, _descriptor, _Descriptor3, Descriptor3, types_default2;
var init_types2 = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/filesystem/types.js"() {
    init_streams();
    symbolDispose3 = Symbol.dispose ?? /* @__PURE__ */ Symbol.for("dispose");
    TYPE_TAGS = /* @__PURE__ */ new Set([
      "block-device",
      "character-device",
      "directory",
      "fifo",
      "symbolic-link",
      "regular-file",
      "socket"
    ]);
    FilesystemError = class extends Error {
      constructor(error2) {
        const payload = filesystemErrorCode(error2);
        super(payload.tag);
        __publicField(this, "payload");
        this.name = "FilesystemError";
        this.payload = payload;
      }
    };
    _Descriptor3 = class _Descriptor3 {
      constructor() {
        __privateAdd(this, _descriptor);
      }
      static _wrap(descriptor) {
        const wrapped = new _Descriptor3();
        __privateSet(wrapped, _descriptor, descriptor);
        return wrapped;
      }
      readViaStream(offset) {
        return readableFromPreview2Input(__privateGet(this, _descriptor).readViaStream(offset), filesystemErrorCode);
      }
      async writeViaStream(data, offset) {
        try {
          await writeToPreview2Output(data, __privateGet(this, _descriptor).writeViaStream(offset));
          return { tag: "ok", val: void 0 };
        } catch (error2) {
          return { tag: "err", val: filesystemErrorCode(error2) };
        }
      }
      async appendViaStream(data) {
        try {
          await writeToPreview2Output(data, __privateGet(this, _descriptor).appendViaStream());
          return { tag: "ok", val: void 0 };
        } catch (error2) {
          return { tag: "err", val: filesystemErrorCode(error2) };
        }
      }
      async advise(offset, length, advice) {
        filesystemCall(() => __privateGet(this, _descriptor).advise(offset, length, advice));
      }
      async syncData() {
        filesystemCall(() => __privateGet(this, _descriptor).syncData());
      }
      async getFlags() {
        return filesystemCall(() => __privateGet(this, _descriptor).getFlags());
      }
      async getType() {
        return descriptorType(filesystemCall(() => __privateGet(this, _descriptor).getType()));
      }
      async setSize(size) {
        filesystemCall(() => __privateGet(this, _descriptor).setSize(size));
      }
      async setTimes(dataAccessTimestamp, dataModificationTimestamp) {
        filesystemCall(() => __privateGet(this, _descriptor).setTimes(dataAccessTimestamp, dataModificationTimestamp));
      }
      readDirectory() {
        const directory = __privateGet(this, _descriptor).readDirectory();
        const stream = new ReadableStream({
          pull(controller) {
            try {
              const entry = directory.readDirectoryEntry();
              if (!entry) {
                controller.close();
                return;
              }
              controller.enqueue({ ...entry, type: descriptorType(entry.type) });
            } catch (error2) {
              controller.error(error2);
            }
          }
        });
        return [stream, Promise.resolve({ tag: "ok", val: void 0 })];
      }
      async sync() {
        filesystemCall(() => __privateGet(this, _descriptor).sync());
      }
      async createDirectoryAt(path) {
        filesystemCall(() => __privateGet(this, _descriptor).createDirectoryAt(path));
      }
      async stat() {
        return stat(filesystemCall(() => __privateGet(this, _descriptor).stat()));
      }
      async statAt(pathFlags, path) {
        return stat(filesystemCall(() => __privateGet(this, _descriptor).statAt(pathFlags, path)));
      }
      async setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp) {
        filesystemCall(() => __privateGet(this, _descriptor).setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp));
      }
      async linkAt(oldPathFlags, oldPath, newDescriptor, newPath) {
        filesystemCall(() => __privateGet(this, _descriptor).linkAt(oldPathFlags, oldPath, __privateGet(newDescriptor, _descriptor), newPath));
      }
      async openAt(pathFlags, path, openFlags, flags) {
        return _Descriptor3._wrap(filesystemCall(() => __privateGet(this, _descriptor).openAt(pathFlags, path, openFlags, flags)));
      }
      async readlinkAt(path) {
        return filesystemCall(() => __privateGet(this, _descriptor).readlinkAt(path));
      }
      async removeDirectoryAt(path) {
        filesystemCall(() => __privateGet(this, _descriptor).removeDirectoryAt(path));
      }
      async renameAt(oldPath, newDescriptor, newPath) {
        filesystemCall(() => __privateGet(this, _descriptor).renameAt(oldPath, __privateGet(newDescriptor, _descriptor), newPath));
      }
      async symlinkAt(oldPath, newPath) {
        filesystemCall(() => __privateGet(this, _descriptor).symlinkAt(oldPath, newPath));
      }
      async unlinkFileAt(path) {
        filesystemCall(() => __privateGet(this, _descriptor).unlinkFileAt(path));
      }
      async isSameObject(other) {
        return filesystemCall(() => __privateGet(this, _descriptor).isSameObject(__privateGet(other, _descriptor)));
      }
      async metadataHash() {
        return filesystemCall(() => __privateGet(this, _descriptor).metadataHash());
      }
      async metadataHashAt(pathFlags, path) {
        return filesystemCall(() => __privateGet(this, _descriptor).metadataHashAt(pathFlags, path));
      }
      [symbolDispose3]() {
        __privateGet(this, _descriptor)[symbolDispose3]?.();
      }
    };
    _descriptor = new WeakMap();
    Descriptor3 = _Descriptor3;
    types_default2 = {
      Descriptor: Descriptor3
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/filesystem/preopens.js
function getDirectories() {
  return preopens.getDirectories().map(([descriptor, path]) => [wrapDescriptor(descriptor), path]);
}
var preopens_default;
var init_preopens = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/filesystem/preopens.js"() {
    init_filesystem();
    init_types2();
    preopens_default = {
      getDirectories
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/filesystem.js
var filesystem_exports = {};
__export(filesystem_exports, {
  InMemoryFilesystemAdapter: () => InMemoryFilesystemAdapter,
  OpfsFilesystemAdapter: () => OpfsFilesystemAdapter,
  _addPreopen: () => _addPreopen,
  _addPreopenWithAdapter: () => _addPreopenWithAdapter,
  _clearPreopens: () => _clearPreopens,
  _getFileData: () => _getFileData,
  _getPreopens: () => _getPreopens2,
  _setCwd: () => _setCwd,
  _setFileData: () => _setFileData,
  _setPreopens: () => _setPreopens,
  createFilesystem: () => createFilesystem2,
  loadOpfsCapability: () => loadOpfsCapability,
  preopens: () => preopens_default,
  types: () => types_default2
});
function _getPreopens2() {
  return _getPreopens().map(([descriptor, path]) => [wrapDescriptor(descriptor), path]);
}
function createFilesystem2(config) {
  const filesystem = createFilesystem(config);
  return {
    types: types_default2,
    preopens: {
      getDirectories() {
        return filesystem.preopens.getDirectories().map(([descriptor, path]) => [wrapDescriptor(descriptor), path]);
      }
    },
    dispose: filesystem.dispose
  };
}
var init_filesystem2 = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/filesystem.js"() {
    init_filesystem();
    init_types2();
    init_preopens();
    init_types2();
    init_filesystem();
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/in-memory-http.js
var init_in_memory_http = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/in-memory-http.js"() {
    init_http();
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/http.js
function validateHeaderName(name) {
  if (!TOKEN_RE.test(name)) {
    throw { tag: "invalid-syntax" };
  }
}
function validateHeaderValue(value) {
  const str = typeof value === "string" ? value : utf8Decoder.decode(value);
  if (!FIELD_VALUE_RE.test(str)) {
    throw { tag: "invalid-syntax" };
  }
}
function mapFetchError(err) {
  if (err.name === "AbortError") {
    return { tag: "connection-timeout" };
  }
  return { tag: "internal-error", val: err.message };
}
function schemeString(scheme) {
  if (!scheme) {
    return "https:";
  }
  switch (scheme.tag) {
    case "HTTP":
      return "http:";
    case "HTTPS":
      return "https:";
    case "other":
      return scheme.val.toLowerCase() + ":";
  }
  return "https:";
}
function httpErrorCode(err) {
  if ("payload" in err) {
    return err.payload;
  }
  return {
    tag: "internal-error",
    val: "message" in err ? err.message : err.toDebugString()
  };
}
function _setRequestStreaming(enabled) {
  if (typeof enabled !== "boolean") {
    throw new TypeError("request streaming setting must be a boolean");
  }
  requestStreamingEnabled = enabled;
}
var symbolDispose4, utf8Encoder, utf8Decoder, forbiddenHeaders, DEFAULT_HTTP_TIMEOUT_NS, TOKEN_RE, FIELD_VALUE_RE, BRACKETED_IPV6_AUTHORITY_RE, DNS_OR_IPV4_AUTHORITY_RE, _immutable, _entries, _table, _Fields, Fields, fieldsLock, fieldsFromEntriesChecked, _connectTimeout, _firstByteTimeout, _betweenBytesTimeout, RequestOptions, _outputStream, _chunks, _finished, _resolveFinished, _finishedPromise, _requestStream, _requestStreamController, _requestStreamCancelled, _OutgoingBody_instances, bodyData_fn, _OutgoingBody, OutgoingBody, outgoingBodyCreate, outgoingBodyFinishedData, outgoingBodyRequestStream, _method, _scheme, _pathWithQuery, _authority, _headers, _body, _bodyRequested, OutgoingRequest, outgoingRequestHandle, _finished2, _stream2, _IncomingBody, IncomingBody, incomingBodyCreate, _headers2, _status, _body2, _IncomingResponse, IncomingResponse, incomingResponseCreate, _request, _headers3, _body3, _IncomingRequest, IncomingRequest, incomingRequestCreate, incomingRequestToRequest, _headers4, _status2, _body4, _bodyRequested2, OutgoingResponse, outgoingResponseToResponse, _used, _resolve, _reject, _ResponseOutparam, ResponseOutparam, responseOutparamCreate, responseOutparamIsUsed, _requested, _FutureTrailers, FutureTrailers, futureTrailersCreate, _result, _promise, _controller, _settled, _FutureIncomingResponse, FutureIncomingResponse, futureIncomingResponseCreate, requestStreamingEnabled, outgoingHandler, types2;
var init_http = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/http.js"() {
    init_resource();
    init_io();
    init_in_memory_http();
    symbolDispose4 = Symbol.dispose || /* @__PURE__ */ Symbol.for("dispose");
    utf8Encoder = new TextEncoder();
    utf8Decoder = new TextDecoder();
    forbiddenHeaders = /* @__PURE__ */ new Set(["connection", "keep-alive", "host"]);
    DEFAULT_HTTP_TIMEOUT_NS = 600000000000n;
    TOKEN_RE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
    FIELD_VALUE_RE = /^[\t\x20-\x7E\x80-\xFF]*$/;
    BRACKETED_IPV6_AUTHORITY_RE = /^\[([0-9A-Fa-f:.]+)\](?::([0-9]+))?$/;
    DNS_OR_IPV4_AUTHORITY_RE = /^([a-zA-Z0-9.-]+)(?::([0-9]+))?$/;
    _Fields = class _Fields extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _immutable, false);
        __privateAdd(this, _entries, []);
        __privateAdd(this, _table, /* @__PURE__ */ new Map());
      }
      static fromList(entries) {
        const fields = new _Fields();
        for (const [key, value] of entries) {
          fields.append(key, value);
        }
        return fields;
      }
      get(name) {
        const tableEntries = __privateGet(this, _table).get(name.toLowerCase());
        if (!tableEntries) {
          return [];
        }
        return tableEntries.map(([, v]) => v);
      }
      /**
       * WIT spec (https://github.com/WebAssembly/WASI/blob/91bb44c3c3a9b1e09187db23c85fa844d1fd6b15/proposals/http/wit/types.wit#L215-L223):
       *
       * > Set all of the values for a name. Clears any existing values for that
       * > name, if they have been set.
       * >
       * > Fails with `header-error.immutable` if the `fields` are immutable.
       * >
       * > Fails with `header-error.invalid-syntax` if the `field-name` or any of
       * > the `field-value`s are syntactically invalid.
       *
       * The existing-branch splice/reuse is an allocation optimization — values are cleared, not retained.
       */
      set(name, values) {
        if (__privateGet(this, _immutable)) {
          throw { tag: "immutable" };
        }
        validateHeaderName(name);
        for (const value of values) {
          validateHeaderValue(value);
        }
        const lowercased = name.toLowerCase();
        if (forbiddenHeaders.has(lowercased)) {
          throw { tag: "forbidden" };
        }
        const tableEntries = __privateGet(this, _table).get(lowercased);
        if (tableEntries) {
          __privateSet(this, _entries, __privateGet(this, _entries).filter((entry) => !tableEntries.includes(entry)));
          tableEntries.splice(0, tableEntries.length);
        } else {
          __privateGet(this, _table).set(lowercased, []);
        }
        const newTableEntries = __privateGet(this, _table).get(lowercased);
        for (const value of values) {
          const entry = [name, value];
          __privateGet(this, _entries).push(entry);
          newTableEntries.push(entry);
        }
      }
      has(name) {
        return __privateGet(this, _table).has(name.toLowerCase());
      }
      delete(name) {
        if (__privateGet(this, _immutable)) {
          throw { tag: "immutable" };
        }
        const lowercased = name.toLowerCase();
        const tableEntries = __privateGet(this, _table).get(lowercased);
        if (tableEntries) {
          __privateSet(this, _entries, __privateGet(this, _entries).filter((entry) => !tableEntries.includes(entry)));
          __privateGet(this, _table).delete(lowercased);
        }
      }
      append(name, value) {
        if (__privateGet(this, _immutable)) {
          throw { tag: "immutable" };
        }
        validateHeaderName(name);
        validateHeaderValue(value);
        const lowercased = name.toLowerCase();
        if (forbiddenHeaders.has(lowercased)) {
          throw { tag: "forbidden" };
        }
        const entry = [name, value];
        __privateGet(this, _entries).push(entry);
        const tableEntries = __privateGet(this, _table).get(lowercased);
        if (tableEntries) {
          tableEntries.push(entry);
        } else {
          __privateGet(this, _table).set(lowercased, [entry]);
        }
      }
      entries() {
        return __privateGet(this, _entries);
      }
      clone() {
        return fieldsFromEntriesChecked(__privateGet(this, _entries));
      }
      static _lock(fields) {
        __privateSet(fields, _immutable, true);
        return fields;
      }
      static _fromEntriesChecked(entries) {
        const fields = new _Fields();
        __privateSet(fields, _entries, entries);
        for (const entry of entries) {
          const lowercase = entry[0].toLowerCase();
          const existing = __privateGet(fields, _table).get(lowercase);
          if (existing) {
            existing.push(entry);
          } else {
            __privateGet(fields, _table).set(lowercase, [entry]);
          }
        }
        return fields;
      }
    };
    _immutable = new WeakMap();
    _entries = new WeakMap();
    _table = new WeakMap();
    Fields = _Fields;
    fieldsLock = Fields._lock;
    delete Fields._lock;
    fieldsFromEntriesChecked = Fields._fromEntriesChecked;
    delete Fields._fromEntriesChecked;
    RequestOptions = class extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _connectTimeout);
        __privateAdd(this, _firstByteTimeout);
        __privateAdd(this, _betweenBytesTimeout);
      }
      connectTimeout() {
        return __privateGet(this, _connectTimeout);
      }
      setConnectTimeout(duration) {
        if (duration !== void 0 && duration < 0n) {
          throw new Error("duration must not be negative");
        }
        __privateSet(this, _connectTimeout, duration);
      }
      firstByteTimeout() {
        return __privateGet(this, _firstByteTimeout);
      }
      setFirstByteTimeout(duration) {
        if (duration !== void 0 && duration < 0n) {
          throw new Error("duration must not be negative");
        }
        __privateSet(this, _firstByteTimeout, duration);
      }
      betweenBytesTimeout() {
        return __privateGet(this, _betweenBytesTimeout);
      }
      setBetweenBytesTimeout(duration) {
        if (duration !== void 0 && duration < 0n) {
          throw new Error("duration must not be negative");
        }
        __privateSet(this, _betweenBytesTimeout, duration);
      }
    };
    _connectTimeout = new WeakMap();
    _firstByteTimeout = new WeakMap();
    _betweenBytesTimeout = new WeakMap();
    _OutgoingBody = class _OutgoingBody extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _OutgoingBody_instances);
        __privateAdd(this, _outputStream, null);
        __privateAdd(this, _chunks, []);
        __privateAdd(this, _finished, false);
        __privateAdd(this, _resolveFinished);
        __privateAdd(this, _finishedPromise, new Promise((resolve) => __privateSet(this, _resolveFinished, resolve)));
        __privateAdd(this, _requestStream, null);
        __privateAdd(this, _requestStreamController, null);
        __privateAdd(this, _requestStreamCancelled, false);
      }
      write() {
        const outputStream = __privateGet(this, _outputStream);
        if (outputStream === null) {
          throw void 0;
        }
        __privateSet(this, _outputStream, null);
        return outputStream;
      }
      static finish(body, trailers) {
        var _a2;
        if (trailers) {
          throw { tag: "internal-error", val: "trailers unsupported" };
        }
        if (__privateGet(body, _finished)) {
          throw { tag: "internal-error", val: "body already finished" };
        }
        __privateSet(body, _finished, true);
        if (!__privateGet(body, _requestStreamCancelled)) {
          __privateGet(body, _requestStreamController)?.close();
        }
        __privateGet(_a2 = body, _resolveFinished).call(_a2);
      }
      static async _finishedBodyData(outgoingBody) {
        var _a2;
        await __privateGet(outgoingBody, _finishedPromise);
        return __privateMethod(_a2 = outgoingBody, _OutgoingBody_instances, bodyData_fn).call(_a2);
      }
      static _requestBodyStream(outgoingBody) {
        if (__privateGet(outgoingBody, _requestStream) === null) {
          __privateSet(outgoingBody, _requestStream, new ReadableStream({
            start(controller) {
              __privateSet(outgoingBody, _requestStreamController, controller);
              for (const chunk of __privateGet(outgoingBody, _chunks)) {
                controller.enqueue(chunk);
              }
              __privateGet(outgoingBody, _chunks).length = 0;
              if (__privateGet(outgoingBody, _finished)) {
                controller.close();
              }
            },
            cancel() {
              __privateSet(outgoingBody, _requestStreamCancelled, true);
            }
          }));
        }
        return __privateGet(outgoingBody, _requestStream);
      }
      static _create() {
        const outgoingBody = new _OutgoingBody();
        const chunks = __privateGet(outgoingBody, _chunks);
        __privateSet(outgoingBody, _outputStream, outputStreamCreate({
          write(buf) {
            if (__privateGet(outgoingBody, _finished) || __privateGet(outgoingBody, _requestStreamCancelled)) {
              throw { tag: "closed" };
            }
            const chunk = new Uint8Array(buf);
            if (__privateGet(outgoingBody, _requestStreamController)) {
              __privateGet(outgoingBody, _requestStreamController).enqueue(chunk);
            } else {
              chunks.push(chunk);
            }
          },
          blockingFlush() {
          },
          subscribe() {
            return pollableCreate();
          }
        }));
        return outgoingBody;
      }
      [symbolDispose4]() {
      }
    };
    _outputStream = new WeakMap();
    _chunks = new WeakMap();
    _finished = new WeakMap();
    _resolveFinished = new WeakMap();
    _finishedPromise = new WeakMap();
    _requestStream = new WeakMap();
    _requestStreamController = new WeakMap();
    _requestStreamCancelled = new WeakMap();
    _OutgoingBody_instances = new WeakSet();
    bodyData_fn = function() {
      if (__privateGet(this, _chunks).length === 0) {
        return null;
      }
      let totalLen = 0;
      for (const chunk of __privateGet(this, _chunks)) {
        totalLen += chunk.byteLength;
      }
      const result = new Uint8Array(totalLen);
      let offset = 0;
      for (const chunk of __privateGet(this, _chunks)) {
        result.set(chunk, offset);
        offset += chunk.byteLength;
      }
      return result;
    };
    OutgoingBody = _OutgoingBody;
    outgoingBodyCreate = OutgoingBody._create;
    delete OutgoingBody._create;
    outgoingBodyFinishedData = OutgoingBody._finishedBodyData;
    delete OutgoingBody._finishedBodyData;
    outgoingBodyRequestStream = OutgoingBody._requestBodyStream;
    delete OutgoingBody._requestBodyStream;
    OutgoingRequest = class extends WasiResource {
      constructor(headers) {
        super();
        __privateAdd(this, _method, { tag: "get" });
        __privateAdd(this, _scheme);
        __privateAdd(this, _pathWithQuery);
        __privateAdd(this, _authority);
        __privateAdd(this, _headers);
        __privateAdd(this, _body);
        __privateAdd(this, _bodyRequested, false);
        fieldsLock(headers);
        __privateSet(this, _headers, headers);
        __privateSet(this, _body, outgoingBodyCreate());
      }
      body() {
        if (__privateGet(this, _bodyRequested)) {
          throw new Error("Body already requested");
        }
        __privateSet(this, _bodyRequested, true);
        return __privateGet(this, _body);
      }
      method() {
        return __privateGet(this, _method);
      }
      setMethod(method) {
        if (method.tag === "other" && method.val && !method.val.match(/^[a-zA-Z-]+$/)) {
          throw void 0;
        }
        __privateSet(this, _method, method);
      }
      pathWithQuery() {
        return __privateGet(this, _pathWithQuery);
      }
      setPathWithQuery(pathWithQuery) {
        if (pathWithQuery && !pathWithQuery.match(/^[/?][a-zA-Z0-9.\-_~!$&'()*+,;=:@%?/]*$/)) {
          throw void 0;
        }
        __privateSet(this, _pathWithQuery, pathWithQuery);
      }
      scheme() {
        return __privateGet(this, _scheme);
      }
      setScheme(scheme) {
        if (scheme?.tag === "other" && scheme.val && !scheme.val.match(/^[a-zA-Z]+$/)) {
          throw void 0;
        }
        __privateSet(this, _scheme, scheme);
      }
      authority() {
        return __privateGet(this, _authority);
      }
      setAuthority(authority) {
        if (authority !== void 0) {
          const match = authority.startsWith("[") ? authority.match(BRACKETED_IPV6_AUTHORITY_RE) : authority.match(DNS_OR_IPV4_AUTHORITY_RE);
          if (!match || match[2] !== void 0 && Number(match[2]) > 65535) {
            throw void 0;
          }
          try {
            const parsed = new URL(`http://${authority}/`);
            if (parsed.username || parsed.password || !parsed.hostname) {
              throw void 0;
            }
          } catch {
            throw void 0;
          }
        }
        __privateSet(this, _authority, authority);
      }
      headers() {
        return __privateGet(this, _headers);
      }
      [symbolDispose4]() {
      }
      static _handle(request, options, config = {}) {
        const scheme = schemeString(__privateGet(request, _scheme));
        const method = "val" in __privateGet(request, _method) ? __privateGet(request, _method).val : __privateGet(request, _method).tag;
        if (!__privateGet(request, _pathWithQuery)) {
          throw { tag: "HTTP-request-URI-invalid" };
        }
        const url = `${scheme}//${__privateGet(request, _authority) || ""}${__privateGet(request, _pathWithQuery)}`;
        const headers = new Headers();
        for (const [key, value] of __privateGet(request, _headers).entries()) {
          const lowerKey = key.toLowerCase();
          if (!forbiddenHeaders.has(lowerKey)) {
            headers.append(key, utf8Decoder.decode(value));
          }
        }
        const bodyData = __privateGet(request, _bodyRequested) ? config.streamingRequestBodies ? outgoingBodyRequestStream(__privateGet(request, _body)) : outgoingBodyFinishedData(__privateGet(request, _body)) : null;
        let timeoutMs = Number(DEFAULT_HTTP_TIMEOUT_NS / 1000000n);
        let betweenBytesTimeoutMs;
        if (options) {
          const ct = options.connectTimeout?.() ?? DEFAULT_HTTP_TIMEOUT_NS;
          const fbt = options.firstByteTimeout?.() ?? DEFAULT_HTTP_TIMEOUT_NS;
          const minTimeout = ct < fbt ? ct : fbt;
          timeoutMs = Number(minTimeout / 1000000n);
          const bbt = options.betweenBytesTimeout?.();
          if (bbt !== void 0) {
            betweenBytesTimeoutMs = Number(bbt / 1000000n);
          }
        }
        return futureIncomingResponseCreate(url, method.toUpperCase(), headers, bodyData, timeoutMs, betweenBytesTimeoutMs);
      }
    };
    _method = new WeakMap();
    _scheme = new WeakMap();
    _pathWithQuery = new WeakMap();
    _authority = new WeakMap();
    _headers = new WeakMap();
    _body = new WeakMap();
    _bodyRequested = new WeakMap();
    outgoingRequestHandle = OutgoingRequest._handle;
    delete OutgoingRequest._handle;
    _IncomingBody = class _IncomingBody extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _finished2, false);
        __privateAdd(this, _stream2, null);
      }
      stream() {
        if (!__privateGet(this, _stream2)) {
          throw void 0;
        }
        const stream = __privateGet(this, _stream2);
        __privateSet(this, _stream2, null);
        return stream;
      }
      static finish(incomingBody) {
        if (__privateGet(incomingBody, _finished2)) {
          throw new Error("incoming body already finished");
        }
        __privateSet(incomingBody, _finished2, true);
        return futureTrailersCreate();
      }
      [symbolDispose4]() {
      }
      static _create(fetchResponse, bufferedBody, betweenBytesTimeoutMs) {
        const incomingBody = new _IncomingBody();
        let buffer = bufferedBody ?? null;
        let bufferOffset = 0;
        let done = bufferedBody !== void 0;
        let reader = null;
        let readPromise = null;
        let readError = null;
        let disposed = false;
        function ready() {
          return done || buffer !== null && bufferOffset < buffer.byteLength;
        }
        function startRead() {
          if (readPromise || ready()) {
            return;
          }
          if (!fetchResponse.body) {
            done = true;
            return;
          }
          reader ?? (reader = fetchResponse.body.getReader());
          const activeReader = reader;
          readPromise = (async () => {
            try {
              while (!done) {
                let timer;
                const readOnePromise = activeReader.read();
                const result = await (betweenBytesTimeoutMs && betweenBytesTimeoutMs < Infinity ? Promise.race([
                  readOnePromise,
                  new Promise((_, reject) => {
                    timer = setTimeout(() => reject(new Error("between-bytes-timeout")), betweenBytesTimeoutMs);
                  })
                ]) : readOnePromise);
                if (timer) {
                  clearTimeout(timer);
                }
                if (disposed) {
                  return;
                }
                if (result.done) {
                  done = true;
                } else if (result.value.byteLength > 0) {
                  buffer = result.value;
                  bufferOffset = 0;
                  return;
                }
              }
            } catch (cause) {
              done = true;
              if (!disposed) {
                readError = ioErrorCreate(cause instanceof Error ? cause.message : String(cause));
              }
              try {
                activeReader.cancel(cause).catch(() => {
                });
              } catch {
              }
            } finally {
              readPromise = null;
              if (done) {
                activeReader.releaseLock();
              }
            }
          })();
        }
        async function waitForReadable() {
          while (!ready()) {
            startRead();
            await readPromise;
          }
        }
        function read(len) {
          if (readError) {
            const error2 = readError;
            readError = null;
            throw { tag: "last-operation-failed", val: error2 };
          }
          if (done && (buffer === null || bufferOffset >= buffer.byteLength)) {
            throw { tag: "closed" };
          }
          if (buffer === null || bufferOffset >= buffer.byteLength) {
            startRead();
            return new Uint8Array(0);
          }
          const toRead = Math.min(Number(len), buffer.byteLength - bufferOffset);
          const chunk = buffer.slice(bufferOffset, bufferOffset + toRead);
          bufferOffset += toRead;
          if (bufferOffset >= buffer.byteLength) {
            buffer = null;
            bufferOffset = 0;
            startRead();
          }
          return chunk;
        }
        function blockingRead(len) {
          if (len === 0n || ready()) {
            return read(len);
          }
          return waitForReadable().then(() => read(len));
        }
        function blockingSkip(len) {
          const result = blockingRead(len);
          return result instanceof Promise ? result.then((bytes) => BigInt(bytes.byteLength)) : BigInt(result.byteLength);
        }
        __privateSet(incomingBody, _stream2, inputStreamCreate({
          read,
          // WIT declares synchronous signatures; JSPI awaits these host results
          // for blocking imports. Preserve synchronous results for buffered bodies.
          blockingRead,
          blockingSkip,
          subscribe() {
            return pollableCreate({ ready, wait: waitForReadable });
          },
          drop() {
            disposed = true;
            done = true;
            buffer = null;
            readError = null;
            if (reader) {
              const activeReader = reader;
              void activeReader.cancel().catch(() => {
              }).finally(() => {
                activeReader.releaseLock();
              });
            }
          }
        }));
        if (bufferedBody === void 0) {
          startRead();
        }
        return incomingBody;
      }
    };
    _finished2 = new WeakMap();
    _stream2 = new WeakMap();
    IncomingBody = _IncomingBody;
    incomingBodyCreate = IncomingBody._create;
    delete IncomingBody._create;
    _IncomingResponse = class _IncomingResponse extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _headers2);
        __privateAdd(this, _status, 0);
        __privateAdd(this, _body2);
      }
      status() {
        return __privateGet(this, _status);
      }
      headers() {
        return __privateGet(this, _headers2);
      }
      consume() {
        if (__privateGet(this, _body2) === void 0) {
          throw void 0;
        }
        const body = __privateGet(this, _body2);
        __privateSet(this, _body2, void 0);
        return body;
      }
      [symbolDispose4]() {
      }
      static _create(fetchResponse, betweenBytesTimeoutMs) {
        const res = new _IncomingResponse();
        __privateSet(res, _status, fetchResponse.status);
        const headerEntries = [];
        const encoder2 = new TextEncoder();
        fetchResponse.headers.forEach((value, key) => {
          headerEntries.push([key, encoder2.encode(value)]);
        });
        __privateSet(res, _headers2, fieldsLock(fieldsFromEntriesChecked(headerEntries)));
        __privateSet(res, _body2, incomingBodyCreate(fetchResponse, void 0, betweenBytesTimeoutMs));
        return res;
      }
    };
    _headers2 = new WeakMap();
    _status = new WeakMap();
    _body2 = new WeakMap();
    IncomingResponse = _IncomingResponse;
    incomingResponseCreate = IncomingResponse._create;
    delete IncomingResponse._create;
    _IncomingRequest = class _IncomingRequest extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _request);
        __privateAdd(this, _headers3);
        __privateAdd(this, _body3);
      }
      method() {
        const method = __privateGet(this, _request).method.toLowerCase();
        return { tag: method };
      }
      pathWithQuery() {
        const url = new URL(__privateGet(this, _request).url);
        return `${url.pathname}${url.search}`;
      }
      scheme() {
        const protocol = new URL(__privateGet(this, _request).url).protocol;
        if (protocol === "http:") {
          return { tag: "HTTP" };
        }
        if (protocol === "https:") {
          return { tag: "HTTPS" };
        }
        return { tag: "other", val: protocol.slice(0, -1) };
      }
      authority() {
        return new URL(__privateGet(this, _request).url).host;
      }
      headers() {
        return __privateGet(this, _headers3);
      }
      consume() {
        if (!__privateGet(this, _body3)) {
          throw new Error("incoming request body already consumed");
        }
        const body = __privateGet(this, _body3);
        __privateSet(this, _body3, void 0);
        return body;
      }
      static _create(request, bufferedBody) {
        const incoming = new _IncomingRequest();
        __privateSet(incoming, _request, request.clone());
        const encoder2 = new TextEncoder();
        __privateSet(incoming, _headers3, fieldsLock(fieldsFromEntriesChecked([...request.headers.entries()].map(([name, value]) => [
          name,
          encoder2.encode(value)
        ]))));
        __privateSet(incoming, _body3, incomingBodyCreate(new Response(request.body), bufferedBody));
        return incoming;
      }
      static _toRequest(request) {
        return __privateGet(request, _request);
      }
    };
    _request = new WeakMap();
    _headers3 = new WeakMap();
    _body3 = new WeakMap();
    IncomingRequest = _IncomingRequest;
    incomingRequestCreate = IncomingRequest._create;
    delete IncomingRequest._create;
    incomingRequestToRequest = IncomingRequest._toRequest;
    delete IncomingRequest._toRequest;
    OutgoingResponse = class extends WasiResource {
      constructor(headers) {
        super();
        __privateAdd(this, _headers4);
        __privateAdd(this, _status2, 200);
        __privateAdd(this, _body4, outgoingBodyCreate());
        __privateAdd(this, _bodyRequested2, false);
        fieldsLock(headers);
        __privateSet(this, _headers4, headers);
      }
      statusCode() {
        return __privateGet(this, _status2);
      }
      setStatusCode(statusCode) {
        if (!Number.isInteger(statusCode) || statusCode < 100 || statusCode > 999) {
          throw new TypeError("invalid HTTP status code");
        }
        __privateSet(this, _status2, statusCode);
      }
      headers() {
        return __privateGet(this, _headers4);
      }
      body() {
        if (__privateGet(this, _bodyRequested2)) {
          throw new Error("outgoing response body already requested");
        }
        __privateSet(this, _bodyRequested2, true);
        return __privateGet(this, _body4);
      }
      static async _toResponse(response) {
        const headers = new Headers();
        for (const [name, value] of __privateGet(response, _headers4).entries()) {
          headers.append(name, utf8Decoder.decode(value));
        }
        const body = __privateGet(response, _bodyRequested2) ? await outgoingBodyFinishedData(__privateGet(response, _body4)) : null;
        return new Response(body, {
          status: __privateGet(response, _status2),
          headers
        });
      }
    };
    _headers4 = new WeakMap();
    _status2 = new WeakMap();
    _body4 = new WeakMap();
    _bodyRequested2 = new WeakMap();
    outgoingResponseToResponse = OutgoingResponse._toResponse;
    delete OutgoingResponse._toResponse;
    _ResponseOutparam = class _ResponseOutparam extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _used, false);
        __privateAdd(this, _resolve);
        __privateAdd(this, _reject);
      }
      static set(param, response) {
        var _a2;
        if (__privateGet(param, _used)) {
          throw new Error("response outparam already set");
        }
        __privateSet(param, _used, true);
        if (response.tag === "ok") {
          void outgoingResponseToResponse(response.val).then(__privateGet(param, _resolve), __privateGet(param, _reject));
        } else {
          __privateGet(_a2 = param, _resolve).call(_a2, new Response(`WASI HTTP handler error: ${JSON.stringify(response.val)}`, {
            status: 500
          }));
        }
      }
      static _isUsed(param) {
        return __privateGet(param, _used);
      }
      static _create() {
        const param = new _ResponseOutparam();
        const response = new Promise((resolve, reject) => {
          __privateSet(param, _resolve, resolve);
          __privateSet(param, _reject, reject);
        });
        return [param, response];
      }
    };
    _used = new WeakMap();
    _resolve = new WeakMap();
    _reject = new WeakMap();
    ResponseOutparam = _ResponseOutparam;
    responseOutparamCreate = ResponseOutparam._create;
    delete ResponseOutparam._create;
    responseOutparamIsUsed = ResponseOutparam._isUsed;
    delete ResponseOutparam._isUsed;
    _FutureTrailers = class _FutureTrailers extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _requested, false);
      }
      subscribe() {
        return pollableCreate();
      }
      get() {
        if (__privateGet(this, _requested)) {
          return { tag: "err", val: void 0 };
        }
        __privateSet(this, _requested, true);
        return {
          tag: "ok",
          val: {
            tag: "ok",
            val: fieldsLock(fieldsFromEntriesChecked([]))
          }
        };
      }
      static _create() {
        return new _FutureTrailers();
      }
    };
    _requested = new WeakMap();
    FutureTrailers = _FutureTrailers;
    futureTrailersCreate = FutureTrailers._create;
    delete FutureTrailers._create;
    _FutureIncomingResponse = class _FutureIncomingResponse extends WasiResource {
      constructor() {
        super(...arguments);
        __privateAdd(this, _result);
        __privateAdd(this, _promise, null);
        __privateAdd(this, _controller, null);
        __privateAdd(this, _settled, false);
      }
      subscribe() {
        return pollableCreate(__privateGet(this, _promise));
      }
      get() {
        if (__privateGet(this, _result) === void 0) {
          return void 0;
        }
        const result = __privateGet(this, _result);
        __privateSet(this, _result, { tag: "err" });
        if (result.tag === "ok" && result.val.tag === "ok") {
          __privateSet(this, _controller, null);
        }
        return result;
      }
      [symbolDispose4]() {
        if (!__privateGet(this, _settled)) {
          __privateGet(this, _controller)?.abort();
        }
        __privateSet(this, _controller, null);
        __privateSet(this, _promise, null);
      }
      static _create(url, method, headers, bodyData, timeoutMs, betweenBytesTimeoutMs) {
        const future = new _FutureIncomingResponse();
        const controller = new AbortController();
        __privateSet(future, _controller, controller);
        let timer;
        if (timeoutMs < Infinity) {
          timer = setTimeout(() => controller.abort(), timeoutMs);
        }
        __privateSet(future, _promise, Promise.resolve(bodyData).then((bodyData2) => {
          const init = {
            method,
            headers,
            signal: controller.signal
          };
          if (bodyData2 && method !== "GET" && method !== "HEAD") {
            init.body = bodyData2;
            if (bodyData2 instanceof ReadableStream) {
              init.duplex = "half";
            }
          }
          return globalThis.fetch(url, init);
        }).then((response) => {
          if (timer) {
            clearTimeout(timer);
          }
          __privateSet(future, _settled, true);
          __privateSet(future, _result, {
            tag: "ok",
            val: {
              tag: "ok",
              val: incomingResponseCreate(response, betweenBytesTimeoutMs)
            }
          });
        }, (err) => {
          if (timer) {
            clearTimeout(timer);
          }
          __privateSet(future, _settled, true);
          __privateSet(future, _result, {
            tag: "ok",
            val: {
              tag: "err",
              val: mapFetchError(err)
            }
          });
        }));
        return future;
      }
    };
    _result = new WeakMap();
    _promise = new WeakMap();
    _controller = new WeakMap();
    _settled = new WeakMap();
    FutureIncomingResponse = _FutureIncomingResponse;
    futureIncomingResponseCreate = FutureIncomingResponse._create;
    delete FutureIncomingResponse._create;
    requestStreamingEnabled = false;
    outgoingHandler = {
      handle(request, options) {
        return outgoingRequestHandle(request, options, {
          streamingRequestBodies: requestStreamingEnabled
        });
      }
    };
    types2 = {
      Fields,
      FutureIncomingResponse,
      FutureTrailers,
      IncomingBody,
      IncomingRequest,
      IncomingResponse,
      OutgoingBody,
      OutgoingRequest,
      OutgoingResponse,
      ResponseOutparam,
      RequestOptions,
      httpErrorCode
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/http/types.js
function rejectForbidden(name) {
  if (_forbiddenHeaders.value.has(name.toLowerCase())) {
    throw new HttpError({ tag: "forbidden" }, `Header ${name} is forbidden`);
  }
}
function emptyByteStream() {
  return new ReadableStream({
    start(controller) {
      controller.close();
    }
  });
}
var HttpError, _forbiddenHeaders, _immutable2, _Fields_instances, ensureMutable_fn, _Fields2, Fields2, _connectTimeout2, _firstByteTimeout2, _betweenBytesTimeout2, _immutable3, _RequestOptions_instances, ensureMutable_fn2, _RequestOptions, RequestOptions2, _method2, _pathWithQuery2, _scheme2, _authority2, _headers5, _contents, _trailers, _options, _resolveTransmission, _consumed, _transmissionResolved, _Request, Request, _statusCode, _headers6, _contents2, _trailers2, _consumed2, _Response, Response2, types_default3;
var init_types3 = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/http/types.js"() {
    init_http();
    HttpError = class extends Error {
      constructor(payload, message) {
        super(message ?? payload.tag);
        __publicField(this, "payload");
        this.name = "HttpError";
        this.payload = payload;
      }
    };
    _forbiddenHeaders = {
      value: /* @__PURE__ */ new Set([
        "connection",
        "http2-settings",
        "host",
        "keep-alive",
        "proxy-authenticate",
        "proxy-authorization",
        "proxy-connection",
        "transfer-encoding",
        "upgrade"
      ])
    };
    _Fields2 = class _Fields2 {
      constructor(fields = new types2.Fields()) {
        __privateAdd(this, _Fields_instances);
        __publicField(this, "_preview2");
        __privateAdd(this, _immutable2, false);
        this._preview2 = fields;
      }
      static fromList(entries) {
        for (const [name] of entries) {
          rejectForbidden(name);
        }
        return new _Fields2(types2.Fields.fromList(entries));
      }
      get(name) {
        return this._preview2.get(name);
      }
      has(name) {
        return this._preview2.has(name);
      }
      set(name, value) {
        __privateMethod(this, _Fields_instances, ensureMutable_fn).call(this);
        rejectForbidden(name);
        this._preview2.set(name, value);
      }
      delete(name) {
        __privateMethod(this, _Fields_instances, ensureMutable_fn).call(this);
        rejectForbidden(name);
        this._preview2.delete(name);
      }
      getAndDelete(name) {
        const values = this.get(name);
        this.delete(name);
        return values;
      }
      append(name, value) {
        __privateMethod(this, _Fields_instances, ensureMutable_fn).call(this);
        rejectForbidden(name);
        this._preview2.append(name, value);
      }
      copyAll() {
        return this._preview2.entries().map(([name, value]) => [name, value.slice()]);
      }
      clone() {
        return new _Fields2(this._preview2.clone());
      }
      static _lock(fields) {
        __privateSet(fields, _immutable2, true);
        return fields;
      }
    };
    _immutable2 = new WeakMap();
    _Fields_instances = new WeakSet();
    ensureMutable_fn = function() {
      if (__privateGet(this, _immutable2)) {
        throw new HttpError({ tag: "immutable" }, "Cannot modify immutable fields");
      }
    };
    Fields2 = _Fields2;
    _RequestOptions = class _RequestOptions {
      constructor() {
        __privateAdd(this, _RequestOptions_instances);
        __privateAdd(this, _connectTimeout2);
        __privateAdd(this, _firstByteTimeout2);
        __privateAdd(this, _betweenBytesTimeout2);
        __privateAdd(this, _immutable3, false);
      }
      getConnectTimeout() {
        return __privateGet(this, _connectTimeout2);
      }
      setConnectTimeout(duration) {
        __privateMethod(this, _RequestOptions_instances, ensureMutable_fn2).call(this);
        __privateSet(this, _connectTimeout2, duration);
      }
      getFirstByteTimeout() {
        return __privateGet(this, _firstByteTimeout2);
      }
      setFirstByteTimeout(duration) {
        __privateMethod(this, _RequestOptions_instances, ensureMutable_fn2).call(this);
        __privateSet(this, _firstByteTimeout2, duration);
      }
      getBetweenBytesTimeout() {
        return __privateGet(this, _betweenBytesTimeout2);
      }
      setBetweenBytesTimeout(duration) {
        __privateMethod(this, _RequestOptions_instances, ensureMutable_fn2).call(this);
        __privateSet(this, _betweenBytesTimeout2, duration);
      }
      clone() {
        const options = new _RequestOptions();
        __privateSet(options, _connectTimeout2, __privateGet(this, _connectTimeout2));
        __privateSet(options, _firstByteTimeout2, __privateGet(this, _firstByteTimeout2));
        __privateSet(options, _betweenBytesTimeout2, __privateGet(this, _betweenBytesTimeout2));
        return options;
      }
      static _lock(options) {
        if (options) {
          __privateSet(options, _immutable3, true);
        }
        return options;
      }
    };
    _connectTimeout2 = new WeakMap();
    _firstByteTimeout2 = new WeakMap();
    _betweenBytesTimeout2 = new WeakMap();
    _immutable3 = new WeakMap();
    _RequestOptions_instances = new WeakSet();
    ensureMutable_fn2 = function() {
      if (__privateGet(this, _immutable3)) {
        throw new HttpError({ tag: "immutable" }, "Cannot modify immutable request options");
      }
    };
    RequestOptions2 = _RequestOptions;
    _Request = class _Request {
      constructor() {
        __privateAdd(this, _method2, { tag: "get" });
        __privateAdd(this, _pathWithQuery2);
        __privateAdd(this, _scheme2);
        __privateAdd(this, _authority2);
        __privateAdd(this, _headers5);
        __privateAdd(this, _contents);
        __privateAdd(this, _trailers);
        __privateAdd(this, _options);
        __privateAdd(this, _resolveTransmission);
        __privateAdd(this, _consumed, false);
        __privateAdd(this, _transmissionResolved, false);
      }
      static new(headers, contents, trailers, options) {
        if (!(headers instanceof Fields2)) {
          throw new TypeError("headers must be a Fields resource");
        }
        if (options !== void 0 && !(options instanceof RequestOptions2)) {
          throw new TypeError("options must be a RequestOptions resource");
        }
        const request = new _Request();
        __privateSet(request, _headers5, headers);
        __privateSet(request, _contents, contents);
        __privateSet(request, _trailers, Promise.resolve(trailers));
        __privateSet(request, _options, RequestOptions2._lock(options));
        Fields2._lock(headers);
        const transmission = new Promise((resolve) => __privateSet(request, _resolveTransmission, resolve));
        return [request, transmission];
      }
      getMethod() {
        return __privateGet(this, _method2);
      }
      setMethod(method) {
        __privateSet(this, _method2, method);
      }
      getPathWithQuery() {
        return __privateGet(this, _pathWithQuery2);
      }
      setPathWithQuery(pathWithQuery) {
        if (pathWithQuery && !pathWithQuery.startsWith("/") && !pathWithQuery.startsWith("?")) {
          throw new HttpError({ tag: "invalid-syntax" }, `Invalid pathWithQuery: ${pathWithQuery}`);
        }
        __privateSet(this, _pathWithQuery2, pathWithQuery);
      }
      getScheme() {
        return __privateGet(this, _scheme2);
      }
      setScheme(scheme) {
        __privateSet(this, _scheme2, scheme);
      }
      getAuthority() {
        return __privateGet(this, _authority2);
      }
      setAuthority(authority) {
        __privateSet(this, _authority2, authority);
      }
      getOptions() {
        return __privateGet(this, _options);
      }
      getHeaders() {
        return __privateGet(this, _headers5);
      }
      static consumeBody(this_, res) {
        if (__privateGet(this_, _consumed)) {
          throw new Error("request body has already been consumed");
        }
        __privateSet(this_, _consumed, true);
        void Promise.resolve(res).catch(() => {
        });
        return [__privateGet(this_, _contents) ?? emptyByteStream(), __privateGet(this_, _trailers)];
      }
      _body() {
        return __privateGet(this, _contents);
      }
      _trailers() {
        return __privateGet(this, _trailers);
      }
      _resolve(result) {
        if (!__privateGet(this, _transmissionResolved)) {
          __privateSet(this, _transmissionResolved, true);
          __privateGet(this, _resolveTransmission).call(this, result);
        }
      }
    };
    _method2 = new WeakMap();
    _pathWithQuery2 = new WeakMap();
    _scheme2 = new WeakMap();
    _authority2 = new WeakMap();
    _headers5 = new WeakMap();
    _contents = new WeakMap();
    _trailers = new WeakMap();
    _options = new WeakMap();
    _resolveTransmission = new WeakMap();
    _consumed = new WeakMap();
    _transmissionResolved = new WeakMap();
    Request = _Request;
    _Response = class _Response {
      constructor() {
        __privateAdd(this, _statusCode, 200);
        __privateAdd(this, _headers6);
        __privateAdd(this, _contents2);
        __privateAdd(this, _trailers2);
        __privateAdd(this, _consumed2, false);
      }
      static new(headers, contents, trailers) {
        if (!(headers instanceof Fields2)) {
          throw new TypeError("headers must be a Fields resource");
        }
        const response = new _Response();
        __privateSet(response, _headers6, headers);
        Fields2._lock(headers);
        __privateSet(response, _contents2, contents);
        __privateSet(response, _trailers2, Promise.resolve(trailers));
        return [response, Promise.resolve({ tag: "ok", val: void 0 })];
      }
      getStatusCode() {
        return __privateGet(this, _statusCode);
      }
      setStatusCode(statusCode) {
        if (!Number.isInteger(statusCode) || statusCode < 100 || statusCode > 599) {
          throw new RangeError(`invalid HTTP status code: ${statusCode}`);
        }
        __privateSet(this, _statusCode, statusCode);
      }
      getHeaders() {
        return __privateGet(this, _headers6);
      }
      static consumeBody(this_, res) {
        if (__privateGet(this_, _consumed2)) {
          throw new Error("response body has already been consumed");
        }
        __privateSet(this_, _consumed2, true);
        void Promise.resolve(res).catch(() => {
        });
        return [__privateGet(this_, _contents2) ?? emptyByteStream(), __privateGet(this_, _trailers2)];
      }
    };
    _statusCode = new WeakMap();
    _headers6 = new WeakMap();
    _contents2 = new WeakMap();
    _trailers2 = new WeakMap();
    _consumed2 = new WeakMap();
    Response2 = _Response;
    types_default3 = {
      Fields: Fields2,
      Request,
      RequestOptions: RequestOptions2,
      Response: Response2
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/http/client.js
function internalError(error2) {
  return {
    tag: "internal-error",
    val: error2 instanceof Error ? error2.message : String(error2)
  };
}
function preview2Options(options) {
  if (!options) {
    return void 0;
  }
  const converted = new types2.RequestOptions();
  converted.setConnectTimeout(options.getConnectTimeout());
  converted.setFirstByteTimeout(options.getFirstByteTimeout());
  converted.setBetweenBytesTimeout(options.getBetweenBytesTimeout());
  return converted;
}
async function responseTrailers(incomingBody, bodyResult) {
  const completed = await bodyResult;
  if (completed.tag === "err") {
    return completed;
  }
  const future = types2.IncomingBody.finish(incomingBody);
  await future.subscribe().block();
  const result = future.get();
  if (!result || result.tag === "err") {
    return { tag: "err", val: internalError("response trailers were already consumed") };
  }
  if (result.val.tag === "err") {
    return { tag: "err", val: result.val.val };
  }
  const fields = result.val.val;
  return {
    tag: "ok",
    val: fields ? new Fields2(fields) : void 0
  };
}
function trailerEntries(trailers) {
  if (trailers?.tag === "none") {
    return [];
  }
  if (trailers?.tag === "some") {
    return trailerEntries(trailers.val);
  }
  if (trailers instanceof Fields2) {
    return trailers.copyAll();
  }
  if (Array.isArray(trailers)) {
    return trailers;
  }
  throw new TypeError("trailers must be Fields or a list of entries");
}
async function send(request) {
  if (!(request instanceof Request)) {
    throw new TypeError("request must be a Request resource");
  }
  const outgoing = new types2.OutgoingRequest(request.getHeaders()._preview2.clone());
  outgoing.setMethod(request.getMethod());
  outgoing.setScheme(request.getScheme() ?? { tag: "HTTP" });
  outgoing.setAuthority(request.getAuthority());
  outgoing.setPathWithQuery(request.getPathWithQuery());
  let transmit = Promise.resolve({ tag: "ok", val: void 0 });
  const contents = request._body();
  if (contents) {
    const outgoingBody = outgoing.body();
    transmit = (async () => {
      let result = { tag: "ok", val: void 0 };
      try {
        await writeToPreview2Output(contents, outgoingBody.write());
        const trailers = await request._trailers();
        if (trailers.tag === "err") {
          result = trailers;
        } else if (trailers.val && trailerEntries(trailers.val).length > 0) {
          result = {
            tag: "err",
            val: {
              tag: "internal-error",
              val: "browser Fetch does not support request trailers"
            }
          };
        }
      } catch (error2) {
        result = { tag: "err", val: internalError(error2) };
      } finally {
        try {
          types2.OutgoingBody.finish(outgoingBody, void 0);
        } catch (error2) {
          if (result.tag === "ok") {
            result = { tag: "err", val: internalError(error2) };
          }
        }
      }
      return result;
    })();
  } else {
    transmit = request._trailers().then((trailers) => trailers.tag === "err" ? trailers : { tag: "ok", val: void 0 });
  }
  const future = outgoingHandler.handle(outgoing, preview2Options(request.getOptions()));
  void transmit.then((result) => request._resolve(result));
  try {
    await future.subscribe().block();
    const result = future.get();
    if (!result || result.tag === "err") {
      throw new HttpError2(internalError("HTTP response future was already consumed"));
    }
    if (result.val.tag === "err") {
      throw new HttpError2(result.val.val);
    }
    const incoming = result.val.val;
    const headers = new Fields2(incoming.headers().clone());
    const incomingBody = incoming.consume();
    const [contents2, bodyResult] = readableFromPreview2Input(incomingBody.stream(), internalError);
    const [response] = Response2.new(headers, contents2, responseTrailers(incomingBody, bodyResult));
    response.setStatusCode(incoming.status());
    return response;
  } catch (error2) {
    const httpError = error2 instanceof HttpError2 ? error2 : new HttpError2(internalError(error2));
    request._resolve({ tag: "err", val: httpError.payload });
    throw httpError;
  }
}
var HttpError2, client_default;
var init_client = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/http/client.js"() {
    init_http();
    init_streams();
    init_types3();
    HttpError2 = class extends Error {
      constructor(payload, message) {
        super(message ?? payload.tag);
        __publicField(this, "payload");
        this.name = "HttpError";
        this.payload = payload;
      }
    };
    client_default = {
      send
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/http/handler.js
async function handle(request) {
  if (!currentHandler) {
    throw new Error("wasi:http/handler import is not configured");
  }
  return currentHandler.handle(request);
}
function _setHandler(handler2) {
  const previous = currentHandler;
  currentHandler = handler2;
  return previous;
}
var currentHandler, handler_default;
var init_handler = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/http/handler.js"() {
    handler_default = {
      handle
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/http.js
var http_exports2 = {};
__export(http_exports2, {
  HttpError: () => HttpError,
  _forbiddenHeaders: () => _forbiddenHeaders,
  _setHandler: () => _setHandler,
  _setRequestStreaming: () => _setRequestStreaming,
  client: () => client_default,
  handler: () => handler_default,
  types: () => types_default3
});
var init_http2 = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/http.js"() {
    init_client();
    init_handler();
    init_types3();
    init_types3();
    init_http();
    init_handler();
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/random.js
var MAX_BYTES, insecureRandomValue1, insecureRandomValue2, insecure, insecureSeedValue1, insecureSeedValue2, insecureSeed, random;
var init_random = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/random.js"() {
    init_common();
    MAX_BYTES = 65536;
    insecure = {
      getInsecureRandomBytes(len) {
        return random.getRandomBytes(len);
      },
      getInsecureRandomU64() {
        return random.getRandomU64();
      }
    };
    insecureSeed = {
      insecureSeed() {
        if (insecureSeedValue1 === void 0 || insecureSeedValue2 === void 0) {
          insecureSeedValue1 = random.getRandomU64();
          insecureSeedValue2 = random.getRandomU64();
        }
        return [insecureSeedValue1, insecureSeedValue2];
      }
    };
    random = {
      getRandomBytes(len) {
        const byteLength = checkedU64AsNumber(len, "random byte length");
        const bytes = new Uint8Array(byteLength);
        if (byteLength > MAX_BYTES) {
          for (let generated = 0; generated < byteLength; generated += MAX_BYTES) {
            crypto.getRandomValues(bytes.subarray(generated, generated + MAX_BYTES));
          }
        } else {
          crypto.getRandomValues(bytes);
        }
        return bytes;
      },
      getRandomU64() {
        return crypto.getRandomValues(new BigUint64Array(1))[0];
      },
      // @ts-expect-error Not defined in WIT
      insecureRandom() {
        if (insecureRandomValue1 === void 0 || insecureRandomValue2 === void 0) {
          insecureRandomValue1 = random.getRandomU64();
          insecureRandomValue2 = random.getRandomU64();
        }
        return [insecureRandomValue1, insecureRandomValue2];
      }
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/random/random.js
function getRandomBytes(maxLen) {
  return random.getRandomBytes(maxLen);
}
function getRandomU64() {
  return random.getRandomU64();
}
var random_default;
var init_random2 = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/random/random.js"() {
    init_random();
    random_default = {
      getRandomBytes,
      getRandomU64
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/random/insecure.js
function getInsecureRandomBytes(maxLen) {
  return insecure.getInsecureRandomBytes(maxLen);
}
function getInsecureRandomU64() {
  return insecure.getInsecureRandomU64();
}
var insecure_default;
var init_insecure = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/random/insecure.js"() {
    init_random();
    insecure_default = {
      getInsecureRandomBytes,
      getInsecureRandomU64
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/random/insecure-seed.js
function getInsecureSeed() {
  return insecureSeed.insecureSeed();
}
var insecure_seed_default;
var init_insecure_seed = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/random/insecure-seed.js"() {
    init_random();
    insecure_seed_default = {
      getInsecureSeed
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/random.js
var random_exports = {};
__export(random_exports, {
  insecure: () => insecure_default,
  insecureSeed: () => insecure_seed_default,
  random: () => random_default
});
var init_random3 = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/random.js"() {
    init_random2();
    init_insecure();
    init_insecure_seed();
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/common/network-error-code.js
function networkErrorCode(error2) {
  const payload = "payload" in error2 ? error2.payload : void 0;
  if (typeof payload !== "object" || payload === null || !("code" in payload)) {
    return void 0;
  }
  return typeof payload.code === "string" ? codes.get(payload.code) : void 0;
}
var codes;
var init_network_error_code = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/common/network-error-code.js"() {
    codes = /* @__PURE__ */ new Map([
      ["ECONNRESET", "connection-reset"],
      ["ECONNREFUSED", "connection-refused"],
      ["ECONNABORTED", "connection-aborted"],
      ["ETIMEDOUT", "timeout"],
      ["EACCES", "access-denied"],
      ["EPERM", "access-denied"],
      ["ENETUNREACH", "remote-unreachable"]
    ]);
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/in-memory-sockets.js
function addressKey(address) {
  return `${address.tag}:${address.val.address.join(".")}:${address.val.port}`;
}
function takeBytes(chunks, length) {
  const chunk = chunks.shift();
  if (!chunk) {
    throw { tag: "closed" };
  }
  const requested = checkedU64AsNumber(length, "length");
  if (chunk.byteLength <= requested) {
    return chunk;
  }
  chunks.unshift(chunk.subarray(requested));
  return chunk.subarray(0, requested);
}
var symbolDispose5, unsupported, _toServer, _fromServer, InMemoryTcpClient, _pending, InMemoryTcpSockets, _send, _received, InMemoryUdpClient, _datagrams, _clients, InMemoryUdpSockets;
var init_in_memory_sockets = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/in-memory-sockets.js"() {
    init_resource();
    init_common();
    init_io();
    symbolDispose5 = Symbol.dispose || /* @__PURE__ */ Symbol.for("dispose");
    unsupported = () => {
      throw "not-supported";
    };
    InMemoryTcpClient = class {
      constructor() {
        __privateAdd(this, _toServer, []);
        __privateAdd(this, _fromServer, []);
      }
      write(bytes) {
        __privateGet(this, _toServer).push(new Uint8Array(bytes));
      }
      read(length = 4096n) {
        return takeBytes(__privateGet(this, _fromServer), length);
      }
      _serverStreams() {
        return [
          inputStreamCreate({ blockingRead: (length) => takeBytes(__privateGet(this, _toServer), length) }),
          outputStreamCreate({
            write: (bytes) => __privateGet(this, _fromServer).push(new Uint8Array(bytes))
          })
        ];
      }
    };
    _toServer = new WeakMap();
    _fromServer = new WeakMap();
    InMemoryTcpSockets = class {
      constructor() {
        __privateAdd(this, _pending, /* @__PURE__ */ new Map());
        __publicField(this, "tcp");
        __publicField(this, "tcpCreateSocket");
        var _family, _localAddress, _remoteAddress, _listening;
        const pending = __privateGet(this, _pending);
        const _TcpSocket2 = class _TcpSocket2 extends WasiResource {
          constructor(family) {
            super();
            __privateAdd(this, _family);
            __privateAdd(this, _localAddress);
            __privateAdd(this, _remoteAddress);
            __privateAdd(this, _listening, false);
            __publicField(this, "startConnect", unsupported);
            __publicField(this, "finishConnect", unsupported);
            __publicField(this, "setListenBacklogSize", unsupported);
            __publicField(this, "keepAliveEnabled", unsupported);
            __publicField(this, "setKeepAliveEnabled", unsupported);
            __publicField(this, "keepAliveIdleTime", unsupported);
            __publicField(this, "setKeepAliveIdleTime", unsupported);
            __publicField(this, "keepAliveInterval", unsupported);
            __publicField(this, "setKeepAliveInterval", unsupported);
            __publicField(this, "keepAliveCount", unsupported);
            __publicField(this, "setKeepAliveCount", unsupported);
            __publicField(this, "hopLimit", unsupported);
            __publicField(this, "setHopLimit", unsupported);
            __publicField(this, "receiveBufferSize", unsupported);
            __publicField(this, "setReceiveBufferSize", unsupported);
            __publicField(this, "sendBufferSize", unsupported);
            __publicField(this, "setSendBufferSize", unsupported);
            __privateSet(this, _family, family);
          }
          startBind(_network, localAddress) {
            __privateSet(this, _localAddress, localAddress);
          }
          finishBind() {
            if (!__privateGet(this, _localAddress)) {
              throw "not-in-progress";
            }
          }
          startListen() {
            if (!__privateGet(this, _localAddress)) {
              throw "invalid-state";
            }
          }
          finishListen() {
            __privateSet(this, _listening, true);
          }
          accept() {
            if (!__privateGet(this, _listening) || !__privateGet(this, _localAddress)) {
              throw "invalid-state";
            }
            const client = pending.get(addressKey(__privateGet(this, _localAddress)))?.shift();
            if (!client) {
              throw "would-block";
            }
            const connected = new _TcpSocket2(__privateGet(this, _family));
            __privateSet(connected, _localAddress, __privateGet(this, _localAddress));
            const [input, output] = client._serverStreams();
            return [connected, input, output];
          }
          localAddress() {
            if (!__privateGet(this, _localAddress)) {
              throw "invalid-state";
            }
            return __privateGet(this, _localAddress);
          }
          remoteAddress() {
            if (!__privateGet(this, _remoteAddress)) {
              throw "invalid-state";
            }
            return __privateGet(this, _remoteAddress);
          }
          isListening() {
            return __privateGet(this, _listening);
          }
          addressFamily() {
            return __privateGet(this, _family);
          }
          subscribe() {
            return pollableCreate();
          }
          shutdown() {
          }
          [symbolDispose5]() {
          }
        };
        _family = new WeakMap();
        _localAddress = new WeakMap();
        _remoteAddress = new WeakMap();
        _listening = new WeakMap();
        let TcpSocket4 = _TcpSocket2;
        this.tcp = { TcpSocket: TcpSocket4 };
        this.tcpCreateSocket = {
          createTcpSocket: (family) => new TcpSocket4(family)
        };
      }
      connect(serverAddress) {
        const client = new InMemoryTcpClient();
        const key = addressKey(serverAddress);
        const clients = __privateGet(this, _pending).get(key);
        if (clients) {
          clients.push(client);
        } else {
          __privateGet(this, _pending).set(key, [client]);
        }
        return client;
      }
    };
    _pending = new WeakMap();
    InMemoryUdpClient = class {
      constructor(send2) {
        __privateAdd(this, _send);
        __privateAdd(this, _received, []);
        __privateSet(this, _send, send2);
      }
      send(bytes, serverAddress) {
        __privateGet(this, _send).call(this, bytes, serverAddress);
      }
      read() {
        return takeBytes(__privateGet(this, _received), 65535n);
      }
      _receive(bytes) {
        __privateGet(this, _received).push(new Uint8Array(bytes));
      }
    };
    _send = new WeakMap();
    _received = new WeakMap();
    InMemoryUdpSockets = class {
      constructor() {
        __privateAdd(this, _datagrams, /* @__PURE__ */ new Map());
        __privateAdd(this, _clients, /* @__PURE__ */ new Map());
        __publicField(this, "udp");
        __publicField(this, "udpCreateSocket");
        var _permit3, _family, _localAddress, _remoteAddress;
        const datagrams = __privateGet(this, _datagrams);
        const clients = __privateGet(this, _clients);
        class IncomingDatagramStream3 extends WasiResource {
          constructor(queue) {
            super();
            __publicField(this, "queue");
            this.queue = queue;
          }
          receive(maxResults) {
            return this.queue.splice(0, checkedU64AsNumber(maxResults, "max results"));
          }
          subscribe() {
            return pollableCreate();
          }
          [symbolDispose5]() {
          }
        }
        class OutgoingDatagramStream3 extends WasiResource {
          constructor(remoteAddress) {
            super();
            __publicField(this, "remoteAddress");
            __privateAdd(this, _permit3, 0);
            this.remoteAddress = remoteAddress;
          }
          checkSend() {
            __privateSet(this, _permit3, 1024);
            return 1024n;
          }
          send(outgoing) {
            if (outgoing.length > __privateGet(this, _permit3)) {
              throw new TypeError("datagram count exceeds the permit returned by checkSend");
            }
            __privateSet(this, _permit3, __privateGet(this, _permit3) - outgoing.length);
            for (const datagram of outgoing) {
              const destination = datagram.remoteAddress ?? this.remoteAddress;
              if (!destination) {
                throw "invalid-argument";
              }
              const client = clients.get(addressKey(destination));
              if (!client) {
                throw "remote-unreachable";
              }
              client._receive(datagram.data);
            }
            return BigInt(outgoing.length);
          }
          subscribe() {
            return pollableCreate();
          }
          [symbolDispose5]() {
          }
        }
        _permit3 = new WeakMap();
        class UdpSocket4 extends WasiResource {
          constructor(family) {
            super();
            __privateAdd(this, _family);
            __privateAdd(this, _localAddress);
            __privateAdd(this, _remoteAddress);
            __publicField(this, "unicastHopLimit", unsupported);
            __publicField(this, "setUnicastHopLimit", unsupported);
            __publicField(this, "receiveBufferSize", unsupported);
            __publicField(this, "setReceiveBufferSize", unsupported);
            __publicField(this, "sendBufferSize", unsupported);
            __publicField(this, "setSendBufferSize", unsupported);
            __privateSet(this, _family, family);
          }
          startBind(_network, localAddress) {
            __privateSet(this, _localAddress, localAddress);
          }
          finishBind() {
            if (!__privateGet(this, _localAddress)) {
              throw "not-in-progress";
            }
          }
          stream(remoteAddress) {
            if (!__privateGet(this, _localAddress)) {
              throw "invalid-state";
            }
            __privateSet(this, _remoteAddress, remoteAddress);
            const key = addressKey(__privateGet(this, _localAddress));
            let queue = datagrams.get(key);
            if (!queue) {
              queue = [];
              datagrams.set(key, queue);
            }
            return [
              new IncomingDatagramStream3(queue),
              new OutgoingDatagramStream3(remoteAddress)
            ];
          }
          localAddress() {
            if (!__privateGet(this, _localAddress)) {
              throw "invalid-state";
            }
            return __privateGet(this, _localAddress);
          }
          remoteAddress() {
            return __privateGet(this, _remoteAddress);
          }
          addressFamily() {
            return __privateGet(this, _family);
          }
          subscribe() {
            return pollableCreate();
          }
          [symbolDispose5]() {
          }
        }
        _family = new WeakMap();
        _localAddress = new WeakMap();
        _remoteAddress = new WeakMap();
        this.udp = {
          IncomingDatagramStream: IncomingDatagramStream3,
          OutgoingDatagramStream: OutgoingDatagramStream3,
          UdpSocket: UdpSocket4
        };
        this.udpCreateSocket = {
          createUdpSocket: (family) => new UdpSocket4(family)
        };
      }
      createClient(localAddress) {
        const client = new InMemoryUdpClient((bytes, serverAddress) => {
          const key = addressKey(serverAddress);
          const queue = __privateGet(this, _datagrams).get(key);
          const incoming = { data: new Uint8Array(bytes), remoteAddress: localAddress };
          if (queue) {
            queue.push(incoming);
          } else {
            __privateGet(this, _datagrams).set(key, [incoming]);
          }
        });
        __privateGet(this, _clients).set(addressKey(localAddress), client);
        return client;
      }
    };
    _datagrams = new WeakMap();
    _clients = new WeakMap();
  }
});

// node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/sockets.js
var sockets_exports = {};
__export(sockets_exports, {
  InMemoryTcpClient: () => InMemoryTcpClient,
  InMemoryTcpSockets: () => InMemoryTcpSockets,
  InMemoryUdpClient: () => InMemoryUdpClient,
  InMemoryUdpSockets: () => InMemoryUdpSockets,
  instanceNetwork: () => instanceNetwork,
  ipNameLookup: () => ipNameLookup,
  network: () => network,
  tcp: () => tcp,
  tcpCreateSocket: () => tcpCreateSocket,
  udp: () => udp,
  udpCreateSocket: () => udpCreateSocket
});
var unsupported2, Network, defaultNetwork, instanceNetwork, network, ResolveAddressStream, ipNameLookup, TcpSocket, tcpCreateSocket, tcp, IncomingDatagramStream, OutgoingDatagramStream, UdpSocket, udpCreateSocket, udp;
var init_sockets = __esm({
  "node_modules/@bytecodealliance/preview3-shim/node_modules/@bytecodealliance/preview2-shim/dist/browser/sockets.js"() {
    init_network_error_code();
    init_resource();
    init_in_memory_sockets();
    unsupported2 = () => {
      throw "not-supported";
    };
    Network = class extends WasiResource {
    };
    defaultNetwork = new Network();
    instanceNetwork = {
      instanceNetwork: () => defaultNetwork
    };
    network = { Network, networkErrorCode };
    ResolveAddressStream = class extends WasiResource {
      constructor() {
        super(...arguments);
        __publicField(this, "resolveNextAddress", unsupported2);
        __publicField(this, "subscribe", unsupported2);
      }
    };
    ipNameLookup = {
      ResolveAddressStream,
      resolveAddresses: unsupported2
    };
    TcpSocket = class extends WasiResource {
      constructor() {
        super(...arguments);
        __publicField(this, "startBind", unsupported2);
        __publicField(this, "finishBind", unsupported2);
        __publicField(this, "startConnect", unsupported2);
        __publicField(this, "finishConnect", unsupported2);
        __publicField(this, "startListen", unsupported2);
        __publicField(this, "finishListen", unsupported2);
        __publicField(this, "accept", unsupported2);
        __publicField(this, "localAddress", unsupported2);
        __publicField(this, "remoteAddress", unsupported2);
        __publicField(this, "isListening", unsupported2);
        __publicField(this, "addressFamily", unsupported2);
        __publicField(this, "setListenBacklogSize", unsupported2);
        __publicField(this, "keepAliveEnabled", unsupported2);
        __publicField(this, "setKeepAliveEnabled", unsupported2);
        __publicField(this, "keepAliveIdleTime", unsupported2);
        __publicField(this, "setKeepAliveIdleTime", unsupported2);
        __publicField(this, "keepAliveInterval", unsupported2);
        __publicField(this, "setKeepAliveInterval", unsupported2);
        __publicField(this, "keepAliveCount", unsupported2);
        __publicField(this, "setKeepAliveCount", unsupported2);
        __publicField(this, "hopLimit", unsupported2);
        __publicField(this, "setHopLimit", unsupported2);
        __publicField(this, "receiveBufferSize", unsupported2);
        __publicField(this, "setReceiveBufferSize", unsupported2);
        __publicField(this, "sendBufferSize", unsupported2);
        __publicField(this, "setSendBufferSize", unsupported2);
        __publicField(this, "subscribe", unsupported2);
        __publicField(this, "shutdown", unsupported2);
      }
    };
    tcpCreateSocket = {
      createTcpSocket: unsupported2
    };
    tcp = { TcpSocket };
    IncomingDatagramStream = class extends WasiResource {
      constructor() {
        super(...arguments);
        __publicField(this, "receive", unsupported2);
        __publicField(this, "subscribe", unsupported2);
      }
    };
    OutgoingDatagramStream = class extends WasiResource {
      constructor() {
        super(...arguments);
        __publicField(this, "checkSend", unsupported2);
        __publicField(this, "send", unsupported2);
        __publicField(this, "subscribe", unsupported2);
      }
    };
    UdpSocket = class extends WasiResource {
      constructor() {
        super(...arguments);
        __publicField(this, "startBind", unsupported2);
        __publicField(this, "finishBind", unsupported2);
        __publicField(this, "stream", unsupported2);
        __publicField(this, "localAddress", unsupported2);
        __publicField(this, "remoteAddress", unsupported2);
        __publicField(this, "addressFamily", unsupported2);
        __publicField(this, "unicastHopLimit", unsupported2);
        __publicField(this, "setUnicastHopLimit", unsupported2);
        __publicField(this, "receiveBufferSize", unsupported2);
        __publicField(this, "setReceiveBufferSize", unsupported2);
        __publicField(this, "sendBufferSize", unsupported2);
        __publicField(this, "setSendBufferSize", unsupported2);
        __publicField(this, "subscribe", unsupported2);
      }
    };
    udpCreateSocket = {
      createUdpSocket: unsupported2
    };
    udp = {
      IncomingDatagramStream,
      OutgoingDatagramStream,
      UdpSocket
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/sockets/ip-name-lookup.js
async function resolveAddresses(name) {
  try {
    const stream = ipNameLookup.resolveAddresses({}, name);
    const addresses = [];
    while (true) {
      const address = stream.resolveNextAddress();
      if (!address) {
        break;
      }
      addresses.push(address);
    }
    if (addresses.length === 0) {
      throw new NameLookupError({ tag: "name-unresolvable" });
    }
    return addresses;
  } catch (error2) {
    if (error2 instanceof NameLookupError) {
      throw error2;
    }
    const tag = typeof error2 === "string" ? error2 : error2?.tag;
    if (tag === "not-supported") {
      throw new NameLookupError({ tag: "other", val: "not-supported" });
    }
    throw new NameLookupError({ tag: "other", val: String(error2) });
  }
}
var NameLookupError, ip_name_lookup_default;
var init_ip_name_lookup = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/sockets/ip-name-lookup.js"() {
    init_sockets();
    NameLookupError = class extends Error {
      constructor(payload) {
        super(payload.tag);
        __publicField(this, "payload");
        this.payload = payload;
      }
    };
    ip_name_lookup_default = {
      resolveAddresses
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/sockets/types.js
function socketErrorCode(error2) {
  let tag = typeof error2 === "string" ? error2 : error2?.tag;
  if (!tag && error2 instanceof Error) {
    tag = error2.message;
  }
  if (tag === "would-block" || tag === "not-in-progress") {
    return { tag: "invalid-state" };
  }
  if (tag) {
    return { tag };
  }
  return { tag: "other", val: String(error2) };
}
function socketError(error2) {
  throw error2 instanceof SocketError ? error2 : new SocketError(socketErrorCode(error2));
}
function socketCall(operation) {
  try {
    return operation();
  } catch (error2) {
    socketError(error2);
  }
}
function _setTcpProvider(provider) {
  const previous = tcpProvider;
  tcpProvider = provider;
  return previous;
}
function _setUdpProvider(provider) {
  const previous = udpProvider;
  udpProvider = provider;
  return previous;
}
var tcpProvider, udpProvider, SocketError, _socket, _input, _output, _TcpSocket, TcpSocket2, _socket2, _incoming, _outgoing, _UdpSocket, UdpSocket2, types_default4;
var init_types4 = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/sockets/types.js"() {
    init_sockets();
    init_streams();
    tcpProvider = sockets_exports;
    udpProvider = sockets_exports;
    SocketError = class extends Error {
      constructor(payload) {
        super(payload.tag);
        __publicField(this, "payload");
        this.name = "SocketError";
        this.payload = payload;
      }
    };
    _TcpSocket = class _TcpSocket {
      constructor() {
        __privateAdd(this, _socket);
        __privateAdd(this, _input);
        __privateAdd(this, _output);
      }
      static create(addressFamily) {
        try {
          return _TcpSocket._wrap(tcpProvider.tcpCreateSocket.createTcpSocket(addressFamily));
        } catch (error2) {
          socketError(error2);
        }
      }
      static _wrap(socket, input, output) {
        const wrapped = new _TcpSocket();
        __privateSet(wrapped, _socket, socket);
        __privateSet(wrapped, _input, input);
        __privateSet(wrapped, _output, output);
        return wrapped;
      }
      bind(localAddress) {
        try {
          __privateGet(this, _socket).startBind({}, localAddress);
          __privateGet(this, _socket).finishBind();
        } catch (error2) {
          socketError(error2);
        }
      }
      async connect(remoteAddress) {
        try {
          __privateGet(this, _socket).startConnect({}, remoteAddress);
          const connected = __privateGet(this, _socket).finishConnect();
          if (Array.isArray(connected)) {
            [__privateWrapper(this, _input)._, __privateWrapper(this, _output)._] = connected;
          }
        } catch (error2) {
          socketError(error2);
        }
      }
      listen() {
        try {
          __privateGet(this, _socket).startListen();
          __privateGet(this, _socket).finishListen();
        } catch (error2) {
          socketError(error2);
        }
        return new ReadableStream({
          pull: async (controller) => {
            while (true) {
              try {
                const [socket, input, output] = __privateGet(this, _socket).accept();
                controller.enqueue(_TcpSocket._wrap(socket, input, output));
                return;
              } catch (error2) {
                if (error2 === "would-block") {
                  await new Promise((resolve) => setTimeout(resolve, 0));
                  continue;
                }
                controller.error(new SocketError(socketErrorCode(error2)));
                return;
              }
            }
          }
        });
      }
      async send(data) {
        if (!__privateGet(this, _output)) {
          return { tag: "err", val: { tag: "invalid-state" } };
        }
        try {
          await writeToPreview2Output(data, __privateGet(this, _output));
          return { tag: "ok", val: void 0 };
        } catch (error2) {
          return { tag: "err", val: socketErrorCode(error2) };
        }
      }
      receive() {
        if (!__privateGet(this, _input)) {
          const error2 = { tag: "invalid-state" };
          const stream = new ReadableStream({
            start(controller) {
              controller.error(new SocketError(error2));
            }
          });
          return [stream, Promise.resolve({ tag: "err", val: error2 })];
        }
        return readableFromPreview2Input(__privateGet(this, _input), socketErrorCode);
      }
      getLocalAddress() {
        try {
          return __privateGet(this, _socket).localAddress();
        } catch (error2) {
          socketError(error2);
        }
      }
      getRemoteAddress() {
        try {
          return __privateGet(this, _socket).remoteAddress();
        } catch (error2) {
          socketError(error2);
        }
      }
      getIsListening() {
        return socketCall(() => __privateGet(this, _socket).isListening());
      }
      getAddressFamily() {
        return socketCall(() => __privateGet(this, _socket).addressFamily());
      }
      setListenBacklogSize(value) {
        socketCall(() => __privateGet(this, _socket).setListenBacklogSize(value));
      }
      getKeepAliveEnabled() {
        return socketCall(() => __privateGet(this, _socket).keepAliveEnabled());
      }
      setKeepAliveEnabled(value) {
        socketCall(() => __privateGet(this, _socket).setKeepAliveEnabled(value));
      }
      getKeepAliveIdleTime() {
        return socketCall(() => __privateGet(this, _socket).keepAliveIdleTime());
      }
      setKeepAliveIdleTime(value) {
        socketCall(() => __privateGet(this, _socket).setKeepAliveIdleTime(value));
      }
      getKeepAliveInterval() {
        return socketCall(() => __privateGet(this, _socket).keepAliveInterval());
      }
      setKeepAliveInterval(value) {
        socketCall(() => __privateGet(this, _socket).setKeepAliveInterval(value));
      }
      getKeepAliveCount() {
        return socketCall(() => __privateGet(this, _socket).keepAliveCount());
      }
      setKeepAliveCount(value) {
        socketCall(() => __privateGet(this, _socket).setKeepAliveCount(value));
      }
      getHopLimit() {
        return socketCall(() => __privateGet(this, _socket).hopLimit());
      }
      setHopLimit(value) {
        socketCall(() => __privateGet(this, _socket).setHopLimit(value));
      }
      getReceiveBufferSize() {
        return socketCall(() => __privateGet(this, _socket).receiveBufferSize());
      }
      setReceiveBufferSize(value) {
        socketCall(() => __privateGet(this, _socket).setReceiveBufferSize(value));
      }
      getSendBufferSize() {
        return socketCall(() => __privateGet(this, _socket).sendBufferSize());
      }
      setSendBufferSize(value) {
        socketCall(() => __privateGet(this, _socket).setSendBufferSize(value));
      }
    };
    _socket = new WeakMap();
    _input = new WeakMap();
    _output = new WeakMap();
    TcpSocket2 = _TcpSocket;
    _UdpSocket = class _UdpSocket {
      constructor() {
        __privateAdd(this, _socket2);
        __privateAdd(this, _incoming);
        __privateAdd(this, _outgoing);
      }
      static create(addressFamily) {
        try {
          const wrapped = new _UdpSocket();
          __privateSet(wrapped, _socket2, udpProvider.udpCreateSocket.createUdpSocket(addressFamily));
          return wrapped;
        } catch (error2) {
          socketError(error2);
        }
      }
      bind(localAddress) {
        try {
          __privateGet(this, _socket2).startBind({}, localAddress);
          __privateGet(this, _socket2).finishBind();
        } catch (error2) {
          socketError(error2);
        }
      }
      connect(remoteAddress) {
        try {
          [__privateWrapper(this, _incoming)._, __privateWrapper(this, _outgoing)._] = __privateGet(this, _socket2).stream(remoteAddress);
        } catch (error2) {
          socketError(error2);
        }
      }
      disconnect() {
        try {
          [__privateWrapper(this, _incoming)._, __privateWrapper(this, _outgoing)._] = __privateGet(this, _socket2).stream(void 0);
        } catch (error2) {
          socketError(error2);
        }
      }
      async send(data, remoteAddress) {
        try {
          if (!__privateGet(this, _outgoing)) {
            [__privateWrapper(this, _incoming)._, __privateWrapper(this, _outgoing)._] = __privateGet(this, _socket2).stream(remoteAddress);
          }
          __privateGet(this, _outgoing).checkSend();
          __privateGet(this, _outgoing).send([{ data, remoteAddress }]);
        } catch (error2) {
          socketError(error2);
        }
      }
      async receive() {
        if (!__privateGet(this, _incoming)) {
          try {
            [__privateWrapper(this, _incoming)._, __privateWrapper(this, _outgoing)._] = __privateGet(this, _socket2).stream(void 0);
          } catch (error2) {
            socketError(error2);
          }
        }
        while (true) {
          try {
            const [datagram] = __privateGet(this, _incoming).receive(1n);
            if (datagram) {
              return [datagram.data, datagram.remoteAddress];
            }
            await new Promise((resolve) => setTimeout(resolve, 0));
          } catch (error2) {
            socketError(error2);
          }
        }
      }
      getLocalAddress() {
        try {
          return __privateGet(this, _socket2).localAddress();
        } catch (error2) {
          socketError(error2);
        }
      }
      getRemoteAddress() {
        try {
          return __privateGet(this, _socket2).remoteAddress();
        } catch (error2) {
          socketError(error2);
        }
      }
      getAddressFamily() {
        return socketCall(() => __privateGet(this, _socket2).addressFamily());
      }
      getUnicastHopLimit() {
        return socketCall(() => __privateGet(this, _socket2).unicastHopLimit());
      }
      setUnicastHopLimit(value) {
        socketCall(() => __privateGet(this, _socket2).setUnicastHopLimit(value));
      }
      getReceiveBufferSize() {
        return socketCall(() => __privateGet(this, _socket2).receiveBufferSize());
      }
      setReceiveBufferSize(value) {
        socketCall(() => __privateGet(this, _socket2).setReceiveBufferSize(value));
      }
      getSendBufferSize() {
        return socketCall(() => __privateGet(this, _socket2).sendBufferSize());
      }
      setSendBufferSize(value) {
        socketCall(() => __privateGet(this, _socket2).setSendBufferSize(value));
      }
    };
    _socket2 = new WeakMap();
    _incoming = new WeakMap();
    _outgoing = new WeakMap();
    UdpSocket2 = _UdpSocket;
    types_default4 = {
      TcpSocket: TcpSocket2,
      UdpSocket: UdpSocket2
    };
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/sockets.js
var sockets_exports2 = {};
__export(sockets_exports2, {
  InMemoryTcpClient: () => InMemoryTcpClient,
  InMemoryTcpSockets: () => InMemoryTcpSockets,
  InMemoryUdpClient: () => InMemoryUdpClient,
  InMemoryUdpSockets: () => InMemoryUdpSockets,
  _setTcpProvider: () => _setTcpProvider,
  _setUdpProvider: () => _setUdpProvider,
  ipNameLookup: () => ip_name_lookup_default,
  types: () => types_default4
});
var init_sockets2 = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/sockets.js"() {
    init_ip_name_lookup();
    init_types4();
    init_types4();
    init_sockets();
  }
});

// node_modules/@bytecodealliance/preview3-shim/dist/browser/index.js
var init_browser = __esm({
  "node_modules/@bytecodealliance/preview3-shim/dist/browser/index.js"() {
    init_cli2();
    init_clocks2();
    init_filesystem2();
    init_http2();
    init_random3();
    init_sockets2();
  }
});

// ../../jco/packages/preview2-shim/dist/common/resource.js
function ResourceBase2() {
}
var WasiResource2;
var init_resource2 = __esm({
  "../../jco/packages/preview2-shim/dist/common/resource.js"() {
    "use strict";
    ResourceBase2.prototype = null;
    WasiResource2 = Object.setPrototypeOf(ResourceBase2, null);
  }
});

// ../../jco/packages/preview2-shim/dist/browser/common.js
function checkedU642(value, name) {
  if (typeof value !== "bigint" || value < 0n || value > MAX_U642) {
    throw new TypeError(`${name} must be a valid u64`);
  }
  return value;
}
function checkedU64AsNumber2(value, name) {
  checkedU642(value, name);
  if (value > BigInt(Number.MAX_SAFE_INTEGER)) {
    throw new RangeError(`${name} exceeds JavaScript's safe integer range`);
  }
  return Number(value);
}
var MAX_U642;
var init_common2 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/common.js"() {
    "use strict";
    MAX_U642 = (1n << 64n) - 1n;
  }
});

// ../../jco/packages/preview2-shim/dist/browser/io.js
var io_exports = {};
__export(io_exports, {
  error: () => error,
  inputStreamCreate: () => inputStreamCreate2,
  ioErrorCreate: () => ioErrorCreate2,
  outputStreamCreate: () => outputStreamCreate2,
  poll: () => poll,
  pollableCreate: () => pollableCreate2,
  streams: () => streams
});
function closed2() {
  throw { tag: "closed" };
}
function pollList(list) {
  if (list.length === 0) {
    throw new Error("poll list must not be empty");
  }
  if (list.length > 4294967295) {
    throw new Error("poll list length exceeds u32 index range");
  }
  if (readyIndices(list).length > 0) {
    return new Promise((resolve, reject) => setTimeout(() => {
      try {
        resolve(readyIndices(list));
      } catch (error2) {
        reject(error2);
      }
    }, 0));
  }
  const waits = list.map((pollable) => pollable.block());
  for (const wait of waits) {
    wait.catch(() => {
    });
  }
  return Promise.race(waits).then(() => readyIndices(list));
}
function readyIndices(list) {
  const result = [];
  for (let i = 0; i < list.length; i++) {
    try {
      if (list[i].ready()) {
        result.push(i);
      }
    } catch {
    }
  }
  return new Uint32Array(result);
}
function pollOne(poll2) {
  return poll2.block();
}
var id2, symbolDispose6, checkedLength2, IoError2, ioErrorCreate2, _open2, _children3, _InputStream2, InputStream2, inputStreamCreate2, _permit2, _children4, _OutputStream2, OutputStream2, outputStreamCreate2, error, streams, _source2, _invalid2, _disposed2, _wait2, _abortWait2, _disposeCallbacks2, _Pollable_instances2, unusableError_fn2, assertUsable_fn2, _Pollable2, Pollable2, pollableCreate2, poll;
var init_io2 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/io.js"() {
    "use strict";
    init_resource2();
    init_common2();
    id2 = 0;
    symbolDispose6 = Symbol.dispose || /* @__PURE__ */ Symbol.for("dispose");
    checkedLength2 = (len, name = "length") => checkedU64AsNumber2(len, name);
    IoError2 = class extends WasiResource2 {
      constructor(message = "") {
        super();
        __publicField(this, "message");
        this.message = message;
      }
      toDebugString() {
        return this.message;
      }
    };
    ioErrorCreate2 = (message) => new IoError2(message);
    _InputStream2 = class _InputStream2 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __publicField(this, "id");
        __publicField(this, "handler");
        __privateAdd(this, _open2, true);
        __privateAdd(this, _children3, /* @__PURE__ */ new Set());
      }
      static _create(handler2) {
        const stream = new _InputStream2();
        if (!handler2) {
          console.trace("no handler");
        }
        stream.id = ++id2;
        stream.handler = handler2;
        return stream;
      }
      read(len) {
        checkedLength2(len);
        if (!__privateGet(this, _open2)) {
          closed2();
        }
        if (this.handler.read) {
          return this.handler.read.call(this, len);
        }
        return this.handler.blockingRead.call(this, len);
      }
      blockingRead(len) {
        checkedLength2(len);
        if (!__privateGet(this, _open2)) {
          closed2();
        }
        return this.handler.blockingRead.call(this, len);
      }
      skip(len) {
        checkedLength2(len);
        if (!__privateGet(this, _open2)) {
          closed2();
        }
        if (this.handler.skip) {
          return this.handler.skip.call(this, len);
        }
        if (this.handler.read) {
          const bytes = this.handler.read.call(this, len);
          return BigInt(bytes.byteLength);
        }
        return this.blockingSkip.call(this, len);
      }
      blockingSkip(len) {
        checkedLength2(len);
        if (!__privateGet(this, _open2)) {
          closed2();
        }
        if (this.handler.blockingSkip) {
          return this.handler.blockingSkip.call(this, len);
        }
        const bytes = this.handler.blockingRead.call(this, len);
        return BigInt(bytes.byteLength);
      }
      subscribe() {
        if (!__privateGet(this, _open2)) {
          return pollableCreate2();
        }
        const pollable = this.handler.subscribe ? this.handler.subscribe.call(this) : pollableCreate2();
        if (pollable instanceof Pollable2) {
          __privateGet(this, _children3).add(pollable);
          pollable._onDispose(() => __privateGet(this, _children3).delete(pollable));
        }
        return pollable;
      }
      [symbolDispose6]() {
        if (!__privateGet(this, _open2)) {
          return;
        }
        __privateSet(this, _open2, false);
        for (const child2 of __privateGet(this, _children3)) {
          child2._invalidate();
        }
        __privateGet(this, _children3).clear();
        if (this.handler.drop) {
          this.handler.drop.call(this);
        }
      }
    };
    _open2 = new WeakMap();
    _children3 = new WeakMap();
    InputStream2 = _InputStream2;
    inputStreamCreate2 = InputStream2._create;
    delete InputStream2._create;
    _OutputStream2 = class _OutputStream2 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __publicField(this, "id");
        __publicField(this, "open");
        __publicField(this, "handler");
        __privateAdd(this, _permit2, 0n);
        __privateAdd(this, _children4, /* @__PURE__ */ new Set());
      }
      static _create(handler2) {
        const stream = new _OutputStream2();
        if (!handler2) {
          console.trace("no handler");
        }
        stream.id = ++id2;
        stream.open = true;
        stream.handler = handler2;
        return stream;
      }
      checkWrite() {
        if (!this.open) {
          closed2();
        }
        if (this.handler.checkWrite) {
          const permit = this.handler.checkWrite.call(this);
          checkedLength2(permit, "write permit");
          __privateSet(this, _permit2, permit);
          return permit;
        }
        __privateSet(this, _permit2, 1000000n);
        return __privateGet(this, _permit2);
      }
      write(buf) {
        if (!this.open) {
          closed2();
        }
        if (BigInt(buf.byteLength) > __privateGet(this, _permit2)) {
          throw new Error("write exceeds the permit returned by checkWrite");
        }
        __privateSet(this, _permit2, __privateGet(this, _permit2) - BigInt(buf.byteLength));
        this.handler.write.call(this, buf);
      }
      blockingWriteAndFlush(buf) {
        if (!this.open) {
          closed2();
        }
        if (buf.byteLength > 4096) {
          throw new RangeError("blockingWriteAndFlush accepts at most 4096 bytes");
        }
        if (this.handler.blockingWriteAndFlush) {
          return this.handler.blockingWriteAndFlush.call(this, buf);
        }
        this.handler.write.call(this, buf);
        if (this.handler.blockingFlush) {
          this.handler.blockingFlush.call(this);
        } else {
          this.handler.flush?.call(this);
        }
      }
      flush() {
        if (!this.open) {
          closed2();
        }
        __privateSet(this, _permit2, 0n);
        if (this.handler.flush) {
          this.handler.flush.call(this);
        }
      }
      blockingFlush() {
        if (!this.open) {
          closed2();
        }
        if (this.handler.blockingFlush) {
          this.handler.blockingFlush.call(this);
        } else {
          this.handler.flush?.call(this);
        }
      }
      writeZeroes(len) {
        const length = checkedLength2(len);
        if (len > __privateGet(this, _permit2)) {
          throw new Error("write exceeds the permit returned by checkWrite");
        }
        this.write.call(this, new Uint8Array(length));
      }
      blockingWriteZeroesAndFlush(len) {
        const length = checkedLength2(len);
        if (length > 4096) {
          throw new RangeError("blockingWriteZeroesAndFlush accepts at most 4096 bytes");
        }
        this.blockingWriteAndFlush.call(this, new Uint8Array(length));
      }
      splice(src, len) {
        const spliceLen = Math.min(checkedLength2(len), Number(this.checkWrite.call(this)));
        const bytes = src.read(BigInt(spliceLen));
        this.write.call(this, bytes);
        return BigInt(bytes.byteLength);
      }
      blockingSplice(src, len) {
        const spliceLen = Math.min(checkedLength2(len), Number(this.checkWrite.call(this)));
        const bytes = src.blockingRead(BigInt(spliceLen));
        this.write.call(this, bytes);
        return BigInt(bytes.byteLength);
      }
      subscribe() {
        if (!this.open) {
          return pollableCreate2();
        }
        const pollable = this.handler.subscribe ? this.handler.subscribe.call(this) : pollableCreate2();
        if (pollable instanceof Pollable2) {
          __privateGet(this, _children4).add(pollable);
          pollable._onDispose(() => __privateGet(this, _children4).delete(pollable));
        }
        return pollable;
      }
      [symbolDispose6]() {
        if (!this.open) {
          return;
        }
        this.open = false;
        __privateSet(this, _permit2, 0n);
        for (const child2 of __privateGet(this, _children4)) {
          child2._invalidate();
        }
        __privateGet(this, _children4).clear();
        this.handler.drop?.call(this);
      }
    };
    _permit2 = new WeakMap();
    _children4 = new WeakMap();
    OutputStream2 = _OutputStream2;
    outputStreamCreate2 = OutputStream2._create;
    delete OutputStream2._create;
    error = {
      Error: IoError2
    };
    streams = { InputStream: InputStream2, OutputStream: OutputStream2 };
    _Pollable2 = class _Pollable2 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _Pollable_instances2);
        __privateAdd(this, _source2, { ready: () => true, wait: () => Promise.resolve() });
        __privateAdd(this, _invalid2, false);
        __privateAdd(this, _disposed2, false);
        __privateAdd(this, _wait2, null);
        __privateAdd(this, _abortWait2, null);
        __privateAdd(this, _disposeCallbacks2, []);
      }
      static _create(source) {
        const pollable = new _Pollable2();
        if (source instanceof Promise) {
          let ready = false;
          const wait = source.then(() => {
            ready = true;
          }, () => {
            ready = true;
          });
          __privateSet(pollable, _source2, { ready: () => ready, wait: () => wait });
        } else if (source) {
          __privateSet(pollable, _source2, source);
        }
        return pollable;
      }
      ready() {
        __privateMethod(this, _Pollable_instances2, assertUsable_fn2).call(this);
        return __privateGet(this, _source2).ready();
      }
      block() {
        __privateMethod(this, _Pollable_instances2, assertUsable_fn2).call(this);
        if (__privateGet(this, _source2).ready()) {
          return Promise.resolve();
        }
        if (!__privateGet(this, _wait2)) {
          const sourceWait = Promise.resolve(__privateGet(this, _source2).wait());
          __privateSet(this, _wait2, new Promise((resolve, reject) => {
            __privateSet(this, _abortWait2, resolve);
            sourceWait.then(() => resolve(), reject);
          }).finally(() => {
            __privateSet(this, _wait2, null);
            __privateSet(this, _abortWait2, null);
          }));
        }
        return __privateGet(this, _wait2);
      }
      _onDispose(callback) {
        if (__privateGet(this, _disposed2)) {
          callback();
        } else {
          __privateGet(this, _disposeCallbacks2).push(callback);
        }
      }
      _invalidate() {
        var _a2;
        if (__privateGet(this, _invalid2) || __privateGet(this, _disposed2)) {
          return;
        }
        __privateSet(this, _invalid2, true);
        (_a2 = __privateGet(this, _abortWait2)) == null ? void 0 : _a2.call(this);
      }
      [symbolDispose6]() {
        var _a2;
        if (__privateGet(this, _disposed2)) {
          return;
        }
        __privateSet(this, _disposed2, true);
        (_a2 = __privateGet(this, _abortWait2)) == null ? void 0 : _a2.call(this);
        for (const callback of __privateGet(this, _disposeCallbacks2).splice(0)) {
          callback();
        }
      }
    };
    _source2 = new WeakMap();
    _invalid2 = new WeakMap();
    _disposed2 = new WeakMap();
    _wait2 = new WeakMap();
    _abortWait2 = new WeakMap();
    _disposeCallbacks2 = new WeakMap();
    _Pollable_instances2 = new WeakSet();
    unusableError_fn2 = function() {
      if (__privateGet(this, _disposed2)) {
        return new Error("pollable has been disposed");
      }
      if (__privateGet(this, _invalid2)) {
        return new Error("pollable's parent resource has been disposed");
      }
      return null;
    };
    assertUsable_fn2 = function() {
      const error2 = __privateMethod(this, _Pollable_instances2, unusableError_fn2).call(this);
      if (error2) {
        throw error2;
      }
    };
    Pollable2 = _Pollable2;
    pollableCreate2 = Pollable2._create;
    delete Pollable2._create;
    poll = {
      Pollable: Pollable2,
      pollList,
      pollOne,
      // @ts-expect-error Not matching signature from WIT
      poll: pollList
    };
  }
});

// ../../jco/packages/preview2-shim/dist/browser/config.js
function _setCwd3(cwd) {
  _cwd3 = cwd;
}
function _getCwd2() {
  return _cwd3;
}
var _cwd3;
var init_config2 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/config.js"() {
    "use strict";
    _cwd3 = "/";
  }
});

// ../../jco/packages/preview2-shim/dist/browser/environment.js
function _setEnv2(envObj) {
  _env2 = Object.entries(envObj);
}
function _setArgs2(args) {
  _args2 = args;
}
var _env2, _args2, _cwd4, environment2;
var init_environment3 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/environment.js"() {
    "use strict";
    init_config2();
    _env2 = [];
    _args2 = [];
    _cwd4 = "/";
    environment2 = {
      getEnvironment() {
        return _env2;
      },
      getArguments() {
        return _args2;
      },
      initialCwd() {
        return _cwd4;
      }
    };
  }
});

// ../../jco/packages/preview2-shim/dist/browser/cli.js
var cli_exports2 = {};
__export(cli_exports2, {
  ComponentExit: () => ComponentExit2,
  _setArgs: () => _setArgs2,
  _setCwd: () => _setCwd3,
  _setEnv: () => _setEnv2,
  _setStderr: () => _setStderr2,
  _setStdin: () => _setStdin2,
  _setStdout: () => _setStdout2,
  createCli: () => createCli,
  environment: () => environment2,
  exit: () => exit3,
  stderr: () => stderr2,
  stdin: () => stdin2,
  stdout: () => stdout2,
  terminalInput: () => terminalInput,
  terminalOutput: () => terminalOutput,
  terminalStderr: () => terminalStderr2,
  terminalStdin: () => terminalStdin2,
  terminalStdout: () => terminalStdout2
});
function createExit2(onExit) {
  return {
    exit(status) {
      const code2 = status.tag === "err" ? 1 : 0;
      onExit?.(code2);
      throw new ComponentExit2(code2);
    },
    exitWithCode(code2) {
      onExit?.(code2);
      throw new ComponentExit2(code2);
    }
  };
}
function _setStdin2(handler2) {
  stdinStream2.handler = handler2;
}
function _setStderr2(handler2) {
  stderrStream2.handler = handler2;
}
function _setStdout2(handler2) {
  stdoutStream2.handler = handler2;
}
function consoleStream2(writeLine) {
  const decoder2 = new TextDecoder();
  let pending = "";
  const emitCompleteLines = () => {
    const lines = pending.split("\n");
    pending = lines.pop();
    for (const line of lines) {
      writeLine(line.endsWith("\r") ? line.slice(0, -1) : line);
    }
  };
  const flush = () => {
    pending += decoder2.decode();
    if (pending) {
      writeLine(pending);
    }
    pending = "";
  };
  return {
    write(contents) {
      pending += decoder2.decode(contents, { stream: true });
      emitCompleteLines();
    },
    flush,
    blockingFlush() {
      this.flush?.();
    },
    // OutputStream marks itself closed before calling the handler's drop.
    drop: flush
  };
}
function createCli(config = {}) {
  const stdinInstance = inputStreamCreate2(config.stdin ?? {
    blockingRead() {
      throw { tag: "closed" };
    },
    subscribe: () => pollableCreate2()
  });
  const stdoutInstance = outputStreamCreate2(config.stdout ?? consoleStream2((line) => console.log(line)));
  const stderrInstance = outputStreamCreate2(config.stderr ?? consoleStream2((line) => console.error(line)));
  const env = Object.entries(config.environment ?? {});
  const args = [...config.arguments ?? []];
  const cwd = config.initialCwd ?? "/";
  return {
    environment: {
      getEnvironment: () => env.map(([key, value]) => [key, value]),
      getArguments: () => [...args],
      initialCwd: () => cwd
    },
    exit: createExit2(config.onExit),
    stdin: { getStdin: () => stdinInstance },
    stdout: { getStdout: () => stdoutInstance },
    stderr: { getStderr: () => stderrInstance },
    terminalInput,
    terminalOutput,
    terminalStdin: terminalStdin2,
    terminalStdout: terminalStdout2,
    terminalStderr: terminalStderr2
  };
}
var symbolDispose7, ComponentExit2, exit3, stdinStream2, stdoutStream2, stderrStream2, stdin2, stdout2, stderr2, TerminalInput2, TerminalOutput2, terminalInput, terminalOutput, terminalStderr2, terminalStdin2, terminalStdout2;
var init_cli3 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/cli.js"() {
    "use strict";
    init_resource2();
    init_io2();
    init_environment3();
    init_config2();
    symbolDispose7 = Symbol.dispose ?? /* @__PURE__ */ Symbol.for("dispose");
    ComponentExit2 = class extends Error {
      constructor(code2) {
        super(`Component exited ${code2 === 0 ? "successfully" : "with error"}`);
        __publicField(this, "exitError", true);
        __publicField(this, "code");
        this.code = code2;
      }
    };
    exit3 = createExit2();
    stdinStream2 = inputStreamCreate2({
      blockingRead() {
        throw { tag: "closed" };
      },
      subscribe() {
        return pollableCreate2();
      },
      [symbolDispose7]() {
      }
    });
    stdoutStream2 = outputStreamCreate2(consoleStream2((line) => console.log(line)));
    stderrStream2 = outputStreamCreate2(consoleStream2((line) => console.error(line)));
    stdin2 = {
      getStdin() {
        return stdinStream2;
      }
    };
    stdout2 = {
      getStdout() {
        return stdoutStream2;
      }
    };
    stderr2 = {
      getStderr() {
        return stderrStream2;
      }
    };
    TerminalInput2 = class extends WasiResource2 {
    };
    TerminalOutput2 = class extends WasiResource2 {
    };
    terminalInput = {
      TerminalInput: TerminalInput2
    };
    terminalOutput = {
      TerminalOutput: TerminalOutput2
    };
    terminalStderr2 = {
      getTerminalStderr() {
        return void 0;
      }
    };
    terminalStdin2 = {
      getTerminalStdin() {
        return void 0;
      }
    };
    terminalStdout2 = {
      getTerminalStdout() {
        return void 0;
      }
    };
  }
});

// ../../jco/packages/preview2-shim/dist/browser/clocks.js
var clocks_exports2 = {};
__export(clocks_exports2, {
  monotonicClock: () => monotonicClock2,
  wallClock: () => wallClock2
});
function clockInstrRecordNow(mark) {
  const s = globalThis.__clockInstr;
  s.nowCalls++;
  if (clockInstrLastMark !== null) {
    const d = mark >= clockInstrLastMark ? mark - clockInstrLastMark : 0n;
    const dNum = Number(d);
    if (s.deltaCount === 0 || dNum < s.minDeltaNs)
      s.minDeltaNs = dNum;
    if (dNum > s.maxDeltaNs)
      s.maxDeltaNs = dNum;
    s.sumDeltaNs += dNum;
    s.deltaCount++;
  }
  clockInstrLastMark = mark;
  if (s.nowCalls % CLOCK_INSTR_FLUSH_EVERY === 0) {
    console.error(`[clock-instr] now()=${s.nowCalls} subscribe=${s.subscribeCalls} window(deltaNs: min=${s.minDeltaNs} avg=${Math.round(s.sumDeltaNs / s.deltaCount)} max=${s.maxDeltaNs} n=${s.deltaCount})`);
  }
}
function clockInstrRecordSubscribe() {
  globalThis.__clockInstr.subscribeCalls++;
}
function timeout2(durationNs) {
  let remainingMs = Number((durationNs + 999999n) / 1000000n);
  return new Promise((resolve) => {
    const next = () => {
      if (remainingMs <= 0) {
        resolve();
        return;
      }
      const delay = Math.min(remainingMs, MAX_TIMEOUT_MS2);
      remainingMs -= delay;
      setTimeout(next, delay);
    };
    next();
  });
}
var MAX_TIMEOUT_MS2, CLOCK_INSTR_FLUSH_EVERY, clockInstrLastMark, monotonicClock2, wallClock2;
var init_clocks3 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/clocks.js"() {
    "use strict";
    init_common2();
    init_io2();
    MAX_TIMEOUT_MS2 = 2147483647;
    CLOCK_INSTR_FLUSH_EVERY = 2e3;
    globalThis.__clockInstr = {
      nowCalls: 0,
      subscribeCalls: 0,
      minDeltaNs: 0,
      maxDeltaNs: 0,
      sumDeltaNs: 0,
      deltaCount: 0
    };
    clockInstrLastMark = null;
    monotonicClock2 = {
      resolution() {
        return BigInt(1e6);
      },
      now() {
        const mark = BigInt(Math.floor(performance.now() * 1e6));
        clockInstrRecordNow(mark);
        return mark;
      },
      subscribeInstant(instant) {
        clockInstrRecordSubscribe();
        instant = checkedU642(instant, "instant");
        const now3 = monotonicClock2.now();
        if (instant <= now3) {
          return pollableCreate2();
        }
        return monotonicClock2.subscribeDuration(instant - now3);
      },
      subscribeDuration(duration) {
        clockInstrRecordSubscribe();
        duration = checkedU642(duration, "duration");
        if (duration === 0n) {
          return pollableCreate2();
        }
        return pollableCreate2(timeout2(duration));
      }
    };
    wallClock2 = {
      now() {
        let now3 = Date.now();
        const seconds = BigInt(Math.floor(now3 / 1e3));
        const nanoseconds = now3 % 1e3 * 1e6;
        return { seconds, nanoseconds };
      },
      resolution() {
        return { seconds: 0n, nanoseconds: 1e6 };
      }
    };
  }
});

// ../../jco/packages/preview2-shim/dist/browser/in-memory-filesystem.js
function coerceToSafeIntegerNumber2(obj) {
  let n;
  if (typeof obj === "number") {
    n = obj;
  } else if (typeof obj == "bigint") {
    n = Number(obj);
  } else {
    throw new TypeError(`unexpected non-numeric type: ${obj}`);
  }
  if (n > Number.MAX_SAFE_INTEGER) {
    throw new TypeError(`excessively large number: ${n}`);
  }
  return n;
}
function resolveEntry2(root, path, followFinal, allowMissingFinal = false) {
  const directories = [root];
  const pending = path.split("/").reverse();
  let followed = 0;
  while (pending.length) {
    const parent = directories[directories.length - 1];
    if (!parent.dir) {
      throw "not-directory";
    }
    const name = pending.pop();
    if (name === "" || name === ".") {
      continue;
    }
    if (name === "..") {
      if (directories.length === 1) {
        throw "not-permitted";
      }
      directories.pop();
      continue;
    }
    const entry2 = parent.dir[name];
    const isFinal = pending.length === 0;
    if (!entry2) {
      if (isFinal && allowMissingFinal) {
        return { entry: void 0, parent, name };
      }
      throw "no-entry";
    }
    if (entry2.symlink !== void 0 && (!isFinal || followFinal)) {
      if (++followed > MAX_SYMLINK_DEPTH2) {
        throw "loop";
      }
      if (entry2.symlink.startsWith("/")) {
        throw "not-permitted";
      }
      for (const segment of entry2.symlink.split("/").reverse()) {
        pending.push(segment);
      }
      continue;
    }
    if (isFinal) {
      return { entry: entry2, parent, name };
    }
    directories.push(entry2);
  }
  const entry = directories[directories.length - 1];
  return { entry, parent: entry, name: "" };
}
function lookupPath2(root, path) {
  if (path === "." && rootEntries2.has(root)) {
    return _getCwd2();
  }
  return path;
}
function getChildEntry2(parentEntry, subpath, followFinal) {
  return resolveEntry2(parentEntry, lookupPath2(parentEntry, subpath), !!followFinal).entry;
}
function getParentEntry2(root, path) {
  const segments = path.split("/").filter((segment) => segment !== "" && segment !== ".");
  const name = segments.pop();
  if (!name || name === "..") {
    throw "invalid";
  }
  const parent = resolveEntry2(root, segments.join("/"), true).entry;
  if (!parent.dir) {
    throw "not-directory";
  }
  return [parent, name];
}
function getSource2(fileEntry) {
  if (typeof fileEntry.source === "string") {
    fileEntry.source = new TextEncoder().encode(fileEntry.source);
  }
  return fileEntry.source;
}
function describeEntry2(entry) {
  if (entry.symlink !== void 0) {
    return {
      type: "symbolic-link",
      size: BigInt(new TextEncoder().encode(entry.symlink).byteLength)
    };
  }
  if (entry.dir) {
    return { type: "directory", size: 0n };
  }
  return { type: "regular-file", size: BigInt(getSource2(entry).byteLength) };
}
function containsEntry2(root, target) {
  if (root === target) {
    return true;
  }
  return root.dir ? Object.values(root.dir).some((entry) => containsEntry2(entry, target)) : false;
}
function metadata2(entry) {
  let value = entryMetadata2.get(entry);
  if (!value) {
    value = { id: ++nextEntryId2, version: 0n, linkCount: 1n };
    entryMetadata2.set(entry, value);
  }
  return value;
}
function lockState2(entry) {
  let state = fileLocks2.get(entry);
  if (!state) {
    state = { exclusiveHolder: null, sharedHolders: /* @__PURE__ */ new Set() };
    fileLocks2.set(entry, state);
  }
  return state;
}
function _onTouch2(listener) {
  touchListeners2.add(listener);
  return () => touchListeners2.delete(listener);
}
function touch2(entry) {
  metadata2(entry).version++;
  for (const listener of touchListeners2) {
    listener(entry);
  }
}
function getFileWriteBuffer2(entry, source, requiredLength) {
  let buffer = fileWriteBuffers2.get(entry);
  if (!buffer || buffer.buffer !== source.buffer || buffer.byteOffset !== source.byteOffset) {
    buffer = source;
  }
  if (requiredLength <= buffer.byteLength) {
    return buffer;
  }
  const newBuffer = new Uint8Array(Math.max(requiredLength, source.byteLength * 2));
  newBuffer.set(source);
  fileWriteBuffers2.set(entry, newBuffer);
  return newBuffer;
}
function unwrapDescriptor2(descriptor) {
  let current = descriptor;
  for (; ; ) {
    const inner = current[UNWRAP_DESCRIPTOR2];
    if (!inner || inner === current) {
      return current;
    }
    current = inner;
  }
}
var rootEntries2, timeZero2, MAX_SYMLINK_DEPTH2, fileWriteBuffers2, nextEntryId2, entryMetadata2, fileLocks2, touchListeners2, DirectoryEntryStream3, descriptorEntryStreamCreate2, _stream3, _entry2, _flags2, _advice2, _Descriptor4, Descriptor4, descriptorGetEntry2, descriptorCreate3, UNWRAP_DESCRIPTOR2, InMemoryFilesystemAdapter2;
var init_in_memory_filesystem2 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/in-memory-filesystem.js"() {
    "use strict";
    init_resource2();
    init_config2();
    init_io2();
    rootEntries2 = /* @__PURE__ */ new WeakSet();
    timeZero2 = {
      seconds: 0n,
      nanoseconds: 0
    };
    MAX_SYMLINK_DEPTH2 = 40;
    fileWriteBuffers2 = /* @__PURE__ */ new WeakMap();
    nextEntryId2 = 0n;
    entryMetadata2 = /* @__PURE__ */ new WeakMap();
    fileLocks2 = /* @__PURE__ */ new WeakMap();
    touchListeners2 = /* @__PURE__ */ new Set();
    DirectoryEntryStream3 = class _DirectoryEntryStream3 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __publicField(this, "idx", 0);
        __publicField(this, "entries", []);
      }
      static _create(entries) {
        const stream = new _DirectoryEntryStream3();
        stream.entries = entries;
        return stream;
      }
      readDirectoryEntry() {
        if (this.idx === this.entries.length) {
          return void 0;
        }
        const [name, entry] = this.entries[this.idx];
        this.idx += 1;
        return {
          name,
          type: describeEntry2(entry).type
        };
      }
    };
    descriptorEntryStreamCreate2 = DirectoryEntryStream3._create;
    delete DirectoryEntryStream3._create;
    _Descriptor4 = class _Descriptor4 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _stream3);
        __privateAdd(this, _entry2);
        __privateAdd(this, _flags2, {
          read: true,
          write: true,
          mutateDirectory: true
        });
        __privateAdd(this, _advice2, "normal");
      }
      _getEntry(descriptor) {
        return __privateGet(descriptor, _entry2);
      }
      static _create(entry, isStream) {
        const descriptor = new _Descriptor4();
        if (isStream) {
          __privateSet(descriptor, _stream3, entry);
        } else {
          __privateSet(descriptor, _entry2, entry);
        }
        return descriptor;
      }
      readViaStream(_offset) {
        const source = getSource2(__privateGet(this, _entry2));
        let offset = Number(_offset);
        return inputStreamCreate2({
          blockingRead(len) {
            if (offset === source.byteLength) {
              throw { tag: "closed" };
            }
            const bytes = source.slice(offset, offset + Number(len));
            offset += bytes.byteLength;
            return bytes;
          }
        });
      }
      writeViaStream(_offset) {
        const entry = __privateGet(this, _entry2);
        let offset = coerceToSafeIntegerNumber2(_offset);
        return outputStreamCreate2({
          write(buf) {
            if (buf.byteLength === 0) {
              return;
            }
            const source = getSource2(entry);
            const end = offset + buf.byteLength;
            if (!Number.isSafeInteger(end)) {
              throw new TypeError(`excessively large number: ${end}`);
            }
            const buffer = getFileWriteBuffer2(entry, source, end);
            if (offset > source.byteLength) {
              buffer.fill(0, source.byteLength, offset);
            }
            buffer.set(buf, offset);
            entry.source = buffer.subarray(0, Math.max(source.byteLength, end));
            offset = end;
            touch2(entry);
          }
        });
      }
      appendViaStream() {
        return this.writeViaStream(this.stat().size);
      }
      advise(_offset, _length, advice) {
        if (this.getType() === "directory") {
          throw "bad-descriptor";
        }
        __privateSet(this, _advice2, advice);
      }
      syncData() {
      }
      getFlags() {
        return { ...__privateGet(this, _flags2) };
      }
      getType() {
        if (__privateGet(this, _stream3)) {
          return "fifo";
        }
        if (__privateGet(this, _entry2).symlink !== void 0) {
          return "symbolic-link";
        }
        if (__privateGet(this, _entry2).dir) {
          return "directory";
        }
        if (__privateGet(this, _entry2).source) {
          return "regular-file";
        }
        return "unknown";
      }
      setSize(size) {
        if (this.getType() === "directory") {
          throw "is-directory";
        }
        const length = coerceToSafeIntegerNumber2(size);
        const source = getSource2(__privateGet(this, _entry2));
        const resized = new Uint8Array(length);
        resized.set(source.subarray(0, length));
        __privateGet(this, _entry2).source = resized;
        touch2(__privateGet(this, _entry2));
      }
      setTimes(dataAccessTimestamp, dataModificationTimestamp) {
        if (dataAccessTimestamp?.tag !== "no-change" || dataModificationTimestamp?.tag !== "no-change") {
          touch2(__privateGet(this, _entry2));
        }
      }
      read(length, offset) {
        const source = getSource2(__privateGet(this, _entry2));
        const off = coerceToSafeIntegerNumber2(offset);
        const len = coerceToSafeIntegerNumber2(length);
        const result = [
          source.slice(off, off + len),
          off + len >= source.byteLength
        ];
        return result;
      }
      write(buffer, offset) {
        if (this.getType() === "directory") {
          throw "is-directory";
        }
        const off = coerceToSafeIntegerNumber2(offset);
        const source = getSource2(__privateGet(this, _entry2));
        const end = off + buffer.byteLength;
        if (!Number.isSafeInteger(end)) {
          throw "file-too-large";
        }
        const target = new Uint8Array(Math.max(source.byteLength, end));
        target.set(source);
        target.set(buffer, off);
        __privateGet(this, _entry2).source = target;
        touch2(__privateGet(this, _entry2));
        return BigInt(buffer.byteLength);
      }
      readDirectory() {
        if (!__privateGet(this, _entry2)?.dir) {
          throw "bad-descriptor";
        }
        return descriptorEntryStreamCreate2(Object.entries(__privateGet(this, _entry2).dir).sort(([a], [b]) => a > b ? 1 : -1));
      }
      sync() {
      }
      createDirectoryAt(path) {
        try {
          getChildEntry2(__privateGet(this, _entry2), path, false);
          throw "exist";
        } catch (error2) {
          if (error2 !== "no-entry") {
            throw error2;
          }
        }
        const [parent, name] = getParentEntry2(__privateGet(this, _entry2), path);
        parent.dir[name] = { dir: {} };
        touch2(parent);
      }
      stat() {
        const { type, size } = describeEntry2(__privateGet(this, _entry2));
        return {
          type,
          linkCount: metadata2(__privateGet(this, _entry2)).linkCount,
          size,
          dataAccessTimestamp: timeZero2,
          dataModificationTimestamp: timeZero2,
          statusChangeTimestamp: timeZero2
        };
      }
      statAt(pathFlags, path) {
        const entry = getChildEntry2(__privateGet(this, _entry2), path, pathFlags.symlinkFollow);
        const { type, size } = describeEntry2(entry);
        return {
          type,
          linkCount: metadata2(entry).linkCount,
          size,
          dataAccessTimestamp: timeZero2,
          dataModificationTimestamp: timeZero2,
          statusChangeTimestamp: timeZero2
        };
      }
      setTimesAt(pathFlags, path, _atime, mtime) {
        const entry = getChildEntry2(__privateGet(this, _entry2), path, pathFlags.symlinkFollow);
        if (mtime?.tag !== "no-change") {
          fileWriteBuffers2.delete(entry);
          touch2(entry);
        }
      }
      linkAt(oldPathFlags, oldPath, newDescriptor, newPath) {
        const entry = getChildEntry2(__privateGet(this, _entry2), oldPath, oldPathFlags.symlinkFollow);
        if (entry.dir) {
          throw "not-permitted";
        }
        const [newParent, newName] = getParentEntry2(descriptorGetEntry2(unwrapDescriptor2(newDescriptor)), newPath);
        if (newParent.dir[newName]) {
          throw "exist";
        }
        newParent.dir[newName] = entry;
        metadata2(entry).linkCount++;
        touch2(newParent);
      }
      openAt(pathFlags, path, openFlags, _flags4) {
        const exclusiveCreate = !!(openFlags.create && openFlags.exclusive);
        const resolved = resolveEntry2(__privateGet(this, _entry2), lookupPath2(__privateGet(this, _entry2), path), !!pathFlags.symlinkFollow && !exclusiveCreate, !!openFlags.create);
        let childEntry = resolved.entry;
        if (childEntry && exclusiveCreate) {
          throw "exist";
        }
        if (!childEntry) {
          const { parent, name } = resolved;
          childEntry = parent.dir[name] = openFlags.directory ? { dir: {} } : { source: new Uint8Array() };
          touch2(parent);
        }
        if (childEntry.symlink !== void 0) {
          throw "loop";
        }
        if (openFlags.directory && !childEntry.dir) {
          throw "not-directory";
        }
        if (openFlags.truncate) {
          if (childEntry.dir) {
            throw "is-directory";
          }
          childEntry.source = new Uint8Array();
          touch2(childEntry);
        }
        return descriptorCreate3(childEntry);
      }
      readlinkAt(path) {
        const entry = getChildEntry2(__privateGet(this, _entry2), path, false);
        if (entry.symlink === void 0) {
          throw "invalid";
        }
        if (entry.symlink.startsWith("/")) {
          throw "not-permitted";
        }
        return entry.symlink;
      }
      removeDirectoryAt(path) {
        const [parent, name] = getParentEntry2(__privateGet(this, _entry2), path);
        const entry = parent.dir?.[name];
        if (!entry) {
          throw "no-entry";
        }
        if (!entry.dir) {
          throw "not-directory";
        }
        if (Object.keys(entry.dir).length) {
          throw "not-empty";
        }
        delete parent.dir[name];
        metadata2(entry).linkCount--;
        touch2(parent);
      }
      renameAt(oldPath, newDescriptor, newPath) {
        const [oldParent, oldName] = getParentEntry2(__privateGet(this, _entry2), oldPath);
        const entry = oldParent.dir?.[oldName];
        if (!entry) {
          throw "no-entry";
        }
        const [newParent, newName] = getParentEntry2(descriptorGetEntry2(unwrapDescriptor2(newDescriptor)), newPath);
        const replaced = newParent.dir[newName];
        if (oldParent === newParent && oldName === newName || replaced === entry) {
          return;
        }
        if (entry.dir && containsEntry2(entry, newParent)) {
          throw "invalid";
        }
        if (replaced) {
          if (entry.dir && !replaced.dir) {
            throw "not-directory";
          }
          if (!entry.dir && replaced.dir) {
            throw "is-directory";
          }
          if (replaced.dir && Object.keys(replaced.dir).length > 0) {
            throw "not-empty";
          }
          metadata2(replaced).linkCount--;
        }
        newParent.dir[newName] = entry;
        delete oldParent.dir[oldName];
        touch2(oldParent);
        if (newParent !== oldParent) {
          touch2(newParent);
        }
      }
      symlinkAt(oldPath, newPath) {
        if (oldPath.startsWith("/")) {
          throw "not-permitted";
        }
        const [parent, name] = getParentEntry2(__privateGet(this, _entry2), newPath);
        if (parent.dir[name]) {
          throw "exist";
        }
        parent.dir[name] = { symlink: oldPath };
        touch2(parent);
      }
      unlinkFileAt(path) {
        const [parent, name] = getParentEntry2(__privateGet(this, _entry2), path);
        const entry = parent.dir?.[name];
        if (!entry) {
          throw "no-entry";
        }
        if (entry.dir) {
          throw "is-directory";
        }
        delete parent.dir[name];
        metadata2(entry).linkCount--;
        touch2(parent);
      }
      isSameObject(other) {
        return descriptorGetEntry2(unwrapDescriptor2(other)) === __privateGet(this, _entry2);
      }
      metadataHash() {
        const value = metadata2(__privateGet(this, _entry2));
        return { upper: value.id, lower: value.version };
      }
      metadataHashAt(pathFlags, path) {
        const value = metadata2(getChildEntry2(__privateGet(this, _entry2), path, pathFlags.symlinkFollow));
        return { upper: value.id, lower: value.version };
      }
      /**
       * Default advisory-locking implementation: a same-process reader/writer lock
       * keyed on the underlying entry. There's no real contention to wait out in a
       * single-threaded environment, so `lockShared`/`lockExclusive` don't block -
       * they throw `would-block` immediately when the lock isn't free, same as the
       * `tryLock*` variants report `false`.
       */
      tryLockShared() {
        const state = lockState2(__privateGet(this, _entry2));
        if (state.exclusiveHolder && state.exclusiveHolder !== this) {
          return false;
        }
        state.sharedHolders.add(this);
        return true;
      }
      tryLockExclusive() {
        const state = lockState2(__privateGet(this, _entry2));
        if (state.exclusiveHolder && state.exclusiveHolder !== this) {
          return false;
        }
        const otherReaders = state.sharedHolders.size - (state.sharedHolders.has(this) ? 1 : 0);
        if (otherReaders > 0) {
          return false;
        }
        state.sharedHolders.delete(this);
        state.exclusiveHolder = this;
        return true;
      }
      lockShared() {
        if (!this.tryLockShared()) {
          throw "would-block";
        }
      }
      lockExclusive() {
        if (!this.tryLockExclusive()) {
          throw "would-block";
        }
      }
      unlock() {
        const state = fileLocks2.get(__privateGet(this, _entry2));
        if (!state) {
          return;
        }
        state.sharedHolders.delete(this);
        if (state.exclusiveHolder === this) {
          state.exclusiveHolder = null;
        }
      }
    };
    _stream3 = new WeakMap();
    _entry2 = new WeakMap();
    _flags2 = new WeakMap();
    _advice2 = new WeakMap();
    Descriptor4 = _Descriptor4;
    descriptorGetEntry2 = Descriptor4.prototype._getEntry;
    delete Descriptor4.prototype._getEntry;
    descriptorCreate3 = Descriptor4._create;
    delete Descriptor4._create;
    UNWRAP_DESCRIPTOR2 = /* @__PURE__ */ Symbol("browserFilesystemDescriptor.unwrap");
    InMemoryFilesystemAdapter2 = class {
      getRoot(capability) {
        if (!capability.dir) {
          throw new TypeError("an in-memory preopen root must be a directory");
        }
        rootEntries2.add(capability);
        return descriptorCreate3(capability);
      }
    };
  }
});

// ../../jco/packages/preview2-shim/dist/browser/opfs-filesystem.js
async function readSymlinksFile2(handle2) {
  try {
    const fileHandle = await handle2.getFileHandle(SYMLINKS_FILE2);
    const file = await fileHandle.getFile();
    return JSON.parse(await file.text());
  } catch {
    return {};
  }
}
async function writeSymlinksFile2(handle2, symlinks) {
  if (Object.keys(symlinks).length === 0) {
    try {
      await handle2.removeEntry(SYMLINKS_FILE2);
    } catch {
    }
    return;
  }
  const fileHandle = await handle2.getFileHandle(SYMLINKS_FILE2, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(JSON.stringify(symlinks));
  await writable.close();
}
function collectSymlinks2(dir, prefix, out) {
  for (const [name, entry] of Object.entries(dir)) {
    const path = prefix ? `${prefix}/${name}` : name;
    if (entry.symlink !== void 0) {
      out[path] = entry.symlink;
    } else if (entry.dir) {
      collectSymlinks2(entry.dir, path, out);
    }
  }
}
function injectSymlinks2(root, symlinks) {
  for (const [path, target] of Object.entries(symlinks)) {
    const parts = path.split("/").filter(Boolean);
    const name = parts.pop();
    if (!name) {
      continue;
    }
    let dir = root;
    for (const part of parts) {
      dir = dir[part]?.dir;
      if (!dir) {
        break;
      }
    }
    if (dir && !(name in dir)) {
      dir[name] = { symlink: target };
    }
  }
}
async function readEntries2(handle2) {
  const dir = {};
  for await (const [name, child2] of handle2.entries()) {
    if (name === SYMLINKS_FILE2) {
      continue;
    }
    if (child2.kind === "directory") {
      dir[name] = { dir: await readEntries2(child2) };
    } else {
      const file = await child2.getFile();
      dir[name] = { source: new Uint8Array(await file.arrayBuffer()) };
    }
  }
  return dir;
}
async function writeEntries2(handle2, dir) {
  const seen = new Set(Object.keys(dir));
  seen.add(SYMLINKS_FILE2);
  for await (const [name] of handle2.entries()) {
    if (!seen.has(name)) {
      await handle2.removeEntry(name, { recursive: true });
    }
  }
  for (const [name, entry] of Object.entries(dir)) {
    if (entry.symlink !== void 0) {
      continue;
    }
    if (entry.dir) {
      await writeEntries2(await handle2.getDirectoryHandle(name, { create: true }), entry.dir);
      continue;
    }
    const fileHandle = await handle2.getFileHandle(name, { create: true });
    const writable = await fileHandle.createWritable();
    const source = entry.source ?? new Uint8Array();
    const bytes = typeof source === "string" ? new TextEncoder().encode(source) : source;
    await writable.write(bytes.slice());
    await writable.close();
  }
}
async function loadOpfsCapability2(handle2) {
  const dir = await readEntries2(handle2);
  injectSymlinks2(dir, await readSymlinksFile2(handle2));
  return { handle: handle2, data: { dir } };
}
function lockModeOf2(prop) {
  return prop.endsWith("Exclusive") ? "exclusive" : "shared";
}
function joinLockPath2(base, segment) {
  let path = base;
  for (const part of segment.split("/")) {
    if (part === "" || part === ".") {
      continue;
    }
    if (part === "..") {
      path = path.slice(0, path.lastIndexOf("/"));
      continue;
    }
    path = path ? `${path}/${part}` : part;
  }
  return path;
}
function withCrossTabLocking2(descriptor, lockName, lockManager) {
  let release = null;
  function requestCrossTabLock(mode) {
    if (!lockManager) {
      return;
    }
    lockManager.request(lockName, { mode }, () => new Promise((resolve) => release = resolve)).catch(() => {
    });
  }
  function releaseCrossTabLock() {
    release?.();
    release = null;
  }
  return new Proxy(descriptor, {
    get(target, prop, receiver) {
      if (prop === UNWRAP_DESCRIPTOR2) {
        return target;
      }
      const value = Reflect.get(target, prop, receiver);
      if (prop === "openAt") {
        return (...args) => {
          const child2 = Reflect.apply(value, target, args);
          return withCrossTabLocking2(child2, joinLockPath2(lockName, args[1]), lockManager);
        };
      }
      if (typeof prop === "string" && LOCK_METHODS2.has(prop) && typeof value === "function") {
        return (...args) => {
          const result = Reflect.apply(value, target, args);
          if (prop === "unlock") {
            releaseCrossTabLock();
          } else if (prop.startsWith("tryLock")) {
            if (result) {
              requestCrossTabLock(lockModeOf2(prop));
            }
          } else {
            requestCrossTabLock(lockModeOf2(prop));
          }
          return result;
        };
      }
      return typeof value === "function" ? value.bind(target) : value;
    }
  });
}
var SYMLINKS_FILE2, LOCK_METHODS2, _inMemory2, _roots2, _lockManager2, _flushScheduled2, _flushPromise2, _disposal2, _unsubscribeTouch2, _OpfsFilesystemAdapter_instances2, scheduleFlush_fn2, OpfsFilesystemAdapter2;
var init_opfs_filesystem2 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/opfs-filesystem.js"() {
    "use strict";
    init_in_memory_filesystem2();
    SYMLINKS_FILE2 = ".__wasi_symlinks__.json";
    LOCK_METHODS2 = /* @__PURE__ */ new Set([
      "lockShared",
      "lockExclusive",
      "tryLockShared",
      "tryLockExclusive",
      "unlock"
    ]);
    OpfsFilesystemAdapter2 = class {
      constructor(options = {}) {
        __privateAdd(this, _OpfsFilesystemAdapter_instances2);
        __privateAdd(this, _inMemory2, new InMemoryFilesystemAdapter2());
        __privateAdd(this, _roots2, []);
        __privateAdd(this, _lockManager2);
        __privateAdd(this, _flushScheduled2, false);
        __privateAdd(this, _flushPromise2, Promise.resolve());
        __privateAdd(this, _disposal2);
        __privateAdd(this, _unsubscribeTouch2);
        __privateSet(this, _lockManager2, options.lockManager);
        __privateSet(this, _unsubscribeTouch2, _onTouch2(() => __privateMethod(this, _OpfsFilesystemAdapter_instances2, scheduleFlush_fn2).call(this)));
      }
      getRoot(capability) {
        __privateGet(this, _roots2).push(capability);
        const descriptor = __privateGet(this, _inMemory2).getRoot(capability.data);
        return __privateGet(this, _lockManager2) ? withCrossTabLocking2(descriptor, capability.handle.name, __privateGet(this, _lockManager2)) : descriptor;
      }
      /** Persist every loaded root, waiting for earlier automatic and explicit writes to close. */
      flush() {
        __privateSet(this, _flushScheduled2, false);
        const flushed = __privateGet(this, _flushPromise2).catch(() => {
        }).then(async () => {
          await Promise.all(__privateGet(this, _roots2).map(async (root) => {
            const dir = root.data.dir ?? {};
            await writeEntries2(root.handle, dir);
            const symlinks = {};
            collectSymlinks2(dir, "", symlinks);
            await writeSymlinksFile2(root.handle, symlinks);
          }));
        });
        __privateSet(this, _flushPromise2, flushed);
        return flushed;
      }
      /** Stop automatic persistence and wait for the final flush before releasing the backing store. */
      dispose() {
        if (!__privateGet(this, _disposal2)) {
          __privateGet(this, _unsubscribeTouch2).call(this);
          __privateSet(this, _disposal2, this.flush());
        }
        return __privateGet(this, _disposal2);
      }
    };
    _inMemory2 = new WeakMap();
    _roots2 = new WeakMap();
    _lockManager2 = new WeakMap();
    _flushScheduled2 = new WeakMap();
    _flushPromise2 = new WeakMap();
    _disposal2 = new WeakMap();
    _unsubscribeTouch2 = new WeakMap();
    _OpfsFilesystemAdapter_instances2 = new WeakSet();
    scheduleFlush_fn2 = function() {
      if (__privateGet(this, _flushScheduled2)) {
        return;
      }
      __privateSet(this, _flushScheduled2, true);
      queueMicrotask(() => {
        if (!__privateGet(this, _flushScheduled2)) {
          return;
        }
        __privateSet(this, _flushScheduled2, false);
        void this.flush();
      });
    };
  }
});

// ../../jco/packages/preview2-shim/dist/browser/filesystem.js
var filesystem_exports2 = {};
__export(filesystem_exports2, {
  InMemoryFilesystemAdapter: () => InMemoryFilesystemAdapter2,
  OpfsFilesystemAdapter: () => OpfsFilesystemAdapter2,
  _addPreopen: () => _addPreopen2,
  _addPreopenWithAdapter: () => _addPreopenWithAdapter2,
  _clearPreopens: () => _clearPreopens2,
  _createPreopenDescriptor: () => _createPreopenDescriptor,
  _getFileData: () => _getFileData2,
  _getPreopens: () => _getPreopens3,
  _setCwd: () => _setCwd3,
  _setFileData: () => _setFileData2,
  _setPreopens: () => _setPreopens2,
  createFilesystem: () => createFilesystem3,
  loadOpfsCapability: () => loadOpfsCapability2,
  preopens: () => preopens2,
  types: () => types3
});
function createFilesystem3({ adapter, preopens: configuredPreopens }) {
  const entries = Object.entries(configuredPreopens).map(([guestPath, capability]) => [descriptorCreate4(adapter.getRoot(capability)), guestPath]);
  let disposed = false;
  let disposal;
  return {
    types: types3,
    preopens: {
      getDirectories() {
        if (disposed) {
          throw new Error("filesystem adapter has been disposed");
        }
        return [...entries];
      }
    },
    dispose() {
      if (disposed) {
        return disposal;
      }
      disposed = true;
      disposal = adapter.dispose?.();
      return disposal;
    }
  };
}
function _setFileData2(fileData) {
  _fileData2 = fileData;
  if (_rootPreopen2) {
    _rootPreopen2[0] = descriptorCreate4(defaultAdapter2.getRoot(fileData));
  } else {
    _setPreopens2({ "/": fileData });
  }
  const cwd = environment2.initialCwd();
  _setCwd3(cwd || "/");
}
function _getFileData2() {
  return JSON.stringify(_fileData2);
}
function _setPreopens2(preopensConfig) {
  _preopens2 = [];
  _rootPreopen2 = null;
  for (const [virtualPath, fileData] of Object.entries(preopensConfig)) {
    _addPreopen2(virtualPath, fileData);
  }
}
function _addPreopen2(virtualPath, fileData) {
  const descriptor = descriptorCreate4(defaultAdapter2.getRoot(fileData));
  const entry = [descriptor, virtualPath];
  _preopens2.push(entry);
  if (virtualPath === "/") {
    _rootPreopen2 = entry;
  }
}
function _addPreopenWithAdapter2(virtualPath, adapter, capability) {
  const descriptor = descriptorCreate4(adapter.getRoot(capability));
  const entry = [descriptor, virtualPath];
  _preopens2.push(entry);
  if (virtualPath === "/") {
    _rootPreopen2 = entry;
  }
}
function _clearPreopens2() {
  _preopens2 = [];
  _rootPreopen2 = null;
}
function _getPreopens3() {
  return [..._preopens2];
}
function _createPreopenDescriptor(hostPreopen) {
  throw new TypeError(`browser preopen ${JSON.stringify(hostPreopen)} is a host path; configure browser file data or an adapter instead`);
}
function convertFsError2(e) {
  switch (e.code) {
    case "EACCES":
      return "access";
    case "EAGAIN":
    case "EWOULDBLOCK":
      return "would-block";
    case "EALREADY":
      return "already";
    case "EBADF":
      return "bad-descriptor";
    case "EBUSY":
      return "busy";
    case "EDEADLK":
      return "deadlock";
    case "EDQUOT":
      return "quota";
    case "EEXIST":
      return "exist";
    case "EFBIG":
      return "file-too-large";
    case "EILSEQ":
      return "illegal-byte-sequence";
    case "EINPROGRESS":
      return "in-progress";
    case "EINTR":
      return "interrupted";
    case "EINVAL":
      return "invalid";
    case "EIO":
      return "io";
    case "EISDIR":
      return "is-directory";
    case "ELOOP":
      return "loop";
    case "EMLINK":
      return "too-many-links";
    case "EMSGSIZE":
      return "message-size";
    case "ENAMETOOLONG":
      return "name-too-long";
    case "ENODEV":
      return "no-device";
    case "ENOENT":
      return "no-entry";
    case "ENOLCK":
      return "no-lock";
    case "ENOMEM":
      return "insufficient-memory";
    case "ENOSPC":
      return "insufficient-space";
    case "ENOTDIR":
    case "ERR_FS_EISDIR":
      return "not-directory";
    case "ENOTEMPTY":
      return "not-empty";
    case "ENOTRECOVERABLE":
      return "not-recoverable";
    case "ENOTSUP":
      return "unsupported";
    case "ENOTTY":
      return "no-tty";
    // windows gives this error for badly structured `//` reads
    // this seems like a slightly better error than unknown given
    // that it's a common footgun
    case -4094:
    case "ENXIO":
      return "no-such-device";
    case "EOVERFLOW":
      return "overflow";
    case "EPERM":
      return "not-permitted";
    case "EPIPE":
      return "pipe";
    case "EROFS":
      return "read-only";
    case "ESPIPE":
      return "invalid-seek";
    case "ETXTBSY":
      return "text-file-busy";
    case "EXDEV":
      return "cross-device";
    case "UNKNOWN":
      switch (e.errno) {
        case -4094:
          return "no-such-device";
        default:
          throw e;
      }
    default:
      throw e;
  }
}
var _implementation3, _DirectoryEntryStream2, DirectoryEntryStream4, directoryEntryStreamCreate2, _implementation4, _Descriptor5, Descriptor5, descriptorGetImplementation2, descriptorCreate4, defaultAdapter2, _fileData2, _preopens2, _rootPreopen2, preopens2, types3;
var init_filesystem3 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/filesystem.js"() {
    "use strict";
    init_resource2();
    init_environment3();
    init_in_memory_filesystem2();
    init_config2();
    init_config2();
    init_in_memory_filesystem2();
    init_opfs_filesystem2();
    _DirectoryEntryStream2 = class _DirectoryEntryStream2 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _implementation3);
      }
      static _create(implementation) {
        const stream = new _DirectoryEntryStream2();
        __privateSet(stream, _implementation3, implementation);
        return stream;
      }
      readDirectoryEntry() {
        return __privateGet(this, _implementation3).readDirectoryEntry();
      }
    };
    _implementation3 = new WeakMap();
    DirectoryEntryStream4 = _DirectoryEntryStream2;
    directoryEntryStreamCreate2 = DirectoryEntryStream4._create;
    delete DirectoryEntryStream4._create;
    _Descriptor5 = class _Descriptor5 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _implementation4);
      }
      _getImplementation(descriptor) {
        return __privateGet(descriptor, _implementation4);
      }
      static _create(implementation) {
        const descriptor = new _Descriptor5();
        __privateSet(descriptor, _implementation4, implementation);
        return descriptor;
      }
      readViaStream(offset) {
        return __privateGet(this, _implementation4).readViaStream(offset);
      }
      writeViaStream(offset) {
        return __privateGet(this, _implementation4).writeViaStream(offset);
      }
      appendViaStream() {
        return __privateGet(this, _implementation4).appendViaStream();
      }
      advise(offset, length, advice) {
        return __privateGet(this, _implementation4).advise(offset, length, advice);
      }
      syncData() {
        return __privateGet(this, _implementation4).syncData();
      }
      getFlags() {
        return __privateGet(this, _implementation4).getFlags();
      }
      getType() {
        return __privateGet(this, _implementation4).getType();
      }
      setSize(size) {
        return __privateGet(this, _implementation4).setSize(size);
      }
      setTimes(dataAccessTimestamp, dataModificationTimestamp) {
        return __privateGet(this, _implementation4).setTimes(dataAccessTimestamp, dataModificationTimestamp);
      }
      read(length, offset) {
        return __privateGet(this, _implementation4).read(length, offset);
      }
      write(buffer, offset) {
        return __privateGet(this, _implementation4).write(buffer, offset);
      }
      readDirectory() {
        return directoryEntryStreamCreate2(__privateGet(this, _implementation4).readDirectory());
      }
      sync() {
        return __privateGet(this, _implementation4).sync();
      }
      createDirectoryAt(path) {
        return __privateGet(this, _implementation4).createDirectoryAt(path);
      }
      stat() {
        return __privateGet(this, _implementation4).stat();
      }
      statAt(pathFlags, path) {
        return __privateGet(this, _implementation4).statAt(pathFlags, path);
      }
      setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp) {
        return __privateGet(this, _implementation4).setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp);
      }
      linkAt(oldPathFlags, oldPath, newDescriptor, newPath) {
        return __privateGet(this, _implementation4).linkAt(oldPathFlags, oldPath, descriptorGetImplementation2(newDescriptor), newPath);
      }
      openAt(pathFlags, path, openFlags, flags) {
        return descriptorCreate4(__privateGet(this, _implementation4).openAt(pathFlags, path, openFlags, flags));
      }
      readlinkAt(path) {
        return __privateGet(this, _implementation4).readlinkAt(path);
      }
      removeDirectoryAt(path) {
        return __privateGet(this, _implementation4).removeDirectoryAt(path);
      }
      renameAt(oldPath, newDescriptor, newPath) {
        return __privateGet(this, _implementation4).renameAt(oldPath, descriptorGetImplementation2(newDescriptor), newPath);
      }
      symlinkAt(oldPath, newPath) {
        return __privateGet(this, _implementation4).symlinkAt(oldPath, newPath);
      }
      unlinkFileAt(path) {
        return __privateGet(this, _implementation4).unlinkFileAt(path);
      }
      isSameObject(other) {
        return __privateGet(this, _implementation4).isSameObject(descriptorGetImplementation2(other));
      }
      metadataHash() {
        return __privateGet(this, _implementation4).metadataHash();
      }
      metadataHashAt(pathFlags, path) {
        return __privateGet(this, _implementation4).metadataHashAt(pathFlags, path);
      }
      lockShared() {
        return __privateGet(this, _implementation4).lockShared?.();
      }
      lockExclusive() {
        return __privateGet(this, _implementation4).lockExclusive?.();
      }
      tryLockShared() {
        return __privateGet(this, _implementation4).tryLockShared?.() ?? false;
      }
      tryLockExclusive() {
        return __privateGet(this, _implementation4).tryLockExclusive?.() ?? false;
      }
      unlock() {
        return __privateGet(this, _implementation4).unlock?.();
      }
    };
    _implementation4 = new WeakMap();
    Descriptor5 = _Descriptor5;
    descriptorGetImplementation2 = Descriptor5.prototype._getImplementation;
    delete Descriptor5.prototype._getImplementation;
    descriptorCreate4 = Descriptor5._create;
    delete Descriptor5._create;
    defaultAdapter2 = new InMemoryFilesystemAdapter2();
    _fileData2 = { dir: {} };
    _preopens2 = [];
    _rootPreopen2 = null;
    preopens2 = {
      getDirectories() {
        return _preopens2;
      }
    };
    types3 = {
      Descriptor: Descriptor5,
      DirectoryEntryStream: DirectoryEntryStream4,
      filesystemErrorCode: (err) => {
        let message;
        if ("payload" in err) {
          message = err.payload;
        } else if ("message" in err) {
          message = err.message;
        }
        return convertFsError2(message);
      }
    };
  }
});

// ../../jco/packages/preview2-shim/dist/browser/in-memory-http.js
var _handler, InMemoryHttpClient2;
var init_in_memory_http2 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/in-memory-http.js"() {
    "use strict";
    init_http3();
    InMemoryHttpClient2 = class {
      constructor(handler2) {
        __privateAdd(this, _handler);
        __privateSet(this, _handler, typeof handler2 === "function" ? handler2 : handler2.handle.bind(handler2));
      }
      fetch(request) {
        return handleIncomingRequest2(request, __privateGet(this, _handler));
      }
    };
    _handler = new WeakMap();
  }
});

// ../../jco/packages/preview2-shim/dist/browser/http.js
var http_exports3 = {};
__export(http_exports3, {
  InMemoryHttpClient: () => InMemoryHttpClient2,
  _setRequestStreaming: () => _setRequestStreaming2,
  createIncomingHandler: () => createIncomingHandler,
  handleIncomingRequest: () => handleIncomingRequest2,
  incomingHandler: () => incomingHandler,
  outgoingHandler: () => outgoingHandler2,
  types: () => types4
});
function validateHeaderName2(name) {
  if (!TOKEN_RE2.test(name)) {
    throw { tag: "invalid-syntax" };
  }
}
function validateHeaderValue2(value) {
  const str = typeof value === "string" ? value : utf8Decoder2.decode(value);
  if (!FIELD_VALUE_RE2.test(str)) {
    throw { tag: "invalid-syntax" };
  }
}
function mapFetchError2(err) {
  if (err.name === "AbortError") {
    return { tag: "connection-timeout" };
  }
  return { tag: "internal-error", val: err.message };
}
function schemeString2(scheme) {
  if (!scheme) {
    return "https:";
  }
  switch (scheme.tag) {
    case "HTTP":
      return "http:";
    case "HTTPS":
      return "https:";
    case "other":
      return scheme.val.toLowerCase() + ":";
  }
  return "https:";
}
function httpErrorCode2(err) {
  if ("payload" in err) {
    return err.payload;
  }
  return {
    tag: "internal-error",
    val: "message" in err ? err.message : err.toDebugString()
  };
}
function _setRequestStreaming2(enabled) {
  if (typeof enabled !== "boolean") {
    throw new TypeError("request streaming setting must be a boolean");
  }
  requestStreamingEnabled2 = enabled;
}
function createIncomingHandler(handler2) {
  return {
    async handle(request, responseOut) {
      try {
        const response = await handler2(incomingRequestToRequest2(request));
        if (!(response instanceof Response)) {
          throw new TypeError("incoming HTTP handler must return a Response");
        }
        ResponseOutparam2.set(responseOut, {
          tag: "ok",
          val: await responseToOutgoingResponse(response)
        });
      } catch (error2) {
        ResponseOutparam2.set(responseOut, {
          tag: "err",
          val: {
            tag: "internal-error",
            val: error2 instanceof Error ? error2.message : String(error2)
          }
        });
      }
    }
  };
}
async function responseToOutgoingResponse(response) {
  const headers = [];
  response.headers.forEach((value, name) => headers.push([name, utf8Encoder2.encode(value)]));
  const outgoing = new OutgoingResponse2(fieldsFromEntriesChecked2(headers));
  outgoing.setStatusCode(response.status);
  if (response.body) {
    const body = outgoing.body();
    const stream = body.write();
    const reader = response.body.getReader();
    for (let result = await reader.read(); !result.done; result = await reader.read()) {
      let offset = 0;
      while (offset < result.value.byteLength) {
        const permit = stream.checkWrite();
        if (permit === 0n) {
          await stream.subscribe().block();
          continue;
        }
        const length = Math.min(Number(permit), result.value.byteLength - offset);
        stream.write(result.value.subarray(offset, offset + length));
        offset += length;
      }
    }
    OutgoingBody2.finish(body, void 0);
  }
  return outgoing;
}
async function handleIncomingRequest2(request, handler2) {
  const [responseOut, response] = responseOutparamCreate2();
  const body = request.body ? new Uint8Array(await request.clone().arrayBuffer()) : new Uint8Array();
  await handler2(incomingRequestCreate2(request, body), responseOut);
  if (!responseOutparamIsUsed2(responseOut)) {
    throw new Error("WASI HTTP handler returned without setting its response outparam");
  }
  return response;
}
var symbolDispose8, utf8Encoder2, utf8Decoder2, forbiddenHeaders2, DEFAULT_HTTP_TIMEOUT_NS2, TOKEN_RE2, FIELD_VALUE_RE2, BRACKETED_IPV6_AUTHORITY_RE2, DNS_OR_IPV4_AUTHORITY_RE2, _immutable4, _entries2, _table2, _Fields3, Fields3, fieldsLock2, fieldsFromEntriesChecked2, _connectTimeout3, _firstByteTimeout3, _betweenBytesTimeout3, RequestOptions3, _outputStream2, _chunks2, _finished3, _resolveFinished2, _finishedPromise2, _requestStream2, _requestStreamController2, _requestStreamCancelled2, _OutgoingBody_instances2, bodyData_fn2, _OutgoingBody2, OutgoingBody2, outgoingBodyCreate2, outgoingBodyFinishedData2, outgoingBodyRequestStream2, _method3, _scheme3, _pathWithQuery3, _authority3, _headers7, _body5, _bodyRequested3, OutgoingRequest2, outgoingRequestHandle2, _finished4, _stream4, _IncomingBody2, IncomingBody2, incomingBodyCreate2, _headers8, _status3, _body6, _IncomingResponse2, IncomingResponse2, incomingResponseCreate2, _request2, _headers9, _body7, _IncomingRequest2, IncomingRequest2, incomingRequestCreate2, incomingRequestToRequest2, _headers10, _status4, _body8, _bodyRequested4, OutgoingResponse2, outgoingResponseToResponse2, _used2, _resolve2, _reject2, _ResponseOutparam2, ResponseOutparam2, responseOutparamCreate2, responseOutparamIsUsed2, _requested2, _FutureTrailers2, FutureTrailers2, futureTrailersCreate2, _result2, _promise2, _controller2, _settled2, _FutureIncomingResponse2, FutureIncomingResponse2, futureIncomingResponseCreate2, requestStreamingEnabled2, outgoingHandler2, incomingHandler, types4;
var init_http3 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/http.js"() {
    "use strict";
    init_resource2();
    init_io2();
    init_in_memory_http2();
    symbolDispose8 = Symbol.dispose || /* @__PURE__ */ Symbol.for("dispose");
    utf8Encoder2 = new TextEncoder();
    utf8Decoder2 = new TextDecoder();
    forbiddenHeaders2 = /* @__PURE__ */ new Set(["connection", "keep-alive", "host"]);
    DEFAULT_HTTP_TIMEOUT_NS2 = 600000000000n;
    TOKEN_RE2 = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
    FIELD_VALUE_RE2 = /^[\t\x20-\x7E\x80-\xFF]*$/;
    BRACKETED_IPV6_AUTHORITY_RE2 = /^\[([0-9A-Fa-f:.]+)\](?::([0-9]+))?$/;
    DNS_OR_IPV4_AUTHORITY_RE2 = /^([a-zA-Z0-9.-]+)(?::([0-9]+))?$/;
    _Fields3 = class _Fields3 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _immutable4, false);
        __privateAdd(this, _entries2, []);
        __privateAdd(this, _table2, /* @__PURE__ */ new Map());
      }
      static fromList(entries) {
        const fields = new _Fields3();
        for (const [key, value] of entries) {
          fields.append(key, value);
        }
        return fields;
      }
      get(name) {
        const tableEntries = __privateGet(this, _table2).get(name.toLowerCase());
        if (!tableEntries) {
          return [];
        }
        return tableEntries.map(([, v]) => v);
      }
      /**
       * WIT spec (https://github.com/WebAssembly/WASI/blob/91bb44c3c3a9b1e09187db23c85fa844d1fd6b15/proposals/http/wit/types.wit#L215-L223):
       *
       * > Set all of the values for a name. Clears any existing values for that
       * > name, if they have been set.
       * >
       * > Fails with `header-error.immutable` if the `fields` are immutable.
       * >
       * > Fails with `header-error.invalid-syntax` if the `field-name` or any of
       * > the `field-value`s are syntactically invalid.
       *
       * The existing-branch splice/reuse is an allocation optimization — values are cleared, not retained.
       */
      set(name, values) {
        if (__privateGet(this, _immutable4)) {
          throw { tag: "immutable" };
        }
        validateHeaderName2(name);
        for (const value of values) {
          validateHeaderValue2(value);
        }
        const lowercased = name.toLowerCase();
        if (forbiddenHeaders2.has(lowercased)) {
          throw { tag: "forbidden" };
        }
        const tableEntries = __privateGet(this, _table2).get(lowercased);
        if (tableEntries) {
          __privateSet(this, _entries2, __privateGet(this, _entries2).filter((entry) => !tableEntries.includes(entry)));
          tableEntries.splice(0, tableEntries.length);
        } else {
          __privateGet(this, _table2).set(lowercased, []);
        }
        const newTableEntries = __privateGet(this, _table2).get(lowercased);
        for (const value of values) {
          const entry = [name, value];
          __privateGet(this, _entries2).push(entry);
          newTableEntries.push(entry);
        }
      }
      has(name) {
        return __privateGet(this, _table2).has(name.toLowerCase());
      }
      delete(name) {
        if (__privateGet(this, _immutable4)) {
          throw { tag: "immutable" };
        }
        const lowercased = name.toLowerCase();
        const tableEntries = __privateGet(this, _table2).get(lowercased);
        if (tableEntries) {
          __privateSet(this, _entries2, __privateGet(this, _entries2).filter((entry) => !tableEntries.includes(entry)));
          __privateGet(this, _table2).delete(lowercased);
        }
      }
      append(name, value) {
        if (__privateGet(this, _immutable4)) {
          throw { tag: "immutable" };
        }
        validateHeaderName2(name);
        validateHeaderValue2(value);
        const lowercased = name.toLowerCase();
        if (forbiddenHeaders2.has(lowercased)) {
          throw { tag: "forbidden" };
        }
        const entry = [name, value];
        __privateGet(this, _entries2).push(entry);
        const tableEntries = __privateGet(this, _table2).get(lowercased);
        if (tableEntries) {
          tableEntries.push(entry);
        } else {
          __privateGet(this, _table2).set(lowercased, [entry]);
        }
      }
      entries() {
        return __privateGet(this, _entries2);
      }
      clone() {
        return fieldsFromEntriesChecked2(__privateGet(this, _entries2));
      }
      static _lock(fields) {
        __privateSet(fields, _immutable4, true);
        return fields;
      }
      static _fromEntriesChecked(entries) {
        const fields = new _Fields3();
        __privateSet(fields, _entries2, entries);
        for (const entry of entries) {
          const lowercase = entry[0].toLowerCase();
          const existing = __privateGet(fields, _table2).get(lowercase);
          if (existing) {
            existing.push(entry);
          } else {
            __privateGet(fields, _table2).set(lowercase, [entry]);
          }
        }
        return fields;
      }
    };
    _immutable4 = new WeakMap();
    _entries2 = new WeakMap();
    _table2 = new WeakMap();
    Fields3 = _Fields3;
    fieldsLock2 = Fields3._lock;
    delete Fields3._lock;
    fieldsFromEntriesChecked2 = Fields3._fromEntriesChecked;
    delete Fields3._fromEntriesChecked;
    RequestOptions3 = class extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _connectTimeout3);
        __privateAdd(this, _firstByteTimeout3);
        __privateAdd(this, _betweenBytesTimeout3);
      }
      connectTimeout() {
        return __privateGet(this, _connectTimeout3);
      }
      setConnectTimeout(duration) {
        if (duration !== void 0 && duration < 0n) {
          throw new Error("duration must not be negative");
        }
        __privateSet(this, _connectTimeout3, duration);
      }
      firstByteTimeout() {
        return __privateGet(this, _firstByteTimeout3);
      }
      setFirstByteTimeout(duration) {
        if (duration !== void 0 && duration < 0n) {
          throw new Error("duration must not be negative");
        }
        __privateSet(this, _firstByteTimeout3, duration);
      }
      betweenBytesTimeout() {
        return __privateGet(this, _betweenBytesTimeout3);
      }
      setBetweenBytesTimeout(duration) {
        if (duration !== void 0 && duration < 0n) {
          throw new Error("duration must not be negative");
        }
        __privateSet(this, _betweenBytesTimeout3, duration);
      }
    };
    _connectTimeout3 = new WeakMap();
    _firstByteTimeout3 = new WeakMap();
    _betweenBytesTimeout3 = new WeakMap();
    _OutgoingBody2 = class _OutgoingBody2 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _OutgoingBody_instances2);
        __privateAdd(this, _outputStream2, null);
        __privateAdd(this, _chunks2, []);
        __privateAdd(this, _finished3, false);
        __privateAdd(this, _resolveFinished2);
        __privateAdd(this, _finishedPromise2, new Promise((resolve) => __privateSet(this, _resolveFinished2, resolve)));
        __privateAdd(this, _requestStream2, null);
        __privateAdd(this, _requestStreamController2, null);
        __privateAdd(this, _requestStreamCancelled2, false);
      }
      write() {
        const outputStream = __privateGet(this, _outputStream2);
        if (outputStream === null) {
          throw void 0;
        }
        __privateSet(this, _outputStream2, null);
        return outputStream;
      }
      static finish(body, trailers) {
        var _a2;
        if (trailers) {
          throw { tag: "internal-error", val: "trailers unsupported" };
        }
        if (__privateGet(body, _finished3)) {
          throw { tag: "internal-error", val: "body already finished" };
        }
        __privateSet(body, _finished3, true);
        if (!__privateGet(body, _requestStreamCancelled2)) {
          __privateGet(body, _requestStreamController2)?.close();
        }
        __privateGet(_a2 = body, _resolveFinished2).call(_a2);
      }
      static async _finishedBodyData(outgoingBody) {
        var _a2;
        await __privateGet(outgoingBody, _finishedPromise2);
        return __privateMethod(_a2 = outgoingBody, _OutgoingBody_instances2, bodyData_fn2).call(_a2);
      }
      static _requestBodyStream(outgoingBody) {
        if (__privateGet(outgoingBody, _requestStream2) === null) {
          __privateSet(outgoingBody, _requestStream2, new ReadableStream({
            start(controller) {
              __privateSet(outgoingBody, _requestStreamController2, controller);
              for (const chunk of __privateGet(outgoingBody, _chunks2)) {
                controller.enqueue(chunk);
              }
              __privateGet(outgoingBody, _chunks2).length = 0;
              if (__privateGet(outgoingBody, _finished3)) {
                controller.close();
              }
            },
            cancel() {
              __privateSet(outgoingBody, _requestStreamCancelled2, true);
            }
          }));
        }
        return __privateGet(outgoingBody, _requestStream2);
      }
      static _create() {
        const outgoingBody = new _OutgoingBody2();
        const chunks = __privateGet(outgoingBody, _chunks2);
        __privateSet(outgoingBody, _outputStream2, outputStreamCreate2({
          write(buf) {
            if (__privateGet(outgoingBody, _finished3) || __privateGet(outgoingBody, _requestStreamCancelled2)) {
              throw { tag: "closed" };
            }
            const chunk = new Uint8Array(buf);
            if (__privateGet(outgoingBody, _requestStreamController2)) {
              __privateGet(outgoingBody, _requestStreamController2).enqueue(chunk);
            } else {
              chunks.push(chunk);
            }
          },
          blockingFlush() {
          },
          subscribe() {
            return pollableCreate2();
          }
        }));
        return outgoingBody;
      }
      [symbolDispose8]() {
      }
    };
    _outputStream2 = new WeakMap();
    _chunks2 = new WeakMap();
    _finished3 = new WeakMap();
    _resolveFinished2 = new WeakMap();
    _finishedPromise2 = new WeakMap();
    _requestStream2 = new WeakMap();
    _requestStreamController2 = new WeakMap();
    _requestStreamCancelled2 = new WeakMap();
    _OutgoingBody_instances2 = new WeakSet();
    bodyData_fn2 = function() {
      if (__privateGet(this, _chunks2).length === 0) {
        return null;
      }
      let totalLen = 0;
      for (const chunk of __privateGet(this, _chunks2)) {
        totalLen += chunk.byteLength;
      }
      const result = new Uint8Array(totalLen);
      let offset = 0;
      for (const chunk of __privateGet(this, _chunks2)) {
        result.set(chunk, offset);
        offset += chunk.byteLength;
      }
      return result;
    };
    OutgoingBody2 = _OutgoingBody2;
    outgoingBodyCreate2 = OutgoingBody2._create;
    delete OutgoingBody2._create;
    outgoingBodyFinishedData2 = OutgoingBody2._finishedBodyData;
    delete OutgoingBody2._finishedBodyData;
    outgoingBodyRequestStream2 = OutgoingBody2._requestBodyStream;
    delete OutgoingBody2._requestBodyStream;
    OutgoingRequest2 = class extends WasiResource2 {
      constructor(headers) {
        super();
        __privateAdd(this, _method3, { tag: "get" });
        __privateAdd(this, _scheme3);
        __privateAdd(this, _pathWithQuery3);
        __privateAdd(this, _authority3);
        __privateAdd(this, _headers7);
        __privateAdd(this, _body5);
        __privateAdd(this, _bodyRequested3, false);
        fieldsLock2(headers);
        __privateSet(this, _headers7, headers);
        __privateSet(this, _body5, outgoingBodyCreate2());
      }
      body() {
        if (__privateGet(this, _bodyRequested3)) {
          throw new Error("Body already requested");
        }
        __privateSet(this, _bodyRequested3, true);
        return __privateGet(this, _body5);
      }
      method() {
        return __privateGet(this, _method3);
      }
      setMethod(method) {
        if (method.tag === "other" && method.val && !method.val.match(/^[a-zA-Z-]+$/)) {
          throw void 0;
        }
        __privateSet(this, _method3, method);
      }
      pathWithQuery() {
        return __privateGet(this, _pathWithQuery3);
      }
      setPathWithQuery(pathWithQuery) {
        if (pathWithQuery && !pathWithQuery.match(/^[/?][a-zA-Z0-9.\-_~!$&'()*+,;=:@%?/]*$/)) {
          throw void 0;
        }
        __privateSet(this, _pathWithQuery3, pathWithQuery);
      }
      scheme() {
        return __privateGet(this, _scheme3);
      }
      setScheme(scheme) {
        if (scheme?.tag === "other" && scheme.val && !scheme.val.match(/^[a-zA-Z]+$/)) {
          throw void 0;
        }
        __privateSet(this, _scheme3, scheme);
      }
      authority() {
        return __privateGet(this, _authority3);
      }
      setAuthority(authority) {
        if (authority !== void 0) {
          const match = authority.startsWith("[") ? authority.match(BRACKETED_IPV6_AUTHORITY_RE2) : authority.match(DNS_OR_IPV4_AUTHORITY_RE2);
          if (!match || match[2] !== void 0 && Number(match[2]) > 65535) {
            throw void 0;
          }
          try {
            const parsed = new URL(`http://${authority}/`);
            if (parsed.username || parsed.password || !parsed.hostname) {
              throw void 0;
            }
          } catch {
            throw void 0;
          }
        }
        __privateSet(this, _authority3, authority);
      }
      headers() {
        return __privateGet(this, _headers7);
      }
      [symbolDispose8]() {
      }
      static _handle(request, options, config = {}) {
        const scheme = schemeString2(__privateGet(request, _scheme3));
        const method = "val" in __privateGet(request, _method3) ? __privateGet(request, _method3).val : __privateGet(request, _method3).tag;
        if (!__privateGet(request, _pathWithQuery3)) {
          throw { tag: "HTTP-request-URI-invalid" };
        }
        const url = `${scheme}//${__privateGet(request, _authority3) || ""}${__privateGet(request, _pathWithQuery3)}`;
        const headers = new Headers();
        for (const [key, value] of __privateGet(request, _headers7).entries()) {
          const lowerKey = key.toLowerCase();
          if (!forbiddenHeaders2.has(lowerKey)) {
            headers.append(key, utf8Decoder2.decode(value));
          }
        }
        const bodyData = __privateGet(request, _bodyRequested3) ? config.streamingRequestBodies ? outgoingBodyRequestStream2(__privateGet(request, _body5)) : outgoingBodyFinishedData2(__privateGet(request, _body5)) : null;
        let timeoutMs = Number(DEFAULT_HTTP_TIMEOUT_NS2 / 1000000n);
        let betweenBytesTimeoutMs;
        if (options) {
          const ct = options.connectTimeout?.() ?? DEFAULT_HTTP_TIMEOUT_NS2;
          const fbt = options.firstByteTimeout?.() ?? DEFAULT_HTTP_TIMEOUT_NS2;
          const minTimeout = ct < fbt ? ct : fbt;
          timeoutMs = Number(minTimeout / 1000000n);
          const bbt = options.betweenBytesTimeout?.();
          if (bbt !== void 0) {
            betweenBytesTimeoutMs = Number(bbt / 1000000n);
          }
        }
        return futureIncomingResponseCreate2(url, method.toUpperCase(), headers, bodyData, timeoutMs, betweenBytesTimeoutMs);
      }
    };
    _method3 = new WeakMap();
    _scheme3 = new WeakMap();
    _pathWithQuery3 = new WeakMap();
    _authority3 = new WeakMap();
    _headers7 = new WeakMap();
    _body5 = new WeakMap();
    _bodyRequested3 = new WeakMap();
    outgoingRequestHandle2 = OutgoingRequest2._handle;
    delete OutgoingRequest2._handle;
    _IncomingBody2 = class _IncomingBody2 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _finished4, false);
        __privateAdd(this, _stream4, null);
      }
      stream() {
        if (!__privateGet(this, _stream4)) {
          throw void 0;
        }
        const stream = __privateGet(this, _stream4);
        __privateSet(this, _stream4, null);
        return stream;
      }
      static finish(incomingBody) {
        if (__privateGet(incomingBody, _finished4)) {
          throw new Error("incoming body already finished");
        }
        __privateSet(incomingBody, _finished4, true);
        return futureTrailersCreate2();
      }
      [symbolDispose8]() {
      }
      static _create(fetchResponse, bufferedBody, betweenBytesTimeoutMs) {
        const incomingBody = new _IncomingBody2();
        let buffer = bufferedBody ?? null;
        let bufferOffset = 0;
        let done = bufferedBody !== void 0;
        let reader = null;
        let readPromise = null;
        let readError = null;
        let disposed = false;
        function ready() {
          return done || buffer !== null && bufferOffset < buffer.byteLength;
        }
        function startRead() {
          if (readPromise || ready()) {
            return;
          }
          if (!fetchResponse.body) {
            done = true;
            return;
          }
          reader ?? (reader = fetchResponse.body.getReader());
          const activeReader = reader;
          readPromise = (async () => {
            try {
              while (!done) {
                let timer;
                const readOnePromise = activeReader.read();
                const result = await (betweenBytesTimeoutMs && betweenBytesTimeoutMs < Infinity ? Promise.race([
                  readOnePromise,
                  new Promise((_, reject) => {
                    timer = setTimeout(() => reject(new Error("between-bytes-timeout")), betweenBytesTimeoutMs);
                  })
                ]) : readOnePromise);
                if (timer) {
                  clearTimeout(timer);
                }
                if (disposed) {
                  return;
                }
                if (result.done) {
                  done = true;
                } else if (result.value.byteLength > 0) {
                  buffer = result.value;
                  bufferOffset = 0;
                  return;
                }
              }
            } catch (cause) {
              done = true;
              if (!disposed) {
                readError = ioErrorCreate2(cause instanceof Error ? cause.message : String(cause));
              }
              try {
                activeReader.cancel(cause).catch(() => {
                });
              } catch {
              }
            } finally {
              readPromise = null;
              if (done) {
                activeReader.releaseLock();
              }
            }
          })();
        }
        async function waitForReadable() {
          while (!ready()) {
            startRead();
            await readPromise;
          }
        }
        function read(len) {
          if (readError) {
            const error2 = readError;
            readError = null;
            throw { tag: "last-operation-failed", val: error2 };
          }
          if (done && (buffer === null || bufferOffset >= buffer.byteLength)) {
            throw { tag: "closed" };
          }
          if (buffer === null || bufferOffset >= buffer.byteLength) {
            startRead();
            return new Uint8Array(0);
          }
          const toRead = Math.min(Number(len), buffer.byteLength - bufferOffset);
          const chunk = buffer.slice(bufferOffset, bufferOffset + toRead);
          bufferOffset += toRead;
          if (bufferOffset >= buffer.byteLength) {
            buffer = null;
            bufferOffset = 0;
            startRead();
          }
          return chunk;
        }
        function blockingRead(len) {
          if (len === 0n || ready()) {
            return read(len);
          }
          return waitForReadable().then(() => read(len));
        }
        function blockingSkip(len) {
          const result = blockingRead(len);
          return result instanceof Promise ? result.then((bytes) => BigInt(bytes.byteLength)) : BigInt(result.byteLength);
        }
        __privateSet(incomingBody, _stream4, inputStreamCreate2({
          read,
          // WIT declares synchronous signatures; JSPI awaits these host results
          // for blocking imports. Preserve synchronous results for buffered bodies.
          blockingRead,
          blockingSkip,
          subscribe() {
            return pollableCreate2({ ready, wait: waitForReadable });
          },
          drop() {
            disposed = true;
            done = true;
            buffer = null;
            readError = null;
            if (reader) {
              const activeReader = reader;
              void activeReader.cancel().catch(() => {
              }).finally(() => {
                activeReader.releaseLock();
              });
            }
          }
        }));
        if (bufferedBody === void 0) {
          startRead();
        }
        return incomingBody;
      }
    };
    _finished4 = new WeakMap();
    _stream4 = new WeakMap();
    IncomingBody2 = _IncomingBody2;
    incomingBodyCreate2 = IncomingBody2._create;
    delete IncomingBody2._create;
    _IncomingResponse2 = class _IncomingResponse2 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _headers8);
        __privateAdd(this, _status3, 0);
        __privateAdd(this, _body6);
      }
      status() {
        return __privateGet(this, _status3);
      }
      headers() {
        return __privateGet(this, _headers8);
      }
      consume() {
        if (__privateGet(this, _body6) === void 0) {
          throw void 0;
        }
        const body = __privateGet(this, _body6);
        __privateSet(this, _body6, void 0);
        return body;
      }
      [symbolDispose8]() {
      }
      static _create(fetchResponse, betweenBytesTimeoutMs) {
        const res = new _IncomingResponse2();
        __privateSet(res, _status3, fetchResponse.status);
        const headerEntries = [];
        const encoder2 = new TextEncoder();
        fetchResponse.headers.forEach((value, key) => {
          headerEntries.push([key, encoder2.encode(value)]);
        });
        __privateSet(res, _headers8, fieldsLock2(fieldsFromEntriesChecked2(headerEntries)));
        __privateSet(res, _body6, incomingBodyCreate2(fetchResponse, void 0, betweenBytesTimeoutMs));
        return res;
      }
    };
    _headers8 = new WeakMap();
    _status3 = new WeakMap();
    _body6 = new WeakMap();
    IncomingResponse2 = _IncomingResponse2;
    incomingResponseCreate2 = IncomingResponse2._create;
    delete IncomingResponse2._create;
    _IncomingRequest2 = class _IncomingRequest2 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _request2);
        __privateAdd(this, _headers9);
        __privateAdd(this, _body7);
      }
      method() {
        const method = __privateGet(this, _request2).method.toLowerCase();
        return { tag: method };
      }
      pathWithQuery() {
        const url = new URL(__privateGet(this, _request2).url);
        return `${url.pathname}${url.search}`;
      }
      scheme() {
        const protocol = new URL(__privateGet(this, _request2).url).protocol;
        if (protocol === "http:") {
          return { tag: "HTTP" };
        }
        if (protocol === "https:") {
          return { tag: "HTTPS" };
        }
        return { tag: "other", val: protocol.slice(0, -1) };
      }
      authority() {
        return new URL(__privateGet(this, _request2).url).host;
      }
      headers() {
        return __privateGet(this, _headers9);
      }
      consume() {
        if (!__privateGet(this, _body7)) {
          throw new Error("incoming request body already consumed");
        }
        const body = __privateGet(this, _body7);
        __privateSet(this, _body7, void 0);
        return body;
      }
      static _create(request, bufferedBody) {
        const incoming = new _IncomingRequest2();
        __privateSet(incoming, _request2, request.clone());
        const encoder2 = new TextEncoder();
        __privateSet(incoming, _headers9, fieldsLock2(fieldsFromEntriesChecked2([...request.headers.entries()].map(([name, value]) => [
          name,
          encoder2.encode(value)
        ]))));
        __privateSet(incoming, _body7, incomingBodyCreate2(new Response(request.body), bufferedBody));
        return incoming;
      }
      static _toRequest(request) {
        return __privateGet(request, _request2);
      }
    };
    _request2 = new WeakMap();
    _headers9 = new WeakMap();
    _body7 = new WeakMap();
    IncomingRequest2 = _IncomingRequest2;
    incomingRequestCreate2 = IncomingRequest2._create;
    delete IncomingRequest2._create;
    incomingRequestToRequest2 = IncomingRequest2._toRequest;
    delete IncomingRequest2._toRequest;
    OutgoingResponse2 = class extends WasiResource2 {
      constructor(headers) {
        super();
        __privateAdd(this, _headers10);
        __privateAdd(this, _status4, 200);
        __privateAdd(this, _body8, outgoingBodyCreate2());
        __privateAdd(this, _bodyRequested4, false);
        fieldsLock2(headers);
        __privateSet(this, _headers10, headers);
      }
      statusCode() {
        return __privateGet(this, _status4);
      }
      setStatusCode(statusCode) {
        if (!Number.isInteger(statusCode) || statusCode < 100 || statusCode > 999) {
          throw new TypeError("invalid HTTP status code");
        }
        __privateSet(this, _status4, statusCode);
      }
      headers() {
        return __privateGet(this, _headers10);
      }
      body() {
        if (__privateGet(this, _bodyRequested4)) {
          throw new Error("outgoing response body already requested");
        }
        __privateSet(this, _bodyRequested4, true);
        return __privateGet(this, _body8);
      }
      static async _toResponse(response) {
        const headers = new Headers();
        for (const [name, value] of __privateGet(response, _headers10).entries()) {
          headers.append(name, utf8Decoder2.decode(value));
        }
        const body = __privateGet(response, _bodyRequested4) ? await outgoingBodyFinishedData2(__privateGet(response, _body8)) : null;
        return new Response(body, {
          status: __privateGet(response, _status4),
          headers
        });
      }
    };
    _headers10 = new WeakMap();
    _status4 = new WeakMap();
    _body8 = new WeakMap();
    _bodyRequested4 = new WeakMap();
    outgoingResponseToResponse2 = OutgoingResponse2._toResponse;
    delete OutgoingResponse2._toResponse;
    _ResponseOutparam2 = class _ResponseOutparam2 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _used2, false);
        __privateAdd(this, _resolve2);
        __privateAdd(this, _reject2);
      }
      static set(param, response) {
        var _a2;
        if (__privateGet(param, _used2)) {
          throw new Error("response outparam already set");
        }
        __privateSet(param, _used2, true);
        if (response.tag === "ok") {
          void outgoingResponseToResponse2(response.val).then(__privateGet(param, _resolve2), __privateGet(param, _reject2));
        } else {
          __privateGet(_a2 = param, _resolve2).call(_a2, new Response(`WASI HTTP handler error: ${JSON.stringify(response.val)}`, {
            status: 500
          }));
        }
      }
      static _isUsed(param) {
        return __privateGet(param, _used2);
      }
      static _create() {
        const param = new _ResponseOutparam2();
        const response = new Promise((resolve, reject) => {
          __privateSet(param, _resolve2, resolve);
          __privateSet(param, _reject2, reject);
        });
        return [param, response];
      }
    };
    _used2 = new WeakMap();
    _resolve2 = new WeakMap();
    _reject2 = new WeakMap();
    ResponseOutparam2 = _ResponseOutparam2;
    responseOutparamCreate2 = ResponseOutparam2._create;
    delete ResponseOutparam2._create;
    responseOutparamIsUsed2 = ResponseOutparam2._isUsed;
    delete ResponseOutparam2._isUsed;
    _FutureTrailers2 = class _FutureTrailers2 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _requested2, false);
      }
      subscribe() {
        return pollableCreate2();
      }
      get() {
        if (__privateGet(this, _requested2)) {
          return { tag: "err", val: void 0 };
        }
        __privateSet(this, _requested2, true);
        return {
          tag: "ok",
          val: {
            tag: "ok",
            val: fieldsLock2(fieldsFromEntriesChecked2([]))
          }
        };
      }
      static _create() {
        return new _FutureTrailers2();
      }
    };
    _requested2 = new WeakMap();
    FutureTrailers2 = _FutureTrailers2;
    futureTrailersCreate2 = FutureTrailers2._create;
    delete FutureTrailers2._create;
    _FutureIncomingResponse2 = class _FutureIncomingResponse2 extends WasiResource2 {
      constructor() {
        super(...arguments);
        __privateAdd(this, _result2);
        __privateAdd(this, _promise2, null);
        __privateAdd(this, _controller2, null);
        __privateAdd(this, _settled2, false);
      }
      subscribe() {
        return pollableCreate2(__privateGet(this, _promise2));
      }
      get() {
        if (__privateGet(this, _result2) === void 0) {
          return void 0;
        }
        const result = __privateGet(this, _result2);
        __privateSet(this, _result2, { tag: "err" });
        if (result.tag === "ok" && result.val.tag === "ok") {
          __privateSet(this, _controller2, null);
        }
        return result;
      }
      [symbolDispose8]() {
        if (!__privateGet(this, _settled2)) {
          __privateGet(this, _controller2)?.abort();
        }
        __privateSet(this, _controller2, null);
        __privateSet(this, _promise2, null);
      }
      static _create(url, method, headers, bodyData, timeoutMs, betweenBytesTimeoutMs) {
        const future = new _FutureIncomingResponse2();
        const controller = new AbortController();
        __privateSet(future, _controller2, controller);
        let timer;
        if (timeoutMs < Infinity) {
          timer = setTimeout(() => controller.abort(), timeoutMs);
        }
        __privateSet(future, _promise2, Promise.resolve(bodyData).then((bodyData2) => {
          const init = {
            method,
            headers,
            signal: controller.signal
          };
          if (bodyData2 && method !== "GET" && method !== "HEAD") {
            init.body = bodyData2;
            if (bodyData2 instanceof ReadableStream) {
              init.duplex = "half";
            }
          }
          return globalThis.fetch(url, init);
        }).then((response) => {
          if (timer) {
            clearTimeout(timer);
          }
          __privateSet(future, _settled2, true);
          __privateSet(future, _result2, {
            tag: "ok",
            val: {
              tag: "ok",
              val: incomingResponseCreate2(response, betweenBytesTimeoutMs)
            }
          });
        }, (err) => {
          if (timer) {
            clearTimeout(timer);
          }
          __privateSet(future, _settled2, true);
          __privateSet(future, _result2, {
            tag: "ok",
            val: {
              tag: "err",
              val: mapFetchError2(err)
            }
          });
        }));
        return future;
      }
    };
    _result2 = new WeakMap();
    _promise2 = new WeakMap();
    _controller2 = new WeakMap();
    _settled2 = new WeakMap();
    FutureIncomingResponse2 = _FutureIncomingResponse2;
    futureIncomingResponseCreate2 = FutureIncomingResponse2._create;
    delete FutureIncomingResponse2._create;
    requestStreamingEnabled2 = false;
    outgoingHandler2 = {
      handle(request, options) {
        return outgoingRequestHandle2(request, options, {
          streamingRequestBodies: requestStreamingEnabled2
        });
      }
    };
    incomingHandler = {
      handle() {
        throw "not-supported";
      }
    };
    types4 = {
      Fields: Fields3,
      FutureIncomingResponse: FutureIncomingResponse2,
      FutureTrailers: FutureTrailers2,
      IncomingBody: IncomingBody2,
      IncomingRequest: IncomingRequest2,
      IncomingResponse: IncomingResponse2,
      OutgoingBody: OutgoingBody2,
      OutgoingRequest: OutgoingRequest2,
      OutgoingResponse: OutgoingResponse2,
      ResponseOutparam: ResponseOutparam2,
      RequestOptions: RequestOptions3,
      httpErrorCode: httpErrorCode2
    };
  }
});

// ../../jco/packages/preview2-shim/dist/browser/random.js
var random_exports2 = {};
__export(random_exports2, {
  insecure: () => insecure2,
  insecureSeed: () => insecureSeed2,
  random: () => random2
});
var MAX_BYTES2, insecureRandomValue12, insecureRandomValue22, insecure2, insecureSeedValue12, insecureSeedValue22, insecureSeed2, random2;
var init_random4 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/random.js"() {
    "use strict";
    init_common2();
    MAX_BYTES2 = 65536;
    insecure2 = {
      getInsecureRandomBytes(len) {
        return random2.getRandomBytes(len);
      },
      getInsecureRandomU64() {
        return random2.getRandomU64();
      }
    };
    insecureSeed2 = {
      insecureSeed() {
        if (insecureSeedValue12 === void 0 || insecureSeedValue22 === void 0) {
          insecureSeedValue12 = random2.getRandomU64();
          insecureSeedValue22 = random2.getRandomU64();
        }
        return [insecureSeedValue12, insecureSeedValue22];
      }
    };
    random2 = {
      getRandomBytes(len) {
        const byteLength = checkedU64AsNumber2(len, "random byte length");
        const bytes = new Uint8Array(byteLength);
        if (byteLength > MAX_BYTES2) {
          for (let generated = 0; generated < byteLength; generated += MAX_BYTES2) {
            crypto.getRandomValues(bytes.subarray(generated, generated + MAX_BYTES2));
          }
        } else {
          crypto.getRandomValues(bytes);
        }
        return bytes;
      },
      getRandomU64() {
        return crypto.getRandomValues(new BigUint64Array(1))[0];
      },
      // @ts-expect-error Not defined in WIT
      insecureRandom() {
        if (insecureRandomValue12 === void 0 || insecureRandomValue22 === void 0) {
          insecureRandomValue12 = random2.getRandomU64();
          insecureRandomValue22 = random2.getRandomU64();
        }
        return [insecureRandomValue12, insecureRandomValue22];
      }
    };
  }
});

// ../../jco/packages/preview2-shim/dist/common/network-error-code.js
function networkErrorCode2(error2) {
  const payload = "payload" in error2 ? error2.payload : void 0;
  if (typeof payload !== "object" || payload === null || !("code" in payload)) {
    return void 0;
  }
  return typeof payload.code === "string" ? codes2.get(payload.code) : void 0;
}
var codes2;
var init_network_error_code2 = __esm({
  "../../jco/packages/preview2-shim/dist/common/network-error-code.js"() {
    "use strict";
    codes2 = /* @__PURE__ */ new Map([
      ["ECONNRESET", "connection-reset"],
      ["ECONNREFUSED", "connection-refused"],
      ["ECONNABORTED", "connection-aborted"],
      ["ETIMEDOUT", "timeout"],
      ["EACCES", "access-denied"],
      ["EPERM", "access-denied"],
      ["ENETUNREACH", "remote-unreachable"]
    ]);
  }
});

// ../../jco/packages/preview2-shim/dist/browser/in-memory-sockets.js
function addressKey2(address) {
  return `${address.tag}:${address.val.address.join(".")}:${address.val.port}`;
}
function takeBytes2(chunks, length) {
  const chunk = chunks.shift();
  if (!chunk) {
    throw { tag: "closed" };
  }
  const requested = checkedU64AsNumber2(length, "length");
  if (chunk.byteLength <= requested) {
    return chunk;
  }
  chunks.unshift(chunk.subarray(requested));
  return chunk.subarray(0, requested);
}
var symbolDispose9, unsupported3, _toServer2, _fromServer2, InMemoryTcpClient2, _pending2, InMemoryTcpSockets2, _send2, _received2, InMemoryUdpClient2, _datagrams2, _clients2, InMemoryUdpSockets2;
var init_in_memory_sockets2 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/in-memory-sockets.js"() {
    "use strict";
    init_resource2();
    init_common2();
    init_io2();
    symbolDispose9 = Symbol.dispose || /* @__PURE__ */ Symbol.for("dispose");
    unsupported3 = () => {
      throw "not-supported";
    };
    InMemoryTcpClient2 = class {
      constructor() {
        __privateAdd(this, _toServer2, []);
        __privateAdd(this, _fromServer2, []);
      }
      write(bytes) {
        __privateGet(this, _toServer2).push(new Uint8Array(bytes));
      }
      read(length = 4096n) {
        return takeBytes2(__privateGet(this, _fromServer2), length);
      }
      _serverStreams() {
        return [
          inputStreamCreate2({ blockingRead: (length) => takeBytes2(__privateGet(this, _toServer2), length) }),
          outputStreamCreate2({
            write: (bytes) => __privateGet(this, _fromServer2).push(new Uint8Array(bytes))
          })
        ];
      }
    };
    _toServer2 = new WeakMap();
    _fromServer2 = new WeakMap();
    InMemoryTcpSockets2 = class {
      constructor() {
        __privateAdd(this, _pending2, /* @__PURE__ */ new Map());
        __publicField(this, "tcp");
        __publicField(this, "tcpCreateSocket");
        var _family, _localAddress, _remoteAddress, _listening;
        const pending = __privateGet(this, _pending2);
        const _TcpSocket2 = class _TcpSocket2 extends WasiResource2 {
          constructor(family) {
            super();
            __privateAdd(this, _family);
            __privateAdd(this, _localAddress);
            __privateAdd(this, _remoteAddress);
            __privateAdd(this, _listening, false);
            __publicField(this, "startConnect", unsupported3);
            __publicField(this, "finishConnect", unsupported3);
            __publicField(this, "setListenBacklogSize", unsupported3);
            __publicField(this, "keepAliveEnabled", unsupported3);
            __publicField(this, "setKeepAliveEnabled", unsupported3);
            __publicField(this, "keepAliveIdleTime", unsupported3);
            __publicField(this, "setKeepAliveIdleTime", unsupported3);
            __publicField(this, "keepAliveInterval", unsupported3);
            __publicField(this, "setKeepAliveInterval", unsupported3);
            __publicField(this, "keepAliveCount", unsupported3);
            __publicField(this, "setKeepAliveCount", unsupported3);
            __publicField(this, "hopLimit", unsupported3);
            __publicField(this, "setHopLimit", unsupported3);
            __publicField(this, "receiveBufferSize", unsupported3);
            __publicField(this, "setReceiveBufferSize", unsupported3);
            __publicField(this, "sendBufferSize", unsupported3);
            __publicField(this, "setSendBufferSize", unsupported3);
            __privateSet(this, _family, family);
          }
          startBind(_network, localAddress) {
            __privateSet(this, _localAddress, localAddress);
          }
          finishBind() {
            if (!__privateGet(this, _localAddress)) {
              throw "not-in-progress";
            }
          }
          startListen() {
            if (!__privateGet(this, _localAddress)) {
              throw "invalid-state";
            }
          }
          finishListen() {
            __privateSet(this, _listening, true);
          }
          accept() {
            if (!__privateGet(this, _listening) || !__privateGet(this, _localAddress)) {
              throw "invalid-state";
            }
            const client = pending.get(addressKey2(__privateGet(this, _localAddress)))?.shift();
            if (!client) {
              throw "would-block";
            }
            const connected = new _TcpSocket2(__privateGet(this, _family));
            __privateSet(connected, _localAddress, __privateGet(this, _localAddress));
            const [input, output] = client._serverStreams();
            return [connected, input, output];
          }
          localAddress() {
            if (!__privateGet(this, _localAddress)) {
              throw "invalid-state";
            }
            return __privateGet(this, _localAddress);
          }
          remoteAddress() {
            if (!__privateGet(this, _remoteAddress)) {
              throw "invalid-state";
            }
            return __privateGet(this, _remoteAddress);
          }
          isListening() {
            return __privateGet(this, _listening);
          }
          addressFamily() {
            return __privateGet(this, _family);
          }
          subscribe() {
            return pollableCreate2();
          }
          shutdown() {
          }
          [symbolDispose9]() {
          }
        };
        _family = new WeakMap();
        _localAddress = new WeakMap();
        _remoteAddress = new WeakMap();
        _listening = new WeakMap();
        let TcpSocket4 = _TcpSocket2;
        this.tcp = { TcpSocket: TcpSocket4 };
        this.tcpCreateSocket = {
          createTcpSocket: (family) => new TcpSocket4(family)
        };
      }
      connect(serverAddress) {
        const client = new InMemoryTcpClient2();
        const key = addressKey2(serverAddress);
        const clients = __privateGet(this, _pending2).get(key);
        if (clients) {
          clients.push(client);
        } else {
          __privateGet(this, _pending2).set(key, [client]);
        }
        return client;
      }
    };
    _pending2 = new WeakMap();
    InMemoryUdpClient2 = class {
      constructor(send2) {
        __privateAdd(this, _send2);
        __privateAdd(this, _received2, []);
        __privateSet(this, _send2, send2);
      }
      send(bytes, serverAddress) {
        __privateGet(this, _send2).call(this, bytes, serverAddress);
      }
      read() {
        return takeBytes2(__privateGet(this, _received2), 65535n);
      }
      _receive(bytes) {
        __privateGet(this, _received2).push(new Uint8Array(bytes));
      }
    };
    _send2 = new WeakMap();
    _received2 = new WeakMap();
    InMemoryUdpSockets2 = class {
      constructor() {
        __privateAdd(this, _datagrams2, /* @__PURE__ */ new Map());
        __privateAdd(this, _clients2, /* @__PURE__ */ new Map());
        __publicField(this, "udp");
        __publicField(this, "udpCreateSocket");
        var _permit3, _family, _localAddress, _remoteAddress;
        const datagrams = __privateGet(this, _datagrams2);
        const clients = __privateGet(this, _clients2);
        class IncomingDatagramStream3 extends WasiResource2 {
          constructor(queue) {
            super();
            __publicField(this, "queue");
            this.queue = queue;
          }
          receive(maxResults) {
            return this.queue.splice(0, checkedU64AsNumber2(maxResults, "max results"));
          }
          subscribe() {
            return pollableCreate2();
          }
          [symbolDispose9]() {
          }
        }
        class OutgoingDatagramStream3 extends WasiResource2 {
          constructor(remoteAddress) {
            super();
            __publicField(this, "remoteAddress");
            __privateAdd(this, _permit3, 0);
            this.remoteAddress = remoteAddress;
          }
          checkSend() {
            __privateSet(this, _permit3, 1024);
            return 1024n;
          }
          send(outgoing) {
            if (outgoing.length > __privateGet(this, _permit3)) {
              throw new TypeError("datagram count exceeds the permit returned by checkSend");
            }
            __privateSet(this, _permit3, __privateGet(this, _permit3) - outgoing.length);
            for (const datagram of outgoing) {
              const destination = datagram.remoteAddress ?? this.remoteAddress;
              if (!destination) {
                throw "invalid-argument";
              }
              const client = clients.get(addressKey2(destination));
              if (!client) {
                throw "remote-unreachable";
              }
              client._receive(datagram.data);
            }
            return BigInt(outgoing.length);
          }
          subscribe() {
            return pollableCreate2();
          }
          [symbolDispose9]() {
          }
        }
        _permit3 = new WeakMap();
        class UdpSocket4 extends WasiResource2 {
          constructor(family) {
            super();
            __privateAdd(this, _family);
            __privateAdd(this, _localAddress);
            __privateAdd(this, _remoteAddress);
            __publicField(this, "unicastHopLimit", unsupported3);
            __publicField(this, "setUnicastHopLimit", unsupported3);
            __publicField(this, "receiveBufferSize", unsupported3);
            __publicField(this, "setReceiveBufferSize", unsupported3);
            __publicField(this, "sendBufferSize", unsupported3);
            __publicField(this, "setSendBufferSize", unsupported3);
            __privateSet(this, _family, family);
          }
          startBind(_network, localAddress) {
            __privateSet(this, _localAddress, localAddress);
          }
          finishBind() {
            if (!__privateGet(this, _localAddress)) {
              throw "not-in-progress";
            }
          }
          stream(remoteAddress) {
            if (!__privateGet(this, _localAddress)) {
              throw "invalid-state";
            }
            __privateSet(this, _remoteAddress, remoteAddress);
            const key = addressKey2(__privateGet(this, _localAddress));
            let queue = datagrams.get(key);
            if (!queue) {
              queue = [];
              datagrams.set(key, queue);
            }
            return [
              new IncomingDatagramStream3(queue),
              new OutgoingDatagramStream3(remoteAddress)
            ];
          }
          localAddress() {
            if (!__privateGet(this, _localAddress)) {
              throw "invalid-state";
            }
            return __privateGet(this, _localAddress);
          }
          remoteAddress() {
            return __privateGet(this, _remoteAddress);
          }
          addressFamily() {
            return __privateGet(this, _family);
          }
          subscribe() {
            return pollableCreate2();
          }
          [symbolDispose9]() {
          }
        }
        _family = new WeakMap();
        _localAddress = new WeakMap();
        _remoteAddress = new WeakMap();
        this.udp = {
          IncomingDatagramStream: IncomingDatagramStream3,
          OutgoingDatagramStream: OutgoingDatagramStream3,
          UdpSocket: UdpSocket4
        };
        this.udpCreateSocket = {
          createUdpSocket: (family) => new UdpSocket4(family)
        };
      }
      createClient(localAddress) {
        const client = new InMemoryUdpClient2((bytes, serverAddress) => {
          const key = addressKey2(serverAddress);
          const queue = __privateGet(this, _datagrams2).get(key);
          const incoming = { data: new Uint8Array(bytes), remoteAddress: localAddress };
          if (queue) {
            queue.push(incoming);
          } else {
            __privateGet(this, _datagrams2).set(key, [incoming]);
          }
        });
        __privateGet(this, _clients2).set(addressKey2(localAddress), client);
        return client;
      }
    };
    _datagrams2 = new WeakMap();
    _clients2 = new WeakMap();
  }
});

// ../../jco/packages/preview2-shim/dist/browser/sockets.js
var sockets_exports3 = {};
__export(sockets_exports3, {
  InMemoryTcpClient: () => InMemoryTcpClient2,
  InMemoryTcpSockets: () => InMemoryTcpSockets2,
  InMemoryUdpClient: () => InMemoryUdpClient2,
  InMemoryUdpSockets: () => InMemoryUdpSockets2,
  instanceNetwork: () => instanceNetwork2,
  ipNameLookup: () => ipNameLookup2,
  network: () => network2,
  tcp: () => tcp2,
  tcpCreateSocket: () => tcpCreateSocket2,
  udp: () => udp2,
  udpCreateSocket: () => udpCreateSocket2
});
var unsupported4, Network2, defaultNetwork2, instanceNetwork2, network2, ResolveAddressStream2, ipNameLookup2, TcpSocket3, tcpCreateSocket2, tcp2, IncomingDatagramStream2, OutgoingDatagramStream2, UdpSocket3, udpCreateSocket2, udp2;
var init_sockets3 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/sockets.js"() {
    "use strict";
    init_network_error_code2();
    init_resource2();
    init_in_memory_sockets2();
    unsupported4 = () => {
      throw "not-supported";
    };
    Network2 = class extends WasiResource2 {
    };
    defaultNetwork2 = new Network2();
    instanceNetwork2 = {
      instanceNetwork: () => defaultNetwork2
    };
    network2 = { Network: Network2, networkErrorCode: networkErrorCode2 };
    ResolveAddressStream2 = class extends WasiResource2 {
      constructor() {
        super(...arguments);
        __publicField(this, "resolveNextAddress", unsupported4);
        __publicField(this, "subscribe", unsupported4);
      }
    };
    ipNameLookup2 = {
      ResolveAddressStream: ResolveAddressStream2,
      resolveAddresses: unsupported4
    };
    TcpSocket3 = class extends WasiResource2 {
      constructor() {
        super(...arguments);
        __publicField(this, "startBind", unsupported4);
        __publicField(this, "finishBind", unsupported4);
        __publicField(this, "startConnect", unsupported4);
        __publicField(this, "finishConnect", unsupported4);
        __publicField(this, "startListen", unsupported4);
        __publicField(this, "finishListen", unsupported4);
        __publicField(this, "accept", unsupported4);
        __publicField(this, "localAddress", unsupported4);
        __publicField(this, "remoteAddress", unsupported4);
        __publicField(this, "isListening", unsupported4);
        __publicField(this, "addressFamily", unsupported4);
        __publicField(this, "setListenBacklogSize", unsupported4);
        __publicField(this, "keepAliveEnabled", unsupported4);
        __publicField(this, "setKeepAliveEnabled", unsupported4);
        __publicField(this, "keepAliveIdleTime", unsupported4);
        __publicField(this, "setKeepAliveIdleTime", unsupported4);
        __publicField(this, "keepAliveInterval", unsupported4);
        __publicField(this, "setKeepAliveInterval", unsupported4);
        __publicField(this, "keepAliveCount", unsupported4);
        __publicField(this, "setKeepAliveCount", unsupported4);
        __publicField(this, "hopLimit", unsupported4);
        __publicField(this, "setHopLimit", unsupported4);
        __publicField(this, "receiveBufferSize", unsupported4);
        __publicField(this, "setReceiveBufferSize", unsupported4);
        __publicField(this, "sendBufferSize", unsupported4);
        __publicField(this, "setSendBufferSize", unsupported4);
        __publicField(this, "subscribe", unsupported4);
        __publicField(this, "shutdown", unsupported4);
      }
    };
    tcpCreateSocket2 = {
      createTcpSocket: unsupported4
    };
    tcp2 = { TcpSocket: TcpSocket3 };
    IncomingDatagramStream2 = class extends WasiResource2 {
      constructor() {
        super(...arguments);
        __publicField(this, "receive", unsupported4);
        __publicField(this, "subscribe", unsupported4);
      }
    };
    OutgoingDatagramStream2 = class extends WasiResource2 {
      constructor() {
        super(...arguments);
        __publicField(this, "checkSend", unsupported4);
        __publicField(this, "send", unsupported4);
        __publicField(this, "subscribe", unsupported4);
      }
    };
    UdpSocket3 = class extends WasiResource2 {
      constructor() {
        super(...arguments);
        __publicField(this, "startBind", unsupported4);
        __publicField(this, "finishBind", unsupported4);
        __publicField(this, "stream", unsupported4);
        __publicField(this, "localAddress", unsupported4);
        __publicField(this, "remoteAddress", unsupported4);
        __publicField(this, "addressFamily", unsupported4);
        __publicField(this, "unicastHopLimit", unsupported4);
        __publicField(this, "setUnicastHopLimit", unsupported4);
        __publicField(this, "receiveBufferSize", unsupported4);
        __publicField(this, "setReceiveBufferSize", unsupported4);
        __publicField(this, "sendBufferSize", unsupported4);
        __publicField(this, "setSendBufferSize", unsupported4);
        __publicField(this, "subscribe", unsupported4);
      }
    };
    udpCreateSocket2 = {
      createUdpSocket: unsupported4
    };
    udp2 = {
      IncomingDatagramStream: IncomingDatagramStream2,
      OutgoingDatagramStream: OutgoingDatagramStream2,
      UdpSocket: UdpSocket3
    };
  }
});

// ../../jco/packages/preview2-shim/dist/browser/index.js
var init_browser2 = __esm({
  "../../jco/packages/preview2-shim/dist/browser/index.js"() {
    init_cli3();
    init_clocks3();
    init_filesystem3();
    init_http3();
    init_io2();
    init_random4();
    init_sockets3();
  }
});

// src/common/preview3/asyncDirectoryFilesystem.ts
function bytesEqual(a, b) {
  if (a.length !== b.length) {
    return false;
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return false;
    }
  }
  return true;
}
async function limitedReadFile(handle2, name) {
  while (activeReads >= MAX_CONCURRENT_READS) {
    await new Promise((resolve) => readWaiters.push(resolve));
  }
  activeReads++;
  try {
    return await handle2.readFile(name);
  } finally {
    activeReads--;
    readWaiters.shift()?.();
  }
}
function toBytes(source) {
  if (source === void 0) {
    return new Uint8Array();
  }
  return typeof source === "string" ? new TextEncoder().encode(source) : source;
}
async function loadAsyncDirectoryCapability(handle2) {
  const { dir, snapshot } = await readEntries3(handle2);
  return { handle: handle2, data: { dir }, snapshot };
}
async function readEntries3(handle2) {
  const dir = /* @__PURE__ */ Object.create(null);
  const snapshot = /* @__PURE__ */ new Map();
  const entries = await handle2.list();
  const loaded = await Promise.all(entries.map(async (entry) => {
    if (entry.isDirectory) {
      const child2 = await readEntries3(handle2.getDirectory(entry.name));
      return { name: entry.name, data: { dir: child2.dir }, snap: { dir: child2.snapshot } };
    }
    let bytes;
    try {
      bytes = await limitedReadFile(handle2, entry.name);
    } catch {
      return void 0;
    }
    return { name: entry.name, data: { source: bytes }, snap: { bytes: bytes.slice() } };
  }));
  for (const item of loaded) {
    if (item === void 0) {
      continue;
    }
    const { name, data, snap } = item;
    dir[name] = data;
    snapshot.set(name, snap);
  }
  return { dir, snapshot };
}
function snapshotFromDir(dir) {
  const snapshot = /* @__PURE__ */ new Map();
  for (const [name, entry] of Object.entries(dir)) {
    if (entry.symlink !== void 0) {
      continue;
    }
    snapshot.set(name, entry.dir !== void 0 ? { dir: snapshotFromDir(entry.dir) } : { bytes: toBytes(entry.source).slice() });
  }
  return snapshot;
}
async function writeAsyncDirectoryTreeContent(handle2, data, snapshot = /* @__PURE__ */ new Map()) {
  const dir = data.dir ?? {};
  const replacements = [];
  await writeNewEntries(handle2, dir, snapshot, replacements);
  const installReplacements = async () => {
    for (const replacement of replacements) {
      await replacement.apply();
    }
  };
  const removeOrphans = () => removeOrphanedEntries(handle2, dir, snapshot);
  return {
    installReplacements,
    removeOrphans,
    commit: async () => {
      await installReplacements();
      await removeOrphans();
    }
  };
}
async function writeAsyncDirectoryTree(handle2, data, snapshot = /* @__PURE__ */ new Map()) {
  const plan = await writeAsyncDirectoryTreeContent(handle2, data, snapshot);
  await plan.commit();
}
async function removeSnapshotted(handle2, name, previous) {
  if (previous !== void 0 && "dir" in previous) {
    const child2 = handle2.getDirectory(name);
    for (const [childName, childPrevious] of previous.dir) {
      await removeSnapshotted(child2, childName, childPrevious);
    }
  }
  await handle2.remove(name, { recursive: false });
}
function stagingName(name) {
  return `${name}.vscode-wasm-staging-${Math.random().toString(36).slice(2)}`;
}
async function writeNewEntries(handle2, dir, snapshot, replacements) {
  for (const [name, entry] of Object.entries(dir)) {
    if (entry.symlink !== void 0) {
      continue;
    }
    const previous = snapshot.get(name);
    if (entry.dir) {
      const previousDir = previous !== void 0 && "dir" in previous ? previous.dir : void 0;
      if (previous !== void 0 && previousDir === void 0) {
        const staging = stagingName(name);
        await writeNewEntries(await handle2.getOrCreateDirectory(staging), entry.dir, /* @__PURE__ */ new Map(), replacements);
        replacements.push({
          apply: async () => {
            const backup = stagingName(name);
            await handle2.writeFile(backup, await handle2.readFile(name));
            await handle2.remove(name, { recursive: false });
            await copyDirectoryContents(await handle2.getDirectory(staging), await handle2.getOrCreateDirectory(name));
            await handle2.remove(backup, { recursive: false });
            await handle2.remove(staging, { recursive: true });
          }
        });
        continue;
      }
      await writeNewEntries(await handle2.getOrCreateDirectory(name), entry.dir, previousDir ?? /* @__PURE__ */ new Map(), replacements);
      continue;
    }
    const bytes = toBytes(entry.source);
    if (previous !== void 0 && "bytes" in previous) {
      if (bytesEqual(previous.bytes, bytes)) {
        continue;
      }
    } else if (previous !== void 0) {
      const staging = stagingName(name);
      await handle2.writeFile(staging, bytes);
      replacements.push({
        apply: async () => {
          const backup = stagingName(name);
          await copyDirectoryContents(handle2.getDirectory(name), await handle2.getOrCreateDirectory(backup));
          await removeSnapshotted(handle2, name, previous);
          await handle2.writeFile(name, bytes);
          await handle2.remove(backup, { recursive: true });
          await handle2.remove(staging, { recursive: false });
        }
      });
      continue;
    }
    await handle2.writeFile(name, bytes);
  }
}
async function copyDirectoryContents(from, to) {
  for (const entry of await from.list()) {
    if (entry.isDirectory) {
      await copyDirectoryContents(await from.getDirectory(entry.name), await to.getOrCreateDirectory(entry.name));
    } else {
      await to.writeFile(entry.name, await from.readFile(entry.name));
    }
  }
}
async function removeOrphanedEntries(handle2, dir, snapshot) {
  for (const [name, previous] of snapshot) {
    if (!Object.prototype.hasOwnProperty.call(dir, name)) {
      await removeSnapshotted(handle2, name, previous);
    } else if ("dir" in previous && dir[name].dir !== void 0) {
      await removeOrphanedEntries(await handle2.getDirectory(name), dir[name].dir, previous.dir);
    }
  }
}
var MAX_CONCURRENT_READS, activeReads, readWaiters, InMemoryDirectoryHandle, _inMemory3, _roots3, AsyncDirectoryFilesystemAdapter;
var init_asyncDirectoryFilesystem = __esm({
  "src/common/preview3/asyncDirectoryFilesystem.ts"() {
    "use strict";
    init_filesystem3();
    MAX_CONCURRENT_READS = 32;
    activeReads = 0;
    readWaiters = [];
    InMemoryDirectoryHandle = class _InMemoryDirectoryHandle {
      constructor() {
        __publicField(this, "files", /* @__PURE__ */ new Map());
        __publicField(this, "directories", /* @__PURE__ */ new Map());
      }
      async list() {
        return [
          ...[...this.files.keys()].map((name) => ({ name, isDirectory: false })),
          ...[...this.directories.keys()].map((name) => ({ name, isDirectory: true }))
        ];
      }
      getDirectory(name) {
        const directory = this.directories.get(name);
        if (directory === void 0) {
          throw new Error(`No such directory: ${name}`);
        }
        return directory;
      }
      async readFile(name) {
        const file = this.files.get(name);
        if (file === void 0) {
          throw new Error(`No such file: ${name}`);
        }
        return file.slice();
      }
      async writeFile(name, content) {
        if (this.directories.has(name)) {
          throw new Error(`Is a directory: ${name}`);
        }
        this.files.set(name, content.slice());
      }
      async getOrCreateDirectory(name) {
        if (this.files.has(name)) {
          throw new Error(`Not a directory: ${name}`);
        }
        let directory = this.directories.get(name);
        if (directory === void 0) {
          directory = new _InMemoryDirectoryHandle();
          this.directories.set(name, directory);
        }
        return directory;
      }
      async remove(name, options) {
        const directory = this.directories.get(name);
        if (directory !== void 0 && !options.recursive && (directory.files.size > 0 || directory.directories.size > 0)) {
          throw new Error(`Directory not empty: ${name}`);
        }
        this.files.delete(name);
        this.directories.delete(name);
      }
    };
    AsyncDirectoryFilesystemAdapter = class {
      constructor() {
        __privateAdd(this, _inMemory3, new InMemoryFilesystemAdapter2());
        __privateAdd(this, _roots3, []);
      }
      getRoot(capability) {
        __privateGet(this, _roots3).push(capability);
        return __privateGet(this, _inMemory3).getRoot(capability.data);
      }
      /** Persist every loaded root back to its host directory. */
      async flush() {
        const roots = __privateGet(this, _roots3).splice(0);
        const writes = await Promise.allSettled(roots.map((root) => writeAsyncDirectoryTreeContent(root.handle, root.data, root.snapshot)));
        const writeFailure = writes.find((result) => result.status === "rejected");
        if (writeFailure !== void 0) {
          throw writeFailure.reason;
        }
        const plans = writes.map((result) => result.value);
        const installs = await Promise.allSettled(plans.map((plan) => plan.installReplacements()));
        const installFailure = installs.find((result) => result.status === "rejected");
        if (installFailure !== void 0) {
          throw installFailure.reason;
        }
        const removals = await Promise.allSettled(plans.map((plan) => plan.removeOrphans()));
        const removalFailure = removals.find((result) => result.status === "rejected");
        if (removalFailure !== void 0) {
          throw removalFailure.reason;
        }
        for (const root of roots) {
          root.snapshot = snapshotFromDir(root.data.dir ?? {});
        }
      }
      async dispose() {
        await this.flush();
      }
    };
    _inMemory3 = new WeakMap();
    _roots3 = new WeakMap();
  }
});

// src/common/preview3/deviceDriverFilesystemAdapter.ts
function inheritingRights(parentFd) {
  return parentFd.rights_inheriting ?? ALL_RIGHTS;
}
function fsError(tag) {
  throw tag;
}
function unsupported5() {
  return fsError("unsupported");
}
function translateDriverError(error2) {
  if (typeof error2 === "string") {
    return fsError(error2);
  }
  if (typeof error2 === "object" && error2 !== null && "errno" in error2 && typeof error2.errno === "number") {
    return fsError(ERRNO_TO_FS_ERROR[error2.errno] ?? "io");
  }
  return fsError("io");
}
function typeTag(isDirectory) {
  return isDirectory ? "directory" : "regular-file";
}
function newFilestat() {
  return { dev: 0n, ino: 0n, filetype: 0, nlink: 0n, size: 0n, atim: 0n, mtim: 0n, ctim: 0n };
}
function syntheticInodeOf(node) {
  let inode6 = syntheticInodes.get(node);
  if (inode6 === void 0) {
    inode6 = nextSyntheticInode++;
    syntheticInodes.set(node, inode6);
  }
  return inode6;
}
async function walk(driver, fdProvider, dirFd, node) {
  const entries = (await driver.fd_readdir(dirFd)).filter((entry) => entry.d_name !== "." && entry.d_name !== "..");
  for (let i = 0; i < entries.length; i += WALK_BATCH) {
    await Promise.all(entries.slice(i, i + WALK_BATCH).map(async (entry) => {
      const isDirectory = entry.d_type === FILETYPE_DIRECTORY;
      const child2 = { name: entry.d_name, isDirectory, parent: node, size: 0n, ...isDirectory ? { children: /* @__PURE__ */ new Map() } : {} };
      node.children.set(entry.d_name, child2);
      try {
        if (isDirectory) {
          const rights12 = inheritingRights(dirFd) & READ_TRAVERSAL_RIGHTS;
          const childFd = await driver.path_open(dirFd, 0, entry.d_name, OFLAGS_DIRECTORY, rights12, rights12, FDFLAGS_NONE, fdProvider);
          child2.deviceId = childFd.deviceId ?? node.deviceId;
          try {
            await walk(driver, fdProvider, childFd, child2);
          } finally {
            await driver.fd_close(childFd);
          }
        } else {
          child2.deviceId = node.deviceId;
          const stat2 = newFilestat();
          await driver.path_filestat_get(dirFd, LOOKUPFLAGS_SYMLINK_FOLLOW, entry.d_name, stat2);
          child2.size = stat2.size;
          child2.mtimeNs = stat2.mtim;
        }
      } catch (error2) {
        child2.error = error2;
      }
    }));
  }
}
async function loadDeviceDriverCapability(driver) {
  const fdProvider = new SimpleFdProvider();
  const rootFd = await driver.fd_create_prestat_fd(fdProvider.next());
  const root = { name: "", isDirectory: true, children: /* @__PURE__ */ new Map(), size: 0n, fd: rootFd, deviceId: rootFd.deviceId };
  await walk(driver, fdProvider, rootFd, root);
  return { driver, fdProvider, root };
}
function splitPath(path) {
  if (path.startsWith("/")) {
    throw fsError("not-permitted");
  }
  return path.split("/").filter((segment) => segment !== "" && segment !== ".");
}
function resolveSteps(start, segments) {
  let node = start;
  let depth = 0;
  for (const segment of segments) {
    if (segment === "..") {
      if (depth === 0) {
        throw fsError("not-permitted");
      }
      node = node.parent;
      depth--;
    } else {
      if (node.children === void 0) {
        throw fsError("not-directory");
      }
      const child2 = node.children.get(segment);
      if (child2 === void 0) {
        throw fsError("no-entry");
      }
      node = child2;
      depth++;
    }
  }
  return node;
}
function detachSubtreeFds(session, node, detached) {
  const fd11 = session.detachFd(node);
  if (fd11 !== void 0) {
    detached.push(fd11);
  }
  if (node.children !== void 0) {
    for (const child2 of node.children.values()) {
      detachSubtreeFds(session, child2, detached);
    }
  }
}
function resolveNode(start, path) {
  return resolveSteps(start, splitPath(path));
}
function resolveParent(start, path) {
  const segments = splitPath(path);
  const name = segments.pop();
  if (name === "..") {
    return { parent: resolveSteps(start, segments.concat(name)), name: void 0 };
  }
  const parent = resolveSteps(start, segments);
  if (parent.children === void 0) {
    throw fsError("not-directory");
  }
  return { parent, name };
}
var FILETYPE_DIRECTORY, OFLAGS_CREAT, OFLAGS_DIRECTORY, OFLAGS_EXCL, ALL_RIGHTS, READ_TRAVERSAL_RIGHTS, READ_ONLY_RIGHTS, LOOKUPFLAGS_SYMLINK_FOLLOW, FDFLAGS_NONE, MAX_READ_CHUNK, WALK_BATCH, _counter, SimpleFdProvider, ERRNO_TO_FS_ERROR, syntheticInodes, nextSyntheticInode, _opened, _chain, _failed, Session, FULL_ACCESS, _session, _node, _flags3, _DeviceDriverDescriptor_instances, writeStream_fn, statOf_fn, openExisting_fn, truncate_fn, setTimesOf_fn, metadataHashOf_fn, _DeviceDriverDescriptor, DeviceDriverDescriptor, _sessions, DeviceDriverFilesystemAdapter;
var init_deviceDriverFilesystemAdapter = __esm({
  "src/common/preview3/deviceDriverFilesystemAdapter.ts"() {
    "use strict";
    FILETYPE_DIRECTORY = 3;
    OFLAGS_CREAT = 1 << 0;
    OFLAGS_DIRECTORY = 1 << 1;
    OFLAGS_EXCL = 1 << 2;
    ALL_RIGHTS = ~0n;
    READ_TRAVERSAL_RIGHTS = 1n << 13n | 1n << 14n | 1n << 18n;
    READ_ONLY_RIGHTS = READ_TRAVERSAL_RIGHTS | 1n << 1n | 1n << 2n | 1n << 21n;
    LOOKUPFLAGS_SYMLINK_FOLLOW = 1;
    FDFLAGS_NONE = 0;
    MAX_READ_CHUNK = 1n << 20n;
    WALK_BATCH = 32;
    SimpleFdProvider = class {
      constructor() {
        __privateAdd(this, _counter, 3);
      }
      next() {
        return __privateWrapper(this, _counter)._++;
      }
    };
    _counter = new WeakMap();
    ERRNO_TO_FS_ERROR = {
      2: "access",
      // acces
      8: "bad-descriptor",
      // badf
      20: "exist",
      28: "invalid",
      // inval
      29: "io",
      31: "is-directory",
      // isdir
      44: "no-entry",
      // noent
      52: "unsupported",
      // nosys
      54: "not-directory",
      // notdir
      55: "not-empty",
      // notempty
      63: "not-permitted",
      // perm
      75: "cross-device"
      // xdev
    };
    syntheticInodes = /* @__PURE__ */ new WeakMap();
    nextSyntheticInode = 1n;
    Session = class {
      constructor(capability) {
        __publicField(this, "driver");
        __publicField(this, "fdProvider");
        __publicField(this, "root");
        __publicField(this, "errors", []);
        // Tracks nodes, not fds: closing must also clear `node.fd`/`node.opening`, since the
        // capability's tree outlives this session when the same capability is reused by a
        // later one (see `finish()`).
        __privateAdd(this, _opened, []);
        __privateAdd(this, _chain, Promise.resolve());
        __privateAdd(this, _failed, false);
        this.driver = capability.driver;
        this.fdProvider = capability.fdProvider;
        this.root = capability.root;
      }
      /** Runs `operation` after all previously queued mutations - but never after one of them has
       * already failed: a queued write failing (e.g. disk full) must stop a dependent mutation
       * queued right after it (e.g. the source deletion of a cross-mount `mv`'s copy-then-delete
       * fallback) from running as if nothing happened. */
      enqueue(operation) {
        const result = __privateGet(this, _chain).then(operation);
        __privateSet(this, _chain, result.then(() => void 0, (error2) => {
          if (!__privateGet(this, _failed)) {
            __privateSet(this, _failed, true);
            this.errors.push(error2);
          }
          throw error2;
        }));
        __privateGet(this, _chain).catch(() => void 0);
        result.catch(() => void 0);
        return result;
      }
      ensureFd(node) {
        if (node.error !== void 0) {
          try {
            translateDriverError(node.error);
          } catch (error2) {
            return Promise.reject(error2);
          }
        }
        if (node.fd !== void 0) {
          return Promise.resolve(node.fd);
        }
        if (node.opening === void 0) {
          const parent = node.parent;
          const name = node.name;
          const oflags8 = node.isDirectory ? OFLAGS_DIRECTORY : 0;
          const renamed = node.renamed;
          node.opening = (async () => {
            if (node.created !== void 0) {
              await node.created;
            }
            if (renamed !== void 0) {
              await renamed;
            }
            if (node.fd !== void 0) {
              return node.fd;
            }
            const parentFd = await this.ensureFd(parent);
            const rights12 = inheritingRights(parentFd);
            try {
              const fd11 = await this.driver.path_open(parentFd, 0, name, oflags8, rights12, rights12, FDFLAGS_NONE, this.fdProvider);
              node.fd = fd11;
              __privateGet(this, _opened).push(node);
              return fd11;
            } catch (error2) {
              const readOnly = rights12 & READ_ONLY_RIGHTS;
              if (readOnly === rights12) {
                throw error2;
              }
              const fd11 = await this.driver.path_open(parentFd, 0, name, oflags8, readOnly, readOnly, FDFLAGS_NONE, this.fdProvider);
              node.fd = fd11;
              __privateGet(this, _opened).push(node);
              return fd11;
            }
          })();
        }
        return node.opening;
      }
      adoptFd(node, fd11) {
        node.fd = fd11;
        __privateGet(this, _opened).push(node);
      }
      /** Forgets `node`'s already-open fd, if it has one, synchronously - so that any operation
       * the guest issues right after `renameAt` (possibly before the rename's own queued host call
       * has even run) reopens it fresh instead of reusing a descriptor the rename is about to
       * orphan. Returns the forgotten fd, if any, for the caller to close once the rename has
       * actually happened on the host (closing it any earlier could race the host rename's own
       * read of the node it's moving). */
      detachFd(node) {
        const fd11 = node.fd;
        if (fd11 === void 0) {
          return void 0;
        }
        node.fd = void 0;
        node.opening = void 0;
        const index = __privateGet(this, _opened).indexOf(node);
        if (index !== -1) {
          __privateGet(this, _opened).splice(index, 1);
        }
        return fd11;
      }
      async finish() {
        try {
          await __privateGet(this, _chain);
        } catch {
        }
        for (const node of __privateGet(this, _opened).splice(0)) {
          try {
            await this.driver.fd_close(node.fd);
          } catch (error2) {
            this.errors.push(error2);
          } finally {
            node.fd = void 0;
            node.opening = void 0;
          }
        }
      }
    };
    _opened = new WeakMap();
    _chain = new WeakMap();
    _failed = new WeakMap();
    FULL_ACCESS = { read: true, write: true, mutateDirectory: true };
    _DeviceDriverDescriptor = class _DeviceDriverDescriptor {
      constructor(session, node, flags = FULL_ACCESS) {
        __privateAdd(this, _DeviceDriverDescriptor_instances);
        __privateAdd(this, _session);
        __privateAdd(this, _node);
        __privateAdd(this, _flags3);
        __privateSet(this, _session, session);
        __privateSet(this, _node, node);
        __privateSet(this, _flags3, flags);
      }
      readViaStream(offset) {
        if (!__privateGet(this, _flags3).read) {
          throw fsError("not-permitted");
        }
        let position = offset;
        const session = __privateGet(this, _session);
        const node = __privateGet(this, _node);
        return {
          async blockingRead(len) {
            await session.enqueue(async () => {
            });
            const fd11 = await session.ensureFd(node);
            const buffer = new Uint8Array(Number(len > MAX_READ_CHUNK ? MAX_READ_CHUNK : len));
            const read = await session.driver.fd_pread(fd11, position, [buffer]);
            position += BigInt(read);
            if (read === 0) {
              throw { tag: "closed" };
            }
            return buffer.subarray(0, read);
          }
        };
      }
      writeViaStream(offset) {
        if (!__privateGet(this, _flags3).write) {
          throw fsError("not-permitted");
        }
        let position = offset;
        return __privateMethod(this, _DeviceDriverDescriptor_instances, writeStream_fn).call(this, __privateGet(this, _node), (length) => {
          const at = position;
          position += length;
          return at;
        });
      }
      appendViaStream() {
        if (!__privateGet(this, _flags3).write) {
          throw fsError("not-permitted");
        }
        return __privateMethod(this, _DeviceDriverDescriptor_instances, writeStream_fn).call(this, __privateGet(this, _node), "append");
      }
      getType() {
        return typeTag(__privateGet(this, _node).isDirectory);
      }
      stat() {
        return __privateMethod(this, _DeviceDriverDescriptor_instances, statOf_fn).call(this, __privateGet(this, _node));
      }
      statAt(_pathFlags, path) {
        return __privateMethod(this, _DeviceDriverDescriptor_instances, statOf_fn).call(this, resolveNode(__privateGet(this, _node), path));
      }
      readDirectory() {
        if (!__privateGet(this, _node).children) {
          throw fsError("not-directory");
        }
        const iterator = __privateGet(this, _node).children.entries();
        return {
          readDirectoryEntry() {
            const next = iterator.next();
            if (next.done) {
              return void 0;
            }
            const [name, node] = next.value;
            return { name, type: typeTag(node.isDirectory) };
          }
        };
      }
      openAt(_pathFlags, path, openFlags, flags) {
        const { parent, name } = resolveParent(__privateGet(this, _node), path);
        if (name === void 0) {
          if (openFlags.create) {
            throw fsError("exist");
          }
          return __privateMethod(this, _DeviceDriverDescriptor_instances, openExisting_fn).call(this, parent, openFlags, flags);
        }
        const existing = parent.children.get(name);
        if (existing !== void 0) {
          if (openFlags.create && openFlags.exclusive) {
            throw fsError("exist");
          }
          return __privateMethod(this, _DeviceDriverDescriptor_instances, openExisting_fn).call(this, existing, openFlags, flags);
        }
        if (!openFlags.create) {
          throw fsError("no-entry");
        }
        if (openFlags.directory) {
          throw fsError("invalid");
        }
        if (!__privateGet(this, _flags3).mutateDirectory) {
          throw fsError("read-only");
        }
        const session = __privateGet(this, _session);
        const child2 = { name, isDirectory: false, parent, size: 0n, deviceId: parent.deviceId };
        parent.children.set(name, child2);
        const exclusive = openFlags.exclusive === true;
        const parentFd = session.ensureFd(parent);
        child2.created = session.enqueue(async () => {
          const resolvedParentFd = await parentFd;
          const rights12 = inheritingRights(resolvedParentFd);
          const fd11 = await session.driver.path_open(resolvedParentFd, 0, name, OFLAGS_CREAT | (exclusive ? OFLAGS_EXCL : 0), rights12, rights12, FDFLAGS_NONE, session.fdProvider);
          session.adoptFd(child2, fd11);
        });
        return new _DeviceDriverDescriptor(session, child2, flags);
      }
      createDirectoryAt(path) {
        if (!__privateGet(this, _flags3).mutateDirectory) {
          throw fsError("read-only");
        }
        const { parent, name } = resolveParent(__privateGet(this, _node), path);
        if (name === void 0 || parent.children.has(name)) {
          throw fsError("exist");
        }
        const session = __privateGet(this, _session);
        const child2 = { name, isDirectory: true, parent, children: /* @__PURE__ */ new Map(), size: 0n, deviceId: parent.deviceId };
        parent.children.set(name, child2);
        const parentFd = session.ensureFd(parent);
        child2.created = session.enqueue(async () => {
          await session.driver.path_create_directory(await parentFd, name);
        });
      }
      unlinkFileAt(path) {
        if (!__privateGet(this, _flags3).mutateDirectory) {
          throw fsError("read-only");
        }
        const { parent, name } = resolveParent(__privateGet(this, _node), path);
        const child2 = name === void 0 ? void 0 : parent.children.get(name);
        if (name === void 0 || child2 === void 0) {
          throw fsError("no-entry");
        }
        if (child2.isDirectory) {
          throw fsError("is-directory");
        }
        parent.children.delete(name);
        const session = __privateGet(this, _session);
        const parentFd = session.ensureFd(parent);
        void session.enqueue(async () => {
          await session.driver.path_unlink_file(await parentFd, name);
        });
      }
      removeDirectoryAt(path) {
        if (!__privateGet(this, _flags3).mutateDirectory) {
          throw fsError("read-only");
        }
        const { parent, name } = resolveParent(__privateGet(this, _node), path);
        const child2 = name === void 0 ? void 0 : parent.children.get(name);
        if (name === void 0 || child2 === void 0) {
          throw fsError("no-entry");
        }
        if (!child2.isDirectory) {
          throw fsError("not-directory");
        }
        if (child2.children.size > 0) {
          throw fsError("not-empty");
        }
        parent.children.delete(name);
        const session = __privateGet(this, _session);
        const parentFd = session.ensureFd(parent);
        void session.enqueue(async () => {
          await session.driver.path_remove_directory(await parentFd, name);
        });
      }
      setSize(size) {
        if (__privateGet(this, _node).isDirectory) {
          throw fsError("is-directory");
        }
        if (!__privateGet(this, _flags3).write) {
          throw fsError("not-permitted");
        }
        __privateMethod(this, _DeviceDriverDescriptor_instances, truncate_fn).call(this, __privateGet(this, _node), size);
      }
      advise() {
      }
      syncData() {
      }
      getFlags() {
        return __privateGet(this, _flags3);
      }
      setTimes(dataAccessTimestamp, dataModificationTimestamp) {
        if (!__privateGet(this, _flags3).write) {
          throw fsError("not-permitted");
        }
        __privateMethod(this, _DeviceDriverDescriptor_instances, setTimesOf_fn).call(this, __privateGet(this, _node), dataAccessTimestamp, dataModificationTimestamp);
      }
      sync() {
      }
      setTimesAt(_pathFlags, path, dataAccessTimestamp, dataModificationTimestamp) {
        if (!__privateGet(this, _flags3).mutateDirectory) {
          throw fsError("read-only");
        }
        __privateMethod(this, _DeviceDriverDescriptor_instances, setTimesOf_fn).call(this, resolveNode(__privateGet(this, _node), path), dataAccessTimestamp, dataModificationTimestamp);
      }
      linkAt() {
        unsupported5();
      }
      renameAt(oldPath, newDescriptor, newPath) {
        if (!(newDescriptor instanceof _DeviceDriverDescriptor) || __privateGet(newDescriptor, _session) !== __privateGet(this, _session)) {
          throw fsError("cross-device");
        }
        if (!__privateGet(this, _flags3).mutateDirectory || !__privateGet(newDescriptor, _flags3).mutateDirectory) {
          throw fsError("read-only");
        }
        const { parent: oldParent, name: oldName } = resolveParent(__privateGet(this, _node), oldPath);
        if (oldName === void 0 || oldParent.children === void 0) {
          throw fsError("no-entry");
        }
        const movedNode = oldParent.children.get(oldName);
        if (movedNode === void 0) {
          throw fsError("no-entry");
        }
        const { parent: newParent, name: newName } = resolveParent(__privateGet(newDescriptor, _node), newPath);
        if (newName === void 0 || newParent.children === void 0) {
          throw fsError("exist");
        }
        const existingTarget = newParent.children.get(newName);
        if (existingTarget === movedNode) {
          return;
        }
        if (existingTarget !== void 0) {
          if (movedNode.isDirectory !== existingTarget.isDirectory) {
            throw fsError(movedNode.isDirectory ? "not-directory" : "is-directory");
          }
          if (existingTarget.isDirectory && existingTarget.children.size > 0) {
            throw fsError("not-empty");
          }
        }
        if (oldParent.deviceId !== newParent.deviceId) {
          throw fsError("cross-device");
        }
        for (let ancestor = newParent; ancestor !== void 0; ancestor = ancestor.parent) {
          if (ancestor === movedNode) {
            throw fsError("invalid");
          }
        }
        const session = __privateGet(this, _session);
        const oldParentFd = session.ensureFd(oldParent);
        const newParentFd = session.ensureFd(newParent);
        oldParent.children.delete(oldName);
        movedNode.name = newName;
        movedNode.parent = newParent;
        newParent.children.set(newName, movedNode);
        const detached = [];
        detachSubtreeFds(session, movedNode, detached);
        movedNode.renamed = session.enqueue(async () => {
          await session.driver.path_rename(await oldParentFd, oldName, await newParentFd, newName);
          await Promise.all(detached.map((fd11) => session.driver.fd_close(fd11)));
        });
      }
      symlinkAt() {
        unsupported5();
      }
      readlinkAt() {
        return unsupported5();
      }
      isSameObject(other) {
        return other instanceof _DeviceDriverDescriptor && __privateGet(other, _node) === __privateGet(this, _node);
      }
      metadataHash() {
        return __privateMethod(this, _DeviceDriverDescriptor_instances, metadataHashOf_fn).call(this, __privateGet(this, _node));
      }
      metadataHashAt(_pathFlags, path) {
        return __privateMethod(this, _DeviceDriverDescriptor_instances, metadataHashOf_fn).call(this, resolveNode(__privateGet(this, _node), path));
      }
      read() {
        return unsupported5();
      }
      write() {
        return unsupported5();
      }
    };
    _session = new WeakMap();
    _node = new WeakMap();
    _flags3 = new WeakMap();
    _DeviceDriverDescriptor_instances = new WeakSet();
    /** `nextOffset` is `'append'` for `appendViaStream`, which must re-read the real end of
     * file for every write - `node.size` is only a snapshot and another writer (a Preview 1
     * process, VS Code itself, ...) can have extended the file since it was taken (or since
     * this stream's previous write). */
    writeStream_fn = function(node, nextOffset) {
      const session = __privateGet(this, _session);
      return {
        blockingWriteAndFlush(bytes) {
          const length = BigInt(bytes.length);
          const copy = bytes.slice();
          const fd11 = session.ensureFd(node);
          if (nextOffset === "append") {
            void session.enqueue(async () => {
              const resolvedFd = await fd11;
              const stat2 = newFilestat();
              await session.driver.fd_filestat_get(resolvedFd, stat2);
              const offset2 = stat2.size;
              if (offset2 + length > node.size) {
                node.size = offset2 + length;
              }
              await session.driver.fd_pwrite(resolvedFd, offset2, [copy]);
            });
            return;
          }
          const offset = nextOffset(length);
          if (offset + length > node.size) {
            node.size = offset + length;
          }
          void session.enqueue(async () => {
            await session.driver.fd_pwrite(await fd11, offset, [copy]);
          });
        },
        blockingFlush() {
        }
      };
    };
    statOf_fn = function(node) {
      if (node.error !== void 0) {
        translateDriverError(node.error);
      }
      const stat2 = { type: typeTag(node.isDirectory), linkCount: 1n, size: node.size };
      if (node.mtimeNs !== void 0) {
        stat2.dataModificationTimestamp = { seconds: node.mtimeNs / 1000000000n, nanoseconds: Number(node.mtimeNs % 1000000000n) };
      }
      return stat2;
    };
    openExisting_fn = function(node, openFlags, flags) {
      if (openFlags.directory && !node.isDirectory) {
        throw fsError("not-directory");
      }
      if (openFlags.truncate) {
        if (node.isDirectory) {
          throw fsError("is-directory");
        }
        if (!flags.write) {
          throw fsError("not-permitted");
        }
        __privateMethod(this, _DeviceDriverDescriptor_instances, truncate_fn).call(this, node, 0n);
      }
      return new _DeviceDriverDescriptor(__privateGet(this, _session), node, flags);
    };
    truncate_fn = function(node, size) {
      const session = __privateGet(this, _session);
      node.size = size;
      const fd11 = session.ensureFd(node);
      void session.enqueue(async () => {
        await session.driver.fd_filestat_set_size(await fd11, size);
      });
    };
    /** Neither this adapter nor any of the real backing drivers (vscodeFileSystemDriver, ...)
     * can actually persist a file's timestamps - only reading them is supported. Setting to
     * 'now' is approximated against this adapter's own cached mtime, close enough for the
     * common `touch` case; an explicit timestamp value genuinely can't be honored, so that's
     * reported as unsupported instead of silently doing nothing (which would make `touch`
     * look like it updated an existing file's metadata when it didn't). */
    setTimesOf_fn = function(node, dataAccessTimestamp, dataModificationTimestamp) {
      if (dataAccessTimestamp.tag === "timestamp" || dataModificationTimestamp.tag === "timestamp") {
        unsupported5();
      }
      if (dataModificationTimestamp.tag === "now") {
        node.mtimeNs = BigInt(Date.now()) * 1000000n;
      }
    };
    metadataHashOf_fn = function(node) {
      if (node.error !== void 0) {
        translateDriverError(node.error);
      }
      return { lower: syntheticInodeOf(node), upper: node.mtimeNs ?? node.size };
    };
    DeviceDriverDescriptor = _DeviceDriverDescriptor;
    DeviceDriverFilesystemAdapter = class {
      constructor() {
        __privateAdd(this, _sessions, []);
      }
      getRoot(capability) {
        const session = new Session(capability);
        __privateGet(this, _sessions).push(session);
        return new DeviceDriverDescriptor(session, session.root);
      }
      /** Waits for every queued mutation and write, closes the fds the adapter opened, and rethrows the first failure. */
      async dispose() {
        const sessions = __privateGet(this, _sessions).splice(0);
        await Promise.all(sessions.map((session) => session.finish()));
        for (const session of sessions) {
          if (session.errors.length > 0) {
            throw session.errors[0];
          }
        }
      }
    };
    _sessions = new WeakMap();
  }
});

// src/common/preview3/index.ts
var preview3_exports = {};
__export(preview3_exports, {
  AsyncDirectoryFilesystemAdapter: () => AsyncDirectoryFilesystemAdapter,
  DeviceDriverFilesystemAdapter: () => DeviceDriverFilesystemAdapter,
  InMemoryDirectoryHandle: () => InMemoryDirectoryHandle,
  createWasiPreview3ImportScope: () => createWasiPreview3ImportScope,
  isPreview3HostSupported: () => isPreview3HostSupported,
  loadAsyncDirectoryCapability: () => loadAsyncDirectoryCapability,
  loadDeviceDriverCapability: () => loadDeviceDriverCapability,
  runPreview3Command: () => runPreview3Command,
  writeAsyncDirectoryTree: () => writeAsyncDirectoryTree
});
function createWasiPreview3ImportScope(options) {
  let activated;
  const activate2 = () => {
    if (activated !== void 0) {
      return activated;
    }
    cli_exports._setArgs(options.cli.arguments ?? []);
    cli_exports._setEnv(options.cli.environment ?? {});
    cli_exports._setCwd(options.cli.initialCwd ?? "/");
    cli_exports._setStdin(options.cli.stdin);
    cli_exports._setStdout(options.cli.stdout);
    cli_exports._setStderr(options.cli.stderr);
    cli_exports2._setStderr(options.cli.stderr);
    const fs = filesystem_exports.createFilesystem(options.filesystem);
    const stderr3 = { ...cli_exports.stderr, ...cli_exports2.stderr };
    const randomRandom = { ...random_exports.random, ...random_exports2.random };
    const imports = {
      "wasi:cli/environment": cli_exports.environment,
      "wasi:cli/exit": cli_exports.exit,
      "wasi:cli/stderr": stderr3,
      "wasi:cli/stdin": cli_exports.stdin,
      "wasi:cli/stdout": cli_exports.stdout,
      "wasi:cli/terminal-input": cli_exports.terminalInput,
      "wasi:cli/terminal-output": cli_exports.terminalOutput,
      "wasi:cli/terminal-stderr": cli_exports.terminalStderr,
      "wasi:cli/terminal-stdin": cli_exports.terminalStdin,
      "wasi:cli/terminal-stdout": cli_exports.terminalStdout,
      "wasi:cli/types": {},
      "wasi:clocks/monotonic-clock": clocks_exports.monotonicClock,
      "wasi:clocks/system-clock": clocks_exports.systemClock,
      "wasi:clocks/types": clocks_exports.types,
      "wasi:filesystem/preopens": fs.preopens,
      "wasi:filesystem/types": fs.types,
      "wasi:http/client": http_exports2.client,
      "wasi:http/handler": http_exports2.handler,
      "wasi:http/types": http_exports2.types,
      "wasi:io/error": io_exports.error,
      "wasi:io/streams": io_exports.streams,
      "wasi:random/insecure-seed": random_exports.insecureSeed,
      "wasi:random/insecure": random_exports.insecure,
      "wasi:random/random": randomRandom,
      "wasi:sockets/ip-name-lookup": sockets_exports2.ipNameLookup,
      "wasi:sockets/types": sockets_exports2.types
    };
    const versionedImports = { ...imports };
    for (const [name, value] of Object.entries(imports)) {
      if (!name.startsWith("wasi:io/")) {
        versionedImports[`${name}@${WASI_P3_VERSION}`] = value;
      }
    }
    versionedImports[`wasi:cli/stderr@${WASI_P3_VERSION}`] = cli_exports.stderr;
    versionedImports[`wasi:random/random@${WASI_P3_VERSION}`] = random_exports.random;
    versionedImports[`wasi:cli/stderr@${WASI_P2_VERSION}`] = cli_exports2.stderr;
    versionedImports[`wasi:io/error@${WASI_P2_VERSION}`] = io_exports.error;
    versionedImports[`wasi:io/streams@${WASI_P2_VERSION}`] = io_exports.streams;
    versionedImports[`wasi:random/random@${WASI_P2_VERSION}`] = random_exports2.random;
    activated = { fs, versionedImports };
    return activated;
  };
  return {
    get imports() {
      return activate2().versionedImports;
    },
    // Drains unawaited stdout and stderr writes, which would otherwise be lost at exit.
    dispose: async () => {
      if (activated === void 0) {
        return;
      }
      try {
        await cli_exports._shutdown();
      } finally {
        await activated.fs.dispose();
      }
    }
  };
}
function isPreview3HostSupported() {
  const host = WebAssembly;
  return typeof host.Suspending === "function" && typeof host.promising === "function";
}
function assertPreview3HostSupported() {
  if (!isPreview3HostSupported()) {
    throw new Error(
      "WASI Preview 3 components require a host with WebAssembly JSPI support (WebAssembly.Suspending and WebAssembly.promising), which this VS Code host does not provide."
    );
  }
}
async function runPreview3Command(factory, getCoreModule, createImports, options) {
  assertPreview3HostSupported();
  const signal = options?.signal;
  if (signal?.aborted) {
    throw signal.reason ?? new Error("Aborted");
  }
  const previous = queuedProcess;
  let release;
  const finished = new Promise((resolve) => {
    release = resolve;
  });
  queuedProcess = finished;
  try {
    await abortable(previous.then(() => 0), signal, 0);
    if (signal?.aborted) {
      throw signal.reason ?? new Error("Aborted");
    }
  } catch (error2) {
    void previous.then(release, release);
    throw error2;
  }
  const run2 = runPreview3CommandQueued(factory, getCoreModule, createImports, signal).finally(release);
  return abortable(run2, signal, ABORT_GRACE_MS);
}
function abortable(promise, signal, graceMs) {
  if (signal === void 0) {
    return promise;
  }
  return new Promise((resolve, reject) => {
    let timer;
    const onAbort = () => {
      timer = setTimeout(() => reject(signal.reason ?? new Error("Aborted")), graceMs);
    };
    promise.then(resolve, reject).finally(() => {
      clearTimeout(timer);
      signal.removeEventListener("abort", onAbort);
    });
    if (signal.aborted) {
      onAbort();
    } else {
      signal.addEventListener("abort", onAbort, { once: true });
    }
  });
}
async function runPreview3CommandQueued(factory, getCoreModule, createImports, signal) {
  const scope = await createImports();
  let outcome;
  try {
    if (signal?.aborted) {
      throw signal.reason ?? new Error("Aborted");
    }
    const component = await factory.instantiate(getCoreModule, scope.imports);
    if (signal?.aborted) {
      throw signal.reason ?? new Error("Aborted");
    }
    outcome = { ok: true, code: await component.run.run().then(() => 0, (error2) => {
      if (isComponentExit(error2)) {
        return error2.code;
      }
      throw error2;
    }) };
  } catch (error2) {
    outcome = { ok: false, error: error2 };
  }
  try {
    await scope.dispose();
  } catch (error2) {
    if (outcome.ok) {
      outcome = { ok: false, error: error2 };
    }
  }
  if (!outcome.ok) {
    throw outcome.error;
  }
  return outcome.code;
}
function isComponentExit(error2) {
  return error2 instanceof Error && "exitError" in error2 && error2.exitError === true && "code" in error2 && typeof error2.code === "number";
}
var WASI_P3_VERSION, WASI_P2_VERSION, ABORT_GRACE_MS, queuedProcess;
var init_preview3 = __esm({
  "src/common/preview3/index.ts"() {
    "use strict";
    init_browser();
    init_browser2();
    init_asyncDirectoryFilesystem();
    init_deviceDriverFilesystemAdapter();
    WASI_P3_VERSION = "0.3.0";
    WASI_P2_VERSION = "0.2.12";
    ABORT_GRACE_MS = 2e3;
    queuedProcess = Promise.resolve();
  }
});

// src/common/preview2/preview2.ts
var preview2_exports = {};
__export(preview2_exports, {
  createWasiPreview2ImportScope: () => createWasiPreview2ImportScope,
  runPreview2Component: () => runPreview2Component
});
function createWasiPreview2ImportScope(options) {
  const cli = cli_exports2.createCli(options.cli);
  const fs = filesystem_exports2.createFilesystem(options.filesystem);
  const imports = {
    "wasi:cli/environment": cli.environment,
    "wasi:cli/exit": cli.exit,
    "wasi:cli/stderr": cli.stderr,
    "wasi:cli/stdin": cli.stdin,
    "wasi:cli/stdout": cli.stdout,
    "wasi:cli/terminal-input": cli.terminalInput,
    "wasi:cli/terminal-output": cli.terminalOutput,
    "wasi:cli/terminal-stderr": cli.terminalStderr,
    "wasi:cli/terminal-stdin": cli.terminalStdin,
    "wasi:cli/terminal-stdout": cli.terminalStdout,
    "wasi:clocks/monotonic-clock": clocks_exports2.monotonicClock,
    "wasi:clocks/wall-clock": clocks_exports2.wallClock,
    "wasi:filesystem/preopens": fs.preopens,
    "wasi:filesystem/types": fs.types,
    "wasi:http/incoming-handler": http_exports3.incomingHandler,
    "wasi:http/outgoing-handler": http_exports3.outgoingHandler,
    "wasi:http/types": http_exports3.types,
    "wasi:io/error": io_exports.error,
    "wasi:io/poll": io_exports.poll,
    "wasi:io/streams": io_exports.streams,
    "wasi:random/insecure": random_exports2.insecure,
    "wasi:random/insecure-seed": random_exports2.insecureSeed,
    "wasi:random/random": random_exports2.random,
    "wasi:sockets/instance-network": sockets_exports3.instanceNetwork,
    "wasi:sockets/ip-name-lookup": sockets_exports3.ipNameLookup,
    // Casts off the shim's own `networkErrorCode` helper, which isn't part of the
    // wasi:sockets/network import shape: its type lives at an internal module path
    // tsc can't name in this project's declaration output (TS2883).
    "wasi:sockets/network": sockets_exports3.network,
    "wasi:sockets/tcp": sockets_exports3.tcp,
    "wasi:sockets/tcp-create-socket": sockets_exports3.tcpCreateSocket,
    "wasi:sockets/udp": sockets_exports3.udp,
    "wasi:sockets/udp-create-socket": sockets_exports3.udpCreateSocket
  };
  return {
    imports,
    dispose: async () => {
      await fs.dispose();
    }
  };
}
async function runPreview2Component(factory, getCoreModule, createImports, use) {
  const scope = await createImports();
  try {
    const exports = await factory.instantiate(getCoreModule, scope.imports);
    return await use(exports);
  } finally {
    await scope.dispose();
  }
}
var init_preview2 = __esm({
  "src/common/preview2/preview2.ts"() {
    "use strict";
    init_browser2();
  }
});

// src/web/extension.ts
var extension_exports = {};
__export(extension_exports, {
  activate: () => activate,
  deactivate: () => deactivate
});
module.exports = __toCommonJS(extension_exports);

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

// src/web/path.ts
var path_exports = {};
__export(path_exports, {
  basename: () => basename,
  delimiter: () => delimiter,
  dirname: () => dirname,
  extname: () => extname,
  isAbsolute: () => isAbsolute,
  join: () => join,
  normalize: () => normalize,
  posix: () => posix,
  sep: () => sep
});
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
function isPosixPathSeparator(code2) {
  return code2 === CHAR_FORWARD_SLASH;
}
function normalizeString(path, allowAboveRoot, separator, isPathSeparator) {
  let res = "";
  let lastSegmentLength = 0;
  let lastSlash = -1;
  let dots = 0;
  let code2 = 0;
  for (let i = 0; i <= path.length; ++i) {
    if (i < path.length) {
      code2 = path.charCodeAt(i);
    } else if (isPathSeparator(code2)) {
      break;
    } else {
      code2 = CHAR_FORWARD_SLASH;
    }
    if (isPathSeparator(code2)) {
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
    } else if (code2 === CHAR_DOT && dots !== -1) {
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
        const code2 = path.charCodeAt(i);
        if (code2 === CHAR_FORWARD_SLASH) {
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
            if (code2 === ext.charCodeAt(extIdx)) {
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
      const code2 = path.charCodeAt(i);
      if (code2 === CHAR_FORWARD_SLASH) {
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
      if (code2 === CHAR_DOT) {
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

// src/web/ril.ts
var encoder = new TextEncoder();
var decoder = new TextDecoder();
var _ril = Object.freeze({
  TextEncoder: Object.freeze({
    create(_encoding = "utf-8") {
      return encoder;
    }
  }),
  TextDecoder: Object.freeze({
    create(_encoding = "utf-8") {
      return {
        decode(input) {
          if (input === void 0) {
            return decoder.decode(input);
          } else {
            if (input.buffer instanceof SharedArrayBuffer) {
              return decoder.decode(input.slice(0));
            } else {
              return decoder.decode(input);
            }
          }
        }
      };
    }
  }),
  console,
  timer: Object.freeze({
    setTimeout(callback, ms, ...args) {
      const handle2 = setTimeout(callback, ms, ...args);
      return { dispose: () => clearTimeout(handle2) };
    },
    setImmediate(callback, ...args) {
      const handle2 = setTimeout(callback, 0, ...args);
      return { dispose: () => clearTimeout(handle2) };
    },
    setInterval(callback, ms, ...args) {
      const handle2 = setInterval(callback, ms, ...args);
      return { dispose: () => clearInterval(handle2) };
    }
  }),
  clock: Object.freeze({
    realtime() {
      return BigInt(Date.now()) * 1000000n;
    },
    monotonic() {
      const now3 = self.performance.timeOrigin + self.performance.now();
      const ms = Math.trunc(now3);
      const msf = now3 - ms;
      return BigInt(ms) * 1000000n + BigInt(Math.round(msf * 1e6));
    }
  }),
  crypto: Object.freeze({
    randomGet(size) {
      const result = new Uint8Array(size);
      self.crypto.getRandomValues(result);
      return result;
    },
    randomUUID() {
      if (crypto.randomUUID) {
        return crypto.randomUUID();
      }
      return "10000000-1000-4000-8000-100000000000".replace(
        /[018]/g,
        (c) => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16)
      );
    }
  }),
  path: path_exports,
  workbench: Object.freeze({
    hasTrash: false
  })
});
function RIL() {
  return _ril;
}
((RIL2) => {
  function install() {
    if (!ral_default.isInstalled()) {
      ral_default.install(_ril);
    }
  }
  RIL2.install = install;
})(RIL || (RIL = {}));
if (!ral_default.isInstalled()) {
  ral_default.install(_ril);
}
var ril_default = RIL;

// src/common/preview1/wasiMeta.ts
var ptr_size = 4;
var PtrParam = { kind: 1 /* ptr */, size: ptr_size, write: (view, offset, value) => view.setUint32(offset, value, true), read: (view, offset) => view.getUint32(offset, true) };
var WasiFunctionSignature;
((WasiFunctionSignature3) => {
  function create8(params) {
    return {
      params,
      memorySize: getMemorySize(params)
    };
  }
  WasiFunctionSignature3.create = create8;
  function getMemorySize(params) {
    let result = 0;
    for (const param of params) {
      result += param.size;
    }
    return result;
  }
})(WasiFunctionSignature || (WasiFunctionSignature = {}));
var ArgumentsTransfer;
((ArgumentsTransfer2) => {
  ArgumentsTransfer2.Null = {
    items: [],
    size: 0
  };
  function create8(items) {
    return {
      items,
      size: getMemorySize(items)
    };
  }
  ArgumentsTransfer2.create = create8;
  function getMemorySize(transfers) {
    let result = 0;
    for (const transfer of transfers) {
      result += transfer.memorySize;
    }
    return result;
  }
})(ArgumentsTransfer || (ArgumentsTransfer = {}));
var MemoryTransfer;
((MemoryTransfer2) => {
  function isCustom(transfer) {
    const candidate = transfer;
    return candidate && typeof candidate.copy === "function" && typeof candidate.size === "number";
  }
  MemoryTransfer2.isCustom = isCustom;
  function isArguments(transfer) {
    const candidate = transfer;
    return candidate && Array.isArray(candidate.items) && typeof candidate.size === "number";
  }
  MemoryTransfer2.isArguments = isArguments;
})(MemoryTransfer || (MemoryTransfer = {}));
var ReverseTransfer;
((ReverseTransfer2) => {
  function isCustom(transfer) {
    const candidate = transfer;
    return candidate && typeof candidate.copy === "function";
  }
  ReverseTransfer2.isCustom = isCustom;
  function isArguments(transfer) {
    const candidate = transfer;
    return candidate && Array.isArray(candidate);
  }
  ReverseTransfer2.isArguments = isArguments;
})(ReverseTransfer || (ReverseTransfer = {}));
var _WasiFunctions;
((_WasiFunctions2) => {
  const callbacks = [];
  const name2Index = /* @__PURE__ */ new Map();
  const index2Name = /* @__PURE__ */ new Map();
  function functionAt(index) {
    if (index >= callbacks.length) {
      throw new Error("Should never happen");
    }
    return callbacks[index];
  }
  _WasiFunctions2.functionAt = functionAt;
  function get(name) {
    const index = name2Index.get(name);
    if (index === void 0) {
      throw new Error("Should never happen");
    }
    return callbacks[index];
  }
  _WasiFunctions2.get = get;
  function getIndex(name) {
    const result = name2Index.get(name);
    if (result === void 0) {
      throw new Error("Should never happen");
    }
    return result;
  }
  _WasiFunctions2.getIndex = getIndex;
  function getName(index) {
    const result = index2Name.get(index);
    if (result === void 0) {
      throw new Error("Should never happen");
    }
    return result;
  }
  _WasiFunctions2.getName = getName;
  function add(wasiFunction) {
    const index = callbacks.length;
    callbacks.push(wasiFunction);
    name2Index.set(wasiFunction.name, index);
    index2Name.set(index, wasiFunction.name);
  }
  _WasiFunctions2.add = add;
})(_WasiFunctions || (_WasiFunctions = {}));
var WasiFunctions = _WasiFunctions;
var U8;
((U82) => {
  U82.size = 1;
  U82.$ptr = PtrParam;
  U82.$param = { kind: 2 /* number */, size: U82.size, write: (view, offset, value) => view.setUint8(offset, value), read: (view, offset) => view.getUint8(offset) };
})(U8 || (U8 = {}));
var Byte = U8;
var Bytes;
((Bytes2) => {
  Bytes2.$ptr = PtrParam;
  function createTransfer(length, direction) {
    return {
      memorySize: length,
      copy: (wasmMemory, from, transferMemory, to) => {
        if (direction === 1 /* param */ || direction === 3 /* both */) {
          new Uint8Array(transferMemory, to, length).set(new Uint8Array(wasmMemory, from, length));
        }
        return direction === 1 /* param */ ? void 0 : { from: to, to: from, size: length };
      }
    };
  }
  Bytes2.createTransfer = createTransfer;
})(Bytes || (Bytes = {}));
var U16;
((U162) => {
  U162.size = 2;
  U162.$ptr = PtrParam;
  U162.$param = { kind: 2 /* number */, size: U162.size, write: (view, offset, value) => view.setUint16(offset, value, true), read: (view, offset) => view.getUint16(offset, true) };
})(U16 || (U16 = {}));
var U32;
((U322) => {
  U322.size = 4;
  U322.$ptr = PtrParam;
  U322.$param = { kind: 2 /* number */, size: U322.size, write: (view, offset, value) => view.setUint32(offset, value, true), read: (view, offset) => view.getUint32(offset, true) };
  U322.$transfer = {
    memorySize: U322.size,
    copy: (_wasmMemory, from, _transferMemory, to) => {
      return { from: to, to: from, size: U322.size };
    }
  };
})(U32 || (U32 = {}));
var Size = U32;
var U64;
((U642) => {
  U642.size = 8;
  U642.$ptr = PtrParam;
  U642.$param = { kind: 3 /* bigint */, size: U642.size, write: (view, offset, value) => view.setBigUint64(offset, value, true), read: (view, offset) => view.getBigUint64(offset, true) };
  U642.$transfer = {
    memorySize: U642.size,
    copy: (_wasmMemory, from, _transferMemory, to) => {
      return { from: to, to: from, size: U642.size };
    }
  };
})(U64 || (U64 = {}));
var S64;
((S642) => {
  S642.size = 8;
  S642.$ptr = PtrParam;
  S642.$param = { kind: 3 /* bigint */, size: S642.size, write: (view, offset, value) => view.setBigInt64(offset, value, true), read: (view, offset) => view.getBigInt64(offset, true) };
})(S64 || (S64 = {}));
var Ptr;
((Ptr2) => {
  Ptr2.size = 4;
  Ptr2.$param = PtrParam;
  function createTransfer(length, direction) {
    return {
      memorySize: length * Ptr2.size,
      copy: (wasmMemory, from, transferMemory, to) => {
        if (direction === 1 /* param */ || direction === 3 /* both */) {
          new Uint8Array(transferMemory, to, Ptr2.size).set(new Uint8Array(wasmMemory, from, Ptr2.size));
        }
        return direction === 1 /* param */ ? void 0 : { from: to, to: from, size: Ptr2.size };
      }
    };
  }
  Ptr2.createTransfer = createTransfer;
})(Ptr || (Ptr = {}));

// src/common/preview1/wasi.ts
var StructArray = class {
  constructor(memory, ptr, len, struct) {
    __publicField(this, "memory");
    __publicField(this, "ptr");
    __publicField(this, "len");
    __publicField(this, "struct");
    this.memory = memory;
    this.ptr = ptr;
    this.len = len;
    this.struct = struct;
  }
  [Symbol.iterator]() {
    return this.values();
  }
  values() {
    let index = 0;
    const result = {
      [Symbol.iterator]: () => {
        return result;
      },
      next: () => {
        if (index >= this.len) {
          return { done: true, value: void 0 };
        } else {
          return { done: false, value: this.struct.create(this.memory, this.ptr + index++ * this.struct.size) };
        }
      }
    };
    return result;
  }
  get(index) {
    if (index < 0 || index >= this.len) {
      throw new WasiError(Errno.inval);
    }
    return this.struct.create(this.memory, this.ptr + index * this.struct.size);
  }
};
var PointerArray = class {
  constructor(memory, ptr, len) {
    __publicField(this, "memory");
    __publicField(this, "ptr");
    __publicField(this, "len");
    this.memory = memory;
    this.ptr = ptr;
    this.len = len;
  }
  get(index) {
    if (index < 0 || index >= this.len) {
      throw new WasiError(Errno.inval);
    }
    return this.memory.getUint32(this.ptr + index * 4, true);
  }
  set(index, value) {
    if (index < 0 || index >= this.len) {
      throw new WasiError(Errno.inval);
    }
    this.memory.setUint32(this.ptr + index * 4, value, true);
  }
  [Symbol.iterator]() {
    return this.values();
  }
  values() {
    let index = 0;
    const result = {
      [Symbol.iterator]: () => {
        return result;
      },
      next: () => {
        if (index >= this.len) {
          return { done: true, value: void 0 };
        } else {
          return { done: false, value: this.memory.getUint32(this.ptr + index++ * 4, true) };
        }
      }
    };
    return result;
  }
};
var Fd;
((Fd2) => {
  Fd2.$param = U32.$param;
  Fd2.$ptr = Ptr.$param;
  Fd2.$transfer = U32.$transfer;
})(Fd || (Fd = {}));
var Exitcode;
((Exitcode2) => {
  Exitcode2.$param = U32.$param;
})(Exitcode || (Exitcode = {}));
var Errno;
((Errno2) => {
  Errno2.success = 0;
  Errno2.toobig = 1;
  Errno2.acces = 2;
  Errno2.addrinuse = 3;
  Errno2.addrnotavail = 4;
  Errno2.afnosupport = 5;
  Errno2.again = 6;
  Errno2.already = 7;
  Errno2.badf = 8;
  Errno2.badmsg = 9;
  Errno2.busy = 10;
  Errno2.canceled = 11;
  Errno2.child = 12;
  Errno2.connaborted = 13;
  Errno2.connrefused = 14;
  Errno2.connreset = 15;
  Errno2.deadlk = 16;
  Errno2.destaddrreq = 17;
  Errno2.dom = 18;
  Errno2.dquot = 19;
  Errno2.exist = 20;
  Errno2.fault = 21;
  Errno2.fbig = 22;
  Errno2.hostunreach = 23;
  Errno2.idrm = 24;
  Errno2.ilseq = 25;
  Errno2.inprogress = 26;
  Errno2.intr = 27;
  Errno2.inval = 28;
  Errno2.io = 29;
  Errno2.isconn = 30;
  Errno2.isdir = 31;
  Errno2.loop = 32;
  Errno2.mfile = 33;
  Errno2.mlink = 34;
  Errno2.msgsize = 35;
  Errno2.multihop = 36;
  Errno2.nametoolong = 37;
  Errno2.netdown = 38;
  Errno2.netreset = 39;
  Errno2.netunreach = 40;
  Errno2.nfile = 41;
  Errno2.nobufs = 42;
  Errno2.nodev = 43;
  Errno2.noent = 44;
  Errno2.noexec = 45;
  Errno2.nolck = 46;
  Errno2.nolink = 47;
  Errno2.nomem = 48;
  Errno2.nomsg = 49;
  Errno2.noprotoopt = 50;
  Errno2.nospc = 51;
  Errno2.nosys = 52;
  Errno2.notconn = 53;
  Errno2.notdir = 54;
  Errno2.notempty = 55;
  Errno2.notrecoverable = 56;
  Errno2.notsock = 57;
  Errno2.notsup = 58;
  Errno2.notty = 59;
  Errno2.nxio = 60;
  Errno2.overflow = 61;
  Errno2.ownerdead = 62;
  Errno2.perm = 63;
  Errno2.pipe = 64;
  Errno2.proto = 65;
  Errno2.protonosupport = 66;
  Errno2.prototype = 67;
  Errno2.range = 68;
  Errno2.rofs = 69;
  Errno2.spipe = 70;
  Errno2.srch = 71;
  Errno2.stale = 72;
  Errno2.timedout = 73;
  Errno2.txtbsy = 74;
  Errno2.xdev = 75;
  Errno2.notcapable = 76;
  function toString(value) {
    switch (value) {
      case Errno2.success:
        return "success";
      case Errno2.toobig:
        return "toobig";
      case Errno2.acces:
        return "acces";
      case Errno2.addrinuse:
        return "addrinuse";
      case Errno2.addrnotavail:
        return "addrnotavail";
      case Errno2.afnosupport:
        return "afnosupport";
      case Errno2.again:
        return "again";
      case Errno2.already:
        return "already";
      case Errno2.badf:
        return "badf";
      case Errno2.badmsg:
        return "badmsg";
      case Errno2.busy:
        return "busy";
      case Errno2.canceled:
        return "canceled";
      case Errno2.child:
        return "child";
      case Errno2.connaborted:
        return "connaborted";
      case Errno2.connrefused:
        return "connrefused";
      case Errno2.connreset:
        return "connreset";
      case Errno2.deadlk:
        return "deadlk";
      case Errno2.destaddrreq:
        return "destaddrreq";
      case Errno2.dom:
        return "dom";
      case Errno2.dquot:
        return "dquot";
      case Errno2.exist:
        return "exist";
      case Errno2.fault:
        return "fault";
      case Errno2.fbig:
        return "fbig";
      case Errno2.hostunreach:
        return "hostunreach";
      case Errno2.idrm:
        return "idrm";
      case Errno2.ilseq:
        return "ilseq";
      case Errno2.inprogress:
        return "inprogress";
      case Errno2.intr:
        return "intr";
      case Errno2.inval:
        return "inval";
      case Errno2.io:
        return "io";
      case Errno2.isconn:
        return "isconn";
      case Errno2.isdir:
        return "isdir";
      case Errno2.loop:
        return "loop";
      case Errno2.mfile:
        return "mfile";
      case Errno2.mlink:
        return "mlink";
      case Errno2.msgsize:
        return "msgsize";
      case Errno2.multihop:
        return "multihop";
      case Errno2.nametoolong:
        return "nametoolong";
      case Errno2.netdown:
        return "netdown";
      case Errno2.netreset:
        return "netreset";
      case Errno2.netunreach:
        return "netunreach";
      case Errno2.nfile:
        return "nfile";
      case Errno2.nobufs:
        return "nobufs";
      case Errno2.nodev:
        return "nodev";
      case Errno2.noent:
        return "noent";
      case Errno2.noexec:
        return "noexec";
      case Errno2.nolck:
        return "nolck";
      case Errno2.nolink:
        return "nolink";
      case Errno2.nomem:
        return "nomem";
      case Errno2.nomsg:
        return "nomsg";
      case Errno2.noprotoopt:
        return "noprotoopt";
      case Errno2.nospc:
        return "nospc";
      case Errno2.nosys:
        return "nosys";
      case Errno2.notconn:
        return "notconn";
      case Errno2.notdir:
        return "notdir";
      case Errno2.notempty:
        return "notempty";
      case Errno2.notrecoverable:
        return "notrecoverable";
      case Errno2.notsock:
        return "notsock";
      case Errno2.notsup:
        return "notsup";
      case Errno2.notty:
        return "notty";
      case Errno2.nxio:
        return "nxio";
      case Errno2.overflow:
        return "overflow";
      case Errno2.ownerdead:
        return "ownerdead";
      case Errno2.perm:
        return "perm";
      case Errno2.pipe:
        return "pipe";
      case Errno2.proto:
        return "proto";
      case Errno2.protonosupport:
        return "protonosupport";
      case Errno2.prototype:
        return "prototype";
      case Errno2.range:
        return "range";
      case Errno2.rofs:
        return "rofs";
      case Errno2.spipe:
        return "spipe";
      case Errno2.srch:
        return "srch";
      case Errno2.stale:
        return "stale";
      case Errno2.timedout:
        return "timedout";
      case Errno2.txtbsy:
        return "txtbsy";
      case Errno2.xdev:
        return "xdev";
      case Errno2.notcapable:
        return "notcapable";
      default:
        return value.toString();
    }
  }
  Errno2.toString = toString;
})(Errno || (Errno = {}));
var WasiError = class extends Error {
  constructor(errno3) {
    super();
    __publicField(this, "errno");
    this.errno = errno3;
  }
};
var Rights;
((Rights2) => {
  Rights2.fd_datasync = 1n << 0n;
  Rights2.fd_read = 1n << 1n;
  Rights2.fd_seek = 1n << 2n;
  Rights2.fd_fdstat_set_flags = 1n << 3n;
  Rights2.fd_sync = 1n << 4n;
  Rights2.fd_tell = 1n << 5n;
  Rights2.fd_write = 1n << 6n;
  Rights2.fd_advise = 1n << 7n;
  Rights2.fd_allocate = 1n << 8n;
  Rights2.path_create_directory = 1n << 9n;
  Rights2.path_create_file = 1n << 10n;
  Rights2.path_link_source = 1n << 11n;
  Rights2.path_link_target = 1n << 12n;
  Rights2.path_open = 1n << 13n;
  Rights2.fd_readdir = 1n << 14n;
  Rights2.path_readlink = 1n << 15n;
  Rights2.path_rename_source = 1n << 16n;
  Rights2.path_rename_target = 1n << 17n;
  Rights2.path_filestat_get = 1n << 18n;
  Rights2.path_filestat_set_size = 1n << 19n;
  Rights2.path_filestat_set_times = 1n << 20n;
  Rights2.fd_filestat_get = 1n << 21n;
  Rights2.fd_filestat_set_size = 1n << 22n;
  Rights2.fd_filestat_set_times = 1n << 23n;
  Rights2.path_symlink = 1n << 24n;
  Rights2.path_remove_directory = 1n << 25n;
  Rights2.path_unlink_file = 1n << 26n;
  Rights2.poll_fd_readwrite = 1n << 27n;
  Rights2.sock_shutdown = 1n << 28n;
  Rights2.sock_accept = 1n << 29n;
  function contains(rights12, check) {
    return (rights12 & check) === check;
  }
  Rights2.contains = contains;
  function supportFdflags(rights12, fdflags11) {
    if (fdflags11 === Fdflags.none) {
      return true;
    }
    if (Fdflags.dsyncOn(fdflags11)) {
      return contains(rights12, Rights2.fd_datasync | Rights2.fd_sync);
    }
    if (Fdflags.rsyncOn(fdflags11)) {
      return contains(rights12, Rights2.fd_sync);
    }
    return true;
  }
  Rights2.supportFdflags = supportFdflags;
  function supportOflags(rights12, oflags8) {
    if (oflags8 === Oflags.none) {
      return true;
    }
    if (Oflags.creatOn(oflags8)) {
      return contains(rights12, Rights2.path_create_file);
    }
    if (Oflags.truncOn(oflags8)) {
      return contains(rights12, Rights2.path_filestat_set_size);
    }
    return true;
  }
  Rights2.supportOflags = supportOflags;
  Rights2.None = 0n;
  Rights2.All = Rights2.fd_datasync | Rights2.fd_read | Rights2.fd_seek | Rights2.fd_fdstat_set_flags | Rights2.fd_sync | Rights2.fd_tell | Rights2.fd_write | Rights2.fd_advise | Rights2.fd_allocate | Rights2.path_create_directory | Rights2.path_create_file | Rights2.path_link_source | Rights2.path_link_target | Rights2.path_open | Rights2.fd_readdir | Rights2.path_readlink | Rights2.path_rename_source | Rights2.path_rename_target | Rights2.path_filestat_get | Rights2.path_filestat_set_size | Rights2.path_filestat_set_times | Rights2.fd_filestat_get | Rights2.fd_filestat_set_size | Rights2.fd_filestat_set_times | Rights2.path_symlink | Rights2.path_remove_directory | Rights2.path_unlink_file | Rights2.poll_fd_readwrite | Rights2.sock_shutdown | Rights2.sock_accept;
  Rights2.ReadOnly = Rights2.fd_read | Rights2.fd_seek | Rights2.fd_tell | Rights2.path_open | Rights2.fd_readdir | Rights2.path_readlink | Rights2.path_filestat_get | Rights2.fd_filestat_get | Rights2.poll_fd_readwrite;
  function toString(value) {
    const parts = [];
    if (contains(value, Rights2.fd_datasync)) {
      parts.push("fd_datasync");
    }
    if (contains(value, Rights2.fd_read)) {
      parts.push("fd_read");
    }
    if (contains(value, Rights2.fd_seek)) {
      parts.push("fd_seek");
    }
    if (contains(value, Rights2.fd_fdstat_set_flags)) {
      parts.push("fd_fdstat_set_flags");
    }
    if (contains(value, Rights2.fd_sync)) {
      parts.push("fd_sync");
    }
    if (contains(value, Rights2.fd_tell)) {
      parts.push("fd_tell");
    }
    if (contains(value, Rights2.fd_write)) {
      parts.push("fd_write");
    }
    if (contains(value, Rights2.fd_advise)) {
      parts.push("fd_advise");
    }
    if (contains(value, Rights2.fd_allocate)) {
      parts.push("fd_allocate");
    }
    if (contains(value, Rights2.path_create_directory)) {
      parts.push("path_create_directory");
    }
    if (contains(value, Rights2.path_create_file)) {
      parts.push("path_create_file");
    }
    if (contains(value, Rights2.path_link_source)) {
      parts.push("path_link_source");
    }
    if (contains(value, Rights2.path_link_target)) {
      parts.push("path_link_target");
    }
    if (contains(value, Rights2.path_open)) {
      parts.push("path_open");
    }
    if (contains(value, Rights2.fd_readdir)) {
      parts.push("fd_readdir");
    }
    if (contains(value, Rights2.path_readlink)) {
      parts.push("path_readlink");
    }
    if (contains(value, Rights2.path_rename_source)) {
      parts.push("path_rename_source");
    }
    if (contains(value, Rights2.path_rename_target)) {
      parts.push("path_rename_target");
    }
    if (contains(value, Rights2.path_filestat_get)) {
      parts.push("path_filestat_get");
    }
    if (contains(value, Rights2.path_filestat_set_size)) {
      parts.push("path_filestat_set_size");
    }
    if (contains(value, Rights2.path_filestat_set_times)) {
      parts.push("path_filestat_set_times");
    }
    if (contains(value, Rights2.fd_filestat_get)) {
      parts.push("fd_filestat_get");
    }
    if (contains(value, Rights2.fd_filestat_set_size)) {
      parts.push("fd_filestat_set_size");
    }
    if (contains(value, Rights2.fd_filestat_set_times)) {
      parts.push("fd_filestat_set_times");
    }
    if (contains(value, Rights2.path_symlink)) {
      parts.push("path_symlink");
    }
    if (contains(value, Rights2.path_remove_directory)) {
      parts.push("path_remove_directory");
    }
    if (contains(value, Rights2.path_unlink_file)) {
      parts.push("path_unlink_file");
    }
    if (contains(value, Rights2.poll_fd_readwrite)) {
      parts.push("poll_fd_readwrite");
    }
    if (contains(value, Rights2.sock_shutdown)) {
      parts.push("sock_shutdown");
    }
    if (contains(value, Rights2.sock_accept)) {
      parts.push("sock_accept");
    }
    if (parts.length === 0) {
      return "none";
    }
    return parts.join(" | ");
  }
  Rights2.toString = toString;
})(Rights || (Rights = {}));
((Rights2) => {
  Rights2.$param = U64.$param;
})(Rights || (Rights = {}));
var Dircookie;
((Dircookie2) => {
  Dircookie2.$param = U64.$param;
})(Dircookie || (Dircookie = {}));
var Fdflags;
((Fdflags2) => {
  Fdflags2.none = 0;
  Fdflags2.append = 1 << 0;
  function appendOn(value) {
    return (value & Fdflags2.append) !== 0;
  }
  Fdflags2.appendOn = appendOn;
  Fdflags2.dsync = 1 << 1;
  function dsyncOn(value) {
    return (value & Fdflags2.dsync) !== 0;
  }
  Fdflags2.dsyncOn = dsyncOn;
  Fdflags2.nonblock = 1 << 2;
  function nonblockOn(value) {
    return (value & Fdflags2.nonblock) !== 0;
  }
  Fdflags2.nonblockOn = nonblockOn;
  Fdflags2.rsync = 1 << 3;
  function rsyncOn(value) {
    return (value & Fdflags2.rsync) !== 0;
  }
  Fdflags2.rsyncOn = rsyncOn;
  Fdflags2.sync = 1 << 4;
  function syncOn(value) {
    return (value & Fdflags2.sync) !== 0;
  }
  Fdflags2.syncOn = syncOn;
  function toString(value) {
    const parts = [];
    if (appendOn(value)) {
      parts.push("append");
    }
    if (dsyncOn(value)) {
      parts.push("dsync");
    }
    if (nonblockOn(value)) {
      parts.push("nonblock");
    }
    if (rsyncOn(value)) {
      parts.push("rsync");
    }
    if (syncOn(value)) {
      parts.push("sync");
    }
    if (parts.length === 0) {
      return "none";
    }
    return parts.join(" | ");
  }
  Fdflags2.toString = toString;
})(Fdflags || (Fdflags = {}));
((Fdflags2) => {
  Fdflags2.$param = U16.$param;
})(Fdflags || (Fdflags = {}));
var Lookupflags;
((Lookupflags2) => {
  Lookupflags2.none = 0;
  Lookupflags2.symlink_follow = 1 << 0;
  function symlink_followOn(value) {
    return (value & Lookupflags2.symlink_follow) !== 0;
  }
  Lookupflags2.symlink_followOn = symlink_followOn;
  function toString(value) {
    const parts = [];
    if (symlink_followOn(value)) {
      parts.push("symlink_follow");
    }
    if (parts.length === 0) {
      return "none";
    }
    return parts.join(" | ");
  }
  Lookupflags2.toString = toString;
})(Lookupflags || (Lookupflags = {}));
((Lookupflags2) => {
  Lookupflags2.$param = U32.$param;
})(Lookupflags || (Lookupflags = {}));
var Oflags;
((Oflags2) => {
  Oflags2.none = 0;
  Oflags2.creat = 1 << 0;
  function creatOn(value) {
    return (value & Oflags2.creat) !== 0;
  }
  Oflags2.creatOn = creatOn;
  function creatOff(value) {
    return (value & Oflags2.creat) === 0;
  }
  Oflags2.creatOff = creatOff;
  Oflags2.directory = 1 << 1;
  function directoryOn(value) {
    return (value & Oflags2.directory) !== 0;
  }
  Oflags2.directoryOn = directoryOn;
  Oflags2.excl = 1 << 2;
  function exclOn(value) {
    return (value & Oflags2.excl) !== 0;
  }
  Oflags2.exclOn = exclOn;
  Oflags2.trunc = 1 << 3;
  function truncOn(value) {
    return (value & Oflags2.trunc) !== 0;
  }
  Oflags2.truncOn = truncOn;
  function toString(value) {
    const parts = [];
    if (creatOn(value)) {
      parts.push("creat");
    }
    if (directoryOn(value)) {
      parts.push("directory");
    }
    if (exclOn(value)) {
      parts.push("excl");
    }
    if (truncOn(value)) {
      parts.push("trunc");
    }
    if (parts.length === 0) {
      parts.push("none");
    }
    return parts.join(" | ");
  }
  Oflags2.toString = toString;
})(Oflags || (Oflags = {}));
((Oflags2) => {
  Oflags2.$param = U16.$param;
})(Oflags || (Oflags = {}));
var Clockid;
((Clockid2) => {
  Clockid2.realtime = 0;
  Clockid2.monotonic = 1;
  Clockid2.process_cputime_id = 2;
  Clockid2.thread_cputime_id = 3;
  function toString(value) {
    switch (value) {
      case Clockid2.realtime:
        return "realtime";
      case Clockid2.monotonic:
        return "monotonic";
      case Clockid2.process_cputime_id:
        return "process_cputime_id";
      case Clockid2.thread_cputime_id:
        return "thread_cputime_id";
      default:
        return value.toString();
    }
  }
  Clockid2.toString = toString;
})(Clockid || (Clockid = {}));
((Clockid2) => {
  Clockid2.$param = U32.$param;
  Clockid2.$transfer = U32.$transfer;
})(Clockid || (Clockid = {}));
var Preopentype;
((Preopentype2) => {
  Preopentype2.dir = 0;
})(Preopentype || (Preopentype = {}));
var Filetype;
((Filetype3) => {
  Filetype3.unknown = 0;
  Filetype3.block_device = 1;
  Filetype3.character_device = 2;
  Filetype3.directory = 3;
  Filetype3.regular_file = 4;
  Filetype3.socket_dgram = 5;
  Filetype3.socket_stream = 6;
  Filetype3.symbolic_link = 7;
  function toString(value) {
    switch (value) {
      case Filetype3.unknown:
        return "unknown";
      case Filetype3.block_device:
        return "block_device";
      case Filetype3.character_device:
        return "character_device";
      case Filetype3.directory:
        return "directory";
      case Filetype3.regular_file:
        return "regular_file";
      case Filetype3.socket_dgram:
        return "socket_dgram";
      case Filetype3.socket_stream:
        return "socket_stream";
      case Filetype3.symbolic_link:
        return "symbolic_link";
      default:
        return value.toString();
    }
  }
  Filetype3.toString = toString;
})(Filetype || (Filetype = {}));
var Advise;
((Advise2) => {
  Advise2.normal = 0;
  Advise2.sequential = 1;
  Advise2.random = 2;
  Advise2.willneed = 3;
  Advise2.dontneed = 4;
  Advise2.noreuse = 5;
  function toString(value) {
    switch (value) {
      case Advise2.normal:
        return "normal";
      case Advise2.sequential:
        return "sequential";
      case Advise2.random:
        return "random";
      case Advise2.willneed:
        return "willneed";
      case Advise2.dontneed:
        return "dontneed";
      case Advise2.noreuse:
        return "noreuse";
      default:
        return value.toString();
    }
  }
  Advise2.toString = toString;
})(Advise || (Advise = {}));
((Advise2) => {
  Advise2.$ptr = U8.$ptr;
  Advise2.$param = U8.$param;
})(Advise || (Advise = {}));
var Filesize;
((Filesize2) => {
  Filesize2.$ptr = Ptr.$param;
  Filesize2.$param = U64.$param;
  Filesize2.$transfer = U64.$transfer;
})(Filesize || (Filesize = {}));
var Timestamp;
((Timestamp2) => {
  Timestamp2.$ptr = Ptr.$param;
  Timestamp2.$param = U64.$param;
  Timestamp2.$transfer = U64.$transfer;
})(Timestamp || (Timestamp = {}));
var Filestat;
((Filestat2) => {
  Filestat2.size = 64;
  const offsets = {
    dev: 0,
    ino: 8,
    filetype: 16,
    nlink: 24,
    size: 32,
    atim: 40,
    mtim: 48,
    ctim: 56
  };
  function create8(memory, ptr) {
    return {
      get $ptr() {
        return ptr;
      },
      get dev() {
        return memory.getBigUint64(ptr + offsets.dev, true);
      },
      set dev(value) {
        memory.setBigUint64(ptr + offsets.dev, value, true);
      },
      get ino() {
        return memory.getBigUint64(ptr + offsets.ino, true);
      },
      set ino(value) {
        memory.setBigUint64(ptr + offsets.ino, value, true);
      },
      get filetype() {
        return memory.getUint8(ptr + offsets.filetype);
      },
      set filetype(value) {
        memory.setUint8(ptr + offsets.filetype, value);
      },
      get nlink() {
        return memory.getBigUint64(ptr + offsets.nlink, true);
      },
      set nlink(value) {
        memory.setBigUint64(ptr + offsets.nlink, value, true);
      },
      get size() {
        return memory.getBigUint64(ptr + offsets.size, true);
      },
      set size(value) {
        memory.setBigUint64(ptr + offsets.size, value, true);
      },
      get atim() {
        return memory.getBigUint64(ptr + offsets.atim, true);
      },
      set atim(value) {
        memory.setBigUint64(ptr + offsets.atim, value, true);
      },
      get mtim() {
        return memory.getBigUint64(ptr + offsets.mtim, true);
      },
      set mtim(value) {
        memory.setBigUint64(ptr + offsets.mtim, value, true);
      },
      get ctim() {
        return memory.getBigUint64(ptr + offsets.ctim, true);
      },
      set ctim(value) {
        memory.setBigUint64(ptr + offsets.ctim, value, true);
      }
    };
  }
  Filestat2.create = create8;
  function createHeap() {
    return {
      get $ptr() {
        throw new WasiError(Errno.inval);
      },
      dev: 0n,
      ino: 0n,
      filetype: Filetype.unknown,
      nlink: 0n,
      size: 0n,
      atim: 0n,
      mtim: 0n,
      ctim: 0n
    };
  }
  Filestat2.createHeap = createHeap;
})(Filestat || (Filestat = {}));
((Filestat2) => {
  Filestat2.$ptr = Ptr.$param;
  Filestat2.$transfer = Bytes.createTransfer(Filestat2.size, 2 /* result */);
})(Filestat || (Filestat = {}));
var Filedelta;
((Filedelta2) => {
  Filedelta2.$param = S64.$param;
})(Filedelta || (Filedelta = {}));
var Whence;
((Whence2) => {
  Whence2.set = 0;
  Whence2.cur = 1;
  Whence2.end = 2;
  function toString(value) {
    switch (value) {
      case Whence2.set:
        return "set";
      case Whence2.cur:
        return "cur";
      case Whence2.end:
        return "end";
      default:
        return value.toString();
    }
  }
  Whence2.toString = toString;
})(Whence || (Whence = {}));
((Whence2) => {
  Whence2.$param = U8.$param;
})(Whence || (Whence = {}));
var Fdstat;
((Fdstat2) => {
  Fdstat2.size = 24;
  Fdstat2.alignment = 8;
  const offsets = {
    fs_filetype: 0,
    fs_flags: 2,
    fs_rights_base: 8,
    fs_rights_inheriting: 16
  };
  function create8(memory, ptr) {
    return {
      get $ptr() {
        return ptr;
      },
      get fs_filetype() {
        return memory.getUint8(ptr + offsets.fs_filetype);
      },
      set fs_filetype(value) {
        memory.setUint8(ptr + offsets.fs_filetype, value);
      },
      get fs_flags() {
        return memory.getUint16(ptr + offsets.fs_flags, true);
      },
      set fs_flags(value) {
        memory.setUint16(ptr + offsets.fs_flags, value, true);
      },
      get fs_rights_base() {
        return memory.getBigUint64(ptr + offsets.fs_rights_base, true);
      },
      set fs_rights_base(value) {
        memory.setBigUint64(ptr + offsets.fs_rights_base, value, true);
      },
      get fs_rights_inheriting() {
        return memory.getBigUint64(ptr + offsets.fs_rights_inheriting, true);
      },
      set fs_rights_inheriting(value) {
        memory.setBigUint64(ptr + offsets.fs_rights_inheriting, value, true);
      }
    };
  }
  Fdstat2.create = create8;
})(Fdstat || (Fdstat = {}));
((Fdstat2) => {
  Fdstat2.$ptr = Ptr.$param;
  Fdstat2.$transfer = Bytes.createTransfer(Fdstat2.size, 2 /* result */);
})(Fdstat || (Fdstat = {}));
var Fstflags;
((Fstflags2) => {
  Fstflags2.atim = 1 << 0;
  function atimOn(flags) {
    return (flags & Fstflags2.atim) !== 0;
  }
  Fstflags2.atimOn = atimOn;
  Fstflags2.atim_now = 1 << 1;
  function atim_nowOn(flags) {
    return (flags & Fstflags2.atim_now) !== 0;
  }
  Fstflags2.atim_nowOn = atim_nowOn;
  Fstflags2.mtim = 1 << 2;
  function mtimOn(flags) {
    return (flags & Fstflags2.mtim) !== 0;
  }
  Fstflags2.mtimOn = mtimOn;
  Fstflags2.mtim_now = 1 << 3;
  function mtim_nowOn(flags) {
    return (flags & Fstflags2.mtim_now) !== 0;
  }
  Fstflags2.mtim_nowOn = mtim_nowOn;
  function toString(value) {
    const parts = [];
    if (atimOn(value)) {
      parts.push("atim");
    }
    if (atim_nowOn(value)) {
      parts.push("atim_now");
    }
    if (mtimOn(value)) {
      parts.push("mtim");
    }
    if (mtim_nowOn(value)) {
      parts.push("mtim_now");
    }
    return parts.join(" | ");
  }
  Fstflags2.toString = toString;
})(Fstflags || (Fstflags = {}));
((Fstflags2) => {
  Fstflags2.$param = U16.$param;
})(Fstflags || (Fstflags = {}));
var Prestat;
((Prestat2) => {
  Prestat2.size = 8;
  Prestat2.alignment = 4;
  const offsets = {
    tag: 0,
    len: 4
  };
  function create8(memory, ptr) {
    memory.setUint8(ptr, Preopentype.dir);
    return {
      get $ptr() {
        return ptr;
      },
      get preopentype() {
        return memory.getUint8(ptr + offsets.tag);
      },
      set preopentype(value) {
        memory.setUint8(ptr + offsets.tag, value);
      },
      get len() {
        return memory.getUint32(ptr + offsets.len, true);
      },
      set len(value) {
        memory.setUint32(ptr + offsets.len, value, true);
      }
    };
  }
  Prestat2.create = create8;
})(Prestat || (Prestat = {}));
((Prestat2) => {
  Prestat2.$ptr = Ptr.$param;
  Prestat2.$transfer = Bytes.createTransfer(Prestat2.size, 2 /* result */);
})(Prestat || (Prestat = {}));
var Iovec;
((Iovec2) => {
  Iovec2.size = 8;
  const offsets = {
    buf: 0,
    buf_len: 4
  };
  function create8(memory, ptr) {
    return {
      get $ptr() {
        return ptr;
      },
      get buf() {
        return memory.getUint32(ptr + offsets.buf, true);
      },
      set buf(value) {
        memory.setUint32(ptr + offsets.buf, value, true);
      },
      get buf_len() {
        return memory.getUint32(ptr + offsets.buf_len, true);
      },
      set buf_len(value) {
        memory.setUint32(ptr + offsets.buf_len, value, true);
      }
    };
  }
  Iovec2.create = create8;
})(Iovec || (Iovec = {}));
((Iovec2) => {
  Iovec2.$ptr = Ptr.$param;
  function createTransfer(memory, iovec2, iovs_len) {
    let dataSize = Iovec2.size * iovs_len;
    for (const item of new StructArray(memory, iovec2, iovs_len, Iovec2).values()) {
      dataSize += item.buf_len;
    }
    return {
      memorySize: dataSize,
      copy: (wasmMemory, from, transferMemory, to) => {
        if (from !== iovec2) {
          throw new Error(`IovecPtrParam needs to be used as an instance object`);
        }
        const forms = new StructArray(new DataView(wasmMemory), from, iovs_len, Iovec2);
        const tos = new StructArray(new DataView(transferMemory), to, iovs_len, Iovec2);
        let bufferIndex = to + Iovec2.size * iovs_len;
        const result = [];
        for (let i = 0; i < iovs_len; i++) {
          const fromIovec = forms.get(i);
          const toIovec = tos.get(i);
          toIovec.buf = bufferIndex;
          toIovec.buf_len = fromIovec.buf_len;
          bufferIndex += toIovec.buf_len;
          result.push({ from: toIovec.buf, to: fromIovec.buf, size: toIovec.buf_len });
        }
        return result;
      }
    };
  }
  Iovec2.createTransfer = createTransfer;
})(Iovec || (Iovec = {}));
var Ciovec;
((Ciovec2) => {
  Ciovec2.size = 8;
  const offsets = {
    buf: 0,
    buf_len: 4
  };
  function create8(memory, ptr) {
    return {
      get $ptr() {
        return ptr;
      },
      get buf() {
        return memory.getUint32(ptr + offsets.buf, true);
      },
      set buf(value) {
        memory.setUint32(ptr + offsets.buf, value, true);
      },
      get buf_len() {
        return memory.getUint32(ptr + offsets.buf_len, true);
      },
      set buf_len(value) {
        memory.setUint32(ptr + offsets.buf_len, value, true);
      }
    };
  }
  Ciovec2.create = create8;
})(Ciovec || (Ciovec = {}));
((Ciovec2) => {
  Ciovec2.$ptr = Ptr.$param;
  function createTransfer(memory, ciovec2, ciovs_len) {
    let dataSize = Ciovec2.size * ciovs_len;
    for (const item of new StructArray(memory, ciovec2, ciovs_len, Ciovec2).values()) {
      dataSize += item.buf_len;
    }
    return {
      memorySize: dataSize,
      copy: (wasmMemory, from, transferMemory, to) => {
        if (from !== ciovec2) {
          throw new Error(`CiovecPtrParam needs to be used as an instance object`);
        }
        const forms = new StructArray(new DataView(wasmMemory), from, ciovs_len, Ciovec2);
        const tos = new StructArray(new DataView(transferMemory), to, ciovs_len, Ciovec2);
        const transferBuffer = new Uint8Array(transferMemory);
        let bufferIndex = to + Ciovec2.size * ciovs_len;
        for (let i = 0; i < ciovs_len; i++) {
          const fromIovec = forms.get(i);
          const toIovec = tos.get(i);
          toIovec.buf = bufferIndex;
          toIovec.buf_len = fromIovec.buf_len;
          transferBuffer.set(new Uint8Array(wasmMemory, fromIovec.buf, fromIovec.buf_len), toIovec.buf);
          bufferIndex += toIovec.buf_len;
        }
        return [];
      }
    };
  }
  Ciovec2.createTransfer = createTransfer;
})(Ciovec || (Ciovec = {}));
var Dirent;
((Dirent2) => {
  Dirent2.size = 24;
  const offsets = {
    d_next: 0,
    d_ino: 8,
    d_namlen: 16,
    d_type: 20
  };
  function create8(memory, ptr) {
    return {
      get $ptr() {
        return ptr;
      },
      get d_next() {
        return memory.getBigUint64(ptr + offsets.d_next, true);
      },
      set d_next(value) {
        memory.setBigUint64(ptr + offsets.d_next, value, true);
      },
      get d_ino() {
        return memory.getBigUint64(ptr + offsets.d_ino, true);
      },
      set d_ino(value) {
        memory.setBigUint64(ptr + offsets.d_ino, value, true);
      },
      get d_namlen() {
        return memory.getUint32(ptr + offsets.d_namlen, true);
      },
      set d_namlen(value) {
        memory.setUint32(ptr + offsets.d_namlen, value, true);
      },
      get d_type() {
        return memory.getUint8(ptr + offsets.d_type);
      },
      set d_type(value) {
        memory.setUint8(ptr + offsets.d_type, value);
      }
    };
  }
  Dirent2.create = create8;
})(Dirent || (Dirent = {}));
((Dirent2) => {
  Dirent2.$ptr = Ptr.$param;
  function createTransfer(byteLength) {
    return Bytes.createTransfer(byteLength, 2 /* result */);
  }
  Dirent2.createTransfer = createTransfer;
})(Dirent || (Dirent = {}));
var Eventtype;
((Eventtype2) => {
  Eventtype2.clock = 0;
  Eventtype2.fd_read = 1;
  Eventtype2.fd_write = 2;
})(Eventtype || (Eventtype = {}));
var Eventrwflags;
((Eventrwflags2) => {
  Eventrwflags2.fd_readwrite_hangup = 1 << 0;
})(Eventrwflags || (Eventrwflags = {}));
var Event_fd_readwrite;
((Event_fd_readwrite2) => {
  Event_fd_readwrite2.size = 16;
  Event_fd_readwrite2.alignment = 8;
  const offsets = {
    nbytes: 0,
    flags: 8
  };
  function create8(memory, ptr) {
    return {
      set nbytes(value) {
        memory.setBigUint64(ptr + offsets.nbytes, value, true);
      },
      set flags(value) {
        memory.setUint16(ptr + offsets.flags, value, true);
      }
    };
  }
  Event_fd_readwrite2.create = create8;
})(Event_fd_readwrite || (Event_fd_readwrite = {}));
var Event;
((Event4) => {
  Event4.size = 32;
  Event4.alignment = 8;
  const offsets = {
    userdata: 0,
    error: 8,
    type: 10,
    fd_readwrite: 16
  };
  function create8(memory, ptr) {
    return {
      set userdata(value) {
        memory.setBigUint64(ptr + offsets.userdata, value, true);
      },
      set error(value) {
        memory.setUint16(ptr + offsets.error, value, true);
      },
      set type(value) {
        memory.setUint8(ptr + offsets.type, value);
      },
      get fd_readwrite() {
        return Event_fd_readwrite.create(memory, ptr + offsets.fd_readwrite);
      }
    };
  }
  Event4.create = create8;
})(Event || (Event = {}));
((Event4) => {
  Event4.$ptr = Ptr.$param;
  function createTransfer(length) {
    return Bytes.createTransfer(Event4.size * length, 2 /* result */);
  }
  Event4.createTransfer = createTransfer;
})(Event || (Event = {}));
var Subclockflags;
((Subclockflags2) => {
  Subclockflags2.subscription_clock_abstime = 1 << 0;
})(Subclockflags || (Subclockflags = {}));
var Subscription_clock;
((Subscription_clock2) => {
  Subscription_clock2.size = 32;
  Subscription_clock2.alignment = 8;
  const offsets = {
    id: 0,
    timeout: 8,
    precision: 16,
    flags: 24
  };
  function create8(memory, ptr) {
    return {
      get id() {
        return memory.getUint32(ptr + offsets.id, true);
      },
      get timeout() {
        return memory.getBigUint64(ptr + offsets.timeout, true);
      },
      get precision() {
        return memory.getBigUint64(ptr + offsets.precision, true);
      },
      get flags() {
        return memory.getUint16(ptr + offsets.flags, true);
      }
    };
  }
  Subscription_clock2.create = create8;
})(Subscription_clock || (Subscription_clock = {}));
var Subscription_fd_readwrite;
((Subscription_fd_readwrite2) => {
  Subscription_fd_readwrite2.size = 4;
  Subscription_fd_readwrite2.alignment = 4;
  const offsets = {
    file_descriptor: 0
  };
  function create8(memory, ptr) {
    return {
      get file_descriptor() {
        return memory.getUint32(ptr + offsets.file_descriptor, true);
      }
    };
  }
  Subscription_fd_readwrite2.create = create8;
})(Subscription_fd_readwrite || (Subscription_fd_readwrite = {}));
var Subscription_u;
((Subscription_u2) => {
  Subscription_u2.size = 40;
  Subscription_u2.alignment = 8;
  Subscription_u2.tag_size = 1;
  const offsets = {
    type: 0,
    clock: 8,
    fd_read: 8,
    fd_write: 8
  };
  function create8(memory, ptr) {
    return {
      get type() {
        return memory.getUint8(ptr + offsets.type);
      },
      get clock() {
        if (memory.getUint8(ptr + offsets.type) !== Eventtype.clock) {
          throw new WasiError(Errno.inval);
        }
        return Subscription_clock.create(memory, ptr + offsets.clock);
      },
      get fd_read() {
        if (memory.getUint8(ptr + offsets.type) !== Eventtype.fd_read) {
          throw new WasiError(Errno.inval);
        }
        return Subscription_fd_readwrite.create(memory, ptr + offsets.fd_read);
      },
      get fd_write() {
        if (memory.getUint8(ptr + offsets.type) !== Eventtype.fd_write) {
          throw new WasiError(Errno.inval);
        }
        return Subscription_fd_readwrite.create(memory, ptr + offsets.fd_write);
      }
    };
  }
  Subscription_u2.create = create8;
})(Subscription_u || (Subscription_u = {}));
var Subscription;
((Subscription2) => {
  Subscription2.size = 48;
  Subscription2.alignment = 8;
  const offsets = {
    userdata: 0,
    u: 8
  };
  function create8(memory, ptr) {
    return {
      get userdata() {
        return memory.getBigUint64(ptr + offsets.userdata, true);
      },
      get u() {
        return Subscription_u.create(memory, ptr + offsets.u);
      }
    };
  }
  Subscription2.create = create8;
})(Subscription || (Subscription = {}));
((Subscription2) => {
  Subscription2.$ptr = Ptr.$param;
  function createTransfer(length) {
    return Bytes.createTransfer(length * Subscription2.size, 1 /* param */);
  }
  Subscription2.createTransfer = createTransfer;
})(Subscription || (Subscription = {}));
var Riflags;
((Riflags2) => {
  Riflags2.recv_peek = 1 << 0;
  Riflags2.recv_waitall = 1 << 1;
})(Riflags || (Riflags = {}));
var Roflags;
((Roflags2) => {
  Roflags2.recv_data_truncated = 1 << 0;
})(Roflags || (Roflags = {}));
var Sdflags;
((Sdflags2) => {
  Sdflags2.rd = 1 << 0;
  Sdflags2.wr = 1 << 1;
  function toString(value) {
    const parts = [];
    if (value & Sdflags2.rd) {
      parts.push("rd");
    }
    if (value & Sdflags2.wr) {
      parts.push("wr");
    }
    return parts.join(" | ");
  }
  Sdflags2.toString = toString;
})(Sdflags || (Sdflags = {}));
((Sdflags2) => {
  Sdflags2.$param = U8.$param;
})(Sdflags || (Sdflags = {}));
var WasiPath;
((WasiPath2) => {
  WasiPath2.$ptr = Ptr.$param;
  WasiPath2.$len = Size.$param;
  function createTransfer(path_len, direction) {
    return Bytes.createTransfer(path_len, direction);
  }
  WasiPath2.createTransfer = createTransfer;
})(WasiPath || (WasiPath = {}));
var args_sizes_get;
((args_sizes_get3) => {
  args_sizes_get3.name = "args_sizes_get";
  args_sizes_get3.signature = WasiFunctionSignature.create([U32.$ptr, U32.$ptr]);
  const _transfers = ArgumentsTransfer.create([U32.$transfer, U32.$transfer]);
  function transfers() {
    return _transfers;
  }
  args_sizes_get3.transfers = transfers;
  WasiFunctions.add(args_sizes_get3);
})(args_sizes_get || (args_sizes_get = {}));
var args_get;
((args_get3) => {
  args_get3.name = "args_get";
  args_get3.signature = WasiFunctionSignature.create([Ptr.$param, Ptr.$param]);
  function transfers(_memory, argvCount, argvBufSize) {
    return {
      size: argvCount * Ptr.size + argvBufSize,
      copy(wasmMemory, args, paramBuffer, paramIndex, transferMemory) {
        const transfer_argv_ptr = 0;
        const transfer_argvBuf_ptr = 0 + argvCount * Ptr.size;
        const paramView = new DataView(paramBuffer);
        paramView.setUint32(paramIndex, transfer_argv_ptr, true);
        paramView.setUint32(paramIndex + Ptr.size, transfer_argvBuf_ptr, true);
        return {
          copy() {
            const wasm_argv_ptr = args[0];
            const wasm_argvBuf_ptr = args[1];
            const diff = wasm_argvBuf_ptr - transfer_argvBuf_ptr;
            const wasm_argv_array = new PointerArray(new DataView(wasmMemory), wasm_argv_ptr, argvCount);
            const transfer_argv_array = new PointerArray(new DataView(transferMemory), transfer_argv_ptr, argvCount);
            for (let i = 0; i < argvCount; i++) {
              wasm_argv_array.set(i, transfer_argv_array.get(i) + diff);
            }
            new Uint8Array(wasmMemory).set(new Uint8Array(transferMemory, transfer_argvBuf_ptr, argvBufSize), wasm_argvBuf_ptr);
          }
        };
      }
    };
  }
  args_get3.transfers = transfers;
  WasiFunctions.add(args_get3);
})(args_get || (args_get = {}));
var clock_res_get;
((clock_res_get3) => {
  clock_res_get3.name = "clock_res_get";
  clock_res_get3.signature = WasiFunctionSignature.create([Clockid.$param, Timestamp.$ptr]);
  const _transfers = ArgumentsTransfer.create([Timestamp.$transfer]);
  function transfers() {
    return _transfers;
  }
  clock_res_get3.transfers = transfers;
  WasiFunctions.add(clock_res_get3);
})(clock_res_get || (clock_res_get = {}));
var clock_time_get;
((clock_time_get3) => {
  clock_time_get3.name = "clock_time_get";
  clock_time_get3.signature = WasiFunctionSignature.create([Clockid.$param, Timestamp.$param, Timestamp.$ptr]);
  const _transfers = ArgumentsTransfer.create([Timestamp.$transfer]);
  function transfers() {
    return _transfers;
  }
  clock_time_get3.transfers = transfers;
  WasiFunctions.add(clock_time_get3);
})(clock_time_get || (clock_time_get = {}));
var environ_sizes_get;
((environ_sizes_get3) => {
  environ_sizes_get3.name = "environ_sizes_get";
  environ_sizes_get3.signature = WasiFunctionSignature.create([U32.$ptr, U32.$ptr]);
  const _transfers = ArgumentsTransfer.create([U32.$transfer, U32.$transfer]);
  function transfers() {
    return _transfers;
  }
  environ_sizes_get3.transfers = transfers;
  WasiFunctions.add(environ_sizes_get3);
})(environ_sizes_get || (environ_sizes_get = {}));
var environ_get;
((environ_get3) => {
  environ_get3.name = "environ_get";
  environ_get3.signature = WasiFunctionSignature.create([Ptr.$param, Ptr.$param]);
  function transfers(_memory, argvCount, argvBufSize) {
    return {
      size: argvCount * Ptr.size + argvBufSize,
      copy(wasmMemory, args, paramBuffer, paramIndex, transferMemory) {
        const transfer_environ_ptr = 0;
        const transfer_environBuf_ptr = 0 + argvCount * Ptr.size;
        const paramView = new DataView(paramBuffer);
        paramView.setUint32(paramIndex, transfer_environ_ptr, true);
        paramView.setUint32(paramIndex + Ptr.size, transfer_environBuf_ptr, true);
        return {
          copy() {
            const wasm_environ_ptr = args[0];
            const wasm_environBuf_ptr = args[1];
            const diff = wasm_environBuf_ptr - transfer_environBuf_ptr;
            const wasm_environ_array = new PointerArray(new DataView(wasmMemory), wasm_environ_ptr, argvCount);
            const transfer_environ_array = new PointerArray(new DataView(transferMemory), transfer_environ_ptr, argvCount);
            for (let i = 0; i < argvCount; i++) {
              wasm_environ_array.set(i, transfer_environ_array.get(i) + diff);
            }
            new Uint8Array(wasmMemory).set(new Uint8Array(transferMemory, transfer_environBuf_ptr, argvBufSize), wasm_environBuf_ptr);
          }
        };
      }
    };
  }
  environ_get3.transfers = transfers;
  WasiFunctions.add(environ_get3);
})(environ_get || (environ_get = {}));
var fd_advise;
((fd_advise3) => {
  fd_advise3.name = "fd_advise";
  fd_advise3.signature = WasiFunctionSignature.create([Fd.$param, Filesize.$param, Filesize.$param, Advise.$param]);
  WasiFunctions.add(fd_advise3);
})(fd_advise || (fd_advise = {}));
var fd_allocate;
((fd_allocate3) => {
  fd_allocate3.name = "fd_allocate";
  fd_allocate3.signature = WasiFunctionSignature.create([Fd.$param, Filesize.$param, Filesize.$param]);
  WasiFunctions.add(fd_allocate3);
})(fd_allocate || (fd_allocate = {}));
var fd_close;
((fd_close3) => {
  fd_close3.name = "fd_close";
  fd_close3.signature = WasiFunctionSignature.create([Fd.$param]);
  WasiFunctions.add(fd_close3);
})(fd_close || (fd_close = {}));
var fd_datasync;
((fd_datasync3) => {
  fd_datasync3.name = "fd_datasync";
  fd_datasync3.signature = WasiFunctionSignature.create([Fd.$param]);
  WasiFunctions.add(fd_datasync3);
})(fd_datasync || (fd_datasync = {}));
var fd_fdstat_get;
((fd_fdstat_get3) => {
  fd_fdstat_get3.name = "fd_fdstat_get";
  fd_fdstat_get3.signature = WasiFunctionSignature.create([Fd.$param, Fdstat.$ptr]);
  const _transfers = ArgumentsTransfer.create([Fdstat.$transfer]);
  function transfers() {
    return _transfers;
  }
  fd_fdstat_get3.transfers = transfers;
  WasiFunctions.add(fd_fdstat_get3);
})(fd_fdstat_get || (fd_fdstat_get = {}));
var fd_fdstat_set_flags;
((fd_fdstat_set_flags3) => {
  fd_fdstat_set_flags3.name = "fd_fdstat_set_flags";
  fd_fdstat_set_flags3.signature = WasiFunctionSignature.create([Fd.$param, Fdflags.$param]);
  WasiFunctions.add(fd_fdstat_set_flags3);
})(fd_fdstat_set_flags || (fd_fdstat_set_flags = {}));
var fd_filestat_get;
((fd_filestat_get3) => {
  fd_filestat_get3.name = "fd_filestat_get";
  fd_filestat_get3.signature = WasiFunctionSignature.create([Fd.$param, Filestat.$ptr]);
  const _transfers = ArgumentsTransfer.create([Filestat.$transfer]);
  function transfers() {
    return _transfers;
  }
  fd_filestat_get3.transfers = transfers;
  WasiFunctions.add(fd_filestat_get3);
})(fd_filestat_get || (fd_filestat_get = {}));
var fd_filestat_set_size;
((fd_filestat_set_size3) => {
  fd_filestat_set_size3.name = "fd_filestat_set_size";
  fd_filestat_set_size3.signature = WasiFunctionSignature.create([Fd.$param, Filesize.$param]);
  WasiFunctions.add(fd_filestat_set_size3);
})(fd_filestat_set_size || (fd_filestat_set_size = {}));
var fd_filestat_set_times;
((fd_filestat_set_times3) => {
  fd_filestat_set_times3.name = "fd_filestat_set_times";
  fd_filestat_set_times3.signature = WasiFunctionSignature.create([Fd.$param, Timestamp.$param, Timestamp.$param, Fstflags.$param]);
  WasiFunctions.add(fd_filestat_set_times3);
})(fd_filestat_set_times || (fd_filestat_set_times = {}));
var fd_pread;
((fd_pread3) => {
  fd_pread3.name = "fd_pread";
  fd_pread3.signature = WasiFunctionSignature.create([Fd.$param, Iovec.$ptr, U32.$param, Filesize.$param, U32.$ptr]);
  function transfers(memory, iovs_ptr, iovs_len) {
    return ArgumentsTransfer.create([Iovec.createTransfer(memory, iovs_ptr, iovs_len), U32.$transfer]);
  }
  fd_pread3.transfers = transfers;
  WasiFunctions.add(fd_pread3);
})(fd_pread || (fd_pread = {}));
var fd_prestat_get;
((fd_prestat_get3) => {
  fd_prestat_get3.name = "fd_prestat_get";
  fd_prestat_get3.signature = WasiFunctionSignature.create([Fd.$param, Prestat.$ptr]);
  const _transfers = ArgumentsTransfer.create([Prestat.$transfer]);
  function transfers() {
    return _transfers;
  }
  fd_prestat_get3.transfers = transfers;
  WasiFunctions.add(fd_prestat_get3);
})(fd_prestat_get || (fd_prestat_get = {}));
var fd_prestat_dir_name;
((fd_prestat_dir_name3) => {
  fd_prestat_dir_name3.name = "fd_prestat_dir_name";
  fd_prestat_dir_name3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
  function transfers(_memory, _pathPtr, pathLen) {
    return ArgumentsTransfer.create([WasiPath.createTransfer(pathLen, 2 /* result */)]);
  }
  fd_prestat_dir_name3.transfers = transfers;
  WasiFunctions.add(fd_prestat_dir_name3);
})(fd_prestat_dir_name || (fd_prestat_dir_name = {}));
var fd_pwrite;
((fd_pwrite3) => {
  fd_pwrite3.name = "fd_pwrite";
  fd_pwrite3.signature = WasiFunctionSignature.create([Fd.$param, Ciovec.$ptr, U32.$param, Filesize.$param, U32.$ptr]);
  function transfers(memory, ciovs_ptr, ciovs_len) {
    return ArgumentsTransfer.create([Ciovec.createTransfer(memory, ciovs_ptr, ciovs_len), U32.$transfer]);
  }
  fd_pwrite3.transfers = transfers;
  WasiFunctions.add(fd_pwrite3);
})(fd_pwrite || (fd_pwrite = {}));
var fd_read;
((fd_read3) => {
  fd_read3.name = "fd_read";
  fd_read3.signature = WasiFunctionSignature.create([Fd.$param, Iovec.$ptr, U32.$param, U32.$ptr]);
  function transfers(memory, iovs_ptr, iovs_len) {
    return ArgumentsTransfer.create([Iovec.createTransfer(memory, iovs_ptr, iovs_len), U32.$transfer]);
  }
  fd_read3.transfers = transfers;
  WasiFunctions.add(fd_read3);
})(fd_read || (fd_read = {}));
var fd_readdir;
((fd_readdir3) => {
  fd_readdir3.name = "fd_readdir";
  fd_readdir3.signature = WasiFunctionSignature.create([Fd.$param, Dirent.$ptr, Size.$param, Dircookie.$param, U32.$ptr]);
  function transfers(_memory, _buf_ptr, buf_len) {
    return ArgumentsTransfer.create([Dirent.createTransfer(buf_len), U32.$transfer]);
  }
  fd_readdir3.transfers = transfers;
  WasiFunctions.add(fd_readdir3);
})(fd_readdir || (fd_readdir = {}));
var fd_renumber;
((fd_renumber3) => {
  fd_renumber3.name = "fd_renumber";
  fd_renumber3.signature = WasiFunctionSignature.create([Fd.$param, Fd.$param]);
  WasiFunctions.add(fd_renumber3);
})(fd_renumber || (fd_renumber = {}));
var fd_seek;
((fd_seek3) => {
  fd_seek3.name = "fd_seek";
  fd_seek3.signature = WasiFunctionSignature.create([Fd.$param, Filedelta.$param, Whence.$param, U64.$ptr]);
  const _transfers = ArgumentsTransfer.create([U64.$transfer]);
  function transfers() {
    return _transfers;
  }
  fd_seek3.transfers = transfers;
  WasiFunctions.add(fd_seek3);
})(fd_seek || (fd_seek = {}));
var fd_sync;
((fd_sync3) => {
  fd_sync3.name = "fd_sync";
  fd_sync3.signature = WasiFunctionSignature.create([Fd.$param]);
  WasiFunctions.add(fd_sync3);
})(fd_sync || (fd_sync = {}));
var fd_tell;
((fd_tell3) => {
  fd_tell3.name = "fd_tell";
  fd_tell3.signature = WasiFunctionSignature.create([Fd.$param, U64.$ptr]);
  const _transfers = ArgumentsTransfer.create([U64.$transfer]);
  function transfers() {
    return _transfers;
  }
  fd_tell3.transfers = transfers;
  WasiFunctions.add(fd_tell3);
})(fd_tell || (fd_tell = {}));
var fd_write;
((fd_write3) => {
  fd_write3.name = "fd_write";
  fd_write3.signature = WasiFunctionSignature.create([Fd.$param, Ciovec.$ptr, U32.$param, U32.$ptr]);
  function transfers(memory, ciovs_ptr, ciovs_len) {
    return ArgumentsTransfer.create([Ciovec.createTransfer(memory, ciovs_ptr, ciovs_len), U32.$transfer]);
  }
  fd_write3.transfers = transfers;
  WasiFunctions.add(fd_write3);
})(fd_write || (fd_write = {}));
var path_create_directory;
((path_create_directory3) => {
  path_create_directory3.name = "path_create_directory";
  path_create_directory3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
  function transfers(_memory, _path_ptr, path_len) {
    return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */)]);
  }
  path_create_directory3.transfers = transfers;
  WasiFunctions.add(path_create_directory3);
})(path_create_directory || (path_create_directory = {}));
var path_filestat_get;
((path_filestat_get3) => {
  path_filestat_get3.name = "path_filestat_get";
  path_filestat_get3.signature = WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Filestat.$ptr]);
  function transfers(_memory, _path_ptr, path_len) {
    return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */), Filestat.$transfer]);
  }
  path_filestat_get3.transfers = transfers;
  WasiFunctions.add(path_filestat_get3);
})(path_filestat_get || (path_filestat_get = {}));
var path_filestat_set_times;
((path_filestat_set_times3) => {
  path_filestat_set_times3.name = "path_filestat_set_times";
  path_filestat_set_times3.signature = WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Timestamp.$param, Timestamp.$param, Fstflags.$param]);
  function transfers(_memory, _path_ptr, path_len) {
    return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */)]);
  }
  path_filestat_set_times3.transfers = transfers;
  WasiFunctions.add(path_filestat_set_times3);
})(path_filestat_set_times || (path_filestat_set_times = {}));
var path_link;
((path_link3) => {
  path_link3.name = "path_link";
  path_link3.signature = WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Fd.$param, WasiPath.$ptr, WasiPath.$len]);
  function transfers(_memory, _old_path_ptr, old_path_len, _new_path_ptr, new_path_len) {
    return ArgumentsTransfer.create([WasiPath.createTransfer(old_path_len, 1 /* param */), WasiPath.createTransfer(new_path_len, 1 /* param */)]);
  }
  path_link3.transfers = transfers;
  WasiFunctions.add(path_link3);
})(path_link || (path_link = {}));
var path_open;
((path_open3) => {
  path_open3.name = "path_open";
  path_open3.signature = WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Oflags.$param, Rights.$param, Rights.$param, Fdflags.$param, Fd.$ptr]);
  function transfers(_memory, _path, pathLen) {
    return ArgumentsTransfer.create([WasiPath.createTransfer(pathLen, 1 /* param */), Fd.$transfer]);
  }
  path_open3.transfers = transfers;
  WasiFunctions.add(path_open3);
})(path_open || (path_open = {}));
var path_readlink;
((path_readlink3) => {
  path_readlink3.name = "path_readlink";
  path_readlink3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len, Bytes.$ptr, Size.$param, U32.$ptr]);
  function transfers(_memory, _path_ptr, path_len, _buf, buf_len) {
    return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */), Bytes.createTransfer(buf_len, 2 /* result */), U32.$transfer]);
  }
  path_readlink3.transfers = transfers;
  WasiFunctions.add(path_readlink3);
})(path_readlink || (path_readlink = {}));
var path_remove_directory;
((path_remove_directory3) => {
  path_remove_directory3.name = "path_remove_directory";
  path_remove_directory3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
  function transfers(_memory, _path_ptr, path_len) {
    return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */)]);
  }
  path_remove_directory3.transfers = transfers;
  WasiFunctions.add(path_remove_directory3);
})(path_remove_directory || (path_remove_directory = {}));
var path_rename;
((path_rename3) => {
  path_rename3.name = "path_rename";
  path_rename3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len, Fd.$param, WasiPath.$ptr, WasiPath.$len]);
  function transfers(_memory, _old_path_ptr, old_path_len, _new_path_ptr, new_path_len) {
    return ArgumentsTransfer.create([WasiPath.createTransfer(old_path_len, 1 /* param */), WasiPath.createTransfer(new_path_len, 1 /* param */)]);
  }
  path_rename3.transfers = transfers;
  WasiFunctions.add(path_rename3);
})(path_rename || (path_rename = {}));
var path_symlink;
((path_symlink3) => {
  path_symlink3.name = "path_symlink";
  path_symlink3.signature = WasiFunctionSignature.create([WasiPath.$ptr, WasiPath.$len, Fd.$param, WasiPath.$ptr, WasiPath.$len]);
  function transfers(_memory, _old_path_ptr, old_path_len, _new_path_ptr, new_path_len) {
    return ArgumentsTransfer.create([WasiPath.createTransfer(old_path_len, 1 /* param */), WasiPath.createTransfer(new_path_len, 1 /* param */)]);
  }
  path_symlink3.transfers = transfers;
  WasiFunctions.add(path_symlink3);
})(path_symlink || (path_symlink = {}));
var path_unlink_file;
((path_unlink_file3) => {
  path_unlink_file3.name = "path_unlink_file";
  path_unlink_file3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
  function transfers(_memory, _path_ptr, path_len) {
    return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */)]);
  }
  path_unlink_file3.transfers = transfers;
  WasiFunctions.add(path_unlink_file3);
})(path_unlink_file || (path_unlink_file = {}));
var poll_oneoff;
((poll_oneoff3) => {
  poll_oneoff3.name = "poll_oneoff";
  poll_oneoff3.signature = WasiFunctionSignature.create([Subscription.$ptr, Event.$ptr, Size.$param, U32.$ptr]);
  function transfers(_memory, _input2, _output2, subscriptions) {
    return ArgumentsTransfer.create([Subscription.createTransfer(subscriptions), Event.createTransfer(subscriptions), U32.$transfer]);
  }
  poll_oneoff3.transfers = transfers;
  WasiFunctions.add(poll_oneoff3);
})(poll_oneoff || (poll_oneoff = {}));
var proc_exit;
((proc_exit3) => {
  proc_exit3.name = "proc_exit";
  proc_exit3.signature = WasiFunctionSignature.create([Exitcode.$param]);
  WasiFunctions.add(proc_exit3);
})(proc_exit || (proc_exit = {}));
var sched_yield;
((sched_yield3) => {
  sched_yield3.name = "sched_yield";
  sched_yield3.signature = WasiFunctionSignature.create([]);
  WasiFunctions.add(sched_yield3);
})(sched_yield || (sched_yield = {}));
var random_get;
((random_get3) => {
  random_get3.name = "random_get";
  random_get3.signature = WasiFunctionSignature.create([Byte.$ptr, Size.$param]);
  function transfers(_memory, _buf, buf_len) {
    return ArgumentsTransfer.create([Bytes.createTransfer(buf_len, 2 /* result */)]);
  }
  random_get3.transfers = transfers;
  WasiFunctions.add(random_get3);
})(random_get || (random_get = {}));
var sock_accept;
((sock_accept3) => {
  sock_accept3.name = "sock_accept";
  sock_accept3.signature = WasiFunctionSignature.create([Fd.$param, Fdflags.$param, Fd.$ptr]);
  const _transfers = ArgumentsTransfer.create([Fd.$transfer]);
  function transfers() {
    return _transfers;
  }
  sock_accept3.transfers = transfers;
  WasiFunctions.add(sock_accept3);
})(sock_accept || (sock_accept = {}));
var sock_shutdown;
((sock_shutdown3) => {
  sock_shutdown3.name = "sock_shutdown";
  sock_shutdown3.signature = WasiFunctionSignature.create([Fd.$param, Sdflags.$param]);
  WasiFunctions.add(sock_shutdown3);
})(sock_shutdown || (sock_shutdown = {}));
var thread_spawn;
((thread_spawn3) => {
  thread_spawn3.name = "thread-spawn";
  thread_spawn3.signature = WasiFunctionSignature.create([U32.$ptr]);
  const _transfers = ArgumentsTransfer.create([U32.$transfer]);
  function transfers() {
    return _transfers;
  }
  thread_spawn3.transfers = transfers;
  WasiFunctions.add(thread_spawn3);
})(thread_spawn || (thread_spawn = {}));
var thread_exit;
((thread_exit3) => {
  thread_exit3.name = "thread_exit";
  thread_exit3.signature = WasiFunctionSignature.create([U32.$param]);
  WasiFunctions.add(thread_exit3);
})(thread_exit || (thread_exit = {}));

// src/common/fileDescriptor.ts
var BaseFileDescriptor = class {
  constructor(deviceId, fd11, fileType, rights_base, rights_inheriting, fdflags11, inode6) {
    __publicField(this, "deviceId");
    __publicField(this, "fd");
    __publicField(this, "fileType");
    __publicField(this, "rights_base");
    __publicField(this, "rights_inheriting");
    __publicField(this, "fdflags");
    __publicField(this, "inode");
    this.deviceId = deviceId;
    this.fd = fd11;
    this.fileType = fileType;
    this.rights_base = rights_base;
    this.rights_inheriting = rights_inheriting;
    this.fdflags = fdflags11;
    this.inode = inode6;
  }
  containsBaseRights(rights12) {
    return (this.rights_base & rights12) === rights12;
  }
  assertRights(rights12) {
    if (((this.rights_base | this.rights_inheriting) & rights12) === rights12) {
      return;
    }
    throw new WasiError(Errno.perm);
  }
  assertBaseRights(rights12) {
    if ((this.rights_base & rights12) === rights12) {
      return;
    }
    throw new WasiError(Errno.perm);
  }
  assertInheritingRights(rights12) {
    if ((this.rights_inheriting & rights12) === rights12) {
      return;
    }
    throw new WasiError(Errno.perm);
  }
  assertFdflags(fdflags11) {
    if (!Rights.supportFdflags(this.rights_base, fdflags11)) {
      throw new WasiError(Errno.perm);
    }
  }
  assertOflags(oflags8) {
    if (!Rights.supportOflags(this.rights_base, oflags8)) {
      throw new WasiError(Errno.perm);
    }
  }
  assertIsDirectory() {
    if (this.fileType !== Filetype.directory) {
      throw new WasiError(Errno.notdir);
    }
  }
};
var FileDescriptors = class {
  constructor() {
    __publicField(this, "descriptors", /* @__PURE__ */ new Map());
    __publicField(this, "rootDescriptors", /* @__PURE__ */ new Map());
    __publicField(this, "mode", "init");
    __publicField(this, "counter", 0);
    __publicField(this, "firstReal", 3);
  }
  get firstRealFileDescriptor() {
    return this.firstReal;
  }
  next() {
    if (this.mode === "init") {
      throw new WasiError(Errno.inval);
    }
    return this.counter++;
  }
  switchToRunning(start) {
    if (this.mode === "running") {
      throw new WasiError(Errno.inval);
    }
    this.mode = "running";
    this.counter = start;
    this.firstReal = start;
  }
  add(descriptor) {
    this.descriptors.set(descriptor.fd, descriptor);
  }
  get(fd11) {
    const descriptor = this.descriptors.get(fd11);
    if (!descriptor) {
      throw new WasiError(Errno.badf);
    }
    return descriptor;
  }
  has(fd11) {
    return this.descriptors.has(fd11);
  }
  delete(descriptor) {
    return this.descriptors.delete(descriptor.fd);
  }
  setRoot(driver, descriptor) {
    this.rootDescriptors.set(driver.id, descriptor);
  }
  getRoot(driver) {
    return this.rootDescriptors.get(driver.id);
  }
  entries() {
    return this.descriptors.entries();
  }
  keys() {
    return this.descriptors.keys();
  }
  values() {
    return this.descriptors.values();
  }
  [Symbol.iterator]() {
    return this.entries();
  }
};

// src/common/deviceDriver.ts
var FileSystemDeviceDriver;
((FileSystemDeviceDriver6) => {
  function is(value) {
    const candidate = value;
    return candidate.kind === "fileSystem" /* fileSystem */;
  }
  FileSystemDeviceDriver6.is = is;
})(FileSystemDeviceDriver || (FileSystemDeviceDriver = {}));
var NoSysDeviceDriver = {
  fd_advise() {
    throw new WasiError(Errno.nosys);
  },
  fd_allocate() {
    throw new WasiError(Errno.nosys);
  },
  fd_close() {
    throw new WasiError(Errno.nosys);
  },
  fd_datasync() {
    throw new WasiError(Errno.nosys);
  },
  fd_fdstat_get() {
    throw new WasiError(Errno.nosys);
  },
  fd_fdstat_set_flags() {
    throw new WasiError(Errno.nosys);
  },
  fd_filestat_get() {
    throw new WasiError(Errno.nosys);
  },
  fd_filestat_set_size() {
    throw new WasiError(Errno.nosys);
  },
  fd_filestat_set_times() {
    throw new WasiError(Errno.nosys);
  },
  fd_pread() {
    throw new WasiError(Errno.nosys);
  },
  fd_pwrite() {
    throw new WasiError(Errno.nosys);
  },
  fd_read() {
    throw new WasiError(Errno.nosys);
  },
  fd_readdir() {
    throw new WasiError(Errno.nosys);
  },
  fd_seek() {
    throw new WasiError(Errno.nosys);
  },
  fd_renumber() {
    throw new WasiError(Errno.nosys);
  },
  fd_sync() {
    throw new WasiError(Errno.nosys);
  },
  fd_tell() {
    throw new WasiError(Errno.nosys);
  },
  fd_write() {
    throw new WasiError(Errno.nosys);
  },
  path_create_directory() {
    throw new WasiError(Errno.nosys);
  },
  path_filestat_get() {
    throw new WasiError(Errno.nosys);
  },
  path_filestat_set_times() {
    throw new WasiError(Errno.nosys);
  },
  path_link() {
    throw new WasiError(Errno.nosys);
  },
  path_open() {
    throw new WasiError(Errno.nosys);
  },
  path_readlink() {
    throw new WasiError(Errno.nosys);
  },
  path_remove_directory() {
    throw new WasiError(Errno.nosys);
  },
  path_rename() {
    throw new WasiError(Errno.nosys);
  },
  path_symlink() {
    throw new WasiError(Errno.nosys);
  },
  path_unlink_file() {
    throw new WasiError(Errno.nosys);
  },
  fd_create_prestat_fd() {
    throw new WasiError(Errno.nosys);
  },
  fd_bytesAvailable() {
    throw new WasiError(Errno.nosys);
  }
};
var WritePermDeniedDeviceDriver = {
  fd_allocate() {
    throw new WasiError(Errno.perm);
  },
  fd_datasync() {
    throw new WasiError(Errno.perm);
  },
  fd_fdstat_set_flags() {
    throw new WasiError(Errno.perm);
  },
  fd_filestat_set_size() {
    throw new WasiError(Errno.perm);
  },
  fd_filestat_set_times() {
    throw new WasiError(Errno.perm);
  },
  fd_pwrite() {
    throw new WasiError(Errno.perm);
  },
  fd_renumber() {
    throw new WasiError(Errno.perm);
  },
  fd_sync() {
    throw new WasiError(Errno.perm);
  },
  fd_write() {
    throw new WasiError(Errno.perm);
  },
  path_create_directory() {
    throw new WasiError(Errno.perm);
  },
  path_filestat_set_times() {
    throw new WasiError(Errno.perm);
  },
  path_link() {
    throw new WasiError(Errno.perm);
  },
  path_remove_directory() {
    throw new WasiError(Errno.perm);
  },
  path_rename() {
    throw new WasiError(Errno.perm);
  },
  path_symlink() {
    throw new WasiError(Errno.perm);
  },
  path_unlink_file() {
    throw new WasiError(Errno.nosys);
  }
};

// src/common/preview1/service.ts
var vscode = __toESM(require("vscode"));

// src/common/preview1/connection.ts
var Offsets;
((Offsets2) => {
  Offsets2.lock_size = 4;
  Offsets2.lock_index = 0;
  Offsets2.method_size = 4;
  Offsets2.method_index = Offsets2.lock_index + Offsets2.lock_size;
  Offsets2.errno_size = 2;
  Offsets2.errno_index = Offsets2.method_index + Offsets2.method_size;
  Offsets2.params_index = Offsets2.errno_index + Offsets2.errno_size + 2;
  Offsets2.header_size = Offsets2.params_index;
})(Offsets || (Offsets = {}));
var StartMainMessage;
((StartMainMessage2) => {
  function is(message) {
    const candidate = message;
    return candidate && candidate.method === "startMain";
  }
  StartMainMessage2.is = is;
})(StartMainMessage || (StartMainMessage = {}));
var StartThreadMessage;
((StartThreadMessage2) => {
  function is(message) {
    const candidate = message;
    return candidate && candidate.method === "startThread";
  }
  StartThreadMessage2.is = is;
})(StartThreadMessage || (StartThreadMessage = {}));
var WorkerReadyMessage;
((WorkerReadyMessage2) => {
  function is(message) {
    const candidate = message;
    return candidate && candidate.method === "workerReady";
  }
  WorkerReadyMessage2.is = is;
})(WorkerReadyMessage || (WorkerReadyMessage = {}));
var WorkerDoneMessage;
((WorkerDoneMessage2) => {
  function is(message) {
    const candidate = message;
    return candidate && candidate.method === "workerDone";
  }
  WorkerDoneMessage2.is = is;
})(WorkerDoneMessage || (WorkerDoneMessage = {}));
var TraceMessage;
((TraceMessage2) => {
  function is(message) {
    const candidate = message;
    return candidate && candidate.method === "trace";
  }
  TraceMessage2.is = is;
})(TraceMessage || (TraceMessage = {}));
var TraceSummaryMessage;
((TraceSummaryMessage2) => {
  function is(message) {
    const candidate = message;
    return candidate && candidate.method === "traceSummary";
  }
  TraceSummaryMessage2.is = is;
})(TraceSummaryMessage || (TraceSummaryMessage = {}));
var WasiCallMessage;
((WasiCallMessage2) => {
  function is(message) {
    return Array.isArray(message) && message.length === 2 && message[0] instanceof SharedArrayBuffer && message[1] instanceof SharedArrayBuffer;
  }
  WasiCallMessage2.is = is;
})(WasiCallMessage || (WasiCallMessage = {}));

// src/common/converter.ts
var code = __toESM(require("vscode"));
var code2Wasi;
((code2Wasi2) => {
  function asFileType(fileType) {
    switch (fileType) {
      case code.FileType.File:
        return Filetype.regular_file;
      case code.FileType.Directory:
        return Filetype.directory;
      case code.FileType.SymbolicLink:
        return Filetype.symbolic_link;
      default:
        return Filetype.unknown;
    }
  }
  code2Wasi2.asFileType = asFileType;
  function asErrno(code2) {
    switch (code2) {
      case "FileNotFound":
        return Errno.noent;
      case "FileExists":
        return Errno.exist;
      case "FileNotADirectory":
        return Errno.notdir;
      case "FileIsADirectory":
        return Errno.isdir;
      case "NoPermissions":
        return Errno.perm;
      case "Unavailable":
        return Errno.busy;
      default:
        return Errno.inval;
    }
  }
  code2Wasi2.asErrno = asErrno;
})(code2Wasi || (code2Wasi = {}));
var BigInts;
((BigInts2) => {
  const MAX_VALUE_AS_BIGINT = BigInt(Number.MAX_VALUE);
  function asNumber(value) {
    if (value > MAX_VALUE_AS_BIGINT) {
      throw new WasiError(Errno.fbig);
    }
    return Number(value);
  }
  BigInts2.asNumber = asNumber;
  function max(...args) {
    return args.reduce((m, e) => e > m ? e : m);
  }
  BigInts2.max = max;
  function min(...args) {
    return args.reduce((m, e) => e < m ? e : m);
  }
  BigInts2.min = min;
})(BigInts || (BigInts = {}));

// src/common/preview1/promises.ts
var CapturedPromise;
((CapturedPromise2) => {
  function create8() {
    let _resolve3;
    let _reject3;
    const promise = new Promise((resolve, reject) => {
      _resolve3 = resolve;
      _reject3 = reject;
    });
    return {
      promise,
      resolve: _resolve3,
      reject: _reject3
    };
  }
  CapturedPromise2.create = create8;
})(CapturedPromise || (CapturedPromise = {}));

// src/common/preview1/service.ts
var ServiceConnection = class {
  constructor(wasiService, logChannel) {
    __publicField(this, "wasiService");
    __publicField(this, "logChannel");
    __publicField(this, "_workerReady");
    __publicField(this, "_workerDone");
    this.wasiService = wasiService;
    this.logChannel = logChannel;
    this._workerReady = CapturedPromise.create();
    this._workerDone = CapturedPromise.create();
  }
  workerReady() {
    return this._workerReady.promise;
  }
  workerDone() {
    return this._workerDone.promise;
  }
  async handleMessage(message) {
    if (WasiCallMessage.is(message)) {
      try {
        await this.handleWasiCallMessage(message);
      } catch (error2) {
        ral_default().console.error(error2);
      }
    } else if (WorkerReadyMessage.is(message)) {
      this._workerReady.resolve();
    } else if (WorkerDoneMessage.is(message)) {
      this._workerDone.resolve();
    } else if (this.logChannel !== void 0) {
      if (TraceMessage.is(message)) {
        const timeTaken = message.timeTaken;
        const final = `${message.message} (${timeTaken}ms)`;
        if (timeTaken > 10) {
          this.logChannel.error(final);
        } else if (timeTaken > 5) {
          this.logChannel.warn(final);
        } else {
          this.logChannel.info(final);
        }
      } else if (TraceSummaryMessage.is(message)) {
        if (message.summary.length === 0) {
          return;
        }
        this.logChannel.info(`Call summary:
	${message.summary.join("\n	")}`);
      }
    }
  }
  async handleWasiCallMessage(message) {
    const [paramBuffer, wasmMemory] = message;
    const paramView = new DataView(paramBuffer);
    try {
      const method = paramView.getUint32(Offsets.method_index, true);
      const func = WasiFunctions.functionAt(method);
      if (func === void 0) {
        throw new WasiError(Errno.inval);
      }
      const params = this.getParams(func.signature, paramBuffer);
      const result = await this.wasiService[func.name](wasmMemory, ...params);
      paramView.setUint16(Offsets.errno_index, result, true);
    } catch (err) {
      if (err instanceof WasiError) {
        paramView.setUint16(Offsets.errno_index, err.errno, true);
      } else {
        paramView.setUint16(Offsets.errno_index, Errno.inval, true);
      }
    }
    const sync = new Int32Array(paramBuffer, 0, 1);
    Atomics.store(sync, 0, 1);
    Atomics.notify(sync, 0);
  }
  getParams(signature, paramBuffer) {
    const paramView = new DataView(paramBuffer);
    const params = [];
    let offset = Offsets.header_size;
    for (let i = 0; i < signature.params.length; i++) {
      const param = signature.params[i];
      params.push(param.read(paramView, offset));
      offset += param.size;
    }
    return params;
  }
};
var EnvironmentWasiService;
((EnvironmentWasiService2) => {
  function create8(fileDescriptors, programName, preStats, options) {
    const $encoder = ral_default().TextEncoder.create(options?.encoding);
    const $preStatDirnames = /* @__PURE__ */ new Map();
    const result = {
      args_sizes_get: (memory, argvCount_ptr, argvBufSize_ptr) => {
        let count = 0;
        let size = 0;
        function processValue(str) {
          const value = `${str}\0`;
          size += $encoder.encode(value).byteLength;
          count++;
        }
        processValue(programName);
        for (const arg of options.args ?? []) {
          processValue(arg);
        }
        const view = new DataView(memory);
        view.setUint32(argvCount_ptr, count, true);
        view.setUint32(argvBufSize_ptr, size, true);
        return Promise.resolve(Errno.success);
      },
      args_get: (memory, argv_ptr, argvBuf_ptr) => {
        const memoryView = new DataView(memory);
        const memoryBytes = new Uint8Array(memory);
        let entryOffset = argv_ptr;
        let valueOffset = argvBuf_ptr;
        function processValue(str) {
          const data = $encoder.encode(`${str}\0`);
          memoryView.setUint32(entryOffset, valueOffset, true);
          entryOffset += 4;
          memoryBytes.set(data, valueOffset);
          valueOffset += data.byteLength;
        }
        processValue(programName);
        for (const arg of options.args ?? []) {
          processValue(arg);
        }
        return Promise.resolve(Errno.success);
      },
      environ_sizes_get: (memory, environCount_ptr, environBufSize_ptr) => {
        let count = 0;
        let size = 0;
        for (const entry of Object.entries(options.env ?? {})) {
          const value = `${entry[0]}=${entry[1]}\0`;
          size += $encoder.encode(value).byteLength;
          count++;
        }
        const view = new DataView(memory);
        view.setUint32(environCount_ptr, count, true);
        view.setUint32(environBufSize_ptr, size, true);
        return Promise.resolve(Errno.success);
      },
      environ_get: (memory, environ_ptr, environBuf_ptr) => {
        const view = new DataView(memory);
        const bytes = new Uint8Array(memory);
        let entryOffset = environ_ptr;
        let valueOffset = environBuf_ptr;
        for (const entry of Object.entries(options.env ?? {})) {
          const data = $encoder.encode(`${entry[0]}=${entry[1]}\0`);
          view.setUint32(entryOffset, valueOffset, true);
          entryOffset += 4;
          bytes.set(data, valueOffset);
          valueOffset += data.byteLength;
        }
        return Promise.resolve(Errno.success);
      },
      fd_prestat_get: async (memory, fd11, bufPtr) => {
        try {
          const next = preStats.next();
          if (next.done === true) {
            fileDescriptors.switchToRunning(fd11);
            return Errno.badf;
          }
          const [mountPoint, driver] = next.value;
          const fileDescriptor = await driver.fd_create_prestat_fd(fd11);
          fileDescriptors.add(fileDescriptor);
          fileDescriptors.setRoot(driver, fileDescriptor);
          $preStatDirnames.set(fileDescriptor.fd, mountPoint);
          const view = new DataView(memory);
          const prestat2 = Prestat.create(view, bufPtr);
          prestat2.preopentype = Preopentype.dir;
          prestat2.len = $encoder.encode(mountPoint).byteLength;
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_prestat_dir_name: (memory, fd11, pathPtr, pathLen) => {
        try {
          const fileDescriptor = fileDescriptors.get(fd11);
          const dirname2 = $preStatDirnames.get(fileDescriptor.fd);
          if (dirname2 === void 0) {
            return Promise.resolve(Errno.badf);
          }
          const bytes = $encoder.encode(dirname2);
          if (bytes.byteLength !== pathLen) {
            Errno.badmsg;
          }
          const raw = new Uint8Array(memory, pathPtr);
          raw.set(bytes);
          return Promise.resolve(Errno.success);
        } catch (error2) {
          return Promise.resolve(handleError(error2));
        }
      }
    };
    function handleError(error2, def = Errno.badf) {
      if (error2 instanceof WasiError) {
        return error2.errno;
      } else if (error2 instanceof vscode.FileSystemError) {
        return code2Wasi.asErrno(error2.code);
      }
      return def;
    }
    return result;
  }
  EnvironmentWasiService2.create = create8;
})(EnvironmentWasiService || (EnvironmentWasiService = {}));
var Clock;
((Clock2) => {
  function create8() {
    const thread_start = ral_default().clock.realtime();
    function now3(id3, _precision) {
      switch (id3) {
        case Clockid.realtime:
          return ral_default().clock.realtime();
        case Clockid.monotonic:
          return ral_default().clock.monotonic();
        case Clockid.process_cputime_id:
        case Clockid.thread_cputime_id:
          return ral_default().clock.monotonic() - thread_start;
        default:
          throw new WasiError(Errno.inval);
      }
    }
    return {
      now: now3
    };
  }
  Clock2.create = create8;
})(Clock || (Clock = {}));
var ClockWasiService;
((ClockWasiService2) => {
  function create8(clock) {
    const $clock = clock;
    const result = {
      clock_res_get: (memory, id3, timestamp_ptr) => {
        const view = new DataView(memory);
        switch (id3) {
          case Clockid.realtime:
          case Clockid.monotonic:
          case Clockid.process_cputime_id:
          case Clockid.thread_cputime_id:
            view.setBigUint64(timestamp_ptr, 1n, true);
            return Promise.resolve(Errno.success);
          default:
            view.setBigUint64(timestamp_ptr, 0n, true);
            return Promise.resolve(Errno.inval);
        }
      },
      clock_time_get: (memory, id3, precision, timestamp_ptr) => {
        const time = $clock.now(id3, precision);
        const view = new DataView(memory);
        view.setBigUint64(timestamp_ptr, time, true);
        return Promise.resolve(Errno.success);
      }
    };
    return result;
  }
  ClockWasiService2.create = create8;
})(ClockWasiService || (ClockWasiService = {}));
var DeviceWasiService;
((DeviceWasiService2) => {
  function create8(deviceDrivers, fileDescriptors, clock, virtualRootFileSystem, options) {
    const $directoryEntries = /* @__PURE__ */ new Map();
    const $clock = clock;
    const $encoder = ral_default().TextEncoder.create(options?.encoding);
    const $decoder = ral_default().TextDecoder.create(options?.encoding);
    const $path = ral_default().path;
    const result = {
      fd_advise: async (_memory, fd11, offset, length, advise3) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_advise);
          await getDeviceDriver(fileDescriptor).fd_advise(fileDescriptor, offset, length, advise3);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_allocate: async (_memory, fd11, offset, len) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_allocate);
          await getDeviceDriver(fileDescriptor).fd_allocate(fileDescriptor, offset, len);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_close: async (_memory, fd11) => {
        const fileDescriptor = getFileDescriptor(fd11);
        try {
          await getDeviceDriver(fileDescriptor).fd_close(fileDescriptor);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        } finally {
          fileDescriptors.delete(fileDescriptor);
          if (fileDescriptor.dispose !== void 0) {
            await fileDescriptor.dispose();
          }
        }
      },
      fd_datasync: async (_memory, fd11) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_datasync);
          await getDeviceDriver(fileDescriptor).fd_datasync(fileDescriptor);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_fdstat_get: async (memory, fd11, fdstat_ptr) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          await getDeviceDriver(fileDescriptor).fd_fdstat_get(fileDescriptor, Fdstat.create(new DataView(memory), fdstat_ptr));
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_fdstat_set_flags: async (_memory, fd11, fdflags11) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_fdstat_set_flags);
          await getDeviceDriver(fileDescriptor).fd_fdstat_set_flags(fileDescriptor, fdflags11);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_filestat_get: async (memory, fd11, filestat_ptr) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_filestat_get);
          await getDeviceDriver(fileDescriptor).fd_filestat_get(fileDescriptor, Filestat.create(new DataView(memory), filestat_ptr));
          return Errno.success;
        } catch (error2) {
          return handleError(error2, Errno.perm);
        }
      },
      fd_filestat_set_size: async (_memory, fd11, size) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_filestat_set_size);
          await getDeviceDriver(fileDescriptor).fd_filestat_set_size(fileDescriptor, size);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_filestat_set_times: async (_memory, fd11, atim, mtim, fst_flags) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_filestat_set_times);
          await getDeviceDriver(fileDescriptor).fd_filestat_set_times(fileDescriptor, atim, mtim, fst_flags);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_pread: async (memory, fd11, iovs_ptr, iovs_len, offset, bytesRead_ptr) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_read | Rights.fd_seek);
          const view = new DataView(memory);
          const buffers = read_iovs(memory, iovs_ptr, iovs_len);
          const bytesRead = await getDeviceDriver(fileDescriptor).fd_pread(fileDescriptor, offset, buffers);
          view.setUint32(bytesRead_ptr, bytesRead, true);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_pwrite: async (memory, fd11, ciovs_ptr, ciovs_len, offset, bytesWritten_ptr) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_write | Rights.fd_seek);
          const view = new DataView(memory);
          const buffers = read_ciovs(memory, ciovs_ptr, ciovs_len);
          const bytesWritten = await getDeviceDriver(fileDescriptor).fd_pwrite(fileDescriptor, offset, buffers);
          view.setUint32(bytesWritten_ptr, bytesWritten, true);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_read: async (memory, fd11, iovs_ptr, iovs_len, bytesRead_ptr) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_read);
          const view = new DataView(memory);
          const buffers = read_iovs(memory, iovs_ptr, iovs_len);
          const bytesRead = await getDeviceDriver(fileDescriptor).fd_read(fileDescriptor, buffers);
          view.setUint32(bytesRead_ptr, bytesRead, true);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_readdir: async (memory, fd11, buf_ptr, buf_len, cookie, buf_used_ptr) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_readdir);
          fileDescriptor.assertIsDirectory();
          const driver = getDeviceDriver(fileDescriptor);
          const view = new DataView(memory);
          if (cookie !== 0n && !$directoryEntries.has(fileDescriptor.fd)) {
            view.setUint32(buf_used_ptr, 0, true);
            return Errno.success;
          }
          if (cookie === 0n) {
            $directoryEntries.set(fileDescriptor.fd, await driver.fd_readdir(fileDescriptor));
          }
          const entries = $directoryEntries.get(fileDescriptor.fd);
          if (entries === void 0) {
            throw new WasiError(Errno.badmsg);
          }
          let i = Number(cookie);
          let ptr = buf_ptr;
          let spaceLeft = buf_len;
          for (; i < entries.length && spaceLeft >= Dirent.size; i++) {
            const entry = entries[i];
            const name = entry.d_name;
            const nameBytes = $encoder.encode(name);
            const dirent2 = Dirent.create(view, ptr);
            dirent2.d_next = BigInt(i + 1);
            dirent2.d_ino = entry.d_ino;
            dirent2.d_type = entry.d_type;
            dirent2.d_namlen = nameBytes.byteLength;
            spaceLeft -= Dirent.size;
            const spaceForName = Math.min(spaceLeft, nameBytes.byteLength);
            new Uint8Array(memory, ptr + Dirent.size, spaceForName).set(nameBytes.subarray(0, spaceForName));
            ptr += Dirent.size + spaceForName;
            spaceLeft -= spaceForName;
          }
          if (i === entries.length) {
            view.setUint32(buf_used_ptr, ptr - buf_ptr, true);
            $directoryEntries.delete(fileDescriptor.fd);
          } else {
            view.setUint32(buf_used_ptr, buf_len, true);
          }
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_seek: async (memory, fd11, offset, whence3, new_offset_ptr) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          if (whence3 === Whence.cur && offset === 0n && !fileDescriptor.containsBaseRights(Rights.fd_seek) && !fileDescriptor.containsBaseRights(Rights.fd_tell)) {
            throw new WasiError(Errno.perm);
          } else {
            fileDescriptor.assertBaseRights(Rights.fd_seek);
          }
          const view = new DataView(memory);
          const newOffset = await getDeviceDriver(fileDescriptor).fd_seek(fileDescriptor, offset, whence3);
          view.setBigUint64(new_offset_ptr, BigInt(newOffset), true);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_renumber: (_memory, fd11, to) => {
        try {
          if (fd11 < fileDescriptors.firstRealFileDescriptor || to < fileDescriptors.firstRealFileDescriptor) {
            return Promise.resolve(Errno.notsup);
          }
          if (fileDescriptors.has(to)) {
            return Promise.resolve(Errno.badf);
          }
          const fileDescriptor = getFileDescriptor(fd11);
          const toFileDescriptor = fileDescriptor.with({ fd: to });
          fileDescriptors.delete(fileDescriptor);
          fileDescriptors.add(toFileDescriptor);
          return Promise.resolve(Errno.success);
        } catch (error2) {
          return Promise.resolve(handleError(error2));
        }
      },
      fd_sync: async (_memory, fd11) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_sync);
          await getDeviceDriver(fileDescriptor).fd_sync(fileDescriptor);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_tell: async (memory, fd11, offset_ptr) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_tell | Rights.fd_seek);
          const view = new DataView(memory);
          const offset = await getDeviceDriver(fileDescriptor).fd_tell(fileDescriptor);
          view.setBigUint64(offset_ptr, BigInt(offset), true);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      fd_write: async (memory, fd11, ciovs_ptr, ciovs_len, bytesWritten_ptr) => {
        try {
          const fileDescriptor = getFileDescriptor(fd11);
          fileDescriptor.assertBaseRights(Rights.fd_write);
          const view = new DataView(memory);
          const buffers = read_ciovs(memory, ciovs_ptr, ciovs_len);
          const bytesWritten = await getDeviceDriver(fileDescriptor).fd_write(fileDescriptor, buffers);
          view.setUint32(bytesWritten_ptr, bytesWritten, true);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      path_create_directory: async (memory, fd11, path_ptr, path_len) => {
        try {
          const parentFileDescriptor = getFileDescriptor(fd11);
          parentFileDescriptor.assertBaseRights(Rights.path_create_directory);
          parentFileDescriptor.assertIsDirectory();
          const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
          if (fileDescriptor !== parentFileDescriptor) {
            fileDescriptor.assertBaseRights(Rights.path_create_directory);
            fileDescriptor.assertIsDirectory();
          }
          await deviceDriver.path_create_directory(fileDescriptor, path);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      path_filestat_get: async (memory, fd11, flags, path_ptr, path_len, filestat_ptr) => {
        try {
          const parentFileDescriptor = getFileDescriptor(fd11);
          parentFileDescriptor.assertBaseRights(Rights.path_filestat_get);
          parentFileDescriptor.assertIsDirectory();
          const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
          if (fileDescriptor !== parentFileDescriptor) {
            fileDescriptor.assertBaseRights(Rights.path_filestat_get);
            fileDescriptor.assertIsDirectory();
          }
          await deviceDriver.path_filestat_get(fileDescriptor, flags, path, Filestat.create(new DataView(memory), filestat_ptr));
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      path_filestat_set_times: async (memory, fd11, flags, path_ptr, path_len, atim, mtim, fst_flags) => {
        try {
          const parentFileDescriptor = getFileDescriptor(fd11);
          parentFileDescriptor.assertBaseRights(Rights.path_filestat_set_times);
          parentFileDescriptor.assertIsDirectory();
          const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
          if (fileDescriptor !== parentFileDescriptor) {
            fileDescriptor.assertBaseRights(Rights.path_filestat_get);
            fileDescriptor.assertIsDirectory();
          }
          await deviceDriver.path_filestat_set_times(fileDescriptor, flags, path, atim, mtim, fst_flags);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      path_link: async (memory, old_fd, old_flags, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) => {
        try {
          const oldParentFileDescriptor = getFileDescriptor(old_fd);
          oldParentFileDescriptor.assertBaseRights(Rights.path_link_source);
          oldParentFileDescriptor.assertIsDirectory();
          const newParentFileDescriptor = getFileDescriptor(new_fd);
          newParentFileDescriptor.assertBaseRights(Rights.path_link_target);
          newParentFileDescriptor.assertIsDirectory();
          if (oldParentFileDescriptor.deviceId !== newParentFileDescriptor.deviceId) {
            return Errno.nosys;
          }
          const [oldDeviceDriver, oldFileDescriptor, oldPath] = getDeviceDriverWithPath(oldParentFileDescriptor, $decoder.decode(new Uint8Array(memory, old_path_ptr, old_path_len)));
          const [newDeviceDriver, newFileDescriptor, newPath] = getDeviceDriverWithPath(newParentFileDescriptor, $decoder.decode(new Uint8Array(memory, new_path_ptr, new_path_len)));
          if (oldDeviceDriver !== newDeviceDriver || oldFileDescriptor.deviceId !== newFileDescriptor.deviceId) {
            return Errno.nosys;
          }
          if (oldFileDescriptor !== oldParentFileDescriptor) {
            oldFileDescriptor.assertBaseRights(Rights.path_link_source);
            oldFileDescriptor.assertIsDirectory();
          }
          if (newFileDescriptor !== newParentFileDescriptor) {
            newFileDescriptor.assertBaseRights(Rights.path_link_target);
            newFileDescriptor.assertIsDirectory();
          }
          await oldDeviceDriver.path_link(oldFileDescriptor, old_flags, oldPath, newFileDescriptor, newPath);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      path_open: async (memory, fd11, dirflags, path_ptr, path_len, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fd_ptr) => {
        try {
          const parentFileDescriptor = getFileDescriptor(fd11);
          parentFileDescriptor.assertBaseRights(Rights.path_open);
          parentFileDescriptor.assertFdflags(fdflags11);
          parentFileDescriptor.assertOflags(oflags8);
          const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
          if (fileDescriptor !== parentFileDescriptor) {
            fileDescriptor.assertBaseRights(Rights.path_open);
            fileDescriptor.assertFdflags(fdflags11);
            fileDescriptor.assertOflags(oflags8);
          }
          const result2 = await deviceDriver.path_open(fileDescriptor, dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fileDescriptors);
          fileDescriptors.add(result2);
          const view = new DataView(memory);
          view.setUint32(fd_ptr, result2.fd, true);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      path_readlink: async (memory, fd11, path_ptr, path_len, buf_ptr, buf_len, result_size_ptr) => {
        try {
          const parentFileDescriptor = getFileDescriptor(fd11);
          parentFileDescriptor.assertBaseRights(Rights.path_readlink);
          parentFileDescriptor.assertIsDirectory();
          const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
          if (fileDescriptor !== parentFileDescriptor) {
            fileDescriptor.assertBaseRights(Rights.path_readlink);
            fileDescriptor.assertIsDirectory();
          }
          const target = $encoder.encode(await deviceDriver.path_readlink(fileDescriptor, path));
          if (target.byteLength > buf_len) {
            return Errno.inval;
          }
          new Uint8Array(memory, buf_ptr, buf_len).set(target);
          new DataView(memory).setUint32(result_size_ptr, target.byteLength, true);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      path_remove_directory: async (memory, fd11, path_ptr, path_len) => {
        try {
          const parentFileDescriptor = getFileDescriptor(fd11);
          parentFileDescriptor.assertBaseRights(Rights.path_remove_directory);
          parentFileDescriptor.assertIsDirectory();
          const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
          if (fileDescriptor !== parentFileDescriptor) {
            fileDescriptor.assertBaseRights(Rights.path_remove_directory);
            fileDescriptor.assertIsDirectory();
          }
          await deviceDriver.path_remove_directory(fileDescriptor, path);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      path_rename: async (memory, old_fd, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) => {
        try {
          const oldParentFileDescriptor = getFileDescriptor(old_fd);
          oldParentFileDescriptor.assertBaseRights(Rights.path_rename_source);
          oldParentFileDescriptor.assertIsDirectory();
          const newParentFileDescriptor = getFileDescriptor(new_fd);
          newParentFileDescriptor.assertBaseRights(Rights.path_rename_target);
          newParentFileDescriptor.assertIsDirectory();
          const [oldDeviceDriver, oldFileDescriptor, oldPath] = getDeviceDriverWithPath(oldParentFileDescriptor, $decoder.decode(new Uint8Array(memory, old_path_ptr, old_path_len)));
          const [newDeviceDriver, newFileDescriptor, newPath] = getDeviceDriverWithPath(newParentFileDescriptor, $decoder.decode(new Uint8Array(memory, new_path_ptr, new_path_len)));
          if (oldDeviceDriver !== newDeviceDriver) {
            return Errno.nosys;
          }
          if (oldFileDescriptor !== oldParentFileDescriptor) {
            oldFileDescriptor.assertBaseRights(Rights.path_rename_source);
            oldFileDescriptor.assertIsDirectory();
          }
          if (newFileDescriptor !== newParentFileDescriptor) {
            newFileDescriptor.assertBaseRights(Rights.path_rename_target);
            newFileDescriptor.assertIsDirectory();
          }
          await oldDeviceDriver.path_rename(oldFileDescriptor, oldPath, newFileDescriptor, newPath);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      path_symlink: async (memory, old_path_ptr, old_path_len, fd11, new_path_ptr, new_path_len) => {
        try {
          const parentFileDescriptor = getFileDescriptor(fd11);
          parentFileDescriptor.assertBaseRights(Rights.path_symlink);
          parentFileDescriptor.assertIsDirectory();
          const [oldDeviceDriver, oldFileDescriptor, oldPath] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, old_path_ptr, old_path_len)));
          const [newDeviceDriver, newFileDescriptor, newPath] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, new_path_ptr, new_path_len)));
          if (oldDeviceDriver !== newDeviceDriver || oldFileDescriptor !== newFileDescriptor) {
            return Errno.nosys;
          }
          if (oldFileDescriptor !== parentFileDescriptor) {
            oldFileDescriptor.assertBaseRights(Rights.path_symlink);
            oldFileDescriptor.assertIsDirectory();
          }
          await oldDeviceDriver.path_symlink(oldPath, oldFileDescriptor, newPath);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      path_unlink_file: async (memory, fd11, path_ptr, path_len) => {
        try {
          const parentFileDescriptor = getFileDescriptor(fd11);
          parentFileDescriptor.assertBaseRights(Rights.path_unlink_file);
          parentFileDescriptor.assertIsDirectory();
          const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
          if (fileDescriptor !== parentFileDescriptor) {
            fileDescriptor.assertBaseRights(Rights.path_unlink_file);
            fileDescriptor.assertIsDirectory();
          }
          await deviceDriver.path_unlink_file(fileDescriptor, path);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      poll_oneoff: async (memory, input, output, subscriptions, result_size_ptr) => {
        try {
          const view = new DataView(memory);
          let { events, timeout: timeout3 } = await handleSubscriptions(view, input, subscriptions);
          if (timeout3 !== void 0 && timeout3 !== 0n) {
            await new Promise((resolve) => {
              ral_default().timer.setTimeout(resolve, BigInts.asNumber(timeout3 / 1000000n));
            });
            events = (await handleSubscriptions(view, input, subscriptions)).events;
          }
          let event_offset = output;
          for (const item of events) {
            const event2 = Event.create(view, event_offset);
            event2.userdata = item.userdata;
            event2.type = item.type;
            event2.error = item.error;
            event2.fd_readwrite.nbytes = item.fd_readwrite.nbytes;
            event2.fd_readwrite.flags = item.fd_readwrite.flags;
            event_offset += Event.size;
          }
          view.setUint32(result_size_ptr, events.length, true);
          return Errno.success;
        } catch (error2) {
          return handleError(error2);
        }
      },
      proc_exit: async (_memory, _rval) => {
        return Promise.resolve(Errno.success);
      },
      sched_yield: () => {
        return Promise.resolve(Errno.success);
      },
      random_get: (memory, buf, buf_len) => {
        const random3 = ral_default().crypto.randomGet(buf_len);
        new Uint8Array(memory, buf, buf_len).set(random3);
        return Promise.resolve(Errno.success);
      },
      sock_accept: (_memory, _fd, _flags4, _result_fd_ptr) => {
        return Promise.resolve(Errno.nosys);
      },
      sock_recv: (_memory, _fd, _ri_data_ptr, _ri_data_len, _ri_flags, _ro_datalen_ptr, _roflags_ptr) => {
        return Promise.resolve(Errno.nosys);
      },
      sock_send: (_memory, _fd, _si_data_ptr, _si_data_len, _si_flags, _si_datalen_ptr) => {
        return Promise.resolve(Errno.nosys);
      },
      sock_shutdown: (_memory, _fd, _sdflags) => {
        return Promise.resolve(Errno.nosys);
      },
      thread_exit: async (_memory, _tid) => {
        return Promise.resolve(Errno.success);
      },
      "thread-spawn": async (_memory, _start_args_ptr) => {
        return Promise.resolve(Errno.nosys);
      }
    };
    async function handleSubscriptions(memory, input, subscriptions) {
      let subscription_offset = input;
      const events = [];
      let timeout3;
      for (let i = 0; i < subscriptions; i++) {
        const subscription2 = Subscription.create(memory, subscription_offset);
        const u = subscription2.u;
        switch (u.type) {
          case Eventtype.clock:
            const clockResult = handleClockSubscription(subscription2);
            timeout3 = clockResult.timeout;
            events.push(clockResult.event);
            break;
          case Eventtype.fd_read:
            const readEvent = await handleReadSubscription(subscription2);
            events.push(readEvent);
            break;
          case Eventtype.fd_write:
            const writeEvent = handleWriteSubscription(subscription2);
            events.push(writeEvent);
            break;
        }
        subscription_offset += Subscription.size;
      }
      return { events, timeout: timeout3 };
    }
    function handleClockSubscription(subscription2) {
      const result2 = {
        userdata: subscription2.userdata,
        type: Eventtype.clock,
        error: Errno.success,
        fd_readwrite: {
          nbytes: 0n,
          flags: 0
        }
      };
      const clock2 = subscription2.u.clock;
      let timeout3;
      if ((clock2.flags & Subclockflags.subscription_clock_abstime) !== 0) {
        const time = $clock.now(Clockid.realtime, 0n);
        timeout3 = BigInt(Math.max(0, BigInts.asNumber(time - clock2.timeout)));
      } else {
        timeout3 = clock2.timeout;
      }
      return { event: result2, timeout: timeout3 };
    }
    async function handleReadSubscription(subscription2) {
      const fd11 = subscription2.u.fd_read.file_descriptor;
      try {
        const fileDescriptor = getFileDescriptor(fd11);
        if (!fileDescriptor.containsBaseRights(Rights.poll_fd_readwrite) && !fileDescriptor.containsBaseRights(Rights.fd_read)) {
          throw new WasiError(Errno.perm);
        }
        const available = await getDeviceDriver(fileDescriptor).fd_bytesAvailable(fileDescriptor);
        return {
          userdata: subscription2.userdata,
          type: Eventtype.fd_read,
          error: Errno.success,
          fd_readwrite: {
            nbytes: available,
            flags: 0
          }
        };
      } catch (error2) {
        return {
          userdata: subscription2.userdata,
          type: Eventtype.fd_read,
          error: handleError(error2),
          fd_readwrite: {
            nbytes: 0n,
            flags: 0
          }
        };
      }
    }
    function handleWriteSubscription(subscription2) {
      const fd11 = subscription2.u.fd_write.file_descriptor;
      try {
        const fileDescriptor = getFileDescriptor(fd11);
        if (!fileDescriptor.containsBaseRights(Rights.poll_fd_readwrite) && !fileDescriptor.containsBaseRights(Rights.fd_write)) {
          throw new WasiError(Errno.perm);
        }
        return {
          userdata: subscription2.userdata,
          type: Eventtype.fd_write,
          error: Errno.success,
          fd_readwrite: {
            nbytes: 0n,
            flags: 0
          }
        };
      } catch (error2) {
        return {
          userdata: subscription2.userdata,
          type: Eventtype.fd_write,
          error: handleError(error2),
          fd_readwrite: {
            nbytes: 0n,
            flags: 0
          }
        };
      }
    }
    function handleError(error2, def = Errno.badf) {
      if (error2 instanceof WasiError) {
        return error2.errno;
      } else if (error2 instanceof vscode.FileSystemError) {
        return code2Wasi.asErrno(error2.code);
      }
      return def;
    }
    function read_ciovs(memory, iovs, iovsLen) {
      const view = new DataView(memory);
      const buffers = [];
      let ptr = iovs;
      for (let i = 0; i < iovsLen; i++) {
        const vec = Ciovec.create(view, ptr);
        const copy = new Uint8Array(vec.buf_len);
        copy.set(new Uint8Array(memory, vec.buf, vec.buf_len));
        buffers.push(copy);
        ptr += Ciovec.size;
      }
      return buffers;
    }
    function read_iovs(memory, iovs, iovsLen) {
      const view = new DataView(memory);
      const buffers = [];
      let ptr = iovs;
      for (let i = 0; i < iovsLen; i++) {
        const vec = Iovec.create(view, ptr);
        buffers.push(new Uint8Array(memory, vec.buf, vec.buf_len));
        ptr += Iovec.size;
      }
      return buffers;
    }
    function getDeviceDriver(fileDescriptor) {
      return deviceDrivers.get(fileDescriptor.deviceId);
    }
    function getDeviceDriverWithPath(fileDescriptor, path) {
      const result2 = deviceDrivers.get(fileDescriptor.deviceId);
      if (!$path.isAbsolute(path) && virtualRootFileSystem !== void 0 && virtualRootFileSystem !== result2 && FileSystemDeviceDriver.is(result2)) {
        path = $path.normalize(path);
        if (path.startsWith("..")) {
          const virtualPath = virtualRootFileSystem.makeVirtualPath(result2, path);
          if (virtualPath === void 0) {
            throw new WasiError(Errno.noent);
          }
          const rootDescriptor = fileDescriptors.getRoot(virtualRootFileSystem);
          if (rootDescriptor === void 0) {
            throw new WasiError(Errno.noent);
          }
          return [virtualRootFileSystem, rootDescriptor, virtualPath];
        }
      }
      return [result2, fileDescriptor, path];
    }
    function getFileDescriptor(fd11) {
      const result2 = fileDescriptors.get(fd11);
      if (result2 === void 0) {
        throw new WasiError(Errno.badf);
      }
      return result2;
    }
    return result;
  }
  DeviceWasiService2.create = create8;
})(DeviceWasiService || (DeviceWasiService = {}));
var FileSystemService;
((FileSystemService2) => {
  function create8(deviceDrivers, fileDescriptors, virtualRootFileSystem, preOpens, options) {
    const clock = Clock.create();
    return Object.assign(
      {},
      EnvironmentWasiService.create(fileDescriptors, "virtualRootFileSystem", preOpens.entries(), {}),
      DeviceWasiService.create(deviceDrivers, fileDescriptors, clock, virtualRootFileSystem, options)
    );
  }
  FileSystemService2.create = create8;
})(FileSystemService || (FileSystemService = {}));

// src/common/fileSystem.ts
var Filetypes;
((Filetypes2) => {
  function from(filetype5) {
    switch (filetype5) {
      case Filetype.directory:
        return 1 /* directory */;
      case Filetype.regular_file:
        return 2 /* regular_file */;
      case Filetype.character_device:
        return 3 /* character_device */;
      default:
        return 0 /* unknown */;
    }
  }
  Filetypes2.from = from;
  function to(filetype5) {
    switch (filetype5) {
      case 2 /* regular_file */:
        return Filetype.regular_file;
      case 1 /* directory */:
        return Filetype.directory;
      case 3 /* character_device */:
        return Filetype.character_device;
      default:
        return Filetype.unknown;
    }
  }
  Filetypes2.to = to;
})(Filetypes || (Filetypes = {}));
var BaseFileSystem = class {
  constructor(root) {
    __publicField(this, "inodeCounter");
    __publicField(this, "root");
    this.inodeCounter = 2n;
    this.root = root;
  }
  nextInode() {
    return this.inodeCounter++;
  }
  getRoot() {
    return this.root;
  }
  findNode(parentOrPath, p) {
    let parent;
    let path;
    if (typeof parentOrPath === "string") {
      parent = this.root;
      path = parentOrPath;
    } else {
      parent = parentOrPath;
      path = p;
    }
    const parts = this.getSegmentsFromPath(path);
    if (parts.length === 1) {
      if (parts[0] === ".") {
        return parent;
      } else if (parts[0] === "..") {
        return parent.parent;
      }
    }
    let current = parent;
    for (let i = 0; i < parts.length; i++) {
      switch (current.filetype) {
        case Filetype.regular_file:
          return void 0;
        case Filetype.directory:
          current = current.entries.get(parts[i]);
          if (current === void 0) {
            return void 0;
          }
          break;
      }
    }
    return current;
  }
  getSegmentsFromPath(path) {
    if (path.charAt(0) === "/") {
      path = path.substring(1);
    }
    if (path.charAt(path.length - 1) === "/") {
      path = path.substring(0, path.length - 1);
    }
    return path.normalize().split("/");
  }
};
var NodeDescriptor = class extends BaseFileDescriptor {
  constructor(deviceId, fd11, filetype5, rights_base, rights_inheriting, fdflags11, inode6, node) {
    super(deviceId, fd11, filetype5, rights_base, rights_inheriting, fdflags11, inode6);
    __publicField(this, "node");
    this.node = node;
    this.node.refs++;
  }
  dispose() {
    this.node.refs--;
    return Promise.resolve();
  }
};
var FileNodeDescriptor = class _FileNodeDescriptor extends NodeDescriptor {
  constructor(deviceId, fd11, rights_base, fdflags11, inode6, node) {
    super(deviceId, fd11, Filetype.regular_file, rights_base, 0n, fdflags11, inode6, node);
    __publicField(this, "_cursor");
    this._cursor = 0n;
  }
  with(change) {
    return new _FileNodeDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode, this.node);
  }
  get cursor() {
    return this._cursor;
  }
  set cursor(value) {
    if (value < 0) {
      throw new WasiError(Errno.inval);
    }
    this._cursor = value;
  }
};
var CharacterDeviceNodeDescriptor = class _CharacterDeviceNodeDescriptor extends NodeDescriptor {
  constructor(deviceId, fd11, rights_base, fdflags11, inode6, node) {
    super(deviceId, fd11, Filetype.regular_file, rights_base, 0n, fdflags11, inode6, node);
  }
  with(change) {
    return new _CharacterDeviceNodeDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode, this.node);
  }
};
var DirectoryNodeDescriptor = class _DirectoryNodeDescriptor extends NodeDescriptor {
  constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6, node) {
    super(deviceId, fd11, Filetype.directory, rights_base, rights_inheriting, fdflags11, inode6, node);
  }
  with(change) {
    return new _DirectoryNodeDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode, this.node);
  }
  childDirectoryRights(requested_rights, fileOnlyBaseRights) {
    return this.rights_inheriting & requested_rights & ~fileOnlyBaseRights;
  }
  childFileRights(requested_rights, directoryOnlyBaseRights) {
    return this.rights_inheriting & requested_rights & ~directoryOnlyBaseRights;
  }
};
var WasmRootFileSystemImpl = class {
  constructor(info, fileDescriptors) {
    __publicField(this, "deviceDrivers");
    __publicField(this, "preOpens");
    __publicField(this, "fileDescriptors");
    __publicField(this, "service");
    __publicField(this, "virtualFileSystem");
    __publicField(this, "singleFileSystem");
    this.deviceDrivers = info.deviceDrivers;
    this.preOpens = info.preOpens;
    this.fileDescriptors = fileDescriptors;
    if (info.kind === "virtual") {
      this.service = FileSystemService.create(info.deviceDrivers, fileDescriptors, info.fileSystem, info.preOpens, {});
      this.virtualFileSystem = info.fileSystem;
    } else {
      this.service = FileSystemService.create(info.deviceDrivers, fileDescriptors, void 0, info.preOpens, {});
      this.singleFileSystem = info.fileSystem;
    }
  }
  async initialize() {
    let fd11 = 3;
    let errno3;
    const memory = new ArrayBuffer(1024);
    do {
      errno3 = await this.service.fd_prestat_get(memory, fd11++, 0);
    } while (errno3 === Errno.success);
  }
  getDeviceDrivers() {
    return Array.from(this.deviceDrivers.values());
  }
  getPreOpenDirectories() {
    return this.preOpens;
  }
  getVirtualRootFileSystem() {
    return this.virtualFileSystem;
  }
  /**
   * A `FileSystemDeviceDriver` facade that routes every operation to the driver
   * that actually owns the file descriptor it's given, by `deviceId` - the way
   * `FileSystemService` dispatches wasip1 syscalls.
   *
   * Needed because this root's own driver only handles descriptors it created
   * itself (e.g. the prestat root, or a virtual directory entry between mount
   * points). Crossing into an actual mount point (`path_open` resolving into
   * `/workspace`, say) returns a descriptor owned by *that* mount's driver, and
   * every later call against it (`fd_readdir`, `fd_pread`, `fd_close`, ...) must
   * go to that same driver, not back to this root's.
   */
  getDeviceDriverFacade() {
    const root = this.virtualFileSystem ?? this.singleFileSystem;
    const deviceDrivers = this.deviceDrivers;
    const driverFor = (fileDescriptor) => {
      const driver = deviceDrivers.get(fileDescriptor.deviceId);
      return FileSystemDeviceDriver.is(driver) ? driver : root;
    };
    const borrowedMountRoots = /* @__PURE__ */ new WeakSet();
    return {
      ...root,
      fd_close: (fileDescriptor) => borrowedMountRoots.has(fileDescriptor) ? Promise.resolve() : driverFor(fileDescriptor).fd_close(fileDescriptor),
      fd_filestat_get: (fileDescriptor, result) => driverFor(fileDescriptor).fd_filestat_get(fileDescriptor, result),
      fd_readdir: (fileDescriptor) => driverFor(fileDescriptor).fd_readdir(fileDescriptor),
      fd_pread: (fileDescriptor, offset, buffers) => driverFor(fileDescriptor).fd_pread(fileDescriptor, offset, buffers),
      fd_pwrite: (fileDescriptor, offset, buffers) => driverFor(fileDescriptor).fd_pwrite(fileDescriptor, offset, buffers),
      fd_filestat_set_size: (fileDescriptor, size) => driverFor(fileDescriptor).fd_filestat_set_size(fileDescriptor, size),
      path_filestat_get: (fileDescriptor, flags, path, result) => driverFor(fileDescriptor).path_filestat_get(fileDescriptor, flags, path, result),
      path_open: async (fileDescriptor, dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider) => {
        const sourceDriver = driverFor(fileDescriptor);
        const result = await sourceDriver.path_open(fileDescriptor, dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider);
        if (driverFor(result) !== sourceDriver) {
          borrowedMountRoots.add(result);
        }
        return result;
      },
      path_create_directory: (fileDescriptor, path) => driverFor(fileDescriptor).path_create_directory(fileDescriptor, path),
      path_unlink_file: (fileDescriptor, path) => driverFor(fileDescriptor).path_unlink_file(fileDescriptor, path),
      path_remove_directory: (fileDescriptor, path) => driverFor(fileDescriptor).path_remove_directory(fileDescriptor, path),
      path_rename: (fileDescriptor, old_path, newFileDescriptor, new_path) => {
        const driver = driverFor(fileDescriptor);
        if (driver !== driverFor(newFileDescriptor)) {
          throw new WasiError(Errno.xdev);
        }
        return driver.path_rename(fileDescriptor, old_path, newFileDescriptor, new_path);
      },
      // The prestat root is always this root's own descriptor, never a mount's.
      fd_create_prestat_fd: (fd11) => root.fd_create_prestat_fd(fd11)
    };
  }
  async toVSCode(path) {
    try {
      const [deviceDriver, relativePath] = this.getDeviceDriver(path);
      if (deviceDriver === void 0) {
        return void 0;
      }
      return deviceDriver.joinPath(...relativePath.split("/"));
    } catch (error2) {
      if (error2 instanceof WasiError && error2.errno === Errno.noent) {
        return void 0;
      }
      throw error2;
    }
  }
  async toWasm(uri2) {
    try {
      const [mountPoint, root] = this.getMountPoint(uri2);
      if (mountPoint === void 0) {
        return void 0;
      }
      const relative = uri2.toString().substring(root.toString().length + 1);
      return ral_default().path.join(mountPoint, relative);
    } catch (error2) {
      if (error2 instanceof WasiError && error2.errno === Errno.noent) {
        return void 0;
      }
      throw error2;
    }
  }
  async stat(path) {
    const [fileDescriptor, relativePath] = this.getFileDescriptor(path);
    if (fileDescriptor !== void 0) {
      const deviceDriver = this.deviceDrivers.get(fileDescriptor.deviceId);
      if (deviceDriver !== void 0 && deviceDriver.kind === "fileSystem") {
        const result = Filestat.createHeap();
        await deviceDriver.path_filestat_get(fileDescriptor, Lookupflags.none, relativePath, result);
        return { filetype: Filetypes.from(result.filetype) };
      }
    }
    throw new WasiError(Errno.noent);
  }
  getFileDescriptor(path) {
    if (this.virtualFileSystem !== void 0) {
      const [deviceDriver, rest] = this.virtualFileSystem.getDeviceDriver(path);
      if (deviceDriver !== void 0) {
        return [this.fileDescriptors.getRoot(deviceDriver), rest];
      } else {
        return [this.fileDescriptors.getRoot(this.virtualFileSystem), path];
      }
    } else if (this.singleFileSystem !== void 0) {
      return [this.fileDescriptors.getRoot(this.singleFileSystem), path];
    } else {
      return [void 0, path];
    }
  }
  getDeviceDriver(path) {
    if (this.virtualFileSystem !== void 0) {
      return this.virtualFileSystem.getDeviceDriver(path);
    } else if (this.singleFileSystem !== void 0) {
      return [this.singleFileSystem, path];
    } else {
      return [void 0, path];
    }
  }
  getMountPoint(uri2) {
    if (this.virtualFileSystem !== void 0) {
      return this.virtualFileSystem.getMountPoint(uri2);
    } else if (this.singleFileSystem !== void 0) {
      const uriStr = uri2.toString();
      const rootStr = this.singleFileSystem.uri.toString();
      if (uriStr === rootStr || uriStr.startsWith(rootStr) && uriStr.charAt(rootStr.length) === "/") {
        return ["/", this.singleFileSystem.uri];
      }
    }
    return [void 0, uri2];
  }
};

// src/common/kernel.ts
var import_vscode7 = require("vscode");

// src/common/preview1/consoleDriver.ts
var import_vscode = require("vscode");
var ConsoleBaseRights = Rights.fd_read | Rights.fd_fdstat_set_flags | Rights.fd_write | Rights.fd_filestat_get | Rights.poll_fd_readwrite;
var ConsoleInheritingRights = 0n;
var ConsoleFileDescriptor = class _ConsoleFileDescriptor extends BaseFileDescriptor {
  constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6) {
    super(deviceId, fd11, Filetype.character_device, rights_base, rights_inheriting, fdflags11, inode6);
  }
  with(change) {
    return new _ConsoleFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
  }
};
var uri = import_vscode.Uri.from({ scheme: "wasi-console", authority: "f36f1dd6-913a-417f-a53c-360730fde485" });
function create(deviceId) {
  let inodeCounter = 0n;
  const decoder2 = ral_default().TextDecoder.create();
  function createConsoleFileDescriptor(fd11) {
    return new ConsoleFileDescriptor(deviceId, fd11, ConsoleBaseRights, ConsoleInheritingRights, 0, inodeCounter++);
  }
  const deviceDriver = {
    kind: "character" /* character */,
    id: deviceId,
    uri,
    createStdioFileDescriptor(fd11) {
      return createConsoleFileDescriptor(fd11);
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_filestat_get(fileDescriptor, result) {
      result.dev = fileDescriptor.deviceId;
      result.ino = fileDescriptor.inode;
      result.filetype = Filetype.character_device;
      result.nlink = 0n;
      result.size = 101n;
      const now3 = BigInt(Date.now());
      result.atim = now3;
      result.ctim = now3;
      result.mtim = now3;
      return Promise.resolve();
    },
    fd_write(_fileDescriptor, buffers) {
      let buffer;
      if (buffers.length === 1) {
        buffer = buffers[0];
      } else {
        const byteLength = buffers.reduce((prev, current) => prev + current.length, 0);
        buffer = new Uint8Array(byteLength);
        let offset = 0;
        for (const item of buffers) {
          buffer.set(item, offset);
          offset = item.byteLength;
        }
      }
      ral_default().console.log(decoder2.decode(buffer));
      return Promise.resolve(buffer.byteLength);
    }
  };
  return Object.assign({}, NoSysDeviceDriver, deviceDriver);
}

// src/common/vscodeFileSystemDriver.ts
var import_vscode2 = require("vscode");

// src/common/linkedMap.ts
var Touch;
((Touch2) => {
  Touch2.None = 0;
  Touch2.First = 1;
  Touch2.AsOld = Touch2.First;
  Touch2.Last = 2;
  Touch2.AsNew = Touch2.Last;
})(Touch || (Touch = {}));
var _a;
var LinkedMap = class {
  constructor() {
    __publicField(this, _a, "LinkedMap");
    __publicField(this, "_map");
    __publicField(this, "_head");
    __publicField(this, "_tail");
    __publicField(this, "_size");
    __publicField(this, "_state");
    this._map = /* @__PURE__ */ new Map();
    this._head = void 0;
    this._tail = void 0;
    this._size = 0;
    this._state = 0;
  }
  clear() {
    this._map.clear();
    this._head = void 0;
    this._tail = void 0;
    this._size = 0;
    this._state++;
  }
  isEmpty() {
    return !this._head && !this._tail;
  }
  get size() {
    return this._size;
  }
  get first() {
    return this._head?.value;
  }
  get last() {
    return this._tail?.value;
  }
  has(key) {
    return this._map.has(key);
  }
  get(key, touch3 = Touch.None) {
    const item = this._map.get(key);
    if (!item) {
      return void 0;
    }
    if (touch3 !== Touch.None) {
      this.touch(item, touch3);
    }
    return item.value;
  }
  set(key, value, touch3 = Touch.None) {
    let item = this._map.get(key);
    if (item) {
      item.value = value;
      if (touch3 !== Touch.None) {
        this.touch(item, touch3);
      }
    } else {
      item = { key, value, next: void 0, previous: void 0 };
      switch (touch3) {
        case Touch.None:
          this.addItemLast(item);
          break;
        case Touch.First:
          this.addItemFirst(item);
          break;
        case Touch.Last:
          this.addItemLast(item);
          break;
        default:
          this.addItemLast(item);
          break;
      }
      this._map.set(key, item);
      this._size++;
    }
    return this;
  }
  delete(key) {
    return !!this.remove(key);
  }
  remove(key) {
    const item = this._map.get(key);
    if (!item) {
      return void 0;
    }
    this._map.delete(key);
    this.removeItem(item);
    this._size--;
    return item.value;
  }
  shift() {
    if (!this._head && !this._tail) {
      return void 0;
    }
    if (!this._head || !this._tail) {
      throw new Error("Invalid list");
    }
    const item = this._head;
    this._map.delete(item.key);
    this.removeItem(item);
    this._size--;
    return item.value;
  }
  forEach(callbackfn, thisArg) {
    const state = this._state;
    let current = this._head;
    while (current) {
      if (thisArg) {
        callbackfn.bind(thisArg)(current.value, current.key, this);
      } else {
        callbackfn(current.value, current.key, this);
      }
      if (this._state !== state) {
        throw new Error(`LinkedMap got modified during iteration.`);
      }
      current = current.next;
    }
  }
  keys() {
    const state = this._state;
    let current = this._head;
    const iterator = {
      [Symbol.iterator]: () => {
        return iterator;
      },
      next: () => {
        if (this._state !== state) {
          throw new Error(`LinkedMap got modified during iteration.`);
        }
        if (current) {
          const result = { value: current.key, done: false };
          current = current.next;
          return result;
        } else {
          return { value: void 0, done: true };
        }
      }
    };
    return iterator;
  }
  values() {
    const state = this._state;
    let current = this._head;
    const iterator = {
      [Symbol.iterator]: () => {
        return iterator;
      },
      next: () => {
        if (this._state !== state) {
          throw new Error(`LinkedMap got modified during iteration.`);
        }
        if (current) {
          const result = { value: current.value, done: false };
          current = current.next;
          return result;
        } else {
          return { value: void 0, done: true };
        }
      }
    };
    return iterator;
  }
  entries() {
    const state = this._state;
    let current = this._head;
    const iterator = {
      [Symbol.iterator]: () => {
        return iterator;
      },
      next: () => {
        if (this._state !== state) {
          throw new Error(`LinkedMap got modified during iteration.`);
        }
        if (current) {
          const result = { value: [current.key, current.value], done: false };
          current = current.next;
          return result;
        } else {
          return { value: void 0, done: true };
        }
      }
    };
    return iterator;
  }
  [(_a = Symbol.toStringTag, Symbol.iterator)]() {
    return this.entries();
  }
  trimOld(newSize) {
    if (newSize >= this.size) {
      return;
    }
    if (newSize === 0) {
      this.clear();
      return;
    }
    let current = this._head;
    let currentSize = this.size;
    while (current && currentSize > newSize) {
      this._map.delete(current.key);
      current = current.next;
      currentSize--;
    }
    this._head = current;
    this._size = currentSize;
    if (current) {
      current.previous = void 0;
    }
    this._state++;
  }
  addItemFirst(item) {
    if (!this._head && !this._tail) {
      this._tail = item;
    } else if (!this._head) {
      throw new Error("Invalid list");
    } else {
      item.next = this._head;
      this._head.previous = item;
    }
    this._head = item;
    this._state++;
  }
  addItemLast(item) {
    if (!this._head && !this._tail) {
      this._head = item;
    } else if (!this._tail) {
      throw new Error("Invalid list");
    } else {
      item.previous = this._tail;
      this._tail.next = item;
    }
    this._tail = item;
    this._state++;
  }
  removeItem(item) {
    if (item === this._head && item === this._tail) {
      this._head = void 0;
      this._tail = void 0;
    } else if (item === this._head) {
      if (!item.next) {
        throw new Error("Invalid list");
      }
      item.next.previous = void 0;
      this._head = item.next;
    } else if (item === this._tail) {
      if (!item.previous) {
        throw new Error("Invalid list");
      }
      item.previous.next = void 0;
      this._tail = item.previous;
    } else {
      const next = item.next;
      const previous = item.previous;
      if (!next || !previous) {
        throw new Error("Invalid list");
      }
      next.previous = previous;
      previous.next = next;
    }
    item.next = void 0;
    item.previous = void 0;
    this._state++;
  }
  touch(item, touch3) {
    if (!this._head || !this._tail) {
      throw new Error("Invalid list");
    }
    if (touch3 !== Touch.First && touch3 !== Touch.Last) {
      return;
    }
    if (touch3 === Touch.First) {
      if (item === this._head) {
        return;
      }
      const next = item.next;
      const previous = item.previous;
      if (item === this._tail) {
        previous.next = void 0;
        this._tail = previous;
      } else {
        next.previous = previous;
        previous.next = next;
      }
      item.previous = void 0;
      item.next = this._head;
      this._head.previous = item;
      this._head = item;
      this._state++;
    } else if (touch3 === Touch.Last) {
      if (item === this._tail) {
        return;
      }
      const next = item.next;
      const previous = item.previous;
      if (item === this._head) {
        next.previous = void 0;
        this._head = next;
      } else {
        next.previous = previous;
        previous.next = next;
      }
      item.next = void 0;
      item.previous = this._tail;
      this._tail.next = item;
      this._tail = item;
      this._state++;
    }
  }
  toJSON() {
    const data = [];
    this.forEach((value, key) => {
      data.push([key, value]);
    });
    return data;
  }
  fromJSON(data) {
    this.clear();
    for (const [key, value] of data) {
      this.set(key, value);
    }
  }
};
var LRUCache = class extends LinkedMap {
  constructor(limit, ratio = 1) {
    super();
    __publicField(this, "_limit");
    __publicField(this, "_ratio");
    this._limit = limit;
    this._ratio = Math.min(Math.max(0, ratio), 1);
  }
  get limit() {
    return this._limit;
  }
  set limit(limit) {
    this._limit = limit;
    this.checkTrim();
  }
  get ratio() {
    return this._ratio;
  }
  set ratio(ratio) {
    this._ratio = Math.min(Math.max(0, ratio), 1);
    this.checkTrim();
  }
  get(key, touch3 = Touch.AsNew) {
    return super.get(key, touch3);
  }
  peek(key) {
    return super.get(key, Touch.None);
  }
  set(key, value) {
    super.set(key, value, Touch.Last);
    this.checkTrim();
    return this;
  }
  checkTrim() {
    if (this.size > this._limit) {
      this.trimOld(Math.round(this._limit * this._ratio));
    }
  }
};

// src/common/vscodeFileSystemDriver.ts
var _DirectoryBaseRights = Rights.fd_fdstat_set_flags | Rights.path_create_directory | Rights.path_create_file | Rights.path_link_source | Rights.path_link_target | Rights.path_open | Rights.fd_readdir | Rights.path_readlink | Rights.path_rename_source | Rights.path_rename_target | Rights.path_filestat_get | Rights.path_filestat_set_size | Rights.path_filestat_set_times | Rights.fd_filestat_get | Rights.fd_filestat_set_times | Rights.path_remove_directory | Rights.path_unlink_file | Rights.path_symlink;
var _DirectoryBaseRightsReadonly = _DirectoryBaseRights & Rights.ReadOnly;
function getDirectoryBaseRights(readOnly = false) {
  return readOnly ? _DirectoryBaseRightsReadonly : _DirectoryBaseRights;
}
var _FileBaseRights = Rights.fd_datasync | Rights.fd_read | Rights.fd_seek | Rights.fd_fdstat_set_flags | Rights.fd_sync | Rights.fd_tell | Rights.fd_write | Rights.fd_advise | Rights.fd_allocate | Rights.fd_filestat_get | Rights.fd_filestat_set_size | Rights.fd_filestat_set_times | Rights.poll_fd_readwrite;
var _FileBaseRightsReadOnly = _FileBaseRights & Rights.ReadOnly;
function getFileBaseRights(readOnly = false) {
  return readOnly ? _FileBaseRightsReadOnly : _FileBaseRights;
}
var _DirectoryInheritingRights = _DirectoryBaseRights | _FileBaseRights;
var _DirectoryInheritingRightsReadonly = _DirectoryInheritingRights & Rights.ReadOnly;
function getDirectoryInheritingRights(readOnly = false) {
  return readOnly ? _DirectoryInheritingRightsReadonly : _DirectoryInheritingRights;
}
var _FileInheritingRights = 0n;
var _FileInheritingRightsReadonly = _FileInheritingRights & Rights.ReadOnly;
function getFileInheritingRights(readOnly = false) {
  return readOnly ? _FileInheritingRightsReadonly : _FileInheritingRights;
}
var DirectoryOnlyBaseRights = getDirectoryBaseRights() & ~getFileBaseRights();
var FileOnlyBaseRights = getFileBaseRights() & ~getDirectoryBaseRights();
var StdInFileRights = Rights.fd_read | Rights.fd_seek | Rights.fd_tell | Rights.fd_advise | Rights.fd_filestat_get | Rights.poll_fd_readwrite;
var StdoutFileRights = getFileBaseRights() & ~Rights.fd_read;
var FileFileDescriptor = class _FileFileDescriptor extends BaseFileDescriptor {
  constructor(deviceId, fd11, rights_base, fdflags11, inode6) {
    super(deviceId, fd11, Filetype.regular_file, rights_base, 0n, fdflags11, inode6);
    /**
     * The cursor into the file's content;
     */
    __publicField(this, "_cursor");
    this._cursor = 0;
  }
  with(change) {
    return new _FileFileDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode);
  }
  get cursor() {
    return this._cursor;
  }
  set cursor(value) {
    if (value < 0) {
      throw new WasiError(Errno.inval);
    }
    this._cursor = value;
  }
};
var DirectoryFileDescriptor = class _DirectoryFileDescriptor extends BaseFileDescriptor {
  constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6) {
    super(deviceId, fd11, Filetype.directory, rights_base, rights_inheriting, fdflags11, inode6);
  }
  with(change) {
    return new _DirectoryFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
  }
  childDirectoryRights(requested_rights) {
    return this.rights_inheriting & requested_rights & ~FileOnlyBaseRights;
  }
  childFileRights(requested_rights) {
    return this.rights_inheriting & requested_rights & ~DirectoryOnlyBaseRights;
  }
};
var FileNode;
((FileNode4) => {
  function create8(id3, parent) {
    return {
      kind: 0 /* File */,
      inode: id3,
      refs: 0,
      parent,
      name: void 0
    };
  }
  FileNode4.create = create8;
})(FileNode || (FileNode = {}));
var DirectoryNode;
((DirectoryNode4) => {
  function create8(id3, parent) {
    return {
      kind: 1 /* Directory */,
      inode: id3,
      refs: 0,
      parent,
      name: void 0,
      entries: /* @__PURE__ */ new Map()
    };
  }
  DirectoryNode4.create = create8;
})(DirectoryNode || (DirectoryNode = {}));
var _FileSystem = class _FileSystem {
  constructor(vscfs) {
    __publicField(this, "vscfs");
    __publicField(this, "root");
    __publicField(this, "inodes");
    // Cache contents of files
    __publicField(this, "contents");
    // Cached stats for deleted files and directories if there is still
    // an open file descriptor
    __publicField(this, "stats");
    __publicField(this, "deletedNodes");
    __publicField(this, "pathCache");
    this.vscfs = vscfs;
    this.root = {
      kind: 1 /* Directory */,
      inode: _FileSystem.inodeCounter++,
      parent: void 0,
      refs: 1,
      name: "/",
      entries: /* @__PURE__ */ new Map()
    };
    this.inodes = /* @__PURE__ */ new Map();
    this.inodes.set(this.root.inode, this.root);
    this.contents = /* @__PURE__ */ new Map();
    this.stats = /* @__PURE__ */ new Map();
    this.deletedNodes = /* @__PURE__ */ new Map();
    this.pathCache = new LRUCache(256);
  }
  getRoot() {
    return this.root;
  }
  getUri(node, fsPath) {
    const paths2 = ral_default().path;
    const finalPath = fsPath === void 0 || fsPath === "." ? this.getPath(node) : paths2.join(this.getPath(node), fsPath);
    return this.vscfs.with({ path: paths2.join(this.vscfs.path, finalPath) });
  }
  getNode(id3, kind) {
    const node = this.inodes.get(id3) ?? this.deletedNodes.get(id3);
    if (node === void 0) {
      throw new WasiError(Errno.noent);
    }
    this.assertNodeKind(node, kind);
    return node;
  }
  getOrCreateNode(parent, path, kind, ref) {
    const parts = this.getPathSegments(path);
    if (parts.length === 1) {
      if (parts[0] === ".") {
        return parent;
      } else if (parts[0] === "..") {
        if (parent.parent !== void 0) {
          return parent.parent;
        } else {
          throw new WasiError(Errno.noent);
        }
      }
    }
    let current = parent;
    for (let i = 0; i < parts.length; i++) {
      switch (current.kind) {
        case 0 /* File */:
          throw new WasiError(Errno.notdir);
        case 1 /* Directory */:
          let entry = current.entries.get(parts[i]);
          if (entry === void 0) {
            if (i === parts.length - 1) {
              entry = kind === 0 /* File */ ? FileNode.create(_FileSystem.inodeCounter++, current) : DirectoryNode.create(_FileSystem.inodeCounter++, current);
              if (ref) {
                entry.refs++;
              }
            } else {
              entry = DirectoryNode.create(_FileSystem.inodeCounter++, current);
            }
            current.entries.set(parts[i], entry);
            entry.name = parts[i];
            this.inodes.set(entry.inode, entry);
          } else {
            if (i === parts.length - 1 && ref) {
              entry.refs++;
            }
          }
          current = entry;
          break;
      }
    }
    return current;
  }
  getNodeByPath(parent, path, kind) {
    const parts = this.getPathSegments(path);
    if (parts.length === 1) {
      if (parts[0] === ".") {
        return parent;
      } else if (parts[0] === "..") {
        return parent.parent;
      }
    }
    let current = parent;
    for (let i = 0; i < parts.length; i++) {
      switch (current.kind) {
        case 0 /* File */:
          return void 0;
        case 1 /* Directory */:
          current = current.entries.get(parts[i]);
          if (current === void 0) {
            return void 0;
          }
          break;
      }
    }
    if (current !== void 0) {
      this.assertNodeKind(current, kind);
    }
    return current;
  }
  existsNode(parent, path) {
    return this.getNodeByPath(parent, path) !== void 0;
  }
  setContent(inode6, content) {
    this.contents.set(inode6.inode, content);
  }
  async getContent(inode6, contentProvider) {
    let content = this.contents.get(inode6.inode);
    if (content === void 0) {
      content = await contentProvider.readFile(this.getUri(inode6));
      this.contents.set(inode6.inode, content);
    }
    return Promise.resolve(content);
  }
  getStat(inode6) {
    const result = this.stats.get(inode6);
    if (result === void 0) {
      throw new WasiError(Errno.noent);
    }
    return result;
  }
  deleteNode(node, stat2, content) {
    if (node.parent === void 0) {
      throw new WasiError(Errno.badf);
    }
    if (node.refs > 0 && (stat2 === void 0 || node.kind === 0 /* File */ && content === void 0)) {
      throw new WasiError(Errno.inval);
    }
    const name = this.getName(node);
    node.parent.entries.delete(name);
    if (content !== void 0) {
      this.contents.set(node.inode, content);
    }
    if (stat2 !== void 0) {
      this.stats.set(node.inode, stat2);
    }
    this.freeNode(node);
  }
  isNodeDeleted(inode6) {
    return this.deletedNodes.has(inode6);
  }
  renameNode(oldNode, stat2, content, newParent, newPath) {
    this.deleteNode(oldNode, stat2, content);
    this.getOrCreateNode(newParent, newPath, oldNode.kind, false);
  }
  closeNode(id3) {
    const node = this.getNode(id3);
    if (node.refs <= 0) {
      throw new WasiError(Errno.badf);
    }
    node.refs--;
    if (node.refs === 0) {
      if (node.kind === 0 /* File */) {
        this.contents.delete(node.inode);
        this.stats.delete(node.inode);
      }
      this.deletedNodes.delete(node.inode);
    }
  }
  assertNodeKind(node, kind) {
    if (kind === void 0) {
      return;
    }
    if (kind === 0 /* File */ && node.kind !== 0 /* File */) {
      throw new WasiError(Errno.isdir);
    } else if (kind === 1 /* Directory */ && node.kind !== 1 /* Directory */) {
      throw new WasiError(Errno.notdir);
    }
  }
  freeNode(inode6) {
    this.inodes.delete(inode6.inode);
    this.pathCache.delete(inode6);
    inode6.name = void 0;
    if (inode6.refs > 0) {
      this.deletedNodes.set(inode6.inode, inode6);
    }
    if (inode6.kind === 1 /* Directory */) {
      for (const child2 of inode6.entries.values()) {
        this.freeNode(child2);
      }
    }
  }
  getPathSegments(path) {
    if (path.charAt(0) === "/") {
      path = path.substring(1);
    }
    if (path.charAt(path.length - 1) === "/") {
      path = path.substring(0, path.length - 1);
    }
    return path.normalize().split("/");
  }
  getPath(inode6) {
    let result = this.pathCache.get(inode6);
    if (result === void 0) {
      const parts = [];
      let current = inode6;
      do {
        parts.push(this.getName(current));
        current = current.parent;
      } while (current !== void 0);
      result = parts.reverse().join("/");
      this.pathCache.set(inode6, result);
    }
    return result;
  }
  getName(inode6) {
    if (inode6.name !== void 0) {
      return inode6.name;
    }
    const parent = inode6.parent;
    if (parent === void 0) {
      throw new Error("The root node must always have a name");
    }
    for (const [name, child2] of parent.entries) {
      if (child2 === inode6) {
        inode6.name = name;
        return name;
      }
    }
    throw new WasiError(Errno.noent);
  }
};
__publicField(_FileSystem, "inodeCounter", 1n);
var FileSystem = _FileSystem;
function create2(deviceId, baseUri, readOnly = false) {
  const vscode_fs = import_vscode2.workspace.fs;
  const fs = new FileSystem(baseUri);
  function createFileDescriptor(parentDescriptor, fd11, rights_base, fdflags11, path) {
    const parentNode = fs.getNode(parentDescriptor.inode, 1 /* Directory */);
    return new FileFileDescriptor(deviceId, fd11, rights_base, fdflags11, fs.getOrCreateNode(parentNode, path, 0 /* File */, true).inode);
  }
  function assertFileDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileFileDescriptor)) {
      throw new WasiError(Errno.badf);
    }
  }
  function createDirectoryDescriptor(parentDescriptor, fd11, rights_base, rights_inheriting, fdflags11, path) {
    const parentNode = fs.getNode(parentDescriptor.inode, 1 /* Directory */);
    return new DirectoryFileDescriptor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, fs.getOrCreateNode(parentNode, path, 1 /* Directory */, true).inode);
  }
  function assertDirectoryDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof DirectoryFileDescriptor)) {
      throw new WasiError(Errno.badf);
    }
  }
  function createRootFileDescriptor(fd11) {
    return new DirectoryFileDescriptor(deviceId, fd11, getDirectoryBaseRights(readOnly), getDirectoryInheritingRights(readOnly), 0, fs.getRoot().inode);
  }
  async function doGetFiletype(fileDescriptor, path) {
    const inode6 = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
    try {
      const stat2 = await vscode_fs.stat(fs.getUri(inode6, path));
      return code2Wasi.asFileType(stat2.type);
    } catch {
      return void 0;
    }
  }
  function assignStat(result, inode6, vStat) {
    result.dev = deviceId;
    result.ino = inode6;
    result.filetype = code2Wasi.asFileType(vStat.type);
    result.nlink = 1n;
    result.size = BigInt(vStat.size);
    result.atim = timeInNanoseconds2(vStat.mtime);
    result.ctim = timeInNanoseconds2(vStat.ctime);
    result.mtim = timeInNanoseconds2(vStat.mtime);
  }
  function timeInNanoseconds2(timeInMilliseconds) {
    return BigInt(timeInMilliseconds) * 1000000n;
  }
  function read(content, offset, buffers) {
    let totalBytesRead = 0;
    for (const buffer of buffers) {
      const toRead = Math.min(buffer.length, content.byteLength - offset);
      buffer.set(content.subarray(offset, offset + toRead));
      totalBytesRead += toRead;
      if (toRead < buffer.length) {
        break;
      }
      offset += toRead;
    }
    return totalBytesRead;
  }
  function write(content, offset, buffers) {
    let bytesToWrite = 0;
    for (const bytes of buffers) {
      bytesToWrite += bytes.byteLength;
    }
    if (offset + bytesToWrite > content.byteLength) {
      const newContent = new Uint8Array(offset + bytesToWrite);
      newContent.set(content);
      content = newContent;
    }
    for (const bytes of buffers) {
      content.set(bytes, offset);
      offset += bytes.length;
    }
    return [content, bytesToWrite];
  }
  async function createOrTruncate(fileDescriptor) {
    const content = new Uint8Array(0);
    const inode6 = fs.getNode(fileDescriptor.inode, 0 /* File */);
    fileDescriptor.cursor = 0;
    return writeContent(inode6, content);
  }
  async function writeContent(node, content) {
    const toWrite = content ?? await fs.getContent(node, vscode_fs);
    await vscode_fs.writeFile(fs.getUri(node), toWrite);
    if (content !== void 0) {
      fs.setContent(node, content);
    }
  }
  const $this = {
    kind: "fileSystem" /* fileSystem */,
    uri: baseUri,
    id: deviceId,
    joinPath(...pathSegments) {
      return import_vscode2.Uri.joinPath(baseUri, ...pathSegments);
    },
    createStdioFileDescriptor(dirflags = Lookupflags.none, path, _oflags = Oflags.none, _fs_rights_base, fdflags11 = Fdflags.none, fd11) {
      if (path.length === 0) {
        throw new WasiError(Errno.inval);
      }
      const fs_rights_base = _fs_rights_base ?? fd11 === 0 ? StdInFileRights : StdoutFileRights;
      const oflags8 = _oflags ?? fd11 === 0 ? Oflags.none : Oflags.creat | Oflags.trunc;
      const parentDescriptor = createRootFileDescriptor(999999);
      return $this.path_open(parentDescriptor, dirflags, path, oflags8, fs_rights_base, getFileInheritingRights(readOnly), fdflags11, { next: () => fd11 });
    },
    fd_create_prestat_fd(fd11) {
      return Promise.resolve(createRootFileDescriptor(fd11));
    },
    fd_advise(_fileDescriptor, _offset, _length, _advise) {
      return Promise.resolve();
    },
    async fd_allocate(fileDescriptor, _offset, _len) {
      assertFileDescriptor(fileDescriptor);
      const offset = BigInts.asNumber(_offset);
      const len = BigInts.asNumber(_len);
      const inode6 = fs.getNode(fileDescriptor.inode, 0 /* File */);
      const content = await fs.getContent(inode6, vscode_fs);
      if (offset > content.byteLength) {
        throw new WasiError(Errno.inval);
      }
      const newContent = new Uint8Array(content.byteLength + len);
      newContent.set(content.subarray(0, offset), 0);
      newContent.set(content.subarray(offset), offset + len);
      return writeContent(inode6, newContent);
    },
    fd_close(fileDescriptor) {
      fs.closeNode(fileDescriptor.inode);
      return Promise.resolve();
    },
    fd_datasync(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      const node = fs.getNode(fileDescriptor.inode, 0 /* File */);
      return writeContent(node);
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_fdstat_set_flags(fileDescriptor, fdflags11) {
      fileDescriptor.fdflags = fdflags11;
      return Promise.resolve();
    },
    async fd_filestat_get(fileDescriptor, result) {
      if (fs.isNodeDeleted(fileDescriptor.inode)) {
        assignStat(result, fileDescriptor.inode, fs.getStat(fileDescriptor.inode));
        return;
      }
      const inode6 = fs.getNode(fileDescriptor.inode);
      const vStat = await vscode_fs.stat(fs.getUri(inode6));
      assignStat(result, inode6.inode, vStat);
    },
    async fd_filestat_set_size(fileDescriptor, _size) {
      assertFileDescriptor(fileDescriptor);
      const size = BigInts.asNumber(_size);
      const node = fs.getNode(fileDescriptor.inode, 0 /* File */);
      const content = await fs.getContent(node, vscode_fs);
      if (content.byteLength === size) {
        return;
      } else if (content.byteLength < size) {
        const newContent = new Uint8Array(size);
        newContent.set(content);
        await writeContent(node, newContent);
      } else if (content.byteLength > size) {
        const newContent = new Uint8Array(size);
        newContent.set(content.subarray(0, size));
        await writeContent(node, newContent);
      }
    },
    fd_filestat_set_times(_fileDescriptor, _atim, _mtim, _fst_flags) {
      throw new WasiError(Errno.nosys);
    },
    async fd_pread(fileDescriptor, _offset, buffers) {
      const offset = BigInts.asNumber(_offset);
      const content = await fs.getContent(fs.getNode(fileDescriptor.inode, 0 /* File */), vscode_fs);
      return read(content, offset, buffers);
    },
    async fd_pwrite(fileDescriptor, _offset, buffers) {
      const offset = BigInts.asNumber(_offset);
      const inode6 = fs.getNode(fileDescriptor.inode, 0 /* File */);
      const [newContent, bytesWritten] = write(await fs.getContent(inode6, vscode_fs), offset, buffers);
      await writeContent(inode6, newContent);
      return bytesWritten;
    },
    async fd_read(fileDescriptor, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertFileDescriptor(fileDescriptor);
      const content = await fs.getContent(fs.getNode(fileDescriptor.inode, 0 /* File */), vscode_fs);
      const offset = fileDescriptor.cursor;
      const totalBytesRead = read(content, offset, buffers);
      fileDescriptor.cursor = fileDescriptor.cursor + totalBytesRead;
      return totalBytesRead;
    },
    async fd_readdir(fileDescriptor) {
      assertDirectoryDescriptor(fileDescriptor);
      const directoryNode = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
      const entries = await vscode_fs.readDirectory(fs.getUri(directoryNode));
      const result = [];
      for (const entry of entries) {
        const name = entry[0];
        const filetype5 = code2Wasi.asFileType(entry[1]);
        const nodeKind = filetype5 === Filetype.directory ? 1 /* Directory */ : 0 /* File */;
        result.push({ d_ino: fs.getOrCreateNode(directoryNode, name, nodeKind, false).inode, d_type: filetype5, d_name: name });
      }
      return result;
    },
    async fd_seek(fileDescriptor, _offset, whence3) {
      assertFileDescriptor(fileDescriptor);
      const offset = BigInts.asNumber(_offset);
      switch (whence3) {
        case Whence.set:
          fileDescriptor.cursor = offset;
          break;
        case Whence.cur:
          fileDescriptor.cursor = fileDescriptor.cursor + offset;
          break;
        case Whence.end:
          const content = await fs.getContent(fs.getNode(fileDescriptor.inode, 0 /* File */), vscode_fs);
          fileDescriptor.cursor = Math.max(0, content.byteLength - offset);
          break;
      }
      return BigInt(fileDescriptor.cursor);
    },
    fd_renumber(fileDescriptor, _to) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    async fd_sync(fileDescriptor) {
      return writeContent(fs.getNode(fileDescriptor.inode, 0 /* File */));
    },
    fd_tell(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve(BigInt(fileDescriptor.cursor));
    },
    async fd_write(fileDescriptor, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertFileDescriptor(fileDescriptor);
      const inode6 = fs.getNode(fileDescriptor.inode, 0 /* File */);
      const content = await fs.getContent(inode6, vscode_fs);
      if (Fdflags.appendOn(fileDescriptor.fdflags)) {
        fileDescriptor.cursor = content.byteLength;
      }
      const [newContent, bytesWritten] = write(content, fileDescriptor.cursor, buffers);
      await writeContent(inode6, newContent);
      fileDescriptor.cursor = fileDescriptor.cursor + bytesWritten;
      return bytesWritten;
    },
    async path_create_directory(fileDescriptor, path) {
      const inode6 = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
      await vscode_fs.createDirectory(fs.getUri(inode6, path));
    },
    async path_filestat_get(fileDescriptor, _flags4, path, result) {
      assertDirectoryDescriptor(fileDescriptor);
      const inode6 = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
      const vStat = await vscode_fs.stat(fs.getUri(inode6, path));
      assignStat(result, fs.getOrCreateNode(inode6, path, vStat.type === import_vscode2.FileType.Directory ? 1 /* Directory */ : 0 /* File */, false).inode, vStat);
    },
    path_filestat_set_times(_fileDescriptor, _flags4, _path, _atim, _mtim, _fst_flags) {
      throw new WasiError(Errno.nosys);
    },
    path_link(_oldFileDescriptor, _old_flags, _old_path, _newFileDescriptor, _new_path) {
      throw new WasiError(Errno.nosys);
    },
    async path_open(parentDescriptor, _dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider) {
      assertDirectoryDescriptor(parentDescriptor);
      parentDescriptor.assertRights(fs_rights_base);
      parentDescriptor.assertInheritingRights(fs_rights_inheriting);
      let filetype5 = await doGetFiletype(parentDescriptor, path);
      const entryExists = filetype5 !== void 0;
      if (entryExists) {
        if (Oflags.exclOn(oflags8)) {
          throw new WasiError(Errno.exist);
        } else if (Oflags.directoryOn(oflags8) && filetype5 !== Filetype.directory) {
          throw new WasiError(Errno.notdir);
        }
      } else {
        if (Oflags.creatOff(oflags8)) {
          throw new WasiError(Errno.noent);
        }
      }
      let createFile = false;
      if (Oflags.creatOn(oflags8) && !entryExists) {
        parentDescriptor.assertIsDirectory();
        const dirname2 = ral_default().path.dirname(path);
        if (dirname2 !== ".") {
          const dirFiletype = await doGetFiletype(parentDescriptor, dirname2);
          if (dirFiletype === void 0 || dirFiletype !== Filetype.directory) {
            throw new WasiError(Errno.noent);
          }
        }
        filetype5 = Filetype.regular_file;
        createFile = true;
      } else {
        if (filetype5 === void 0) {
          throw new WasiError(Errno.noent);
        }
      }
      if (filetype5 !== Filetype.regular_file && filetype5 !== Filetype.directory) {
        throw new WasiError(Errno.badf);
      }
      const result = filetype5 === Filetype.regular_file ? createFileDescriptor(parentDescriptor, fdProvider.next(), parentDescriptor.childFileRights(fs_rights_base), fdflags11, path) : createDirectoryDescriptor(parentDescriptor, fdProvider.next(), parentDescriptor.childDirectoryRights(fs_rights_base), fs_rights_inheriting | getDirectoryInheritingRights(readOnly), fdflags11, path);
      if (result instanceof FileFileDescriptor && (createFile || Oflags.truncOn(oflags8))) {
        await createOrTruncate(result);
      }
      return result;
    },
    path_readlink(_fileDescriptor, _path) {
      throw new WasiError(Errno.nolink);
    },
    async path_remove_directory(fileDescriptor, path) {
      assertDirectoryDescriptor(fileDescriptor);
      const inode6 = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
      const targetNode = fs.getNodeByPath(inode6, path, 1 /* Directory */);
      let filestat10;
      if (targetNode !== void 0 && targetNode.refs > 0) {
        try {
          filestat10 = await vscode_fs.stat(fs.getUri(targetNode));
        } catch {
          filestat10 = { type: import_vscode2.FileType.Directory, ctime: Date.now(), mtime: Date.now(), size: 0 };
        }
      }
      await vscode_fs.delete(fs.getUri(inode6, path), { recursive: false, useTrash: ral_default().workbench.hasTrash });
      if (targetNode !== void 0) {
        if (filestat10 !== void 0) {
          fs.deleteNode(targetNode, filestat10);
        } else {
          fs.deleteNode(targetNode);
        }
      }
    },
    async path_rename(oldFileDescriptor, oldPath, newFileDescriptor, newPath) {
      assertDirectoryDescriptor(oldFileDescriptor);
      assertDirectoryDescriptor(newFileDescriptor);
      const newParentNode = fs.getNode(newFileDescriptor.inode, 1 /* Directory */);
      const oldParentNode = fs.getNode(oldFileDescriptor.inode, 1 /* Directory */);
      const oldNode = fs.getNodeByPath(oldParentNode, oldPath);
      const newNode = fs.getNodeByPath(newParentNode, newPath);
      const oldUri = fs.getUri(oldParentNode, oldPath);
      const newUri = fs.getUri(newParentNode, newPath);
      let targetStat;
      try {
        targetStat = await vscode_fs.stat(newUri);
      } catch {
        targetStat = void 0;
      }
      if (targetStat !== void 0) {
        const sourceIsDirectory = oldNode !== void 0 ? oldNode.kind === 1 /* Directory */ : (await vscode_fs.stat(oldUri)).type === import_vscode2.FileType.Directory;
        const targetIsDirectory = (targetStat.type & import_vscode2.FileType.Directory) !== 0;
        if (sourceIsDirectory !== targetIsDirectory) {
          throw new WasiError(sourceIsDirectory ? Errno.notdir : Errno.isdir);
        }
        if (targetIsDirectory && (await vscode_fs.readDirectory(newUri)).length > 0) {
          throw new WasiError(Errno.notempty);
        }
      }
      let filestat10;
      let content;
      if (oldNode !== void 0 && oldNode.refs > 0) {
        try {
          const uri2 = fs.getUri(oldNode);
          filestat10 = await vscode_fs.stat(uri2);
          if (oldNode.kind === 0 /* File */) {
            content = await vscode_fs.readFile(uri2);
          }
        } catch {
          filestat10 = { type: import_vscode2.FileType.File, ctime: Date.now(), mtime: Date.now(), size: 0 };
          content = new Uint8Array(0);
        }
      }
      let replacedTargetStat;
      let replacedTargetContent;
      if (newNode !== void 0 && newNode.refs > 0) {
        try {
          replacedTargetStat = targetStat;
          if (newNode.kind === 0 /* File */) {
            replacedTargetContent = await vscode_fs.readFile(newUri);
          }
        } catch {
          replacedTargetStat = { type: import_vscode2.FileType.File, ctime: Date.now(), mtime: Date.now(), size: 0 };
          replacedTargetContent = new Uint8Array(0);
        }
      }
      await vscode_fs.rename(oldUri, newUri, { overwrite: targetStat !== void 0 });
      if (newNode !== void 0) {
        if (replacedTargetStat !== void 0) {
          fs.deleteNode(newNode, replacedTargetStat, replacedTargetContent);
        } else {
          fs.deleteNode(newNode);
        }
      }
      if (oldNode !== void 0) {
        fs.renameNode(oldNode, filestat10, content, newParentNode, newPath);
      }
    },
    path_symlink(_oldPath, _fileDescriptor, _newPath) {
      throw new WasiError(Errno.nosys);
    },
    async path_unlink_file(fileDescriptor, path) {
      assertDirectoryDescriptor(fileDescriptor);
      const inode6 = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
      const targetNode = fs.getNodeByPath(inode6, path, 0 /* File */);
      let filestat10;
      let content;
      if (targetNode !== void 0 && targetNode.refs > 0) {
        try {
          const uri2 = fs.getUri(targetNode);
          filestat10 = await vscode_fs.stat(uri2);
          content = await vscode_fs.readFile(uri2);
        } catch {
          filestat10 = { type: import_vscode2.FileType.File, ctime: Date.now(), mtime: Date.now(), size: 0 };
          content = new Uint8Array(0);
        }
      }
      await vscode_fs.delete(fs.getUri(inode6, path), { recursive: false, useTrash: ral_default().workbench.hasTrash });
      if (targetNode !== void 0) {
        if (filestat10 !== void 0 && content !== void 0) {
          fs.deleteNode(targetNode, filestat10, content);
        } else {
          fs.deleteNode(targetNode);
        }
      }
    },
    async fd_bytesAvailable(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      const inode6 = fs.getNode(fileDescriptor.inode, 0 /* File */);
      const cursor = fileDescriptor.cursor;
      const content = await fs.getContent(inode6, vscode_fs);
      return BigInt(Math.max(0, content.byteLength - cursor));
    }
  };
  return Object.assign({}, NoSysDeviceDriver, $this, readOnly ? WritePermDeniedDeviceDriver : {});
}

// src/common/extLocFileSystemDriver.ts
var import_vscode3 = require("vscode");
var DirectoryBaseRights = Rights.path_open | Rights.fd_readdir | Rights.path_filestat_get | Rights.fd_filestat_get;
var FileBaseRights = Rights.fd_read | Rights.fd_seek | Rights.fd_tell | Rights.fd_advise | Rights.fd_filestat_get | Rights.poll_fd_readwrite;
var DirectoryInheritingRights = DirectoryBaseRights | FileBaseRights;
var DirectoryOnlyBaseRights2 = DirectoryBaseRights & ~FileBaseRights;
var FileOnlyBaseRights2 = FileBaseRights & DirectoryBaseRights;
var FileNode2;
((FileNode4) => {
  function create8(parent, inode6, name, time, size) {
    return {
      kind: 0 /* File */,
      parent,
      inode: inode6,
      name,
      time,
      size,
      refs: 0,
      content: void 0
    };
  }
  FileNode4.create = create8;
})(FileNode2 || (FileNode2 = {}));
var DirectoryNode2;
((DirectoryNode4) => {
  function create8(parent, id3, name, time, size) {
    return {
      kind: 1 /* Directory */,
      inode: id3,
      name,
      time,
      size,
      refs: 0,
      parent,
      entries: /* @__PURE__ */ new Map()
    };
  }
  DirectoryNode4.create = create8;
})(DirectoryNode2 || (DirectoryNode2 = {}));
var FileSystem2 = class {
  constructor(baseUri, dump) {
    __publicField(this, "baseUri");
    __publicField(this, "root");
    this.baseUri = baseUri;
    this.root = this.parseDump(dump);
  }
  getRoot() {
    return this.root;
  }
  refNode(node) {
    node.refs++;
  }
  unrefNode(node) {
    node.refs--;
    if (node.refs === 0 && node.kind === 0 /* File */) {
      node.content = void 0;
    }
  }
  async getContent(node) {
    if (node.content !== void 0) {
      return node.content;
    }
    try {
      const segments = this.getSegmentsFromNode(node);
      const vscode_fs = import_vscode3.Uri.joinPath(this.baseUri, ...segments);
      const content = await import_vscode3.workspace.fs.readFile(vscode_fs);
      node.content = content;
      return node.content;
    } catch (error2) {
      throw new WasiError(Errno.noent);
    }
  }
  findNode(parent, path) {
    const parts = this.getSegmentsFromPath(path);
    if (parts.length === 1) {
      if (parts[0] === ".") {
        return parent;
      } else if (parts[0] === "..") {
        return parent.parent;
      }
    }
    let current = parent;
    for (let i = 0; i < parts.length; i++) {
      switch (current.kind) {
        case 0 /* File */:
          return void 0;
        case 1 /* Directory */:
          current = current.entries.get(parts[i]);
          if (current === void 0) {
            return void 0;
          }
          break;
      }
    }
    return current;
  }
  getSegmentsFromNode(node) {
    const parts = [];
    let current = node;
    do {
      parts.push(current.name);
      current = current.parent;
    } while (current !== void 0);
    return parts.reverse();
  }
  getSegmentsFromPath(path) {
    if (path.charAt(0) === "/") {
      path = path.substring(1);
    }
    if (path.charAt(path.length - 1) === "/") {
      path = path.substring(0, path.length - 1);
    }
    return path.normalize().split("/");
  }
  parseDump(dump) {
    let inodeCounter = 1n;
    const root = DirectoryNode2.create(void 0, inodeCounter++, dump.name, BigInt(dump.ctime), BigInt(dump.size));
    this.processDirectoryNode(dump, root, inodeCounter);
    return root;
  }
  processDirectoryNode(dump, fs, inodeCounter) {
    for (const entry of Object.values(dump.children)) {
      if (entry.kind === "directory") {
        const child2 = DirectoryNode2.create(fs, inodeCounter++, entry.name, BigInt(entry.ctime), BigInt(entry.size));
        fs.entries.set(entry.name, child2);
        this.processDirectoryNode(entry, child2, inodeCounter);
      } else {
        const child2 = FileNode2.create(fs, inodeCounter++, entry.name, BigInt(entry.ctime), BigInt(entry.size));
        fs.entries.set(entry.name, child2);
      }
    }
  }
};
var FileFileDescriptor2 = class _FileFileDescriptor extends BaseFileDescriptor {
  constructor(deviceId, fd11, rights_base, fdflags11, inode6, node) {
    super(deviceId, fd11, Filetype.regular_file, rights_base, 0n, fdflags11, inode6);
    __publicField(this, "_cursor");
    __publicField(this, "node");
    this.node = node;
    this._cursor = 0n;
  }
  with(change) {
    return new _FileFileDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode, this.node);
  }
  get cursor() {
    return this._cursor;
  }
  set cursor(value) {
    if (value < 0) {
      throw new WasiError(Errno.inval);
    }
    this._cursor = value;
  }
};
var DirectoryFileDescriptor2 = class _DirectoryFileDescriptor extends BaseFileDescriptor {
  constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6, node) {
    super(deviceId, fd11, Filetype.directory, rights_base, rights_inheriting, fdflags11, inode6);
    __publicField(this, "node");
    this.node = node;
  }
  with(change) {
    return new _DirectoryFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode, this.node);
  }
  childDirectoryRights(requested_rights) {
    return this.rights_inheriting & requested_rights & ~FileOnlyBaseRights2;
  }
  childFileRights(requested_rights) {
    return this.rights_inheriting & requested_rights & ~DirectoryOnlyBaseRights2;
  }
};
function create3(deviceId, baseUri, dump) {
  const $fs = new FileSystem2(baseUri, dump);
  function assertFileDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileFileDescriptor2)) {
      throw new WasiError(Errno.badf);
    }
  }
  function assertDirectoryDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof DirectoryFileDescriptor2)) {
      throw new WasiError(Errno.badf);
    }
  }
  function assertDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileFileDescriptor2) && !(fileDescriptor instanceof DirectoryFileDescriptor2)) {
      throw new WasiError(Errno.badf);
    }
  }
  function assignStat(result, node) {
    result.dev = deviceId;
    result.ino = node.inode;
    result.filetype = node.kind === 0 /* File */ ? Filetype.regular_file : Filetype.directory;
    result.nlink = 1n;
    result.size = node.size;
    result.atim = node.time;
    result.ctim = node.time;
    result.mtim = node.time;
  }
  function read(content, offset, buffers) {
    let totalBytesRead = 0;
    for (const buffer of buffers) {
      const toRead = Math.min(buffer.length, content.byteLength - offset);
      buffer.set(content.subarray(offset, offset + toRead));
      totalBytesRead += toRead;
      if (toRead < buffer.length) {
        break;
      }
      offset += toRead;
    }
    return totalBytesRead;
  }
  const $driver = {
    kind: "fileSystem" /* fileSystem */,
    uri: baseUri,
    id: deviceId,
    joinPath(...pathSegments) {
      return import_vscode3.Uri.joinPath(baseUri, ...pathSegments);
    },
    createStdioFileDescriptor(_dirflags = Lookupflags.none, _path, _oflags = Oflags.none, _fs_rights_base, _fdflags = Fdflags.none, _fd) {
      throw new WasiError(Errno.nosys);
    },
    fd_create_prestat_fd(fd11) {
      const root = $fs.getRoot();
      $fs.refNode(root);
      return Promise.resolve(new DirectoryFileDescriptor2(deviceId, fd11, DirectoryBaseRights, DirectoryInheritingRights, Fdflags.none, root.inode, root));
    },
    fd_advise(fileDescriptor, _offset, _length, _advise) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    fd_close(fileDescriptor) {
      assertDescriptor(fileDescriptor);
      $fs.unrefNode(fileDescriptor.node);
      return Promise.resolve();
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_filestat_get(fileDescriptor, result) {
      assertFileDescriptor(fileDescriptor);
      assignStat(result, fileDescriptor.node);
      return Promise.resolve();
    },
    async fd_pread(fileDescriptor, _offset, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertFileDescriptor(fileDescriptor);
      const offset = BigInts.asNumber(_offset);
      const content = await $fs.getContent(fileDescriptor.node);
      return read(content, offset, buffers);
    },
    async fd_read(fileDescriptor, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertFileDescriptor(fileDescriptor);
      const content = await $fs.getContent(fileDescriptor.node);
      const offset = fileDescriptor.cursor;
      const totalBytesRead = read(content, BigInts.asNumber(offset), buffers);
      fileDescriptor.cursor = fileDescriptor.cursor + BigInt(totalBytesRead);
      return totalBytesRead;
    },
    fd_readdir(fileDescriptor) {
      assertDirectoryDescriptor(fileDescriptor);
      const result = [];
      for (const entry of fileDescriptor.node.entries.values()) {
        result.push({ d_ino: entry.inode, d_type: entry.kind === 0 /* File */ ? Filetype.regular_file : Filetype.directory, d_name: entry.name });
      }
      return Promise.resolve(result);
    },
    async fd_seek(fileDescriptor, offset, whence3) {
      assertFileDescriptor(fileDescriptor);
      switch (whence3) {
        case Whence.set:
          fileDescriptor.cursor = offset;
          break;
        case Whence.cur:
          fileDescriptor.cursor = fileDescriptor.cursor + offset;
          break;
        case Whence.end:
          const size = fileDescriptor.node.size;
          fileDescriptor.cursor = BigInts.max(0n, size - offset);
          break;
      }
      return BigInt(fileDescriptor.cursor);
    },
    fd_renumber(fileDescriptor, _to) {
      assertDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    fd_tell(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve(fileDescriptor.cursor);
    },
    async path_filestat_get(fileDescriptor, _flags4, path, result) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        throw new WasiError(Errno.noent);
      }
      assignStat(result, target);
    },
    path_open(fileDescriptor, _dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        if (Oflags.creatOn(oflags8)) {
          throw new WasiError(Errno.perm);
        }
        throw new WasiError(Errno.noent);
      }
      if (target.kind !== 1 /* Directory */ && Oflags.directoryOn(oflags8)) {
        throw new WasiError(Errno.notdir);
      }
      if (Oflags.exclOn(oflags8)) {
        throw new WasiError(Errno.exist);
      }
      if (Oflags.truncOn(oflags8) || Fdflags.appendOn(fdflags11) || Fdflags.syncOn(fdflags11)) {
        throw new WasiError(Errno.perm);
      }
      const write = (fs_rights_base & (Rights.fd_write | Rights.fd_datasync | Rights.fd_allocate | Rights.fd_filestat_set_size)) !== 0n;
      if (write) {
        throw new WasiError(Errno.perm);
      }
      const result = target.kind === 1 /* Directory */ ? new DirectoryFileDescriptor2(deviceId, fdProvider.next(), fileDescriptor.childDirectoryRights(fs_rights_base), fs_rights_inheriting | DirectoryInheritingRights, fdflags11, target.inode, target) : new FileFileDescriptor2(deviceId, fdProvider.next(), fileDescriptor.childFileRights(fs_rights_base), fdflags11, target.inode, target);
      $fs.refNode(target);
      return Promise.resolve(result);
    },
    path_readlink(fileDescriptor, path) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        throw new WasiError(Errno.noent);
      }
      throw new WasiError(Errno.nolink);
    },
    fd_bytesAvailable(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve(BigInts.max(0n, fileDescriptor.node.size - fileDescriptor.cursor));
    }
  };
  return Object.assign({}, NoSysDeviceDriver, $driver, WritePermDeniedDeviceDriver);
}

// src/common/memoryFileSystemDriver.ts
var import_vscode5 = require("vscode");

// src/common/preview1/streams.ts
var import_vscode4 = require("vscode");
var DestroyError = class extends Error {
  constructor() {
    super("Pipe got destroyed");
  }
};
var _Stream = class _Stream {
  constructor() {
    __publicField(this, "chunks");
    __publicField(this, "fillLevel");
    __publicField(this, "awaitForFillLevel");
    __publicField(this, "awaitForData");
    this.chunks = [];
    this.fillLevel = 0;
    this.awaitForFillLevel = [];
    this.awaitForData = [];
  }
  get size() {
    return this.fillLevel;
  }
  async write(chunk) {
    if (chunk.byteLength === 0) {
      return;
    }
    if (this.fillLevel + chunk.byteLength <= _Stream.BufferSize) {
      this.chunks.push(chunk);
      this.fillLevel += chunk.byteLength;
      this.signalData();
      return;
    }
    const targetFillLevel = Math.max(0, _Stream.BufferSize - chunk.byteLength);
    try {
      await this.awaitFillLevel(targetFillLevel);
      if (this.fillLevel > targetFillLevel) {
        throw new Error(`Invalid state: fillLevel should be <= ${targetFillLevel}`);
      }
      this.chunks.push(chunk);
      this.fillLevel += chunk.byteLength;
      this.signalData();
      return;
    } catch (error2) {
      if (error2 instanceof DestroyError) {
        return;
      }
      throw error2;
    }
  }
  async read(mode, size) {
    const maxBytes = mode === "max" ? size : void 0;
    if (this.chunks.length === 0) {
      try {
        await this.awaitData();
      } catch (error2) {
        if (error2 instanceof DestroyError) {
          return new Uint8Array(0);
        }
        throw error2;
      }
    }
    if (this.chunks.length === 0) {
      throw new Error("Invalid state: no bytes available after awaiting data");
    }
    if (maxBytes === void 0 || maxBytes > this.fillLevel) {
      const result = new Uint8Array(this.fillLevel);
      let offset = 0;
      for (const chunk2 of this.chunks) {
        result.set(chunk2, offset);
        offset += chunk2.byteLength;
      }
      this.chunks = [];
      this.fillLevel = 0;
      this.signalSpace();
      return result;
    }
    const chunk = this.chunks[0];
    if (chunk.byteLength > maxBytes) {
      const result = chunk.subarray(0, maxBytes);
      this.chunks[0] = chunk.subarray(maxBytes);
      this.fillLevel -= maxBytes;
      this.signalSpace();
      return result;
    } else {
      let resultSize = chunk.byteLength;
      for (let i = 1; i < this.chunks.length; i++) {
        if (resultSize + this.chunks[i].byteLength > maxBytes) {
          break;
        }
        resultSize += this.chunks[i].byteLength;
      }
      const result = new Uint8Array(resultSize);
      let offset = 0;
      while (offset < resultSize) {
        const chunk2 = this.chunks.shift();
        result.set(chunk2, offset);
        offset += chunk2.byteLength;
        this.fillLevel -= chunk2.byteLength;
      }
      this.signalSpace();
      return result;
    }
  }
  end() {
  }
  destroy() {
    this.chunks = [];
    this.fillLevel = 0;
    const error2 = new DestroyError();
    for (const { promise } of this.awaitForFillLevel) {
      promise.reject(error2);
    }
    this.awaitForFillLevel = [];
    for (const promise of this.awaitForData) {
      promise.reject(error2);
    }
    this.awaitForData = [];
  }
  awaitFillLevel(targetFillLevel) {
    if (this.awaitForFillLevel.length === 0 && this.fillLevel <= targetFillLevel) {
      return Promise.resolve();
    }
    const result = CapturedPromise.create();
    this.awaitForFillLevel.push({ fillLevel: targetFillLevel, promise: result });
    return result.promise;
  }
  awaitData() {
    const result = CapturedPromise.create();
    this.awaitForData.push(result);
    return result.promise;
  }
  signalSpace() {
    if (this.awaitForFillLevel.length === 0) {
      return;
    }
    const { fillLevel, promise } = this.awaitForFillLevel[0];
    if (this.fillLevel > fillLevel) {
      return;
    }
    this.awaitForFillLevel.shift();
    promise.resolve();
  }
  signalData() {
    if (this.awaitForData.length === 0) {
      return;
    }
    const promise = this.awaitForData.shift();
    promise.resolve();
  }
};
__publicField(_Stream, "BufferSize", 16384);
var Stream = _Stream;
var WritableStream = class extends Stream {
  constructor(encoding) {
    super();
    __publicField(this, "encoding");
    __publicField(this, "encoder");
    __publicField(this, "streamState");
    this.encoding = encoding ?? "utf-8";
    this.encoder = ral_default().TextEncoder.create(this.encoding);
    this.streamState = "open" /* open */;
  }
  get ended() {
    return this.streamState === "closed" /* closed */;
  }
  write(chunk, _encoding) {
    if (this.streamState !== "open" /* open */) {
      return Promise.reject(new Error("Stream is closed"));
    }
    return super.write(typeof chunk === "string" ? this.encoder.encode(chunk) : chunk);
  }
  read(mode, size) {
    if (this.streamState === "closed" /* closed */ && this.chunks.length === 0) {
      return Promise.resolve(new Uint8Array(0));
    }
    return mode !== void 0 ? super.read(mode, size) : super.read();
  }
  end() {
    this.streamState = "closed" /* closed */;
  }
  destroy() {
    this.streamState = "closed" /* closed */;
    super.destroy();
  }
};
var WritableStreamEOT = class extends WritableStream {
  constructor(encoding) {
    super(encoding);
  }
  async write(chunk, encoding) {
    if (this.streamState !== "open" /* open */) {
      throw new Error("Stream is closed");
    }
    let eot = false;
    try {
      if (typeof chunk === "string") {
        if (chunk.length > 0 && chunk.charCodeAt(chunk.length - 1) === 4) {
          eot = true;
          if (chunk.length >= 1) {
            chunk = chunk.substring(0, chunk.length - 1);
            await super.write(chunk, encoding);
          }
        } else {
          await super.write(chunk, encoding);
        }
      } else {
        if (chunk.length > 0 && chunk[chunk.length - 1] === 4) {
          eot = true;
          if (chunk.length >= 1) {
            chunk = chunk.subarray(0, chunk.length - 1);
            await super.write(chunk);
          }
        } else {
          await super.write(chunk);
        }
      }
    } finally {
      if (eot) {
        this.streamState = "closed" /* closed */;
      }
    }
  }
};
var ReadableStream2 = class extends Stream {
  constructor() {
    super();
    __publicField(this, "mode");
    __publicField(this, "_onData");
    __publicField(this, "_onDataEvent");
    __publicField(this, "timer");
    this.mode = 0 /* initial */;
    this._onData = new import_vscode4.EventEmitter();
    this._onDataEvent = (listener, thisArgs, disposables) => {
      if (this.mode === 0 /* initial */) {
        this.mode = 1 /* flowing */;
      }
      return this._onData.event(listener, thisArgs, disposables);
    };
  }
  get onData() {
    return this._onDataEvent;
  }
  pause(flush = false) {
    if (this.mode === 1 /* flowing */) {
      if (this.timer !== void 0) {
        this.timer.dispose();
        this.timer = void 0;
      }
      if (flush) {
        this.emitAll();
      }
    }
    this.mode = 2 /* paused */;
  }
  resume() {
    this.mode = 1 /* flowing */;
    if (this.chunks.length > 0) {
      this.signalData();
    }
  }
  async read(mode, size) {
    if (this.mode === 1 /* flowing */) {
      throw new Error("Cannot read from stream in flowing mode");
    }
    return mode === void 0 ? super.read() : super.read(mode, size);
  }
  end() {
    if (this.mode === 1 /* flowing */) {
      if (this.timer !== void 0) {
        this.timer.dispose();
        this.timer = void 0;
      }
      this.emitAll();
    }
    return super.destroy();
  }
  signalData() {
    if (this.mode === 1 /* flowing */) {
      if (this.timer !== void 0) {
        return;
      }
      this.timer = ral_default().timer.setImmediate(() => this.triggerData());
    } else {
      super.signalData();
    }
  }
  emitAll() {
    if (this.chunks.length > 0) {
      for (const chunk of this.chunks) {
        try {
          this._onData.fire(chunk);
        } catch (error2) {
          ral_default().console.error(`[ReadableStream]: Error while emitting data event: ${error2}`);
        }
      }
      this.chunks = [];
      this.fillLevel = 0;
    }
  }
  triggerData() {
    this.timer = void 0;
    if (this.chunks.length === 0) {
      return;
    }
    const chunk = this.chunks.shift();
    this.fillLevel -= chunk.byteLength;
    this._onData.fire(chunk);
    this.signalSpace();
    if (this.chunks.length > 0 && this.mode === 1 /* flowing */) {
      this.timer = ral_default().timer.setImmediate(() => this.triggerData());
    }
  }
};

// src/common/memoryFileSystemDriver.ts
var paths = ral_default().path;
function timeInNanoseconds(timeInMilliseconds) {
  return BigInt(timeInMilliseconds) * 1000000n;
}
var FileNode3;
((FileNode4) => {
  function create8(parent, inode6, name, time, content) {
    return {
      filetype: Filetype.regular_file,
      inode: inode6,
      name,
      ctime: time,
      mtime: time,
      atime: time,
      refs: 0,
      parent,
      content
    };
  }
  FileNode4.create = create8;
  function size(node) {
    if (node.content instanceof Uint8Array) {
      return BigInt(node.content.length);
    } else {
      return node.content.size;
    }
  }
  FileNode4.size = size;
})(FileNode3 || (FileNode3 = {}));
var DirectoryNode3;
((DirectoryNode4) => {
  function create8(parent, id3, name, time) {
    return {
      filetype: Filetype.directory,
      inode: id3,
      name,
      ctime: time,
      mtime: time,
      atime: time,
      refs: 0,
      parent,
      entries: /* @__PURE__ */ new Map()
    };
  }
  DirectoryNode4.create = create8;
  function size(node) {
    return BigInt((Math.trunc(node.entries.size * 24 / 4096) + 1) * 4096);
  }
  DirectoryNode4.size = size;
})(DirectoryNode3 || (DirectoryNode3 = {}));
var CharacterDeviceNode;
((CharacterDeviceNode2) => {
  function create8(parent, inode6, name, time, readable, writable) {
    return {
      filetype: Filetype.character_device,
      inode: inode6,
      name,
      ctime: time,
      mtime: time,
      atime: time,
      refs: 0,
      parent,
      readable,
      writable
    };
  }
  CharacterDeviceNode2.create = create8;
})(CharacterDeviceNode || (CharacterDeviceNode = {}));
var MemoryFileSystem = class extends BaseFileSystem {
  constructor() {
    super(DirectoryNode3.create(void 0, 1n, "/", timeInNanoseconds(Date.now())));
    __publicField(this, "uri", import_vscode5.Uri.from({ scheme: "wasi-memfs", authority: ral_default().crypto.randomUUID() }));
  }
  createDirectory(path) {
    const dirname2 = paths.dirname(path);
    const basename2 = paths.basename(path);
    const parent = this.getDirectoryNode(dirname2);
    const node = DirectoryNode3.create(parent, this.nextInode(), basename2, timeInNanoseconds(Date.now()));
    parent.entries.set(basename2, node);
  }
  createFile(path, content) {
    const dirname2 = paths.dirname(path);
    const basename2 = paths.basename(path);
    const parent = this.getDirectoryNode(dirname2);
    const node = FileNode3.create(parent, this.nextInode(), basename2, timeInNanoseconds(Date.now()), content);
    parent.entries.set(basename2, node);
  }
  createReadable(path) {
    const dirname2 = paths.dirname(path);
    const basename2 = paths.basename(path);
    const parent = this.getDirectoryNode(dirname2);
    const node = CharacterDeviceNode.create(parent, this.nextInode(), basename2, timeInNanoseconds(Date.now()), new ReadableStream2(), void 0);
    parent.entries.set(basename2, node);
    return node.readable;
  }
  createWritable(path, encoding) {
    const dirname2 = paths.dirname(path);
    const basename2 = paths.basename(path);
    const parent = this.getDirectoryNode(dirname2);
    const node = CharacterDeviceNode.create(parent, this.nextInode(), basename2, timeInNanoseconds(Date.now()), void 0, new WritableStream(encoding));
    parent.entries.set(basename2, node);
    return node.writable;
  }
  getDirectoryNode(path) {
    const result = this.findNode(path);
    if (result === void 0) {
      throw new Error(`ENOENT: no such directory ${path}`);
    }
    if (result.filetype !== Filetype.directory) {
      throw new Error(`ENOTDIR: not a directory ${path}`);
    }
    return result;
  }
  async readFile(node, offset, buffers) {
    const content = await this.getContent(node);
    return this.read(content, offset, buffers);
  }
  async readCharacterDevice(node, buffers) {
    const maxBytes = buffers.reduce((previousValue, current) => {
      return previousValue + current.byteLength;
    }, 0);
    const content = await node.writable.read("max", maxBytes);
    return this.read(content, 0n, buffers);
  }
  async writeFile(node, offset, buffers) {
    const content = await this.getContent(node);
    const [newContent, bytesWritten] = this.write(content, offset, buffers);
    node.content = newContent;
    return bytesWritten;
  }
  async writeCharacterDevice(node, buffers) {
    const allBytes = buffers.reduce((previousValue, current) => {
      return previousValue + current.byteLength;
    }, 0);
    const buffer = new Uint8Array(allBytes);
    let offset = 0;
    for (const b of buffers) {
      buffer.set(b, offset);
      offset += b.byteLength;
    }
    await node.readable.write(buffer);
    return allBytes;
  }
  async getContent(node) {
    if (node.content instanceof Uint8Array) {
      return Promise.resolve(node.content);
    } else {
      const result = await node.content.reader();
      node.content = result;
      return result;
    }
  }
  read(content, _offset, buffers) {
    let offset = BigInts.asNumber(_offset);
    let totalBytesRead = 0;
    for (const buffer of buffers) {
      const toRead = Math.min(buffer.length, content.byteLength - offset);
      buffer.set(content.subarray(offset, offset + toRead));
      totalBytesRead += toRead;
      if (toRead < buffer.length) {
        break;
      }
      offset += toRead;
    }
    return totalBytesRead;
  }
  write(content, _offset, buffers) {
    let offset = BigInts.asNumber(_offset);
    let bytesToWrite = 0;
    for (const bytes of buffers) {
      bytesToWrite += bytes.byteLength;
    }
    if (offset + bytesToWrite > content.byteLength) {
      const newContent = new Uint8Array(offset + bytesToWrite);
      newContent.set(content);
      content = newContent;
    }
    for (const bytes of buffers) {
      content.set(bytes, offset);
      offset += bytes.length;
    }
    return [content, bytesToWrite];
  }
};
var DirectoryBaseRights2 = Rights.fd_readdir | Rights.path_filestat_get | Rights.fd_filestat_get | Rights.path_open | Rights.path_create_file | Rights.path_create_directory;
var FileBaseRights2 = Rights.fd_read | Rights.fd_seek | Rights.fd_tell | Rights.fd_advise | Rights.fd_filestat_get | Rights.poll_fd_readwrite;
var DirectoryInheritingRights2 = DirectoryBaseRights2 | FileBaseRights2;
var DirectoryOnlyBaseRights3 = DirectoryBaseRights2 & ~FileBaseRights2;
var FileOnlyBaseRights3 = FileBaseRights2 & DirectoryBaseRights2;
function create4(deviceId, memfs) {
  const $fs = memfs;
  function assertFileDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileNodeDescriptor)) {
      throw new WasiError(Errno.badf);
    }
  }
  function assertReadDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileNodeDescriptor) && !(fileDescriptor instanceof CharacterDeviceNodeDescriptor)) {
      throw new WasiError(Errno.badf);
    }
    if (fileDescriptor instanceof CharacterDeviceNodeDescriptor && fileDescriptor.node.writable === void 0) {
      throw new WasiError(Errno.perm);
    }
  }
  function assertWriteDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileNodeDescriptor) && !(fileDescriptor instanceof CharacterDeviceNodeDescriptor)) {
      throw new WasiError(Errno.badf);
    }
    if (fileDescriptor instanceof CharacterDeviceNodeDescriptor && fileDescriptor.node.readable === void 0) {
      throw new WasiError(Errno.perm);
    }
  }
  function assertDirectoryDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof DirectoryNodeDescriptor)) {
      throw new WasiError(Errno.badf);
    }
  }
  function assertDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileNodeDescriptor) && !(fileDescriptor instanceof DirectoryNodeDescriptor) && !(fileDescriptor instanceof CharacterDeviceNodeDescriptor)) {
      throw new WasiError(Errno.badf);
    }
  }
  function getSize(node) {
    switch (node.filetype) {
      case Filetype.regular_file:
        return FileNode3.size(node);
      case Filetype.directory:
        return DirectoryNode3.size(node);
      case Filetype.character_device:
        return 1n;
    }
  }
  function assignStat(result, node) {
    result.dev = deviceId;
    result.ino = node.inode;
    result.filetype = node.filetype;
    result.nlink = 1n;
    result.size = getSize(node);
    result.atim = node.atime;
    result.ctim = node.ctime;
    result.mtim = node.mtime;
  }
  const $driver = {
    kind: "fileSystem" /* fileSystem */,
    uri: $fs.uri,
    id: deviceId,
    joinPath() {
      return void 0;
    },
    createStdioFileDescriptor(_dirflags = Lookupflags.none, _path, _oflags = Oflags.none, _fs_rights_base, _fdflags = Fdflags.none, _fd) {
      throw new WasiError(Errno.nosys);
    },
    fd_create_prestat_fd(fd11) {
      const root = $fs.getRoot();
      return Promise.resolve(new DirectoryNodeDescriptor(deviceId, fd11, DirectoryBaseRights2, DirectoryInheritingRights2, Fdflags.none, root.inode, root));
    },
    fd_advise(fileDescriptor, _offset, _length, _advise) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    fd_close(fileDescriptor) {
      assertDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_filestat_get(fileDescriptor, result) {
      assertFileDescriptor(fileDescriptor);
      assignStat(result, fileDescriptor.node);
      return Promise.resolve();
    },
    async fd_pread(fileDescriptor, offset, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertReadDescriptor(fileDescriptor);
      if (fileDescriptor instanceof FileNodeDescriptor) {
        return $fs.readFile(fileDescriptor.node, offset, buffers);
      } else {
        return $fs.readCharacterDevice(fileDescriptor.node, buffers);
      }
    },
    async fd_read(fileDescriptor, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertReadDescriptor(fileDescriptor);
      let totalBytesRead = 0;
      if (fileDescriptor instanceof FileNodeDescriptor) {
        totalBytesRead = await $fs.readFile(fileDescriptor.node, fileDescriptor.cursor, buffers);
        fileDescriptor.cursor = fileDescriptor.cursor + BigInt(totalBytesRead);
      } else {
        totalBytesRead = await $fs.readCharacterDevice(fileDescriptor.node, buffers);
      }
      return totalBytesRead;
    },
    fd_readdir(fileDescriptor) {
      assertDirectoryDescriptor(fileDescriptor);
      const result = [];
      for (const entry of fileDescriptor.node.entries.values()) {
        result.push({ d_ino: entry.inode, d_type: entry.filetype, d_name: entry.name });
      }
      return Promise.resolve(result);
    },
    async fd_seek(fileDescriptor, offset, whence3) {
      assertFileDescriptor(fileDescriptor);
      switch (whence3) {
        case Whence.set:
          fileDescriptor.cursor = offset;
          break;
        case Whence.cur:
          fileDescriptor.cursor = fileDescriptor.cursor + offset;
          break;
        case Whence.end:
          const size = FileNode3.size(fileDescriptor.node);
          fileDescriptor.cursor = BigInts.max(0n, size - offset);
          break;
      }
      return BigInt(fileDescriptor.cursor);
    },
    fd_renumber(fileDescriptor, _to) {
      assertDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    fd_tell(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve(fileDescriptor.cursor);
    },
    async fd_pwrite(fileDescriptor, offset, buffers) {
      assertWriteDescriptor(fileDescriptor);
      let bytesWritten = 0;
      if (fileDescriptor instanceof FileNodeDescriptor) {
        bytesWritten = await $fs.writeFile(fileDescriptor.node, offset, buffers);
      } else {
        bytesWritten = await $fs.writeCharacterDevice(fileDescriptor.node, buffers);
      }
      return bytesWritten;
    },
    async fd_write(fileDescriptor, buffers) {
      assertWriteDescriptor(fileDescriptor);
      let bytesWritten = 0;
      if (fileDescriptor instanceof FileNodeDescriptor) {
        if (Fdflags.appendOn(fileDescriptor.fdflags)) {
          fileDescriptor.cursor = BigInt((await $fs.getContent(fileDescriptor.node)).byteLength);
        }
        bytesWritten = await $fs.writeFile(fileDescriptor.node, fileDescriptor.cursor, buffers);
        fileDescriptor.cursor = fileDescriptor.cursor + BigInt(bytesWritten);
      } else {
        bytesWritten = await $fs.writeCharacterDevice(fileDescriptor.node, buffers);
      }
      return bytesWritten;
    },
    async path_filestat_get(fileDescriptor, _flags4, path, result) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        throw new WasiError(Errno.noent);
      }
      assignStat(result, target);
    },
    path_open(fileDescriptor, _dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        if (Oflags.creatOn(oflags8)) {
          throw new WasiError(Errno.perm);
        }
        throw new WasiError(Errno.noent);
      }
      if (target.filetype !== Filetype.directory && Oflags.directoryOn(oflags8)) {
        throw new WasiError(Errno.notdir);
      }
      if (Oflags.exclOn(oflags8)) {
        throw new WasiError(Errno.exist);
      }
      if (target.filetype === Filetype.regular_file && (Oflags.truncOn(oflags8) || Fdflags.appendOn(fdflags11) || Fdflags.syncOn(fdflags11))) {
        throw new WasiError(Errno.perm);
      }
      const write = (fs_rights_base & (Rights.fd_write | Rights.fd_datasync | Rights.fd_allocate | Rights.fd_filestat_set_size)) !== 0n;
      if (target.filetype === Filetype.regular_file && write) {
        throw new WasiError(Errno.perm);
      }
      let descriptor;
      switch (target.filetype) {
        case Filetype.regular_file:
          descriptor = new FileNodeDescriptor(deviceId, fdProvider.next(), fileDescriptor.childFileRights(fs_rights_base, DirectoryOnlyBaseRights3), fdflags11, target.inode, target);
          break;
        case Filetype.directory:
          descriptor = new DirectoryNodeDescriptor(deviceId, fdProvider.next(), fileDescriptor.childDirectoryRights(fs_rights_base, FileOnlyBaseRights3), fs_rights_inheriting | DirectoryInheritingRights2, fdflags11, target.inode, target);
          break;
        case Filetype.character_device:
          let rights12 = fileDescriptor.childFileRights(fs_rights_base, FileOnlyBaseRights3) | Rights.fd_write;
          descriptor = new CharacterDeviceNodeDescriptor(deviceId, fdProvider.next(), rights12, fdflags11, target.inode, target);
          break;
      }
      if (descriptor === void 0) {
        throw new WasiError(Errno.noent);
      }
      return Promise.resolve(descriptor);
    },
    path_readlink(fileDescriptor, path) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        throw new WasiError(Errno.noent);
      }
      throw new WasiError(Errno.nolink);
    },
    fd_bytesAvailable(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve(BigInts.max(0n, FileNode3.size(fileDescriptor.node) - fileDescriptor.cursor));
    }
  };
  return Object.assign({}, NoSysDeviceDriver, WritePermDeniedDeviceDriver, $driver);
}

// src/common/rootFileSystemDriver.ts
var import_vscode6 = require("vscode");
var DirectoryBaseRights3 = Rights.fd_fdstat_set_flags | Rights.path_create_directory | Rights.path_create_file | Rights.path_link_source | Rights.path_link_target | Rights.path_open | Rights.fd_readdir | Rights.path_readlink | Rights.path_rename_source | Rights.path_rename_target | Rights.path_filestat_get | Rights.path_filestat_set_size | Rights.path_filestat_set_times | Rights.fd_filestat_get | Rights.fd_filestat_set_times | Rights.path_remove_directory | Rights.path_unlink_file | Rights.path_symlink;
var FileBaseRights3 = Rights.fd_datasync | Rights.fd_read | Rights.fd_seek | Rights.fd_fdstat_set_flags | Rights.fd_sync | Rights.fd_tell | Rights.fd_write | Rights.fd_advise | Rights.fd_allocate | Rights.fd_filestat_get | Rights.fd_filestat_set_size | Rights.fd_filestat_set_times | Rights.poll_fd_readwrite;
var DirectoryInheritingRights3 = DirectoryBaseRights3 | FileBaseRights3;
var DirectoryFileDescriptor3 = class _DirectoryFileDescriptor extends BaseFileDescriptor {
  constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6) {
    super(deviceId, fd11, Filetype.directory, rights_base, rights_inheriting, fdflags11, inode6);
  }
  with(change) {
    return new _DirectoryFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
  }
};
var VirtualDirectoryNode;
((VirtualDirectoryNode2) => {
  function create8(id3, parent, name) {
    return {
      kind: 0 /* VirtualDirectory */,
      inode: id3,
      parent,
      name,
      entries: /* @__PURE__ */ new Map()
    };
  }
  VirtualDirectoryNode2.create = create8;
})(VirtualDirectoryNode || (VirtualDirectoryNode = {}));
var MountPointNode;
((MountPointNode2) => {
  function create8(id3, parent, name, deviceDriver) {
    return {
      kind: 1 /* MountPoint */,
      inode: id3,
      parent,
      name,
      deviceDriver
    };
  }
  MountPointNode2.create = create8;
})(MountPointNode || (MountPointNode = {}));
var _VirtualRootFileSystem = class _VirtualRootFileSystem {
  constructor(deviceId) {
    __publicField(this, "deviceId");
    __publicField(this, "inodes");
    __publicField(this, "root");
    __publicField(this, "deviceDrivers");
    __publicField(this, "mountPoints");
    this.deviceId = deviceId;
    this.inodes = /* @__PURE__ */ new Map();
    this.root = VirtualDirectoryNode.create(_VirtualRootFileSystem.inodeCounter++, void 0, "/");
    this.inodes.set(this.root.inode, this.root);
    this.deviceDrivers = /* @__PURE__ */ new Map();
    this.mountPoints = /* @__PURE__ */ new Map();
  }
  isRoot(node) {
    return node.inode === this.root.inode;
  }
  addMountPoint(filepath, deviceDriver) {
    if (filepath.length === 0) {
      throw new Error("Cannot mount root");
    }
    const path = ral_default().path;
    if (filepath.charAt(0) !== path.sep) {
      throw new Error(`Cannot mount relative path: ${filepath}`);
    }
    const segments = filepath.split(path.sep);
    segments.shift();
    let current = this.root;
    for (let i = 0; i < segments.length; i++) {
      if (current.kind === 1 /* MountPoint */) {
        throw new Error(`Cannot create virtual folder over mount point: ${path.sep}${segments.slice(0, i + 1).join(path.sep)}`);
      }
      const segment = segments[i];
      if (i === segments.length - 1) {
        const child2 = MountPointNode.create(_VirtualRootFileSystem.inodeCounter++, current, segment, deviceDriver);
        this.inodes.set(child2.inode, child2);
        current.entries.set(segment, child2);
        this.deviceDrivers.set(deviceDriver, child2);
        this.mountPoints.set(filepath, child2);
      } else {
        let child2 = current.entries.get(segment);
        if (child2 === void 0) {
          child2 = VirtualDirectoryNode.create(_VirtualRootFileSystem.inodeCounter++, current, segment);
          current.entries.set(segment, child2);
          this.inodes.set(child2.inode, child2);
        }
        current = child2;
      }
    }
  }
  getNode(inode6) {
    const node = this.inodes.get(inode6);
    if (node === void 0) {
      throw new WasiError(Errno.badf);
    }
    return node;
  }
  findNode(parentNode, filePath) {
    const path = ral_default().path;
    filePath = path.normalize(filePath);
    if (filePath === "/") {
      return [this.root, filePath];
    } else if (filePath === ".") {
      return parentNode.kind === 0 /* VirtualDirectory */ ? [parentNode, void 0] : [parentNode, filePath];
    } else if (filePath === "..") {
      if (parentNode.parent === void 0) {
        return [this.root, void 0];
      } else {
        return [parentNode.parent, void 0];
      }
    }
    const segments = filePath.split(path.sep);
    if (segments[0] === "") {
      if (parentNode !== this.root) {
        throw new WasiError(Errno.noent);
      }
      segments.shift();
    }
    let current = parentNode;
    for (let i = 0; i < segments.length; i++) {
      if (current.kind === 1 /* MountPoint */) {
        return [current, path.join(...segments.slice(i))];
      }
      const segment = segments[i];
      const child2 = current.entries.get(segment);
      if (child2 === void 0) {
        throw new WasiError(Errno.noent);
      } else if (i === segments.length - 1) {
        return child2.kind === 0 /* VirtualDirectory */ ? [child2, void 0] : [child2, "."];
      }
      current = child2;
    }
    throw new WasiError(Errno.noent);
  }
  makeVirtualPath(deviceDriver, filepath) {
    const node = this.deviceDrivers.get(deviceDriver);
    if (node === void 0) {
      return void 0;
    }
    const nodePath = this.getPath(node);
    return ral_default().path.join(nodePath, filepath);
  }
  getDeviceDriver(path) {
    const [node, relativePath] = this.findNode(this.root, path);
    if (node.kind === 1 /* MountPoint */) {
      return [node.deviceDriver, relativePath];
    } else {
      return [void 0, path];
    }
  }
  getMountPoint(uri2) {
    const uriStr = uri2.toString();
    for (const [mountPoint, node] of this.mountPoints) {
      const root = node.deviceDriver.uri;
      const rootStr = root.toString();
      if (uriStr === rootStr || uriStr.startsWith(rootStr) && (rootStr.charAt(rootStr.length - 1) === "/" || uriStr.charAt(rootStr.length) === "/")) {
        return [mountPoint, root];
      }
    }
    return [void 0, uri2];
  }
  getPath(inode6) {
    const parts = [];
    let current = inode6;
    do {
      parts.push(current.name);
      current = current.parent;
    } while (current !== void 0);
    return ral_default().path.join(...parts.reverse());
  }
};
__publicField(_VirtualRootFileSystem, "inodeCounter", 1n);
var VirtualRootFileSystem = _VirtualRootFileSystem;
function create5(deviceId, rootFileDescriptors, mountPoints) {
  let $atim = BigInt(Date.now()) * 1000000n;
  let $mtim = $atim;
  let $ctim = $atim;
  function assertDirectoryDescriptor(fileDescriptor) {
    if (fileDescriptor.fileType !== Filetype.directory) {
      throw new WasiError(Errno.badf);
    }
  }
  function createFileDescriptor(fd11, inode6) {
    return new DirectoryFileDescriptor3(deviceId, fd11, DirectoryBaseRights3, DirectoryInheritingRights3, 0, inode6);
  }
  function createRootFileDescriptor(fd11) {
    return createFileDescriptor(fd11, $fs.root.inode);
  }
  const $fs = new VirtualRootFileSystem(deviceId);
  for (const [filepath, driver] of mountPoints) {
    $fs.addMountPoint(filepath, driver);
  }
  const $driver = {
    kind: "fileSystem" /* fileSystem */,
    id: deviceId,
    uri: import_vscode6.Uri.from({ scheme: "wasi-root", path: "/" }),
    makeVirtualPath(deviceDriver, filepath) {
      return $fs.makeVirtualPath(deviceDriver, filepath);
    },
    getDeviceDriver(path) {
      return $fs.getDeviceDriver(path);
    },
    getMountPoint(uri2) {
      return $fs.getMountPoint(uri2);
    },
    joinPath() {
      return void 0;
    },
    createStdioFileDescriptor() {
      throw new Error(`Virtual root FS can't provide stdio file descriptors`);
    },
    fd_create_prestat_fd(fd11) {
      return Promise.resolve(createRootFileDescriptor(fd11));
    },
    fd_close(_fileDescriptor) {
      return Promise.resolve();
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_fdstat_set_flags(fileDescriptor, fdflags11) {
      fileDescriptor.fdflags = fdflags11;
      return Promise.resolve();
    },
    fd_filestat_get(fileDescriptor, result) {
      assertDirectoryDescriptor(fileDescriptor);
      const node = $fs.getNode(fileDescriptor.inode);
      if (node.kind === 1 /* MountPoint */) {
        throw new WasiError(Errno.badf);
      }
      result.dev = fileDescriptor.deviceId;
      result.ino = fileDescriptor.inode;
      result.filetype = fileDescriptor.fileType;
      result.nlink = 1n;
      result.size = BigInt(node.entries.size);
      result.atim = $atim;
      result.mtim = $mtim;
      result.ctim = $ctim;
      return Promise.resolve();
    },
    fd_filestat_set_times(_fileDescriptor, atim, mtim, _fst_flags) {
      $atim = atim;
      $mtim = mtim;
      return Promise.resolve();
    },
    async fd_readdir(fileDescriptor) {
      assertDirectoryDescriptor(fileDescriptor);
      const result = [];
      const node = $fs.getNode(fileDescriptor.inode);
      if (node.kind === 1 /* MountPoint */) {
        throw new WasiError(Errno.badf);
      }
      for (const child2 of node.entries.values()) {
        result.push({ d_name: child2.name, d_type: Filetype.directory, d_ino: child2.inode });
      }
      return result;
    },
    async path_filestat_get(fileDescriptor, flags, path, result) {
      assertDirectoryDescriptor(fileDescriptor);
      const parentNode = $fs.getNode(fileDescriptor.inode);
      if ($fs.isRoot(parentNode) && (path === "." || path === ".." || path === "/")) {
        return this.fd_filestat_get(rootFileDescriptors.getRoot($this), result);
      }
      const [node, pathRemainder] = $fs.findNode(parentNode, path);
      if (node.kind === 1 /* MountPoint */) {
        const driver = node.deviceDriver;
        const rootFileDescriptor = rootFileDescriptors.getRoot(driver);
        if (rootFileDescriptor === void 0) {
          throw new WasiError(Errno.badf);
        }
        return driver.path_filestat_get(rootFileDescriptor, flags, pathRemainder, result);
      }
      result.dev = fileDescriptor.deviceId;
      result.ino = node.inode;
      result.filetype = Filetype.directory;
      result.nlink = 1n;
      result.size = BigInt(node.entries.size);
      result.atim = $atim;
      result.mtim = $mtim;
      result.ctim = $ctim;
      return Promise.resolve();
    },
    async path_open(parentDescriptor, dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider) {
      assertDirectoryDescriptor(parentDescriptor);
      const parentNode = $fs.getNode(parentDescriptor.inode);
      const [node, pathRemainder] = $fs.findNode(parentNode, path);
      if (node.kind === 1 /* MountPoint */) {
        const driver = node.deviceDriver;
        const rootFileDescriptor = rootFileDescriptors.getRoot(driver);
        if (rootFileDescriptor === void 0) {
          throw new WasiError(Errno.noent);
        }
        return driver.path_open(rootFileDescriptor, dirflags, pathRemainder, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider);
      }
      return createFileDescriptor(fdProvider.next(), node.inode);
    }
  };
  const $this = Object.assign({}, NoSysDeviceDriver, $driver, WritePermDeniedDeviceDriver);
  return $this;
}

// src/common/kernel.ts
var DeviceDriversImpl = class {
  constructor() {
    __publicField(this, "devices");
    __publicField(this, "devicesByUri");
    this.devices = /* @__PURE__ */ new Map();
    this.devicesByUri = /* @__PURE__ */ new Map();
  }
  add(driver) {
    this.devices.set(driver.id, driver);
    this.devicesByUri.set(driver.uri.toString(true), driver);
  }
  has(id3) {
    return this.devices.has(id3);
  }
  hasByUri(uri2) {
    return this.devicesByUri.has(uri2.toString(true));
  }
  get(id3) {
    const driver = this.devices.get(id3);
    if (driver === void 0) {
      throw new WasiError(Errno.nxio);
    }
    return driver;
  }
  getByUri(uri2) {
    const driver = this.devicesByUri.get(uri2.toString(true));
    if (driver === void 0) {
      throw new WasiError(Errno.nxio);
    }
    return driver;
  }
  remove(id3) {
    const driver = this.devices.get(id3);
    if (driver === void 0) {
      throw new WasiError(Errno.nxio);
    }
    this.devices.delete(id3);
    this.devicesByUri.delete(driver.uri.toString(true));
  }
  removeByUri(uri2) {
    const key = uri2.toString(true);
    const driver = this.devicesByUri.get(key);
    if (driver === void 0) {
      throw new WasiError(Errno.nxio);
    }
    this.devices.delete(driver.id);
    this.devicesByUri.delete(key);
  }
  get size() {
    return this.devices.size;
  }
  values() {
    return this.devices.values();
  }
  entries() {
    return this.devices.entries();
  }
  [Symbol.iterator]() {
    return this.entries();
  }
};
var LocalDeviceDrivers = class {
  constructor(next) {
    __publicField(this, "nextDrivers");
    __publicField(this, "devices");
    __publicField(this, "devicesByUri");
    this.nextDrivers = next;
    this.devices = /* @__PURE__ */ new Map();
    this.devicesByUri = /* @__PURE__ */ new Map();
  }
  add(driver) {
    this.devices.set(driver.id, driver);
    this.devicesByUri.set(driver.uri.toString(true), driver);
  }
  has(id3) {
    if (this.nextDrivers.has(id3)) {
      return true;
    }
    return this.devices.has(id3);
  }
  hasByUri(uri2) {
    if (this.nextDrivers.hasByUri(uri2)) {
      return true;
    }
    return this.devicesByUri.has(uri2.toString(true));
  }
  get(id3) {
    const result = this.devices.get(id3);
    if (result !== void 0) {
      return result;
    }
    return this.nextDrivers.get(id3);
  }
  getByUri(uri2) {
    const result = this.devicesByUri.get(uri2.toString(true));
    if (result !== void 0) {
      return result;
    }
    return this.nextDrivers.getByUri(uri2);
  }
  remove(id3) {
    const driver = this.devices.get(id3);
    if (driver !== void 0) {
      this.devices.delete(id3);
      this.devicesByUri.delete(driver.uri.toString(true));
      return;
    }
    this.nextDrivers.remove(id3);
  }
  removeByUri(uri2) {
    const key = uri2.toString(true);
    const driver = this.devicesByUri.get(key);
    if (driver !== void 0) {
      this.devices.delete(driver.id);
      this.devicesByUri.delete(key);
      return;
    }
    this.nextDrivers.removeByUri(uri2);
  }
  get size() {
    return this.devices.size + this.nextDrivers.size;
  }
  entries() {
    let local = this.devices.entries();
    const next = this.nextDrivers.entries();
    const iterator = {
      [Symbol.iterator]: () => {
        return iterator;
      },
      next: () => {
        if (local !== void 0) {
          const result = local.next();
          if (!result.done) {
            return result;
          }
          local = void 0;
        }
        return next.next();
      }
    };
    return iterator;
  }
  values() {
    let local = this.devices.values();
    const next = this.nextDrivers.values();
    const iterator = {
      [Symbol.iterator]: () => {
        return iterator;
      },
      next: () => {
        if (local !== void 0) {
          const result = local.next();
          if (!result.done) {
            return result;
          }
          local = void 0;
        }
        return next.next();
      }
    };
    return iterator;
  }
  [Symbol.iterator]() {
    return this.entries();
  }
};
var ExtensionDataFileSystem;
((ExtensionDataFileSystem2) => {
  function is(value) {
    const candidate = value;
    return candidate && candidate.kind === "extensionData" && typeof candidate.id === "string" && typeof candidate.path === "string" && typeof candidate.mountPoint === "string";
  }
  ExtensionDataFileSystem2.is = is;
})(ExtensionDataFileSystem || (ExtensionDataFileSystem = {}));
var FileSystem3;
((FileSystem4) => {
  function is(value) {
    return ExtensionDataFileSystem.is(value);
  }
  FileSystem4.is = is;
})(FileSystem3 || (FileSystem3 = {}));
function getSegments(path) {
  if (path.charAt(0) === "/") {
    path = path.substring(1);
  }
  if (path.charAt(path.length - 1) === "/") {
    path = path.substring(0, path.length - 1);
  }
  return path.normalize().split("/");
}
var MapDirDescriptors;
((MapDirDescriptors2) => {
  function isExtensionLocation(descriptor) {
    return descriptor.kind === "extensionLocation";
  }
  MapDirDescriptors2.isExtensionLocation = isExtensionLocation;
  function isMemoryDescriptor(descriptor) {
    return descriptor.kind === "memoryFileSystem";
  }
  MapDirDescriptors2.isMemoryDescriptor = isMemoryDescriptor;
  function isVSCodeFileSystemDescriptor(descriptor) {
    return descriptor.kind === "vscodeFileSystem";
  }
  MapDirDescriptors2.isVSCodeFileSystemDescriptor = isVSCodeFileSystemDescriptor;
  function getExtensionLocationKey(descriptor) {
    return import_vscode7.Uri.joinPath(descriptor.extension.extensionUri, ...getSegments(descriptor.path));
  }
  MapDirDescriptors2.getExtensionLocationKey = getExtensionLocationKey;
  function getMemoryKey(descriptor) {
    return descriptor.fileSystem.uri;
  }
  MapDirDescriptors2.getMemoryKey = getMemoryKey;
  function getVScodeFileSystemKey(descriptor) {
    return descriptor.uri;
  }
  MapDirDescriptors2.getVScodeFileSystemKey = getVScodeFileSystemKey;
  function key(descriptor) {
    switch (descriptor.kind) {
      case "extensionLocation":
        return getExtensionLocationKey(descriptor);
      case "memoryFileSystem":
        return getMemoryKey(descriptor);
      case "vscodeFileSystem":
        return getVScodeFileSystemKey(descriptor);
      default:
        throw new Error(`Unknown MapDirDescriptor kind ${JSON.stringify(descriptor, void 0, 0)}`);
    }
  }
  MapDirDescriptors2.key = key;
  function getDescriptors(descriptors) {
    const extensions2 = [];
    const vscodeFileSystems = [];
    const memoryFileSystems = [];
    if (descriptors === void 0) {
      return { extensions: extensions2, vscodeFileSystems, memoryFileSystems };
    }
    for (const descriptor of descriptors) {
      if (descriptor.kind === "workspaceFolder") {
        const folders = import_vscode7.workspace.workspaceFolders;
        if (folders !== void 0) {
          if (folders.length === 1) {
            vscodeFileSystems.push(mapWorkspaceFolder(folders[0], true));
          } else {
            for (const folder of folders) {
              vscodeFileSystems.push(mapWorkspaceFolder(folder, false));
            }
          }
        }
      } else if (descriptor.kind === "extensionLocation") {
        extensions2.push(descriptor);
      } else if (descriptor.kind === "vscodeFileSystem") {
        vscodeFileSystems.push(descriptor);
      } else if (descriptor.kind === "memoryFileSystem") {
        memoryFileSystems.push(descriptor);
      }
    }
    return { extensions: extensions2, vscodeFileSystems, memoryFileSystems };
  }
  MapDirDescriptors2.getDescriptors = getDescriptors;
  function mapWorkspaceFolder(folder, single) {
    const path = ral_default().path;
    const mountPoint = single ? path.join(path.sep, "workspace") : path.join(path.sep, "workspaces", folder.name);
    return { kind: "vscodeFileSystem", uri: folder.uri, mountPoint };
  }
})(MapDirDescriptors || (MapDirDescriptors = {}));
var FileSystems = class {
  constructor() {
    __publicField(this, "contributionIdToUri");
    __publicField(this, "contributedFileSystems");
    __publicField(this, "fileSystemDeviceDrivers");
    this.contributionIdToUri = /* @__PURE__ */ new Map();
    this.contributedFileSystems = /* @__PURE__ */ new Map();
    this.fileSystemDeviceDrivers = /* @__PURE__ */ new Map();
    this.parseWorkspaceFolders();
    import_vscode7.workspace.onDidChangeWorkspaceFolders((event2) => this.handleWorkspaceFoldersChanged(event2));
    const fileSystems = this.parseFileSystems();
    for (const fileSystem of fileSystems) {
      this.contributedFileSystems.set(fileSystem.id.toString(), fileSystem.mapDir);
      this.contributionIdToUri.set(fileSystem.contributionId, fileSystem.id);
    }
    import_vscode7.extensions.onDidChange(() => this.handleExtensionsChanged());
  }
  async getFileSystem(uri2) {
    const key = uri2.toString();
    let result = this.fileSystemDeviceDrivers.get(key);
    if (result !== void 0) {
      return result;
    }
    const mapDir = this.contributedFileSystems.get(key);
    if (mapDir !== void 0) {
      if (mapDir.kind === "extensionLocation") {
        try {
          const result2 = await this.createExtensionLocationFileSystem(mapDir);
          this.fileSystemDeviceDrivers.set(key, result2);
        } catch (error2) {
          return void 0;
        }
      }
    }
    return void 0;
  }
  async createRootFileSystem(fileDescriptors, descriptors) {
    const fileSystems = [];
    const preOpens = /* @__PURE__ */ new Map();
    const { extensions: extensions2, vscodeFileSystems, memoryFileSystems } = MapDirDescriptors.getDescriptors(descriptors);
    if (extensions2.length > 0) {
      for (const descriptor of extensions2) {
        const key = MapDirDescriptors.getExtensionLocationKey(descriptor);
        let fs = this.fileSystemDeviceDrivers.get(key.toString());
        if (fs === void 0) {
          fs = await this.createExtensionLocationFileSystem(descriptor);
          this.fileSystemDeviceDrivers.set(key.toString(), fs);
        }
        fileSystems.push(fs);
        preOpens.set(descriptor.mountPoint, fs);
      }
    }
    if (vscodeFileSystems.length > 0) {
      for (const descriptor of vscodeFileSystems) {
        const key = MapDirDescriptors.getVScodeFileSystemKey(descriptor);
        let fs = this.fileSystemDeviceDrivers.get(key.toString());
        if (fs === void 0) {
          fs = create2(WasiKernel.nextDeviceId(), descriptor.uri, !(import_vscode7.workspace.fs.isWritableFileSystem(descriptor.uri.scheme) ?? true));
          this.fileSystemDeviceDrivers.set(key.toString(), fs);
        }
        fileSystems.push(fs);
        preOpens.set(descriptor.mountPoint, fs);
      }
    }
    if (memoryFileSystems.length > 0) {
      for (const descriptor of memoryFileSystems) {
        const fs = create4(WasiKernel.nextDeviceId(), descriptor.fileSystem);
        fileSystems.push(fs);
        preOpens.set(descriptor.mountPoint, fs);
      }
    }
    let needsRootFs = false;
    for (const mountPoint of preOpens.keys()) {
      if (mountPoint === "/") {
        if (preOpens.size > 1) {
          throw new Error(`Cannot mount root directory when other directories are mounted as well.`);
        }
      } else {
        needsRootFs = true;
      }
    }
    const deviceDrivers = new DeviceDriversImpl();
    let result;
    if (needsRootFs) {
      const mountPoints = new Map(Array.from(preOpens.entries()));
      const fs = create5(WasiKernel.nextDeviceId(), fileDescriptors, mountPoints);
      preOpens.set("/", fs);
      fileSystems.push(fs);
      result = { kind: "virtual", fileSystem: fs, deviceDrivers, preOpens };
    } else {
      result = { kind: "single", fileSystem: fileSystems[0], deviceDrivers, preOpens };
    }
    for (const fs of fileSystems) {
      deviceDrivers.add(fs);
    }
    return result;
  }
  async getOrCreateFileSystemByDescriptor(deviceDrivers, descriptor, manage = 3 /* default */) {
    const key = MapDirDescriptors.key(descriptor);
    if (deviceDrivers.hasByUri(key)) {
      return deviceDrivers.getByUri(key);
    }
    let result = this.fileSystemDeviceDrivers.get(key.toString());
    if (result !== void 0) {
      deviceDrivers.add(result);
      return result;
    }
    if (MapDirDescriptors.isExtensionLocation(descriptor)) {
      result = await this.createExtensionLocationFileSystem(descriptor);
      if (manage === 3 /* default */) {
        manage = 2 /* yes */;
      }
    } else if (MapDirDescriptors.isMemoryDescriptor(descriptor)) {
      result = create4(WasiKernel.nextDeviceId(), descriptor.fileSystem);
      if (manage === 3 /* default */) {
        manage = 1 /* no */;
      }
    } else if (MapDirDescriptors.isVSCodeFileSystemDescriptor(descriptor)) {
      result = create2(WasiKernel.nextDeviceId(), descriptor.uri, !(import_vscode7.workspace.fs.isWritableFileSystem(descriptor.uri.scheme) ?? true));
      if (manage === 3 /* default */) {
        manage = 2 /* yes */;
      }
    }
    if (result !== void 0 && manage === 2 /* yes */) {
      this.fileSystemDeviceDrivers.set(key.toString(), result);
    }
    if (result === void 0) {
      throw new Error(`Unable to create file system for ${JSON.stringify(descriptor, void 0, 0)}`);
    }
    deviceDrivers.add(result);
    return result;
  }
  parseFileSystems() {
    const result = [];
    for (const extension of import_vscode7.extensions.all) {
      const packageJSON = extension.packageJSON;
      const fileSystems = packageJSON?.contributes?.wasm?.fileSystems;
      if (fileSystems !== void 0) {
        for (const contribution of fileSystems) {
          if (ExtensionDataFileSystem.is(contribution)) {
            const mapDir = {
              kind: "extensionLocation",
              extension,
              path: contribution.path,
              mountPoint: contribution.mountPoint
            };
            const id3 = import_vscode7.Uri.joinPath(extension.extensionUri, ...getSegments(contribution.path));
            result.push({ id: id3, contributionId: contribution.id, mapDir });
          }
        }
      }
    }
    return result;
  }
  handleExtensionsChanged() {
    const oldFileSystems = new Map(this.contributedFileSystems.entries());
    const newFileSystems = new Map(this.parseFileSystems().map((fileSystem) => [fileSystem.id.toString(), fileSystem.mapDir]));
    const added = /* @__PURE__ */ new Map();
    for (const [id3, newFileSystem] of newFileSystems) {
      if (oldFileSystems.has(id3)) {
        oldFileSystems.delete(id3);
      } else {
        added.set(id3, newFileSystem);
      }
    }
    for (const [id3, add] of added) {
      this.contributedFileSystems.set(id3, add);
    }
    for (const id3 of oldFileSystems.keys()) {
      this.contributedFileSystems.delete(id3);
      this.fileSystemDeviceDrivers.delete(id3);
    }
  }
  parseWorkspaceFolders() {
    const folders = import_vscode7.workspace.workspaceFolders;
    if (folders !== void 0) {
      for (const folder of folders) {
        const key = folder.uri.toString();
        if (!this.fileSystemDeviceDrivers.has(key)) {
          const driver = create2(WasiKernel.nextDeviceId(), folder.uri, !(import_vscode7.workspace.fs.isWritableFileSystem(folder.uri.scheme) ?? true));
          this.fileSystemDeviceDrivers.set(key, driver);
        }
      }
    }
  }
  handleWorkspaceFoldersChanged(event2) {
    for (const added of event2.added) {
      const key = added.uri.toString();
      if (!this.fileSystemDeviceDrivers.has(key)) {
        const driver = create2(WasiKernel.nextDeviceId(), added.uri, !(import_vscode7.workspace.fs.isWritableFileSystem(added.uri.scheme) ?? true));
        this.fileSystemDeviceDrivers.set(key, driver);
      }
    }
    for (const removed of event2.removed) {
      const key = removed.uri.toString();
      this.fileSystemDeviceDrivers.delete(key);
    }
  }
  async createExtensionLocationFileSystem(descriptor) {
    let extensionUri = descriptor.extension.extensionUri;
    extensionUri = extensionUri.with({ path: ral_default().path.join(extensionUri.path, descriptor.path) });
    const paths2 = ral_default().path;
    const basename2 = paths2.basename(descriptor.path);
    const dirname2 = paths2.dirname(descriptor.path);
    const dirDumpFileUri = import_vscode7.Uri.joinPath(descriptor.extension.extensionUri, dirname2, `${basename2}.dir.json`);
    try {
      const content = await import_vscode7.workspace.fs.readFile(dirDumpFileUri);
      const dirDump = JSON.parse(ral_default().TextDecoder.create().decode(content));
      const extensionFS = create3(WasiKernel.nextDeviceId(), extensionUri, dirDump);
      return extensionFS;
    } catch (error2) {
      ral_default().console.error(`Failed to read directory dump file ${dirDumpFileUri.toString()}: ${error2}`);
      throw error2;
    }
  }
};
var WasiKernel;
((WasiKernel2) => {
  let deviceCounter = 1n;
  function nextDeviceId() {
    return deviceCounter++;
  }
  WasiKernel2.nextDeviceId = nextDeviceId;
  const fileSystems = new FileSystems();
  function getOrCreateFileSystemByDescriptor(deviceDrivers2, descriptor) {
    return fileSystems.getOrCreateFileSystemByDescriptor(deviceDrivers2, descriptor);
  }
  WasiKernel2.getOrCreateFileSystemByDescriptor = getOrCreateFileSystemByDescriptor;
  function createRootFileSystem(fileDescriptors, descriptors) {
    return fileSystems.createRootFileSystem(fileDescriptors, descriptors);
  }
  WasiKernel2.createRootFileSystem = createRootFileSystem;
  WasiKernel2.deviceDrivers = new DeviceDriversImpl();
  WasiKernel2.console = create(nextDeviceId());
  WasiKernel2.deviceDrivers.add(WasiKernel2.console);
  function createLocalDeviceDrivers() {
    return new LocalDeviceDrivers(WasiKernel2.deviceDrivers);
  }
  WasiKernel2.createLocalDeviceDrivers = createLocalDeviceDrivers;
})(WasiKernel || (WasiKernel = {}));
var kernel_default = WasiKernel;

// src/common/preview1/terminal.ts
var import_vscode8 = require("vscode");
var LineBuffer = class {
  constructor() {
    __publicField(this, "offset");
    __publicField(this, "cursor");
    __publicField(this, "content");
    this.offset = 0;
    this.cursor = 0;
    this.content = [];
  }
  clear() {
    this.offset = 0;
    this.cursor = 0;
    this.content = [];
  }
  setContent(content) {
    this.content = content.split("");
    this.cursor = this.content.length;
  }
  getOffset() {
    return this.offset;
  }
  setOffset(offset) {
    this.offset = offset;
  }
  getLine() {
    return this.content.join("");
  }
  getCursor() {
    return this.cursor;
  }
  isCursorAtEnd() {
    return this.cursor === this.content.length;
  }
  isCursorAtBeginning() {
    return this.cursor === 0;
  }
  insert(value) {
    for (const char of value) {
      this.content.splice(this.cursor, 0, char);
      this.cursor++;
    }
  }
  del() {
    if (this.cursor === this.content.length) {
      return false;
    }
    this.content.splice(this.cursor, 1);
    return true;
  }
  backspace() {
    if (this.cursor === 0) {
      return false;
    }
    this.cursor -= 1;
    this.content.splice(this.cursor, 1);
    return true;
  }
  moveCursorRelative(characters) {
    const newValue = this.cursor + characters;
    if (newValue < 0 || newValue > this.content.length) {
      return false;
    }
    this.cursor = newValue;
    return true;
  }
  moveCursorStartOfLine() {
    if (this.cursor === 0) {
      return false;
    }
    this.cursor = 0;
    return true;
  }
  moveCursorEndOfLine() {
    if (this.cursor === this.content.length) {
      return false;
    }
    this.cursor = this.content.length;
    return true;
  }
  moveCursorWordLeft() {
    if (this.cursor === 0) {
      return false;
    }
    let index;
    if (this.content[this.cursor - 1] === " ") {
      index = this.cursor - 2;
      while (index > 0) {
        if (this.content[index] === " ") {
          index--;
        } else {
          break;
        }
      }
    } else {
      index = this.cursor;
    }
    if (index === 0) {
      this.cursor = index;
      return true;
    }
    while (index > 0) {
      if (this.content[index] === " ") {
        index++;
        break;
      } else {
        index--;
      }
    }
    this.cursor = index;
    return true;
  }
  moveCursorWordRight() {
    if (this.cursor === this.content.length) {
      return false;
    }
    let index;
    if (this.content[this.cursor] === " ") {
      index = this.cursor + 1;
      while (index < this.content.length) {
        if (this.content[index] === " ") {
          index++;
        } else {
          break;
        }
      }
    } else {
      index = this.cursor;
    }
    if (index === this.content.length) {
      this.cursor = index;
      return true;
    }
    while (index < this.content.length) {
      if (this.content[index] === " ") {
        break;
      } else {
        index++;
      }
    }
    this.cursor = index;
    return true;
  }
};
var CommandHistory = class {
  constructor() {
    __publicField(this, "history");
    __publicField(this, "current");
    this.history = [""];
    this.current = 0;
  }
  update(command) {
    this.history[this.history.length - 1] = command;
  }
  markExecuted() {
    if (this.current !== this.history.length - 1) {
      this.history[this.history.length - 1] = this.history[this.current];
    }
    if (this.history[this.history.length - 1] === this.history[this.history.length - 2]) {
      this.history.pop();
    }
    this.history.push("");
    this.current = this.history.length - 1;
  }
  previous() {
    if (this.current === 0) {
      return void 0;
    }
    return this.history[--this.current];
  }
  next() {
    if (this.current === this.history.length - 1) {
      return void 0;
    }
    return this.history[++this.current];
  }
};
var _WasmPseudoterminalImpl = class _WasmPseudoterminalImpl {
  constructor(options = {}) {
    __publicField(this, "options");
    __publicField(this, "commandHistory");
    __publicField(this, "state");
    __publicField(this, "_onDidClose");
    __publicField(this, "onDidClose");
    __publicField(this, "_onDidWrite");
    __publicField(this, "onDidWrite");
    __publicField(this, "_onDidChangeName");
    __publicField(this, "onDidChangeName");
    __publicField(this, "_onDidCtrlC");
    __publicField(this, "onDidCtrlC");
    __publicField(this, "_onAnyKey");
    __publicField(this, "onAnyKey");
    __publicField(this, "_onDidChangeState");
    __publicField(this, "onDidChangeState");
    __publicField(this, "_onDidCloseTerminal");
    __publicField(this, "onDidCloseTerminal");
    __publicField(this, "lines");
    __publicField(this, "lineBuffer");
    __publicField(this, "readlineCallback");
    __publicField(this, "isOpen");
    __publicField(this, "nameBuffer");
    __publicField(this, "writeBuffer");
    __publicField(this, "encoder");
    __publicField(this, "decoder");
    __publicField(this, "isStdInClosed");
    this.options = options;
    this.commandHistory = this.options.history ? new CommandHistory() : void 0;
    this.state = 3 /* busy */;
    this._onDidClose = new import_vscode8.EventEmitter();
    this.onDidClose = this._onDidClose.event;
    this._onDidWrite = new import_vscode8.EventEmitter();
    this.onDidWrite = this._onDidWrite.event;
    this._onDidChangeName = new import_vscode8.EventEmitter();
    this.onDidChangeName = this._onDidChangeName.event;
    this._onDidCtrlC = new import_vscode8.EventEmitter();
    this.onDidCtrlC = this._onDidCtrlC.event;
    this._onAnyKey = new import_vscode8.EventEmitter();
    this.onAnyKey = this._onAnyKey.event;
    this._onDidChangeState = new import_vscode8.EventEmitter();
    this.onDidChangeState = this._onDidChangeState.event;
    this._onDidCloseTerminal = new import_vscode8.EventEmitter();
    this.onDidCloseTerminal = this._onDidCloseTerminal.event;
    this.encoder = ral_default().TextEncoder.create();
    this.decoder = ral_default().TextDecoder.create();
    this.isStdInClosed = false;
    this.lines = [];
    this.lineBuffer = new LineBuffer();
    this.isOpen = false;
  }
  get stdio() {
    return {
      in: { kind: "terminal", terminal: this },
      out: { kind: "terminal", terminal: this },
      err: { kind: "terminal", terminal: this }
    };
  }
  setState(state) {
    const old = this.state;
    this.state = state;
    if (old !== state) {
      if (state === 1 /* free */ || state === 2 /* idle */) {
        this.isStdInClosed = false;
      }
      this._onDidChangeState.fire({ old, new: state });
    }
  }
  getState() {
    return this.state;
  }
  setName(name) {
    if (this.isOpen) {
      this._onDidChangeName.fire(name);
    } else {
      this.nameBuffer = name;
    }
  }
  open() {
    this.isOpen = true;
    if (this.nameBuffer !== void 0) {
      this._onDidChangeName.fire(this.nameBuffer);
      this.nameBuffer = void 0;
    }
    if (this.writeBuffer !== void 0) {
      for (const item of this.writeBuffer) {
        this._onDidWrite.fire(item);
      }
      this.writeBuffer = void 0;
    }
  }
  close() {
    this._onDidCloseTerminal.fire();
  }
  async read(_maxBytesToRead) {
    if (this.isStdInClosed && this.lines.length === 0) {
      return new Uint8Array(0);
    }
    const value = await this.readline();
    return this.encoder.encode(value);
  }
  readline() {
    if (this.readlineCallback !== void 0) {
      throw new Error(`Already in readline mode`);
    }
    if (this.lines.length > 0) {
      const line = this.lines.shift();
      this.writeString(this.replaceNewlines(line));
      return Promise.resolve(line);
    }
    if (this.isStdInClosed) {
      return Promise.resolve("");
    } else {
      const pending = this.lineBuffer.getLine();
      if (pending.length > 0) {
        const cursor = this.lineBuffer.getCursor();
        this.lineBuffer.moveCursorEndOfLine();
        const back = this.lineBuffer.getCursor() - cursor;
        this.lineBuffer.moveCursorRelative(-back);
        this.writeString(pending + "\x1B[D".repeat(back));
      }
      return new Promise((resolve) => {
        this.readlineCallback = resolve;
      });
    }
  }
  write(content, encoding) {
    if (typeof content === "string") {
      this.writeString(this.replaceNewlines(content));
      return Promise.resolve();
    } else {
      this.writeString(this.getString(content, encoding));
      return Promise.resolve(content.byteLength);
    }
  }
  writeString(str) {
    if (this.isOpen) {
      this._onDidWrite.fire(str);
    } else {
      if (this.writeBuffer === void 0) {
        this.writeBuffer = [];
      }
      this.writeBuffer.push(str);
    }
  }
  async prompt(prompt) {
    await this.write(prompt);
    this.lineBuffer.setOffset(prompt.length);
  }
  handleInput(data) {
    if (this.state === 1 /* free */) {
      this._onAnyKey.fire();
      return;
    }
    const previousCursor = this.lineBuffer.getCursor();
    switch (data) {
      case "":
        this.handleInterrupt();
        break;
      case "":
        this.handleEOT(data);
        break;
      case "":
      // ctrl+f
      case "\x1B[C":
        this.adjustCursor(this.lineBuffer.moveCursorRelative(1), previousCursor, this.lineBuffer.getCursor());
        break;
      case "\x1Bf":
      // alt+f
      case "\x1B[1;5C":
        this.adjustCursor(this.lineBuffer.moveCursorWordRight(), previousCursor, this.lineBuffer.getCursor());
        break;
      case "":
      // ctrl+b
      case "\x1B[D":
        this.adjustCursor(this.lineBuffer.moveCursorRelative(-1), previousCursor, this.lineBuffer.getCursor());
        break;
      case "\x1Bb":
      // alt+b
      case "\x1B[1;5D":
        this.adjustCursor(this.lineBuffer.moveCursorWordLeft(), previousCursor, this.lineBuffer.getCursor());
        break;
      case "":
      // ctrl+a
      case "\x1B[H":
        this.adjustCursor(this.lineBuffer.moveCursorStartOfLine(), previousCursor, this.lineBuffer.getCursor());
        break;
      case "":
      // ctrl+e
      case "\x1B[F":
        this.adjustCursor(this.lineBuffer.moveCursorEndOfLine(), previousCursor, this.lineBuffer.getCursor());
        break;
      case "\x1B[A":
        if (this.commandHistory === void 0) {
          this.bell();
        } else {
          const content = this.commandHistory.previous();
          if (content !== void 0) {
            this.eraseLine();
            this.lineBuffer.setContent(content);
            this.echo(content);
          } else {
            this.bell();
          }
        }
        break;
      case "\x1B[B":
        if (this.commandHistory === void 0) {
          this.bell();
        } else {
          const content = this.commandHistory.next();
          if (content !== void 0) {
            this.eraseLine();
            this.lineBuffer.setContent(content);
            this.echo(content);
          } else {
            this.bell();
          }
        }
        break;
      case "\b":
      // shift+backspace
      case "\x7F":
        this.lineBuffer.backspace() ? this.echo("\x1B[D\x1B[P") : this.bell();
        break;
      case "\x1B[3~":
        this.lineBuffer.del() ? this.echo("\x1B[P") : this.bell();
        break;
      case "\r":
        this.handleEnter();
        break;
      default:
        this.lineBuffer.insert(data);
        if (!this.lineBuffer.isCursorAtEnd()) {
          this.echo("\x1B[@");
        }
        this.echo(data);
        if (this.commandHistory !== void 0) {
          this.commandHistory.update(this.lineBuffer.getLine());
        }
    }
  }
  handleInterrupt() {
    this._onDidCtrlC.fire();
    this._onDidWrite.fire("\x1B[31m^C\x1B[0m\r\n");
    this.lineBuffer.clear();
    this.lines.length = 0;
    this.readlineCallback?.("\n");
    this.readlineCallback = void 0;
  }
  handleEnter() {
    this.echo("\r\n");
    const line = this.lineBuffer.getLine();
    this.lineBuffer.clear();
    this.lines.push(`${line}
`);
    if (this.commandHistory !== void 0) {
      this.commandHistory.markExecuted();
    }
    if (this.readlineCallback !== void 0) {
      const result = this.lines.shift();
      this.readlineCallback(result);
      this.readlineCallback = void 0;
    }
  }
  handleEOT(_data) {
    this.isStdInClosed = true;
    const line = this.lineBuffer.getLine();
    this.lineBuffer.clear();
    if (line.length > 0) {
      this.lines.push(line);
    }
    if (this.readlineCallback !== void 0) {
      const result = this.lines.length > 0 ? this.lines.shift() : "";
      this.readlineCallback(result);
      this.readlineCallback = void 0;
    }
  }
  /**
   * Echoes input only while a reader waits for it.
   *
   * Type-ahead stays hidden, so it does not mix with the output of a running command.
   */
  echo(str) {
    if (this.readlineCallback !== void 0) {
      this._onDidWrite.fire(str);
    }
  }
  adjustCursor(success, oldCursor, newCursor) {
    if (!success) {
      this.bell();
      return;
    }
    const change = oldCursor - newCursor;
    const code2 = change > 0 ? "D" : "C";
    const sequence = `\x1B[${code2}`.repeat(Math.abs(change));
    this.echo(sequence);
  }
  eraseLine() {
    const cursor = this.lineBuffer.getCursor();
    this.adjustCursor(true, cursor, 0);
    this.echo(`\x1B[0J`);
  }
  bell() {
    this.echo("\x07");
  }
  replaceNewlines(str) {
    return str.replace(_WasmPseudoterminalImpl.terminalRegExp, (match, m1, m2) => {
      if (m1) {
        return m1;
      } else if (m2) {
        return "\r\n";
      } else {
        return match;
      }
    });
  }
  getString(bytes, _encoding) {
    return this.replaceNewlines(this.decoder.decode(bytes.slice()));
  }
};
__publicField(_WasmPseudoterminalImpl, "terminalRegExp", /(\r\n)|(\n)/gm);
var WasmPseudoterminalImpl = _WasmPseudoterminalImpl;

// src/common/vscodeDirectoryHandle.ts
var import_vscode9 = require("vscode");
function child(parent, name) {
  if (name === "" || name === "." || name === ".." || name.includes("/") || name.includes("\\")) {
    throw new Error(`Invalid entry name: ${name}`);
  }
  return import_vscode9.Uri.joinPath(parent, name);
}
var VscodeDirectoryHandle = class _VscodeDirectoryHandle {
  constructor(uri2) {
    __publicField(this, "uri");
    this.uri = uri2;
  }
  async list() {
    const entries = await import_vscode9.workspace.fs.readDirectory(this.uri);
    return entries.filter(([, type]) => (type & import_vscode9.FileType.SymbolicLink) === 0 && (type & (import_vscode9.FileType.File | import_vscode9.FileType.Directory)) !== 0).map(([name, type]) => ({ name, isDirectory: (type & import_vscode9.FileType.Directory) !== 0 }));
  }
  getDirectory(name) {
    return new _VscodeDirectoryHandle(child(this.uri, name));
  }
  async readFile(name) {
    return import_vscode9.workspace.fs.readFile(child(this.uri, name));
  }
  async writeFile(name, content) {
    await import_vscode9.workspace.fs.writeFile(child(this.uri, name), content);
  }
  async getOrCreateDirectory(name) {
    const uri2 = child(this.uri, name);
    await import_vscode9.workspace.fs.createDirectory(uri2);
    return new _VscodeDirectoryHandle(uri2);
  }
  async remove(name, options) {
    await import_vscode9.workspace.fs.delete(child(this.uri, name), { recursive: options.recursive, useTrash: false });
  }
};
function createVSCodeDirectoryHandle(uri2) {
  return new VscodeDirectoryHandle(uri2);
}

// src/common/api.ts
var OpenFlags;
((OpenFlags2) => {
  OpenFlags2.none = 0;
  OpenFlags2.create = 1 << 0;
  OpenFlags2.directory = 1 << 1;
  OpenFlags2.exclusive = 1 << 2;
  OpenFlags2.truncate = 1 << 3;
})(OpenFlags || (OpenFlags = {}));
function loadPreview3Module() {
  return Promise.resolve().then(() => (init_preview3(), preview3_exports));
}
function loadPreview2Module() {
  return Promise.resolve().then(() => (init_preview2(), preview2_exports));
}
var preview3Namespace = {
  async createImportScope(options) {
    const mod = await loadPreview3Module();
    return mod.createWasiPreview3ImportScope(options);
  },
  async runCommand(factory, getCoreModule, createImports, options) {
    const mod = await loadPreview3Module();
    return mod.runPreview3Command(factory, getCoreModule, createImports, options);
  },
  async createPreview2ImportScope(options) {
    const mod = await loadPreview2Module();
    return mod.createWasiPreview2ImportScope(options);
  },
  async runPreview2Component(factory, getCoreModule, createImports, use) {
    const mod = await loadPreview2Module();
    return mod.runPreview2Component(factory, getCoreModule, createImports, use);
  },
  async createFilesystemAdapter() {
    const mod = await loadPreview3Module();
    return new mod.AsyncDirectoryFilesystemAdapter();
  },
  async loadDirectoryCapability(handle2) {
    const mod = await loadPreview3Module();
    return mod.loadAsyncDirectoryCapability(handle2);
  },
  async createInMemoryDirectoryHandle() {
    const mod = await loadPreview3Module();
    return new mod.InMemoryDirectoryHandle();
  },
  async createDeviceDriverFilesystemAdapter(uri2) {
    const driver = await kernel_default.getOrCreateFileSystemByDescriptor(kernel_default.deviceDrivers, { kind: "vscodeFileSystem", uri: uri2, mountPoint: "/" });
    const mod = await loadPreview3Module();
    const capability = await mod.loadDeviceDriverCapability(driver);
    return { adapter: new mod.DeviceDriverFilesystemAdapter(), capability };
  },
  async createDeviceDriverFilesystemAdapterForRootFileSystem(rootFileSystem) {
    const driver = rootFileSystem.getDeviceDriverFacade();
    const mod = await loadPreview3Module();
    const capability = await mod.loadDeviceDriverCapability(driver);
    return { adapter: new mod.DeviceDriverFilesystemAdapter(), capability };
  }
};
var MemoryDescriptor;
((MemoryDescriptor2) => {
  function is(value) {
    const candidate = value;
    return candidate && typeof candidate === "object" && typeof candidate.initial === "number" && (typeof candidate.maximum === "number" || candidate.maximum === void 0) && (typeof candidate.shared === "boolean" || candidate.shared === void 0);
  }
  MemoryDescriptor2.is = is;
})(MemoryDescriptor || (MemoryDescriptor = {}));
var WasiCoreImpl;
((WasiCoreImpl2) => {
  function create8(context, processConstructor, compile) {
    const version = context.extension.packageJSON?.version;
    if (typeof version !== "string") {
      throw new Error(`Failed to determine extension version. Found ${version}`);
    }
    return {
      version,
      versions: { api: 1, extension: version },
      createPseudoterminal(options) {
        return new WasmPseudoterminalImpl(options);
      },
      createMemoryFileSystem() {
        return Promise.resolve(new MemoryFileSystem());
      },
      async createRootFileSystem(mountDescriptors) {
        const fileDescriptors = new FileDescriptors();
        const info = await kernel_default.createRootFileSystem(fileDescriptors, mountDescriptors);
        const result = new WasmRootFileSystemImpl(info, fileDescriptors);
        await result.initialize();
        return result;
      },
      createReadable() {
        return new ReadableStream2();
      },
      createWritable(optionsOrEncoding) {
        if (optionsOrEncoding === void 0) {
          return new WritableStream();
        }
        let ctor = WritableStream;
        let encoding = void 0;
        if (typeof optionsOrEncoding === "string") {
          if (optionsOrEncoding !== "utf-8") {
            throw new Error(`Unsupported encoding: ${optionsOrEncoding}`);
          }
          encoding = optionsOrEncoding;
        } else {
          if (optionsOrEncoding.encoding !== void 0 && optionsOrEncoding.encoding !== "utf-8") {
            throw new Error(`Unsupported encoding: ${optionsOrEncoding.encoding}`);
          }
          encoding = optionsOrEncoding.encoding;
          if (optionsOrEncoding.eot) {
            ctor = WritableStreamEOT;
          }
        }
        return new ctor(encoding);
      },
      async createProcess(name, module2, memoryOrOptions, optionsOrMapWorkspaceFolders) {
        let memory;
        let options;
        if (memoryOrOptions instanceof WebAssembly.Memory || MemoryDescriptor.is(memoryOrOptions)) {
          memory = memoryOrOptions;
          options = optionsOrMapWorkspaceFolders;
        } else {
          options = memoryOrOptions;
        }
        const result = new processConstructor(context.extensionUri, name, module2, memory, options);
        await result.initialize();
        return result;
      },
      compile
    };
  }
  WasiCoreImpl2.create = create8;
})(WasiCoreImpl || (WasiCoreImpl = {}));
var APILoader = class {
  constructor(context, processConstructor, compile) {
    __publicField(this, "context");
    __publicField(this, "processConstructor");
    __publicField(this, "compile");
    this.context = context;
    this.processConstructor = processConstructor;
    this.compile = compile;
  }
  load(apiVersion) {
    const wasm = WasiCoreImpl.create(this.context, this.processConstructor, this.compile);
    if (apiVersion === 2) {
      const wasm2 = {
        ...wasm,
        versions: { api: 2, extension: wasm.versions.extension },
        preview3: preview3Namespace,
        createVSCodeDirectoryHandle(uri2) {
          return createVSCodeDirectoryHandle(uri2);
        }
      };
      return wasm2;
    }
    return wasm;
  }
};

// src/web/process.ts
var import_vscode13 = require("vscode");

// src/common/preview1/process.ts
var import_vscode12 = require("vscode");

// src/common/preview1/terminalDriver.ts
var import_vscode10 = require("vscode");
var TerminalBaseRights = Rights.fd_read | Rights.fd_fdstat_set_flags | Rights.fd_write | Rights.fd_filestat_get | Rights.poll_fd_readwrite;
var TerminalInheritingRights = 0n;
var TerminalFileDescriptor = class _TerminalFileDescriptor extends BaseFileDescriptor {
  constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6) {
    super(deviceId, fd11, Filetype.character_device, rights_base, rights_inheriting, fdflags11, inode6);
  }
  with(change) {
    return new _TerminalFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
  }
};
function create6(deviceId, terminal) {
  let inodeCounter = 0n;
  function createTerminalFileDescriptor(fd11) {
    return new TerminalFileDescriptor(deviceId, fd11, TerminalBaseRights, TerminalInheritingRights, 0, inodeCounter++);
  }
  const deviceDriver = {
    kind: "character" /* character */,
    id: deviceId,
    uri: import_vscode10.Uri.from({ scheme: "wasi-terminal", authority: deviceId.toString() }),
    createStdioFileDescriptor(fd11) {
      return createTerminalFileDescriptor(fd11);
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_filestat_get(fileDescriptor, result) {
      result.dev = fileDescriptor.deviceId;
      result.ino = fileDescriptor.inode;
      result.filetype = Filetype.character_device;
      result.nlink = 0n;
      result.size = 101n;
      const now3 = BigInt(Date.now());
      result.atim = now3;
      result.ctim = now3;
      result.mtim = now3;
      return Promise.resolve();
    },
    async fd_read(_fileDescriptor, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      const maxBytesToRead = buffers.reduce((prev, current) => prev + current.length, 0);
      const result = await terminal.read(maxBytesToRead);
      let offset = 0;
      let totalBytesRead = 0;
      for (const buffer of buffers) {
        const toCopy = Math.min(buffer.length, result.length - offset);
        buffer.set(result.subarray(offset, offset + toCopy));
        offset += toCopy;
        totalBytesRead += toCopy;
        if (toCopy < buffer.length) {
          break;
        }
      }
      return totalBytesRead;
    },
    fd_write(_fileDescriptor, buffers) {
      let buffer;
      if (buffers.length === 1) {
        buffer = buffers[0];
      } else {
        const byteLength = buffers.reduce((prev, current) => prev + current.length, 0);
        buffer = new Uint8Array(byteLength);
        let offset = 0;
        for (const item of buffers) {
          buffer.set(item, offset);
          offset = item.byteLength;
        }
      }
      return terminal.write(buffer);
    }
  };
  return Object.assign({}, NoSysDeviceDriver, deviceDriver);
}

// src/common/preview1/pipeDriver.ts
var import_vscode11 = require("vscode");
var PipeBaseRights = Rights.fd_read | Rights.fd_fdstat_set_flags | Rights.fd_write | Rights.fd_filestat_get | Rights.poll_fd_readwrite;
var PipeInheritingRights = 0n;
var PipeFileDescriptor = class _PipeFileDescriptor extends BaseFileDescriptor {
  constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6) {
    super(deviceId, fd11, Filetype.character_device, rights_base, rights_inheriting, fdflags11, inode6);
  }
  with(change) {
    return new _PipeFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
  }
};
function create7(deviceId, stdin3, stdout3, stderr3, stdinFdflags = Fdflags.none) {
  let inodeCounter = 0n;
  function createPipeFileDescriptor(fd11) {
    const fdflags11 = fd11 === 0 ? stdinFdflags : Fdflags.none;
    return new PipeFileDescriptor(deviceId, fd11, PipeBaseRights, PipeInheritingRights, fdflags11, inodeCounter++);
  }
  const deviceDriver = {
    kind: "character" /* character */,
    id: deviceId,
    uri: import_vscode11.Uri.from({ scheme: "wasi-pipe", authority: deviceId.toString() }),
    createStdioFileDescriptor(fd11) {
      if (fd11 === 0 && stdin3 !== void 0) {
        return createPipeFileDescriptor(fd11);
      } else if (fd11 === 1 && stdout3 !== void 0) {
        return createPipeFileDescriptor(fd11);
      } else if (fd11 === 2 && stderr3 !== void 0) {
        return createPipeFileDescriptor(fd11);
      }
      throw new WasiError(Errno.badf);
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_fdstat_set_flags(fileDescriptor, fdflags11) {
      fileDescriptor.assertFdflags(fdflags11);
      fileDescriptor.fdflags = fdflags11;
      return Promise.resolve();
    },
    fd_filestat_get(fileDescriptor, result) {
      result.dev = fileDescriptor.deviceId;
      result.ino = fileDescriptor.inode;
      result.filetype = Filetype.character_device;
      result.nlink = 0n;
      result.size = 101n;
      const now3 = BigInt(Date.now());
      result.atim = now3;
      result.ctim = now3;
      result.mtim = now3;
      return Promise.resolve();
    },
    async fd_read(fileDescriptor, buffers) {
      const maxBytesToRead = buffers.reduce((prev, current) => prev + current.length, 0);
      if (maxBytesToRead === 0) {
        return 0;
      }
      if (stdin3 === void 0) {
        throw new WasiError(Errno.badf);
      }
      if (Fdflags.nonblockOn(fileDescriptor.fdflags) && stdin3.size === 0 && !stdin3.ended) {
        throw new WasiError(Errno.again);
      }
      const result = await stdin3.read("max", maxBytesToRead);
      let offset = 0;
      let totalBytesRead = 0;
      for (const buffer of buffers) {
        const toCopy = Math.min(buffer.length, result.length - offset);
        buffer.set(result.subarray(offset, offset + toCopy));
        offset += toCopy;
        totalBytesRead += toCopy;
        if (toCopy < buffer.length) {
          break;
        }
      }
      return totalBytesRead;
    },
    async fd_write(fileDescriptor, buffers) {
      let buffer;
      if (buffers.length === 1) {
        buffer = buffers[0];
      } else {
        const byteLength = buffers.reduce((prev, current) => prev + current.length, 0);
        buffer = new Uint8Array(byteLength);
        let offset = 0;
        for (const item of buffers) {
          buffer.set(item, offset);
          offset = item.byteLength;
        }
      }
      if (fileDescriptor.fd === 1 && stdout3 !== void 0) {
        await stdout3.write(buffer);
        return Promise.resolve(buffer.byteLength);
      } else if (fileDescriptor.fd === 2 && stderr3 !== void 0) {
        await stderr3.write(buffer);
        return Promise.resolve(buffer.byteLength);
      }
      throw new WasiError(Errno.badf);
    }
  };
  return Object.assign({}, NoSysDeviceDriver, deviceDriver);
}

// src/common/preview1/process.ts
var MapDirDescriptor;
((MapDirDescriptor2) => {
  function getDescriptors(descriptors) {
    let workspaceFolders;
    const extensions2 = [];
    const vscodeFileSystems = [];
    const memoryFileSystems = [];
    if (descriptors === void 0) {
      return { workspaceFolders, extensions: extensions2, vscodeFileSystems, memoryFileSystems };
    }
    for (const descriptor of descriptors) {
      if (descriptor.kind === "workspaceFolder") {
        workspaceFolders = descriptor;
      } else if (descriptor.kind === "extensionLocation") {
        extensions2.push(descriptor);
      } else if (descriptor.kind === "vscodeFileSystem") {
        vscodeFileSystems.push(descriptor);
      } else if (descriptor.kind === "memoryFileSystem") {
        memoryFileSystems.push(descriptor);
      }
    }
    return { workspaceFolders, extensions: extensions2, vscodeFileSystems, memoryFileSystems };
  }
  MapDirDescriptor2.getDescriptors = getDescriptors;
})(MapDirDescriptor || (MapDirDescriptor = {}));
var MountPointOptions;
((MountPointOptions2) => {
  function is(value) {
    const candidate = value;
    return candidate && Array.isArray(candidate.mountPoints);
  }
  MountPointOptions2.is = is;
})(MountPointOptions || (MountPointOptions = {}));
var RootFileSystemOptions;
((RootFileSystemOptions2) => {
  function is(value) {
    const candidate = value;
    return candidate && candidate.rootFileSystem instanceof WasmRootFileSystemImpl;
  }
  RootFileSystemOptions2.is = is;
})(RootFileSystemOptions || (RootFileSystemOptions = {}));
var $channel;
function channel() {
  if ($channel === void 0) {
    $channel = import_vscode12.window.createOutputChannel("Wasm Core", { log: true });
  }
  return $channel;
}
var WasiProcess = class {
  constructor(programName, options = {}) {
    __publicField(this, "_state");
    __publicField(this, "programName");
    __publicField(this, "options");
    __publicField(this, "localDeviceDrivers");
    __publicField(this, "resolveCallback");
    __publicField(this, "threadIdCounter");
    __publicField(this, "fileDescriptors");
    __publicField(this, "environmentService");
    __publicField(this, "processService");
    __publicField(this, "preOpenDirectories");
    __publicField(this, "virtualRootFileSystem");
    __publicField(this, "_stdin");
    __publicField(this, "_stdout");
    __publicField(this, "_stderr");
    this.programName = programName;
    let opt = Object.assign({}, options);
    delete opt.trace;
    if (options.trace === true) {
      this.options = Object.assign({}, opt, { trace: channel() });
    } else {
      this.options = Object.assign({}, opt, { trace: void 0 });
    }
    this.threadIdCounter = 2;
    this.localDeviceDrivers = kernel_default.createLocalDeviceDrivers();
    this.fileDescriptors = new FileDescriptors();
    this.preOpenDirectories = /* @__PURE__ */ new Map();
    this._state = "created";
    this._stdin = void 0;
    this._stdout = void 0;
    this._stderr = void 0;
  }
  get stdin() {
    return this._stdin;
  }
  get stdout() {
    return this._stdout;
  }
  get stderr() {
    return this._stderr;
  }
  get state() {
    return this._state;
  }
  async initialize() {
    if (this._state !== "created") {
      throw new Error("WasiProcess already initialized or running");
    }
    if (MountPointOptions.is(this.options)) {
      const { workspaceFolders, extensions: extensions2, vscodeFileSystems, memoryFileSystems } = MapDirDescriptor.getDescriptors(this.options.mountPoints);
      if (workspaceFolders !== void 0) {
        const folders = import_vscode12.workspace.workspaceFolders;
        if (folders !== void 0) {
          if (folders.length === 1) {
            await this.mapWorkspaceFolder(folders[0], true);
          } else {
            for (const folder of folders) {
              await this.mapWorkspaceFolder(folder, false);
            }
          }
        }
      }
      if (extensions2.length > 0) {
        for (const descriptor of extensions2) {
          const extensionFS = await kernel_default.getOrCreateFileSystemByDescriptor(this.localDeviceDrivers, descriptor);
          this.preOpenDirectories.set(descriptor.mountPoint, extensionFS);
        }
      }
      if (vscodeFileSystems.length > 0) {
        for (const descriptor of vscodeFileSystems) {
          const fs = await kernel_default.getOrCreateFileSystemByDescriptor(this.localDeviceDrivers, descriptor);
          this.preOpenDirectories.set(descriptor.mountPoint, fs);
        }
      }
      if (memoryFileSystems.length > 0) {
        for (const descriptor of memoryFileSystems) {
          const dd = await kernel_default.getOrCreateFileSystemByDescriptor(this.localDeviceDrivers, descriptor);
          this.preOpenDirectories.set(descriptor.mountPoint, dd);
        }
      }
      let needsRootFs = false;
      for (const mountPoint of this.preOpenDirectories.keys()) {
        if (mountPoint === "/") {
          if (this.preOpenDirectories.size > 1) {
            throw new Error(`Cannot mount root directory when other directories are mounted as well.`);
          }
        } else {
          needsRootFs = true;
        }
      }
      if (needsRootFs) {
        const mountPoints = new Map(Array.from(this.preOpenDirectories.entries()));
        this.virtualRootFileSystem = create5(kernel_default.nextDeviceId(), this.fileDescriptors, mountPoints);
        this.preOpenDirectories.set("/", this.virtualRootFileSystem);
        this.localDeviceDrivers.add(this.virtualRootFileSystem);
      }
    } else if (RootFileSystemOptions.is(this.options)) {
      const devices = this.options.rootFileSystem.getDeviceDrivers();
      const preOpens = this.options.rootFileSystem.getPreOpenDirectories();
      this.virtualRootFileSystem = this.options.rootFileSystem.getVirtualRootFileSystem();
      for (const entry of preOpens) {
        this.preOpenDirectories.set(entry[0], entry[1]);
      }
      for (const device of devices) {
        this.localDeviceDrivers.add(device);
      }
    }
    const args = this.options.args !== void 0 ? [] : void 0;
    if (this.options.args !== void 0 && args !== void 0) {
      const path = ral_default().path;
      const uriToMountPoint = [];
      for (const [mountPoint, driver] of this.preOpenDirectories) {
        let vsc_uri = driver.uri.toString(true);
        if (!vsc_uri.endsWith(path.sep)) {
          vsc_uri += path.sep;
        }
        uriToMountPoint.push([vsc_uri, mountPoint]);
      }
      for (const arg of this.options.args) {
        if (typeof arg === "string") {
          args.push(arg);
        } else if (arg instanceof import_vscode12.Uri) {
          const arg_str = arg.toString(true);
          let mapped = false;
          for (const [uri2, mountPoint] of uriToMountPoint) {
            if (arg_str.startsWith(uri2)) {
              args.push(path.join(mountPoint, arg_str.substring(uri2.length)));
              mapped = true;
              break;
            }
          }
          if (!mapped) {
            throw new Error(`Could not map argument ${arg_str} to a mount point.`);
          }
        } else {
          throw new Error("Invalid argument type");
        }
      }
    }
    const con = { kind: "console" };
    const stdio = Object.assign({ in: con, out: con, err: con }, this.options.stdio);
    await this.handleConsole(stdio);
    await this.handleTerminal(stdio);
    await this.handleFiles(stdio);
    await this.handlePipes(stdio);
    const noArgsOptions = Object.assign({}, this.options);
    delete noArgsOptions.args;
    const options = Object.assign({}, noArgsOptions, { args });
    this.environmentService = EnvironmentWasiService.create(
      this.fileDescriptors,
      this.programName,
      this.preOpenDirectories.entries(),
      options
    );
    this.processService = {
      proc_exit: async (_memory, exitCode) => {
        this._state = "exiting";
        await this.procExit();
        this.resolveRunPromise(exitCode);
        return Promise.resolve(Errno.success);
      },
      thread_exit: async (_memory, tid2) => {
        await this.threadEnded(tid2);
        return Promise.resolve(Errno.success);
      },
      "thread-spawn": async (_memory, start_args) => {
        try {
          const tid2 = this.threadIdCounter++;
          const clock = Clock.create();
          const wasiService = Object.assign(
            {},
            this.environmentService,
            ClockWasiService.create(clock),
            DeviceWasiService.create(this.localDeviceDrivers, this.fileDescriptors, clock, this.virtualRootFileSystem, options),
            this.processService
          );
          await this.startThread(wasiService, tid2, start_args);
          return Promise.resolve(tid2);
        } catch (error2) {
          return Promise.resolve(-1);
        }
      }
    };
    this._state = "initialized";
  }
  async run() {
    if (this._state !== "initialized") {
      throw new Error("WasiProcess is not initialized");
    }
    return new Promise(async (resolve, reject) => {
      this.resolveCallback = resolve;
      const clock = Clock.create();
      const wasiService = Object.assign(
        {},
        this.environmentService,
        ClockWasiService.create(clock),
        DeviceWasiService.create(this.localDeviceDrivers, this.fileDescriptors, clock, this.virtualRootFileSystem, this.options),
        this.processService
      );
      this.startMain(wasiService).catch(reject);
      this._state = "running";
    }).then((exitCode) => {
      this._state = "exited";
      return exitCode;
    });
  }
  async destroyStreams() {
    if (this._stdin !== void 0) {
      await this._stdin.destroy();
      this._stdin = void 0;
    }
    if (this._stdout !== void 0) {
      await this._stdout.destroy();
      this._stdout = void 0;
    }
    if (this._stderr !== void 0) {
      await this._stderr.destroy();
      this._stderr = void 0;
    }
  }
  async cleanupFileDescriptors() {
    for (const fd11 of this.fileDescriptors.values()) {
      if (fd11.dispose !== void 0) {
        await fd11.dispose();
      }
    }
  }
  resolveRunPromise(exitCode) {
    if (this.resolveCallback !== void 0) {
      this.resolveCallback(exitCode);
    }
  }
  mapWorkspaceFolder(folder, single) {
    const path = ral_default().path;
    const mountPoint = single ? path.join(path.sep, "workspace") : path.join(path.sep, "workspaces", folder.name);
    return this.mapDirEntry(folder.uri, mountPoint);
  }
  async mapDirEntry(vscode_fs, mountPoint) {
    const fs = await kernel_default.getOrCreateFileSystemByDescriptor(this.localDeviceDrivers, { kind: "vscodeFileSystem", uri: vscode_fs, mountPoint });
    this.preOpenDirectories.set(mountPoint, fs);
  }
  async handleConsole(stdio) {
    if (stdio.in.kind === "console") {
      this.fileDescriptors.add(kernel_default.console.createStdioFileDescriptor(0));
    }
    if (stdio.out.kind === "console") {
      this.fileDescriptors.add(kernel_default.console.createStdioFileDescriptor(1));
    }
    if (stdio.out.kind === "console") {
      this.fileDescriptors.add(kernel_default.console.createStdioFileDescriptor(2));
    }
  }
  async handleTerminal(stdio) {
    const terminalDevices = /* @__PURE__ */ new Map();
    if (stdio.in.kind === "terminal") {
      this.fileDescriptors.add(this.getTerminalDevice(terminalDevices, stdio.in.terminal).createStdioFileDescriptor(0));
    }
    if (stdio.out.kind === "terminal") {
      this.fileDescriptors.add(this.getTerminalDevice(terminalDevices, stdio.out.terminal).createStdioFileDescriptor(1));
    }
    if (stdio.err.kind === "terminal") {
      this.fileDescriptors.add(this.getTerminalDevice(terminalDevices, stdio.err.terminal).createStdioFileDescriptor(2));
    }
  }
  getTerminalDevice(devices, terminal) {
    let result = devices.get(terminal);
    if (result === void 0) {
      result = create6(kernel_default.nextDeviceId(), terminal);
      devices.set(terminal, result);
      this.localDeviceDrivers.add(result);
    }
    return result;
  }
  async handleFiles(stdio) {
    if (stdio.in.kind === "file") {
      await this.handleFileDescriptor(stdio.in, 0);
    }
    if (stdio.out.kind === "file") {
      await this.handleFileDescriptor(stdio.out, 1);
    }
    if (stdio.err.kind === "file") {
      await this.handleFileDescriptor(stdio.err, 2);
    }
  }
  async handleFileDescriptor(descriptor, fd11) {
    const preOpened = Array.from(this.preOpenDirectories.entries());
    for (const entry of preOpened) {
      const mountPoint = entry[0];
      if (mountPoint[mountPoint.length - 1] !== "/") {
        entry[0] = mountPoint + "/";
      }
    }
    preOpened.sort((a, b) => b[0].length - a[0].length);
    for (const preOpenEntry of preOpened) {
      const mountPoint = preOpenEntry[0];
      if (descriptor.path.startsWith(mountPoint)) {
        const driver = preOpenEntry[1];
        const fileDescriptor = await driver.createStdioFileDescriptor(
          Lookupflags.none,
          descriptor.path.substring(mountPoint.length),
          descriptor.openFlags,
          void 0,
          descriptor.openFlags,
          fd11
        );
        this.fileDescriptors.add(fileDescriptor);
        break;
      }
    }
  }
  async handlePipes(stdio) {
    if (stdio.in.kind === "pipeIn") {
      this._stdin = stdio.in.pipe ?? new WritableStream(this.options.encoding);
    }
    if (stdio.out.kind === "pipeOut") {
      this._stdout = stdio.out.pipe ?? new ReadableStream2();
    }
    if (stdio.err.kind === "pipeOut") {
      this._stderr = stdio.err.pipe ?? new ReadableStream2();
    }
    if (this._stdin === void 0 && this._stdout === void 0 && this._stderr === void 0) {
      return;
    }
    const stdinFdflags = stdio.in.kind === "pipeIn" && stdio.in.nonBlocking === true ? Fdflags.nonblock : Fdflags.none;
    const pipeDevice = create7(kernel_default.nextDeviceId(), this._stdin, this._stdout, this._stderr, stdinFdflags);
    if (this._stdin !== void 0) {
      this.fileDescriptors.add(pipeDevice.createStdioFileDescriptor(0));
    }
    if (this._stdout !== void 0) {
      this.fileDescriptors.add(pipeDevice.createStdioFileDescriptor(1));
    }
    if (this._stderr !== void 0) {
      this.fileDescriptors.add(pipeDevice.createStdioFileDescriptor(2));
    }
    this.localDeviceDrivers.add(pipeDevice);
  }
};

// src/web/process.ts
var BrowserServiceConnection = class extends ServiceConnection {
  constructor(wasiService, port, logChannel) {
    super(wasiService, logChannel);
    __publicField(this, "port");
    this.port = port;
    this.port.onmessage = ((event2) => {
      this.handleMessage(event2.data).catch((error2) => ral_default().console.error(error2));
    });
  }
  postMessage(message) {
    try {
      this.port.postMessage(message);
    } catch (error2) {
      ral_default().console.error(error2);
    }
  }
};
var BrowserWasiProcess = class extends WasiProcess {
  constructor(baseUri, programName, module2, memory, options = {}) {
    super(programName, options);
    __publicField(this, "baseUri");
    __publicField(this, "module");
    __publicField(this, "importsMemory");
    __publicField(this, "memoryDescriptor");
    __publicField(this, "memory");
    __publicField(this, "mainWorker");
    __publicField(this, "threadWorkers");
    this.baseUri = baseUri;
    this.threadWorkers = /* @__PURE__ */ new Map();
    this.module = module2 instanceof WebAssembly.Module ? Promise.resolve(module2) : module2;
    if (memory instanceof WebAssembly.Memory) {
      this.memory = memory;
    } else {
      this.memoryDescriptor = memory;
    }
  }
  async procExit() {
    if (this.mainWorker !== void 0) {
      this.mainWorker.terminate();
    }
    await this.cleanUpWorkers();
    await this.destroyStreams();
    await this.cleanupFileDescriptors();
  }
  async terminate() {
    const result = 0;
    await this.procExit();
    this.resolveRunPromise(result);
    return result;
  }
  async startMain(wasiService) {
    const filename = import_vscode13.Uri.joinPath(this.baseUri, "./dist/web/mainWorker.js").toString();
    this.mainWorker = new Worker(filename);
    const connection = new BrowserServiceConnection(wasiService, this.mainWorker, this.options.trace);
    await connection.workerReady();
    const module2 = await this.module;
    this.importsMemory = this.doesImportMemory(module2);
    if (this.importsMemory && this.memory === void 0) {
      if (this.memoryDescriptor === void 0) {
        throw new Error("Web assembly imports memory but no memory descriptor was provided.");
      }
      this.memory = new WebAssembly.Memory(this.memoryDescriptor);
    }
    const message = { method: "startMain", module: await this.module, memory: this.memory, trace: this.options.trace !== void 0 };
    connection.postMessage(message);
    connection.workerDone().then(async () => {
      await this.cleanUpWorkers();
      await this.cleanupFileDescriptors();
      this.resolveRunPromise(0);
    }).catch((error2) => {
      ral_default().console.error(error2);
    });
    return Promise.resolve();
  }
  async startThread(wasiService, tid2, start_arg) {
    if (this.mainWorker === void 0) {
      throw new Error("Main worker not started");
    }
    if (!this.importsMemory || this.memory === void 0) {
      throw new Error("Multi threaded applications need to import shared memory.");
    }
    const filename = import_vscode13.Uri.joinPath(this.baseUri, "./dist/web/threadWorker.js").toString();
    const worker = new Worker(filename);
    const connection = new BrowserServiceConnection(wasiService, worker, this.options.trace);
    await connection.workerReady();
    const message = { method: "startThread", module: await this.module, memory: this.memory, tid: tid2, start_arg, trace: this.options.trace !== void 0 };
    connection.postMessage(message);
    this.threadWorkers.set(tid2, worker);
    return Promise.resolve();
  }
  async cleanUpWorkers() {
    for (const worker of this.threadWorkers.values()) {
      await worker.terminate();
    }
    this.threadWorkers.clear();
  }
  async threadEnded(tid2) {
    const worker = this.threadWorkers.get(tid2);
    if (worker !== void 0) {
      this.threadWorkers.delete(tid2);
      worker.terminate();
    }
  }
  doesImportMemory(module2) {
    const imports = WebAssembly.Module.imports(module2);
    for (const item of imports) {
      if (item.kind === "memory" && item.name === "memory") {
        return true;
      }
    }
    return false;
  }
};

// src/web/extension.ts
ril_default.install();
async function activate(context) {
  return new APILoader(context, BrowserWasiProcess, async (source) => {
    return WebAssembly.compileStreaming(fetch(source.toString()));
  });
}
function deactivate() {
}
//# sourceMappingURL=extension.js.map
