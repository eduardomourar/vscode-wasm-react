// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/common/resource.js
function ResourceBase() {
}
ResourceBase.prototype = null;
var WasiResource = Object.setPrototypeOf(ResourceBase, null);

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/common.js
var MAX_U64 = (1n << 64n) - 1n;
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

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/io.js
var id = 0;
var symbolDispose = Symbol.dispose || /* @__PURE__ */ Symbol.for("dispose");
var checkedLength = (len, name = "length") => checkedU64AsNumber(len, name);
function closed() {
  throw { tag: "closed" };
}
var InputStream = class _InputStream extends WasiResource {
  id;
  handler;
  #open = true;
  #children = /* @__PURE__ */ new Set();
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
    if (!this.#open) {
      closed();
    }
    if (this.handler.read) {
      return this.handler.read.call(this, len);
    }
    return this.handler.blockingRead.call(this, len);
  }
  blockingRead(len) {
    checkedLength(len);
    if (!this.#open) {
      closed();
    }
    return this.handler.blockingRead.call(this, len);
  }
  skip(len) {
    checkedLength(len);
    if (!this.#open) {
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
    if (!this.#open) {
      closed();
    }
    if (this.handler.blockingSkip) {
      return this.handler.blockingSkip.call(this, len);
    }
    const bytes = this.handler.blockingRead.call(this, len);
    return BigInt(bytes.byteLength);
  }
  subscribe() {
    if (!this.#open) {
      return pollableCreate();
    }
    const pollable = this.handler.subscribe ? this.handler.subscribe.call(this) : pollableCreate();
    if (pollable instanceof Pollable) {
      this.#children.add(pollable);
      pollable._onDispose(() => this.#children.delete(pollable));
    }
    return pollable;
  }
  [symbolDispose]() {
    if (!this.#open) {
      return;
    }
    this.#open = false;
    for (const child of this.#children) {
      child._invalidate();
    }
    this.#children.clear();
    if (this.handler.drop) {
      this.handler.drop.call(this);
    }
  }
};
var inputStreamCreate = InputStream._create;
delete InputStream._create;
var OutputStream = class _OutputStream extends WasiResource {
  id;
  open;
  handler;
  #permit = 0n;
  #children = /* @__PURE__ */ new Set();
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
      this.#permit = permit;
      return permit;
    }
    this.#permit = 1000000n;
    return this.#permit;
  }
  write(buf) {
    if (!this.open) {
      closed();
    }
    if (BigInt(buf.byteLength) > this.#permit) {
      throw new Error("write exceeds the permit returned by checkWrite");
    }
    this.#permit -= BigInt(buf.byteLength);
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
    this.#permit = 0n;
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
    if (len > this.#permit) {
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
      this.#children.add(pollable);
      pollable._onDispose(() => this.#children.delete(pollable));
    }
    return pollable;
  }
  [symbolDispose]() {
    if (!this.open) {
      return;
    }
    this.open = false;
    this.#permit = 0n;
    for (const child of this.#children) {
      child._invalidate();
    }
    this.#children.clear();
    this.handler.drop?.call(this);
  }
};
var outputStreamCreate = OutputStream._create;
delete OutputStream._create;
var Pollable = class _Pollable extends WasiResource {
  #source = { ready: () => true, wait: () => Promise.resolve() };
  #invalid = false;
  #disposed = false;
  #wait = null;
  #disposeCallbacks = [];
  #wakeUnusable;
  #unusable = new Promise((resolve) => this.#wakeUnusable = resolve);
  static _create(source) {
    const pollable = new _Pollable();
    if (source instanceof Promise) {
      let ready = false;
      const wait = source.then(() => {
        ready = true;
      }, () => {
        ready = true;
      });
      pollable.#source = { ready: () => ready, wait: () => wait };
    } else if (source) {
      pollable.#source = source;
    }
    return pollable;
  }
  ready() {
    this.#assertUsable();
    return this.#source.ready();
  }
  block() {
    this.#assertUsable();
    if (this.#source.ready()) {
      return Promise.resolve();
    }
    if (!this.#wait) {
      this.#wait = Promise.race([
        Promise.resolve(this.#source.wait()),
        this.#unusable.then(() => this.#assertUsable())
      ]).finally(() => {
        this.#wait = null;
      });
    }
    return this.#wait;
  }
  _onDispose(callback) {
    if (this.#disposed) {
      callback();
    } else {
      this.#disposeCallbacks.push(callback);
    }
  }
  _invalidate() {
    if (this.#invalid || this.#disposed) {
      return;
    }
    this.#invalid = true;
    this.#wakeUnusable();
  }
  #assertUsable() {
    if (this.#disposed) {
      throw new Error("pollable has been disposed");
    }
    if (this.#invalid) {
      throw new Error("pollable's parent resource has been disposed");
    }
  }
  [symbolDispose]() {
    if (this.#disposed) {
      return;
    }
    this.#disposed = true;
    this.#wakeUnusable();
    for (const callback of this.#disposeCallbacks.splice(0)) {
      callback();
    }
  }
};
var pollableCreate = Pollable._create;
delete Pollable._create;

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/config.js
var _cwd = "/";
function _setCwd(cwd) {
  _cwd = cwd;
}

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/environment.js
var _env = [];
var _args = [];
var _cwd2 = "/";
function _setEnv(envObj) {
  _env = Object.entries(envObj);
}
function _setArgs(args) {
  _args = args;
}
var environment = {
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

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/cli.js
var symbolDispose2 = Symbol.dispose ?? /* @__PURE__ */ Symbol.for("dispose");
var ComponentExit = class extends Error {
  exitError = true;
  code;
  constructor(code) {
    super(`Component exited ${code === 0 ? "successfully" : "with error"}`);
    this.code = code;
  }
};
function createExit(onExit) {
  return {
    exit(status) {
      const code = status.tag === "err" ? 1 : 0;
      onExit?.(code);
      throw new ComponentExit(code);
    },
    exitWithCode(code) {
      onExit?.(code);
      throw new ComponentExit(code);
    }
  };
}
var exit = createExit();
function _setStdin(handler2) {
  stdinStream.handler = handler2;
}
function _setStderr(handler2) {
  stderrStream.handler = handler2;
}
function _setStdout(handler2) {
  stdoutStream.handler = handler2;
}
var stdinStream = inputStreamCreate({
  blockingRead() {
    throw { tag: "closed" };
  },
  subscribe() {
    return pollableCreate();
  },
  [symbolDispose2]() {
  }
});
function consoleStream(writeLine) {
  const decoder = new TextDecoder();
  let pending = "";
  const emitCompleteLines = () => {
    const lines = pending.split("\n");
    pending = lines.pop();
    for (const line of lines) {
      writeLine(line.endsWith("\r") ? line.slice(0, -1) : line);
    }
  };
  const flush = () => {
    pending += decoder.decode();
    if (pending) {
      writeLine(pending);
    }
    pending = "";
  };
  return {
    write(contents) {
      pending += decoder.decode(contents, { stream: true });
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
var stdoutStream = outputStreamCreate(consoleStream((line) => console.log(line)));
var stderrStream = outputStreamCreate(consoleStream((line) => console.error(line)));
var stdin = {
  getStdin() {
    return stdinStream;
  }
};
var stdout = {
  getStdout() {
    return stdoutStream;
  }
};
var stderr = {
  getStderr() {
    return stderrStream;
  }
};
var terminalStderr = {
  getTerminalStderr() {
    return void 0;
  }
};
var terminalStdin = {
  getTerminalStdin() {
    return void 0;
  }
};
var terminalStdout = {
  getTerminalStdout() {
    return void 0;
  }
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/environment.js
var initialCwd = environment.initialCwd();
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
var environment_default = {
  getEnvironment,
  getArguments,
  getInitialCwd
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/exit.js
var exitWithCodeV2 = exit;
function exit2(status) {
  exit.exit(status);
}
function exitWithCode(statusCode) {
  exitWithCodeV2.exitWithCode(statusCode);
}
var exit_default = {
  exit: exit2,
  exitWithCode
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/run.js
var handler;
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
var run_default = {
  run
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/streams.js
var BYTE_CHUNK_SIZE = 64 * 1024;
var P2_WRITE_CHUNK_SIZE = 4096;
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
  const readable = new ReadableStream(
    {
      async pull(controller) {
        try {
          controller.enqueue(await input.blockingRead(BigInt(BYTE_CHUNK_SIZE)));
        } catch (error) {
          if (error?.tag === "closed") {
            controller.close();
            settle({ tag: "ok", val: void 0 });
            return;
          }
          settle({ tag: "err", val: errorCode(error) });
          controller.error(error);
        }
      },
      cancel() {
        settle({ tag: "ok", val: void 0 });
      }
    },
    // A blocking host read must wait until the consumer asks for more data.
    { highWaterMark: 0 }
  );
  return [readable, result];
}
function preview2StreamErrorCode(error) {
  const code = error?.code;
  if (code === "EPIPE" || code === "ERR_STREAM_PREMATURE_CLOSE") {
    return "pipe";
  }
  if (code === "ERR_ENCODING_INVALID_ENCODED_DATA") {
    return "illegal-byte-sequence";
  }
  return "io";
}

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/output.js
var SYMBOL_DISPOSE = Symbol.dispose ?? /* @__PURE__ */ Symbol.for("dispose");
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
      } catch (error) {
        reader.releaseLock();
        throw error;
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
      const closed2 = new Promise((resolve) => {
        finishRead = () => resolve(null);
      });
      try {
        const reading = next(options);
        const result = await (interrupt ? Promise.race([reading, closed2]) : reading);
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
  let drain;
  function setHandler(handler2, acknowledge) {
    setOutput(handler2);
    drain = acknowledge;
  }
  return { output: createHostOutput(getOutput, () => drain), setHandler };
}
function createHostOutput(getOutput, getDrain) {
  const transfers = /* @__PURE__ */ new Set();
  const output = {
    /** Transfer stream bytes using the existing synchronous output handler contract. */
    async writeViaStream(data) {
      try {
        const reader = outputReader(data);
        const transfer = { close: () => reader.close(), finished: null };
        transfers.add(transfer);
        const finished = writeToPreview2Output(reader, getOutput()).then(() => ({ tag: "ok", val: void 0 })).catch((error) => {
          reader.close();
          return { tag: "err", val: preview2StreamErrorCode(error) };
        }).finally(() => transfers.delete(transfer));
        transfer.finished = finished;
        return await finished;
      } catch (error) {
        return { tag: "err", val: preview2StreamErrorCode(error) };
      }
    },
    /** Flush the destination and await its optional acknowledgement without guest EOF. */
    async _flush() {
      const acknowledge = getDrain();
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
  return output;
}

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/stderr.js
var { output: OUTPUT, setHandler: SET_HANDLER } = createOutput(() => stderr.getStderr(), _setStderr);
var stderr_default = OUTPUT;

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/stdin.js
function readViaStream() {
  return readableFromPreview2Input(stdin.getStdin(), () => "io");
}
var stdin_default = {
  readViaStream
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/stdout.js
var { output: OUTPUT2, setHandler: SET_HANDLER2 } = createOutput(() => stdout.getStdout(), _setStdout);
var stdout_default = OUTPUT2;

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-input.js
var TerminalInput = class {
};
var terminal_input_default = {
  TerminalInput
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-output.js
var TerminalOutput = class {
};
var terminal_output_default = {
  TerminalOutput
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-stderr.js
function getTerminalStderr() {
  return terminalStderr.getTerminalStderr();
}
var terminal_stderr_default = {
  getTerminalStderr
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-stdin.js
function getTerminalStdin() {
  return terminalStdin.getTerminalStdin();
}
var terminal_stdin_default = {
  getTerminalStdin
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli/terminal-stdout.js
function getTerminalStdout() {
  return terminalStdout.getTerminalStdout();
}
var terminal_stdout_default = {
  getTerminalStdout
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/cli.js
async function _flush() {
  await Promise.all([stdout_default._flush(), stderr_default._flush()]);
}
async function _shutdown() {
  await Promise.all([stdout_default._shutdown(), stderr_default._shutdown()]);
}
export {
  _flush,
  _setArgs,
  _setCwd2 as _setCwd,
  _setEnv,
  _setRun,
  SET_HANDLER as _setStderr,
  _setStdin,
  SET_HANDLER2 as _setStdout,
  _shutdown,
  environment_default as environment,
  exit_default as exit,
  run_default as run,
  stderr_default as stderr,
  stdin_default as stdin,
  stdout_default as stdout,
  terminal_input_default as terminalInput,
  terminal_output_default as terminalOutput,
  terminal_stderr_default as terminalStderr,
  terminal_stdin_default as terminalStdin,
  terminal_stdout_default as terminalStdout
};
