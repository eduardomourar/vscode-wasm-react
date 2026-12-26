// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/common/resource.js
function ResourceBase() {
}
ResourceBase.prototype = null;
var WasiResource = Object.setPrototypeOf(ResourceBase, null);

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/config.js
var _cwd = "/";
function _setCwd(cwd) {
  _cwd = cwd;
}
function _getCwd() {
  return _cwd;
}

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/environment.js
var _env = [];
var _args = [];
var _cwd2 = "/";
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

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/in-memory-filesystem.js
var rootEntries = /* @__PURE__ */ new WeakSet();
var timeZero = {
  seconds: 0n,
  nanoseconds: 0
};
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
var MAX_SYMLINK_DEPTH = 40;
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
var fileWriteBuffers = /* @__PURE__ */ new WeakMap();
var nextEntryId = 0n;
var entryMetadata = /* @__PURE__ */ new WeakMap();
function metadata(entry) {
  let value = entryMetadata.get(entry);
  if (!value) {
    value = { id: ++nextEntryId, version: 0n, linkCount: 1n };
    entryMetadata.set(entry, value);
  }
  return value;
}
var fileLocks = /* @__PURE__ */ new WeakMap();
function lockState(entry) {
  let state = fileLocks.get(entry);
  if (!state) {
    state = { exclusiveHolder: null, sharedHolders: /* @__PURE__ */ new Set() };
    fileLocks.set(entry, state);
  }
  return state;
}
var touchListeners = /* @__PURE__ */ new Set();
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
var DirectoryEntryStream = class _DirectoryEntryStream extends WasiResource {
  idx = 0;
  entries = [];
  static _create(entries) {
    const stream = new _DirectoryEntryStream();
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
var descriptorEntryStreamCreate = DirectoryEntryStream._create;
delete DirectoryEntryStream._create;
var Descriptor = class _Descriptor extends WasiResource {
  #stream;
  #entry;
  #flags = {
    read: true,
    write: true,
    mutateDirectory: true
  };
  #advice = "normal";
  _getEntry(descriptor) {
    return descriptor.#entry;
  }
  static _create(entry, isStream) {
    const descriptor = new _Descriptor();
    if (isStream) {
      descriptor.#stream = entry;
    } else {
      descriptor.#entry = entry;
    }
    return descriptor;
  }
  readViaStream(_offset) {
    const source = getSource(this.#entry);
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
    const entry = this.#entry;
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
    this.#advice = advice;
  }
  syncData() {
  }
  getFlags() {
    return { ...this.#flags };
  }
  getType() {
    if (this.#stream) {
      return "fifo";
    }
    if (this.#entry.symlink !== void 0) {
      return "symbolic-link";
    }
    if (this.#entry.dir) {
      return "directory";
    }
    if (this.#entry.source) {
      return "regular-file";
    }
    return "unknown";
  }
  setSize(size) {
    if (this.getType() === "directory") {
      throw "is-directory";
    }
    const length = coerceToSafeIntegerNumber(size);
    const source = getSource(this.#entry);
    const resized = new Uint8Array(length);
    resized.set(source.subarray(0, length));
    this.#entry.source = resized;
    touch(this.#entry);
  }
  setTimes(dataAccessTimestamp, dataModificationTimestamp) {
    if (dataAccessTimestamp?.tag !== "no-change" || dataModificationTimestamp?.tag !== "no-change") {
      touch(this.#entry);
    }
  }
  read(length, offset) {
    const source = getSource(this.#entry);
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
    const source = getSource(this.#entry);
    const end = off + buffer.byteLength;
    if (!Number.isSafeInteger(end)) {
      throw "file-too-large";
    }
    const target = new Uint8Array(Math.max(source.byteLength, end));
    target.set(source);
    target.set(buffer, off);
    this.#entry.source = target;
    touch(this.#entry);
    return BigInt(buffer.byteLength);
  }
  readDirectory() {
    if (!this.#entry?.dir) {
      throw "bad-descriptor";
    }
    return descriptorEntryStreamCreate(Object.entries(this.#entry.dir).sort(([a], [b]) => a > b ? 1 : -1));
  }
  sync() {
  }
  createDirectoryAt(path) {
    try {
      getChildEntry(this.#entry, path, false);
      throw "exist";
    } catch (error) {
      if (error !== "no-entry") {
        throw error;
      }
    }
    const [parent, name] = getParentEntry(this.#entry, path);
    parent.dir[name] = { dir: {} };
    touch(parent);
  }
  stat() {
    const { type, size } = describeEntry(this.#entry);
    return {
      type,
      linkCount: metadata(this.#entry).linkCount,
      size,
      dataAccessTimestamp: timeZero,
      dataModificationTimestamp: timeZero,
      statusChangeTimestamp: timeZero
    };
  }
  statAt(pathFlags, path) {
    const entry = getChildEntry(this.#entry, path, pathFlags.symlinkFollow);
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
    const entry = getChildEntry(this.#entry, path, pathFlags.symlinkFollow);
    if (mtime?.tag !== "no-change") {
      fileWriteBuffers.delete(entry);
      touch(entry);
    }
  }
  linkAt(oldPathFlags, oldPath, newDescriptor, newPath) {
    const entry = getChildEntry(this.#entry, oldPath, oldPathFlags.symlinkFollow);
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
  openAt(pathFlags, path, openFlags, _flags) {
    const exclusiveCreate = !!(openFlags.create && openFlags.exclusive);
    const resolved = resolveEntry(this.#entry, lookupPath(this.#entry, path), !!pathFlags.symlinkFollow && !exclusiveCreate, !!openFlags.create);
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
    const entry = getChildEntry(this.#entry, path, false);
    if (entry.symlink === void 0) {
      throw "invalid";
    }
    if (entry.symlink.startsWith("/")) {
      throw "not-permitted";
    }
    return entry.symlink;
  }
  removeDirectoryAt(path) {
    const [parent, name] = getParentEntry(this.#entry, path);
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
    const [oldParent, oldName] = getParentEntry(this.#entry, oldPath);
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
    const [parent, name] = getParentEntry(this.#entry, newPath);
    if (parent.dir[name]) {
      throw "exist";
    }
    parent.dir[name] = { symlink: oldPath };
    touch(parent);
  }
  unlinkFileAt(path) {
    const [parent, name] = getParentEntry(this.#entry, path);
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
    return descriptorGetEntry(unwrapDescriptor(other)) === this.#entry;
  }
  metadataHash() {
    const value = metadata(this.#entry);
    return { upper: value.id, lower: value.version };
  }
  metadataHashAt(pathFlags, path) {
    const value = metadata(getChildEntry(this.#entry, path, pathFlags.symlinkFollow));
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
    const state = lockState(this.#entry);
    if (state.exclusiveHolder && state.exclusiveHolder !== this) {
      return false;
    }
    state.sharedHolders.add(this);
    return true;
  }
  tryLockExclusive() {
    const state = lockState(this.#entry);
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
    const state = fileLocks.get(this.#entry);
    if (!state) {
      return;
    }
    state.sharedHolders.delete(this);
    if (state.exclusiveHolder === this) {
      state.exclusiveHolder = null;
    }
  }
};
var descriptorGetEntry = Descriptor.prototype._getEntry;
delete Descriptor.prototype._getEntry;
var descriptorCreate = Descriptor._create;
delete Descriptor._create;
var UNWRAP_DESCRIPTOR = /* @__PURE__ */ Symbol("browserFilesystemDescriptor.unwrap");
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
var InMemoryFilesystemAdapter = class {
  getRoot(capability) {
    if (!capability.dir) {
      throw new TypeError("an in-memory preopen root must be a directory");
    }
    rootEntries.add(capability);
    return descriptorCreate(capability);
  }
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/opfs-filesystem.js
var SYMLINKS_FILE = ".__wasi_symlinks__.json";
async function readSymlinksFile(handle) {
  try {
    const fileHandle = await handle.getFileHandle(SYMLINKS_FILE);
    const file = await fileHandle.getFile();
    return JSON.parse(await file.text());
  } catch {
    return {};
  }
}
async function writeSymlinksFile(handle, symlinks) {
  if (Object.keys(symlinks).length === 0) {
    try {
      await handle.removeEntry(SYMLINKS_FILE);
    } catch {
    }
    return;
  }
  const fileHandle = await handle.getFileHandle(SYMLINKS_FILE, { create: true });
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
async function readEntries(handle) {
  const dir = {};
  for await (const [name, child] of handle.entries()) {
    if (name === SYMLINKS_FILE) {
      continue;
    }
    if (child.kind === "directory") {
      dir[name] = { dir: await readEntries(child) };
    } else {
      const file = await child.getFile();
      dir[name] = { source: new Uint8Array(await file.arrayBuffer()) };
    }
  }
  return dir;
}
async function writeEntries(handle, dir) {
  const seen = new Set(Object.keys(dir));
  seen.add(SYMLINKS_FILE);
  for await (const [name] of handle.entries()) {
    if (!seen.has(name)) {
      await handle.removeEntry(name, { recursive: true });
    }
  }
  for (const [name, entry] of Object.entries(dir)) {
    if (entry.symlink !== void 0) {
      continue;
    }
    if (entry.dir) {
      await writeEntries(await handle.getDirectoryHandle(name, { create: true }), entry.dir);
      continue;
    }
    const fileHandle = await handle.getFileHandle(name, { create: true });
    const writable = await fileHandle.createWritable();
    const source = entry.source ?? new Uint8Array();
    const bytes = typeof source === "string" ? new TextEncoder().encode(source) : source;
    await writable.write(bytes.slice());
    await writable.close();
  }
}
async function loadOpfsCapability(handle) {
  const dir = await readEntries(handle);
  injectSymlinks(dir, await readSymlinksFile(handle));
  return { handle, data: { dir } };
}
var LOCK_METHODS = /* @__PURE__ */ new Set([
  "lockShared",
  "lockExclusive",
  "tryLockShared",
  "tryLockExclusive",
  "unlock"
]);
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
          const child = Reflect.apply(value, target, args);
          return withCrossTabLocking(child, joinLockPath(lockName, args[1]), lockManager);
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
var OpfsFilesystemAdapter = class {
  #inMemory = new InMemoryFilesystemAdapter();
  #roots = [];
  #lockManager;
  #flushScheduled = false;
  #flushPromise = Promise.resolve();
  #disposal;
  #unsubscribeTouch;
  constructor(options = {}) {
    this.#lockManager = options.lockManager;
    this.#unsubscribeTouch = _onTouch(() => this.#scheduleFlush());
  }
  getRoot(capability) {
    this.#roots.push(capability);
    const descriptor = this.#inMemory.getRoot(capability.data);
    return this.#lockManager ? withCrossTabLocking(descriptor, capability.handle.name, this.#lockManager) : descriptor;
  }
  #scheduleFlush() {
    if (this.#flushScheduled) {
      return;
    }
    this.#flushScheduled = true;
    queueMicrotask(() => {
      if (!this.#flushScheduled) {
        return;
      }
      this.#flushScheduled = false;
      void this.flush();
    });
  }
  /** Persist every loaded root, waiting for earlier automatic and explicit writes to close. */
  flush() {
    this.#flushScheduled = false;
    const flushed = this.#flushPromise.catch(() => {
    }).then(async () => {
      await Promise.all(this.#roots.map(async (root) => {
        const dir = root.data.dir ?? {};
        await writeEntries(root.handle, dir);
        const symlinks = {};
        collectSymlinks(dir, "", symlinks);
        await writeSymlinksFile(root.handle, symlinks);
      }));
    });
    this.#flushPromise = flushed;
    return flushed;
  }
  /** Stop automatic persistence and wait for the final flush before releasing the backing store. */
  dispose() {
    if (!this.#disposal) {
      this.#unsubscribeTouch();
      this.#disposal = this.flush();
    }
    return this.#disposal;
  }
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/filesystem.js
var DirectoryEntryStream2 = class _DirectoryEntryStream extends WasiResource {
  #implementation;
  static _create(implementation) {
    const stream = new _DirectoryEntryStream();
    stream.#implementation = implementation;
    return stream;
  }
  readDirectoryEntry() {
    return this.#implementation.readDirectoryEntry();
  }
};
var directoryEntryStreamCreate = DirectoryEntryStream2._create;
delete DirectoryEntryStream2._create;
var Descriptor2 = class _Descriptor extends WasiResource {
  #implementation;
  _getImplementation(descriptor) {
    return descriptor.#implementation;
  }
  static _create(implementation) {
    const descriptor = new _Descriptor();
    descriptor.#implementation = implementation;
    return descriptor;
  }
  readViaStream(offset) {
    return this.#implementation.readViaStream(offset);
  }
  writeViaStream(offset) {
    return this.#implementation.writeViaStream(offset);
  }
  appendViaStream() {
    return this.#implementation.appendViaStream();
  }
  advise(offset, length, advice) {
    return this.#implementation.advise(offset, length, advice);
  }
  syncData() {
    return this.#implementation.syncData();
  }
  getFlags() {
    return this.#implementation.getFlags();
  }
  getType() {
    return this.#implementation.getType();
  }
  setSize(size) {
    return this.#implementation.setSize(size);
  }
  setTimes(dataAccessTimestamp, dataModificationTimestamp) {
    return this.#implementation.setTimes(dataAccessTimestamp, dataModificationTimestamp);
  }
  read(length, offset) {
    return this.#implementation.read(length, offset);
  }
  write(buffer, offset) {
    return this.#implementation.write(buffer, offset);
  }
  readDirectory() {
    return directoryEntryStreamCreate(this.#implementation.readDirectory());
  }
  sync() {
    return this.#implementation.sync();
  }
  createDirectoryAt(path) {
    return this.#implementation.createDirectoryAt(path);
  }
  stat() {
    return this.#implementation.stat();
  }
  statAt(pathFlags, path) {
    return this.#implementation.statAt(pathFlags, path);
  }
  setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp) {
    return this.#implementation.setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp);
  }
  linkAt(oldPathFlags, oldPath, newDescriptor, newPath) {
    return this.#implementation.linkAt(oldPathFlags, oldPath, descriptorGetImplementation(newDescriptor), newPath);
  }
  openAt(pathFlags, path, openFlags, flags) {
    return descriptorCreate2(this.#implementation.openAt(pathFlags, path, openFlags, flags));
  }
  readlinkAt(path) {
    return this.#implementation.readlinkAt(path);
  }
  removeDirectoryAt(path) {
    return this.#implementation.removeDirectoryAt(path);
  }
  renameAt(oldPath, newDescriptor, newPath) {
    return this.#implementation.renameAt(oldPath, descriptorGetImplementation(newDescriptor), newPath);
  }
  symlinkAt(oldPath, newPath) {
    return this.#implementation.symlinkAt(oldPath, newPath);
  }
  unlinkFileAt(path) {
    return this.#implementation.unlinkFileAt(path);
  }
  isSameObject(other) {
    return this.#implementation.isSameObject(descriptorGetImplementation(other));
  }
  metadataHash() {
    return this.#implementation.metadataHash();
  }
  metadataHashAt(pathFlags, path) {
    return this.#implementation.metadataHashAt(pathFlags, path);
  }
  lockShared() {
    return this.#implementation.lockShared?.();
  }
  lockExclusive() {
    return this.#implementation.lockExclusive?.();
  }
  tryLockShared() {
    return this.#implementation.tryLockShared?.() ?? false;
  }
  tryLockExclusive() {
    return this.#implementation.tryLockExclusive?.() ?? false;
  }
  unlock() {
    return this.#implementation.unlock?.();
  }
};
var descriptorGetImplementation = Descriptor2.prototype._getImplementation;
delete Descriptor2.prototype._getImplementation;
var descriptorCreate2 = Descriptor2._create;
delete Descriptor2._create;
var defaultAdapter = new InMemoryFilesystemAdapter();
var _fileData = { dir: {} };
var _preopens = [];
var _rootPreopen = null;
var preopens = {
  getDirectories() {
    return _preopens;
  }
};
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
var types = {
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

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/filesystem/types.js
var symbolDispose2 = Symbol.dispose ?? /* @__PURE__ */ Symbol.for("dispose");
var TYPE_TAGS = /* @__PURE__ */ new Set([
  "block-device",
  "character-device",
  "directory",
  "fifo",
  "symbolic-link",
  "regular-file",
  "socket"
]);
function descriptorType(type) {
  if (TYPE_TAGS.has(type)) {
    return { tag: type };
  }
  return { tag: "other", val: type === "unknown" ? void 0 : type };
}
function filesystemErrorCode(error) {
  let tag = typeof error === "string" ? error : error?.tag;
  if (!tag && error instanceof Error) {
    tag = error.message;
  }
  if (tag === "would-block") {
    return { tag: "other", val: tag };
  }
  if (tag) {
    return { tag };
  }
  return { tag: "other", val: String(error) };
}
var FilesystemError = class extends Error {
  payload;
  constructor(error) {
    const payload = filesystemErrorCode(error);
    super(payload.tag);
    this.name = "FilesystemError";
    this.payload = payload;
  }
};
function filesystemCall(operation) {
  try {
    return operation();
  } catch (error) {
    throw error instanceof FilesystemError ? error : new FilesystemError(error);
  }
}
function stat(value) {
  return { ...value, type: descriptorType(value.type) };
}
var Descriptor3 = class _Descriptor {
  #descriptor;
  static _wrap(descriptor) {
    const wrapped = new _Descriptor();
    wrapped.#descriptor = descriptor;
    return wrapped;
  }
  readViaStream(offset) {
    return readableFromPreview2Input(this.#descriptor.readViaStream(offset), filesystemErrorCode);
  }
  async writeViaStream(data, offset) {
    try {
      await writeToPreview2Output(data, this.#descriptor.writeViaStream(offset));
      return { tag: "ok", val: void 0 };
    } catch (error) {
      return { tag: "err", val: filesystemErrorCode(error) };
    }
  }
  async appendViaStream(data) {
    try {
      await writeToPreview2Output(data, this.#descriptor.appendViaStream());
      return { tag: "ok", val: void 0 };
    } catch (error) {
      return { tag: "err", val: filesystemErrorCode(error) };
    }
  }
  async advise(offset, length, advice) {
    filesystemCall(() => this.#descriptor.advise(offset, length, advice));
  }
  async syncData() {
    filesystemCall(() => this.#descriptor.syncData());
  }
  async getFlags() {
    return filesystemCall(() => this.#descriptor.getFlags());
  }
  async getType() {
    return descriptorType(filesystemCall(() => this.#descriptor.getType()));
  }
  async setSize(size) {
    filesystemCall(() => this.#descriptor.setSize(size));
  }
  async setTimes(dataAccessTimestamp, dataModificationTimestamp) {
    filesystemCall(() => this.#descriptor.setTimes(dataAccessTimestamp, dataModificationTimestamp));
  }
  readDirectory() {
    const directory = this.#descriptor.readDirectory();
    const stream = new ReadableStream({
      pull(controller) {
        try {
          const entry = directory.readDirectoryEntry();
          if (!entry) {
            controller.close();
            return;
          }
          controller.enqueue({ ...entry, type: descriptorType(entry.type) });
        } catch (error) {
          controller.error(error);
        }
      }
    });
    return [stream, Promise.resolve({ tag: "ok", val: void 0 })];
  }
  async sync() {
    filesystemCall(() => this.#descriptor.sync());
  }
  async createDirectoryAt(path) {
    filesystemCall(() => this.#descriptor.createDirectoryAt(path));
  }
  async stat() {
    return stat(filesystemCall(() => this.#descriptor.stat()));
  }
  async statAt(pathFlags, path) {
    return stat(filesystemCall(() => this.#descriptor.statAt(pathFlags, path)));
  }
  async setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp) {
    filesystemCall(() => this.#descriptor.setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp));
  }
  async linkAt(oldPathFlags, oldPath, newDescriptor, newPath) {
    filesystemCall(() => this.#descriptor.linkAt(oldPathFlags, oldPath, newDescriptor.#descriptor, newPath));
  }
  async openAt(pathFlags, path, openFlags, flags) {
    return _Descriptor._wrap(filesystemCall(() => this.#descriptor.openAt(pathFlags, path, openFlags, flags)));
  }
  async readlinkAt(path) {
    return filesystemCall(() => this.#descriptor.readlinkAt(path));
  }
  async removeDirectoryAt(path) {
    filesystemCall(() => this.#descriptor.removeDirectoryAt(path));
  }
  async renameAt(oldPath, newDescriptor, newPath) {
    filesystemCall(() => this.#descriptor.renameAt(oldPath, newDescriptor.#descriptor, newPath));
  }
  async symlinkAt(oldPath, newPath) {
    filesystemCall(() => this.#descriptor.symlinkAt(oldPath, newPath));
  }
  async unlinkFileAt(path) {
    filesystemCall(() => this.#descriptor.unlinkFileAt(path));
  }
  async isSameObject(other) {
    return filesystemCall(() => this.#descriptor.isSameObject(other.#descriptor));
  }
  async metadataHash() {
    return filesystemCall(() => this.#descriptor.metadataHash());
  }
  async metadataHashAt(pathFlags, path) {
    return filesystemCall(() => this.#descriptor.metadataHashAt(pathFlags, path));
  }
  [symbolDispose2]() {
    this.#descriptor[symbolDispose2]?.();
  }
};
function wrapDescriptor(descriptor) {
  return Descriptor3._wrap(descriptor);
}
var types_default = {
  Descriptor: Descriptor3
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/filesystem/preopens.js
function getDirectories() {
  return preopens.getDirectories().map(([descriptor, path]) => [wrapDescriptor(descriptor), path]);
}
var preopens_default = {
  getDirectories
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/filesystem.js
function _getPreopens2() {
  return _getPreopens().map(([descriptor, path]) => [wrapDescriptor(descriptor), path]);
}
function createFilesystem2(config) {
  const filesystem = createFilesystem(config);
  return {
    types: types_default,
    preopens: {
      getDirectories() {
        return filesystem.preopens.getDirectories().map(([descriptor, path]) => [wrapDescriptor(descriptor), path]);
      }
    },
    dispose: filesystem.dispose
  };
}
export {
  InMemoryFilesystemAdapter,
  OpfsFilesystemAdapter,
  _addPreopen,
  _addPreopenWithAdapter,
  _clearPreopens,
  _getFileData,
  _getPreopens2 as _getPreopens,
  _setCwd,
  _setFileData,
  _setPreopens,
  createFilesystem2 as createFilesystem,
  loadOpfsCapability,
  preopens_default as preopens,
  types_default as types
};
