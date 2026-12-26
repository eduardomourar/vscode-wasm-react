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
var IoError = class extends WasiResource {
  message;
  constructor(message = "") {
    super();
    this.message = message;
  }
  toDebugString() {
    return this.message;
  }
};
var ioErrorCreate = (message) => new IoError(message);
var InputStream = class _InputStream extends WasiResource {
  id;
  handler;
  #open = true;
  #children = /* @__PURE__ */ new Set();
  static _create(handler) {
    const stream = new _InputStream();
    if (!handler) {
      console.trace("no handler");
    }
    stream.id = ++id;
    stream.handler = handler;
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
  static _create(handler) {
    const stream = new _OutputStream();
    if (!handler) {
      console.trace("no handler");
    }
    stream.id = ++id;
    stream.open = true;
    stream.handler = handler;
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

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/http.js
var symbolDispose2 = Symbol.dispose || /* @__PURE__ */ Symbol.for("dispose");
var utf8Encoder = new TextEncoder();
var utf8Decoder = new TextDecoder();
var forbiddenHeaders = /* @__PURE__ */ new Set(["connection", "keep-alive", "host"]);
var DEFAULT_HTTP_TIMEOUT_NS = 600000000000n;
var TOKEN_RE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
var FIELD_VALUE_RE = /^[\t\x20-\x7E\x80-\xFF]*$/;
var BRACKETED_IPV6_AUTHORITY_RE = /^\[([0-9A-Fa-f:.]+)\](?::([0-9]+))?$/;
var DNS_OR_IPV4_AUTHORITY_RE = /^([a-zA-Z0-9.-]+)(?::([0-9]+))?$/;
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
var Fields = class _Fields extends WasiResource {
  #immutable = false;
  #entries = [];
  #table = /* @__PURE__ */ new Map();
  static fromList(entries) {
    const fields = new _Fields();
    for (const [key, value] of entries) {
      fields.append(key, value);
    }
    return fields;
  }
  get(name) {
    const tableEntries = this.#table.get(name.toLowerCase());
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
    if (this.#immutable) {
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
    const tableEntries = this.#table.get(lowercased);
    if (tableEntries) {
      this.#entries = this.#entries.filter((entry) => !tableEntries.includes(entry));
      tableEntries.splice(0, tableEntries.length);
    } else {
      this.#table.set(lowercased, []);
    }
    const newTableEntries = this.#table.get(lowercased);
    for (const value of values) {
      const entry = [name, value];
      this.#entries.push(entry);
      newTableEntries.push(entry);
    }
  }
  has(name) {
    return this.#table.has(name.toLowerCase());
  }
  delete(name) {
    if (this.#immutable) {
      throw { tag: "immutable" };
    }
    const lowercased = name.toLowerCase();
    const tableEntries = this.#table.get(lowercased);
    if (tableEntries) {
      this.#entries = this.#entries.filter((entry) => !tableEntries.includes(entry));
      this.#table.delete(lowercased);
    }
  }
  append(name, value) {
    if (this.#immutable) {
      throw { tag: "immutable" };
    }
    validateHeaderName(name);
    validateHeaderValue(value);
    const lowercased = name.toLowerCase();
    if (forbiddenHeaders.has(lowercased)) {
      throw { tag: "forbidden" };
    }
    const entry = [name, value];
    this.#entries.push(entry);
    const tableEntries = this.#table.get(lowercased);
    if (tableEntries) {
      tableEntries.push(entry);
    } else {
      this.#table.set(lowercased, [entry]);
    }
  }
  entries() {
    return this.#entries;
  }
  clone() {
    return fieldsFromEntriesChecked(this.#entries);
  }
  static _lock(fields) {
    fields.#immutable = true;
    return fields;
  }
  static _fromEntriesChecked(entries) {
    const fields = new _Fields();
    fields.#entries = entries;
    for (const entry of entries) {
      const lowercase = entry[0].toLowerCase();
      const existing = fields.#table.get(lowercase);
      if (existing) {
        existing.push(entry);
      } else {
        fields.#table.set(lowercase, [entry]);
      }
    }
    return fields;
  }
};
var fieldsLock = Fields._lock;
delete Fields._lock;
var fieldsFromEntriesChecked = Fields._fromEntriesChecked;
delete Fields._fromEntriesChecked;
var RequestOptions = class extends WasiResource {
  #connectTimeout;
  #firstByteTimeout;
  #betweenBytesTimeout;
  connectTimeout() {
    return this.#connectTimeout;
  }
  setConnectTimeout(duration) {
    if (duration !== void 0 && duration < 0n) {
      throw new Error("duration must not be negative");
    }
    this.#connectTimeout = duration;
  }
  firstByteTimeout() {
    return this.#firstByteTimeout;
  }
  setFirstByteTimeout(duration) {
    if (duration !== void 0 && duration < 0n) {
      throw new Error("duration must not be negative");
    }
    this.#firstByteTimeout = duration;
  }
  betweenBytesTimeout() {
    return this.#betweenBytesTimeout;
  }
  setBetweenBytesTimeout(duration) {
    if (duration !== void 0 && duration < 0n) {
      throw new Error("duration must not be negative");
    }
    this.#betweenBytesTimeout = duration;
  }
};
var OutgoingBody = class _OutgoingBody extends WasiResource {
  #outputStream = null;
  #chunks = [];
  #finished = false;
  #resolveFinished;
  #finishedPromise = new Promise((resolve) => this.#resolveFinished = resolve);
  #requestStream = null;
  #requestStreamController = null;
  #requestStreamCancelled = false;
  write() {
    const outputStream = this.#outputStream;
    if (outputStream === null) {
      throw void 0;
    }
    this.#outputStream = null;
    return outputStream;
  }
  static finish(body, trailers) {
    if (trailers) {
      throw { tag: "internal-error", val: "trailers unsupported" };
    }
    if (body.#finished) {
      throw { tag: "internal-error", val: "body already finished" };
    }
    body.#finished = true;
    if (!body.#requestStreamCancelled) {
      body.#requestStreamController?.close();
    }
    body.#resolveFinished();
  }
  #bodyData() {
    if (this.#chunks.length === 0) {
      return null;
    }
    let totalLen = 0;
    for (const chunk of this.#chunks) {
      totalLen += chunk.byteLength;
    }
    const result = new Uint8Array(totalLen);
    let offset = 0;
    for (const chunk of this.#chunks) {
      result.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return result;
  }
  static async _finishedBodyData(outgoingBody) {
    await outgoingBody.#finishedPromise;
    return outgoingBody.#bodyData();
  }
  static _requestBodyStream(outgoingBody) {
    if (outgoingBody.#requestStream === null) {
      outgoingBody.#requestStream = new ReadableStream({
        start(controller) {
          outgoingBody.#requestStreamController = controller;
          for (const chunk of outgoingBody.#chunks) {
            controller.enqueue(chunk);
          }
          outgoingBody.#chunks.length = 0;
          if (outgoingBody.#finished) {
            controller.close();
          }
        },
        cancel() {
          outgoingBody.#requestStreamCancelled = true;
        }
      });
    }
    return outgoingBody.#requestStream;
  }
  static _create() {
    const outgoingBody = new _OutgoingBody();
    const chunks = outgoingBody.#chunks;
    outgoingBody.#outputStream = outputStreamCreate({
      write(buf) {
        if (outgoingBody.#finished || outgoingBody.#requestStreamCancelled) {
          throw { tag: "closed" };
        }
        const chunk = new Uint8Array(buf);
        if (outgoingBody.#requestStreamController) {
          outgoingBody.#requestStreamController.enqueue(chunk);
        } else {
          chunks.push(chunk);
        }
      },
      blockingFlush() {
      },
      subscribe() {
        return pollableCreate();
      }
    });
    return outgoingBody;
  }
  [symbolDispose2]() {
  }
};
var outgoingBodyCreate = OutgoingBody._create;
delete OutgoingBody._create;
var outgoingBodyFinishedData = OutgoingBody._finishedBodyData;
delete OutgoingBody._finishedBodyData;
var outgoingBodyRequestStream = OutgoingBody._requestBodyStream;
delete OutgoingBody._requestBodyStream;
var OutgoingRequest = class extends WasiResource {
  #method = { tag: "get" };
  #scheme = void 0;
  #pathWithQuery = void 0;
  #authority = void 0;
  #headers;
  #body;
  #bodyRequested = false;
  constructor(headers) {
    super();
    fieldsLock(headers);
    this.#headers = headers;
    this.#body = outgoingBodyCreate();
  }
  body() {
    if (this.#bodyRequested) {
      throw new Error("Body already requested");
    }
    this.#bodyRequested = true;
    return this.#body;
  }
  method() {
    return this.#method;
  }
  setMethod(method) {
    if (method.tag === "other" && method.val && !method.val.match(/^[a-zA-Z-]+$/)) {
      throw void 0;
    }
    this.#method = method;
  }
  pathWithQuery() {
    return this.#pathWithQuery;
  }
  setPathWithQuery(pathWithQuery) {
    if (pathWithQuery && !pathWithQuery.match(/^[/?][a-zA-Z0-9.\-_~!$&'()*+,;=:@%?/]*$/)) {
      throw void 0;
    }
    this.#pathWithQuery = pathWithQuery;
  }
  scheme() {
    return this.#scheme;
  }
  setScheme(scheme) {
    if (scheme?.tag === "other" && scheme.val && !scheme.val.match(/^[a-zA-Z]+$/)) {
      throw void 0;
    }
    this.#scheme = scheme;
  }
  authority() {
    return this.#authority;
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
    this.#authority = authority;
  }
  headers() {
    return this.#headers;
  }
  [symbolDispose2]() {
  }
  static _handle(request, options, config = {}) {
    const scheme = schemeString(request.#scheme);
    const method = "val" in request.#method ? request.#method.val : request.#method.tag;
    if (!request.#pathWithQuery) {
      throw { tag: "HTTP-request-URI-invalid" };
    }
    const url = `${scheme}//${request.#authority || ""}${request.#pathWithQuery}`;
    const headers = new Headers();
    for (const [key, value] of request.#headers.entries()) {
      const lowerKey = key.toLowerCase();
      if (!forbiddenHeaders.has(lowerKey)) {
        headers.append(key, utf8Decoder.decode(value));
      }
    }
    const bodyData = request.#bodyRequested ? config.streamingRequestBodies ? outgoingBodyRequestStream(request.#body) : outgoingBodyFinishedData(request.#body) : null;
    let timeoutMs = Number(DEFAULT_HTTP_TIMEOUT_NS / 1000000n);
    if (options) {
      const ct = options.connectTimeout?.() ?? DEFAULT_HTTP_TIMEOUT_NS;
      const fbt = options.firstByteTimeout?.() ?? DEFAULT_HTTP_TIMEOUT_NS;
      const minTimeout = ct < fbt ? ct : fbt;
      timeoutMs = Number(minTimeout / 1000000n);
    }
    return futureIncomingResponseCreate(url, method.toUpperCase(), headers, bodyData, timeoutMs);
  }
};
var outgoingRequestHandle = OutgoingRequest._handle;
delete OutgoingRequest._handle;
var IncomingBody = class _IncomingBody extends WasiResource {
  #finished = false;
  #stream = null;
  stream() {
    if (!this.#stream) {
      throw void 0;
    }
    const stream = this.#stream;
    this.#stream = null;
    return stream;
  }
  static finish(incomingBody) {
    if (incomingBody.#finished) {
      throw new Error("incoming body already finished");
    }
    incomingBody.#finished = true;
    return futureTrailersCreate();
  }
  [symbolDispose2]() {
  }
  static _create(fetchResponse, bufferedBody) {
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
      reader ??= fetchResponse.body.getReader();
      const activeReader = reader;
      readPromise = (async () => {
        try {
          while (!done) {
            const result = await activeReader.read();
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
        const error = readError;
        readError = null;
        throw { tag: "last-operation-failed", val: error };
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
    incomingBody.#stream = inputStreamCreate({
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
    });
    if (bufferedBody === void 0) {
      startRead();
    }
    return incomingBody;
  }
};
var incomingBodyCreate = IncomingBody._create;
delete IncomingBody._create;
var IncomingResponse = class _IncomingResponse extends WasiResource {
  #headers;
  #status = 0;
  #body;
  status() {
    return this.#status;
  }
  headers() {
    return this.#headers;
  }
  consume() {
    if (this.#body === void 0) {
      throw void 0;
    }
    const body = this.#body;
    this.#body = void 0;
    return body;
  }
  [symbolDispose2]() {
  }
  static _create(fetchResponse) {
    const res = new _IncomingResponse();
    res.#status = fetchResponse.status;
    const headerEntries = [];
    const encoder = new TextEncoder();
    fetchResponse.headers.forEach((value, key) => {
      headerEntries.push([key, encoder.encode(value)]);
    });
    res.#headers = fieldsLock(fieldsFromEntriesChecked(headerEntries));
    res.#body = incomingBodyCreate(fetchResponse);
    return res;
  }
};
var incomingResponseCreate = IncomingResponse._create;
delete IncomingResponse._create;
var IncomingRequest = class _IncomingRequest extends WasiResource {
  #request;
  #headers;
  #body;
  method() {
    const method = this.#request.method.toLowerCase();
    return { tag: method };
  }
  pathWithQuery() {
    const url = new URL(this.#request.url);
    return `${url.pathname}${url.search}`;
  }
  scheme() {
    const protocol = new URL(this.#request.url).protocol;
    if (protocol === "http:") {
      return { tag: "HTTP" };
    }
    if (protocol === "https:") {
      return { tag: "HTTPS" };
    }
    return { tag: "other", val: protocol.slice(0, -1) };
  }
  authority() {
    return new URL(this.#request.url).host;
  }
  headers() {
    return this.#headers;
  }
  consume() {
    if (!this.#body) {
      throw new Error("incoming request body already consumed");
    }
    const body = this.#body;
    this.#body = void 0;
    return body;
  }
  static _create(request, bufferedBody) {
    const incoming = new _IncomingRequest();
    incoming.#request = request.clone();
    const encoder = new TextEncoder();
    incoming.#headers = fieldsLock(fieldsFromEntriesChecked([...request.headers.entries()].map(([name, value]) => [
      name,
      encoder.encode(value)
    ])));
    incoming.#body = incomingBodyCreate(new Response(request.body), bufferedBody);
    return incoming;
  }
  static _toRequest(request) {
    return request.#request;
  }
};
var incomingRequestCreate = IncomingRequest._create;
delete IncomingRequest._create;
var incomingRequestToRequest = IncomingRequest._toRequest;
delete IncomingRequest._toRequest;
var OutgoingResponse = class extends WasiResource {
  #headers;
  #status = 200;
  #body = outgoingBodyCreate();
  #bodyRequested = false;
  constructor(headers) {
    super();
    fieldsLock(headers);
    this.#headers = headers;
  }
  statusCode() {
    return this.#status;
  }
  setStatusCode(statusCode) {
    if (!Number.isInteger(statusCode) || statusCode < 100 || statusCode > 999) {
      throw new TypeError("invalid HTTP status code");
    }
    this.#status = statusCode;
  }
  headers() {
    return this.#headers;
  }
  body() {
    if (this.#bodyRequested) {
      throw new Error("outgoing response body already requested");
    }
    this.#bodyRequested = true;
    return this.#body;
  }
  static async _toResponse(response) {
    const headers = new Headers();
    for (const [name, value] of response.#headers.entries()) {
      headers.append(name, utf8Decoder.decode(value));
    }
    const body = response.#bodyRequested ? await outgoingBodyFinishedData(response.#body) : null;
    return new Response(body, {
      status: response.#status,
      headers
    });
  }
};
var outgoingResponseToResponse = OutgoingResponse._toResponse;
delete OutgoingResponse._toResponse;
var ResponseOutparam = class _ResponseOutparam extends WasiResource {
  #used = false;
  #resolve;
  #reject;
  static set(param, response) {
    if (param.#used) {
      throw new Error("response outparam already set");
    }
    param.#used = true;
    if (response.tag === "ok") {
      void outgoingResponseToResponse(response.val).then(param.#resolve, param.#reject);
    } else {
      param.#resolve(new Response(`WASI HTTP handler error: ${JSON.stringify(response.val)}`, {
        status: 500
      }));
    }
  }
  static _isUsed(param) {
    return param.#used;
  }
  static _create() {
    const param = new _ResponseOutparam();
    const response = new Promise((resolve, reject) => {
      param.#resolve = resolve;
      param.#reject = reject;
    });
    return [param, response];
  }
};
var responseOutparamCreate = ResponseOutparam._create;
delete ResponseOutparam._create;
var responseOutparamIsUsed = ResponseOutparam._isUsed;
delete ResponseOutparam._isUsed;
var FutureTrailers = class _FutureTrailers extends WasiResource {
  #requested = false;
  subscribe() {
    return pollableCreate();
  }
  get() {
    if (this.#requested) {
      return { tag: "err", val: void 0 };
    }
    this.#requested = true;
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
var futureTrailersCreate = FutureTrailers._create;
delete FutureTrailers._create;
function mapFetchError(err) {
  if (err.name === "AbortError") {
    return { tag: "connection-timeout" };
  }
  return { tag: "internal-error", val: err.message };
}
var FutureIncomingResponse = class _FutureIncomingResponse extends WasiResource {
  #result = void 0;
  #promise = null;
  #controller = null;
  #settled = false;
  subscribe() {
    return pollableCreate(this.#promise);
  }
  get() {
    if (this.#result === void 0) {
      return void 0;
    }
    const result = this.#result;
    this.#result = { tag: "err" };
    if (result.tag === "ok" && result.val.tag === "ok") {
      this.#controller = null;
    }
    return result;
  }
  [symbolDispose2]() {
    if (!this.#settled) {
      this.#controller?.abort();
    }
    this.#controller = null;
    this.#promise = null;
  }
  static _create(url, method, headers, bodyData, timeoutMs) {
    const future = new _FutureIncomingResponse();
    const controller = new AbortController();
    future.#controller = controller;
    let timer;
    if (timeoutMs < Infinity) {
      timer = setTimeout(() => controller.abort(), timeoutMs);
    }
    future.#promise = Promise.resolve(bodyData).then((bodyData2) => {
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
      future.#settled = true;
      future.#result = {
        tag: "ok",
        val: {
          tag: "ok",
          val: incomingResponseCreate(response)
        }
      };
    }, (err) => {
      if (timer) {
        clearTimeout(timer);
      }
      future.#settled = true;
      future.#result = {
        tag: "ok",
        val: {
          tag: "err",
          val: mapFetchError(err)
        }
      };
    });
    return future;
  }
};
var futureIncomingResponseCreate = FutureIncomingResponse._create;
delete FutureIncomingResponse._create;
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
var requestStreamingEnabled = false;
function _setRequestStreaming(enabled) {
  if (typeof enabled !== "boolean") {
    throw new TypeError("request streaming setting must be a boolean");
  }
  requestStreamingEnabled = enabled;
}
var outgoingHandler = {
  handle(request, options) {
    return outgoingRequestHandle(request, options, {
      streamingRequestBodies: requestStreamingEnabled
    });
  }
};
var types = {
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

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/http/types.js
var HttpError = class extends Error {
  payload;
  constructor(payload, message) {
    super(message ?? payload.tag);
    this.name = "HttpError";
    this.payload = payload;
  }
};
var _forbiddenHeaders = {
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
function rejectForbidden(name) {
  if (_forbiddenHeaders.value.has(name.toLowerCase())) {
    throw new HttpError({ tag: "forbidden" }, `Header ${name} is forbidden`);
  }
}
var Fields2 = class _Fields {
  _preview2;
  #immutable = false;
  constructor(fields = new types.Fields()) {
    this._preview2 = fields;
  }
  static fromList(entries) {
    for (const [name] of entries) {
      rejectForbidden(name);
    }
    return new _Fields(types.Fields.fromList(entries));
  }
  get(name) {
    return this._preview2.get(name);
  }
  has(name) {
    return this._preview2.has(name);
  }
  set(name, value) {
    this.#ensureMutable();
    rejectForbidden(name);
    this._preview2.set(name, value);
  }
  delete(name) {
    this.#ensureMutable();
    rejectForbidden(name);
    this._preview2.delete(name);
  }
  getAndDelete(name) {
    const values = this.get(name);
    this.delete(name);
    return values;
  }
  append(name, value) {
    this.#ensureMutable();
    rejectForbidden(name);
    this._preview2.append(name, value);
  }
  copyAll() {
    return this._preview2.entries().map(([name, value]) => [name, value.slice()]);
  }
  clone() {
    return new _Fields(this._preview2.clone());
  }
  static _lock(fields) {
    fields.#immutable = true;
    return fields;
  }
  #ensureMutable() {
    if (this.#immutable) {
      throw new HttpError({ tag: "immutable" }, "Cannot modify immutable fields");
    }
  }
};
var RequestOptions2 = class _RequestOptions {
  #connectTimeout;
  #firstByteTimeout;
  #betweenBytesTimeout;
  #immutable = false;
  getConnectTimeout() {
    return this.#connectTimeout;
  }
  setConnectTimeout(duration) {
    this.#ensureMutable();
    this.#connectTimeout = duration;
  }
  getFirstByteTimeout() {
    return this.#firstByteTimeout;
  }
  setFirstByteTimeout(duration) {
    this.#ensureMutable();
    this.#firstByteTimeout = duration;
  }
  getBetweenBytesTimeout() {
    return this.#betweenBytesTimeout;
  }
  setBetweenBytesTimeout(duration) {
    this.#ensureMutable();
    this.#betweenBytesTimeout = duration;
  }
  clone() {
    const options = new _RequestOptions();
    options.#connectTimeout = this.#connectTimeout;
    options.#firstByteTimeout = this.#firstByteTimeout;
    options.#betweenBytesTimeout = this.#betweenBytesTimeout;
    return options;
  }
  static _lock(options) {
    if (options) {
      options.#immutable = true;
    }
    return options;
  }
  #ensureMutable() {
    if (this.#immutable) {
      throw new HttpError({ tag: "immutable" }, "Cannot modify immutable request options");
    }
  }
};
function emptyByteStream() {
  return new ReadableStream({
    start(controller) {
      controller.close();
    }
  });
}
var Request = class _Request {
  #method = { tag: "get" };
  #pathWithQuery;
  #scheme;
  #authority;
  #headers;
  #contents;
  #trailers;
  #options;
  #resolveTransmission;
  #consumed = false;
  #transmissionResolved = false;
  static new(headers, contents, trailers, options) {
    if (!(headers instanceof Fields2)) {
      throw new TypeError("headers must be a Fields resource");
    }
    if (options !== void 0 && !(options instanceof RequestOptions2)) {
      throw new TypeError("options must be a RequestOptions resource");
    }
    const request = new _Request();
    request.#headers = headers;
    request.#contents = contents;
    request.#trailers = Promise.resolve(trailers);
    request.#options = RequestOptions2._lock(options);
    Fields2._lock(headers);
    const transmission = new Promise((resolve) => request.#resolveTransmission = resolve);
    return [request, transmission];
  }
  getMethod() {
    return this.#method;
  }
  setMethod(method) {
    this.#method = method;
  }
  getPathWithQuery() {
    return this.#pathWithQuery;
  }
  setPathWithQuery(pathWithQuery) {
    if (pathWithQuery && !pathWithQuery.startsWith("/") && !pathWithQuery.startsWith("?")) {
      throw new HttpError({ tag: "invalid-syntax" }, `Invalid pathWithQuery: ${pathWithQuery}`);
    }
    this.#pathWithQuery = pathWithQuery;
  }
  getScheme() {
    return this.#scheme;
  }
  setScheme(scheme) {
    this.#scheme = scheme;
  }
  getAuthority() {
    return this.#authority;
  }
  setAuthority(authority) {
    this.#authority = authority;
  }
  getOptions() {
    return this.#options;
  }
  getHeaders() {
    return this.#headers;
  }
  static consumeBody(this_, res) {
    if (this_.#consumed) {
      throw new Error("request body has already been consumed");
    }
    this_.#consumed = true;
    void Promise.resolve(res).catch(() => {
    });
    return [this_.#contents ?? emptyByteStream(), this_.#trailers];
  }
  _body() {
    return this.#contents;
  }
  _trailers() {
    return this.#trailers;
  }
  _resolve(result) {
    if (!this.#transmissionResolved) {
      this.#transmissionResolved = true;
      this.#resolveTransmission(result);
    }
  }
};
var Response2 = class _Response {
  #statusCode = 200;
  #headers;
  #contents;
  #trailers;
  #consumed = false;
  static new(headers, contents, trailers) {
    if (!(headers instanceof Fields2)) {
      throw new TypeError("headers must be a Fields resource");
    }
    const response = new _Response();
    response.#headers = headers;
    Fields2._lock(headers);
    response.#contents = contents;
    response.#trailers = Promise.resolve(trailers);
    return [response, Promise.resolve({ tag: "ok", val: void 0 })];
  }
  getStatusCode() {
    return this.#statusCode;
  }
  setStatusCode(statusCode) {
    if (!Number.isInteger(statusCode) || statusCode < 100 || statusCode > 599) {
      throw new RangeError(`invalid HTTP status code: ${statusCode}`);
    }
    this.#statusCode = statusCode;
  }
  getHeaders() {
    return this.#headers;
  }
  static consumeBody(this_, res) {
    if (this_.#consumed) {
      throw new Error("response body has already been consumed");
    }
    this_.#consumed = true;
    void Promise.resolve(res).catch(() => {
    });
    return [this_.#contents ?? emptyByteStream(), this_.#trailers];
  }
};
var types_default = {
  Fields: Fields2,
  Request,
  RequestOptions: RequestOptions2,
  Response: Response2
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/http/client.js
var HttpError2 = class extends Error {
  payload;
  constructor(payload, message) {
    super(message ?? payload.tag);
    this.name = "HttpError";
    this.payload = payload;
  }
};
function internalError(error) {
  return {
    tag: "internal-error",
    val: error instanceof Error ? error.message : String(error)
  };
}
function preview2Options(options) {
  if (!options) {
    return void 0;
  }
  const converted = new types.RequestOptions();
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
  const future = types.IncomingBody.finish(incomingBody);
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
  const outgoing = new types.OutgoingRequest(request.getHeaders()._preview2.clone());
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
      } catch (error) {
        result = { tag: "err", val: internalError(error) };
      } finally {
        try {
          types.OutgoingBody.finish(outgoingBody, void 0);
        } catch (error) {
          if (result.tag === "ok") {
            result = { tag: "err", val: internalError(error) };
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
  } catch (error) {
    const httpError = error instanceof HttpError2 ? error : new HttpError2(internalError(error));
    request._resolve({ tag: "err", val: httpError.payload });
    throw httpError;
  }
}
var client_default = {
  send
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/http/handler.js
var currentHandler;
async function handle(request) {
  if (!currentHandler) {
    throw new Error("wasi:http/handler import is not configured");
  }
  return currentHandler.handle(request);
}
function _setHandler(handler) {
  const previous = currentHandler;
  currentHandler = handler;
  return previous;
}
var handler_default = {
  handle
};
export {
  HttpError,
  _forbiddenHeaders,
  _setHandler,
  _setRequestStreaming,
  client_default as client,
  handler_default as handler,
  types_default as types
};
