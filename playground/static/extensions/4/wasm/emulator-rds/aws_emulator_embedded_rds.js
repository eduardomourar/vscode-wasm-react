"use components";
import { environment, exit as exit$1, stderr, stdin, stdout, terminalInput, terminalOutput, terminalStderr, terminalStdin, terminalStdout } from "../shim/preview3-shim/cli.js";
import { monotonicClock, systemClock } from "../shim/preview3-shim/clocks.js";
import { preopens, types } from "../shim/preview3-shim/filesystem.js";
import { client, types as types$1 } from "../shim/preview3-shim/http.js";
import { insecureSeed, random } from "../shim/preview3-shim/random.js";
const { getEnvironment } = environment;

if (getEnvironment=== undefined) {
  const err = new Error("unexpectedly undefined local import 'getEnvironment', was 'getEnvironment' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { exit,
  exitWithCode } = exit$1;

if (exit=== undefined) {
  const err = new Error("unexpectedly undefined local import 'exit', was 'exit' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}


if (exitWithCode=== undefined) {
  const err = new Error("unexpectedly undefined local import 'exitWithCode', was 'exitWithCode' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { writeViaStream: writeViaStream$1 } = stderr;

if (writeViaStream$1=== undefined) {
  const err = new Error("unexpectedly undefined local import 'writeViaStream$1', was 'writeViaStream' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { readViaStream } = stdin;

if (readViaStream=== undefined) {
  const err = new Error("unexpectedly undefined local import 'readViaStream', was 'readViaStream' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { writeViaStream } = stdout;

if (writeViaStream=== undefined) {
  const err = new Error("unexpectedly undefined local import 'writeViaStream', was 'writeViaStream' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { TerminalInput } = terminalInput;

if (TerminalInput=== undefined) {
  const err = new Error("unexpectedly undefined local import 'TerminalInput', was 'TerminalInput' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { TerminalOutput } = terminalOutput;

if (TerminalOutput=== undefined) {
  const err = new Error("unexpectedly undefined local import 'TerminalOutput', was 'TerminalOutput' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { getTerminalStderr } = terminalStderr;

if (getTerminalStderr=== undefined) {
  const err = new Error("unexpectedly undefined local import 'getTerminalStderr', was 'getTerminalStderr' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { getTerminalStdin } = terminalStdin;

if (getTerminalStdin=== undefined) {
  const err = new Error("unexpectedly undefined local import 'getTerminalStdin', was 'getTerminalStdin' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { getTerminalStdout } = terminalStdout;

if (getTerminalStdout=== undefined) {
  const err = new Error("unexpectedly undefined local import 'getTerminalStdout', was 'getTerminalStdout' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { now,
  waitFor,
  waitUntil } = monotonicClock;

if (now=== undefined) {
  const err = new Error("unexpectedly undefined local import 'now', was 'now' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}


if (waitFor=== undefined) {
  const err = new Error("unexpectedly undefined local import 'waitFor', was 'waitFor' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}


if (waitUntil=== undefined) {
  const err = new Error("unexpectedly undefined local import 'waitUntil', was 'waitUntil' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { now: now$1 } = systemClock;

if (now$1=== undefined) {
  const err = new Error("unexpectedly undefined local import 'now$1', was 'now' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { getDirectories } = preopens;

if (getDirectories=== undefined) {
  const err = new Error("unexpectedly undefined local import 'getDirectories', was 'getDirectories' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { Descriptor } = types;

if (Descriptor=== undefined) {
  const err = new Error("unexpectedly undefined local import 'Descriptor', was 'Descriptor' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { send } = client;

if (send=== undefined) {
  const err = new Error("unexpectedly undefined local import 'send', was 'send' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { Fields,
  Request,
  RequestOptions,
  Response } = types$1;

if (Fields=== undefined) {
  const err = new Error("unexpectedly undefined local import 'Fields', was 'Fields' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}


if (Request=== undefined) {
  const err = new Error("unexpectedly undefined local import 'Request', was 'Request' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}


if (RequestOptions=== undefined) {
  const err = new Error("unexpectedly undefined local import 'RequestOptions', was 'RequestOptions' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}


if (Response=== undefined) {
  const err = new Error("unexpectedly undefined local import 'Response', was 'Response' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { getInsecureSeed } = insecureSeed;

if (getInsecureSeed=== undefined) {
  const err = new Error("unexpectedly undefined local import 'getInsecureSeed', was 'getInsecureSeed' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

const { getRandomBytes,
  getRandomU64 } = random;

if (getRandomBytes=== undefined) {
  const err = new Error("unexpectedly undefined local import 'getRandomBytes', was 'getRandomBytes' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}


if (getRandomU64=== undefined) {
  const err = new Error("unexpectedly undefined local import 'getRandomU64', was 'getRandomU64' available at instantiation?");
  console.error("ERROR:", err.toString());
  throw err;
}

if (typeof WebAssembly === 'undefined' || typeof WebAssembly.Suspending !== 'function' || typeof WebAssembly.promising !== 'function') throw new Error("WebAssembly JSPI is required for component-lower-import[52] (WebAssembly.Suspending and WebAssembly.promising)");

const emptyFunc = () => {};

let dv = new DataView(new ArrayBuffer());
const dataView = mem => dv.buffer === mem.buffer ? dv : dv = new DataView(mem.buffer);

function _maybeSyncGenerator(genFn) {
  return function (...args) {
    const gen = genFn.apply(this, args);
    const step = (method, value) => {
      while (true) {
        const { value: yielded, done } = gen[method](value);
        if (done) { return yielded; }
        if (yielded === null ||
        (typeof yielded !== 'object' && typeof yielded !== 'function') ||
        typeof yielded.then !== 'function') {
          method = 'next';
          value = yielded;
          continue;
        }
        return Promise.resolve(yielded).then(
        res => step('next', res),
        err => step('throw', err),
        );
      }
    };
    return step('next', undefined);
  };
}

function toInt64(val) {
  const converted = BigInt(val)
  
  return BigInt.asIntN(64, converted);
}


function toUint64(val) {
  const converted = BigInt(val)
  
  return BigInt.asUintN(64, converted);
}


function toInt32(val) {
  
  return val >> 0;
}


function toUint16(val) {
  
  val >>>= 0;
  val %= 2 ** 16;
  return val;
}


function toUint32(val) {
  
  return val >>> 0;
}


function toUint8(val) {
  
  val >>>= 0;
  val %= 2 ** 8;
  return val;
}


function _isValidNumericPrimitive(ty, v) {
  if (v === undefined || v === null) { return false; }
  switch (ty) {
    case 'bool':
    return v === 0 || v === 1;
    break;
    case 'u8':
    return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 255;
    break;
    case 's8':
    return typeof v === 'number' && Number.isInteger(v) && v >= -128 && v <= 127;
    break;
    case 'u16':
    return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 65535;
    break;
    case 's16':
    return typeof v === 'number' && Number.isInteger(v) && v >= -32768 && v <= 32767;
    case 'u32':
    return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 4_294_967_295;
    case 's32':
    return typeof v === 'number' && Number.isInteger(v) && v >= -2_147_483_648 && v <= 2_147_483_647;
    case 'u64':
    return typeof v === 'bigint' && v >= 0 && v <= 18_446_744_073_709_551_615n;
    case 's64':
    return typeof v === 'bigint' && v >= -9223372036854775808n && v <= 9223372036854775807n;
    break;
    case 'f32':
    case 'f64': return typeof v === 'number';
    default:
    return false;
  }
  return true;
}

function _requireValidNumericPrimitive(ty, v) {
  if (v === undefined  || v === null || !_isValidNumericPrimitive(ty, v)) {
    throw new TypeError(`invalid ${ty} value [${v}]`);
  }
  return true;
}
const utf16Decoder = new TextDecoder('utf-16', { fatal: true, ignoreBOM: true });

const isLE = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;

function _utf16AllocateAndEncode(str, realloc, memory) {
  if (typeof str !== 'string') {
    throw new TypeError('expected a string, received [' + typeof str + ']');
  }
  const len = str.length;
  const ptr = realloc(0, 0, 2, len * 2);
  const out = new Uint16Array(memory.buffer, ptr, len);
  const put = isLE
  ? (i, ch) => { out[i] = ch; }
  : (i, ch) => { out[i] = (ch & 0xff) << 8 | ch >>> 8; };
  for (let i = 0; i < len; i++) {
    let ch = str.charCodeAt(i);
    if ((ch & 0xf800) === 0xd800) {
      if (ch < 0xdc00 && i + 1 < len && (str.charCodeAt(i + 1) & 0xfc00) === 0xdc00) {
        put(i++, ch);
        ch = str.charCodeAt(i);
      } else {
        // Unpaired surrogates are replaced, as when converting to a `USVString`
        ch = 0xfffd;
      }
    }
    put(i, ch);
  }
  return { ptr, len };
}


function _compactUtf16Decode(memory, ptr, taggedLength) {
  ptr >>>= 0;
  taggedLength >>>= 0;
  if (ptr % 2 !== 0) { throw new RangeError('unaligned compact UTF-16 string'); }
  if (taggedLength & 0x80000000) {
    return utf16Decoder.decode(new Uint8Array(memory.buffer, ptr, (taggedLength & 0x7fffffff) * 2));
  }
  const bytes = new Uint8Array(memory.buffer, ptr, taggedLength);
  let value = '';
  // TextDecoder('latin1') uses Windows-1252, which changes
  // bytes 0x80..0x9f. The ABI maps every byte directly.
  for (let i = 0; i < bytes.length; i += 0x8000) {
    value += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return value;
}


function _compactUtf16AllocateAndEncode(str, realloc, memory) {
  if (typeof str !== 'string') { throw new TypeError('expected a string'); }
  if (str.length >= 0x80000000) { throw new RangeError('compact UTF-16 string is too long'); }
  for (let i = 0; i < str.length; i++) {
    if (str.charCodeAt(i) > 0xff) {
      const encoded = _utf16AllocateAndEncode(str, realloc, memory);
      return { ...encoded, len: (encoded.len | 0x80000000) >>> 0 };
    }
  }
  const ptr = realloc(0, 0, 2, str.length) >>> 0;
  if (ptr % 2 !== 0) { throw new RangeError('unaligned compact UTF-16 allocation'); }
  const bytes = new Uint8Array(memory.buffer, ptr, str.length);
  for (let i = 0; i < str.length; i++) { bytes[i] = str.charCodeAt(i); }
  return { ptr, len: str.length };
}

const TEXT_DECODER_UTF8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
const TEXT_ENCODER_UTF8 = new TextEncoder();

function _utf8AllocateAndEncode(s, realloc, memory) {
  if (typeof s !== 'string') {
    throw new TypeError('expected a string, received [' + typeof s + ']');
  }
  if (s.length === 0) { return { ptr: 1, len: 0 }; }
  // Compute the exact allocation size up front. Some older preview1
  // adapters only support an initial allocation, not a subsequent shrink.
  let len = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i);
    if (ch < 0x80) { len += 1; }
    else if (ch < 0x800) { len += 2; }
    else if (ch >= 0xd800 && ch <= 0xdbff &&
    i + 1 < s.length &&
    (s.charCodeAt(i + 1) & 0xfc00) === 0xdc00) {
      len += 4;
      i++;
    } else { len += 3; }
  }
  const ptr = realloc(0, 0, 1, len);
  const out = new Uint8Array(memory.buffer, ptr, len);
  let { read, written } = TEXT_ENCODER_UTF8.encodeInto(s, out);
  if (read !== s.length || written !== len) {
    // An encoder may stop before the end although the allocation has
    // room: Node.js 26.13 leaves out a final character in U+0400 to
    // U+07FF of a string longer than 32 code units. Encode the rest
    // here, measuring scalars the same way as the sizing loop above.
    const failure = 'failed to encode whole string';
    if (read >>> 0 !== read || read > s.length ||
    written >>> 0 !== written || written > len) {
      throw new Error(failure);
    }
    // Resuming inside a surrogate pair would encode its second half
    // as a lone surrogate.
    if (read > 0 && (s.charCodeAt(read - 1) & 0xfc00) === 0xd800 &&
    (s.charCodeAt(read) & 0xfc00) === 0xdc00) {
      throw new Error(failure);
    }
    for (let i = read; i < s.length; i++) {
      let scalar = s.charCodeAt(i);
      let size = 3;
      if (scalar < 0x80) { size = 1; }
      else if (scalar < 0x800) { size = 2; }
      else if ((scalar & 0xf800) === 0xd800) {
        const next = s.charCodeAt(i + 1);
        if (scalar < 0xdc00 && (next & 0xfc00) === 0xdc00) {
          scalar = 0x10000 + ((scalar - 0xd800) << 10) + (next - 0xdc00);
          size = 4;
          i++;
        } else {
          // A lone surrogate encodes as U+FFFD, as TextEncoder does.
          scalar = 0xfffd;
        }
      }
      if (written + size > len) { throw new Error(failure); }
      
      // Write the lead byte, then six bits of the scalar in each
      // continuation byte.
      if (size === 1) {
        out[written++] = scalar;
        continue;
      }
      if (size === 2) {
        out[written++] = 0xc0 | (scalar >> 6);
      } else if (size === 3) {
        out[written++] = 0xe0 | (scalar >> 12);
      } else {
        out[written++] = 0xf0 | (scalar >> 18);
        out[written++] = 0x80 | ((scalar >> 12) & 0x3f);
      }
      if (size > 2) { out[written++] = 0x80 | ((scalar >> 6) & 0x3f); }
      out[written++] = 0x80 | (scalar & 0x3f);
    }
    if (written !== len) { throw new Error(failure); }
  }
  return { ptr, len };
}


async function _utf8AllocateAndEncodeAsync(s, realloc, memory) {
  if (typeof s !== 'string') {
    throw new TypeError('expected a string, received [' + typeof s + ']');
  }
  if (s.length === 0) { return { ptr: 1, len: 0 }; }
  // Compute the exact allocation size up front. Some older preview1
  // adapters only support an initial allocation, not a subsequent shrink.
  let len = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i);
    if (ch < 0x80) { len += 1; }
    else if (ch < 0x800) { len += 2; }
    else if (ch >= 0xd800 && ch <= 0xdbff &&
    i + 1 < s.length &&
    (s.charCodeAt(i + 1) & 0xfc00) === 0xdc00) {
      len += 4;
      i++;
    } else { len += 3; }
  }
  const ptr = await realloc(0, 0, 1, len);
  const out = new Uint8Array(memory.buffer, ptr, len);
  let { read, written } = TEXT_ENCODER_UTF8.encodeInto(s, out);
  if (read !== s.length || written !== len) {
    // An encoder may stop before the end although the allocation has
    // room: Node.js 26.13 leaves out a final character in U+0400 to
    // U+07FF of a string longer than 32 code units. Encode the rest
    // here, measuring scalars the same way as the sizing loop above.
    const failure = 'failed to encode whole string';
    if (read >>> 0 !== read || read > s.length ||
    written >>> 0 !== written || written > len) {
      throw new Error(failure);
    }
    // Resuming inside a surrogate pair would encode its second half
    // as a lone surrogate.
    if (read > 0 && (s.charCodeAt(read - 1) & 0xfc00) === 0xd800 &&
    (s.charCodeAt(read) & 0xfc00) === 0xdc00) {
      throw new Error(failure);
    }
    for (let i = read; i < s.length; i++) {
      let scalar = s.charCodeAt(i);
      let size = 3;
      if (scalar < 0x80) { size = 1; }
      else if (scalar < 0x800) { size = 2; }
      else if ((scalar & 0xf800) === 0xd800) {
        const next = s.charCodeAt(i + 1);
        if (scalar < 0xdc00 && (next & 0xfc00) === 0xdc00) {
          scalar = 0x10000 + ((scalar - 0xd800) << 10) + (next - 0xdc00);
          size = 4;
          i++;
        } else {
          // A lone surrogate encodes as U+FFFD, as TextEncoder does.
          scalar = 0xfffd;
        }
      }
      if (written + size > len) { throw new Error(failure); }
      
      // Write the lead byte, then six bits of the scalar in each
      // continuation byte.
      if (size === 1) {
        out[written++] = scalar;
        continue;
      }
      if (size === 2) {
        out[written++] = 0xc0 | (scalar >> 6);
      } else if (size === 3) {
        out[written++] = 0xe0 | (scalar >> 12);
      } else {
        out[written++] = 0xf0 | (scalar >> 18);
        out[written++] = 0x80 | ((scalar >> 12) & 0x3f);
      }
      if (size > 2) { out[written++] = 0x80 | ((scalar >> 6) & 0x3f); }
      out[written++] = 0x80 | (scalar & 0x3f);
    }
    if (written !== len) { throw new Error(failure); }
  }
  return { ptr, len };
}

const T_FLAG = 1 << 30;
const T_OWN = 2 ** 32;
const HANDLE_INDEX_SPACES = new Map();
const WebAssemblyRuntimeError = WebAssembly.RuntimeError;

function getHandleIndexSpace(key) {
  let space = HANDLE_INDEX_SPACES.get(key);
  if (space === undefined) {
    // One index space per component instance (Canonical ABI
    // `inst.handles`): resource handles, waitables, waitable sets and
    // error contexts share it. Freed indices are reused LIFO, as
    // `Table.add` does. Index 0 is never a handle.
    space = {
      next: 1,
      free: [],
      alloc() {
        if (this.free.length > 0) { return this.free.pop(); }
        // (Canonical ABI `Table.add` traps past `Table.MAX_LENGTH`)
        if (this.next > 2 ** 28 - 1) { throw new WebAssemblyRuntimeError('handle table full'); }
        return this.next++;
      },
      release(idx) { this.free.push(idx); },
    };
    HANDLE_INDEX_SPACES.set(key, space);
  }
  return space;
}


function rscTableCreateOwn(table, rep) {
  // Reps are u32: one from a core function arrives as a signed i32
  rep >>>= 0;
  table._createdReps.add(rep);
  const handle = getHandleIndexSpace(table._componentIdx ?? table).alloc();
  table[handle * 2] = 0;
  table[handle * 2 + 1] = rep + T_OWN;
  return handle;
}


function rscTableGet(table, handle) {
  const scope = table[handle * 2];
  const val = table[handle * 2 + 1];
  const own = val >= T_OWN;
  const rep = own ? val - T_OWN: val;
  // (a freed or never allocated index has no entry in this table: its
  // index may belong to another handle kind of the instance; `handle << 1`
  // would wrap at 2 ** 31 and alias a live entry)
  // Zero reps are valid; freed entries are identified by the scope flag.
  if (val === undefined || (scope & T_FLAG) !== 0) {
    const owner = table._resourcePeers?.find(peer =>
    peer[handle * 2 + 1] !== undefined && (peer[handle * 2] & T_FLAG) === 0);
    if (owner) {
      throw new WebAssemblyRuntimeError(`handle index ${handle} used with the wrong type, expected ${table._resourceKind} but found a different ${owner._resourceKind}`);
    }
    throw new WebAssemblyRuntimeError(`unknown handle index ${handle >>> 0}`);
  }
  return { rep, scope, own };
}

const RESOURCE_SCOPE_TASKS = new Map();

function rscTableRemove(table, handle, requireOwn = false) {
  const scope = table[handle * 2];
  const val = table[handle * 2 + 1];
  const own = val >= T_OWN;
  const rep = own ? val - T_OWN: val;
  // A borrowed entry can store zero without being freed.
  if (val === undefined || (scope & T_FLAG) !== 0) {
    const owner = table._resourcePeers?.find(peer =>
    peer[handle * 2 + 1] !== undefined && (peer[handle * 2] & T_FLAG) === 0);
    if (owner) {
      throw new WebAssemblyRuntimeError(`handle index ${handle} used with the wrong type, expected ${table._resourceKind} but found a different ${owner._resourceKind}`);
    }
    throw new WebAssemblyRuntimeError(`unknown handle index ${handle >>> 0}`);
  }
  if (requireOwn && !own) {
    throw new WebAssemblyRuntimeError('cannot lift a borrow handle as own');
  }
  if (own && scope !== 0) {
    throw new WebAssemblyRuntimeError('cannot remove owned resource while borrowed');
  }
  const borrowTask = own ? undefined : RESOURCE_SCOPE_TASKS.get(scope);
  // Mark the slot freed and give its index back to the instance's space.
  table[handle * 2] = T_FLAG;
  table[handle * 2 + 1] = 0;
  // Stop tracking the rep once its own handle is gone, so `_createdReps` does not grow.
  if (own) {
    table._createdReps?.delete(rep);
  }
  getHandleIndexSpace(table._componentIdx ?? table).release(handle);
  borrowTask?.removeBorrowedHandle();
  return { rep, scope, own };
}

let RESOURCE_SCOPE_ID = 0;

let curResourceBorrows = [];
const ASYNC_TASKS_BY_COMPONENT_IDX = new Map();
const ASYNC_CURRENT_TASK_IDS = [];
const ASYNC_CURRENT_COMPONENT_IDXS = [];
const STORE_TRAP = { error: null, stopped: false, resourceTables: [], stopWaiters: new Set(), disposed: new WeakSet(), onTrap: null, trapsReported: new WeakSet() };
const STORE_ASYNC_STATE = { deadlockCheck: null, pendingHostOperations: 0, hostOperationsByComponent: null, idleWaiters: new Set(), syncCalls: [], heldResumptions: [] };

function _isIdle() {
  if (STORE_TRAP.error !== null) { return true; }
  for (const [componentIdx, metas] of ASYNC_TASKS_BY_COMPONENT_IDX) {
    if (componentIdx !== -1 && metas.length > 0) { return false; }
  }
  return true;
}
function _checkIdle() {
  
  if (STORE_ASYNC_STATE.idleWaiters.size === 0 || !_isIdle()) { return; }
  const waiters = [...STORE_ASYNC_STATE.idleWaiters];
  STORE_ASYNC_STATE.idleWaiters.clear();
  for (const resolve of waiters) { resolve(); }
}
const _debugLog = (globalThis?.process?.env?.JCO_DEBUG) ? (message, ...args) => console.debug(message, ...args) : () => {};
function clearCurrentThread(componentIdx, taskID, opts = {}) {
  _debugLog('[clearCurrentThread()] args', { componentIdx, taskID });
  
  if (componentIdx === undefined || componentIdx === null) {
    throw new Error('missing/invalid component instance index while ending current task');
  }
  
  const tasks = ASYNC_TASKS_BY_COMPONENT_IDX.get(componentIdx);
  if (!tasks || !Array.isArray(tasks)) {
    throw new Error('missing/invalid tasks for component instance while ending task');
  }
  if (tasks.length == 0) {
    throw new Error(`no current tasks for component instance [${componentIdx}] while ending task`);
  }
  
  const taskIdx = taskID === undefined
  ? tasks.length - 1
  : tasks.findIndex(meta => meta.id === taskID);
  if (taskIdx === -1) { return; }
  
  const taskMeta = tasks[taskIdx];
  if (!opts.preserveTask) {
    tasks.splice(taskIdx, 1);
    _checkIdle();
  }
  const globalTaskIdx = ASYNC_CURRENT_TASK_IDS.lastIndexOf(taskMeta.id);
  if (globalTaskIdx !== -1) {
    ASYNC_CURRENT_TASK_IDS.splice(globalTaskIdx, 1);
    ASYNC_CURRENT_COMPONENT_IDXS.splice(globalTaskIdx, 1);
  }
  return taskMeta.task;
}
const ASYNC_STATE = new Map();

function promiseWithResolvers() {
  if (Promise.withResolvers) {
    return Promise.withResolvers();
  } else {
    let resolve;
    let reject;
    const promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  }
}

class Waitable {
  #componentIdx;
  
  #pendingEventFn = null;
  
  #promise;
  #resolve;
  #reject;
  
  #waitableSet = null;
  
  #hasSyncWaiter = false;
  
  #idx = null; // to component-global waitables
  
  target;
  
  constructor(args) {
    const { componentIdx, target } = args;
    this.#componentIdx = componentIdx;
    this.target = args.target;
    this.#resetPromise();
  }
  
  componentIdx() { return this.#componentIdx; }
  isInSet() { return this.#waitableSet !== null; }
  
  // Whether a synchronous built-in is blocked waiting on this waitable.
  hasSyncWaiter() { return this.#hasSyncWaiter; }
  setSyncWaiter(value) { this.#hasSyncWaiter = value; }
  
  idx() { return this.#idx; }
  setIdx(idx) {
    if (idx === 0) { throw new Error("waitable idx cannot be zero"); }
    this.#idx = idx;
  }
  
  setTarget(tgt) { this.target = tgt; }
  
  #resetPromise() {
    const { promise, resolve, reject } = promiseWithResolvers()
    this.#promise = promise;
    this.#resolve = resolve;
    this.#reject = reject;
  }
  
  resolve() { this.#resolve(); }
  reject(err) { this.#reject(err); }
  promise() { return this.#promise; }
  
  hasPendingEvent() {
    // _debugLog('[Waitable#hasPendingEvent()]', {
      //     componentIdx: this.#componentIdx,
      //     waitable: this,
      //     waitableSet: this.#waitableSet,
      //     hasPendingEvent: this.#pendingEventFn !== null,
      // });
      return this.#pendingEventFn !== null;
    }
    
    setPendingEvent(fn) {
      _debugLog('[Waitable#setPendingEvent()] args', {
        waitable: this,
        inSet: this.#waitableSet,
      });
      this.#pendingEventFn = fn;
    }
    
    getPendingEvent() {
      _debugLog('[Waitable#getPendingEvent()] args', {
        waitable: this,
        inSet: this.#waitableSet,
        hasPendingEvent: this.#pendingEventFn !== null,
      });
      if (this.#pendingEventFn === null) { return null; }
      const eventFn = this.#pendingEventFn;
      this.#pendingEventFn = null;
      const e = eventFn();
      this.#resetPromise();
      return e;
    }
    
    join(waitableSet) {
      _debugLog('[Waitable#join()] args', {
        waitable: this,
        waitableSet: waitableSet,
        isRemoval: waitableSet === null,
      });
      
      if (waitableSet === undefined) {
        throw new TypeError('waitable set must be not be undefined');
      }
      
      if (this.#waitableSet) {
        this.#waitableSet.removeWaitable(this);
      }
      
      this.#waitableSet = waitableSet;
      
      if (waitableSet) {
        this.#waitableSet.addWaitable(this);
      }
    }
    
    drop() {
      _debugLog('[Waitable#drop()] args', {
        componentIdx: this.#componentIdx,
        waitable: this,
      });
      this.join(null);
    }
    
    async waitForPendingEvent(args) {
      const { cstate } = args;
      if (!cstate) { throw new TypeError('missing component state'); }
      
      if (this.#waitableSet !== null || this.#hasSyncWaiter) {
        throw new Error("waitable is already in a set/has a sync waiter");
      }
      this.#hasSyncWaiter = true;
      try {
        await cstate.waitUntil({
          cancellable: false,
          readyFn: () => this.hasPendingEvent(),
        });
      } finally {
        this.#hasSyncWaiter = false;
      }
    }
    
  }
  const INSTANCE_FLAGS = new Map();
  
  const CORE_TRAP_MESSAGES = new Map([
  ['unreachable', "wasm trap: wasm `unreachable` instruction executed"],
  ['memory access out of bounds', "wasm trap: out of bounds memory access"],
  ['divide by zero', "wasm trap: integer divide by zero"],
  ['remainder by zero', "wasm trap: integer divide by zero"],
  ['divide result unrepresentable', "wasm trap: integer overflow"],
  ['float unrepresentable in integer range', "wasm trap: invalid conversion to integer"],
  ['table index is out of bounds', "wasm trap: undefined element: out of bounds table access"],
  ['function signature mismatch', "wasm trap: indirect call type mismatch"],
  ['call stack exhausted', "wasm trap: call stack exhausted"],
  ]);
  function _normalizeCoreTrap(err) {
    if (!(err instanceof WebAssemblyRuntimeError)) { return err; }
    const message = CORE_TRAP_MESSAGES.get(err.message);
    if (message !== undefined) { err.message = message; }
    return err;
  }
  
  function _reportTrap(err) {
    // Stopping an instance goes through the same path as a trap
    if (STORE_TRAP.onTrap === null || STORE_TRAP.stopped) { return; }
    if (!(err instanceof WebAssemblyRuntimeError) || STORE_TRAP.trapsReported.has(err)) { return; }
    STORE_TRAP.trapsReported.add(err);
    err = _normalizeCoreTrap(err);
    // Not the runtime's to handle, whose own unwinding is under way
    try { STORE_TRAP.onTrap(err); } catch (e) { queueMicrotask(() => { throw e; }); }
  }
  
  // Trap a call of a non-async-typed function that can no longer go on.
  //
  // In the Canonical ABI (`canon_lift`, `not ft.async_`), whenever a thread of
  // such a call blocks or exits without switching to another thread, the call
  // resumes a ready thread of its instance, and traps if there is none. The
  // decision is taken where the thread blocks, so this runs as each thread
  // within the call blocks or exits, and when the deadlock check runs.
  //
  // The call goes on while a thread of its instance is ready; while a stack
  // within the call has not blocked (it is running, about to resume, or in a
  // host call, where the host is still running on it); or while host work its
  // instance started is pending, which may make one of its threads ready.
  // Threads of other instances are never candidates.
  function _checkSyncCallBlocked() {
    if (STORE_TRAP.error !== null || STORE_TRAP.stopped) { return false; }
    const call = STORE_ASYNC_STATE.syncCalls.at(-1);
    if (call === undefined || call.task.isResolvedState() || call.task.isRejected()) { return false; }
    const hostOperations = STORE_ASYNC_STATE.hostOperationsByComponent;
    // (host work of an unknown instance may be the call's)
    if (hostOperations?.has(call.componentIdx) || hostOperations?.has(-1)) {
      return false;
    }
    for (const state of ASYNC_STATE.values()) {
      if (state.componentIdx() === call.componentIdx && state.hasSyncCallCandidate()) { return false; }
      if (state.hasRunningStackWithin(call)) { return false; }
    }
    _trapBlockedStore(call);
    return true;
  }
  
  // Trap the store because it cannot make progress, failing every unresolved
  // task that waits. `syncCall` is the call of a non-async-typed function that
  // blocked, when that is why the store cannot make progress.
  function _trapBlockedStore(syncCall) {
    const suspendedTasks = new Set();
    for (const state of ASYNC_STATE.values()) {
      for (const meta of state.suspendedTaskMetas()) {
        suspendedTasks.add(meta.task);
      }
    }
    
    const unresolvedRoots = new Set();
    for (const task of suspendedTasks) {
      const root = task.getRootTask();
      if (!root.isResolvedState()) { unresolvedRoots.add(root); }
    }
    // A task whose threads have all exited unresolved is not pending work:
    // it can never run again. Whoever waits on it is blocked for good.
    const exitedTasks = new Set();
    for (const state of ASYNC_STATE.values()) {
      for (const task of state.unresolvedExitedTasks()) {
        exitedTasks.add(task);
        unresolvedRoots.add(task.getRootTask());
      }
    }
    
    // With a call of a non-async-typed function in progress, nothing but
    // its instance's threads may run until it returns, so running out of
    // ready threads is that call blocking with none to switch to (Canonical
    // ABI `canon_lift`), rather than a deadlock of the event loop.
    if (syncCall !== undefined) {
      unresolvedRoots.add(syncCall.task.getRootTask());
    }
    if (unresolvedRoots.size === 0) { return; }
    
    const err = new WebAssemblyRuntimeError(
    syncCall === undefined
    ? 'wasm trap: deadlock detected: event loop cannot make further progress'
    : 'cannot block a synchronous task before returning'
    );
    // Which tasks were waiting, and on whose behalf. The message stays
    // exactly what the Canonical ABI calls for, so this rides alongside
    // it: a deadlock reported from a real program is otherwise a bare
    // sentence, and the state that produced it is gone by the time
    // anyone reads the failure.
    const describeTask = (task) => ({
      taskID: task.id(),
      componentIdx: task.componentIdx(),
      state: task.taskState(),
      rootTaskID: task.getRootTask().id(),
    });
    err.deadlockDetail = {
      pendingHostOperations: STORE_ASYNC_STATE.pendingHostOperations,
      suspendedTasks: [...suspendedTasks].map(describeTask),
      // (a task whose threads all exited unresolved is often what the
      // others wait on)
      exitedTasks: [...exitedTasks].map(describeTask),
      unresolvedRootTaskIDs: [...unresolvedRoots].map((root) => root.id()),
    };
    STORE_TRAP.error = err;
    for (const root of unresolvedRoots) {
      root.setErrored(err);
      root.reject(err);
    }
    // Exited tasks are rejected too: a synchronous caller waits on the
    // callee task itself, not on its own root.
    for (const task of [...suspendedTasks, ...exitedTasks]) {
      if (!task.isResolvedState() && unresolvedRoots.has(task.getRootTask())) {
        task.setErrored(err);
        task.reject(err);
      }
    }
    // A deadlock is a trap of the whole store: no instance may be entered again.
    for (const state of ASYNC_STATE.values()) { state.markTrapped(err); }
    for (const state of ASYNC_STATE.values()) {
      state.abandonLockWaiters();
      state.abandonEntrySlotWaiters();
    }
    for (const state of ASYNC_STATE.values()) { state.runTickLoop(); }
  }
  
  function _checkForDeadlock() {
    if (STORE_ASYNC_STATE.deadlockCheck !== null || STORE_TRAP.error !== null) { return; }
    STORE_ASYNC_STATE.deadlockCheck = setTimeout(() => {
      STORE_ASYNC_STATE.deadlockCheck = null;
      if (STORE_TRAP.error !== null) { return; }
      // A call of a non-async-typed function decides for itself whether it
      // can go on: host work of the instances it holds back cannot help it.
      const syncCall = STORE_ASYNC_STATE.syncCalls.at(-1);
      if (syncCall !== undefined && !syncCall.task.isResolvedState() && !syncCall.task.isRejected()) {
        _checkSyncCallBlocked();
        return;
      }
      if (STORE_ASYNC_STATE.pendingHostOperations > 0) { return; }
      for (const state of ASYNC_STATE.values()) {
        if (state.hasPendingSchedulerWork()) {
          state.runTickLoop();
          return;
        }
      }
      _trapBlockedStore(undefined);
    }, 0);
  }
  
  class RepTable {
    // Sentinel marking a freed slot; the freelist link for a freed slot
    // lives in the odd cell. This keeps get()/contains()/remove() on freed
    // reps well-defined (previously they returned/corrupted freelist links).
    static FREE = Symbol('RepTable.free');
    
    #data = [0, null];
    #size = 0;
    #target;
    // An index space shared with the other handle kinds of a component
    // instance (see `getHandleIndexSpace`); without one, this table keeps
    // its own free list.
    #space = null;
    
    constructor(args) {
      this.target = args?.target;
      this.#space = args?.space ?? null;
    }
    
    data() { return this.#data; }
    
    // Slot of `rep` in `#data`, or -1 if `rep` is outside the table (Canonical
    // ABI `Table.get`, `Table.MAX_LENGTH`). `rep << 1` would wrap at 2 ** 31
    // and alias a live entry.
    #slot(rep) {
      if (!Number.isInteger(rep) || rep <= 0 || rep > 2 ** 28 - 1) { return -1; }
      const idx = rep * 2;
      return idx < this.#data.length ? idx : -1;
    }
    
    insert(val) {
      if (this.#space !== null) {
        const rep = this.#space.alloc();
        this.#data[rep * 2] = val;
        this.#data[rep * 2 + 1] = null;
        this.#size += 1;
        return rep;
      }
      _debugLog('[RepTable#insert()] args', { val, target: this.target });
      const freeIdx = this.#data[0];
      if (freeIdx === 0) {
        // (Canonical ABI `Table.add`)
        const rep = this.#data.length >> 1;
        if (rep > 2 ** 28 - 1) { throw new WebAssemblyRuntimeError('handle table full'); }
        this.#data.push(val);
        this.#data.push(null);
        _debugLog('[RepTable#insert()] inserted', { val, target: this.target, rep });
        this.#size += 1;
        return rep;
      }
      const placementIdx = freeIdx * 2;
      if (this.#data[placementIdx] !== RepTable.FREE) {
        throw new Error('corrupt rep table freelist: head does not point at a freed slot');
      }
      this.#data[0] = this.#data[placementIdx + 1];
      this.#data[placementIdx] = val;
      this.#data[placementIdx + 1] = null;
      _debugLog('[RepTable#insert()] inserted', { val, target: this.target, rep: freeIdx });
      this.#size += 1;
      return freeIdx;
    }
    
    get(rep) {
      _debugLog('[RepTable#get()] args', { rep, target: this.target });
      if (rep === 0) { throw new WebAssemblyRuntimeError('invalid resource rep during get, (cannot be 0)'); }
      
      const baseIdx = this.#slot(rep);
      if (baseIdx < 0) { return undefined; }
      const val = this.#data[baseIdx];
      if (val === RepTable.FREE) { return undefined; }
      return val;
    }
    
    contains(rep) {
      _debugLog('[RepTable#contains()] args', { rep, target: this.target });
      if (rep === 0) { throw new WebAssemblyRuntimeError('invalid resource rep during contains, (cannot be 0)'); }
      
      const baseIdx = this.#slot(rep);
      if (baseIdx < 0) { return false; }
      const val = this.#data[baseIdx];
      return val !== RepTable.FREE && !!val;
    }
    
    remove(rep) {
      _debugLog('[RepTable#remove()] args', { rep, target: this.target });
      if (rep === 0) { throw new WebAssemblyRuntimeError('invalid resource rep during remove, (cannot be 0)'); }
      const baseIdx = this.#slot(rep);
      if (baseIdx < 0) {
        throw new WebAssemblyRuntimeError(`unknown handle index ${rep >>> 0}`);
      }
      if (this.#space !== null) {
        const val = this.#data[baseIdx];
        if (val === undefined || val === RepTable.FREE) {
          throw new WebAssemblyRuntimeError(`unknown handle index ${rep >>> 0}`);
        }
        this.#data[baseIdx] = RepTable.FREE;
        this.#data[baseIdx + 1] = null;
        this.#size -= 1;
        this.#space.release(rep);
        return val;
      }
      const val = this.#data[baseIdx];
      if (val === RepTable.FREE) {
        throw new WebAssemblyRuntimeError(`double removal of rep [${rep >>> 0}] (already freed)`);
      }
      
      this.#data[baseIdx] = RepTable.FREE;
      this.#data[baseIdx + 1] = this.#data[0];
      this.#data[0] = rep;
      this.#size -= 1;
      
      return val;
    }
    
    size() { return this.#size; }
    
    clear() {
      _debugLog('[RepTable#clear()] args', { target: this.target });
      if (this.#space) {
        for (let rep = 1; rep < this.#data.length / 2; rep++) {
          if (this.#data[rep * 2 + 1] === null && this.#data[rep * 2] !== RepTable.FREE) {
            this.#space.release(rep);
          }
        }
      }
      this.#size = 0;
      this.#data = [0, null];
    }
  }
  
  class ComponentAsyncState {
    static EVENT_HANDLER_EVENTS = [ 'backpressure-change' ];
    
    static TickResult = {
      // no suspended tasks remain
      DONE: 'done',
      // a suspended task was resumed (more may be ready)
      RESUMED: 'resumed',
      // suspended tasks remain but none were ready
      IDLE: 'idle',
    };
    
    #componentIdx;
    #callingAsyncImport = false;
    #syncImportWait;
    #lockHolderTaskID = null;
    #lockWaiters = [];
    #numWaitingToEnter = 0;
    #enteringTaskID = null;
    #entrySlotWaiters = [];
    #entrySlotOfferedTo = null;
    #lockHandoffScheduled = false;
    #pendingTaskStarts = 0;
    #parkedTasks = new Map();
    // Suspended threads, oldest first (a Map iterates in insertion
    // order, so no separate queue is kept for them).
    #suspendedThreadsByRef = new Map();
    // Tasks whose threads all exited before they resolved.
    #unresolvedExits = new Set();
    #errored = null;
    #trapped = false;
    #trapError = null;
    #backpressure = 0;
    #backpressureWaiters = 0n;
    
    #handlerMap = new Map();
    #nextHandlerID = 0n;
    
    // Cancels the scheduled tick while the tick loop runs.
    #tickLoop = null;
    
    // Runs the callback on the next macrotask, after the current microtasks have
    // drained, as setTimeout(callback, 0) would, but without its minimum delay:
    // Node.js clamps it to 1 ms and browsers to 4 ms once timers nest, which a
    // guest that yields often pays on every yield. Returns a cancel function.
    static #onNextMacrotask(callback) {
      if (typeof setImmediate === 'function') {
        const handle = setImmediate(callback);
        return () => clearImmediate(handle);
      }
      if (typeof MessageChannel === 'function') {
        const channel = new MessageChannel();
        let cancelled = false;
        channel.port1.onmessage = () => {
          channel.port1.close();
          if (!cancelled) { callback(); }
        };
        channel.port2.postMessage(null);
        return () => { cancelled = true; channel.port1.close(); };
      }
      const handle = setTimeout(callback, 0);
      return () => clearTimeout(handle);
    }
    
    static #afterDelay(callback, ms) {
      const handle = setTimeout(callback, ms);
      return () => clearTimeout(handle);
    }
    
    #onExclusiveReleaseHandlers;
    
    #mayLeave = true;
    
    handles;
    subtasks;
    threads;
    
    constructor(args) {
      this.#componentIdx = args.componentIdx;
      this.handles = new RepTable({
        target: `component [${this.#componentIdx}] handles (waitable objects)`,
        space: getHandleIndexSpace(this.#componentIdx),
      });
      this.subtasks = new RepTable({ target: `component [${this.#componentIdx}] subtasks` });
      this.threads = new RepTable({ target: `component [${this.#componentIdx}] threads` });
    };
    
    componentIdx() { return this.#componentIdx; }
    
    get mayLeave() {
      const flags = INSTANCE_FLAGS.get(this.#componentIdx);
      return flags === undefined ? this.#mayLeave : flags.value === 1;
    }
    set mayLeave(value) {
      if (typeof value !== 'boolean') { throw new TypeError('mayLeave must be a boolean'); }
      this.#mayLeave = value;
      const flags = INSTANCE_FLAGS.get(this.#componentIdx);
      if (flags !== undefined) { flags.value = value ? 1 : 0; }
    }
    
    errored() { return this.#errored !== null; }
    setErrored(err) {
      _debugLog('[ComponentAsyncState#setErrored()] component errored', { err, componentIdx: this.#componentIdx });
      if (this.#errored) { return; }
      if (!err) {
        err = new Error('error elswehere (see other component instance error)')
        err.componentIdx = this.#componentIdx;
      }
      this.#errored = err;
    }
    
    markTrapped(err) {
      if (!(err instanceof WebAssemblyRuntimeError)) {
        return false;
      }
      err = _normalizeCoreTrap(err);
      this.#trapped = true;
      if (this.#trapError === null) { this.#trapError = err; }
      _debugLog('[ComponentAsyncState#markTrapped()] component trapped', { err, componentIdx: this.#componentIdx });
      if (STORE_TRAP.error === null) { STORE_TRAP.error = err; }
      _reportTrap(err);
      _checkIdle();
      return true;
    }
    
    isTrapped() { return this.#trapped; }
    // For work that was already under way or queued when the instance
    // trapped: it fails with that trap (nothing runs after a trap).
    throwIfInterrupted() {
      if (STORE_TRAP.stopped) { throw STORE_TRAP.error; }
      if (this.#trapped) {
        throw this.#trapError ?? new WebAssemblyRuntimeError("wasm trap: cannot enter component instance");
      }
    }
    throwIfTrapped() {
      if (STORE_TRAP.stopped) { throw STORE_TRAP.error; }
      if (this.#trapped) {
        throw new WebAssemblyRuntimeError("wasm trap: cannot enter component instance");
      }
    }
    
    callingSyncImport(val) {
      if (val === undefined) { return this.#callingAsyncImport; }
      if (typeof val !== 'boolean') { throw new TypeError('invalid setting for async import'); }
      const prev = this.#callingAsyncImport;
      this.#callingAsyncImport = val;
      if (prev === true && this.#callingAsyncImport === false) {
        this.#notifySyncImportEnd();
      }
    }
    
    #notifySyncImportEnd() {
      const existing = this.#syncImportWait;
      this.#syncImportWait = undefined;
      existing?.resolve();
    }
    
    async waitForSyncImportCallEnd() {
      await (this.#syncImportWait ??= promiseWithResolvers()).promise;
    }
    
    setBackpressure(v) {
      this.#backpressure = v;
      for (const handler of [...(this.#handlerMap.get('backpressure-change') ?? [])]) {
        handler.fn(v);
      }
      return this.#backpressure;
    }
    getBackpressure() { return this.#backpressure; }
    
    incrementBackpressure() {
      const current = this.#backpressure;
      if (current < 0 || current > 2**16) {
        throw new Error(`invalid current backpressure value [${current}]`);
      }
      const newValue = this.getBackpressure() + 1;
      if (newValue >= 2**16) {
        throw new WebAssemblyRuntimeError('backpressure counter overflow');
      }
      return this.setBackpressure(newValue);
    }
    
    decrementBackpressure() {
      const current = this.#backpressure;
      if (current < 0 || current > 2**16) {
        throw new Error(`invalid current backpressure value [${current}]`);
      }
      // Canonical ABI `backpressure.dec`: trap if the counter would go
      // below zero.
      const newValue = current - 1;
      if (newValue < 0) {
        throw new WebAssemblyRuntimeError('backpressure counter underflow');
      }
      return this.setBackpressure(newValue);
    }
    hasBackpressure() { return this.#backpressure > 0; }
    
    waitForBackpressure() {
      if (!this.hasBackpressure()) { return Promise.resolve(null); }
      this.addBackpressureWaiter();
      return new Promise((resolve) => {
        let pending = true;
        const handlerID = this.registerHandler({
          event: 'backpressure-change',
          fn: (bp) => {
            if (bp !== 0 || !pending) { return; }
            pending = false;
            this.removeHandler({ event: 'backpressure-change', handlerID });
            this.removeBackpressureWaiter();
            resolve(null);
          },
        });
      });
    }
    
    registerHandler(args) {
      const { event, fn } = args;
      if (!event) { throw new Error("missing handler event"); }
      if (!fn) { throw new Error("missing handler fn"); }
      
      if (!ComponentAsyncState.EVENT_HANDLER_EVENTS.includes(event)) {
        throw new Error(`unrecognized event handler [${event}]`);
      }
      
      const handlerID = this.#nextHandlerID++;
      let handlers = this.#handlerMap.get(event);
      if (!handlers) {
        handlers = [];
        this.#handlerMap.set(event, handlers)
      }
      
      handlers.push({ id: handlerID, fn, event });
      return handlerID;
    }
    
    removeHandler(args) {
      const { event, handlerID } = args;
      const registeredHandlers = this.#handlerMap.get(event);
      if (!registeredHandlers) { return; }
      const found = registeredHandlers.find(h => h.id === handlerID);
      if (!found) { return; }
      this.#handlerMap.set(event, this.#handlerMap.get(event).filter(h => h.id !== handlerID));
    }
    
    getBackpressureWaiters() { return this.#backpressureWaiters; }
    addBackpressureWaiter() { this.#backpressureWaiters++; }
    removeBackpressureWaiter() {
      this.#backpressureWaiters--;
      if (this.#backpressureWaiters < 0) {
        throw new Error("unexepctedly negative number of backpressure waiters");
      }
    }
    
    // The per-turn mutual-exclusion lock for guest execution in this
    // component instance. Guest turns (callback invocations and
    // sync-lifted bodies) must be atomic per component even across the
    // JSPI suspensions jco introduces for host imports: wit-bindgen's
    // executors publish per-task state in single linear-memory cells
    // (the wasip3-task pointer, context-local storage discipline) that
    // an interleaved turn of the same component corrupts
    //
    // The lock is *owned*: acquisition records the holder task and
    // release is a no-op for anyone else, so a task exiting can no
    // longer drop a hold it does not own (blind acquire/release-any
    // was the previous discipline). Contended acquisition queues
    // FIFO; release hands the lock to the next waiter directly.
    isExclusivelyLocked() { return this.#lockHolderTaskID !== null; }
    exclusivelyLockedBy(taskID) { return this.#lockHolderTaskID === taskID; }
    
    exclusiveLock(taskID) {
      _debugLog('[ComponentAsyncState#exclusiveLock()]', {
        holder: this.#lockHolderTaskID,
        requester: taskID,
        componentIdx: this.#componentIdx,
      });
      if (taskID === undefined || taskID === null) {
        throw new Error('exclusive lock requires the acquiring task id');
      }
      if (this.#lockHolderTaskID !== null) {
        throw new Error(`component [${this.#componentIdx}] exclusive lock held by task [${this.#lockHolderTaskID}], requested by [${taskID}]`);
      }
      this.#lockHolderTaskID = taskID;
    }
    
    // Awaitable acquisition: takes the lock immediately when free,
    // otherwise queues FIFO behind the current holder and earlier
    // waiters. The resolved promise implies ownership.
    acquireExclusiveLock(taskID) {
      if (taskID === undefined || taskID === null) {
        throw new Error('exclusive lock requires the acquiring task id');
      }
      if (this.#lockHolderTaskID === null) {
        this.#lockHolderTaskID = taskID;
        _debugLog('[ComponentAsyncState#acquireExclusiveLock()] acquired', {
          holder: taskID,
          componentIdx: this.#componentIdx,
        });
        return;
      }
      if (this.#lockHolderTaskID === taskID) {
        throw new Error(`task [${taskID}] already holds the lock for component [${this.#componentIdx}]`);
      }
      _debugLog('[ComponentAsyncState#acquireExclusiveLock()] waiting', {
        holder: this.#lockHolderTaskID,
        requester: taskID,
        componentIdx: this.#componentIdx,
        queued: this.#lockWaiters.length,
      });
      return new Promise((resolve) => {
        this.#lockWaiters.push({ taskID, resolve });
      });
    }
    
    // Canonical ABI `num_waiting_to_enter` (`Task.enter_implicit_thread`):
    // while any task waits to enter this instance, a new entry waits at
    // least once, then only for its own condition. A task that may enter
    // is never held behind one that may not.
    numWaitingToEnter() { return this.#numWaitingToEnter; }
    addWaitingToEnter() { this.#numWaitingToEnter++; }
    removeWaitingToEnter() {
      if (this.#numWaitingToEnter === 0) {
        throw new Error('unexpectedly negative number of tasks waiting to enter');
      }
      this.#numWaitingToEnter--;
    }
    
    // The Canonical ABI runs an entered task until it first returns or
    // blocks before anything else enters. A task entered through `enter()`
    // runs only once that resolves, so it holds this slot until its first
    // turn ends, and later entries observe that turn's effects (e.g.
    // backpressure it set).
    hasEnteringTask() { return this.#enteringTaskID !== null; }
    // Whether the slot keeps the given task from entering: another task
    // holds it, or other tasks wait for it ahead of this one.
    entrySlotBusy(taskID) {
      if (this.#enteringTaskID !== null) { return true; }
      if (this.#entrySlotOfferedTo !== null) { return this.#entrySlotOfferedTo !== taskID; }
      return this.#entrySlotWaiters.length > 0;
    }
    // In the Canonical ABI, a call whose entry finds the slot held would
    // run after that entry's initial invocation, before any other thread of the
    // instance. Tasks waiting only for the slot therefore get it in
    // arrival order as soon as it is free, without going through the
    // scheduler, which could resume other threads of the instance first.
    // The returned promise resolves once the slot is offered to the task, which
    // then enters (`beginEntry`) or passes the slot on (`passEntrySlot`).
    waitForEntrySlot(taskID) {
      return new Promise((resolve) => { this.#entrySlotWaiters.push({ taskID, resolve }); });
    }
    passEntrySlot(taskID) {
      if (this.#entrySlotOfferedTo !== taskID) { return false; }
      this.#entrySlotOfferedTo = null;
      this.#handOffEntrySlot();
      return true;
    }
    #handOffEntrySlot() {
      if (this.#enteringTaskID !== null || this.#entrySlotOfferedTo !== null) { return; }
      const next = this.#entrySlotWaiters.shift();
      if (!next) {
        // Tasks waiting to enter through the scheduler may enter now.
        if (this.#suspendedThreadsByRef.size > 0) { this.runTickLoop(); }
        return;
      }
      this.#entrySlotOfferedTo = next.taskID;
      next.resolve();
    }
    abandonEntrySlotWaiters() {
      this.#entrySlotOfferedTo = null;
      for (const waiter of this.#entrySlotWaiters.splice(0)) { waiter.resolve(); }
    }
    beginEntry(taskID) {
      if (this.#enteringTaskID !== null) {
        throw new Error(`task [${taskID}] cannot enter component [${this.#componentIdx}] while task [${this.#enteringTaskID}] is entering`);
      }
      if (this.#entrySlotOfferedTo === taskID) { this.#entrySlotOfferedTo = null; }
      this.#enteringTaskID = taskID;
    }
    endEntry(taskID) {
      if (this.#enteringTaskID !== taskID) { return false; }
      this.#enteringTaskID = null;
      this.#handOffEntrySlot();
      return true;
    }
    
    abandonLockWaiters() {
      const waiters = this.#lockWaiters.splice(0);
      for (const waiter of waiters) { waiter.resolve(); }
    }
    
    cancelExclusiveLockWaiter(taskID) {
      const idx = this.#lockWaiters.findIndex(waiter => waiter.taskID === taskID);
      if (idx === -1) { return false; }
      const [waiter] = this.#lockWaiters.splice(idx, 1);
      // Release the awaiting `enter()` continuation without granting
      // ownership. It observes the task's resolved cancellation state
      // before attempting to execute guest code.
      waiter.resolve();
      return true;
    }
    
    exclusiveRelease(taskID) {
      _debugLog('[ComponentAsyncState#exclusiveRelease()] args', {
        holder: this.#lockHolderTaskID,
        releaser: taskID,
        componentIdx: this.#componentIdx,
      });
      if (this.#lockHolderTaskID !== taskID) {
        // Ownerless releases were the historical behavior; a foreign
        // release now leaves the hold intact
        _debugLog('[ComponentAsyncState#exclusiveRelease()] ignoring foreign release', {
          holder: this.#lockHolderTaskID,
          releaser: taskID,
          componentIdx: this.#componentIdx,
        });
        return false;
      }
      
      // Make the release observable before handing the lock to the next
      // asynchronous guest turn.
      //
      // Release handlers may expose a lifted value whose consumer immediately
      // performs a synchronous call on the same component; that call must run
      // while the instance is genuinely unlocked, not via enterSync's
      // lock-free fallback code.
      this.#lockHolderTaskID = null;
      
      // Ordinary synchronous exits have no callbacks. When a handler releases the lock
      // reentrantly, both releases drain the same FIFO. Advance the shared cursor before
      // calling the handler so it runs once, even if it reenters or throws.
      const handlers = this.#onExclusiveReleaseHandlers;
      if (handlers?.callbacks.length) {
        while (handlers.next < handlers.callbacks.length) {
          const index = handlers.next++;
          const fn = handlers.callbacks[index];
          handlers.callbacks[index] = undefined;
          try {
            fn();
          } catch (err) {
            _debugLog("error while executing handler for next exclusive release", err);
            throw err;
          }
        }
        handlers.callbacks.length = 0;
        handlers.next = 0;
      }
      this.#scheduleLockHandoff();
      return true;
    }
    
    #scheduleLockHandoff() {
      if (this.#lockHandoffScheduled || this.#lockWaiters.length === 0) { return; }
      this.#lockHandoffScheduled = true;
      queueMicrotask(() => {
        this.#lockHandoffScheduled = false;
        // A synchronous call triggered by a release handler gets the
        // first opportunity to use the unlocked component. Its own
        // release schedules the next handoff; re-queueing one here
        // would spin the microtask queue for as long as the holder
        // stays blocked (e.g. in a synchronous wait), starving every
        // timer, the deadlock detector included.
        if (this.#lockHolderTaskID !== null) { return; }
        const next = this.#lockWaiters.shift();
        if (!next) { return; }
        this.#lockHolderTaskID = next.taskID;
        next.resolve();
      });
    }
    
    onNextExclusiveRelease(fn) {
      _debugLog('[ComponentAsyncState#()onNextExclusiveRelease] registering');
      const handlers = (this.#onExclusiveReleaseHandlers ??= { callbacks: [], next: 0 });
      handlers.callbacks.push(fn);
    }
    
    async waitForExclusiveRelease() {
      while (this.isExclusivelyLocked()) {
        await new Promise(resolve => this.onNextExclusiveRelease(resolve));
      }
    }
    
    // Callback drivers refer to the implicit thread by task ID.
    // Stackful built-ins pass their current thread directly.
    #getSuspendedTaskMeta(taskID) {
      const metas = [...this.#suspendedThreadsByRef.values()].filter(meta => meta.thread.taskID() === taskID);
      return metas.find(meta => meta.cancellable && this.suspendedThreadReady(meta.thread)) ?? metas[0];
    }
    
    suspendTask(args) {
      const { task, ...opts } = args;
      task.endInitialInvocationOnBlock();
      return this.suspendThread({ thread: task.defaultThread(), ...opts });
    }
    
    resumeTaskByID(taskID) {
      const meta = this.#getSuspendedTaskMeta(taskID);
      return meta ? this.resumeThread(meta.thread) : false;
    }
    
    suspendedTaskReady(taskID) {
      const meta = this.#getSuspendedTaskMeta(taskID);
      return meta ? this.suspendedThreadReady(meta.thread) : false;
    }
    
    suspendedTaskCancellable(taskID) {
      return !!this.#getSuspendedTaskMeta(taskID)?.cancellable;
    }
    
    isTaskSuspended(taskID) {
      return !!this.#getSuspendedTaskMeta(taskID);
    }
    
    *suspendedTaskMetas() {
      for (const meta of this.#suspendedThreadsByRef.values()) {
        yield { ...meta, task: meta.thread.task() };
      }
    }
    
    // Record a task whose last thread exited before it resolved. Nothing
    // can resolve it any more, so let the deadlock detector account for
    // whoever waits on it.
    noteUnresolvedExit(task) {
      this.#unresolvedExits.add(task);
      _checkForDeadlock();
    }
    
    // Tasks whose threads all exited unresolved while their root task is
    // still unresolved. Tasks under a resolved root are forgotten: no
    // caller can be blocked on them any more.
    *unresolvedExitedTasks() {
      for (const task of this.#unresolvedExits) {
        const root = task.getRootTask();
        if (root.isResolvedState() || root.isRejected()) {
          this.#unresolvedExits.delete(task);
        } else {
          yield task;
        }
      }
    }
    
    #removeSuspendedThreadMeta(thread) {
      const meta = this.#suspendedThreadsByRef.get(thread);
      this.#suspendedThreadsByRef.delete(thread);
      return meta;
    }
    
    suspendThread(args) {
      const { thread, readyFn, cancellable, onResume, suspended = false, switching = false } = args;
      _debugLog('[ComponentAsyncState#suspendThread()]', {
        threadID: thread.id(),
        taskID: thread.taskID(),
        componentIdx: this.#componentIdx,
      });
      
      if (thread.componentIdx() !== this.#componentIdx) {
        throw new Error('assert: thread component idx should match async state');
      }
      if (this.#suspendedThreadsByRef.has(thread)) {
        throw new Error(`thread [${thread.id()}] already suspended`);
      }
      
      let promise;
      let resume;
      if (onResume) {
        resume = () => onResume(!thread.isCancelled() && !thread.isRejected() && !this.isTrapped());
      } else {
        const resolvers = promiseWithResolvers();
        promise = resolvers.promise;
        resume = () => resolvers.resolve(!thread.isCancelled() && !thread.isRejected() && !this.isTrapped());
      }
      if (STORE_TRAP.stopped) {
        this.markTrapped(STORE_TRAP.error);
        resume();
        return promise;
      }
      this.#suspendedThreadsByRef.set(thread, { thread, cancellable, readyFn, resume, suspended });
      
      thread.notifyProgress();
      
      this.runTickLoop();
      _checkForDeadlock();
      // A thread blocking returns control to a sync call in progress,
      // which goes on only if it can (Canonical ABI `canon_lift`). A
      // thread switching straight to another one does not.
      if (!switching) { this.checkSyncCallBlocked(); }
      
      return promise;
    }
    
    resumeThread(thread) {
      const meta = this.#removeSuspendedThreadMeta(thread);
      if (!meta) { return false; }
      meta.resume();
      return true;
    }
    
    markThreadReady(thread) {
      const meta = this.#suspendedThreadsByRef.get(thread);
      if (!meta || !meta.suspended) { return false; }
      meta.suspended = false;
      meta.readyFn = () => true;
      this.runTickLoop();
      return true;
    }
    
    isThreadSuspended(thread) {
      return this.#suspendedThreadsByRef.get(thread)?.suspended ?? false;
    }
    
    // Readiness as `thread.{suspend,yield}-then-promote` sees it: the same
    // condition the scheduler uses, including the exclusive lock (Canonical
    // ABI `Thread.ready`, whose callback readiness waits for the lock).
    isThreadReady(thread) {
      const meta = this.#suspendedThreadsByRef.get(thread);
      return !!meta && !meta.suspended && this.suspendedThreadReady(thread);
    }
    
    suspendedThreadReady(thread) {
      const meta = this.#suspendedThreadsByRef.get(thread);
      if (!meta) { return false; }
      if (!meta.readyFn) {
        throw new Error(`suspended thread [${thread.id()}] is missing a readiness function`);
      }
      if (this.isTrapped() || meta.thread.isRejected()) { return true; }
      if (!meta.readyFn()) { return false; }
      // Only the implicit thread of a task that takes the exclusive lock
      // waits for it; threads made by `thread.new-indirect` never do.
      if (!meta.thread.isImplicit()) { return true; }
      const task = meta.thread.task();
      return !task.needsExclusiveLock()
      || !this.isExclusivelyLocked()
      || this.exclusivelyLockedBy(task.id());
    }
    
    addPendingTaskStart() { this.#pendingTaskStarts++; }
    removePendingTaskStart() { this.#pendingTaskStarts--; }
    
    hasPendingSchedulerWork() {
      if (this.#pendingTaskStarts > 0) { return true; }
      if (this.#lockHandoffScheduled) { return true; }
      if (this.#heldBySyncCall()) { return false; }
      for (const meta of this.#suspendedThreadsByRef.values()) {
        if (this.suspendedThreadReady(meta.thread)) { return true; }
      }
      return false;
    }
    
    // A thread of this instance that a sync call into it may resume: a
    // ready thread of an entered task (Canonical ABI `canon_lift` picks
    // among the ready threads of `inst.threads`, which a task joins as it
    // enters). The thread of a task still waiting to enter is no candidate.
    hasSyncCallCandidate() {
      for (const thread of this.#suspendedThreadsByRef.keys()) {
        if (!thread.hasIndex()) { continue; }
        if (this.suspendedThreadReady(thread)) { return true; }
      }
      return false;
    }
    
    // Whether a stack of this instance within the sync call has not
    // blocked: it runs, is about to resume, or is in a host call. Such a
    // stack is still running in the Canonical ABI, so the call has not yet
    // reached the point where it decides whether to trap.
    hasRunningStackWithin(call) {
      // A task start or lock handoff in flight runs guest code next.
      if (this.#pendingTaskStarts > 0 || this.#lockHandoffScheduled) { return true; }
      const data = this.threads.data();
      for (let i = 2; i < data.length; i += 2) {
        const thread = data[i];
        if (thread === null || typeof thread !== 'object') { continue; }
        if (this.#suspendedThreadsByRef.has(thread)) { continue; }
        if (!ComponentAsyncState.#isWithinSyncCall(thread.task(), call)) { continue; }
        const callee = thread.awaitedCallee();
        if (callee !== null && !this.#calleeLetsCallerRun(callee)) { continue; }
        return true;
      }
      return false;
    }
    
    // Whether a thread that waits on a callee through a synchronous
    // lowering is about to resume or runs the callee's code. Once the
    // callee has entered, its own threads tell whether it still runs. A
    // callee that waits to enter through the scheduler is blocked.
    #calleeLetsCallerRun(callee) {
      if (callee.isResolvedState() || callee.isRejected()) { return true; }
      if (callee.hasEntered()) { return false; }
      const state = ASYNC_STATE.get(callee.componentIdx());
      return state === undefined || !state.isTaskSuspended(callee.id());
    }
    
    checkSyncCallBlocked() {
      return _checkSyncCallBlocked();
    }
    
    // Calls of non-async-typed functions (Canonical ABI `canon_lift` with
    // `not ft.async_`) are tracked store-wide, innermost last. Until such a
    // call's task resolves, the spec resumes only ready threads of the
    // callee's instance, and traps if there are none; nothing else in the
    // store runs.
    beginSyncCall(task) {
      STORE_ASYNC_STATE.syncCalls.push({ componentIdx: this.#componentIdx, task });
    }
    
    endSyncCall(task) {
      const syncCalls = STORE_ASYNC_STATE.syncCalls;
      const idx = syncCalls.findIndex((call) => call.task === task);
      if (idx === -1) { return; }
      syncCalls.splice(idx, 1);
      // Stacks held back by the call resume in the order their promises
      // settled, unless another sync call still holds them back.
      const top = syncCalls.at(-1);
      const held = STORE_ASYNC_STATE.heldResumptions;
      for (let i = 0; i < held.length; ) {
        const { task: heldTask, resume } = held[i];
        if (top !== undefined && !ComponentAsyncState.#isWithinSyncCall(heldTask, top)) {
          i++;
          continue;
        }
        held.splice(i, 1);
        resume();
      }
      // Instances held back by the call may run again.
      for (const state of ASYNC_STATE.values()) {
        if (state.hasPendingSchedulerWork()) { state.runTickLoop(); }
      }
    }
    
    // Whether a task runs on behalf of a sync call: it belongs to the call's
    // instance, or the call waits on it through synchronous lowerings (its
    // stack is part of the call's stack).
    static #isWithinSyncCall(task, call) {
      let current = task;
      for (;;) {
        if (current === call.task || current.componentIdx() === call.componentIdx) { return true; }
        const subtask = current.getParentSubtask();
        if (!subtask || subtask.isAsync) { return false; }
        current = subtask.getParentTask();
      }
    }
    
    // Resume a stack of this instance that waited on a promise of the
    // host. While a sync call into another instance is in progress, only
    // that instance runs (Canonical ABI `canon_lift`, `not ft.async_`):
    // the stack resumes once the call has returned.
    resumeWhenNotHeld(task, resume) {
      const call = STORE_ASYNC_STATE.syncCalls.at(-1);
      if (call === undefined || task === null || task === undefined
      || ComponentAsyncState.#isWithinSyncCall(task, call)) {
        resume();
        return;
      }
      STORE_ASYNC_STATE.heldResumptions.push({ task, resume });
    }
    
    // Whether a call of a non-async-typed function into another instance
    // is in progress, so that this instance's threads may not be resumed.
    #heldBySyncCall() {
      const top = STORE_ASYNC_STATE.syncCalls.at(-1);
      return top !== undefined && top.componentIdx !== this.#componentIdx;
    }
    
    stop() {
      this.#tickLoop?.();
      this.#tickLoop = null;
      this.abandonLockWaiters();
      this.abandonEntrySlotWaiters();
      // Stacks held back by a sync call resume too, to observe the stop.
      const held = STORE_ASYNC_STATE.heldResumptions;
      for (let i = 0; i < held.length; ) {
        if (held[i].task.componentIdx() !== this.#componentIdx) {
          i++;
          continue;
        }
        const [{ resume }] = held.splice(i, 1);
        resume();
      }
      for (const thread of [...this.#suspendedThreadsByRef.keys()]) {
        this.resumeThread(thread);
      }
    }
    
    runTickLoop() {
      if (STORE_TRAP.stopped || this.#tickLoop !== null) { return; }
      const run = () => {
        if (STORE_TRAP.stopped) { this.#tickLoop = null; return; }
        const result = this.tick();
        if (STORE_TRAP.stopped || result === ComponentAsyncState.TickResult.DONE) {
          this.#tickLoop = null;
          return;
        }
        if (result === ComponentAsyncState.TickResult.IDLE) {
          // This also runs while a synchronous call into another
          // instance holds this one back: the loop keeps polling, so
          // that it notices readiness and takes part in the store-wide
          // idle check both during the call and after it ends.
          _checkForDeadlock();
        }
        // Let resumed microtasks drain before the next turn;
        // otherwise poll at the idle cadence.
        this.#tickLoop = result === ComponentAsyncState.TickResult.RESUMED
        ? ComponentAsyncState.#onNextMacrotask(run)
        : ComponentAsyncState.#afterDelay(run, 10);
      };
      this.#tickLoop = ComponentAsyncState.#onNextMacrotask(run);
    }
    
    tick() {
      // (resuming returns immediately below, so the map is never
      // mutated while this loop is still iterating it)
      const held = this.#heldBySyncCall();
      for (const [thread, meta] of this.#suspendedThreadsByRef) {
        if (!meta || !meta.readyFn) {
          throw new Error(`missing/invalid thread meta despite thread [${thread.id()}] being present`);
        }
        
        if (this.isTrapped() || meta.thread.isRejected()) {
          _debugLog('[ComponentAsyncState#tick()] detected thread rejection, leaving early', { meta });
          this.resumeThread(thread);
          return ComponentAsyncState.TickResult.RESUMED;
        }
        
        if (held || !this.suspendedThreadReady(thread)) { continue; }
        
        _debugLog('[ComponentAsyncState#tick()] resuming thread via tick', {
          threadID: thread.id(),
          componentIdx: this.#componentIdx,
        });
        this.resumeThread(thread);
        
        // Resume only one thread per tick so its current-thread
        // register window closes before another continuation runs.
        return ComponentAsyncState.TickResult.RESUMED;
      }
      
      const idle = this.#suspendedThreadsByRef.size > 0;
      return idle
      ? ComponentAsyncState.TickResult.IDLE
      : ComponentAsyncState.TickResult.DONE;
    }
    
    createWaitable(args) {
      return new Waitable({ target: args?.target, });
    }
  }
  
  function getOrCreateAsyncState(componentIdx, init) {
    if (!ASYNC_STATE.has(componentIdx)) {
      const newState = new ComponentAsyncState({ componentIdx });
      ASYNC_STATE.set(componentIdx, newState);
    }
    return ASYNC_STATE.get(componentIdx);
  }
  const symbolDispose = Symbol.dispose || Symbol.for('dispose');
  
  // Dispose of a host-provided value that a guest discarded, using `disposeFn`
  // if provided, otherwise the value's `Symbol.asyncDispose` or `Symbol.dispose`.
  //
  // Disposal runs in a microtask, so host code never runs inside a canonical
  // built-in (where it could re-enter the component), and errors are reported
  // rather than surfaced to the guest.
  function _disposeHostValue(value, disposeFn) {
    if (!disposeFn) {
      if (value === null || (typeof value !== 'object' && typeof value !== 'function')) { return; }
      if (typeof Symbol.asyncDispose === 'symbol' && typeof value[Symbol.asyncDispose] === 'function') {
        disposeFn = value[Symbol.asyncDispose];
      } else if (typeof value[symbolDispose] === 'function') {
        disposeFn = value[symbolDispose];
      } else {
        return;
      }
    }
    const reportErr = (err) => console.error('[jco] error while disposing discarded host value', err);
    queueMicrotask(() => {
      try {
        const res = disposeFn.call(value);
        if (res && typeof res.then === 'function') { res.then(undefined, reportErr); }
      } catch (err) {
        reportErr(err);
      }
    });
  }
  
  const GLOBAL_COMPONENT_MEMORY_MAP = new Map();
  
  function lookupMemoriesForComponent(args) {
    const { componentIdx } = args ?? {};
    if (args.componentIdx === undefined) { throw new TypeError("missing component idx"); }
    
    const metas = GLOBAL_COMPONENT_MEMORY_MAP.get(componentIdx);
    if (!metas) { return []; }
    
    if (args.memoryIdx === undefined) {
      return Object.values(metas);
    }
    
    const meta = metas[args.memoryIdx];
    return meta?.memory;
  }
  
  class AsyncSubtask {
    static _ID = 0n;
    
    static State = {
      STARTING: 0,
      STARTED: 1,
      RETURNED: 2,
      CANCELLED_BEFORE_STARTED: 3,
      CANCELLED_BEFORE_RETURNED: 4,
    };
    
    #id;
    #state = AsyncSubtask.State.STARTING;
    #componentIdx;
    
    #parentTask;
    #childTask = null;
    
    #dropped = false;
    #cancelRequested = false;
    
    #memoryIdx = null;
    #lenders = null;
    
    #waitable = null;
    
    #callbackFn = null;
    #callbackFnName = null;
    
    #postReturnFn = null;
    #onProgressFn = null;
    #pendingEventFn = null;
    
    #callMetadata = {};
    
    #resolved = false;
    
    #onResolveHandlers = [];
    #onStartHandlers = [];
    
    #result = null;
    #resultSet = false;
    
    // Pending value returned by a host implementation of this (async import)
    // subtask, held so it can be disposed if the guest discards the call
    #hostPendingResult = null;
    
    fnName;
    target;
    isAsync;
    isManualAsync;
    // One execution turn awaited by the conditional cancel trampoline.
    cancelProgress = null;
    
    constructor(args) {
      if (typeof args.componentIdx !== 'number') {
        throw new Error('invalid componentIdx for subtask creation');
      }
      this.#componentIdx = args.componentIdx;
      
      this.#id = ++AsyncSubtask._ID;
      this.fnName = args.fnName;
      
      if (!args.parentTask) { throw new Error('missing parent task during subtask creation'); }
      this.#parentTask = args.parentTask;
      
      if (args.childTask) { this.#childTask = args.childTask; }
      
      if (args.memoryIdx) { this.#memoryIdx = args.memoryIdx; }
      
      if (!args.waitable) { throw new Error("missing/invalid waitable"); }
      this.#waitable = args.waitable;
      
      if (args.callMetadata) { this.#callMetadata = args.callMetadata; }
      
      this.#lenders = [];
      this.target = args.target;
      this.isAsync = args.isAsync;
      this.isManualAsync = args.isManualAsync;
    }
    
    id() { return this.#id; }
    parentTaskID() { return this.#parentTask?.id(); }
    childTaskID() { return this.#childTask?.id(); }
    state() { return this.#state; }
    
    getWaitable() { return this.#waitable; }
    waitableRep() { return this.#waitable.idx(); }
    // The handle index is allocated only when the guest gets to see the
    // subtask (an async lower that did not complete at once), and after the
    // lifted arguments have freed theirs (Canonical ABI `canon_lower`).
    ensureHandle() {
      const existing = this.#waitable.idx();
      if (existing !== null && existing !== undefined) { return existing; }
      const idx = this.#getComponentState().handles.insert(this);
      this.#waitable.setIdx(idx);
      this.#waitable.setTarget(`waitable for subtask (waitable id [${idx}], subtask internal ID [${this.id()}])`);
      return idx;
    }
    
    join() { return this.#waitable.join(...arguments); }
    getPendingEvent() { return this.#waitable.getPendingEvent(...arguments); }
    hasPendingEvent() { return this.#waitable.hasPendingEvent(...arguments); }
    setPendingEvent() { return this.#waitable.setPendingEvent(...arguments); }
    
    setTarget(tgt) { this.target = tgt; }
    
    getResult() {
      if (!this.#resultSet) { throw new Error("subtask result has not been set") }
      return this.#result;
    }
    setResult(v) {
      if (this.#resultSet) { throw new Error("subtask result has already been set"); }
      this.#result = v;
      this.#resultSet = true;
    }
    
    componentIdx() { return this.#componentIdx; }
    
    setChildTask(t) {
      if (!t) { throw new Error('cannot set missing/invalid child task on subtask'); }
      if (this.#childTask) { throw new Error('child task is already set on subtask'); }
      if (this.#parentTask === t) { throw new Error("parent cannot be child"); }
      this.#childTask = t;
    }
    getChildTask(t) { return this.#childTask; }
    
    getParentTask() { return this.#parentTask; }
    
    setCallbackFn(f, name) {
      if (!f) { return; }
      if (this.#callbackFn) { throw new Error('callback fn can only be set once'); }
      this.#callbackFn = f;
      this.#callbackFnName = name;
    }
    
    getCallbackFnName() {
      if (!this.#callbackFn) { return undefined; }
      return this.#callbackFn.name;
    }
    
    setPostReturnFn(f) {
      if (!f) { return; }
      if (this.#postReturnFn) { throw new Error('postReturn fn can only be set once'); }
      this.#postReturnFn = f;
    }
    
    setOnProgressFn(f) {
      if (this.#onProgressFn) { throw new Error('on progress fn can only be set once'); }
      this.#onProgressFn = f;
    }
    
    isNotStarted() {
      return this.#state == AsyncSubtask.State.STARTING;
    }
    
    cancellationRequested() { return this.#cancelRequested; }
    
    // Request cooperative cancellation of this subtask, on behalf of the
    // supertask (i.e. `canon subtask.cancel`).
    //
    // If the callee is another guest task, the request is delivered to it and
    // the callee confirms via `task.cancel` (or still resolves via `task.return`).
    //
    // If the callee is a host function, the pending call is treated as
    // immediately cancelled -- consistent with hosts being expected to resolve
    // cancellation promptly -- and any later host resolution is discarded
    // (see `AsyncTask#onResolve`). The host is notified of the discard by
    // disposing the pending value it returned (see `setHostPendingResult`).
    requestCancellation() {
      _debugLog('[AsyncSubtask#requestCancellation()] args', {
        componentIdx: this.#componentIdx,
        subtaskID: this.#id,
        state: this.#state,
        childTaskID: this.childTaskID(),
        fnName: this.fnName,
      });
      if (this.#cancelRequested) {
        throw new Error('cancellation has already been requested for this subtask');
      }
      this.#cancelRequested = true;
      
      if (this.#resolved) { return; }
      
      if (this.#childTask) {
        this.#childTask.requestCancellation();
        return;
      }
      
      this.onResolve(null);
      this.#disposeHostPendingResult();
    }
    
    // Record the value returned by the host implementation of this subtask.
    //
    // Host imports may return a thenable that implements `Symbol.asyncDispose`
    // or `Symbol.dispose`. If the guest cancels the call before its result is
    // delivered, the result is discarded and the thenable is disposed so the
    // host can stop pending work and release anything it produced.
    setHostPendingResult(v) {
      if (v === null || (typeof v !== 'object' && typeof v !== 'function') || typeof v.then !== 'function') {
        return;
      }
      this.#hostPendingResult = v;
      if (this.#resolved && this.#state !== AsyncSubtask.State.RETURNED) {
        this.#disposeHostPendingResult();
      }
    }
    
    #disposeHostPendingResult() {
      const pending = this.#hostPendingResult;
      if (!pending) { return; }
      this.#hostPendingResult = null;
      _disposeHostValue(pending);
    }
    
    registerOnStartHandler(f) {
      this.#onStartHandlers.push(f);
    }
    
    onStart(args) {
      _debugLog('[AsyncSubtask#onStart()] args', {
        componentIdx: this.#componentIdx,
        subtaskID: this.#id,
        parentTaskID: this.parentTaskID(),
        fnName: this.fnName,
        args,
      });
      
      if (this.#onProgressFn) { this.#onProgressFn(); }
      
      // Starting a nested operation is a task execution boundary.
      // In particular, a cancellation handler may synchronously
      // enter an import which then suspends in the host.  Wake a
      // supertask that is driving one cancellation turn so an
      // async `subtask.cancel` can report BLOCKED without waiting
      // for that nested operation to finish.
      this.#parentTask.notifyProgress();
      
      this.#state = AsyncSubtask.State.STARTED;
      
      let result;
      
      // If we have been provided a helper start function as a result of
      // component fusion performed by wasmtime tooling, then we can call that helper and lifts/lowers will
      // be performed for us.
      //
      // See also documentation on `HostIntrinsic::PrepareCall`
      //
      if (this.#callMetadata.startFn) {
        result = this.#callMetadata.startFn.apply(null, args?.startFnParams ?? []);
      }
      
      return result;
    }
    
    
    registerOnResolveHandler(f) {
      this.#onResolveHandlers.push(f);
    }
    
    reject(subtaskErr) {
      if (this.#resolved) { return; }
      
      if (this.#onProgressFn) { this.#onProgressFn(); }
      
      if (this.#state === AsyncSubtask.State.STARTING) {
        this.#state = AsyncSubtask.State.CANCELLED_BEFORE_STARTED;
      } else if (this.#state === AsyncSubtask.State.STARTED) {
        this.#state = AsyncSubtask.State.CANCELLED_BEFORE_RETURNED;
      } else {
        throw new Error('cannot reject a completed subtask');
      }
      
      this.#resolved = true;
      this.#hostPendingResult = null;
      this.#parentTask.removeSubtask(this);
      this.#parentTask.reject(subtaskErr);
    }
    
    onResolve(subtaskValue) {
      _debugLog('[AsyncSubtask#onResolve()] args', {
        componentIdx: this.#componentIdx,
        subtaskID: this.#id,
        isAsync: this.isAsync,
        childTaskID: this.childTaskID(),
        parentTaskID: this.parentTaskID(),
        parentTaskFnName: this.#parentTask?.entryFnName(),
        fnName: this.fnName,
      });
      
      if (this.#resolved) {
        throw new Error('subtask has already been resolved');
      }
      
      if (this.#onProgressFn) { this.#onProgressFn(); }
      
      if (subtaskValue === null && this.#cancelRequested) {
        if (this.#state === AsyncSubtask.State.STARTING) {
          this.#state = AsyncSubtask.State.CANCELLED_BEFORE_STARTED;
        } else {
          if (this.#state !== AsyncSubtask.State.STARTED) {
            throw new Error('resolved subtask must have been started before cancellation');
          }
          this.#state = AsyncSubtask.State.CANCELLED_BEFORE_RETURNED;
        }
      } else {
        if (this.#state !== AsyncSubtask.State.STARTED) {
          throw new Error('resolved subtask must have been started before completion');
        }
        this.#state = AsyncSubtask.State.RETURNED;
        // The host result is delivered to the guest, so it is no longer ours to dispose
        this.#hostPendingResult = null;
      }
      
      this.setResult(subtaskValue);
      
      for (const f of this.#onResolveHandlers) {
        try {
          f(subtaskValue);
        } catch (err) {
          console.error("error during subtask resolve handler", err);
          throw err;
        }
      }
      
      const callMetadata = this.getCallMetadata();
      
      // TODO(fix): we should be able to easily have the caller's meomry
      // to lower into here, but it's not present in PrepareCall
      const memory = callMetadata.memory ?? this.#parentTask?.getReturnMemory() ?? lookupMemoriesForComponent({ componentIdx: this.#parentTask?.componentIdx() })[0]?.memory;
      // NOTE: cancelled resolutions carry no value, so nothing is lowered
      const returned = this.#state === AsyncSubtask.State.RETURNED;
      if (returned && callMetadata && !callMetadata.returnFn && (this.isAsync || callMetadata.funcTypeIsAsync) && callMetadata.resultPtr && memory) {
        const { resultPtr, realloc } = callMetadata;
        const lowers = callMetadata.lowers; // may have been updated in task.return of the child
        if (lowers && lowers.length > 0) {
          lowers[0]({
            componentIdx: this.#componentIdx,
            memory,
            realloc,
            vals: [subtaskValue],
            storagePtr: resultPtr,
            stringEncoding: callMetadata.stringEncoding,
          });
        }
      }
      
      this.#resolved = true;
      this.#parentTask.removeSubtask(this);
      
      if (!this.isAsync) {
        this.deliverResolve();
        const rep = this.waitableRep();
        if (rep) {
          try {
            const removed = this.#getComponentState().handles.remove(rep);
            if (removed !== this) {
              throw new Error("unexpectedly received non-self Subtask from handle removal");
            }
            this.drop();
          } catch (err) {
            _debugLog('[AsyncSubtask#onResolve()] failed to remove subtask after sync subtask completion', err);
          }
        }
      }
    }
    
    getStateNumber() { return this.#state; }
    isReturned() { return this.#state === AsyncSubtask.State.RETURNED; }
    
    getCallMetadata() { return this.#callMetadata; }
    
    isResolved() {
      if (this.#state === AsyncSubtask.State.STARTING
      || this.#state === AsyncSubtask.State.STARTED) {
        return false;
      }
      if (this.#state === AsyncSubtask.State.RETURNED
      || this.#state === AsyncSubtask.State.CANCELLED_BEFORE_STARTED
      || this.#state === AsyncSubtask.State.CANCELLED_BEFORE_RETURNED) {
        return true;
      }
      throw new Error('unrecognized internal Subtask state [' + this.#state + ']');
    }
    
    // Keep an own handle alive until the resolution of the subtask is delivered.
    addLender(table, handle) {
      _debugLog('[AsyncSubtask#addLender()] args', { handle });
      if (this.#lenders === null || this.isResolved()) {
        throw new Error('subtask has no lenders or has already been resolved');
      }
      // The scope slot of a borrow handle holds its task scope, not a lend count.
      if (table[handle * 2 + 1] < T_OWN) { return; }
      table[handle * 2]++;
      this.#lenders.push({ table, handle });
    }
    
    deliverResolve() {
      _debugLog('[AsyncSubtask#deliverResolve()] args', {
        lenders: this.#lenders,
        parentTaskID: this.parentTaskID(),
        subtaskID: this.#id,
        childTaskID: this.childTaskID(),
        resolved: this.isResolved(),
        resolveDelivered: this.resolveDelivered(),
      });
      
      const cannotDeliverResolve = this.resolveDelivered() || !this.isResolved();
      if (cannotDeliverResolve) {
        throw new Error('subtask cannot deliver resolution twice, and the subtask must be resolved');
      }
      
      for (const { table, handle } of this.#lenders) {
        table[handle * 2]--;
      }
      
      this.#lenders = null;
    }
    
    resolveDelivered() {
      _debugLog('[AsyncSubtask#resolveDelivered()] args', { });
      if (this.#lenders === null && !this.isResolved()) {
        throw new Error('invalid subtask state, lenders missing and subtask has not been resolved');
      }
      return this.#lenders === null;
    }
    
    drop() {
      _debugLog('[AsyncSubtask#drop()] args', {
        componentIdx: this.#componentIdx,
        parentTaskID: this.#parentTask?.id(),
        parentTaskFnName: this.#parentTask?.entryFnName(),
        childTaskID: this.#childTask?.id(),
        childTaskFnName: this.#childTask?.entryFnName(),
        subtaskFnName: this.fnName,
      });
      if (!this.#waitable) { throw new Error('missing/invalid inner waitable'); }
      if (!this.resolveDelivered()) {
        throw new WebAssemblyRuntimeError('cannot drop a subtask which has not yet resolved');
      }
      if (this.#waitable) { this.#waitable.drop() }
      this.#dropped = true;
    }
    
    #getComponentState() {
      const state = getOrCreateAsyncState(this.#componentIdx);
      if (!state) {
        throw new Error('invalid/missing async state for component [' + this.#componentIdx + ']');
      }
      return state;
    }
    
    getWaitableHandleIdx() {
      _debugLog('[AsyncSubtask#getWaitableHandleIdx()] args', { });
      if (!this.#waitable) { throw new Error('missing/invalid waitable'); }
      return this.waitableRep();
    }
  }
  
  class FutureValue {
    #start;
    #dropFn;
    #dropped = false;
    #delivered = false;
    #settled;
    #hideThen = 0;
    #thenFn;
    
    constructor(start, dropFn) {
      if (typeof start !== 'function') {
        throw new TypeError('future start operation must be a function');
      }
      this.#start = start;
      this.#dropFn = dropFn;
      this.#thenFn = this.#then.bind(this);
    }
    
    get then() {
      return this.#hideThen === 0 ? this.#thenFn : undefined;
    }
    
    #read() {
      if (!this.#settled) {
        // The start operation resolves to a non-thenable box so a
        // future-valued payload cannot be assimilated by this Promise.
        this.#settled = Promise.resolve().then(this.#start);
      }
      return this.#settled;
    }
    
    resolveAsValue(resolve) {
      this.#hideThen++;
      try {
        resolve(this);
      } finally {
        this.#hideThen--;
      }
    }
    
    #deliver(resolve, value) {
      if (value instanceof FutureValue) {
        // Promise resolution reads `then` synchronously. Hide it only
        // for that lookup so resolving this layer yields the inner
        // FutureValue instead of recursively awaiting it.
        value.resolveAsValue(resolve);
        return;
      }
      resolve(value);
    }
    
    #then(resolve, reject) {
      const droppedErr = () => new Error('future was dropped');
      const read = this.#dropped
      ? Promise.reject(droppedErr())
      : this.#read();
      return read.then(
      box => {
        // Check at delivery, so a drop after the copy but before
        // this callback rejects the read and discards its value.
        if (this.#dropped) {
          if (typeof reject === 'function') { return reject(droppedErr()); }
          throw droppedErr();
        }
        // The recipient owns the value even if its callback drops
        // this future reentrantly or throws after receiving it.
        this.#delivered = true;
        return this.#deliver(resolve, box.value);
      },
      reject,
      );
    }
    
    // Drops the readable end. Only a copied value that has not reached
    // a recipient is discarded; delivered values belong to the host.
    [symbolDispose]() {
      if (this.#dropped) { return; }
      this.#dropped = true;
      this.#dropFn?.();
      this.#settled?.then(box => {
        if (!this.#delivered) { _disposeHostValue(box.value); }
      }, () => {});
    }
  }
  
  function _postReturnTrap(componentIdx, err) {
    // Core exceptions and stack exhaustion are fatal during cleanup.
    if (!(err instanceof WebAssemblyRuntimeError)) {
      const message = /call stack|stack overflow|too much recursion/i.test(err?.message ?? '')
      ? "wasm trap: call stack exhausted" : "wasm trap: uncaught exception propagated out of component";
      err = new WebAssemblyRuntimeError(message, { cause: err });
    }
    getOrCreateAsyncState(componentIdx).markTrapped(err);
    return err;
  }
  const ASYNC_DETERMINISM = 'random';
  const _coinFlip = () => { return Math.random() > 0.5; };
  
  const ASYNC_EVENT_CODE = {
    NONE: 0,
    SUBTASK: 1,
    STREAM_READ: 2,
    STREAM_WRITE: 3,
    FUTURE_READ: 4,
    FUTURE_WRITE: 5,
    TASK_CANCELLED: 6,
  };
  const CURRENT_TASK_META = {};
  
  function _getGlobalCurrentThreadMeta(componentIdx) {
    const v = componentIdx === undefined || componentIdx === null
    ? CURRENT_TASK_META.current
    : CURRENT_TASK_META[componentIdx];
    if (v === undefined || v === null) {
      return undefined;
    }
    return { ...v };
  }
  
  
  function _withGlobalCurrentThreadMeta(args) {
    _debugLog('[_withGlobalCurrentThreadMeta()] args', args);
    if (!args) { throw new TypeError('args missing'); }
    if (args.taskID === undefined) { throw new TypeError('missing task ID'); }
    if (args.threadID === undefined) { throw new TypeError('missing thread ID'); }
    if (args.componentIdx === undefined) { throw new TypeError('missing component idx'); }
    if (!args.fn) { throw new TypeError('missing fn'); }
    const { taskID, threadID, componentIdx, fn } = args;
    const previous = CURRENT_TASK_META[componentIdx] ?? null;
    const previousCurrent = CURRENT_TASK_META.current ?? null;
    
    try {
      CURRENT_TASK_META.current =
      CURRENT_TASK_META[componentIdx] = { threadID, taskID, componentIdx };
      return fn();
    } catch (err) {
      _debugLog("error while executing sync callee/callback", {
        ...args,
        err,
      });
      throw err;
    } finally {
      // Synchronous wrappers can nest without any intervening JS
      // scheduling. Restore the caller rather than clearing it so
      // helper core exports (for example fused return adapters) can
      // temporarily run under a different thread of the same component.
      CURRENT_TASK_META[componentIdx] = previous;
      CURRENT_TASK_META.current = previousCurrent;
    }
  }
  
  function _withGlobalCurrentThreadMetaAsync(args) {
    _debugLog('[_withGlobalCurrentThreadMetaAsync()] args', args);
    if (!args) { throw new TypeError('args missing'); }
    if (args.taskID === undefined) { throw new TypeError('missing task ID'); }
    if (args.threadID === undefined) { throw new TypeError('missing thread ID'); }
    if (args.componentIdx === undefined) { throw new TypeError('missing component idx'); }
    if (!args.fn) { throw new TypeError('missing fn'); }
    
    const { taskID, threadID, componentIdx, fn } = args;
    const previous = CURRENT_TASK_META[componentIdx] ?? null;
    const previousCurrent = CURRENT_TASK_META.current ?? null;
    
    let result;
    try {
      CURRENT_TASK_META.current =
      CURRENT_TASK_META[componentIdx] = { taskID, threadID, componentIdx };
      result = fn();
    } catch (err) {
      _debugLog("error while executing sync callee/callback", {
        ...args,
        err,
      });
      CURRENT_TASK_META[componentIdx] = previous;
      CURRENT_TASK_META.current = previousCurrent;
      throw err;
    }
    
    if (result === null ||
    (typeof result !== 'object' && typeof result !== 'function') ||
    typeof result.then !== 'function') {
      CURRENT_TASK_META[componentIdx] = previous;
      CURRENT_TASK_META.current = previousCurrent;
      return result;
    }
    
    return (async () => {
      try {
        return await result;
      } catch (err) {
        _debugLog("error while executing async callee/callback", {
          ...args,
          err,
        });
        throw err;
      } finally {
        if (CURRENT_TASK_META[componentIdx]?.threadID === threadID &&
        CURRENT_TASK_META[componentIdx]?.taskID === taskID) {
          CURRENT_TASK_META[componentIdx] = null;
        }
        if (CURRENT_TASK_META.current?.threadID === threadID &&
        CURRENT_TASK_META.current?.taskID === taskID) {
          CURRENT_TASK_META.current = null;
        }
      }
    })();
  }
  
  class AsyncTask {
    static _ID = 0n;
    // Ids for the implicit threads of host (-1) tasks, which have no
    // component instance thread table (see `addThread`).
    static _HOST_THREAD_ID = 0;
    
    static State = {
      INITIAL: 'initial',
      CANCELLED: 'cancelled',
      CANCEL_PENDING: 'cancel-pending',
      CANCEL_DELIVERED: 'cancel-delivered',
      RESOLVED: 'resolved',
    }
    
    static BlockResult = {
      CANCELLED: 'block.cancelled',
      NOT_CANCELLED: 'block.not-cancelled',
    }
    
    #id;
    #componentIdx;
    #state;
    #isAsync;
    #isManualAsync;
    #callingWasmExport = true;
    #lockFreeEntry = false;
    #preserveFutureResult;
    #entryFnName = null;
    
    #onResolveHandlers = [];
    #progressWaiters = [];
    #completionPromise = null;
    #completionValue;
    #completionReady = false;
    #settleCompletionPromise;
    #rejected = false;
    
    #exitPromise = null;
    #onExitHandlers = [];
    
    #memoryIdx = null;
    #memory = null;
    // The memory named by the task's lift, which a memory named by
    // `task.return` must be: null if the lift names none, undefined if unknown.
    #liftMemory = undefined;
    
    #callbackFn = null;
    #callbackFnName = null;
    
    #postReturnFn = null;
    
    #getCalleeParamsFn = null;
    #calleeIsAsync = null;
    #holdsEntrySlot = false;
    #funcTypeIsAsync = false;
    #syncCall = false;
    #returnResultTypeIdx = null;
    
    #stringEncoding = null;
    
    #parentSubtask = null;
    
    #errHandling;
    
    #backpressurePromise;
    #backpressureWaiters = 0n;
    
    #returnLowerFns = null;
    
    #resourceScopeId;
    #resourceBorrowCount = 0;
    #resourceLenders = [];
    #resourceScopeExited = false;
    
    #subtasks = [];
    
    // Threads owned by this task, indexed by their task-scoped
    // thread id (see AsyncThread -- index 0 is always the task's
    // implicit thread, created alongside it).
    #threads = [];
    
    #entered = false;
    #exited = false;
    #errored = null;
    
    cancelled = false;
    cancelRequested = false;
    alwaysTaskReturn = false;
    
    returnCalls =  0;
    tmpRetI64HighBits = 0|0;
    
    constructor(opts) {
      this.#id = ++AsyncTask._ID;
      this.#resourceScopeId = ++RESOURCE_SCOPE_ID;
      RESOURCE_SCOPE_TASKS.set(this.#resourceScopeId, this);
      
      if (opts?.componentIdx === undefined) {
        throw new TypeError('missing component id during task creation');
      }
      this.#componentIdx = opts.componentIdx;
      
      this.#state = AsyncTask.State.INITIAL;
      this.#isAsync = opts?.isAsync ?? false;
      this.#isManualAsync = opts?.isManualAsync ?? false;
      this.#preserveFutureResult = opts?.preserveFutureResult ?? false;
      this.#entryFnName = opts.entryFnName;
      // Tasks that execute guest turns (export calls, fused
      // callees) default to true; import-handler tasks pass false
      // explicitly (they run host code nested inside the caller's
      // already-locked turn).
      this.#callingWasmExport = opts?.callingWasmExport !== false;
      
      const {
        promise: completionPromise,
        resolve: resolveCompletionPromise,
        reject: rejectCompletionPromise,
      } = promiseWithResolvers();
      this.#completionPromise = completionPromise;
      // A nested rejection can reach the root task while its Wasm
      // entrypoint is still suspended, before the export wrapper awaits
      // this promise. Mark it handled immediately while preserving the
      // original rejected promise for the eventual caller. (`catch` would pass
      // the result on, and passing on a returned future reads it.)
      completionPromise.then(() => {}, () => {});
      
      let completionSettled = false;
      const settleCompletionPromise = () => {
        if (completionSettled || !this.#completionReady) { return; }
        completionSettled = true;
        if (this.#errored !== null) {
          rejectCompletionPromise(this.#errored);
        } else if (this.#rejected) {
          rejectCompletionPromise(this.#completionValue);
        } else if (
        this.#preserveFutureResult
        && this.#completionValue instanceof FutureValue
        ) {
          this.#completionValue.resolveAsValue(resolveCompletionPromise);
        } else {
          resolveCompletionPromise(this.#completionValue);
        }
      };
      
      this.#settleCompletionPromise = settleCompletionPromise;
      this.#onResolveHandlers.push((results) => {
        if (this.#parentSubtask !== null) { return; }
        if (!this.#isAsync && !this.#isManualAsync) { return; }
        this.#completionValue = results;
        this.#completionReady = true;
        // Publish after the current guest turn returns, so a trap
        // in that turn can still reject the call. Do not wait for
        // task exit: detached work may require further host calls
        // or consumption of a returned resource's stream.
      });
      
      const {
        promise: exitPromise,
        resolve: resolveExitPromise,
        reject: rejectExitPromise,
      } = promiseWithResolvers();
      this.#exitPromise = exitPromise;
      
      this.#onExitHandlers.push(() => {
        if (this.#parentSubtask === null && (this.#isAsync || this.#isManualAsync)) {
          settleCompletionPromise();
        }
        resolveExitPromise();
      });
      
      if (opts.callbackFn) { this.#callbackFn = opts.callbackFn; }
      if (opts.callbackFnName) { this.#callbackFnName = opts.callbackFnName; }
      
      if (opts.getCalleeParamsFn) { this.#getCalleeParamsFn = opts.getCalleeParamsFn; }
      if (opts.stringEncoding) { this.#stringEncoding = opts.stringEncoding; }
      
      if (opts.parentSubtask) { this.#parentSubtask = opts.parentSubtask; }
      
      
      if (opts.errHandling) { this.#errHandling = opts.errHandling; }
    }
    
    taskState() { return this.#state; }
    id() { return this.#id; }
    componentIdx() { return this.#componentIdx; }
    entryFnName() { return this.#entryFnName; }
    
    resourceScopeId() { return this.#resourceScopeId; }
    
    addBorrowedHandle() {
      if (this.#resourceScopeExited) {
        throw new Error('cannot add a borrow to an exited resource scope');
      }
      this.#resourceBorrowCount++;
    }
    
    removeBorrowedHandle() {
      if (this.#resourceBorrowCount === 0) {
        throw new Error('resource borrow count underflow');
      }
      this.#resourceBorrowCount--;
    }
    
    addResourceLender(table, handle) {
      if (this.#resourceScopeExited) {
        throw new Error('cannot add a lender to an exited resource scope');
      }
      this.#resourceLenders.push({ table, handle });
    }
    
    validateResourceBorrowScope() {
      if (this.#resourceScopeExited) { return; }
      // Stopping abandons guest stacks, including borrows they
      // have not had a chance to drop. This is not a normal return.
      if (STORE_TRAP.stopped) {
        this.#resourceLenders = [];
        this.#resourceScopeExited = true;
        RESOURCE_SCOPE_TASKS.delete(this.#resourceScopeId);
        return;
      }
      if (this.#resourceBorrowCount !== 0) {
        throw new WebAssemblyRuntimeError('borrow handles still remain at the end of the call');
      }
      for (const { table, handle } of this.#resourceLenders) {
        const idx = handle * 2;
        const lendCount = table[idx];
        if (!Number.isInteger(lendCount) || lendCount <= 0 || lendCount >= 2**30) {
          throw new Error('invalid resource lender state at scope exit');
        }
        table[idx] = lendCount - 1;
      }
      this.#resourceLenders = [];
      this.#resourceScopeExited = true;
      RESOURCE_SCOPE_TASKS.delete(this.#resourceScopeId);
    }
    
    completionPromise() { return this.#completionPromise; }
    settleCompletion() { this.#settleCompletionPromise(); }
    exitPromise() { return this.#exitPromise; }
    
    waitForProgress() {
      const { promise, resolve } = promiseWithResolvers();
      this.#progressWaiters.push(resolve);
      return promise;
    }
    
    notifyProgress() {
      const waiters = this.#progressWaiters;
      this.#progressWaiters = [];
      for (const resolve of waiters) { resolve(); }
    }
    
    isAsync() { return this.#isAsync; }
    isManualAsync() { return this.#isManualAsync; }
    isSync() { return !this.isAsync(); }
    
    getErrHandling() { return this.#errHandling; }
    
    hasCallback() { return this.#callbackFn !== null; }
    
    getReturnMemoryIdx() { return this.#memoryIdx; }
    setReturnMemoryIdx(idx) {
      if (idx === null) { return; }
      this.#memoryIdx = idx;
    }
    
    getReturnMemory() { return this.#memory; }
    // The string encoding of the lift, which `task.return` must match (null if unknown).
    getReturnStringEncoding() { return this.#stringEncoding ?? null; }
    setReturnMemory(m) {
      if (m === null) { return; }
      this.#memory = m;
    }
    
    getLiftMemory() { return this.#liftMemory; }
    setLiftMemory(m) { this.#liftMemory = m; }
    
    setReturnLowerFns(fns) { this.#returnLowerFns = fns; }
    getReturnLowerFns() { return this.#returnLowerFns; }
    
    calleeIsAsync() { return this.#calleeIsAsync === true; }
    
    setCalleeIsAsync(value) {
      if (typeof value !== 'boolean') { throw new TypeError('callee async state must be a boolean'); }
      this.#calleeIsAsync = value;
    }
    
    setParentSubtask(subtask) {
      if (!subtask || !(subtask instanceof AsyncSubtask)) { return }
      if (this.#parentSubtask) { throw new Error('parent subtask can only be set once'); }
      this.#parentSubtask = subtask;
    }
    
    getParentSubtask() { return this.#parentSubtask; }
    
    // Registers a newly-created thread as belonging to this task
    // and assigns it its real, *component-instance-scoped* id
    // -- threads are addressed instance-wide (not per-task) so that a
    // thread of one task can target a thread of another, e.g.
    // via `thread.resume-later`.
    addThread(thread, opts) {
      // Host (-1) tasks model host-side import handling: there is no
      // component instance behind them, so no instance thread table to
      // register with (and none may be materialised on their behalf).
      if (this.#componentIdx === -1) {
        thread.setId(++AsyncTask._HOST_THREAD_ID);
        this.#threads.push(thread);
        return thread;
      }
      this.#threads.push(thread);
      if (!opts?.indexOnEntry) {
        const cstate = getOrCreateAsyncState(this.#componentIdx);
        thread.setId(cstate.threads.insert(thread));
      }
      return thread;
    }
    
    // Canonical ABI `Task.enter_implicit_thread`: the implicit thread gets
    // its index in the instance's thread table once the task enters,
    // after any wait for backpressure or the exclusive lock, so a task
    // that is still waiting holds no index.
    #indexImplicitThread() {
      const thread = this.defaultThread();
      if (this.#componentIdx === -1 || !thread || thread.hasIndex()) { return; }
      const cstate = getOrCreateAsyncState(this.#componentIdx);
      thread.setId(cstate.threads.insert(thread));
    }
    
    // Unregisters a thread that has finished running, freeing its
    // instance-scoped id.
    removeThread(thread) {
      this.settleCompletion();
      const cstate = this.#componentIdx === -1
      ? null
      : getOrCreateAsyncState(this.#componentIdx);
      // A task that never entered holds no index to release.
      if (cstate && thread.hasIndex()) { cstate.threads.remove(thread.id()); }
      this.#threads = this.#threads.filter(t => t !== thread);
      
      // The last thread of a task may exit before the task resolves. That
      // is not a trap (Canonical ABI `Task.exit_implicit_thread`,
      // component-model#767): the task stays unresolved for good, and only
      // a caller that waits on it is affected.
      if (cstate && this.#threads.length === 0 && !this.isResolvedState() && !this.isRejected()) {
        cstate.noteUnresolvedExit(this);
      }
      // A thread exiting returns control to a sync call in progress,
      // which goes on only if it can (Canonical ABI `canon_lift`).
      cstate?.checkSyncCallBlocked();
      
      if (this.#exited && this.#threads.length === 0) {
        clearCurrentThread(this.#componentIdx, this.#id);
      }
    }
    
    // The thread created alongside this task (always the first
    // one registered). Used by task-level callback dispatch and
    // exit cleanup, which operate on the task rather than an
    // explicitly identified thread.
    defaultThread() { return this.#threads[0]; }
    
    // TODO(threads): this is very inefficient, we can pass along a root task,
    // and ideally do not need this once thread support is in place
    getRootTask() {
      let currentSubtask = this.getParentSubtask();
      let task = this;
      while (currentSubtask) {
        task = currentSubtask.getParentTask();
        currentSubtask = task.getParentSubtask();
      }
      return task;
    }
    
    setPostReturnFn(f) {
      if (!f) { return; }
      if (this.#postReturnFn) { throw new Error('postReturn fn can only be set once'); }
      this.#postReturnFn = f;
    }
    
    setCallbackFn(f, name) {
      if (!f) { return; }
      if (this.#callbackFn) { throw new Error('callback fn can only be set once'); }
      this.#callbackFn = f;
      this.#callbackFnName = name;
    }
    
    getCallbackFnName() {
      if (!this.#callbackFnName) { return undefined; }
      return this.#callbackFnName;
    }
    
    runCallbackFn(...args) {
      if (!this.#callbackFn) { throw new Error('no callback function has been set for task'); }
      if (this.#callbackFn._jcoMaySuspend === false) {
        return _withGlobalCurrentThreadMeta({
          taskID: this.#id,
          threadID: this.defaultThread().id(),
          componentIdx: this.#componentIdx,
          fn: () => this.#callbackFn.apply(null, args),
        });
      }
      return _withGlobalCurrentThreadMetaAsync({
        taskID: this.#id,
        threadID: this.defaultThread().id(),
        componentIdx: this.#componentIdx,
        fn: () => { return this.#callbackFn.apply(null, args); }
      });
    }
    
    getCalleeParams() {
      if (!this.#getCalleeParamsFn) { throw new Error('missing/invalid getCalleeParamsFn'); }
      return this.#getCalleeParamsFn();
    }
    
    // Whether this task's stack can suspend at all. Legacy manually-async
    // exports are sync-typed in the component but use JSPI precisely so
    // their guest stack may suspend. A sync-typed task whose stack can
    // suspend decides whether it may block when it blocks: it traps only
    // if none of its instance's threads is ready (see `beginSyncCall`).
    mayBlock() { return this.isAsync() || this.isManualAsync() || this.isResolvedState() || this.#funcTypeIsAsync }
    // (an async-typed function may block however it was lifted)
    setFuncTypeIsAsync(v) { this.#funcTypeIsAsync = v; }
    
    // Record that this task is a call of a non-async-typed guest function,
    // in progress until the task resolves. Until then, only threads of its
    // instance are scheduled, and a block with none of them ready traps
    // (Canonical ABI `canon_lift`).
    beginSyncCall() {
      if (this.#syncCall || this.#funcTypeIsAsync || this.#componentIdx === -1 || this.isResolvedState()) {
        return;
      }
      this.#syncCall = true;
      getOrCreateAsyncState(this.#componentIdx).beginSyncCall(this);
    }
    // Tasks entered for host-side import handling are not guest calls.
    #beginGuestSyncCall() {
      if (this.#callingWasmExport) { this.beginSyncCall(); }
    }
    #endSyncCall() {
      if (!this.#syncCall) { return; }
      this.#syncCall = false;
      getOrCreateAsyncState(this.#componentIdx).endSyncCall(this);
    }
    // The interned result type of the task's function (checked by `task.return`)
    setReturnResultTypeIdx(v) { this.#returnResultTypeIdx = v; }
    returnResultTypeIdx() { return this.#returnResultTypeIdx; }
    
    mayEnter(task) {
      const cstate = getOrCreateAsyncState(this.#componentIdx);
      if (cstate.hasBackpressure()) {
        _debugLog('[AsyncTask#mayEnter()] disallowed due to backpressure', { taskID: this.#id });
        return false;
      }
      if (!cstate.callingSyncImport()) {
        _debugLog('[AsyncTask#mayEnter()] disallowed due to sync import call', { taskID: this.#id });
        return false;
      }
      const callingSyncExportWithSyncPending = cstate.callingSyncExport && !task.isAsync;
      if (!callingSyncExportWithSyncPending) {
        _debugLog('[AsyncTask#mayEnter()] disallowed due to sync export w/ sync pending', { taskID: this.#id });
        return false;
      }
      return true;
    }
    
    enterSync() {
      if (this.needsExclusiveLock()) {
        const cstate = getOrCreateAsyncState(this.#componentIdx);
        if (!cstate.isExclusivelyLocked()) {
          cstate.exclusiveLock(this.#id);
        } else {
          // A host-called sync export arriving while another
          // task's turn holds the lock: synchronous entry
          // cannot wait, and historically this entry silently
          // stole the hold. Run without the lock instead --
          // the holder's bookkeeping stays intact and its
          // release still pairs
          this.#lockFreeEntry = true;
          _debugLog('[AsyncTask#enterSync()] entering without exclusive lock', {
            taskID: this.#id,
            componentIdx: this.#componentIdx,
          });
        }
      }
      this.#indexImplicitThread();
      this.#beginGuestSyncCall();
      return true;
    }
    
    tryEnter() {
      if (this.#entered) {
        throw new Error(`task with ID [${this.#id}] should not be entered twice`);
      }
      
      if (this.deliverPendingCancel({ cancellable: true })) {
        this.cancel();
        return false;
      }
      
      const cstate = getOrCreateAsyncState(this.#componentIdx);
      if (!this.#isAsyncEntry()) {
        this.#entered = true;
        this.#indexImplicitThread();
        this.#beginGuestSyncCall();
        return true;
      }
      // Canonical ABI `Task.enter_implicit_thread`: while other tasks
      // wait to enter, a new entry waits at least once as well.
      if (cstate.numWaitingToEnter() > 0 || !this.#mayEnter(cstate)) { return null; }
      if (this.needsExclusiveLock()) { cstate.exclusiveLock(this.#id); }
      
      if (this.deliverPendingCancel({ cancellable: true })) {
        cstate.exclusiveRelease(this.#id);
        this.cancel();
        return false;
      }
      
      this.#entered = true;
      this.#indexImplicitThread();
      this.#beginGuestSyncCall();
      return true;
    }
    
    enterHost() {
      if (this.#entered) {
        throw new Error(`task with ID [${this.#id}] should not be entered twice`);
      }
      
      // If cancellation was requested before the task was entered, resolve
      // as cancelled without ever running host code
      if (this.deliverPendingCancel({ cancellable: true })) {
        this.cancel();
        return false;
      }
      
      getOrCreateAsyncState(this.#componentIdx);
      
      this.#entered = true;
      // A guest task may be synchronously blocked in this
      // host entry. Propagate that boundary so an async
      // cancellation driver can yield BLOCKED while the host
      // operation is outstanding.
      const parentTask = this.#parentSubtask?.getParentTask();
      if (
      parentTask?.taskState() === AsyncTask.State.CANCEL_DELIVERED
      || (parentTask && !parentTask.hasCallback())
      ) {
        parentTask.notifyProgress();
      }
      return this.#entered;
    }
    
    async enter(opts) {
      _debugLog('[AsyncTask#enter()] args', {
        taskID: this.#id,
        componentIdx: this.#componentIdx,
        subtaskID: this.getParentSubtask()?.id(),
        args: opts,
        entryFnName: this.#entryFnName,
      });
      
      if (opts?.isHost) { return this.enterHost(); }
      
      if (this.#entered) {
        throw new Error(`task with ID [${this.#id}] should not be entered twice`);
      }
      
      // If cancellation was requested before the task was entered, resolve
      // as cancelled without ever running guest code
      if (this.deliverPendingCancel({ cancellable: true })) {
        this.cancel();
        return false;
      }
      
      const cstate = getOrCreateAsyncState(this.#componentIdx);
      
      // NOTE: concurrent task lifetimes within one component instance are
      // permitted by the Component Model: entry is governed by the
      // backpressure and exclusive-lock checks below (the lock is held per
      // execution turn, not for the task's lifetime).
      //
      // Serializing entire task lifetimes here (the former "execution slot" queue)
      // deadlocks pipelines where a parked long-lived task's progress depends on a
      // later entry into the same component.
      
      // Calls to sync-typed functions are not subject to backpressure or
      // the exclusive lock, and enter immediately.
      if (!this.#isAsyncEntry()) {
        this.#entered = true;
        this.#indexImplicitThread();
        this.#beginGuestSyncCall();
        return this.#entered;
      }
      
      let entered = false;
      try {
        entered = await this.#enterImplicitThread(cstate);
        return entered;
      } finally {
        if (!entered) { this.endInitialInvocation(); }
      }
    }
    
    // The initial invocation of this task ended (it returned, blocked or trapped):
    // the next entry into the instance may be admitted (Canonical ABI
    // `Store.invoke` runs a call until it first blocks or returns).
    endInitialInvocation() {
      if (!this.#holdsEntrySlot) { return; }
      this.#holdsEntrySlot = false;
      getOrCreateAsyncState(this.#componentIdx).endEntry(this.#id);
    }
    
    // The task's thread blocked: its initial invocation is over, and so is the
    // initial invocation of each caller that waits on it through a synchronous
    // lowering, since that caller's thread blocks with it (Canonical ABI
    // `canon_lower`, whose synchronous caller waits once the callee's
    // thread has blocked).
    endInitialInvocationOnBlock() {
      let task = this;
      for (;;) {
        task.endInitialInvocation();
        const subtask = task.getParentSubtask();
        if (subtask === null || subtask === undefined || subtask.isAsync) { return; }
        task = subtask.getParentTask();
      }
    }
    
    // Whether entry into this task's instance is subject to backpressure
    // and, when the task needs it, the exclusive lock. In the Canonical ABI
    // (`Task.enter_implicit_thread`) that is decided by the callee's
    // function type alone, not by how the caller lowered the call.
    #isAsyncEntry() {
      return this.#componentIdx !== -1 && this.#callingWasmExport && this.#funcTypeIsAsync;
    }
    
    // The condition an entering task waits for (Canonical ABI
    // `has_backpressure`), plus jco's entry slot (see `beginEntry`). A
    // stackful task does not need the exclusive lock, so it does not wait
    // for it.
    #mayEnter(cstate) {
      if (cstate.entrySlotBusy(this.#id) || cstate.hasBackpressure()) { return false; }
      return !this.needsExclusiveLock() || !cstate.isExclusivelyLocked();
    }
    
    // Canonical ABI `Task.enter_implicit_thread`. A task waits when it may
    // not enter yet or other tasks are already waiting to; it then waits
    // only for its own condition, so it is never held behind a waiting task
    // that needs the exclusive lock when it does not need the lock itself.
    async #enterImplicitThread(cstate) {
      // A task held back only by jco's entry slot is not waiting to
      // enter in the Canonical ABI's sense: the slot stands for the
      // initial invocation of an entry the Canonical ABI would have run to
      // completion already. It waits until the slot is offered to it, then
      // checks its own condition like any other entry.
      if (cstate.numWaitingToEnter() === 0 && cstate.entrySlotBusy(this.#id)) {
        await cstate.waitForEntrySlot(this.#id);
      }
      try {
        return await this.#enterImplicitThreadAfterSlotWait(cstate);
      } finally {
        // Entering takes up the offer; otherwise the slot passes on.
        cstate.passEntrySlot(this.#id);
      }
    }
    async #enterImplicitThreadAfterSlotWait(cstate) {
      // Cancelled before it started while it waited to be offered the
      // entry slot: the task was retired already and must not run.
      if (this.isResolvedState() || this.isCancelled()) { return false; }
      let keepGoing = true;
      if (cstate.numWaitingToEnter() > 0 || !this.#mayEnter(cstate)) {
        // This task waits through the scheduler, so other entries
        // may take the slot meanwhile.
        cstate.passEntrySlot(this.#id);
        cstate.addWaitingToEnter();
        try {
          // Another entry may run between this task becoming ready and
          // resuming, so the condition is checked again once resumed.
          do {
            keepGoing = await this.waitUntil({
              readyFn: () => this.#mayEnter(cstate),
              cancellable: true,
            });
          } while (keepGoing && !this.isResolvedState() && !this.isCancelled() && !this.#mayEnter(cstate));
        } finally {
          cstate.removeWaitingToEnter();
        }
        // Cancelled before it started while it waited: the task was
        // retired already.
        if (this.isResolvedState() || this.isCancelled()) { return false; }
        if (!keepGoing && this.#state === AsyncTask.State.CANCEL_DELIVERED) {
          this.cancel();
          return false;
        }
      }
      
      // The store may have trapped (e.g. a deadlock was detected) while
      // this task waited to enter: it must not run, and its call fails
      // with that trap.
      try {
        cstate.throwIfInterrupted();
      } catch (err) {
        this.setErrored(err);
        return false;
      }
      if (!keepGoing) { return false; }
      
      // Cancellation can be requested while entry is waiting. Do not
      // execute the guest for a task that should no longer start.
      if (this.deliverPendingCancel({ cancellable: true })) {
        this.cancel();
        return false;
      }
      
      // The initial invocation runs under this hold, and the driver loop
      // releases and re-acquires it per turn thereafter.
      if (this.needsExclusiveLock()) { cstate.exclusiveLock(this.#id); }
      cstate.beginEntry(this.#id);
      this.#holdsEntrySlot = true;
      this.#entered = true;
      this.#indexImplicitThread();
      this.#beginGuestSyncCall();
      return this.#entered;
    }
    
    isRunningState() { return this.#state !== AsyncTask.State.RESOLVED; }
    isResolvedState() { return this.#state === AsyncTask.State.RESOLVED; }
    isResolved() { return this.#state === AsyncTask.State.RESOLVED; }
    isExited() { return this.#exited; }
    hasEntered() { return this.#entered; }
    
    async waitUntil(opts) {
      const { readyFn, cancellable } = opts;
      _debugLog('[AsyncTask#waitUntil()] args', { taskID: this.#id, args: { cancellable } });
      
      // TODO(fix): check for cancel
      // TODO(fix): determinism
      
      const keepGoing = await this.suspendUntil({
        readyFn,
        cancellable,
      });
      
      return keepGoing;
    }
    
    async yieldUntil(opts) {
      const { readyFn, cancellable } = opts;
      _debugLog('[AsyncTask#yieldUntil()]', {
        taskID: this.#id,
        args: {
          cancellable,
        },
        componentIdx: this.#componentIdx,
      });
      
      // A callback YIELD is an explicit request to let other work run.
      // Unlike waits whose condition is already ready, it must always
      // suspend for at least one scheduler turn.
      const keepGoing = await this.immediateSuspend({ readyFn, cancellable });
      if (keepGoing) {
        return {
          code: ASYNC_EVENT_CODE.NONE,
          payload0: 0,
          payload1: 0,
        };
      }
      
      return {
        code: ASYNC_EVENT_CODE.TASK_CANCELLED,
        payload0: 0,
        payload1: 0,
      };
    }
    
    async suspendUntil(opts) {
      const { cancellable, readyFn } = opts;
      _debugLog('[AsyncTask#suspendUntil()] args', {
        taskID: this.#id,
        args: {
          cancellable,
        },
        componentIdx: this.#componentIdx,
      });
      
      const pendingCancelled = this.deliverPendingCancel({ cancellable });
      if (pendingCancelled) { return false; }
      
      const completed = await this.immediateSuspendUntil({ readyFn, cancellable });
      return completed;
    }
    
    suspendUntilCallback(opts, onResume) {
      const { cancellable, readyFn } = opts;
      if (this.deliverPendingCancel({ cancellable })) {
        onResume(false);
        return;
      }
      
      const cstate = getOrCreateAsyncState(this.#componentIdx);
      cstate.suspendTask({
        task: this,
        cancellable,
        readyFn: () => {
          if (cancellable && this.#state === AsyncTask.State.CANCEL_PENDING) {
            return true;
          }
          return readyFn();
        },
        onResume: (keepGoing) => {
          if (keepGoing && this.deliverPendingCancel({ cancellable })) {
            keepGoing = false;
          }
          onResume(keepGoing);
        },
      });
    }
    
    // TODO(threads): equivalent to thread.suspend_until()
    async immediateSuspendUntil(opts) {
      const { cancellable, readyFn } = opts;
      _debugLog('[AsyncTask#immediateSuspendUntil()] args', {
        args: {
          cancellable,
          readyFn,
        },
        taskID: this.#id,
        componentIdx: this.#componentIdx,
      });
      
      const ready = readyFn();
      if (ready && ASYNC_DETERMINISM === 'random') {
        const coinFlip = _coinFlip();
        if (coinFlip) { return true }
      }
      
      const keepGoing = await this.immediateSuspend({ cancellable, readyFn });
      return keepGoing;
    }
    
    async immediateSuspend(opts) {
      // Entry can wait on backpressure before a guest register window exists.
      const cstate = getOrCreateAsyncState(this.#componentIdx);
      const thread = this.#entered
      ? cstate.threads.get(_getGlobalCurrentThreadMeta(this.#componentIdx).threadID)
      : this.defaultThread();
      if (!thread || thread.task() !== this) { throw new Error('invalid current thread for wait'); }
      // Suspending a core Wasm stack retains the task's exclusive
      // lock. Only a callback return releases it between turns.
      return thread.suspend({ ...opts, releaseLock: false });
    }
    
    deliverPendingCancel(opts) {
      const { cancellable } = opts;
      _debugLog('[AsyncTask#deliverPendingCancel()]', {
        args: { cancellable },
        taskID: this.#id,
        componentIdx: this.#componentIdx,
      });
      
      if (cancellable && this.#state === AsyncTask.State.CANCEL_PENDING) {
        this.#state = AsyncTask.State.CANCEL_DELIVERED;
        return true;
      }
      
      return false;
    }
    
    isCancelled() { return this.cancelled }
    cancellationRequested() { return this.cancelRequested; }
    cancellationPending() { return this.#state === AsyncTask.State.CANCEL_PENDING; }
    
    // Request cooperative cancellation of this task, called on behalf of a
    // supertask performing `subtask.cancel` on the subtask this task backs.
    //
    // The request is delivered at this task's next cancellable wait
    // (see suspendUntil/immediateSuspend), at which point the task is
    // expected to acknowledge via `task.cancel` or still resolve via
    // `task.return`.
    requestCancellation() {
      _debugLog('[AsyncTask#requestCancellation()] args', {
        taskID: this.#id,
        componentIdx: this.#componentIdx,
        state: this.#state,
      });
      if (this.isResolvedState() || this.cancelRequested) { return; }
      this.cancelRequested = true;
      if (this.#state === AsyncTask.State.INITIAL) {
        this.#state = AsyncTask.State.CANCEL_PENDING;
        // A task still waiting for backpressure or its
        // initial instance lock has no guest thread to
        // resume. Cancellation is therefore delivered
        // and acknowledged eagerly as
        // CANCELLED_BEFORE_STARTED.
        if (!this.#entered) {
          this.deliverPendingCancel({ cancellable: true });
          this.cancel();
          
          const cstate = getOrCreateAsyncState(this.#componentIdx);
          // `enter()` may already be parked either in the scheduler's
          // explicit-backpressure wait or in the exclusive-lock FIFO.
          // Wake/remove that entry work now so it cannot retain a timer,
          // waiter count, or lock-queue slot after cancellation.
          cstate.resumeTaskByID(this.#id);
          cstate.cancelExclusiveLockWaiter(this.#id);
          
          // No guest thread was registered, so no driver loop will call
          // `exit()`. Retire the task's JS bookkeeping explicitly.
          this.exit({ skipExclusiveLockCheck: true });
          return;
        }
      }
      // Nudge the component's tick loop so that any suspended cancellable
      // wait observes the pending cancellation promptly
      getOrCreateAsyncState(this.#componentIdx).runTickLoop();
    }
    
    cancel(args) {
      _debugLog('[AsyncTask#cancel()] args', { });
      if (this.taskState() !== AsyncTask.State.CANCEL_DELIVERED) {
        throw new WebAssemblyRuntimeError('`task.cancel` called by task which has not been cancelled');
      }
      this.validateResourceBorrowScope();
      this.cancelled = true;
      // Cancelled tasks resolve with no value (spec: `Task.cancel` calls
      // `on_resolve(None)`); an explicit error is only present on the
      // host-driven rejection path (see `reject()`).
      this.onResolve(args?.error ?? null);
      this.#state = AsyncTask.State.RESOLVED;
      this.#endSyncCall();
      // A task cancelled before entry has no driver loop that can
      // report its exit. Entered tasks notify after releasing their
      // component turn in `exit()`.
      if (!this.#entered) { this.notifyProgress(); }
    }
    
    onResolve(taskValue) {
      const handlers = this.#onResolveHandlers;
      this.#onResolveHandlers = [];
      for (const f of handlers) {
        try {
          f(taskValue);
        } catch (err) {
          _debugLog("[AsyncTask#onResolve] error during task resolve handler", err);
          throw err;
        }
      }
      
      // Rejections are control-flow failures, not canonical ABI results.
      // Propagate them through the subtask chain without running return
      // lowering or post-return hooks for a successful result.
      if (this.#rejected) {
        this.#parentSubtask?.reject(taskValue);
        return;
      }
      
      // NOTE: if the parent subtask has already been resolved (e.g. it was
      // cancelled via `subtask.cancel` while this task was still pending),
      // this task's resolution must be discarded rather than delivered.
      const parentSubtaskPending = this.#parentSubtask && !this.#parentSubtask.isResolved();
      const taskReturned = !this.isCancelled();
      
      if (parentSubtaskPending && taskReturned) {
        const meta = this.#parentSubtask.getCallMetadata();
        // Run the rturn fn if it has not already been called -- this *should* have happened in
        // `task.return`, but some paths do not go through task.return (e.g. async lower of sync fn
        // which goes through prepare + async-start-call)
        if (meta.returnFn && !meta.returnFnCalled) {
          _debugLog('[AsyncTask#onResolve()] running returnFn', {
            componentIdx: this.#componentIdx,
            taskID: this.#id,
            subtaskID: this.#parentSubtask.id(),
          });
          const callerTask = this.#parentSubtask.getParentTask();
          meta.returnFnResult = _withGlobalCurrentThreadMeta({
            taskID: callerTask.id(),
            threadID: meta.callerThreadID,
            componentIdx: callerTask.componentIdx(),
            fn: () => meta.returnFn.apply(null, [taskValue, meta.resultPtr]),
          });
          meta.returnFnCalled = true;
        }
      }
      
      if (this.#postReturnFn && taskReturned) {
        _debugLog('[AsyncTask#onResolve()] running post return ', {
          componentIdx: this.#componentIdx,
          taskID: this.#id,
        });
        try {
          _withGlobalCurrentThreadMeta({
            taskID: this.#id,
            threadID: this.defaultThread().id(),
            componentIdx: this.#componentIdx,
            fn: () => this.#postReturnFn(taskValue),
          });
        } catch (err) {
          err = _postReturnTrap(this.#componentIdx, err);
          this.reject(err);
          throw err;
        }
      }
      
      if (parentSubtaskPending) {
        this.#parentSubtask.onResolve(taskValue);
      }
    }
    
    registerOnResolveHandler(f) {
      this.#onResolveHandlers.push(f);
    }
    
    isRejected() { return this.#rejected; }
    
    isErrored() { return this.#errored; }
    setErrored(err) {
      // Preserve the originating trap when unwinding through
      // additional guest frames produces secondary traps (often
      // an `unreachable` after a call which was expected to trap).
      if (this.#errored === null) { this.#errored = err; }
    }
    
    stop(err) {
      this.reject(err);
      // A JSPI stack may still be awaiting a host import. Publish
      // rejection now, including for nested host tasks whose normal
      // completion is delivered through their parent subtask.
      this.#completionReady = true;
      this.#settleCompletionPromise();
    }
    
    reject(taskErr) {
      _debugLog('[AsyncTask#reject()] args', {
        componentIdx: this.#componentIdx,
        taskID: this.#id,
        parentSubtask: this.#parentSubtask,
        parentSubtaskID: this.#parentSubtask?.id(),
        entryFnName: this.entryFnName(),
        callbackFnName: this.#callbackFnName,
        errMsg: taskErr.message,
      });
      
      this.setErrored(taskErr);
      if (this.#rejected) { return; }
      
      // A task may call `task.return` before its callback exits.
      // A trap in cleanup or spawned work must still reject the
      // host call and poison the enclosing task chain.
      if (this.isResolvedState()) {
        this.#rejected = true;
        this.#errored = taskErr;
        const parentTask = this.#parentSubtask?.getParentTask();
        if (parentTask) { parentTask.reject(taskErr); }
        return;
      }
      
      this.#rejected = true;
      this.cancelRequested = true;
      this.#state = AsyncTask.State.CANCEL_PENDING;
      const cancelled = this.deliverPendingCancel({ cancellable: true });
      
      // TODO: do cleanup here to reset the machinery so we can run again?
      
      this.cancel({ error: taskErr });
      
      // A task whose threads all exited unresolved has no thread left to
      // settle its completion on exit, so settle it here.
      if (this.#exited && this.#threads.length === 0) {
        this.#settleCompletionPromise();
      }
    }
    
    resolve(results) {
      _debugLog('[AsyncTask#resolve()] args', {
        componentIdx: this.#componentIdx,
        taskID: this.#id,
        entryFnName: this.entryFnName(),
        callbackFnName: this.#callbackFnName,
      });
      
      if (this.#state === AsyncTask.State.RESOLVED) {
        if (this.#errored !== null) { throw this.#errored; }
        throw new WebAssemblyRuntimeError("task has already resolved");
      }
      
      this.validateResourceBorrowScope();
      
      this.#state = AsyncTask.State.RESOLVED;
      this.#endSyncCall();
      
      switch (results.length) {
        case 0:
        this.onResolve(undefined);
        break;
        case 1:
        this.onResolve(results[0]);
        break;
        default:
        _debugLog('[AsyncTask#resolve()] unexpected number of results', {
          componentIdx: this.#componentIdx,
          results,
          taskID: this.#id,
          subtaskID: this.#parentSubtask?.id(),
          entryFnName: this.#entryFnName,
          callbackFnName: this.#callbackFnName,
        });
        throw new Error('unexpected number of results');
      }
    }
    
    exit(args) {
      _debugLog('[AsyncTask#exit()]', {
        componentIdx: this.#componentIdx,
        taskID: this.#id,
      });
      
      this.endInitialInvocation();
      this.#endSyncCall();
      if (this.#exited)  { throw new Error("task has already exited"); }
      
      // Validate before publishing exit or running its handlers.
      // Otherwise a failed exit leaves #exited true, so the driver
      // cannot finish rejection cleanup and settle the host call.
      this.validateResourceBorrowScope();
      
      // Host (-1) tasks have no component instance (and so no async
      // state or exclusive lock); do not materialise one for them.
      const state = this.#componentIdx === -1
      ? null
      : getOrCreateAsyncState(this.#componentIdx);
      if (!state && this.#componentIdx !== -1) {
        throw new Error('missing async state for component [' + this.#componentIdx + ']');
      }
      
      if (state && !args?.skipExclusiveLockCheck && !this.#lockFreeEntry) {
        if (this.needsExclusiveLock() && !state.exclusivelyLockedBy(this.#id)) {
          throw new Error(`task [${this.#id}] exit: component [${this.#componentIdx}] should have been exclusively locked by it`);
        }
      }
      
      // Ownership-checked: releases only this task's own hold (a
      // task exiting while another task's turn holds the lock no
      // longer clears the foreign hold).
      if (state) { state.exclusiveRelease(this.#id); }
      this.notifyProgress();
      
      for (const f of this.#onExitHandlers) {
        try {
          f();
        } catch (err) {
          console.error("error during task exit handler", err);
          throw err;
        }
      }
      
      this.#exited = true;
      this.removeThread(this.defaultThread());
      if (this.#threads.length > 0) {
        clearCurrentThread(this.#componentIdx, this.#id, { preserveTask: true });
      }
    }
    
    needsExclusiveLock() {
      // Host (-1) tasks model host-side import handling: there is no
      // guest linear memory or executor state to protect, and host
      // calls from unrelated guest components would contend spuriously.
      if (this.#componentIdx === -1) { return false; }
      // Import-handler tasks (CallInterface) run host code nested
      // inside the calling guest turn, which already holds the
      // lock; only tasks that execute guest turns need it.
      if (!this.#callingWasmExport) { return false; }
      // Automatic backpressure only applies to async function
      // types. A sync-typed call may run ready callback threads
      // before returning, so holding this lock would deadlock it.
      if (!this.#funcTypeIsAsync) { return false; }
      // Canonical ABI `Task.needs_exclusive`: a sync-lifted or
      // callback-lifted callee needs the lock, a stackful one does not.
      // This depends on the callee's lift options, not on how the caller
      // lowered the call.
      return !this.#liftIsAsync() || this.hasCallback();
    }
    
    // Whether the callee was lifted async. Tasks that are not told the
    // lift options separately were created with them.
    #liftIsAsync() { return this.#calleeIsAsync ?? this.#isAsync; }
    
    createSubtask(args) {
      _debugLog('[AsyncTask#createSubtask()] args', args);
      const { componentIdx, childTask, callMetadata, fnName, isAsync, isManualAsync } = args;
      
      const cstate = getOrCreateAsyncState(this.#componentIdx);
      if (!cstate) {
        throw new Error(`invalid/missing async state for component idx [${componentIdx}]`);
      }
      
      const waitable = new Waitable({
        componentIdx: this.#componentIdx,
        target: `subtask (internal ID [${this.#id}])`,
      });
      
      const newSubtask = new AsyncSubtask({
        componentIdx,
        childTask,
        parentTask: this,
        callMetadata,
        isAsync,
        isManualAsync,
        fnName,
        waitable,
      });
      this.#subtasks.push(newSubtask);
      newSubtask.setTarget(`subtask (internal ID [${newSubtask.id()}], waitable [${waitable.idx()}], component [${componentIdx}])`);
      // The subtask gets a handle index in this task's table only once the
      // guest is given it (see `AsyncSubtask#ensureHandle`).
      return newSubtask;
    }
    
    getLatestSubtask() {
      return this.#subtasks.at(-1);
    }
    
    getSubtaskByWaitableRep(rep) {
      if (rep === undefined) { throw new TypeError('missing rep'); }
      return this.#subtasks.find(s => s.waitableRep() === rep);
    }
    
    currentSubtask() {
      _debugLog('[AsyncTask#currentSubtask()]');
      if (this.#subtasks.length === 0) { return undefined; }
      return this.#subtasks.at(-1);
    }
    
    removeSubtask(subtask) {
      if (this.#subtasks.length === 0) {
        throw new Error('cannot end current subtask: no current subtask');
      }
      this.#subtasks = this.#subtasks.filter(t => t !== subtask);
      return subtask;
    }
  }
  
  function _recordTrap(componentIdx, err, convertsRangeErrors = false) {
    // A built-in reading or writing guest memory past its end fails with a
    // DataView RangeError: that is the Canonical ABI's out-of-bounds trap.
    if (convertsRangeErrors && err instanceof RangeError) {
      err = new WebAssemblyRuntimeError('out of bounds memory access');
    }
    if (err instanceof WebAssemblyRuntimeError) {
      // (a trampoline without a static instance records against the
      // component whose guest code is running)
      const idx = componentIdx ?? CURRENT_TASK_META.current?.componentIdx;
      if (idx !== undefined && idx !== null) {
        getOrCreateAsyncState(idx).markTrapped(err);
      }
    }
    return err;
  }
  
  class AsyncThread {
    static State = {
      // Explicitly spawned (`thread.new-indirect`) threads start
      // here; the implicit thread of a task skips straight to
      // RUNNING since it is the task's own entry.
      NOT_STARTED: 'not-started',
      RUNNING: 'running',
      COMPLETED: 'completed',
    }
    
    // Component-instance-scoped id (the canonical ABI's
    // `Thread.index`) -- globally unique within the instance,
    // *not* per task, since a thread of one task may be
    // targeted (e.g. by `thread.resume-later`) by code
    // running in a different task of the same instance.
    // Assigned post-construction by `Task#addThread()`, or for an
    // implicit thread that waits to enter, once its task enters; the
    // task is the only code allowed to insert into the instance's
    // thread table.
    #id = null;
    #componentIdx;
    #task;
    #state;
    #startFn = null;
    #implicit;
    #awaitedCallee = null;
    storage = [0, 0];
    
    constructor (opts) {
      if (opts?.componentIdx === undefined) {
        throw new TypeError('missing component id during thread creation');
      }
      this.#componentIdx = opts.componentIdx;
      
      if (!opts?.task) {
        throw new TypeError('missing task during thread creation');
      }
      this.#task = opts.task;
      
      // Explicitly spawned threads provide a `startFn` and begin
      // NOT_STARTED; the task's own implicit thread has none and
      // is already running by the time it's constructed.
      if (opts.startFn) {
        this.#startFn = opts.startFn;
        this.#state = AsyncThread.State.NOT_STARTED;
      } else {
        this.#state = AsyncThread.State.RUNNING;
      }
      this.#implicit = !opts.startFn;
    }
    
    // Whether this is its task's implicit thread (not made by `thread.new-indirect`).
    isImplicit() { return this.#implicit; }
    
    // The callee task this thread waits on through a synchronous lowering.
    // Until the callee settles, the thread is blocked on it (Canonical ABI
    // `canon_lower`), even though its stack waits on the callee rather than
    // in the scheduler.
    awaitedCallee() { return this.#awaitedCallee; }
    setAwaitedCallee(task) { this.#awaitedCallee = task; }
    
    id() { return this.#id; }
    // Whether the thread has been given its index in the instance's thread table.
    hasIndex() { return this.#id !== null; }
    setId(id) {
      if (this.#id !== null) { throw new Error('thread id can only be assigned once'); }
      this.#id = id;
    }
    componentIdx() { return this.#componentIdx; }
    task() { return this.#task; }
    taskID() { return this.#task.id(); }
    state() { return this.#state; }
    
    // Delegate task-scoped bookkeeping that doesn't yet have a
    // thread-specific notion (cancellation, progress waiters,
    // the subtask this task is answering) to the owning task.
    isCancelled() { return this.#task.isCancelled(); }
    isRejected() { return this.#task.isRejected(); }
    notifyProgress() { return this.#task.notifyProgress(); }
    entryFnName() { return this.#task.entryFnName(); }
    getParentSubtask() { return this.#task.getParentSubtask(); }
    
    async suspend(opts) {
      const cstate = getOrCreateAsyncState(this.#componentIdx);
      const task = this.#task;
      task.endInitialInvocationOnBlock();
      task.settleCompletion();
      const { cancellable, readyFn, releaseLock = false } = opts;
      if (task.deliverPendingCancel({ cancellable })) { return false; }
      const reacquireLock = releaseLock && task.needsExclusiveLock() && cstate.exclusivelyLockedBy(task.id());
      if (reacquireLock) { cstate.exclusiveRelease(task.id()); }
      try {
        const keepGoing = await cstate.suspendThread({
          ...opts,
          thread: this,
          readyFn: () => (cancellable && task.cancellationPending()) || readyFn(),
        });
        cstate.throwIfInterrupted();
        if (keepGoing && task.deliverPendingCancel({ cancellable })) { return false; }
        return !!keepGoing;
      } finally {
        if (reacquireLock && !cstate.exclusivelyLockedBy(task.id())) {
          await cstate.acquireExclusiveLock(task.id());
        }
      }
    }
    
    // Begins running a NOT_STARTED (explicitly spawned) thread's
    // start function. Runs detached -- the caller (`thread.resume-later`)
    // does not wait for the thread to finish or even reach its first
    // suspension point.
    start() {
      if (this.#state !== AsyncThread.State.NOT_STARTED) {
        throw new Error(`cannot start thread [${this.#id}] in state [${this.#state}]`);
      }
      this.#state = AsyncThread.State.RUNNING;
      const startFn = this.#startFn;
      this.#startFn = null;
      
      _withGlobalCurrentThreadMetaAsync({
        threadID: this.#id,
        taskID: this.#task.id(),
        componentIdx: this.#componentIdx,
        fn: async () => {
          getOrCreateAsyncState(this.#componentIdx).throwIfInterrupted();
          return startFn();
        },
      }).then(() => {
        this.#state = AsyncThread.State.COMPLETED;
        this.#task.removeThread(this);
      }).catch((err) => {
        err = _recordTrap(this.#componentIdx, err);
        this.#state = AsyncThread.State.COMPLETED;
        _debugLog('[AsyncThread#start()] spawned thread errored', {
          threadID: this.#id,
          taskID: this.#task.id(),
          componentIdx: this.#componentIdx,
          err,
        });
        this.#task.setErrored(err);
        this.#task.reject(err);
        this.#task.removeThread(this);
      });
    }
  }
  
  function createNewCurrentImplicitThread(args) {
    _debugLog('[createNewCurrentImplicitThread()] args', args);
    const {
      componentIdx,
      isAsync,
      isManualAsync,
      preserveFutureResult,
      entryFnName,
      parentSubtaskID,
      callbackFnName,
      getCallbackFn,
      getParamsFn,
      stringEncoding,
      errHandling,
      getCalleeParamsFn,
      resultPtr,
      callingWasmExport,
      indexOnEntry,
    } = args;
    if (componentIdx === undefined || componentIdx === null) {
      throw new Error('missing/invalid component instance index while starting task');
    }
    let taskMetas = ASYNC_TASKS_BY_COMPONENT_IDX.get(componentIdx);
    const callbackFn = getCallbackFn ? getCallbackFn() : null;
    
    const newTask = new AsyncTask({
      componentIdx,
      isAsync,
      isManualAsync,
      preserveFutureResult,
      entryFnName,
      callbackFn,
      callbackFnName,
      stringEncoding,
      getCalleeParamsFn,
      resultPtr,
      errHandling,
      callingWasmExport,
    });
    
    const newTaskID = newTask.id();
    const newTaskMeta = { id: newTaskID, componentIdx, task: newTask };
    
    // Every task starts with a single implicit thread, registered
    // the same way as explicitly spawned ones (`thread.new-indirect`):
    // `addThread` assigns its real, instance-scoped id, unless the
    // thread is to be indexed once the task enters.
    const newThread = newTask.addThread(new AsyncThread({
      componentIdx,
      task: newTask,
    }), { indexOnEntry });
    const newThreadID = newThread.id();
    
    // NOTE: do not track host tasks
    ASYNC_CURRENT_TASK_IDS.push(newTaskID);
    ASYNC_CURRENT_COMPONENT_IDXS.push(componentIdx);
    
    if (!taskMetas) {
      taskMetas = [newTaskMeta];
      ASYNC_TASKS_BY_COMPONENT_IDX.set(componentIdx, [newTaskMeta]);
    } else {
      taskMetas.push(newTaskMeta);
    }
    
    return { task: newTask, thread: newThread, taskID: newTaskID, threadID: newThreadID };
  }
  
  function callResourceDestructor(args) {
    const { componentIdx, dtor, rep } = args;
    if (STORE_TRAP.stopped) { return; }
    
    // A destructor enters a separate synchronous call, even when
    // invoked from its own component. Its context slots must start
    // empty: SDK task hooks allocate and free a stack through them.
    // The enclosing task's register is restored after the call.
    
    const { task, threadID } = createNewCurrentImplicitThread({
      componentIdx,
      isAsync: false,
      callingWasmExport: true,
      entryFnName: '<resource-drop>',
    });
    task.enterSync();
    
    return _withGlobalCurrentThreadMeta({
      taskID: task.id(),
      threadID,
      componentIdx,
      fn: () => {
        try {
          const result = dtor(rep);
          task.resolve([]);
          task.exit();
          return result;
        } catch (err) {
          if (!task.isResolvedState()) {
            task.setErrored(err);
            task.reject(err);
          }
          if (!task.isExited()) {
            task.exit({ skipExclusiveLockCheck: true });
          }
          throw err;
        }
      },
    });
  }
  
  
  function getCurrentThread(componentIdx, threadID, taskID) {
    // Host (-1) tasks have no component instance, and so no thread table.
    if (componentIdx === -1) { return undefined; }
    if (threadID === undefined || threadID === null || threadID === 0) { return undefined; }
    
    const cstate = getOrCreateAsyncState(componentIdx);
    const thread = cstate.threads.get(threadID);
    if (!thread) { return undefined; }
    
    // Thread indices are recycled once a thread exits (the thread table
    // reuses freed slots) but task ids never are. A register that still
    // names an exited thread, e.g. during a post-return that runs after
    // its task exited, must not resolve to whichever newer thread took
    // the slot; callers then fall back as for a missing thread.
    if (taskID !== undefined && thread.taskID() !== taskID) { return undefined; }
    
    return { id: threadID, componentIdx, taskID: thread.taskID(), task: thread.task(), thread };
  }
  
  const I32_MAX= 2_147_483_647;
  
  const I32_MIN = -2_147_483_648;
  
  const _typeCheckValidI32 = (n) => typeof n === 'number' && n >= I32_MIN && n <= I32_MAX;
  
  
  function contextSet(ctx, value) {
    const { slot } = ctx;
    if (slot === undefined) { throw new TypeError("missing slot"); }
    if (!(_typeCheckValidI32(value))) { throw new Error('invalid value for context set (not valid i32)'); }
    
    // A guest function wrapped with fresh context slots uses those.
    // Otherwise guest code uses the register of its own component. A FACT
    // adapter has no component index, and a post-return may run after the
    // thread its component's register names has exited; both use the
    // executing thread.
    let storage = CURRENT_TASK_META.freshContextSlots;
    if (!storage && ctx.componentIdx !== undefined && ctx.componentIdx !== null) {
      const frame = CURRENT_TASK_META[ctx.componentIdx];
      storage = frame ? getCurrentThread(frame.componentIdx, frame.threadID, frame.taskID)?.thread?.storage : undefined;
    }
    if (!storage) {
      const frame = CURRENT_TASK_META.current;
      storage = frame ? getCurrentThread(frame.componentIdx, frame.threadID, frame.taskID)?.thread?.storage : undefined;
    }
    if (!storage) {
      throw new Error(`missing/incomplete global current thread meta for component idx [${ctx.componentIdx}] during context set`);
    }
    
    _debugLog('[contextSet()] args', { slot, value, storage, componentIdx: ctx.componentIdx });
    
    if (slot < 0 || slot >= storage.length) { throw new Error('invalid slot for current thread'); }
    storage[slot] = value;
  }
  
  
  function contextGet(ctx) {
    const { slot } = ctx;
    if (slot === undefined) { throw new TypeError("missing slot"); }
    
    // A guest function wrapped with fresh context slots uses those.
    // Otherwise guest code uses the register of its own component. A FACT
    // adapter has no component index, and a post-return may run after the
    // thread its component's register names has exited; both use the
    // executing thread.
    let storage = CURRENT_TASK_META.freshContextSlots;
    if (!storage && ctx.componentIdx !== undefined && ctx.componentIdx !== null) {
      const frame = CURRENT_TASK_META[ctx.componentIdx];
      storage = frame ? getCurrentThread(frame.componentIdx, frame.threadID, frame.taskID)?.thread?.storage : undefined;
    }
    if (!storage) {
      const frame = CURRENT_TASK_META.current;
      storage = frame ? getCurrentThread(frame.componentIdx, frame.threadID, frame.taskID)?.thread?.storage : undefined;
    }
    if (!storage) {
      throw new Error(`missing/incomplete global current thread meta for component idx [${ctx.componentIdx}] during context get`);
    }
    
    _debugLog('[contextGet()] args', { slot, storage, componentIdx: ctx.componentIdx });
    
    if (slot < 0 || slot >= storage.length) { throw new Error('invalid slot for current thread'); }
    return storage[slot];
  }
  
  
  function guardCannotLeave(componentIdx, fn, freshContextSlots = false) {
    return (...args) => {
      const state = getOrCreateAsyncState(componentIdx);
      const previousMayLeave = state.mayLeave;
      
      // A function which may not leave its component instance cannot
      // suspend, so it has finished by the time the call returns, even
      // where the call yields a promise.
      state.mayLeave = false;
      if (freshContextSlots) { CURRENT_TASK_META.freshContextSlots = [0, 0]; }
      try {
        return fn(...args);
      } finally {
        if (freshContextSlots) { CURRENT_TASK_META.freshContextSlots = undefined; }
        state.mayLeave = previousMayLeave;
      }
    };
  }
  
  
  function contextSlotAccessor(ctx, operation) {
    return operation === 'get'
    ? contextGet.bind(null, ctx)
    : contextSet.bind(null, ctx);
  }
  
  
  function getCurrentTask(componentIdx, taskID) {
    let usedGlobal = false;
    if (componentIdx === undefined || componentIdx === null) {
      throw new Error('missing component idx'); // TODO(fix)
      // componentIdx = ASYNC_CURRENT_COMPONENT_IDXS.at(-1);
      // usedGlobal = true;
    }
    
    const taskMetas = ASYNC_TASKS_BY_COMPONENT_IDX.get(componentIdx);
    if (taskMetas === undefined || taskMetas.length === 0) { return undefined; }
    
    if (taskID) {
      return taskMetas.find(meta => meta.task.id() === taskID);
    }
    
    // The task whose guest code is running is the one the metadata
    // wrappers record for the component (and restore when a suspended
    // stack resumes). The component's most recently created task may
    // be another one, e.g. a prepared callee that has not entered yet
    // while an earlier task of the component is suspended.
    const current = CURRENT_TASK_META[componentIdx];
    if (current && current.taskID !== undefined) {
      const currentMeta = taskMetas.find(meta => meta.task.id() === current.taskID);
      if (currentMeta) { return currentMeta; }
    }
    
    const taskMeta = taskMetas[taskMetas.length - 1];
    if (!taskMeta || !taskMeta.task) { return undefined; }
    
    return taskMeta;
  }
  
  function taskReturn(ctx) {
    const {
      componentIdx,
      getMemoryFn,
      memoryIdx,
      callbackFnIdx,
      liftFns,
      lowerFns,
      stringEncoding,
    } = ctx;
    const params = [...arguments].slice(1);
    const memory = getMemoryFn();
    let useDirectParams = ctx.useDirectParams;
    
    const { taskID } = _getGlobalCurrentThreadMeta(componentIdx);
    
    const taskMeta = getCurrentTask(componentIdx, taskID);
    if (!taskMeta) { throw new Error('failed to retrieve current task metadata'); }
    
    const task = taskMeta.task;
    if (!task) { throw new Error('invalid/missing current task in metadata'); }
    
    // Canonical ABI `canon_task_return` and `Task.return_`: every check runs
    // before any result is delivered to the caller.
    if (!getOrCreateAsyncState(componentIdx).mayLeave) {
      throw new WebAssemblyRuntimeError('cannot leave component instance');
    }
    // JSPI wrapping does not change the canonical lift option.
    if (!task.calleeIsAsync()) {
      throw new WebAssemblyRuntimeError('task.return requires an async canonical lift');
    }
    const expectedResultType = task.returnResultTypeIdx();
    if (expectedResultType !== null && ctx.resultTypeIdx !== undefined && ctx.resultTypeIdx !== expectedResultType) {
      throw new WebAssemblyRuntimeError('task.return result type does not match the function type');
    }
    // `LiftOptions.equal` compares memories as instances: different indices
    // may name the same memory. A `task.return` naming no memory is accepted,
    // as the component-model tests (`async/big-interleaving-test.wast`) expect.
    const liftMemory = task.getLiftMemory();
    if (memory != null && liftMemory !== undefined && memory !== liftMemory) {
      _debugLog("[taskReturn()] mismatched memories", { memoryIdx, liftMemory });
      throw new WebAssemblyRuntimeError('task.return memory does not match the lift memory');
    }
    const expectedStringEncoding = task.getReturnStringEncoding();
    if (expectedStringEncoding && stringEncoding && expectedStringEncoding !== stringEncoding) {
      throw new WebAssemblyRuntimeError(
      `task.return string encoding [${stringEncoding}] does not match task [${expectedStringEncoding}]`,
      );
    }
    if (task.isResolvedState()) {
      throw task.isErrored() ?? new WebAssemblyRuntimeError("task has already resolved");
    }
    task.validateResourceBorrowScope();
    
    _debugLog('[taskReturn()] args', {
      componentIdx,
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      callbackFnIdx,
      memoryIdx,
      liftFns,
      lowerFns,
      params,
    });
    
    // If we are in a subtask, and have a fused helper function provided to use
    // via PrepareCall, we can use that function rather than performing lifting manually.
    //
    // See also documentation on `HostIntrinsic::PrepareCall`
    const subtaskCallMetadata = task.getParentSubtask()?.getCallMetadata();
    if (subtaskCallMetadata?.returnFn && !subtaskCallMetadata.returnFnCalled) {
      _debugLog('[taskReturn()] calling return fn on subtask', {
        componentIdx,
        taskID: task.id(),
        subtaskID: task.getParentSubtask()?.id(),
        returnFnParams: [...params, subtaskCallMetadata.resultPtr],
      });
      const callerTask = task.getParentSubtask().getParentTask();
      const res = _withGlobalCurrentThreadMeta({
        taskID: callerTask.id(),
        threadID: subtaskCallMetadata.callerThreadID,
        componentIdx: callerTask.componentIdx(),
        fn: () => subtaskCallMetadata.returnFn.apply(null, [...params, subtaskCallMetadata.resultPtr]),
      });
      // For sync-lowered calls the fused [return-call] helper returns
      // the lowering's flat result directly; stash it for
      // _syncStartCall to return to the blocked caller.
      subtaskCallMetadata.returnFnResult = res;
      subtaskCallMetadata.returnFnCalled = true;
      task.resolve([]);
      return;
    }
    
    task.callbackFnIdx = callbackFnIdx;
    
    if (!memory && liftFns.length > 4) {
      _debugLog("[taskReturn()] memory not present for max async flat lifts");
      throw new Error('memory must be present if more than max async flat lifts are performed');
    }
    
    let liftCtx = { memory, useDirectParams, params, componentIdx, stringEncoding };
    if (!useDirectParams) {
      if (!memory) {
        _debugLog('missing memory despite indirect param usage', { useDirectParams, liftCtx, ctx });
        throw new Error('missing memory despite indirect param usage');
      }
      liftCtx.storagePtr = params[0] >>> 0;
      liftCtx.storageLen = params[1];
    }
    
    const liftedResults = [];
    _debugLog('[taskReturn()] lifting results out of memory', { liftCtx });
    for (const liftFn of liftFns) {
      if (liftCtx.storageLen !== undefined && liftCtx.storageLen <= 0) {
        _debugLog(`[taskReturn()] ran out of range while writing storageLen = [${liftCtx.storageLen}]`);
        throw new Error('ran out of storage while writing');
      }
      const [ val, newLiftCtx ] = liftFn(liftCtx);
      liftCtx = newLiftCtx;
      liftedResults.push(val);
    }
    
    task.resolve(liftedResults);
  }
  
  function subtaskDrop(componentIdx, subtaskWaitableRep) {
    _debugLog('[subtaskDrop()] args', { componentIdx, subtaskWaitableRep });
    
    const cstate = getOrCreateAsyncState(componentIdx);
    if (!cstate.mayLeave) { throw new WebAssemblyRuntimeError('component is not marked as may leave, cannot drop subtask'); }
    
    const subtask = cstate.handles.get(subtaskWaitableRep);
    if (!(subtask instanceof AsyncSubtask)) {
      throw new WebAssemblyRuntimeError('invalid subtask handle for drop');
    }
    
    cstate.handles.remove(subtaskWaitableRep);
    subtask.drop();
  }
  
  
  function subtaskCancel(componentIdx, isAsync, subtaskRep, slowOnly = false) {
    _debugLog('[subtaskCancel()] args', { componentIdx, isAsync, subtaskRep });
    
    const state = getOrCreateAsyncState(componentIdx);
    if (!state.mayLeave) { throw new WebAssemblyRuntimeError('component instance is not marked as may leave, cannot cancel subtask'); }
    
    const subtask = state.handles.get(subtaskRep);
    if (!(subtask instanceof AsyncSubtask)) {
      throw new WebAssemblyRuntimeError('missing/invalid subtask [' + subtaskRep + '] specified for cancel in component instance');
    }
    if (subtask.resolveDelivered()) {
      throw new WebAssemblyRuntimeError('`subtask.cancel` called after terminal status delivered');
    }
    // Even an async cancel claims the resolution event, which a waitable set could otherwise take.
    if (subtask.getWaitable().isInSet()) {
      throw new WebAssemblyRuntimeError("waitable cannot be used synchronously while added to a waitable set");
    }
    
    const finishCancel = () => {
      // Consume the subtask's pending resolution event (which also marks the
      // resolution as delivered), then hand the final state back to core wasm.
      // Legal states here: RETURNED, CANCELLED_BEFORE_STARTED, CANCELLED_BEFORE_RETURNED.
      if (subtask.hasPendingEvent()) { subtask.getPendingEvent(); }
      if (!subtask.resolveDelivered()) { subtask.deliverResolve(); }
      
      return subtask.getStateNumber();
    };
    
    // Block the current task until the subtask resolves, as its synchronous waiter.
    const waitForResolve = (task) => {
      const waitable = subtask.getWaitable();
      waitable.setSyncWaiter(true);
      return task.waitUntil({
        cancellable: false,
        readyFn: () => subtask.isResolved(),
      }).finally(() => waitable.setSyncWaiter(false)).then(finishCancel);
    };
    
    if (subtask.cancellationRequested()) {
      if (!slowOnly) {
        throw new WebAssemblyRuntimeError('cancellation has already been requested for this subtask');
      }
      if (subtask.isResolved()) { return finishCancel(); }
      
      if (subtask.cancelProgress) {
        const progress = subtask.cancelProgress;
        subtask.cancelProgress = null;
        return progress.then(() => {
          if (subtask.isResolved()) { return finishCancel(); }
          if (isAsync) { return 0xFFFFFFFF; }
          const { taskID } = _getGlobalCurrentThreadMeta(componentIdx);
          const taskMeta = getCurrentTask(componentIdx, taskID);
          if (!taskMeta || !taskMeta.task) { throw new Error('invalid/missing async task'); }
          return waitForResolve(taskMeta.task);
        });
      }
      
      const { taskID } = _getGlobalCurrentThreadMeta(componentIdx);
      const taskMeta = getCurrentTask(componentIdx, taskID);
      if (!taskMeta || !taskMeta.task) { throw new Error('invalid/missing async task'); }
      return waitForResolve(taskMeta.task);
    }
    
    let cancellationWillCompleteAsync = false;
    
    if (!subtask.isResolved()) {
      const childTask = subtask.getChildTask();
      subtask.requestCancellation();
      
      if (!subtask.isResolved()) {
        // Cancellation may resume only the cancelled task's
        // implicit callback thread, and only while that thread is
        // parked cancellably in its event loop. No other ready
        // thread in the component instance may run here.
        if (childTask?.hasCallback()) {
          const childState = getOrCreateAsyncState(childTask.componentIdx());
          if (childState.suspendedTaskCancellable(childTask.id()) &&
          childState.suspendedTaskReady(childTask.id())) {
            const progress = childTask.waitForProgress();
            if (!childState.resumeTaskByID(childTask.id())) {
              throw new Error('failed to resume cancelled callback task');
            }
            cancellationWillCompleteAsync = true;
            subtask.cancelProgress = progress;
          }
        }
      }
      
      if (!subtask.isResolved()) {
        // The resumed callee blocked again: async-lowered cancels
        // report BLOCKED (resolution will arrive via a later SUBTASK event),
        // while sync-lowered cancels block the current task until the
        // subtask resolves.
        if (isAsync) {
          // -1 is the canonical BLOCKED status. -2 is an
          // internal signal consumed by the conditional JSPI
          // trampoline when a cancellable child was resumed but
          // its suspended Wasm stack must finish in a microtask.
          return cancellationWillCompleteAsync ? 0xFFFFFFFE : 0xFFFFFFFF;
        }
        
        // The fast half of the conditional JSPI trampoline
        // cannot return a Promise. Signal that the slow,
        // suspending half must finish the synchronous cancel.
        if (!slowOnly) { return 0xFFFFFFFE; }
        
        const { taskID } = _getGlobalCurrentThreadMeta(componentIdx);
        const taskMeta = getCurrentTask(componentIdx, taskID);
        if (!taskMeta || !taskMeta.task) { throw new Error('invalid/missing async task'); }
        return waitForResolve(taskMeta.task);
      }
    }
    
    return finishCancel();
  }
  
  function taskCancel(componentIdx) {
    _debugLog('[taskCancel()] args', { componentIdx });
    
    const state = getOrCreateAsyncState(componentIdx);
    if (!state.mayLeave) {
      throw new WebAssemblyRuntimeError('component instance is not marked as may leave, cannot be cancelled');
    }
    
    const { taskID } = _getGlobalCurrentThreadMeta(componentIdx);
    
    const taskMeta = getCurrentTask(componentIdx, taskID);
    if (!taskMeta) { throw new Error('invalid/missing async task meta'); }
    
    const task = taskMeta.task;
    if (!task) { throw new Error('invalid/missing async task'); }
    
    // Canonical ABI `canon_task_cancel`: only an async-lifted task can be cancelled.
    if (!task.calleeIsAsync()) {
      throw new WebAssemblyRuntimeError('task.cancel requires an async canonical lift');
    }
    
    task.cancel();
  }
  const ASYNC_BLOCKED_CODE = 0xFFFF_FFFF;
  function unpackCallbackResult(result) {
    if (!(_typeCheckValidI32(result))) { throw new Error('invalid callback return value [' + result + '], not a valid i32'); }
    const eventCode = result & 0xF;
    // Canonical ABI `unpack_callback_result`: EXIT, YIELD and WAIT are the only codes.
    if (eventCode > 2) {
      throw new WebAssemblyRuntimeError('unsupported callback code: ' + eventCode);
    }
    if (result < 0 || result >= 2**32) { throw new WebAssemblyRuntimeError('invalid callback result'); }
    // TODO: table max length check?
    const waitableSetRep = result >> 4;
    return [eventCode, waitableSetRep];
  }
  
  class WaitableSet {
    #componentIdx;
    #waitables = [];
    #pendingEvent = null;
    #waiting = 0;
    
    target;
    
    constructor(componentIdx) {
      if (componentIdx === undefined) { throw new TypeError("missing/invalid component idx"); }
      this.#componentIdx = componentIdx;
      this.target = `component [${this.#componentIdx}] waitable set`;
    }
    
    componentIdx() { return this.#componentIdx; }
    
    numWaitables() { return this.#waitables.length; }
    numWaiting() { return this.#waiting; }
    
    incrementNumWaiting(n) { this.#waiting += n ?? 1; }
    decrementNumWaiting(n) { this.#waiting -= n ?? 1; }
    
    targets() { return this.#waitables.map(w => w.target); }
    
    setTarget(tgt) { this.target = tgt; }
    
    shuffleWaitables() {
      this.#waitables = this.#waitables
      .map(value => ({ value, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ value }) => value);
    }
    
    removeWaitable(waitable) {
      const existing = this.#waitables.find(w => w === waitable);
      if (!existing) { return undefined; }
      this.#waitables = this.#waitables.filter(w => w !== waitable);
      return waitable;
    }
    
    addWaitable(waitable) {
      this.removeWaitable(waitable);
      this.#waitables.push(waitable);
    }
    
    hasPendingEvent() {
      _debugLog('[WaitableSet#hasPendingEvent()] args', {
        componentIdx: this.#componentIdx,
        waitableSet: this,
        waitableSetTargets: this.targets(),
      });
      const waitable = this.#waitables.find(w => w.hasPendingEvent());
      return waitable !== undefined;
    }
    
    getPendingEvent() {
      _debugLog('[WaitableSet#getPendingEvent()] args', {
        componentIdx: this.#componentIdx,
        waitableSet: this,
      });
      for (const waitable of this.#waitables) {
        if (!waitable.hasPendingEvent()) { continue; }
        const event = waitable.getPendingEvent();
        _debugLog('[WaitableSet#getPendingEvent()] found pending event', {
          waitable,
          event,
        });
        return event;
      }
      throw new Error('no waitables had a pending event');
    }
    
    tryWait(opts) {
      _debugLog('[WaitableSet#tryWait()] args', { opts });
      // TODO(threads): this task should be the thread
      const { readyFn, task, cancellable } = opts;
      
      const isReady = () => {
        const hasPendingEvent = this.hasPendingEvent();
        const ready = readyFn();
        return ready && hasPendingEvent;
      };
      const finishWait = (keepGoing) => {
        const event = keepGoing
        ? this.getPendingEvent()
        : {
          code: ASYNC_EVENT_CODE.TASK_CANCELLED,
          payload0: 0,
          payload1: 0,
        };
        return event;
      };
      
      if (task.deliverPendingCancel({ cancellable })) {
        return finishWait(false);
      }
      if (isReady()) { return finishWait(true); }
      return null;
    }
    
    waitUntil(opts) {
      _debugLog('[WaitableSet#waitUntil()] args', { opts });
      const event = this.tryWait(opts);
      if (event !== null) { return event; }
      
      const { readyFn, task, cancellable } = opts;
      const isReady = () => readyFn() && this.hasPendingEvent();
      this.incrementNumWaiting();
      
      return task.suspendUntil({ readyFn: isReady, cancellable }).then(
      (keepGoing) => {
        // Resumed without an event because the task was torn down
        // (e.g. the store trapped): that is not a cancellation the
        // guest may observe and act on.
        if (!keepGoing && task.isErrored()) {
          this.decrementNumWaiting();
          throw task.isErrored();
        }
        const readyEvent = keepGoing
        ? this.getPendingEvent()
        : {
          code: ASYNC_EVENT_CODE.TASK_CANCELLED,
          payload0: 0,
          payload1: 0,
        };
        this.decrementNumWaiting();
        return readyEvent;
      },
      (err) => {
        this.decrementNumWaiting();
        throw err;
      },
      );
    }
    
    waitUntilCallback(opts, onEvent) {
      _debugLog('[WaitableSet#waitUntilCallback()] args', { opts });
      const event = this.tryWait(opts);
      if (event !== null) {
        onEvent(event);
        return;
      }
      
      const { readyFn, task, cancellable } = opts;
      this.incrementNumWaiting();
      task.suspendUntilCallback({
        readyFn: () => readyFn() && this.hasPendingEvent(),
        cancellable,
      }, (keepGoing) => {
        const resumedEvent = keepGoing
        ? this.getPendingEvent()
        : {
          code: ASYNC_EVENT_CODE.TASK_CANCELLED,
          payload0: 0,
          payload1: 0,
        };
        this.decrementNumWaiting();
        onEvent(resumedEvent);
      });
    }
    
  }
  
  function _driverLoop(args) {
    _debugLog('[_driverLoop()] args', args);
    const {
      componentState,
      task,
      fnName,
      isAsync,
    } = args;
    let callbackResult = args.callbackResult;
    
    const callbackFnName = task.getCallbackFnName();
    const componentIdx = task.componentIdx();
    
    if (callbackResult instanceof Promise) {
      throw new Error("callbackResult should be a value, not a promise");
    }
    
    if (callbackResult === undefined) {
      throw new Error("callback result should never be undefined");
    }
    
    let callbackCode;
    let waitableSetRep;
    let unpacked;
    const unpackCallback = (value) => {
      if (!(_typeCheckValidI32(value))) {
        throw new WebAssemblyRuntimeError('invalid callback result [' + value + '], not a number');
      }
      
      unpacked = unpackCallbackResult(value);
      callbackCode = unpacked[0];
      waitableSetRep = unpacked[1];
      if (callbackCode > 2) {
        throw new WebAssemblyRuntimeError('unsupported callback code: ' + callbackCode);
      }
    };
    
    const cstate = getOrCreateAsyncState(componentIdx);
    
    let eventCode;
    let index;
    let result;
    let asyncRes;
    let wset;
    
    const handleError = (err) => {
      _debugLog('[_driverLoop()] error during async driver loop', {
        fnName,
        callbackFnName,
        componentIdx,
        taskID: task.id(),
        subtaskID: task.getParentSubtask()?.id(),
        parentTaskID: task.getParentSubtask()?.getParentTask()?.id(),
        event: {
          eventCode,
          index,
          result,
        },
        err,
      });
      // A trap in the callback loop is a trap of the instance, like any other
      // (Canonical ABI `canon_lift`, `unpack_callback_result`), so later calls
      // into it trap too. Marking it trapped also reports the trap, which
      // may fail no call of the host's.
      if (!cstate.markTrapped(err)) {
        _reportTrap(err);
      }
      task.setErrored(err);
      task.reject(err);
      if (!task.isExited()) {
        task.exit({ skipExclusiveLockCheck: true });
      }
    };
    
    const drive = () => {
      try {
        if (callbackCode !== 0) { componentState.exclusiveRelease(task.id()); }
        
        switch (callbackCode) {
          case 0: // EXIT
          _debugLog('[_driverLoop()] async exit indicated', {
            fnName,
            componentIdx,
            callbackFnName,
            taskID: task.id()
          });
          task.exit({ skipExclusiveLockCheck: true });
          return;
          
          case 1: // YIELD
          _debugLog('[_driverLoop()] yield', {
            fnName,
            componentIdx,
            callbackFnName,
            taskID: task.id()
          });
          task.suspendUntilCallback({
            cancellable: true,
            readyFn: () => true,
          }, (keepGoing) => {
            continueWithEvent(keepGoing
            ? {
              code: ASYNC_EVENT_CODE.NONE,
              payload0: 0,
              payload1: 0,
            }
            : {
              code: ASYNC_EVENT_CODE.TASK_CANCELLED,
              payload0: 0,
              payload1: 0,
            });
          });
          task.settleCompletion();
          return;
          
          case 2: // WAIT for a given waitable set
          // (an invalid index traps, like `waitable-set.wait`)
          wset = waitableSetRep === 0 ? undefined : cstate.handles.get(waitableSetRep);
          if (!(wset instanceof WaitableSet)) {
            throw new WebAssemblyRuntimeError(`unknown handle index ${waitableSetRep >>> 0}`);
          }
          
          _debugLog('[_driverLoop()] waiting for event', {
            fnName,
            componentIdx,
            callbackFnName,
            taskID: task.id(),
            waitableSetRep,
            waitableSetTargets: wset.targets(),
          });
          
          wset.waitUntilCallback({
            readyFn: () => true,
            task,
            cancellable: true,
          }, continueWithEvent);
          task.settleCompletion();
          return;
          
          default:
          throw new WebAssemblyRuntimeError(`unsupported callback code: ${callbackCode}`);
        }
      } catch (err) {
        handleError(err);
      }
    };
    
    const continueWithCallbackResult = (callbackRes) => {
      try {
        unpackCallback(callbackRes);
        
        _debugLog('[_driverLoop()] callback result unpacked', {
          fnName,
          componentIdx,
          callbackFnName,
          callbackRes,
          callbackCode,
          waitableSetRep,
        });
        return drive();
      } catch (err) {
        handleError(err);
      }
    };
    
    const runCallback = () => {
      try {
        // No callback runs once the component instance has trapped.
        if (!task.isRejected()) {
          try {
            componentState.throwIfInterrupted();
          } catch (err) {
            task.setErrored(err);
            task.reject(err);
          }
        }
        if (task.isRejected()) {
          _debugLog('[_driverLoop()] detected task rejection, leaving early');
          componentState.exclusiveRelease(task.id());
          if (!task.isExited()) {
            task.exit({ skipExclusiveLockCheck: true });
          }
          return;
        }
        if (asyncRes.code === undefined) { throw new Error("missing event code from event"); }
        if (asyncRes.payload0 === undefined) { throw new Error("missing payload0 from event"); }
        if (asyncRes.payload1 === undefined) { throw new Error("missing payload1 from event"); }
        
        eventCode = asyncRes.code; // async event enum code
        index = asyncRes.payload0; // varies (e.g. idx of related waitable set)
        result = asyncRes.payload1; // varies (e.g. task state)
        asyncRes = null;
        
        _debugLog('[_driverLoop()] performing callback', {
          fnName,
          componentIdx,
          taskID: task.id(),
          callbackFnName,
          eventCode,
          index,
          result
        });
        
        const callbackRes = task.runCallbackFn(
        toInt32(eventCode),
        toInt32(index),
        toInt32(result),
        );
        if (callbackRes && typeof callbackRes.then === 'function') {
          return callbackRes.then(continueWithCallbackResult, handleError);
        }
        return continueWithCallbackResult(callbackRes);
      } catch (err) {
        handleError(err);
      }
    };
    
    function continueWithEvent(event) {
      asyncRes = event;
      const lock = componentState.acquireExclusiveLock(task.id());
      if (lock && typeof lock.then === 'function') {
        return lock.then(runCallback, handleError);
      }
      return runCallback();
    }
    
    try {
      unpackCallback(callbackResult);
      return drive();
    } catch (err) {
      handleError(err);
    }
  }
  
  function _checkMayLeave(componentIdx) {
    if (INSTANCE_FLAGS.get(componentIdx)?.value !== 1) {
      throw new WebAssemblyRuntimeError('cannot leave component instance');
    }
  }
  
  function _lowerImport(args) {
    const params = [...arguments].slice(1);
    _debugLog('[_lowerImport()] args', { args, params });
    const {
      functionIdx,
      componentIdx,
      isAsync,
      isManualAsync,
      paramLiftFns,
      resultLowerFns,
      hasResultPointer,
      funcTypeIsAsync,
      metadata,
      memoryIdx,
      getMemoryFn,
      getReallocFn,
      stringEncoding,
      importFn,
    } = args;
    
    _checkMayLeave(componentIdx);
    
    const { taskID, threadID } = _getGlobalCurrentThreadMeta(componentIdx);
    
    const taskMeta = getCurrentTask(componentIdx, taskID);
    if (!taskMeta) { throw new Error('invalid/missing async task meta'); }
    
    const task = taskMeta.task;
    if (!task) { throw new Error('invalid/missing async task'); }
    
    const cstate = getOrCreateAsyncState(componentIdx);
    
    if (!task.mayBlock() && funcTypeIsAsync && !isAsync) {
      throw new Error("non async exports cannot synchronously call async functions");
    }
    
    // If there is an existing task, this should be part of a subtask
    const memory = getMemoryFn();
    // Canonical ABI lower appends result storage as a trailing
    // param when async lower has any flat result, or sync lower
    // has more than one flat result.
    const resultPtr = hasResultPointer ? params[params.length - 1] >>> 0 : undefined;
    const subtask = task.createSubtask({
      componentIdx,
      parentTask: task,
      fnName: importFn.fnName,
      isAsync,
      isManualAsync,
      callMetadata: {
        memoryIdx,
        memory,
        realloc: getReallocFn?.(),
        getReallocFn,
        resultPtr,
        lowers: resultLowerFns,
        funcTypeIsAsync,
        stringEncoding,
      }
    });
    task.setReturnMemoryIdx(memoryIdx);
    task.setReturnMemory(getMemoryFn());
    
    subtask.onStart();
    
    // If dealing with a sync lowered sync function, we can directly return results
    //
    // TODO(breaking): remove once we get rid of manual async import specification,
    // as func types cannot be detected in that case only (and we don't need that w/ p3)
    if (!isManualAsync && !isAsync && !funcTypeIsAsync) {
      const res = importFn(...params);
      // TODO(breaking): remove once we get rid of manual async import specification,
      // as func types cannot be detected in that case only (and we don't need that w/ p3)
      if (!funcTypeIsAsync && !subtask.isReturned()) {
        throw new Error('post-execution subtasks must either be async or returned');
      }
      return subtask.getResult();
    }
    
    // Sync-lowered async functions requires async behavior because the callee *can* block,
    // but this call must *act* synchronously and return immediately with the result
    // (i.e. not returning until the work is done)
    //
    // TODO(breaking): remove checking for manual async specification here, once we can go p3-only
    //
    if (!isManualAsync && !isAsync && funcTypeIsAsync) {
      const { promise, resolve, reject } = promiseWithResolvers();
      queueMicrotask(async () => {
        try {
          const pending = _withGlobalCurrentThreadMetaAsync({
            taskID: task.id(),
            threadID,
            componentIdx: task.componentIdx(),
            fn: () => importFn(...params),
          });
          // The calling thread blocks until the host settles the call.
          if (pending !== null && typeof pending === 'object' && typeof pending.then === 'function') {
            task.endInitialInvocationOnBlock();
          }
          await pending;
          if (!subtask.isResolved()) {
            await task.suspendUntil({ readyFn: () => subtask.isResolved() });
          }
          resolve(subtask.getResult());
        } catch (err) {
          reject(err);
        }
      });
      return promise;
    }
    
    // NOTE: at this point we know that we are working with an async lowered import
    
    subtask.setOnProgressFn(() => {
      subtask.setPendingEvent(() => {
        if (subtask.isResolved()) { subtask.deliverResolve(); }
        const event = {
          code: ASYNC_EVENT_CODE.SUBTASK,
          payload0: subtask.waitableRep(),
          payload1: subtask.getStateNumber(),
        }
        return event;
      });
    });
    
    // This is a hack to maintain backwards compatibility with
    // manually-specified async imports, used in wasm exports that are
    // not actually async (but are specified as so).
    //
    // This is not normal p3 sync behavior but instead anticipating that
    // the caller that is doing manual async will be waiting for a promise that
    // resolves to the *actual* result.
    //
    // TODO(breaking): remove once manually specified async is removed
    //
    // There are a few cases:
    // 1. sync function with async types (e.g. `f: func() -> stream<u32>`)
    // 2. async function with async types (e.g. `f: async func() -> stream<u32>`)
    // 3. async function with sync types (e.g. `f: async func() -> list<u32>`)
    // 4. sync function with non-async types (e.g. `f: func() -> list<u32>`)
    //
    // This hack *only* applies to 4 -- the case where an async JS host function
    // is supplied to a Wasm export which does *not* need to do any async abi
    // lifting/lowering (async ABI did not exist when JSPI integratiton was
    // initially merged to enable asynchronously returning values from the host)
    //
    const requiresManualAsyncResult = !isAsync && !funcTypeIsAsync && isManualAsync;
    let manualAsyncResult;
    if (requiresManualAsyncResult) {
      manualAsyncResult = promiseWithResolvers();
    }
    
    const finishAsyncLower = () => {
      const subtaskState = subtask.getStateNumber();
      if (subtaskState < 0 || subtaskState >= 2**4) {
        throw new Error('invalid subtask state, out of valid range');
      }
      let res;
      // An async-lowered import whose callee resolved synchronously returns
      // [Subtask.State.RETURNED] only and no subtask handle is exposed.
      if (subtask.isReturned()) {
        // The on-progress handler parked a pending SUBTASK event on the
        // waitable when the import settled. The guest never learns this
        // waitable's rep (we return a bare RETURNED state), so consume the
        // event now -- otherwise a stale event is left parked forever (and
        // the waitable can never be dropped).
        if (subtask.hasPendingEvent()) {
          subtask.getPendingEvent();
        }
        if (!subtask.resolveDelivered()) {
          subtask.deliverResolve();
        }
        if (subtask.waitableRep() !== null) {
          const removed = cstate.handles.remove(subtask.waitableRep());
          if (removed !== subtask) {
            throw new Error('subtask handle cleanup removed unexpected entry');
          }
        }
        subtask.drop();
        res = subtaskState;
      } else {
        res = Number(subtask.ensureHandle()) << 4 | subtaskState;
      }
      _debugLog('[_lowerImport()] async-lowered import return', {
        fnName: importFn.fnName,
        componentIdx,
        subtaskID: subtask.id(),
        waitableRep: subtask.waitableRep(),
        subtaskState,
        eagerReturn: subtask.isReturned(),
        packedResult: res,
      });
      return res;
    };
    
    // Canonical async lowering returns a status in the current guest
    // turn. Start the trampoline now so it captures this subtask
    // before another import is issued; only its host result is async.
    if (isAsync) {
      try {
        if (!subtask.cancellationRequested() && task.taskState() !== AsyncTask.State.CANCEL_PENDING) {
          const pending = _withGlobalCurrentThreadMeta({
            taskID: task.id(),
            threadID,
            componentIdx: task.componentIdx(),
            fn: () => importFn(...params),
          });
          Promise.resolve(pending).catch((err) => {
            task.setErrored(err);
            task.reject(err);
          });
        }
        return finishAsyncLower();
      } catch (err) {
        task.setErrored(err);
        task.reject(err);
        throw err;
      }
    }
    
    // Build a response that *may* resolve quickly
    
    queueMicrotask(async () => {
      try {
        // The async host call has not started yet. If the
        // enclosing guest task has pending cancellation,
        // leave this subtask for the guest cancellation callback
        // to retire without invoking host code after cancellation.
        // Imports issued by the cancellation callback itself
        // must still run so the guest can finish its cleanup.
        if (subtask.cancellationRequested() || task.taskState() === AsyncTask.State.CANCEL_PENDING) { return; }
        _debugLog('[_lowerImport()] calling lowered import', { importFn, params });
        await _withGlobalCurrentThreadMetaAsync({
          taskID: task.id(),
          threadID,
          componentIdx: task.componentIdx(),
          fn: () => importFn(...params),
        });
        if (requiresManualAsyncResult) {
          manualAsyncResult.resolve(subtask.getResult());
        }
      } catch (err) {
        _debugLog("[_lowerImport()] import fn error:", err);
        if (requiresManualAsyncResult) {
          manualAsyncResult.reject(err);
          return;
        }
        task.setErrored(err);
        task.reject(err);
      }
    });
    
    if (requiresManualAsyncResult) { return manualAsyncResult.promise; }
    
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // NOTE: whether the import settled before this timer fires is a race
        // between the import's settlement (microtask + any host timers), this
        // setTimeout(0), and JSPI resume scheduling -- engines order these
        // differently (e.g. V8 13.6 vs 14.x). Either outcome is CABI-legal,
        // but the invariants of each branch must hold independently, and this
        // promise must *always* settle (an unhandled throw here would leave a
        // JSPI-suspended guest suspended forever).
        try {
          resolve(finishAsyncLower());
        } catch (err) {
          reject(err);
        }
      }, 0);
    });
  }
  
  function _setGlobalCurrentThreadMeta(args) {
    if (!args) { throw new TypeError('args missing'); }
    if (args.taskID === undefined) { throw new TypeError('missing task ID'); }
    if (args.threadID === undefined) { throw new TypeError('missing thread ID'); }
    if (args.componentIdx === undefined) { throw new TypeError('missing component idx'); }
    const { taskID, threadID, componentIdx } = args;
    return CURRENT_TASK_META.current =
    CURRENT_TASK_META[componentIdx] = { threadID, taskID, componentIdx };
  }
  
  
  async function _clearCurrentTask(args) {
    _debugLog('[_clearCurrentTask()] args', args);
    if (!args) { throw new TypeError('args missing'); }
    if (args.taskID === undefined) { throw new TypeError('missing task ID'); }
    if (args.threadID === undefined) { throw new TypeError('missing thread ID'); }
    if (args.componentIdx === undefined) { throw new TypeError('missing component idx'); }
    const { taskID, threadID, componentIdx } = args;
    
    const meta = CURRENT_TASK_META[componentIdx];
    if (!meta) { throw new Error(`missing current thread meta for component idx [${componentIdx}]`); }
    
    if (meta.threadID !== threadID) {
      throw new Error(`thread ID [${meta.threadID}] != requested ID [${threadID}]`);
    }
    if (meta.taskID !== taskID) {
      throw new Error(`task ID [${meta.taskID}] != requested ID [${taskID}]`);
    }
    if (meta.componentIdx !== componentIdx) {
      throw new Error(`component idx [${meta.componentIdx}] != requested idx [${componentIdx}]`);
    }
    
    CURRENT_TASK_META[componentIdx] = null;
    if (CURRENT_TASK_META.current?.threadID === threadID &&
    CURRENT_TASK_META.current?.taskID === taskID) {
      CURRENT_TASK_META.current = null;
    }
  }
  
  function _lowerImportBackwardsCompat(args) {
    const params = [...arguments].slice(1);
    _debugLog('[_lowerImportBackwardsCompat()] args', { args, params });
    const {
      functionIdx,
      componentIdx,
      isAsync,
      isManualAsync,
      paramLiftFns,
      resultLowerFns,
      hasResultPointer,
      funcTypeIsAsync,
      metadata,
      memoryIdx,
      getMemoryFn,
      getReallocFn,
      importFn,
      stringEncoding,
    } = args;
    
    _checkMayLeave(componentIdx);
    
    const meta = _getGlobalCurrentThreadMeta(componentIdx);
    let taskMeta = meta && getCurrentTask(componentIdx, meta.taskID);
    let createdTask;
    
    // Some components depend on initialization logic (i.e. `_initialize` or some such
    // core wasm export) that is embedded in the component, but is not executed or wizer'd
    // away before the transpiled component is attempted to be used.
    //
    // These components execut their initialization logic *when they are imported* in the
    // transpiled context -- so we may get a call to an export that is lowered without going
    // through `CallWasm` or `CallInterface`.
    //
    // A nested synchronous call can leave global metadata for a task
    // that has already exited. Treat it like a call with no current task.
    if (!taskMeta) {
      if (funcTypeIsAsync || (isAsync && !isManualAsync)) {
        throw new Error('p3 async wasm exports cannot use backwards compat auto-task init');
      }
      
      const { task: newTask, taskID: newTaskID, threadID: newThreadID } = createNewCurrentImplicitThread({
        componentIdx,
        isAsync,
        isManualAsync,
        callingWasmExport: false,
      });
      createdTask = newTask;
      
      // Since we're managing the task creation ourselves we must clear ourselves
      createdTask.registerOnResolveHandler(() => {
        _clearCurrentTask({
          taskID: task.id(),
          threadID: newThreadID,
          componentIdx: task.componentIdx(),
        });
      });
      
      _setGlobalCurrentThreadMeta({
        componentIdx,
        taskID: newTaskID,
        threadID: newThreadID,
      });
      
      taskMeta = getCurrentTask(componentIdx, newTaskID);
    }
    if (!taskMeta) {
      throw new Error('invalid/missing async task meta');
    }
    
    const task = taskMeta.task;
    if (!task) { throw new Error('invalid/missing async task'); }
    
    const cstate = getOrCreateAsyncState(componentIdx);
    
    if (!task.mayBlock() && funcTypeIsAsync && !isAsync) {
      throw new Error("non async exports cannot synchronously call async functions");
    }
    
    // If there is an existing task, this should be part of a subtask
    const memory = getMemoryFn();
    // Canonical ABI lower appends result storage as a trailing
    // param when async lower has any flat result, or sync lower
    // has more than one flat result.
    const resultPtr = hasResultPointer ? params[params.length - 1] >>> 0 : undefined;
    const subtask = task.createSubtask({
      componentIdx,
      parentTask: task,
      fnName: importFn.fnName,
      isAsync,
      isManualAsync,
      callMetadata: {
        memoryIdx,
        memory,
        realloc: getReallocFn?.(),
        getReallocFn,
        resultPtr,
        lowers: resultLowerFns,
        funcTypeIsAsync,
        stringEncoding,
      }
    });
    task.setReturnMemoryIdx(memoryIdx);
    task.setReturnMemory(getMemoryFn());
    
    subtask.onStart();
    
    // If dealing with a sync lowered sync function, we can directly return results
    //
    // TODO(breaking): remove once we get rid of manual async import specification,
    // as func types cannot be detected in that case only (and we don't need that w/ p3)
    if (!isManualAsync && !isAsync && !funcTypeIsAsync) {
      if (createdTask) { createdTask.enterSync(); }
      
      const res = importFn(...params);
      
      // TODO(breaking): remove once we get rid of manual async import specification,
      // as func types cannot be detected in that case only (and we don't need that w/ p3)
      if (!funcTypeIsAsync && !subtask.isReturned()) {
        throw new Error('post-execution subtasks must either be async or returned');
      }
      
      const syncRes = subtask.getResult();
      if (createdTask) {
        createdTask.resolve([syncRes]);
        createdTask.exit();
      }
      
      return syncRes;
    }
    
    // Sync-lowered async functions requires async behavior because the callee *can* block,
    // but this call must *act* synchronously and return immediately with the result
    // (i.e. not returning until the work is done)
    //
    // TODO(breaking): remove checking for manual async specification here, once we can go p3-only
    //
    if (!isManualAsync && !isAsync && funcTypeIsAsync) {
      const { promise, resolve, reject } = promiseWithResolvers();
      queueMicrotask(async () => {
        try {
          await importFn(...params);
          if (!subtask.isResolved()) {
            await task.suspendUntil({ readyFn: () => subtask.isResolved() });
          }
          resolve(subtask.getResult());
        } catch (err) {
          reject(err);
        }
      });
      return promise;
    }
    
    // NOTE: at this point we know that we are working with an async lowered import
    
    const subtaskState = subtask.getStateNumber();
    if (subtaskState < 0 || subtaskState >= 2**4) {
      throw new Error('invalid subtask state, out of valid range');
    }
    
    subtask.setOnProgressFn(() => {
      subtask.setPendingEvent(() => {
        if (subtask.isResolved()) { subtask.deliverResolve(); }
        const event = {
          code: ASYNC_EVENT_CODE.SUBTASK,
          payload0: subtask.waitableRep(),
          payload1: subtask.getStateNumber(),
        }
        return event;
      });
    });
    
    // This is a hack to maintain backwards compatibility with
    // manually-specified async imports, used in wasm exports that are
    // not actually async (but are specified as so).
    //
    // This is not normal p3 sync behavior but instead anticipating that
    // the caller that is doing manual async will be given the *actual* result,
    // or a promise that resolves to it.
    //
    // TODO(breaking): remove once manually specified async is removed
    //
    // There are a few cases:
    // 1. sync function with async types (e.g. `f: func() -> stream<u32>`)
    // 2. async function with async types (e.g. `f: async func() -> stream<u32>`)
    // 3. async function with sync types (e.g. `f: async func() -> list<u32>`)
    // 4. sync function with non-async types (e.g. `f: func() -> list<u32>`)
    //
    // This hack *only* applies to 4 -- the case where an async JS host function
    // is supplied to a Wasm export which does *not* need to do any async abi
    // lifting/lowering (async ABI did not exist when JSPI integratiton was
    // initially merged to enable asynchronously returning values from the host)
    //
    // The host is called now rather than in a microtask, so that a host which
    // answers synchronously is answered synchronously: a task that cannot block
    // (e.g. a resource destructor) traps on a promise.
    if (!isAsync && !funcTypeIsAsync && isManualAsync) {
      _debugLog('[_lowerImportBackwardsCompat()] calling lowered import', { importFn, params });
      if (createdTask) { createdTask.enterSync(); }
      try {
        const res = importFn(...params);
        const isPromise = res !== null &&
        (typeof res === 'object' || typeof res === 'function') &&
        typeof res.then === 'function';
        // Without a current task the call cannot block, and its caller
        // traps on a promise, so a task created for it ends now.
        if (createdTask) { createdTask.resolve([isPromise ? undefined : res]); }
        if (!isPromise) { return subtask.getResult(); }
        return Promise.resolve(res).then(() => subtask.getResult());
      } catch (err) {
        if (createdTask) { createdTask.reject(err); }
        throw err;
      } finally {
        // Resolution delivers the result; exit retires the implicit
        // thread and removes the task from the component's registry.
        if (createdTask) { createdTask.exit(); }
      }
    }
    
    queueMicrotask(async () => {
      try {
        _debugLog('[_lowerImportBackwardsCompat()] calling lowered import', { importFn, params });
        if (createdTask) { await createdTask.enter(); }
        
        const asyncRes = await importFn(...params);
        if (createdTask) { createdTask.resolve([asyncRes]); }
      } catch (err) {
        _debugLog("[_lowerImportBackwardsCompat()] import fn error:", err);
        task.setErrored(err);
        task.reject(err);
      }
    });
    
    _debugLog('[_lowerImportBackwardsCompat()] async-lowered import return', {
      fnName: importFn.fnName,
      componentIdx,
      subtaskID: subtask.id(),
      waitableRep: subtask.waitableRep(),
      subtaskState,
      packedResult: Number(subtask.waitableRep()) << 4 | subtaskState,
    });
    
    return Number(subtask.ensureHandle()) << 4 | subtaskState;
  }
  
  const CURRENT_TASK_MAY_BLOCK= typeof WebAssembly !== 'undefined' ? new WebAssembly.Global({ value: 'i32', mutable: true }, 0) : false;
  
  
  function waitableSetNew(componentIdx) {
    _debugLog('[waitableSetNew()] args', { componentIdx });
    
    const state = getOrCreateAsyncState(componentIdx);
    if (!state) {throw new Error(`missing async state for component idx [${componentIdx}]`); }
    
    const wset = new WaitableSet(componentIdx);
    const rep = state.handles.insert(wset);
    if (typeof rep !== 'number') { throw new Error(`invalid/missing waitable set rep [${rep}]`); }
    
    _debugLog('[waitableSetNew()] created waitable set', { componentIdx, rep });
    return rep;
  }
  
  function _storeEventInComponentMemory(args) {
    _debugLog('[_storeEventInComponentMemory()] args', args);
    const { memory, ptr, event } = args;
    
    if (!memory) { throw new Error('unexpectedly missing memory'); }
    if (ptr === undefined || ptr === null) { throw new Error('unexpectedly missing pointer'); }
    if (!event) { throw new Error('event object missing'); }
    if (event.code === undefined) { throw new Error('invalid event object, missing code'); }
    if (event.payload0 === undefined) { throw new Error('invalid event object, missing payload0'); }
    if (event.payload1 === undefined) { throw new Error('invalid event object, missing payload1'); }
    
    const dv = new DataView(memory.buffer);
    dv.setUint32(ptr >>> 0, event.payload0, true);
    dv.setUint32((ptr >>> 0) + 4, event.payload1, true);
    
    return event.code;
  }
  
  function waitableSetWait(ctx, waitableSetRep, resultPtr, syncOnly = false) {
    _debugLog('[waitableSetWait()] args', { ctx, waitableSetRep, resultPtr });
    const {
      componentIdx,
      isAsync,
      memoryIdx,
      getMemoryFn,
    } = ctx;
    
    const taskMeta = getCurrentTask(componentIdx);
    if (!taskMeta) { throw Error('invalid/missing async task meta'); }
    
    const task = taskMeta.task;
    if (!task) { throw Error('invalid/missing async task'); }
    
    if (task.componentIdx() !== componentIdx) {
      throw Error(`task component [${task.componentIdx()}] !== executing component [${componentIdx}]`);
    }
    
    const memory = getMemoryFn();
    
    const cstate = getOrCreateAsyncState(componentIdx);
    const wset = cstate.handles.get(waitableSetRep);
    if (!(wset instanceof WaitableSet)) {
      throw new WebAssemblyRuntimeError(`non-waitable set returned from component state handles @ [${waitableSetRep >>> 0}]`);
    }
    
    const storeEvent = (event) => {
      // Canonical ABI `unpack_event`: the event result must be 4-byte aligned
      if (resultPtr % 4 !== 0) {
        throw new WebAssemblyRuntimeError('wasm trap: unaligned pointer');
      }
      return _storeEventInComponentMemory({
        memory,
        ptr: resultPtr,
        event,
        componentIdx,
        task,
        memoryIdx,
      });
    };
    // Built-in waits never deliver cancellation. Only the
    // callback event loop's wait is cancellable.
    const waitOpts = { readyFn: () => true, task, cancellable: false };
    const event = syncOnly ? wset.tryWait(waitOpts) : wset.waitUntil(waitOpts);
    if (event === null) { return -1; }
    if (event && typeof event.then === 'function') {
      return event.then(storeEvent);
    }
    return storeEvent(event);
  }
  
  function waitableSetPoll(ctx, waitableSetRep, resultPtr) {
    const { componentIdx, memoryIdx, getMemoryFn, isAsync } = ctx;
    _debugLog('[waitableSetPoll()] args', {
      componentIdx,
      memoryIdx,
      waitableSetRep,
      resultPtr,
    });
    
    const taskMeta = getCurrentTask(componentIdx);
    if (!taskMeta) { throw Error('invalid/missing current task meta'); }
    if (taskMeta.componentIdx !== componentIdx) {
      throw Error('task component idx [' + taskMeta.componentIdx + '] != component instance ID [' + componentIdx + ']');
    }
    
    const task = taskMeta.task;
    if (!task) { throw Error('invalid/missing async task in task meta'); }
    
    if (task.componentIdx() !== componentIdx) {
      throw Error(`task component idx [${task.componentIdx()}] does not match generated [${componentIdx}]`);
    }
    
    const cstate = getOrCreateAsyncState(task.componentIdx());
    // (the index must name a waitable set, as for `waitable-set.wait`)
    const wset = waitableSetRep === 0 ? undefined : cstate.handles.get(waitableSetRep);
    if (!(wset instanceof WaitableSet)) {
      throw new WebAssemblyRuntimeError(`unknown handle index ${waitableSetRep >>> 0}`);
    }
    
    let event;
    if (!wset.hasPendingEvent()) {
      _debugLog('[waitableSetPoll()] no pending event', {
        componentIdx,
        waitableSetRep,
      });
      event = { code: ASYNC_EVENT_CODE.NONE, payload0: 0, payload1: 0 };
    } else {
      _debugLog('[waitableSetPoll()] retrieving waiting pending event', {
        componentIdx,
        waitableSetRep,
      });
      event = wset.getPendingEvent();
    }
    
    // Canonical ABI `unpack_event`: the event result must be 4-byte aligned
    if (resultPtr % 4 !== 0) {
      throw new WebAssemblyRuntimeError('wasm trap: unaligned pointer');
    }
    
    const eventCode = _storeEventInComponentMemory({
      event,
      ptr: resultPtr,
      memory: getMemoryFn(),
      componentIdx,
      task,
      memoryIdx,
    });
    
    return eventCode;
  }
  
  function _removeWaitableSet(args) {
    _debugLog('[_removeWaitableSet()] args', args);
    const { state, waitableSetRep } = args;
    if (!state) { throw new TypeError("missing component state"); }
    const ws = state.handles.get(waitableSetRep);
    if (!(ws instanceof WaitableSet)) {
      throw new WebAssemblyRuntimeError('cannot remove waitable set: no set present with rep [' + (waitableSetRep >>> 0) + ']');
    }
    if (ws.hasPendingEvent()) {
      throw new WebAssemblyRuntimeError('waitable set cannot be removed with pending items remaining');
    }
    
    if (ws.numWaitables() > 0) {
      throw new WebAssemblyRuntimeError('waitable set still contains waitables');
    }
    if (ws.numWaiting() > 0) {
      throw new WebAssemblyRuntimeError('cannot drop waitable set with waiters');
    }
    
    state.handles.remove(waitableSetRep);
  }
  
  function waitableSetDrop(componentIdx, waitableSetRep) {
    _debugLog('[waitableSetDrop()] args', { componentIdx, waitableSetRep });
    const task = getCurrentTask(componentIdx);
    
    if (!task) { throw new Error('invalid/missing async task'); }
    if (task.componentIdx !== componentIdx) {
      throw Error('task component idx [' + task.componentIdx + '] != component instance ID [' + componentIdx + ']');
    }
    
    const state = getOrCreateAsyncState(componentIdx);
    if (!state.mayLeave) {
      throw new WebAssemblyRuntimeError('component instance is not marked as may leave, cannot drop waitable set');
    }
    
    _removeWaitableSet({ state, waitableSetRep });
  }
  
  function waitableJoin(componentIdx, waitableRep, waitableSetRep) {
    _debugLog('[waitableJoin()] args', {
      componentIdx,
      waitableSetRep,
      isRemoval: waitableSetRep === 0,
      waitableRep,
    });
    
    const state = getOrCreateAsyncState(componentIdx);
    if (!state) {
      throw new Error(`invalid/missing async state for component instance [${componentIdx}]`);
    }
    
    if (!state.mayLeave) {
      throw new WebAssemblyRuntimeError('component instance is not marked as may leave, cannot join waitable');
    }
    
    const waitableObj = state.handles.get(waitableRep);
    if (!waitableObj) {
      throw new WebAssemblyRuntimeError(`missing waitable obj (rep [${waitableRep >>> 0}]), component idx [${componentIdx}])`);
    }
    const waitable = waitableObj.getWaitable ? waitableObj.getWaitable() : waitableObj;
    if (!(waitable instanceof Waitable)) {
      throw new WebAssemblyRuntimeError("handle does not name a waitable");
    }
    // A waitable set must not take the event a synchronous built-in is waiting for.
    if (waitable.hasSyncWaiter()) {
      throw new WebAssemblyRuntimeError("waitable cannot be used synchronously while added to a waitable set");
    }
    
    const waitableSet = waitableSetRep === 0 ? null : state.handles.get(waitableSetRep);
    if (waitableSetRep !== 0 && !(waitableSet instanceof WaitableSet)) {
      throw new WebAssemblyRuntimeError(`missing waitable set [${waitableSetRep >>> 0}] in component idx [${componentIdx}]`);
    }
    
    waitable.join(waitableSet);
  }
  
  function _decodeUtf8(decoder, input) {
    try { return decoder.decode(input); } catch (error) {
      if (!(error instanceof TypeError)) { throw error; }
      let bytes;
      try {
        bytes = ArrayBuffer.isView(input)
        ? new Uint8Array(input.buffer, input.byteOffset, input.byteLength)
        : new Uint8Array(input);
      } catch { throw error; }
      // Preserve provider errors for valid input. Fatal codecs
      // do not distinguish malformed data from a truncated prefix.
      for (let i = 0; i < bytes.length; i++) {
        const lead = bytes[i];
        if (lead < 0x80) { continue; }
        const count = lead >= 0xc2 && lead <= 0xdf ? 1
        : lead >= 0xe0 && lead <= 0xef ? 2
        : lead >= 0xf0 && lead <= 0xf4 ? 3 : -1;
        if (count < 0) { throw new WebAssemblyRuntimeError('invalid utf-8'); }
        for (let j = 1; j <= count; j++) {
          if (i + j >= bytes.length) { throw new WebAssemblyRuntimeError('incomplete utf-8 byte sequence'); }
          const byte = bytes[i + j];
          if (byte < 0x80 || byte > 0xbf || (j === 1 && (
          (lead === 0xe0 && byte < 0xa0) || (lead === 0xed && byte > 0x9f) ||
          (lead === 0xf0 && byte < 0x90) || (lead === 0xf4 && byte > 0x8f)
          ))) { throw new WebAssemblyRuntimeError('invalid utf-8'); }
        }
        i += count;
      }
      throw error;
    }
  }
  
  
  function _liftFlatU8(ctx) {
    _debugLog('[_liftFlatU8()] args', { ctx });
    let val;
    
    if (ctx.useDirectParams) {
      if (ctx.params.length === 0) { throw new Error('expected at least a single i32 argument'); }
      val = ctx.params[0] & 0xff;
      ctx.params = ctx.params.slice(1);
      return [val, ctx];
    }
    
    if (ctx.storageLen !== undefined && ctx.storageLen < 1) {
      throw new Error(`insufficient storage ([${ctx.storageLen}] bytes) for lift (u8 requires 1 byte)`);
    }
    
    val = new DataView(ctx.memory.buffer).getUint8(ctx.storagePtr, true);
    
    ctx.storagePtr += 1;
    if (ctx.storageLen !== undefined) { ctx.storageLen -= 1; }
    
    return [val, ctx];
  }
  
  
  function _liftFlatU16(ctx) {
    _debugLog('[_liftFlatU16()] args', { ctx });
    let val;
    
    if (ctx.useDirectParams) {
      if (ctx.params.length === 0) { throw new Error('expected at least a single i32 argument'); }
      val = ctx.params[0] & 0xffff;
      ctx.params = ctx.params.slice(1);
      return [val, ctx];
    }
    
    if (ctx.storageLen !== undefined && ctx.storageLen < 2) {
      throw new Error(`insufficient storage ([${ctx.storageLen}] bytes) for lift (u16 requires 2 bytes)`);
    }
    
    val = new DataView(ctx.memory.buffer).getUint16(ctx.storagePtr, true);
    
    ctx.storagePtr += 2;
    if (ctx.storageLen !== undefined) { ctx.storageLen -= 2; }
    
    const rem = ctx.storagePtr % 2;
    if (rem !== 0) { ctx.storagePtr += (2 - rem); }
    
    return [val, ctx];
  }
  
  
  function _liftFlatU32(ctx) {
    _debugLog('[_liftFlatU32()] args', { ctx });
    let val;
    
    if (ctx.useDirectParams) {
      if (ctx.params.length === 0) { throw new Error('expected at least a single i34 argument'); }
      // core i32 values arrive as signed numbers
      val = ctx.params[0] >>> 0;
      ctx.params = ctx.params.slice(1);
      return [val, ctx];
    }
    
    if (ctx.storageLen !== undefined && ctx.storageLen < 4) {
      throw new Error(`insufficient storage ([${ctx.storageLen}] bytes) for lift (u32 requires 4 bytes)`);
    }
    val = new DataView(ctx.memory.buffer).getUint32(ctx.storagePtr, true);
    ctx.storagePtr += 4;
    if (ctx.storageLen !== undefined) { ctx.storageLen -= 4; }
    
    return [val, ctx];
  }
  
  
  function _liftFlatS64(ctx) {
    _debugLog('[_liftFlatS64()] args', { ctx });
    let val;
    
    if (ctx.useDirectParams) {
      if (ctx.params.length === 0) { throw new Error('expected at least one single i64 argument'); }
      if (typeof ctx.params[0] !== 'bigint') { throw new Error('expected bigint'); }
      val = ctx.params[0];
      ctx.params = ctx.params.slice(1);
      return [val, ctx];
    }
    
    
    if (ctx.storageLen !== undefined && ctx.storageLen < 8) {
      throw new Error(`insufficient storage ([${ctx.storageLen}] bytes) for lift (s64 requires 8 bytes)`);
    }
    
    val = new DataView(ctx.memory.buffer).getBigInt64(ctx.storagePtr, true);
    ctx.storagePtr += 8;
    if (ctx.storageLen !== undefined) { ctx.storageLen -= 8; }
    
    return [val, ctx];
  }
  
  
  function _liftFlatU64(ctx) {
    _debugLog('[_liftFlatU64()] args', { ctx });
    let val;
    
    if (ctx.useDirectParams) {
      if (ctx.params.length === 0) { throw new Error('expected at least one single i64 argument'); }
      if (typeof ctx.params[0] !== 'bigint') { throw new Error('expected bigint'); }
      // core i64 values arrive as signed BigInts
      val = BigInt.asUintN(64, ctx.params[0]);
      ctx.params = ctx.params.slice(1);
      return [val, ctx];
    }
    
    if (ctx.storageLen !== undefined && ctx.storageLen < 8) {
      throw new Error(`insufficient storage ([${ctx.storageLen}] bytes) for lift (u64 requires 8 bytes)`);
    }
    
    val = new DataView(ctx.memory.buffer).getBigUint64(ctx.storagePtr, true);
    ctx.storagePtr += 8;
    if (ctx.storageLen !== undefined) { ctx.storageLen -= 8; }
    
    return [val, ctx];
  }
  
  
  function _liftFlatStringUTF8(ctx) {
    _debugLog('[_liftFlatStringUTF8()] args', { ctx });
    let val;
    
    if (ctx.useDirectParams) {
      if (ctx.params.length < 2) { throw new Error('expected at least two u32 arguments'); }
      let offset = ctx.params[0];
      if (typeof offset === 'bigint') { offset = Number(offset); } else { offset >>>= 0; }
      if (!Number.isSafeInteger(offset)) { throw new Error('invalid offset'); }
      const len = ctx.params[1];
      if (!Number.isSafeInteger(len)) {  throw new Error('invalid len'); }
      if (offset % 1 !== 0) { throw new WebAssemblyRuntimeError('wasm trap: unaligned pointer'); }
      if (offset > ctx.memory.buffer.byteLength || len < 0 || len > Math.floor((ctx.memory.buffer.byteLength - offset) / 1)) {
        throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
      }
      val = _decodeUtf8(TEXT_DECODER_UTF8, new DataView(ctx.memory.buffer, offset, len));
      ctx.params = ctx.params.slice(2);
      return [val, ctx];
    }
    
    const rem = ctx.storagePtr % 4;
    if (rem !== 0) { ctx.storagePtr += (4 - rem); }
    
    const dv = new DataView(ctx.memory.buffer);
    const start = dv.getUint32(ctx.storagePtr, true);
    const codeUnits = dv.getUint32(ctx.storagePtr + 4, true);
    
    if (start % 1 !== 0) { throw new WebAssemblyRuntimeError('wasm trap: unaligned pointer'); }
    if (start > ctx.memory.buffer.byteLength || codeUnits > Math.floor((ctx.memory.buffer.byteLength - start) / 1)) {
      throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
    }
    val = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(ctx.memory.buffer, start, codeUnits));
    
    ctx.storagePtr += 8;
    if (ctx.storageLen !== undefined) { ctx.storageLen -= 8; }
    
    return [val, ctx];
  }
  
  function _liftFlatStringUTF16(ctx) {
    _debugLog('[_liftFlatStringUTF16()] args', { ctx });
    let val;
    
    if (ctx.useDirectParams) {
      if (ctx.params.length < 2) { throw new Error('expected at least two u32 arguments'); }
      let offset = ctx.params[0];
      if (typeof offset === 'bigint') { offset = Number(offset); } else { offset >>>= 0; }
      if (!Number.isSafeInteger(offset)) {  throw new Error('invalid offset'); }
      const len = ctx.params[1];
      if (!Number.isSafeInteger(len)) {  throw new Error('invalid len'); }
      if (offset % 2 !== 0) { throw new WebAssemblyRuntimeError('wasm trap: unaligned pointer'); }
      if (offset > ctx.memory.buffer.byteLength || len < 0 || len > Math.floor((ctx.memory.buffer.byteLength - offset) / 2)) {
        throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
      }
      val = utf16Decoder.decode(new DataView(ctx.memory.buffer, offset, len * 2));
      ctx.params = ctx.params.slice(2);
      return [val, ctx];
    }
    
    const rem = ctx.storagePtr % 4;
    if (rem !== 0) { ctx.storagePtr += (4 - rem); }
    
    const dv = new DataView(ctx.memory.buffer);
    const start = dv.getUint32(ctx.storagePtr, true);
    const codeUnits = dv.getUint32(ctx.storagePtr + 4, true);
    
    if (start % 2 !== 0) { throw new WebAssemblyRuntimeError('wasm trap: unaligned pointer'); }
    if (start > ctx.memory.buffer.byteLength || codeUnits > Math.floor((ctx.memory.buffer.byteLength - start) / 2)) {
      throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
    }
    val = utf16Decoder.decode(new DataView(ctx.memory.buffer, start, codeUnits * 2));
    
    ctx.storagePtr += 8;
    if (ctx.storageLen !== undefined) { ctx.storageLen -= 8; }
    
    return [val, ctx];
  }
  
  function _liftFlatStringAny(ctx) {
    switch (ctx.stringEncoding) {
      case 'utf8':
      return _liftFlatStringUTF8(ctx);
      case 'utf16':
      return _liftFlatStringUTF16(ctx);
      case 'compact-utf16': {
        const [ptr, ptrCtx] = _liftFlatU32(ctx);
        const [len, newCtx] = _liftFlatU32(ptrCtx);
        return [_compactUtf16Decode(ctx.memory, ptr, len), newCtx];
      }
      default:
      throw new Error(`missing/unrecognized/unsupported string encoding [${ctx.stringEncoding}]`);
    }
  }
  
  function _liftFlatRecord(meta) {
    const { fieldMetas, size32: recordSize32, align32: recordAlign32 } = meta;
    return function _liftFlatRecordInner(ctx) {
      _debugLog('[_liftFlatRecord()] args', { ctx });
      
      const originalPtr = ctx.storagePtr;
      const res = {};
      for (const [key, liftFn, size32, align32] of fieldMetas) {
        let fieldPtr;
        if (ctx.storagePtr !== undefined) {
          const rem = ctx.storagePtr % align32;
          if (rem !== 0) { ctx.storagePtr += align32 - rem; }
          fieldPtr = ctx.storagePtr;
        }
        
        // A field occupies exactly size32 bytes of the record's
        // flat storage. Capture the remaining storage budget before
        // lifting the field and restore it afterwards: a field's own
        // lift fn may repurpose storageLen internally (e.g. a list
        // sets it to the element-buffer length while reading
        // out-of-line data and never restores it), which would
        // otherwise corrupt the budget the next field sees.
        // See https://github.com/bytecodealliance/jco/issues/1585.
        let fieldLen;
        if (ctx.storageLen !== undefined) { fieldLen = ctx.storageLen; }
        
        let [val, newCtx] = liftFn(ctx);
        res[key] = val;
        ctx = newCtx;
        
        if (fieldPtr !== undefined) {
          ctx.storagePtr = Math.max(ctx.storagePtr, fieldPtr + size32);
        }
        if (fieldLen !== undefined) {
          ctx.storageLen = fieldLen - size32;
        }
      }
      
      if (originalPtr !== undefined) {
        ctx.storagePtr = Math.max(ctx.storagePtr, originalPtr + recordSize32);
      }
      
      if (ctx.storagePtr !== undefined) {
        const rem = ctx.storagePtr % recordAlign32;
        if (rem !== 0) { ctx.storagePtr += recordAlign32 - rem; }
      }
      
      return [res, ctx];
    }
  }
  
  const _liftFlatVariantScratch = new DataView(new ArrayBuffer(8));
  
  function _liftFlatVariant(meta) {
    const {
      caseMetas,
      variantSize32,
      variantAlign32,
      variantPayloadOffset32,
      variantFlatCount,
      variantPayloadFlatTypes,
      isEnum,
    } = meta;
    
    return function _liftFlatVariantInner(ctx) {
      _debugLog('[_liftFlatVariant()] args', { ctx });
      const origUseParams = ctx.useDirectParams;
      
      let caseIdx;
      let liftRes;
      const originalPtr = ctx.storagePtr;
      const numCases =  caseMetas.length;
      if (caseMetas.length < 256) {
        liftRes = _liftFlatU8(ctx);
      } else if (numCases >= 256 && numCases < 65536) {
        liftRes = _liftFlatU16(ctx);
      } else if (numCases >= 65536 && numCases < 4_294_967_296) {
        liftRes = _liftFlatU32(ctx);
      } else {
        throw new Error(`unsupported number of variant cases [${numCases}]`);
      }
      caseIdx = liftRes[0];
      ctx = liftRes[1];
      
      const [
      tag,
      liftFn,
      caseSize32,
      caseAlign32,
      caseFlatCount,
      caseFlatTypes,
      ] = caseMetas[caseIdx];
      
      if (variantPayloadOffset32 === undefined) {
        throw new Error('unexpectedly missing payload offset');
      }
      
      if (originalPtr !== undefined) {
        ctx.storagePtr = originalPtr + variantPayloadOffset32;
      }
      
      let val;
      if (liftFn === null) {
        val = { tag };
        // NOTE: here we need to move past the entire object in memory
        // despite moving to the payload which we now know is missing/unnecessary
        if (originalPtr !== undefined) {
          ctx.storagePtr = originalPtr + variantSize32;
        }
      } else {
        // When lifting from direct params, the payload arrives as the
        // *join* of all case flat representations: each slot whose
        // joined core type differs from the selected case's core type
        // must be reinterpreted before the payload lift
        // (see CanonicalABI `lift_flat_variant`)
        if (ctx.useDirectParams) {
          if (!variantPayloadFlatTypes || !caseFlatTypes) {
            throw new Error('missing variant flat type metadata during direct-param lift');
          }
          const scratch = _liftFlatVariantScratch;
          for (let i = 0; i < caseFlatTypes.length; i++) {
            const have = variantPayloadFlatTypes[i];
            const want = caseFlatTypes[i];
            if (have === want) { continue; }
            const val = ctx.params[i];
            if (have === 'i64' && want === 'i32') {
              ctx.params[i] = Number(BigInt.asIntN(32, val));
            } else if (have === 'i64' && want === 'f32') {
              scratch.setInt32(0, Number(BigInt.asIntN(32, val)), true);
              ctx.params[i] = scratch.getFloat32(0, true);
            } else if (have === 'i64' && want === 'f64') {
              scratch.setBigInt64(0, val, true);
              ctx.params[i] = scratch.getFloat64(0, true);
            } else if (have === 'i32' && want === 'f32') {
              scratch.setInt32(0, val, true);
              ctx.params[i] = scratch.getFloat32(0, true);
            } else {
              throw new Error(`invalid variant payload coercion [${have}] -> [${want}]`);
            }
          }
        }
        
        const [newVal, newCtx] = liftFn(ctx);
        val = { tag, val: newVal };
        ctx = newCtx;
      }
      
      if (origUseParams) {
        if (variantFlatCount === undefined || variantFlatCount === null) {
          _debugLog('[_liftFlatVariant()] variant with unknown flat count', { ctx, meta });
          throw new Error('cannot lift variant with unknown flat count');
        }
        if (caseFlatCount === undefined || caseFlatCount === null) {
          _debugLog('[_liftFlatVariant()] case with unknown flat count', { ctx, meta, case: meta.caseMetas[caseIdx] });
          throw new Error('cannot lift case with unknown flat count');
        }
        // NOTE: enums can be tightly packed and do not have a descriminant
        const remainingPayloadParams = variantFlatCount - caseFlatCount - (isEnum ? 0 : 1);
        if (remainingPayloadParams < 0) {
          throw new Error(`invalid variant flat count metadata`);
        }
        if (ctx.params.length < remainingPayloadParams) {
          throw new Error(`expected at least [${remainingPayloadParams}] remaining variant payload params, but got [${ctx.params.length}]`);
        }
        ctx.params = ctx.params.slice(remainingPayloadParams);
      }
      
      if (ctx.storagePtr !== undefined) {
        const rem = ctx.storagePtr % variantAlign32;
        if (rem !== 0) { ctx.storagePtr += variantAlign32 - rem; }
      }
      
      return [val, ctx];
    }
  }
  
  function _liftFlatList(meta) {
    const { elemLiftFn, elemSize32, elemAlign32, knownLen, typedArray } = meta;
    
    const listValue =
    typedArray === undefined
    ? values => values
    : values => new typedArray(values);
    
    const readValuesAndReset = (ctx, originalPtr, originalLen, dataPtr, len) => {
      if (
      dataPtr < 0 || len < 0 ||
      (elemSize32 !== 0 && len > Math.floor(((1 << 28) - 1) / elemSize32)) ||
      dataPtr > ctx.memory.buffer.byteLength ||
      (elemSize32 !== 0 && len > Math.floor((ctx.memory.buffer.byteLength - dataPtr) / elemSize32))
      ) {
        throw new WebAssemblyRuntimeError('wasm trap: out of bounds memory access');
      }
      if (dataPtr % elemAlign32 !== 0) {
        throw new TypeError(`list pointer [${dataPtr}] is not aligned to ${elemAlign32}`);
      }
      ctx.storagePtr = dataPtr;
      let val;
      if (typedArray !== undefined && (isLE || elemSize32 === 1)) {
        // A list of numbers is its elements' bytes as they are in memory.
        // Slicing a view copies short lists faster than slicing the buffer,
        // and the copy is unshared even when the memory is shared.
        ctx.storagePtr = dataPtr + len * elemSize32;
        val = new typedArray(ctx.memory.buffer, dataPtr, len).slice();
      } else {
        val = [];
        for (var i = 0; i < len; i++) {
          const elemPtr = dataPtr + i * elemSize32;
          ctx.storagePtr = elemPtr;
          const [res, nextCtx] = elemLiftFn(ctx);
          val.push(res);
          ctx = nextCtx;
          
          ctx.storagePtr = Math.max(ctx.storagePtr, elemPtr + elemSize32);
        }
        val = listValue(val);
      }
      if (originalPtr !== null) { ctx.storagePtr = originalPtr; }
      if (originalLen !== null) { ctx.storageLen = originalLen; }
      return [val, ctx];
    };
    
    return function _liftFlatListInner(ctx) {
      _debugLog('[_liftFlatList()] args', { ctx });
      
      let liftResults;
      if (knownLen !== undefined) { // list with known length
      if (ctx.useDirectParams) {
        _debugLog('memory unexpectedly missing while lifting unknown length list', { ctx });
        liftResults = [listValue(ctx.params.slice(0, knownLen)), ctx];
        ctx.params = ctx.params.slice(knownLen);
      } else { // indirect params
      if (ctx.memory === null) {
        _debugLog('memory unexpectedly missing while lifting known length list', { knownLen, ctx });
        throw new Error(`memory missing while lifting known length (${knownLen}) list`);
      }
      
      const originalLen = ctx.storageLen;
      const originalPtr = ctx.storagePtr;
      
      ctx.storageLen = knownLen * elemSize32;
      liftResults = readValuesAndReset(ctx, null, originalLen, ctx.storagePtr, knownLen);
    }
    
  } else { // unknown length list
  
  if (ctx.useDirectParams) {
    // unknown length list ptr w/ direct params
    const dataPtr = ctx.params[0] >>> 0;
    const len = ctx.params[1];
    ctx.params = ctx.params.slice(2);
    
    ctx.useDirectParams = false;
    const originalPtr = ctx.storagePtr;
    const originalLen = ctx.storageLen;
    ctx.storageLen = len * elemSize32;
    
    liftResults = readValuesAndReset(ctx, originalPtr, originalLen, dataPtr, len);
    
    ctx.useDirectParams = true;
  } else {
    // unknown length list ptr w/ in-memory params
    const originalLen = ctx.storageLen;
    ctx.storageLen = 8;
    
    const dataPtrLiftRes = _liftFlatU32(ctx);
    const dataPtr = dataPtrLiftRes[0];
    ctx = dataPtrLiftRes[1];
    
    const lenLiftRes = _liftFlatU32(ctx);
    const len = lenLiftRes[0];
    ctx = lenLiftRes[1];
    
    const originalPtr = ctx.storagePtr;
    ctx.storagePtr = dataPtr;
    
    ctx.storageLen = len * elemSize32;
    liftResults = readValuesAndReset(ctx, originalPtr, originalLen, dataPtr, len);
  }
}

return liftResults;
}
}

function _liftFlatTuple(meta) {
  const { elemLiftFns, size32: tupleSize32, align32: tupleAlign32 } = meta;
  return function _liftFlatTupleInner(ctx) {
    _debugLog('[_liftFlatTuple()] args', { ctx });
    
    const originalPtr = ctx.storagePtr;
    const val = [];
    for (const [ liftFn, size32, align32 ]  of elemLiftFns) {
      let elemPtr;
      if (ctx.storagePtr !== undefined) {
        const rem = ctx.storagePtr % align32;
        if (rem !== 0) { ctx.storagePtr += align32 - rem; }
        elemPtr = ctx.storagePtr;
      }
      
      // As in _liftFlatRecord: an element occupies exactly size32
      // bytes of the tuple's flat storage, so capture and restore
      // the storage budget around the element lift to stop a
      // field's internal storageLen use (e.g. lists) leaking into
      // the next element.
      // See https://github.com/bytecodealliance/jco/issues/1585.
      let elemLen;
      if (ctx.storageLen !== undefined) { elemLen = ctx.storageLen; }
      
      const [newValue, newCtx] = liftFn(ctx);
      val.push(newValue);
      ctx = newCtx;
      
      if (elemPtr !== undefined) {
        ctx.storagePtr = Math.max(ctx.storagePtr, elemPtr + size32);
      }
      if (elemLen !== undefined) {
        ctx.storageLen = elemLen - size32;
      }
    }
    
    if (originalPtr !== undefined) {
      ctx.storagePtr = Math.max(ctx.storagePtr, originalPtr + tupleSize32);
    }
    
    if (ctx.storagePtr !== undefined) {
      const rem = ctx.storagePtr % tupleAlign32;
      if (rem !== 0) { ctx.storagePtr += tupleAlign32 - rem; }
    }
    
    return [val, ctx];
  }
}

function _liftFlatFlags(meta) {
  const { names, size32, align32, intSizeBytes } = meta;
  
  return function _liftFlatFlagsInner(ctx) {
    _debugLog('[_liftFlatFlags()] args', { ctx });
    
    let val = {};
    
    let liftRes;
    let align;
    switch (intSizeBytes) {
      case 1:
      liftRes = _liftFlatU8(ctx);
      break;
      case 2:
      liftRes = _liftFlatU16(ctx);
      break;
      case 4:
      liftRes = _liftFlatU32(ctx);
      break;
      default:
      throw new Error('invalid flags size');
    }
    let bits = liftRes[0];
    ctx = liftRes[1];
    
    
    for (const name of names) {
      val[name] = (bits & 1) === 1;
      bits >>>= 1;
    }
    
    
    const rem = ctx.storagePtr % align32;
    if (rem !== 0) { ctx.storagePtr += align32 - rem; }
    
    return [val, ctx];
  }
}

function _liftFlatEnum(meta) {
  meta.isEnum = true;
  const f = _liftFlatVariant(meta);
  return function _liftFlatEnumInner(ctx) {
    _debugLog('[_liftFlatEnum()] args', { ctx });
    const res = f(ctx);
    res[0] = res[0].tag;
    return res;
  }
}

function _liftFlatOption(meta) {
  const { payloadMaybeNull } = meta;
  const f = _liftFlatVariant(meta);
  return function _liftFlatOptionInner(ctx) {
    _debugLog('[_liftFlatOption()] args', { ctx });
    const res = f(ctx);
    if (!payloadMaybeNull) {
      res[0] = res[0].tag === 'none' ? undefined : res[0].val;
    }
    return res;
  }
}

function _liftFlatResult(meta) {
  const f = _liftFlatVariant(meta);
  return function _liftFlatResultInner(ctx) {
    _debugLog('[_liftFlatResult()] args', { ctx });
    const res = f(ctx);
    if (!('val' in res[0])) { res[0].val = undefined; }
    return res;
  }
}

function _liftFlatOwn(meta) {
  const { classNameFn, createResourceFn, componentIdx, tableIdx } = meta;
  
  return function _liftFlatOwnInner(ctx) {
    _debugLog('[_liftFlatOwn()] args', { ctx, className: classNameFn() });
    
    if (ctx.componentIdx !== componentIdx) {
      throw new Error('invalid component for resource lift');
    }
    
    const [handle, newCtx] = _liftFlatU32(ctx);
    const resource = ctx.liftResource
    ? ctx.liftResource(handle, tableIdx)
    : createResourceFn(handle);
    
    return [resource, newCtx];
  }
}

function _liftFlatBorrow(componentTableIdx, size, memory, vals, storagePtr, storageLen) {
  _debugLog('[_liftFlatBorrow()] args', { size, memory, vals, storagePtr, storageLen });
  throw new Error('flat lift for borrowed resources is not supported!');
}


const FUTURE_TABLES = {};

// `componentIdx` is the instance the operation is for, if known: the one
// whose threads its completion may make ready.
function _trackHostOperation(operation, componentIdx) {
  if (STORE_TRAP.stopped) { throw STORE_TRAP.error; }
  const result = operation();
  if (result === null ||
  (typeof result !== 'object' && typeof result !== 'function') ||
  typeof result.then !== 'function') {
    if (STORE_TRAP.stopped) { throw STORE_TRAP.error; }
    return result;
  }
  
  STORE_ASYNC_STATE.pendingHostOperations++;
  const owner = componentIdx ?? -1;
  // (allocated on first use, so a store without host work pays nothing for it)
  const byComponent = (STORE_ASYNC_STATE.hostOperationsByComponent ??= new Map());
  byComponent.set(owner, (byComponent.get(owner) ?? 0) + 1);
  let rejectStopped;
  const stopped = new Promise((_, reject) => { rejectStopped = reject; });
  STORE_TRAP.stopWaiters.add(rejectStopped);
  if (STORE_TRAP.stopped) { rejectStopped(STORE_TRAP.error); }
  const tracked = Promise.race([result, stopped]).finally(() => {
    STORE_TRAP.stopWaiters.delete(rejectStopped);
    STORE_ASYNC_STATE.pendingHostOperations--;
    const remaining = (byComponent.get(owner) ?? 0) - 1;
    if (remaining > 0) { byComponent.set(owner, remaining); } else { byComponent.delete(owner); }
    if (STORE_ASYNC_STATE.pendingHostOperations < 0) {
      throw new Error('negative pending host operation count');
    }
    for (const state of ASYNC_STATE.values()) { state.runTickLoop(); }
    _checkForDeadlock();
  });
  
  // Forward disposal to the host's value, so it is notified if a guest
  // discards the value (e.g. a future) produced from this operation
  for (const sym of [Symbol.asyncDispose, symbolDispose]) {
    if (typeof sym === 'symbol' && typeof result[sym] === 'function') {
      tracked[sym] = () => result[sym]();
    }
  }
  
  return tracked;
}

class FutureEnd{
  static CopyResult = {
    COMPLETED: 0,
    DROPPED: 1,
    CANCELLED: 2,
  };
  
  static CopyState = {
    IDLE: 1,
    SYNC_COPYING: 2,
    ASYNC_COPYING: 3,
    CANCELLING_COPY: 4,
    DONE: 5,
  };
  
  #pendingBufferMeta;
  #waitable;
  #copyState = FutureEnd.CopyState.IDLE;
  
  #dropped = false;
  #isPeerDroppedFn;
  #notifyPeerDroppedFn;
  
  constructor(args) {
    _debugLog('[FutureEnd#constructor()] args', args);
    
    if (!args.pendingBufferMeta) { throw new Error("missing pending buffer"); }
    this.#pendingBufferMeta = args.pendingBufferMeta;
    
    if (!args.waitable) { throw new Error("missing pending buffer"); }
    this.#waitable = args.waitable;
    
    if (args.isPeerDroppedFn !== undefined && typeof args.isPeerDroppedFn !== 'function') {
      throw new TypeError('isPeerDroppedFn must be a function');
    }
    this.#isPeerDroppedFn = args.isPeerDroppedFn ?? (() => false);
    if (args.notifyPeerDroppedFn !== undefined && typeof args.notifyPeerDroppedFn !== 'function') {
      throw new TypeError('notifyPeerDroppedFn must be a function');
    }
    this.#notifyPeerDroppedFn = args.notifyPeerDroppedFn ?? (() => {});
  }
  
  getWaitable() { return this.#waitable; }
  setWaitable(w) { this.#waitable = w; }
  
  setCopyState(state) { this.#copyState = state; }
  getCopyState() { return this.#copyState; }
  
  isDoneState() { return this.getCopyState() === FutureEnd.CopyState.DONE; }
  isCancelledState() { return this.getCopyState() === FutureEnd.CopyState.CANCELLED; }
  isIdleState() { return this.getCopyState() === FutureEnd.CopyState.IDLE; }
  
  isCopying() {
    switch (this.#copyState) {
      case FutureEnd.CopyState.IDLE:
      case FutureEnd.CopyState.DONE:
      return false;
      break;
      case FutureEnd.CopyState.SYNC_COPYING:
      case FutureEnd.CopyState.ASYNC_COPYING:
      case FutureEnd.CopyState.CANCELLING_COPY:
      return true;
      break;
      default:
      throw new Error('invalid/unknown copying state');
    }
  }
  
  setPendingBufferMeta(args) {
    const { componentIdx, buffer, isWrite, onCopyDoneFn } = args;
    this.#pendingBufferMeta.componentIdx = componentIdx;
    this.#pendingBufferMeta.buffer = buffer;
    this.#pendingBufferMeta.isWrite = isWrite;
    this.#pendingBufferMeta.onCopyDoneFn = onCopyDoneFn;
    this.#trackHostWait();
  }
  
  // Record that the host holds an end of this future (it was lifted to the host).
  markHostHeld() {
    this.#pendingBufferMeta.hostHeld = true;
    this.#trackHostWait();
  }
  
  // Record that the host no longer holds an end of this future (it was
  // lowered back into a guest).
  clearHostHeld() {
    this.#pendingBufferMeta.hostHeld = false;
    this.#trackHostWait();
  }
  
  // A guest copy pending on a future whose other end the host holds can
  // only be completed by the host, whenever it reads or drops that end:
  // count it like a host operation, so the deadlock check does not
  // report the guest waiting on the host.
  #trackHostWait() {
    const meta = this.#pendingBufferMeta;
    const guestCopyPending = !!meta.buffer && meta.componentIdx !== -1 && meta.componentIdx != null;
    if (!guestCopyPending || !meta.hostHeld) {
      const endHostWait = meta.endHostWait;
      meta.endHostWait = null;
      endHostWait?.();
      return;
    }
    if (meta.endHostWait || STORE_TRAP.stopped) { return; }
    const hostWait = new Promise((resolve) => { meta.endHostWait = resolve; });
    Promise.resolve(_trackHostOperation(() => hostWait, meta.componentIdx)).catch(() => {});
  }
  
  resetPendingBufferMeta() {
    this.setPendingBufferMeta({ componentIdx: null, buffer: null, isWrite: null, onCopyDoneFn: null });
  }
  
  getPendingBufferMeta() { return this.#pendingBufferMeta; }
  
  resetAndNotifyPending(result) {
    const f = this.#pendingBufferMeta.onCopyDoneFn;
    this.resetPendingBufferMeta();
    if (f) { f(result); }
  }
  
  setPendingEvent(fn) {
    if (!this.#waitable) { throw new Error('missing/invalid waitable'); }
    _debugLog('[FutureEnd#setPendingEvent()]', {
      waitable: this.#waitable,
      waitableinSet: this.#waitable.isInSet(),
      componentIdx: this.#waitable.componentIdx(),
    });
    this.#waitable.setPendingEvent(fn);
  }
  
  hasPendingEvent() {
    if (!this.#waitable) { throw new Error('missing/invalid waitable'); }
    return this.#waitable.hasPendingEvent();
  }
  
  isInSet() {
    if (!this.#waitable) { throw new Error('missing/invalid waitable'); }
    return this.#waitable.isInSet();
  }
  
  getPendingEvent() {
    if (!this.#waitable) { throw new Error('missing/invalid waitable'); }
    _debugLog('[FutureEnd#getPendingEvent()]', {
      waitable: this.#waitable,
      waitableinSet: this.#waitable.isInSet(),
      componentIdx: this.#waitable.componentIdx(),
    });
    const event = this.#waitable.getPendingEvent();
    return event;
  }
  
  isDropped() { return this.#dropped; }
  isPeerDropped() { return this.#isPeerDroppedFn(); }
  
  notifyDropped() {
    if (this.isDropped() || this.isDoneState() || this.hasPendingEvent()) { return; }
    const eventCode = this.isReadable()
    ? ASYNC_EVENT_CODE.FUTURE_READ
    : ASYNC_EVENT_CODE.FUTURE_WRITE;
    this.setPendingEvent(() => {
      this.setCopyState(FutureEnd.CopyState.DONE);
      return {
        code: eventCode,
        payload0: this.waitableIdx(),
        payload1: FutureEnd.CopyResult.DROPPED,
      };
    });
  }
  
  // The instance stopped, so this end goes without the checks that hold a
  // running guest to the protocol. What waits on it is told it is gone.
  onInstanceStop() {
    if (this.#dropped) { return; }
    this.resetPendingBufferMeta();
    this.notifyDropped();
    this.#dropped = true;
    this.#notifyPeerDroppedFn();
    this.#waitable.drop();
  }
  
  drop() {
    if (this.isDropped()) { throw new Error('future already dropped'); }
    
    if (this.#pendingBufferMeta.buffer) {
      if (!this.#pendingBufferMeta.isWrite) {
        throw new Error('non-writable pending buffer during drop (reader blocked)');
      }
      this.resetAndNotifyPending(FutureEnd.CopyResult.DROPPED);
    }
    
    this.#dropped = true;
    this.#notifyPeerDroppedFn();
    this.#waitable.drop();
  }
  
}


function getFutureEnd(args) {
  _debugLog('[getFutureEnd()] args', args);
  const { tableIdx, futureEndHandle, futureEndWaitableIdx } = args;
  if (tableIdx === undefined) {
    throw new Error('missing table idx while getting future end');
  }
  
  const { table, componentIdx } = FUTURE_TABLES[tableIdx];
  const cstate = getOrCreateAsyncState(componentIdx);
  
  let futureEnd;
  if (futureEndWaitableIdx !== undefined) {
    futureEnd = cstate.handles.get(futureEndWaitableIdx);
  } else if (futureEndHandle !== undefined) {
    if (!table) { throw new Error(`missing/invalid table [${tableIdx}] while getting future end`); }
    futureEnd = table.get(futureEndHandle);
  } else {
    throw new TypeError("must specify either waitable idx or handle to retrieve future");
  }
  
  if (!(futureEnd instanceof FutureEnd)) {
    throw new WebAssemblyRuntimeError(`missing future end (tableIdx [${tableIdx}], handle [${futureEndHandle}], waitableIdx [${futureEndWaitableIdx}])`);
  }
  if (futureEnd.futureTableIdx() !== tableIdx) {
    throw new WebAssemblyRuntimeError(`future end table idx [${futureEnd.futureTableIdx()}] does not match [${tableIdx}]`);
  }
  
  return futureEnd;
}


function _liftFlatFuture(meta) {
  const {
    futureTableIdx,
    componentIdx,
  } = meta;
  
  return function _liftFlatFutureInner(ctx) {
    _debugLog('[_liftFlatFuture()] args', { ctx });
    
    const futureMeta = FUTURE_TABLES[futureTableIdx];
    if (futureMeta.componentIdx !== componentIdx) {
      throw new Error('unexpectedly mismatched component idx');
    }
    const { table } = futureMeta;
    if (componentIdx === undefined || !table) {
      throw new Error(`invalid global future table state for table [${futureTableIdx}]`);
    }
    
    let futureEndWaitableIdx;
    if (ctx.useDirectParams) {
      futureEndWaitableIdx = ctx.params[0];
      ctx.params = ctx.params.slice(1);
    } else {
      const [waitableIdx, newCtx] = _liftFlatU32(ctx);
      ctx = newCtx;
      futureEndWaitableIdx = waitableIdx;
    }
    
    if (futureEndWaitableIdx === undefined) { throw new Error('missing future idx'); }
    
    const cstate = getOrCreateAsyncState(componentIdx);
    if (!cstate) { throw new Error(`missing async state for component [${componentIdx}]`); }
    
    const futureEnd = getFutureEnd({ tableIdx: futureTableIdx, futureEndWaitableIdx });
    if (!futureEnd) {
      throw new Error(`missing future end [${futureEndWaitableIdx}] (table [${futureTableIdx}]) in component [${componentIdx}] during lift`);
    }
    
    if (ctx.isBorrowed) { throw new Error('cannot lift flat future of borrowed type'); }
    if (futureEnd.isWritable()) { throw new WebAssemblyRuntimeError('only readable futures can be lifted'); }
    if (futureEnd.isDoneState()) {
      throw new WebAssemblyRuntimeError('cannot lift future after previous read succeeded');
    }
    if (!futureEnd.isIdleState()) { throw new WebAssemblyRuntimeError('futures must be in idle state'); }
    if (futureEnd.isInSet()) { throw new WebAssemblyRuntimeError("cannot lift future while it's in a waitable set"); }
    
    return [ futureEnd.promise(), ctx ];
  };
}


const STREAM_TABLES = {};

class StreamEnd {
  static CopyResult = {
    COMPLETED: 0,
    DROPPED: 1,
    CANCELLED: 2,
  };
  
  static CopyState = {
    IDLE: 1,
    SYNC_COPYING: 2,
    ASYNC_COPYING: 3,
    CANCELLING_COPY: 4,
    DONE: 5,
  };
  
  #waitable = null;
  
  #copyState = StreamEnd.CopyState.IDLE;
  #pendingEventWaiters = [];
  
  #dropped = false;
  #isPeerDroppedFn;
  #notifyPeerDroppedFn;
  
  target;
  
  constructor(args) {
    const { tableIdx } = args;
    if (tableIdx === undefined || typeof tableIdx !== 'number') {
      throw new TypeError(`missing table idx [${tableIdx}]`);
    }
    if (tableIdx < 0 || tableIdx > 2_147_483_647) {
      throw new TypeError(`invalid  tableIdx [${tableIdx}]`);
    }
    if (!args.waitable) { throw new Error('missing/invalid waitable'); }
    
    this.#waitable = args.waitable;
    
    if (args.isPeerDroppedFn !== undefined && typeof args.isPeerDroppedFn !== 'function') {
      throw new TypeError('isPeerDroppedFn must be a function');
    }
    if (args.notifyPeerDroppedFn !== undefined && typeof args.notifyPeerDroppedFn !== 'function') {
      throw new TypeError('notifyPeerDroppedFn must be a function');
    }
    this.#isPeerDroppedFn = args.isPeerDroppedFn ?? (() => false);
    this.#notifyPeerDroppedFn = args.notifyPeerDroppedFn ?? (() => {});
    
    this.target = args.target;
  }
  
  setTarget(tgt) { this.target = tgt; }
  
  getWaitable() { return this.#waitable; }
  
  setCopyState(state) { this.#copyState = state; }
  getCopyState() { return this.#copyState; }
  
  isCopying() {
    switch (this.#copyState) {
      case StreamEnd.CopyState.IDLE:
      case StreamEnd.CopyState.DONE:
      return false;
      break;
      case StreamEnd.CopyState.SYNC_COPYING:
      case StreamEnd.CopyState.ASYNC_COPYING:
      case StreamEnd.CopyState.CANCELLING_COPY:
      return true;
      break;
      default:
      throw new Error('invalid/unknown copying state');
    }
  }
  
  setPendingEvent(fn) {
    _debugLog('[StreamEnd#setPendingEvent()]', {
      waitable: this.#waitable,
      waitableinSet: this.#waitable.isInSet(),
      componentIdx: this.#waitable.componentIdx(),
    });
    this.#waitable.setPendingEvent(fn);
    for (const wake of this.#pendingEventWaiters.splice(0)) { wake(); }
  }
  
  /** Settles once an event is pending, in a later macrotask than the one that set it. */
  async waitForPendingEvent() {
    do {
      if (!this.hasPendingEvent()) {
        await new Promise((resolve) => this.#pendingEventWaiters.push(resolve));
      }
      // The event is set from inside the peer's copy, which must unwind first.
      await new Promise((resolve) => setTimeout(resolve));
    } while (!this.hasPendingEvent());
  }
  
  hasPendingEvent() {
    return this.#waitable.hasPendingEvent();
  }
  
  isInSet() {
    return this.#waitable.isInSet();
  }
  
  getPendingEvent() {
    _debugLog('[StreamEnd#getPendingEvent()]', {
      waitable: this.#waitable,
      waitableinSet: this.#waitable.isInSet(),
      componentIdx: this.#waitable.componentIdx(),
    });
    const event = this.#waitable.getPendingEvent();
    return event;
  }
  
  isDropped() { return this.#dropped; }
  isPeerDropped() { return this.#isPeerDroppedFn(); }
  
  notifyDropped() {
    if (this.isDropped() || this.isDoneState() || this.hasPendingEvent()) { return; }
    const eventCode = this.isReadable()
    ? ASYNC_EVENT_CODE.STREAM_READ
    : ASYNC_EVENT_CODE.STREAM_WRITE;
    this.setPendingEvent(() => {
      this.setCopyState(StreamEnd.CopyState.DONE);
      return {
        code: eventCode,
        payload0: this.waitableIdx(),
        payload1: StreamEnd.CopyResult.DROPPED,
      };
    });
  }
  
  drop(opts = {}) {
    _debugLog('[StreamEnd#drop()]', {
      waitable: this.#waitable,
      waitableinSet: this.#waitable.isInSet(),
      componentIdx: this.#waitable.componentIdx(),
    });
    
    if (this.isDropped()) {
      _debugLog('[StreamEnd#drop()] already dropped', {
        waitable: this.#waitable,
        waitableinSet: this.#waitable.isInSet(),
        componentIdx: this.#waitable.componentIdx(),
      });
      return;
    }
    
    this.#dropped = true;
    this.#notifyPeerDroppedFn();
    if (this.#waitable) {
      const w = this.#waitable;
      if (opts.allowPendingEvent) {
        // A lifted host read can still be observing this event.
        // Detach it from any guest waitable set, but leave the
        // event available for the in-flight host read to consume.
        w.join(null);
      } else {
        w.drop();
      }
    }
  }
}

function getStreamEnd(args) {
  _debugLog('[getStreamEnd()] args', args);
  const { tableIdx, streamEndHandle, streamEndWaitableIdx } = args;
  if (tableIdx === undefined) {
    throw new Error('missing table idx while getting stream end');
  }
  
  const { table, componentIdx } = STREAM_TABLES[tableIdx];
  const cstate = getOrCreateAsyncState(componentIdx);
  
  let streamEnd;
  if (streamEndWaitableIdx !== undefined) {
    streamEnd = cstate.handles.get(streamEndWaitableIdx);
  } else if (streamEndHandle !== undefined) {
    if (!table) { throw new Error(`missing/invalid table [${tableIdx}] while getting stream end`); }
    streamEnd = table.get(streamEndHandle);
  } else {
    throw new TypeError("must specify either waitable idx or handle to retrieve stream");
  }
  
  if (!(streamEnd instanceof StreamEnd)) {
    throw new WebAssemblyRuntimeError(`missing stream end (tableIdx [${tableIdx}], handle [${streamEndHandle}], waitableIdx [${streamEndWaitableIdx}])`);
  }
  if (streamEnd.streamTableIdx() !== tableIdx) {
    throw new WebAssemblyRuntimeError(`stream end table idx [${streamEnd.streamTableIdx()}] does not match [${tableIdx}]`);
  }
  
  return streamEnd;
}


const symbolRscRep = Symbol.for('cabiRep');
const symbolAsyncIterator = Symbol.asyncIterator;

class Stream {
  #isReadable;
  #isWritable;
  #writeFn;
  #readFn;
  #dropFn;
  
  constructor(args) {
    _debugLog('[Stream#constructor()] args', args);
    
    if (args.globalRep === undefined) { throw new TypeError("missing host stream rep"); }
    this[symbolRscRep] = args.globalRep;
    
    if (args.isReadable === undefined) { throw new TypeError("missing readable setting"); }
    this.#isReadable = args.isReadable;
    
    if (args.isWritable === undefined) { throw new TypeError("missing writable setting"); }
    this.#isWritable = args.isWritable;
    
    if (this.#isWritable && args.writeFn === undefined) { throw new TypeError("missing write fn"); }
    this.#writeFn = args.writeFn;
    
    if (this.#isReadable && args.readFn === undefined) { throw new TypeError("missing read fn"); }
    this.#readFn = args.readFn;
    
    this.#dropFn = args.dropFn;
  }
  
  [symbolAsyncIterator]() { return this; }
  
  async return() {
    this[symbolDispose]();
    return { done: true };
  }
  
  async next() {
    _debugLog('[Stream#next()]');
    return this.read();
  }
  
  async read(opts) {
    _debugLog('[Stream#read()]', { opts });
    if (!this.#isReadable) { throw new Error("stream is not marked as readable and cannot be read from"); }
    // The readable end validates the options.
    return this.#readFn(opts);
  }
  
  async write() {
    _debugLog('[Stream#write()]');
    if (!this.#isWritable) { throw new Error("stream is not marked as writable and cannot be written to"); }
    
    const objects = [...arguments];
    if (objects.length !== 1) {
      throw new Error("only single object writes are currently supported");
    }
    const obj = objects[0];
    
    await this.#writeFn(obj);
  }
  
  [symbolDispose]() {
    this.#dropFn?.();
  }
  
}

function _liftFlatStream(meta) {
  const {
    streamTableIdx,
    componentIdx,
  } = meta;
  
  return function _liftFlatStreamInner(ctx) {
    _debugLog('[_liftFlatStream()] args', { ctx });
    
    const streamMeta = STREAM_TABLES[streamTableIdx];
    if (streamMeta.componentIdx !== componentIdx) {
      throw new Error('unexpectedly mismatched component idx');
    }
    const { table } = streamMeta;
    if (componentIdx === undefined || !table) {
      throw new Error(`invalid global stream table state for table [${streamTableIdx}]`);
    }
    
    let streamEndWaitableIdx;
    if (ctx.useDirectParams) {
      streamEndWaitableIdx = ctx.params[0];
      ctx.params = ctx.params.slice(1);
    } else {
      const [waitableIdx, newCtx] = _liftFlatU32(ctx);
      ctx = newCtx;
      streamEndWaitableIdx = waitableIdx;
    }
    
    if (!streamEndWaitableIdx) { throw new WebAssemblyRuntimeError('missing stream idx'); }
    
    const cstate = getOrCreateAsyncState(componentIdx);
    if (!cstate) { throw new Error(`missing async state for component [${componentIdx}]`); }
    
    const streamEnd = getStreamEnd({ tableIdx: streamTableIdx, streamEndWaitableIdx });
    if (!streamEnd) {
      throw new Error(`missing stream end [${streamEndWaitableIdx}] (table [${streamTableIdx}]) in component [${componentIdx}] during lift`);
    }
    
    if (ctx.isBorrowed) { throw new Error('cannot lift flat stream of borrowed type'); }
    if (streamEnd.isWritable()) { throw new WebAssemblyRuntimeError('only readable streams can be lifted'); }
    if (streamEnd.isDoneState()) {
      throw new WebAssemblyRuntimeError('cannot lift stream after being notified that the writable end dropped');
    }
    if (!streamEnd.isIdleState()) { throw new WebAssemblyRuntimeError('streams must be in idle state'); }
    if (streamEnd.isInSet()) { throw new WebAssemblyRuntimeError("cannot lift stream while it's in a waitable set"); }
    
    const stream = new Stream({
      globalRep: streamEnd.globalStreamMapRep(),
      isReadable: streamEnd.isReadable(),
      isWritable: streamEnd.isWritable(),
      writeFn: (v) => { return streamEnd.write(v); },
      readFn: (opts) => { return streamEnd.read(opts); },
      // A host can dispose an in-flight read after its event has
      // been published but before its polling continuation consumes
      // it. Detach the endpoint without discarding that completion.
      dropFn: () => { return streamEnd.drop({ allowPendingEvent: true }); },
    });
    
    return [ stream, ctx ];
  }
}

function _lowerFlatU8(ctx) {
  _debugLog('[_lowerFlatU8()] args', ctx);
  
  if (ctx.vals.length !== 1) {
    throw new Error(`unexpected number [${ctx.vals.length}] of vals (expected 1)`);
  }
  
  
  
  if (!ctx.memory) { throw new Error("missing memory for lower"); }
  new DataView(ctx.memory.buffer).setUint8(ctx.storagePtr, ctx.vals[0]);
  
  ctx.storagePtr += 1;
}

function _lowerFlatU16(ctx) {
  _debugLog('[_lowerFlatU16()] args', { ctx });
  
  if (!ctx.memory) { throw new Error("missing memory for lower"); }
  if (ctx.vals.length !== 1) {
    throw new Error(`unexpected number [${ctx.vals.length}] of vals (expected 1)`);
  }
  
  const rem = ctx.storagePtr % 2;
  if (rem !== 0) { ctx.storagePtr += (2 - rem); }
  
  
  new DataView(ctx.memory.buffer).setUint16(ctx.storagePtr, ctx.vals[0], true);
  
  ctx.storagePtr += 2;
}

function _lowerFlatU32(ctx) {
  _debugLog('[_lowerFlatU32()] args', { ctx });
  
  if (ctx.vals.length !== 1) {
    throw new Error(`expected single value to lower, got [${ctx.vals.length}]`);
  }
  
  const rem = ctx.storagePtr % 4;
  if (rem !== 0) { ctx.storagePtr += (4 - rem); }
  
  
  new DataView(ctx.memory.buffer).setUint32(ctx.storagePtr, ctx.vals[0], true);
  
  ctx.storagePtr += 4;
}

function _lowerFlatS64(ctx) {
  _debugLog('[_lowerFlatS64()] args', { ctx });
  
  if (ctx.vals.length !== 1) { throw new Error('unexpected number of vals'); }
  
  const rem = ctx.storagePtr % 8;
  if (rem !== 0) { ctx.storagePtr += (8 - rem); }
  
  
  new DataView(ctx.memory.buffer).setBigInt64(ctx.storagePtr, ctx.vals[0], true);
  
  
  ctx.storagePtr += 8;
}

function _lowerFlatU64(ctx) {
  _debugLog('[_lowerFlatU64()] args', { ctx });
  
  if (ctx.vals.length !== 1) { throw new Error('unexpected number of vals'); }
  
  const rem = ctx.storagePtr % 8;
  if (rem !== 0) { ctx.storagePtr += (8 - rem); }
  
  
  new DataView(ctx.memory.buffer).setBigUint64(ctx.storagePtr, ctx.vals[0], true);
  
  ctx.storagePtr += 8;
}

function _lowerFlatStringUTF8(ctx) {
  _debugLog('[_lowerFlatStringUTF8()] args', ctx);
  if (!ctx.realloc) { throw new Error('missing realloc during flat string lower'); }
  
  const { ptr, len } = _utf8AllocateAndEncode(ctx.vals[0], ctx.realloc, ctx.memory);
  
  const view = new DataView(ctx.memory.buffer);
  view.setUint32(ctx.storagePtr, ptr, true);
  view.setUint32(ctx.storagePtr + 4, len, true);
  
  ctx.storagePtr += 8;
}

function _lowerFlatStringUTF16(ctx) {
  _debugLog('[_lowerFlatStringUTF16()] args', { ctx });
  if (!ctx.realloc) { throw new Error('missing realloc during flat string lower'); }
  
  const { ptr, len } = _utf16AllocateAndEncode(ctx.vals[0], ctx.realloc, ctx.memory);
  
  const view = new DataView(ctx.memory.buffer);
  view.setUint32(ctx.storagePtr, ptr, true);
  view.setUint32(ctx.storagePtr + 4, len, true);
  
  ctx.storagePtr += 8;
}

function _lowerFlatStringAny(ctx) {
  switch (ctx.stringEncoding) {
    case 'utf8':
    return _lowerFlatStringUTF8(ctx);
    case 'utf16':
    return _lowerFlatStringUTF16(ctx);
    case 'compact-utf16': {
      if (!ctx.realloc) { throw new Error('missing realloc during flat string lower'); }
      const { ptr, len } = _compactUtf16AllocateAndEncode(ctx.vals[0], ctx.realloc, ctx.memory);
      const view = new DataView(ctx.memory.buffer);
      view.setUint32(ctx.storagePtr, ptr, true);
      view.setUint32(ctx.storagePtr + 4, len, true);
      ctx.storagePtr += 8;
      return;
    }
    default:
    throw new Error(`missing/unrecognized/unsupported string encoding [${ctx.stringEncoding}]`);
  }
}

function _lowerFlatRecord(meta) {
  const { fieldMetas, size32: recordSize32, align32: recordAlign32 } = meta;
  return function _lowerFlatRecordInner(ctx) {
    _debugLog('[_lowerFlatRecord()] args', { ctx });
    
    const originalPtr = ctx.storagePtr;
    const r = ctx.vals[0];
    for (const [tag, lowerFn, size32, align32 ] of fieldMetas) {
      const rem = ctx.storagePtr % align32;
      if (rem !== 0) { ctx.storagePtr += align32 - rem; }
      
      const fieldPtr = ctx.storagePtr;
      ctx.vals = [r[tag]];
      lowerFn(ctx);
      
      ctx.storagePtr = Math.max(ctx.storagePtr, fieldPtr + size32);
    }
    
    ctx.storagePtr = Math.max(ctx.storagePtr, originalPtr + recordSize32);
    
    const rem = ctx.storagePtr % recordAlign32;
    if (rem !== 0) {
      ctx.storagePtr += recordAlign32 - rem;
    }
  }
}

function _lowerFlatVariant(meta) {
  const { variantSize32, variantAlign32, variantPayloadOffset32, caseMetas } = meta;
  
  const caseLookup = Object.create(null);
  for (const [idx, meta] of caseMetas.entries()) {
    let tag = meta[0];
    caseLookup[tag] = { discriminant: idx, meta };
  }
  
  return function _lowerFlatVariantInner(ctx) {
    _debugLog('[_lowerFlatVariant()] args', { ctx });
    
    const { tag, val } = ctx.vals[0];
    const variantCase = caseLookup[tag];
    if (!variantCase) {
      throw new Error(`missing tag [${tag}] (valid tags: ${Object.keys(caseLookup)})`);
    }
    
    const [ _tag, lowerFn, caseSize32, caseAlign32, caseFlatCount ] = variantCase.meta;
    
    const originalPtr = ctx.storagePtr;
    ctx.vals = [variantCase.discriminant];
    let discLowerRes;
    if (caseMetas.length < 256) {
      discLowerRes = _lowerFlatU8(ctx);
    } else if (caseMetas.length >= 256 && caseMetas.length < 65536) {
      discLowerRes = _lowerFlatU16(ctx);
    } else if (caseMetas.length >= 65536 && caseMetas.length < 4_294_967_296) {
      discLowerRes = _lowerFlatU32(ctx);
    } else {
      throw new Error(`unsupported number of cases [${caseMetas.length}]`);
    }
    
    const payloadOffsetPtr = originalPtr + variantPayloadOffset32;
    ctx.storagePtr = payloadOffsetPtr;
    ctx.vals = [val];
    if (lowerFn) { lowerFn(ctx); }
    
    ctx.storagePtr = Math.max(ctx.storagePtr, originalPtr + variantSize32);
    
    const rem = ctx.storagePtr % variantAlign32;
    if (rem !== 0) { ctx.storagePtr += variantAlign32 - rem; }
  }
}

function _lowerFlatList(meta) {
  const {
    elemLowerFn,
    knownLen,
    size32,
    align32,
    elemSize32,
    elemAlign32,
    typedArray,
  } = meta;
  
  if (!elemLowerFn) { throw new TypeError("missing/invalid element lower fn for list"); }
  
  return function _lowerFlatListInner(ctx) {
    _debugLog('[_lowerFlatList()] args', { ctx });
    
    if (ctx.useDirectParams) {
      if (ctx.params.length < 2) { throw new Error('insufficient params left to lower list'); }
      const storagePtr = ctx.params[0] >>> 0;
      const elemCount = ctx.params[1];
      ctx.params = ctx.params.slice(2);
      
      const list = ctx.vals[0];
      if (!list) { throw new Error("missing direct param value"); }
      if (elemCount !== list.length) { throw new Error('list length does not match allocated storage'); }
      
      const lowerCtx = {
        storagePtr,
        memory: ctx.memory,
        stringEncoding: ctx.stringEncoding,
        componentIdx: ctx.componentIdx,
        realloc: ctx.realloc,
        lowerResource: ctx.lowerResource,
        vals: [],
      };
      for (let idx = 0; idx < list.length; idx++) {
        const elemPtr = storagePtr + idx * elemSize32;
        lowerCtx.storagePtr = elemPtr;
        lowerCtx.vals = list.slice(idx, idx+1);
        elemLowerFn(lowerCtx);
        lowerCtx.storagePtr = Math.max(lowerCtx.storagePtr, elemPtr + elemSize32);
      }
      ctx.storagePtr = lowerCtx.storagePtr;
      
      // TODO: implement parma-only known-length processing
      
      return;
    }
    
    // TODO(fix): is it possible to get a vals that are a addr and length here from
    // a component lower?
    
    const elems = ctx.vals[0];
    const totalSizeBytes = knownLen === undefined ? 8 : (size32 ?? elems.length * elemSize32);
    if (ctx.storageLen !== undefined && totalSizeBytes > ctx.storageLen) {
      throw new Error('not enough storage remaining for list flat lower');
    }
    
    if (knownLen === undefined) {
      // unknown length
      if (!ctx.realloc) { throw new Error('missing realloc during flat string lower'); }
      const dataPtr = ctx.realloc(0, 0, elemAlign32, elemSize32 * elems.length);
      
      ctx.vals[0] = dataPtr;
      _lowerFlatU32(ctx);
      
      ctx.vals[0] = elems.length;
      _lowerFlatU32(ctx);
      
      const origPtr = ctx.storagePtr;
      ctx.storagePtr = dataPtr;
      
      if (typedArray !== undefined && elems instanceof typedArray && (isLE || elemSize32 === 1)) {
        // Copy numeric elements together; a matching typed array only holds valid values.
        new Uint8Array(ctx.memory.buffer, dataPtr, elems.byteLength)
        .set(new Uint8Array(elems.buffer, elems.byteOffset, elems.byteLength));
      } else {
        for (const [idx, elem] of elems.entries()) {
          const elemPtr = dataPtr + idx * elemSize32;
          ctx.storagePtr = elemPtr;
          ctx.vals = [elem];
          elemLowerFn(ctx);
          ctx.storagePtr = Math.max(ctx.storagePtr, elemPtr + elemSize32);
        }
      }
      
      ctx.storagePtr = origPtr;
      
    } else {
      // known length
      
      if (elems.length !== knownLen) {
        throw new TypeError(`invalid list input of length [${elems.length}], must be length [${knownLen}]`);
      }
      
      const originalPtr = ctx.storagePtr;
      for (const [idx, elem] of elems.entries()) {
        const elemPtr = originalPtr + idx * elemSize32;
        ctx.storagePtr = elemPtr;
        ctx.vals = [elem];
        elemLowerFn(ctx);
        ctx.storagePtr = Math.max(ctx.storagePtr, elemPtr + elemSize32);
      }
    }
  }
}

function _lowerFlatTuple(meta) {
  const { elemLowerMetas, size32: tupleSize32, align32: tupleAlign32 } = meta;
  return function _lowerFlatTupleInner(ctx) {
    _debugLog('[_lowerFlatTuple()] args', { ctx });
    const originalPtr = ctx.storagePtr;
    const tuple = ctx.vals[0];
    for (const [idx, [ lowerFn, size32, align32 ]]  of elemLowerMetas.entries()) {
      const rem = ctx.storagePtr % align32;
      if (rem !== 0) { ctx.storagePtr += align32 - rem; }
      
      const elemPtr = ctx.storagePtr;
      ctx.vals = [tuple[idx]];
      lowerFn(ctx);
      ctx.storagePtr = Math.max(ctx.storagePtr, elemPtr + size32);
    }
    
    ctx.storagePtr = Math.max(ctx.storagePtr, originalPtr + tupleSize32);
    
    const rem = ctx.storagePtr % tupleAlign32;
    if (rem !== 0) {
      ctx.storagePtr += tupleAlign32 - rem;
    }
  }
}

function _lowerFlatFlags(meta) {
  const { names, size32, align32, intSizeBytes } = meta;
  
  return function _lowerFlatFlagsInner(ctx) {
    _debugLog('[_lowerFlatFlags()] args', { ctx });
    if (ctx.vals.length !== 1) { throw new Error('unexpected number of vals'); }
    
    
    const flagObj = ctx.vals[0];
    let flagValue = 0;
    if (typeof flagObj === 'object' && flagObj !== null) {
      for (const [idx, name] of names.entries()) {
        if (flagObj[name] === true) {
          flagValue |= 1 << idx;
        }
      }
    } else if (flagObj !== null && flagObj !== undefined) {
      throw new TypeError('only an object, undefined or null can be converted to flags');
    }
    
    
    const rem = ctx.storagePtr % align32;
    if (rem !== 0) { ctx.storagePtr += (align32 - rem); }
    
    const dv = new DataView(ctx.memory.buffer);
    if (intSizeBytes === 1) {
      dv.setUint8(ctx.storagePtr, flagValue);
    } else if (intSizeBytes === 2) {
      dv.setUint16(ctx.storagePtr, flagValue, true);
    } else if (intSizeBytes === 4) {
      dv.setUint32(ctx.storagePtr, flagValue, true);
    } else {
      throw new Error(`unrecognized flag size [${intSizeBytes} bytes]`);
    }
    
    ctx.storagePtr += intSizeBytes;
  }
}

function _lowerFlatEnum(meta) {
  const f = _lowerFlatVariant(meta);
  return function _lowerFlatEnumInner(ctx) {
    _debugLog('[_lowerFlatEnum()] args', { ctx });
    
    const v = ctx.vals[0];
    const isNotEnumObject = v === null || typeof v !== 'object'
    || Object.keys(v).length !== 2
    || !('tag' in v);
    if (isNotEnumObject) {
      ctx.vals[0] = { tag: v };
    }
    
    f(ctx);
  }
}

function _lowerFlatOption(meta) {
  const { payloadMaybeNull } = meta;
  const f = _lowerFlatVariant(meta);
  return function _lowerFlatOptionInner(ctx) {
    _debugLog('[_lowerFlatOption()] args', { ctx });
    
    const v = ctx.vals[0];
    if (v === null || v === undefined) {
      ctx.vals[0] = { tag: 'none' };
    } else if (payloadMaybeNull) {
      const isNotOptionObject = typeof v !== 'object'
      || Object.keys(v).length !== 2
      || !('tag' in v)
      || !(v.tag === 'some' || v.tag === 'none')
      || !('val' in v);
      if (isNotOptionObject) {
        ctx.vals[0] = { tag: 'some', val: v };
      }
    } else {
      ctx.vals[0] = { tag: 'some', val: v };
    }
    
    f(ctx);
  }
}

function _lowerFlatResult(meta) {
  const f = _lowerFlatVariant(meta);
  return function _lowerFlatResultInner(ctx) {
    _debugLog('[_lowerFlatResult()] args', { ctx });
    
    const v = ctx.vals[0];
    const isNotResultObject = v === null
    || typeof v !== 'object'
    || Object.keys(v).length !== 2
    || !('tag' in v)
    || !('ok' === v.tag || 'err' === v.tag)
    || !('val' in v);
    if (isNotResultObject) {
      ctx.vals[0] = { tag: 'ok', val: v };
    }
    
    f(ctx);
  };
}

function _lowerFlatOwn(meta) {
  const { lowerFn, componentIdx, tableIdx } = meta;
  
  return function _lowerFlatOwnInner(ctx) {
    _debugLog('[_lowerFlatOwn()] args', { ctx });
    const { createFn } = ctx;
    
    if (ctx.componentIdx !== componentIdx) {
      throw new Error(`component index mismatch (expected [${componentIdx}], lift called from [${ctx.componentIdx}])`);
    }
    
    const obj = ctx.vals[0];
    if (obj === undefined || obj === null) { throw new Error('missing resource'); }
    const handle = ctx.lowerResource
    ? ctx.lowerResource(obj, tableIdx)
    : lowerFn(obj);
    
    ctx.vals[0] = handle;
    _lowerFlatU32(ctx);
  };
}

const FUTURES = new RepTable({ target: 'global future map' });

const HANDLE_TABLES= [];


class ManagedBuffer {
  static MAX_LENGTH = 2**28 - 1;
  #componentIdx;
  #memory;
  
  #elemMeta = null;
  
  #start;
  #ptr;
  capacity;
  processed = 0;
  
  #hostOnlyData; // initial data (only filled out for host-owned)
  
  target;
  
  static validateGuestBuffer(memory, start, count, elemMeta) {
    // Unit payloads ignore the pointer, and host buffers have no memory.
    if (!memory || elemMeta.isNone) { return; }
    if (start % elemMeta.align32 !== 0) {
      throw new WebAssemblyRuntimeError('buffer pointer not aligned');
    }
    if (start + count * elemMeta.size32 > memory.buffer.byteLength) {
      throw new WebAssemblyRuntimeError('buffer pointer out of bounds of memory');
    }
  }
  
  constructor(args) {
    if (args.capacity > ManagedBuffer.MAX_LENGTH) {
      throw new Error(`buffer size [${args.capacity}] greater than max length`);
    }
    if (args.componentIdx === undefined) { throw new TypeError('missing/invalid component idx'); }
    if (args.capacity === undefined) { throw new TypeError('missing/invalid capacity'); }
    if (!args.elemMeta || typeof args.elemMeta.align32 !== 'number') {
      throw new TypeError('missing/invalid element metadata');
    }
    
    if (!args.memory && args.start === undefined && args.data === undefined) {
      throw new TypeError('either memory and start ptr or data must be provided for managed buffers');
    }
    
    if (args.memory && args.start == undefined) {
      throw new TypeError('missing/invalid start ptr, depsite memory being present');
    }
    
    // Guest buffers must be aligned and in bounds even when empty.
    ManagedBuffer.validateGuestBuffer(args.memory, args.start, args.capacity, args.elemMeta);
    
    this.#componentIdx = args.componentIdx;
    this.#memory = args.memory;
    this.#start = args.start;
    this.#ptr = this.#start;
    this.capacity = args.capacity;
    this.#elemMeta = args.elemMeta;
    
    if (args.data !== undefined && !Array.isArray(args.data)) {
      throw new TypeError('host-only data must be an array');
    }
    this.#hostOnlyData = args.data;
    
    this.target = args.target;
  }
  
  setTarget(tgt) { this.target = tgt; }
  
  remaining() {
    return this.capacity - this.processed;
  }
  
  componentIdx() { return this.#componentIdx; }
  
  getElemMeta() { return this.#elemMeta; }
  
  isHostOwned() { return !this.#memory; }
  
  read(count, opts = {}) {
    _debugLog('[ManagedBuffer#read()] args', { count });
    if (count === undefined || count <= 0) {
      throw new TypeError(`missing/invalid count [${count}]`);
    }
    
    const cap = this.capacity;
    if (count > cap) {
      throw new Error(`cannot read [${count}] elements from buffer with capacity [${cap}]`);
    }
    
    let values = [];
    if (this.#elemMeta.isNone) {
      values = [...new Array(count)].map(() => null);
    } else {
      if (this.isHostOwned()) {
        values = this.#hostOnlyData.slice(0, count);
        this.#hostOnlyData = this.#hostOnlyData.slice(count);
      } else if (this.#elemMeta.payloadTypeName === 'U8') {
        values = Array.from(new Uint8Array(this.#memory.buffer, this.#ptr, count));
        this.#ptr += count;
      } else {
        let currentCount = count;
        let startPtr = this.#ptr;
        if (this.#elemMeta.stringEncoding === undefined) {
          throw new Error('string encoding unknown during read');
        }
        let liftCtx = {
          storagePtr: startPtr,
          memory: this.#memory,
          componentIdx: this.#componentIdx,
          stringEncoding: this.#elemMeta.stringEncoding,
          liftResource: opts.transferResources ? (handle, tableIdx) => {
            const { rep } = rscTableRemove(HANDLE_TABLES[tableIdx], handle, true);
            return { rep };
          } : undefined,
        };
        if (currentCount < 0) { throw new Error('unexpectedly invalid count'); }
        while (currentCount > 0) {
          const [value, _ctx] = this.#elemMeta.liftFn(liftCtx);
          values.push(value);
          currentCount -= 1;
        }
        this.#ptr = liftCtx.storagePtr;
      }
    }
    
    this.processed += count;
    return values;
  }
  
  write(values, opts = {}) {
    _debugLog('[ManagedBuffer#write()] args', { values });
    
    if (!Array.isArray(values)) { throw new TypeError('values input to write() must be an array'); }
    let rc = this.remaining();
    if (values.length > rc) {
      throw new Error(`cannot write [${values.length}] elements to managed buffer with remaining capacity [${rc}]`);
    }
    
    if (this.#elemMeta.isNone) {
      if (!values.every(v => v === null)) {
        throw new Error('non-null values in write() to unit managed buffer');
      }
    } else {
      if (this.isHostOwned()) {
        this.#hostOnlyData = this.#hostOnlyData.concat(values);
      } else if (this.#elemMeta.payloadTypeName === 'U8') {
        new Uint8Array(this.#memory.buffer, this.#ptr, values.length).set(values);
        this.#ptr += values.length;
      } else {
        let startPtr = this.#ptr;
        if (this.#elemMeta.stringEncoding === undefined) {
          throw new Error('string encoding unknown during write');
        }
        
        const lowerCtx = {
          memory: this.#memory,
          storagePtr: startPtr,
          componentIdx: this.#componentIdx,
          stringEncoding: this.#elemMeta.stringEncoding,
          realloc: this.#elemMeta.getReallocFn?.(),
          getReallocFn: this.#elemMeta.getReallocFn,
          lowerResource: opts.transferResources ? (resource, tableIdx) => {
            let table = HANDLE_TABLES[tableIdx];
            if (!table) {
              table = [T_FLAG, 0];
              table._createdReps = new Set();
              HANDLE_TABLES[tableIdx] = table;
            }
            return rscTableCreateOwn(table, resource.rep);
          } : undefined,
        }
        for (const v of values) {
          lowerCtx.vals = [v];
          this.#elemMeta.lowerFn(lowerCtx);
        }
        
        this.#ptr = lowerCtx.storagePtr;
      }
    }
    
    this.processed += values.length;
  }
  
}

class BufferManager {
  #buffers = new Map();
  #bufferIDs = new Map();
  
  // NOTE: componentIdx === -1 indicates the host
  getNextBufferID(componentIdx) {
    const current = this.#bufferIDs.get(componentIdx);
    if (current === undefined) {
      this.#bufferIDs.set(componentIdx, 1n);
      return 1n;
    }
    const next = current + 1n;
    this.#bufferIDs.set(componentIdx, next);
    return next;
  }
  
  getBuffer(componentIdx, bufferID) {
    _debugLog('[BufferManager#getBuffer()] args', { componentIdx, bufferID });
    return this.#buffers.get(componentIdx)?.get(bufferID);
  }
  
  createBuffer(args) {
    _debugLog('[BufferManager#createBuffer()] args', args);
    if (!args || typeof args !== 'object') { throw new TypeError('missing/invalid argument object'); }
    
    if (args.start === undefined && args.data === undefined) {
      throw new  TypeError('either a starting pointer or initial values must be provided');
    }
    
    if (args.start !== undefined && args.componentIdx === undefined) { throw new TypeError('missing/invalid component idx'); }
    if (args.count === undefined) { throw new TypeError('missing/invalid obj count'); }
    if (!args.elemMeta) { throw new TypeError('missing/invalid element metadata for use with managed buffer'); }
    
    const { componentIdx, data, start, count } = args;
    
    if (!this.#buffers.has(componentIdx)) { this.#buffers.set(componentIdx, new Map()); }
    const instanceBuffers = this.#buffers.get(componentIdx);
    
    const nextBufID = this.getNextBufferID(componentIdx);
    
    const buffer = new ManagedBuffer({
      componentIdx,
      memory: args.memory,
      start: args.start,
      capacity: args.count,
      elemMeta: args.elemMeta,
      data: args.data,
      target: args.target,
      stringEncoding: args.stringEncoding,
    });
    
    if (instanceBuffers.has(nextBufID)) {
      throw new Error(`managed buffer with ID [${nextBufID}] already exists`);
    }
    instanceBuffers.set(nextBufID, buffer);
    
    return { id: nextBufID, buffer };
  }
  
  deleteBuffer(componentIdx, bufferID) {
    _debugLog('[BufferManager#deleteBuffer()] args', { componentIdx, bufferID });
    return this.#buffers.get(componentIdx)?.delete(bufferID);
  }
  
}
const BUFFER_MGR = new BufferManager();
class FutureWritableEnd extends FutureEnd{
  #globalFutureMapRep;
  #futureTableIdx;
  #isHostOwned;
  #hostInjectFn;
  #elemMeta;
  #handle;
  #promise;
  
  target;
  
  constructor(args) {
    _debugLog('[FutureWritableEnd#constructor()] args', args);
    super(args);
    
    if (!args.elemMeta) { throw new Error('missing/invalid element meta'); }
    this.#elemMeta = args.elemMeta;
    
    if (args.tableIdx === undefined) { throw new Error('missing index for future table idx'); }
    this.#futureTableIdx = args.tableIdx;
    
    this.#hostInjectFn = args.hostInjectFn;
    this.#isHostOwned = args.hostOwned;
  }
  
  
  isReadable() { return false; }
  isWritable() { return true; }
  
  
  setTarget(tgt) { this.target = tgt; }
  
  getElemMeta() { return {...this.#elemMeta}; }
  futureTableIdx() { return this.#futureTableIdx; }
  setFutureTableIdx(idx) { this.#futureTableIdx = idx; }
  
  globalFutureMapRep() { return this.#globalFutureMapRep; }
  setGlobalFutureMapRep(rep) { this.#globalFutureMapRep = rep; }
  
  waitableIdx() { return this.getWaitable().idx(); }
  setWaitableIdx(idx) {
    const w = this.getWaitable();
    w.setIdx(idx);
    w.setTarget(`waitable for FutureWritableEnd(waitable [${idx}])`);
  }
  
  handle() { return this.#handle; }
  setHandle(h) { this.#handle = h; }
  
  setHostInjectFn(f) {
    if (this.#hostInjectFn) { throw new Error('host injection fn is already set'); }
    this.#hostInjectFn = f;
  }
  
  promise() {
    if (this.#promise) { return this.#promise; }
    // NOTE: we return a "thenable" here to ensure that simply lifting the future does
    // not trigger a host read.
    
    this.#promise = new FutureValue(
    () => this.hostRead({ stringEncoding: 'utf8' }),
    
    );
    return this.#promise;
  }
  
  cancel() {
    _debugLog('[FutureEnd#cancel()]');
    this.resetAndNotifyPending(FutureEnd.CopyResult.CANCELLED);
  }
  
  
  _write(args) {
    const { buffer, onCopyDoneFn, componentIdx } = args;
    if (!buffer) { throw new Error('missing buffer for future write'); }
    
    if (buffer.remaining() !== 1) {
      throw new Error("invalid remaining capacity for pending buffer");
    }
    
    if (this.isDropped()) {
      throw new Error('cannot write to dropped future');
    }
    
    if (this.isPeerDropped()) {
      onCopyDoneFn(FutureEnd.CopyResult.DROPPED);
      return;
    }
    
    const meta = this.getPendingBufferMeta();
    if (!meta) { throw new Error("missing pending buffer metadata"); }
    if (!meta.buffer) {
      this.setPendingBufferMeta({
        buffer,
        componentIdx,
        isWrite: true,
        onCopyDoneFn,
      });
      return;
    }
    
    if (componentIdx === meta.componentIdx && componentIdx !== -1 && !(this.#elemMeta.isNone || this.#elemMeta.isNumeric)) {
      throw new WebAssemblyRuntimeError('cannot read from and write to intra-component future');
    }
    
    const transferResources = buffer.componentIdx() !== -1
    && meta.buffer.componentIdx() !== -1;
    meta.buffer.write(buffer.read(1, { transferResources }), { transferResources });
    this.resetAndNotifyPending(FutureEnd.CopyResult.COMPLETED);
    onCopyDoneFn(FutureEnd.CopyResult.COMPLETED);
  }
  
  
  guestWrite(args) {
    _debugLog('[FutureWritableEnd#guestWrite()] args', args);
    const {
      componentIdx,
      stringEncoding,
      getReallocFn,
      isAsync,
      memory,
      realloc,
      ptr,
      data,
    } = args;
    
    const elemMeta = {
      ...(args.elemMeta ?? this.#elemMeta),
      stringEncoding: stringEncoding ?? this.#elemMeta.stringEncoding,
      getReallocFn: args.getReallocFn ?? this.#elemMeta.getReallocFn,
    };
    
    if (elemMeta.isBorrowed) {
      throw new Error('cannot call future.read on a borrow');
    }
    
    let buffer = args.buffer;
    if (!buffer) {
      const createBufferRes = BUFFER_MGR.createBuffer({
        componentIdx,
        memory,
        realloc,
        start: ptr,
        data,
        count: 1,
        isReadable: this.isWritable(),
        isWritable: this.isReadable(),
        elemMeta,
      });
      buffer = createBufferRes.buffer;
    }
    
    const futureEvent = (res) => {
      if (buffer.remaining() === 0) {
        if (res !== FutureEnd.CopyResult.COMPLETED) {
          throw new Error('invalid buffer state, expected zero remaining post-completion');
        }
      } else {
        if (res === FutureEnd.CopyResult.COMPLETED) {
          throw new Error('invalid buffer state, expected 1 remaining post-completion');
        }
      }
      if (res === FutureEnd.CopyResult.DROPPED || res === FutureEnd.CopyResult.COMPLETED) {
        this.setCopyState(FutureEnd.CopyState.DONE);
      } else {
        this.setCopyState(FutureEnd.CopyState.IDLE);
      }
      return { code: ASYNC_EVENT_CODE.FUTURE_WRITE, payload0: this.waitableIdx(), payload1: res };
    };
    
    const onCopyDoneFn = (res) => {
      this.setPendingEvent(() => futureEvent(res));
    };
    
    this._write({
      buffer,
      onCopyDoneFn,
      componentIdx,
    });
    
    return { buffer };
  }
  
  
  async hostWrite(args) {
    const { stringEncoding, value, getReallocFn } = args;
    
    const { buffer } = await this.guestWrite({
      stringEncoding,
      getReallocFn,
      // TODO: support sync host writes
      isAsync: true,
      data: [value],
      componentIdx: -1,
      componentIdx: -1,
    });
    
    if (!this.hasPendingEvent()) {
      this.setCopyState(FutureEnd.CopyState.ASYNC_COPYING);
      
      // Wait for the write to complete
      await new Promise((resolve) => {
        let waitInterval = setInterval(() => {
          if (!this.hasPendingEvent()) { return; }
          clearInterval(waitInterval);
          resolve();
        });
      });
      
      if (!this.hasPendingEvent()) {
        throw new Error("missing pending event after blocked future write");
      }
    }
    
    const { code, payload0: index, payload1: payload } = this.getPendingEvent();
    if (code !== ASYNC_EVENT_CODE.FUTURE_WRITE) {
      throw new Error(`mismatched event code [${code}] for host future write`);
    }
    if (index !== this.waitableIdx()) { throw new Error('mismatched future end index'); }
    // Whether the value was delivered to the reader (rather than the reader being dropped)
    return payload === FutureEnd.CopyResult.COMPLETED;
  }
  
  
  
  drop() {
    
    if (this.isWritable() && !this.isDoneState()) {
      throw new WebAssemblyRuntimeError('cannot drop future write end without first writing a value');
    }
    
    super.drop();
    // Let a host-provided future know if its value was discarded
    this.#hostInjectFn?.drop?.();
  }
  
  onInstanceStop() {
    // A normal drop already notified the host source.
    if (this.isDropped()) { return; }
    super.onInstanceStop();
    this.#hostInjectFn?.drop?.();
  }
}


class FutureReadableEnd extends FutureEnd{
  #globalFutureMapRep;
  #futureTableIdx;
  #isHostOwned;
  #hostInjectFn;
  #elemMeta;
  #handle;
  #promise;
  
  target;
  
  constructor(args) {
    _debugLog('[FutureReadableEnd#constructor()] args', args);
    super(args);
    
    if (!args.elemMeta) { throw new Error('missing/invalid element meta'); }
    this.#elemMeta = args.elemMeta;
    
    if (args.tableIdx === undefined) { throw new Error('missing index for future table idx'); }
    this.#futureTableIdx = args.tableIdx;
    
    this.#hostInjectFn = args.hostInjectFn;
    this.#isHostOwned = args.hostOwned;
  }
  
  
  isReadable() { return true; }
  isWritable() { return false; }
  
  
  setTarget(tgt) { this.target = tgt; }
  
  getElemMeta() { return {...this.#elemMeta}; }
  futureTableIdx() { return this.#futureTableIdx; }
  setFutureTableIdx(idx) { this.#futureTableIdx = idx; }
  
  globalFutureMapRep() { return this.#globalFutureMapRep; }
  setGlobalFutureMapRep(rep) { this.#globalFutureMapRep = rep; }
  
  waitableIdx() { return this.getWaitable().idx(); }
  setWaitableIdx(idx) {
    const w = this.getWaitable();
    w.setIdx(idx);
    w.setTarget(`waitable for FutureReadableEnd(waitable [${idx}])`);
  }
  
  handle() { return this.#handle; }
  setHandle(h) { this.#handle = h; }
  
  setHostInjectFn(f) {
    if (this.#hostInjectFn) { throw new Error('host injection fn is already set'); }
    this.#hostInjectFn = f;
  }
  
  promise() {
    if (this.#promise) { return this.#promise; }
    // NOTE: we return a "thenable" here to ensure that simply lifting the future does
    // not trigger a host read.
    
    this.#promise = new FutureValue(
    () => this.hostRead({ stringEncoding: 'utf8' }),
    () => this.hostDrop(),
    );
    return this.#promise;
  }
  
  cancel() {
    _debugLog('[FutureEnd#cancel()]');
    this.resetAndNotifyPending(FutureEnd.CopyResult.CANCELLED);
  }
  
  
  _read(args) {
    const { buffer, onCopyDoneFn, componentIdx } = args;
    if (!buffer) { throw new Error('missing buffer for future read'); }
    
    if (this.isDropped()) { throw new Error('cannot read from dropped future'); }
    if (buffer.remaining() !== 1) {
      throw new Error(`invalid remaining values in buffer (expecetd one, received [${buffer.remaining()}]`);
    }
    
    const meta = this.getPendingBufferMeta();
    if (!meta) { throw new Error("missing pending buffer metadata"); }
    if (!meta.buffer) {
      this.setPendingBufferMeta({
        buffer,
        componentIdx,
        isWrite: false,
        onCopyDoneFn,
      });
      return;
    }
    
    if (componentIdx === meta.componentIdx && componentIdx !== -1 && !(this.#elemMeta.isNone || this.#elemMeta.isNumeric)) {
      throw new WebAssemblyRuntimeError('cannot read from and write to intra-component future');
    }
    
    const transferResources = buffer.componentIdx() !== -1
    && meta.buffer.componentIdx() !== -1;
    buffer.write(meta.buffer.read(1, { transferResources }), { transferResources });
    this.resetAndNotifyPending(FutureEnd.CopyResult.COMPLETED);
    onCopyDoneFn(FutureEnd.CopyResult.COMPLETED);
  }
  
  
  // TODO: rename, guestRead also handles host reads (when data is present)...
  guestRead(args) {
    _debugLog('[FutureReadableEnd#guestRead()] args', args);
    const {
      componentIdx,
      stringEncoding,
      memory,
      realloc,
      ptr,
      data,
    } = args;
    
    const elemMeta = {
      ...(args.elemMeta ?? this.#elemMeta),
      stringEncoding: stringEncoding ?? this.#elemMeta.stringEncoding,
      getReallocFn: args.getReallocFn ?? this.#elemMeta.getReallocFn,
    };
    
    if (elemMeta.isBorrowed) {
      throw new Error('cannot call future.read on a borrow');
    }
    
    let buffer = args.buffer;
    if (!buffer) {
      const createBufferRes = BUFFER_MGR.createBuffer({
        componentIdx,
        memory,
        realloc,
        start: ptr,
        data,
        count: 1,
        isReadable: this.isWritable(),
        isWritable: this.isReadable(),
        elemMeta,
      });
      buffer = createBufferRes.buffer;
    }
    
    const futureEvent = (res) => {
      if (buffer.remaining() === 0) {
        if (res !== FutureEnd.CopyResult.COMPLETED) {
          throw new Error('invalid buffer state, expected zero remaining post-completion');
        }
      } else {
        if (res === FutureEnd.CopyResult.COMPLETED) {
          throw new Error('invalid buffer state, expected 1 remaining post-completion');
        }
      }
      if (res === FutureEnd.CopyResult.DROPPED || res === FutureEnd.CopyResult.COMPLETED) {
        this.setCopyState(FutureEnd.CopyState.DONE);
      } else {
        this.setCopyState(FutureEnd.CopyState.IDLE);
      }
      return { code: ASYNC_EVENT_CODE.FUTURE_READ, payload0: this.waitableIdx(), payload1: res };
    };
    
    const isReadableEnd = this.isReadable();
    const onCopyDoneFn = (res) => {
      if (res === FutureEnd.CopyResult.DROPPED && isReadableEnd) {
        throw new Error('cannot read from a dropped future');
      }
      this.setPendingEvent(() => futureEvent(res));
    };
    
    
    // Before performing this read, if we're dealing with a host-controlled
    // future, start injecting the write. The injection may depend on sibling
    // guest work running, so cleanup is attached without awaiting here; the
    // canonical read must be able to return BLOCKED first.
    let injectedWritePromise;
    if (this.#hostInjectFn) {
      injectedWritePromise = this.#hostInjectFn({ count: 1, componentIdx });
    }
    
    this._read({
      buffer,
      onCopyDoneFn,
      componentIdx,
    });
    
    if (injectedWritePromise) {
      injectedWritePromise.then(
      cleanupFn => cleanupFn(),
      // Report the failed copy like a dropped peer: an event function that throws
      // would escape getPendingEvent() as an uncaught exception.
      () => {
        this.resetPendingBufferMeta();
        this.notifyDropped();
      },
      );
    }
    
    return { buffer };
  }
  
  
  async hostRead(args) {
    if (STORE_TRAP.stopped) { throw STORE_TRAP.error; }
    const { stringEncoding } = args;
    
    const { buffer } = await this.guestRead({
      stringEncoding,
      isAsync: true,
      data: [],
      componentIdx: -1,
    });
    
    if (!this.hasPendingEvent()) {
      this.setCopyState(FutureEnd.CopyState.ASYNC_COPYING);
      
      // Wait for the write to complete, or for the host to drop this end
      await new Promise((resolve) => {
        let waitInterval = setInterval(() => {
          if (!this.hasPendingEvent() && !this.isDropped()) { return; }
          clearInterval(waitInterval);
          resolve();
        });
      });
      
      if (!this.hasPendingEvent()) {
        throw new Error('future dropped while being read');
      }
    }
    
    const { code, payload0: index, payload1: payload } = this.getPendingEvent();
    if (code !== ASYNC_EVENT_CODE.FUTURE_READ) {
      throw new Error(`mismatched event code [${code}] for host future read`);
    }
    if (index !== this.waitableIdx()) { throw new Error('mismatched future end index'); }
    // A future's read has no way to say it ended without a value
    if (payload === FutureEnd.CopyResult.DROPPED && STORE_TRAP.stopped) {
      throw STORE_TRAP.error;
    }
    
    const vs = buffer.read(1);
    if (vs.length !== 1) { throw new Error('multiple results from future'); }
    
    // The copy event is published from inside the guest's current
    // callback turn.
    //
    // Here we avoid exposing the lifted value to host code
    // until that turn has returned and released the instance lock, because
    // the consumer could immediately make a synchronous call on the lifted value
    // (e.g. if it's a resource)
    const componentIdx = this.getWaitable().componentIdx();
    if (componentIdx !== -1) {
      await getOrCreateAsyncState(componentIdx).waitForExclusiveRelease();
    }
    
    return { value: vs[0] };
  }
  
  
  hostDrop() {
    if (this.isDropped()) { return; }
    const meta = this.getPendingBufferMeta();
    if (meta.buffer && !meta.isWrite) { this.resetPendingBufferMeta(); }
    this.drop();
  }
  
  
  drop() {
    
    super.drop();
    // Let a host-provided future know if its value was discarded
    this.#hostInjectFn?.drop?.();
  }
  
  onInstanceStop() {
    // A normal drop already notified the host source.
    if (this.isDropped()) { return; }
    super.onInstanceStop();
    this.#hostInjectFn?.drop?.();
  }
}


class InternalFuture{
  #globalFutureMapRep;
  #pendingBufferMeta = {}; // Shared between read and write ends
  #elemMeta;
  
  #readEnd;
  #writeEnd;
  
  constructor(args) {
    _debugLog('[InternalFuture#constructor()] args', args);
    if (!args.elemMeta) { throw new Error('missing/invalid future element metadata'); }
    if (args.tableIdx === undefined) { throw new Error('missing/invalid future table idx'); }
    if (!args.readWaitable) { throw new Error('missing/invalid read waitable'); }
    if (!args.writeWaitable) { throw new Error('missing/invalid write waitable'); }
    const {
      tableIdx,
      elemMeta,
      readWaitable,
      writeWaitable,
    } = args;
    
    this.#elemMeta = args.elemMeta;
    
    this.#readEnd = new FutureReadableEnd({
      tableIdx,
      elemMeta: this.#elemMeta,
      pendingBufferMeta: this.#pendingBufferMeta,
      target: "future read end (@ init)",
      waitable: readWaitable,
      // Only in-component read-ends need the host inject fn if provided,
      // as that function will *inject* a write when the future is checked
      // from inside the guest.
      hostInjectFn: args.hostInjectFn,
      isPeerDroppedFn: () => this.#writeEnd?.isDropped() ?? false,
      notifyPeerDroppedFn: () => this.#writeEnd?.notifyDropped(),
    });
    
    this.#writeEnd = new FutureWritableEnd({
      tableIdx,
      elemMeta: this.#elemMeta,
      pendingBufferMeta: this.#pendingBufferMeta,
      target: "future write end (@ init)",
      waitable: writeWaitable,
      hostOwned: true,
      isPeerDroppedFn: () => this.#readEnd.isDropped(),
      notifyPeerDroppedFn: () => this.#readEnd.notifyDropped(),
    });
  }
  
  // The instance stopped: see `FutureEnd#onInstanceStop()`.
  onInstanceStop() {
    this.#readEnd.onInstanceStop();
    this.#writeEnd.onInstanceStop();
  }
  
  elemMeta() { return this.#elemMeta; }
  readEnd() { return this.#readEnd; }
  writeEnd() { return this.#writeEnd; }
  
  globalFutureMapRep() { return this.#globalFutureMapRep; }
  setGlobalFutureMapRep(rep) {
    this.#globalFutureMapRep = rep;
    this.#readEnd.setGlobalFutureMapRep(rep);
    this.#writeEnd.setGlobalFutureMapRep(rep);
  }
}


function createFuture(cstate, args) {
  _debugLog('[createFuture()] args', args);
  const { tableIdx, elemMeta, hostInjectFn } = args;
  if (tableIdx === undefined) { throw new Error("missing table idx while adding future"); }
  if (elemMeta === undefined) { throw new Error("missing element metadata while adding future"); }
  
  const { table: futureTable, componentIdx } = FUTURE_TABLES[tableIdx];
  if (!futureTable) {
    throw new Error(`missing global future table lookup for table [${tableIdx}] while creating future`);
  }
  if (componentIdx !== cstate.componentIdx()) {
    throw new Error('component idx mismatch while creating future');
  }
  
  const readWaitable = cstate.createWaitable();
  const writeWaitable = cstate.createWaitable();
  
  const future = new InternalFuture({
    tableIdx,
    componentIdx: cstate.componentIdx(),
    elemMeta,
    readWaitable,
    writeWaitable,
    hostInjectFn,
  });
  future.setGlobalFutureMapRep(FUTURES.insert(future));
  
  const readEnd = future.readEnd();
  readEnd.setWaitableIdx(cstate.handles.insert(readEnd));
  readEnd.setHandle(futureTable.insert(readEnd));
  if (readEnd.futureTableIdx() !== tableIdx) { throw new Error("unexpectedly mismatched future table"); }
  
  const readEndWaitableIdx = readEnd.waitableIdx();
  const readEndHandle = readEnd.handle();
  readWaitable.setTarget(`waitable for read end (waitable [${readEndWaitableIdx}])`);
  readEnd.setTarget(`future read end (waitable [${readEndWaitableIdx}])`);
  
  const writeEnd = future.writeEnd();
  writeEnd.setWaitableIdx(cstate.handles.insert(writeEnd));
  writeEnd.setHandle(futureTable.insert(writeEnd));
  if (writeEnd.futureTableIdx() !== tableIdx) { throw new Error("unexpectedly mismatched future table"); }
  
  const writeEndWaitableIdx = writeEnd.waitableIdx();
  const writeEndHandle = writeEnd.handle();
  writeWaitable.setTarget(`waitable for future write end (waitable [${writeEndWaitableIdx}])`);
  writeEnd.setTarget(`future write end (waitable [${writeEndWaitableIdx}])`);
  
  return {
    writeEnd,
    writeEndWaitableIdx,
    writeEndHandle,
    readEndWaitableIdx,
    readEndHandle,
    readEnd,
  };
}


const NESTED_FUTURE_SYMBOL = Symbol.for('nested-future');

const hasOwnProperty = Object.prototype.hasOwnProperty;

function getErrorPayload(e) {
  if (e && hasOwnProperty.call(e, 'payload')) return e.payload;
  if (e instanceof Error) throw e;
  return e;
}

function _genFutureHostInjectFn(genArgs) {
  const { promise, hostWriteEnd, stringEncoding, getReallocFn } = genArgs;
  if (promise instanceof Promise) {
    promise.catch(() => {});
  }
  let done;
  let delivered = false;
  
  const inject = async function generateFutureHostInject(args) {
    let { count } = args;
    if (count !== 1) { throw new Error('invalid count'); }
    
    // Futures should only be completed once
    if (done) {
      return () => { throw new Error('cannot inject write: future already completed'); }
    }
    
    // The host *must* write something to this channel before closing it
    if (hostWriteEnd.isDoneState()) {
      return () => { throw new Error('cannot inject write: host must write to future before closing'); }
    }
    
    let value;
    try {
      // (counted for the reading instance, whose threads it may make ready)
      value = await _trackHostOperation(() => promise, args.componentIdx);
    } catch (err) {
      // The reader was dropped (and the promise disposed) while it was pending,
      // so a rejection (e.g. from handling disposal) has nowhere to go
      if (hostWriteEnd.isPeerDropped()) { return () => {}; }
      const elemMeta = hostWriteEnd.getElemMeta();
      if (!elemMeta.payloadTypeName?.startsWith('Result(')) {
        _debugLog("failed to inject host write", err);
        throw new Error("cannot inject write: promise failed");
      }
      value = { tag: 'err', val: getErrorPayload(err) };
    }
    
    // A value produced after the reader was dropped is never delivered
    if (hostWriteEnd.isPeerDropped()) { return () => {}; }
    
    try {
      // If we've read a nested promise from the outside,
      // we must convert the value that we get back into a future,
      // because we are not at the lowest level yet.
      if (value && typeof value === 'object' && value[NESTED_FUTURE_SYMBOL]) {
        value = Promise.resolve(value);
      }
      
      delivered = await hostWriteEnd.hostWrite({ stringEncoding, value, getReallocFn });
    } catch (err) {
      _debugLog("failed to inject host write", err);
      throw new Error("cannot inject write: promise failed");
    }
    
    hostWriteEnd.getPendingEvent();
    hostWriteEnd.drop();
    
    return () => {
      // After the write is finished, we consume the event that was generated
      // by the just-in-time write (and the subsequent read), if one was generated
      if (hostWriteEnd.hasPendingEvent()) { hostWriteEnd.getPendingEvent(); }
    };
  };
  
  // Called when the guest drops the read end: a value that was never delivered
  // was discarded, so the host promise is disposed
  inject.drop = () => {
    if (!delivered) { _disposeHostValue(promise); }
  };
  
  return inject;
}


function _isFutureLowerableObject(obj) {
  if (obj === null || typeof obj !== 'object') { return false; }
  return obj instanceof Promise
  || 'then' in obj && typeof obj.then === 'function';
}

function _lowerFlatFuture(meta) {
  const {
    componentIdx,
    futureTableIdx,
    elemMeta,
  } = meta;
  
  return function _lowerFlatFutureInner(ctx) {
    _debugLog('[_lowerFlatFuture()] args', { ctx });
    
    let future = ctx.vals[0];
    if (!future) { throw new Error("missing external future value"); }
    
    if (!_isFutureLowerableObject(future)) {
      // A native async host function cannot return a thenable
      // without assimilating it. Preserve compatibility for a
      // single lowered layer by treating that result as already
      // settled; nested layers still arrive as FutureValue.
      future = Promise.resolve(future);
    }
    
    let globalRep = future[symbolRscRep];
    let waitableIdx;
    if (globalRep) {
      const hostFuture = FUTURES.get(globalRep);
      if (!hostFuture) {
        throw new Error(`missing host future with global rep [${globalRep}]`);
      }
      waitableIdx = hostFuture.returnToGuest();
    } else {
      const cstate = getOrCreateAsyncState(componentIdx);
      if (!cstate) {
        throw new Error(`missing async state for component [${componentIdx}]`);
      }
      
      elemMeta.stringEncoding = 'utf8';
      
      // Lower one layer. A future-valued payload is lowered
      // recursively by elemMeta.lowerFn when this layer settles.
      const { writeEnd, readEnd } = createFuture(cstate, {
        tableIdx: futureTableIdx,
        elemMeta,
      });
      
      const hostInjectFn = _genFutureHostInjectFn({
        promise: future,
        stringEncoding: elemMeta.stringEncoding,
        hostWriteEnd: writeEnd,
      });
      readEnd.setHostInjectFn(hostInjectFn);
      
      waitableIdx = readEnd.waitableIdx();
    }
    
    // Write the idx of the waitable to memory (a waiting async task or caller)
    if (ctx.storagePtr !== undefined && ctx.storagePtr !== null) {
      ctx.vals[0] = waitableIdx;
      _lowerFlatU32(ctx);
    }
    
    return waitableIdx;
  }
}


const STREAMS = new RepTable({ target: 'global stream map' });

class StreamReadableEnd extends StreamEnd {
  #elemMeta = null;
  // held by both write and read ends
  #pendingBufferMeta = null;
  #cancelToken;
  
  // table index that the stream is in (can change after a stream transfer)
  #streamTableIdx;
  // handle (index) inside the given table (can change after a stream transfer)
  #handle;
  
  // internal stream (which has both ends) rep
  #globalStreamMapRep;
  
  // only populated for lowered (read) stream ends
  #hostInjectFn;
  #hostDropFn;
  #hostCancelFn;
  // only populated for the write side of a lowered read stream end
  
  #result = null;
  #sourceRebufferFn = null;
  
  #endOfStream = false;
  #rejectedLength = null;
  #stopError = null;
  
  onInstanceStop() {
    // An ordinary close that precedes shutdown must still look like EOF.
    if (!this.isDropped() && !this.isPeerDropped() && !this.isDoneState()) {
      this.#stopError = Object.assign(new Error('component instance has been stopped'), {
        code: 'ERR_COMPONENT_STOPPED',
      });
    }
    this.drop({ allowPendingEvent: true });
  }
  
  constructor(args) {
    _debugLog('[StreamReadableEnd#constructor()] args', args);
    super(args);
    
    if (!args.elemMeta) { throw new Error('missing/invalid element meta'); }
    this.#elemMeta = args.elemMeta;
    
    if (!args.pendingBufferMeta) { throw new Error('missing/invalid shared pending buffer meta'); }
    this.#pendingBufferMeta = args.pendingBufferMeta;
    
    if (args.tableIdx === undefined) { throw new Error('missing index for stream table idx'); }
    this.#streamTableIdx = args.tableIdx;
  }
  
  streamTableIdx() { return this.#streamTableIdx; }
  setStreamTableIdx(idx) { this.#streamTableIdx = idx; }
  
  handle() { return this.#handle; }
  setHandle(h) { this.#handle = h; }
  
  globalStreamMapRep() { return this.#globalStreamMapRep; }
  setGlobalStreamMapRep(rep) { this.#globalStreamMapRep = rep; }
  
  waitableIdx() { return this.getWaitable().idx(); }
  setWaitableIdx(idx) {
    const w = this.getWaitable();
    w.setIdx(idx);
    w.setTarget(`waitable for read end (waitable [${idx}])`);
  }
  
  setHostInjectFn(f) {
    if (this.#hostInjectFn) { throw new Error('host injection fn is already set'); }
    this.#hostInjectFn = f;
  }
  setHostDropFn(f) {
    if (this.#hostDropFn) { throw new Error('host drop fn is already set'); }
    this.#hostDropFn = f;
  }
  setHostCancelFn(f) { this.#hostCancelFn = f; }
  hasHostInject() { return !!this.#hostInjectFn; }
  setSourceRebufferFn(f) { this.#sourceRebufferFn = f; }
  
  getElemMeta() { return {...this.#elemMeta}; }
  
  
  isReadable() { return true; }
  isWritable() { return false; }
  
  
  isDoneState() { return this.getCopyState() === StreamEnd.CopyState.DONE; }
  isIdleState() { return this.getCopyState() === StreamEnd.CopyState.IDLE; }
  
  
  async read(opts = 1) {
    _debugLog('[StreamReadableEnd#read()]');
    
    if (this.#endOfStream) {
      return { value: undefined, done: true };
    }
    if (this.#stopError) { throw this.#stopError; }
    let { count, rejectLength, dropAfterCopy } = this.#readOpts(opts);
    
    // Wait for an existing read operation to end, if present,
    // otherwise register this read for any future operations.
    //
    // NOTE: this complexity below is an attempt to sequence operations
    // to ensure consecutive reads only wait on their direct predecessors,
    // (i.e. read #3 must wait on read #2, *not* read #1)
    //
    const newResult = promiseWithResolvers();
    if (this.#result) {
      try {
        const p = this.#result.promise;
        this.#result = newResult;
        await p;
      } catch (err) {
        _debugLog('[StreamReadableEnd#read()] error waiting for previous read', err);
        // If the previous write we were waiting on errors for any reason,
        // we can ignore it and attempt to continue with this read
        // which may also fail for a similar reason
      }
    } else {
      this.#result = newResult;
    }
    const { promise, resolve, reject } = newResult;
    
    // TODO(fix): when we do a read, we need to GET the string encoding from the
    // other side, via the lift/lower fn?
    
    count = Math.min(count, ManagedBuffer.MAX_LENGTH);
    try {
      const { id: bufferID, buffer } = BUFFER_MGR.createBuffer({
        componentIdx: -1, // componentIdx of -1 indicates the host
        count,
        isReadable: false,
        isWritable: true, // we need to write out the pending buffer (if present)
        elemMeta: this.#elemMeta,
        data: [],
      });
      buffer.setTarget(`host stream read buffer (id [${bufferID}], count [${count}])`);
      
      let packedResult;
      packedResult = await this.copy({
        isAsync: true,
        count,
        buffer,
        eventCode: ASYNC_EVENT_CODE.STREAM_READ,
        componentIdx: -1,
        rejectLength,
        dropAfterCopy,
      });
      
      if (packedResult === ASYNC_BLOCKED_CODE) {
        // If the read was blocked, the pending event produced by the
        // write side represents the completed copy.
        
        await this.waitForPendingEvent();
        
        const event = this.getPendingEvent();
        if (!event) { throw new Error("missing pending event after blocked stream read"); }
        
        const { code, payload0: index, payload1: payload } = event;
        
        if (code !== ASYNC_EVENT_CODE.STREAM_READ) {
          throw new Error(`mismatched event code [${code}] for host stream read`);
        }
        
        if (index !== this.waitableIdx()) { throw new Error('invalid stream end index'); }
        if (event.rejectedLength !== undefined) {
          this.#rejectedLength = event.rejectedLength;
        }
        packedResult = payload;
        
        if (packedResult === ASYNC_BLOCKED_CODE) {
          throw new Error("unexpected double block during read");
        }
      }
      
      const resultKind = packedResult & 0xF;
      const transferred = packedResult >> 4;
      
      // The copy event is published from inside the guest's current
      // callback turn. Do not expose lifted values to host code until
      // that turn has returned and released the instance lock: the
      // consumer may immediately make a synchronous call on a lifted
      // resource, which cannot itself wait for a contended lock.
      const componentIdx = this.getWaitable().componentIdx();
      if (componentIdx !== -1) {
        await getOrCreateAsyncState(componentIdx).waitForExclusiveRelease();
      }
      
      if (resultKind === StreamEnd.CopyResult.DROPPED) {
        // Preserve data copied before stop, but distinguish an interrupted
        // host read from ordinary EOF. Guest copy results stay unchanged.
        if (this.#stopError) {
          if (transferred === 0) { throw this.#stopError; }
        } else {
          this.#endOfStream = true;
        }
      }
      
      // A read queued behind this one has already taken the slot, and keeps it.
      if (this.#result === newResult) { this.#result = null; }
      if (transferred > 0) {
        const values = buffer.read(transferred);
        const { typedArray } = this.#elemMeta;
        const value = typedArray === undefined ? count === 1 ? values[0] : values : new typedArray(values);
        // An option's none value is undefined, but still an item.
        resolve({ value, done: false });
      } else {
        resolve({ value: undefined, done: true });
      }
      
    } catch (err) {
      _debugLog('[StreamReadableEnd#read()] error', err);
      reject(err);
    }
    
    const result = await promise;
    const rejectedLength = this.#rejectedLength;
    this.#rejectedLength = null;
    if (rejectedLength !== null) {
      result.rejectedLength = rejectedLength;
    }
    return result;
  }
  
  #readOpts(opts) {
    const count = opts === undefined ? 1 : typeof opts === "number" ? opts : opts && typeof opts === "object" ? opts.count ?? 1 : undefined;
    const rejectLength = opts && typeof opts === "object" ? opts.rejectLength : undefined;
    if (!Number.isInteger(count) || count < (rejectLength !== undefined ? 0 : 1)) {
      throw new TypeError(`invalid stream read count [${count}]`);
    }
    if (rejectLength !== undefined && (!Number.isInteger(rejectLength) || rejectLength < 0)) {
      throw new TypeError(`invalid stream read reject length [${rejectLength}]`);
    }
    const dropAfterCopy = opts && typeof opts === "object" ? opts.dropAfterCopy === true : false;
    return { count, rejectLength, dropAfterCopy };
  }
  
  
  _read(args) {
    const { buffer, onCopyDoneFn, onCopyFn, componentIdx, rejectLength, dropAfterCopy } = args;
    if (this.isDropped()) {
      onCopyDoneFn(StreamEnd.CopyResult.DROPPED);
      return;
    }
    
    if (!this.#pendingBufferMeta.buffer) {
      this.setPendingBufferMeta({
        componentIdx,
        buffer,
        onCopyFn,
        onCopyDoneFn,
        rejectLength,
        dropAfterCopy,
      });
      return;
    }
    
    const pendingElemMeta = this.#pendingBufferMeta.buffer.getElemMeta();
    const newBufferElemMeta = buffer.getElemMeta();
    if (pendingElemMeta.payloadTypeName !== newBufferElemMeta.payloadTypeName) {
      throw new WebAssemblyRuntimeError("stream end type does not match internal buffer");
    }
    
    // Since we do not know the string encoding until a write is performed, it is possible that
    // one end (i.e. the read end) does not yet know the appropriate string encoding to use when
    // lifting/lowering.
    if (newBufferElemMeta.stringEncoding === undefined || pendingElemMeta.stringEncoding === undefined) {
      const encoding = pendingElemMeta.stringEncoding ?? newBufferElemMeta.stringEncoding;
      if (encoding === undefined) { throw new Error('both writer & reader missing string encoding'); }
      newBufferElemMeta.stringEncoding = encoding;
      pendingElemMeta.stringEncoding = encoding;
    }
    
    // If the buffer came from the same component that is currently doing the operation
    // we're doing an intra-component read, and only unit or numeric types are allowed.
    // End.copy checks this even when either buffer is empty.
    const pendingElemIsNoneOrNumeric = pendingElemMeta.isNone || pendingElemMeta.isNumeric;
    if (this.#pendingBufferMeta.componentIdx === buffer.componentIdx() && buffer.componentIdx() !== -1 && !pendingElemIsNoneOrNumeric) {
      throw new WebAssemblyRuntimeError('cannot read from and write to intra-component future/stream with non-numeric payload');
    }
    
    const pendingRemaining = this.#pendingBufferMeta.buffer.remaining();
    const shouldDropAfterCopy = dropAfterCopy || this.#pendingBufferMeta.dropAfterCopy;
    let transferred = false;
    if (pendingRemaining > 0) {
      const bufferRemaining = buffer.remaining();
      if (rejectLength !== undefined && pendingRemaining > rejectLength) {
        this.resetAndNotifyPending(StreamEnd.CopyResult.DROPPED);
        onCopyDoneFn(StreamEnd.CopyResult.DROPPED, pendingRemaining);
        return;
      }
      if (bufferRemaining > 0) {
        const count = Math.min(pendingRemaining, bufferRemaining);
        const transferResources = buffer.componentIdx() !== -1
        && this.#pendingBufferMeta.buffer.componentIdx() !== -1;
        buffer.write(
        this.#pendingBufferMeta.buffer.read(count, { transferResources }),
        { transferResources },
        );
        this.#pendingBufferMeta.onCopyFn(
        () => this.resetPendingBufferMeta(),
        shouldDropAfterCopy
        ? StreamEnd.CopyResult.DROPPED
        : StreamEnd.CopyResult.COMPLETED,
        );
        transferred = true;
      }
      
      onCopyDoneFn(
      shouldDropAfterCopy
      ? StreamEnd.CopyResult.DROPPED
      : StreamEnd.CopyResult.COMPLETED,
      );
      
      return;
    }
    
    this.resetAndNotifyPending(StreamEnd.CopyResult.COMPLETED);
    this.setPendingBufferMeta({ componentIdx, buffer, onCopyFn, onCopyDoneFn, rejectLength, dropAfterCopy });
  }
  
  
  setupCopy(args) {
    const {
      memory,
      ptr,
      count,
      eventCode,
      componentIdx,
    } = args;
    if (eventCode === undefined) { throw new Error("missing/invalid event code"); }
    
    let buffer = args.buffer;
    
    if (this.isCopying()) {
      throw new WebAssemblyRuntimeError("cannot have concurrent operations active on a future/stream");
    }
    if (this.getCopyState() !== StreamEnd.CopyState.IDLE) {
      throw new Error(`stream copy state is not idle`);
    }
    
    const elemMeta = args.elemMeta ?? this.getElemMeta();
    if (elemMeta.isBorrowed) { throw new Error('borrowed types cannot be sent over streams'); }
    
    // If we already have a managed buffer (likely host case), we can use that, otherwise we must
    // create a buffer (likely in the guest case)
    if (!buffer) {
      const newBufferMeta = BUFFER_MGR.createBuffer({
        componentIdx,
        memory,
        start: ptr,
        count,
        // If creating a buffer for a write operation, the buffer we are encapsulating
        // is a *readable* buffer from the view of the component (as it has written to that buffer data that)
        // should be sent out
        isReadable: this.isWritable(),
        // If creating a buffer for a read operation, the buffer we are encapsulating
        // is a *writable* buffer from the view of the component (as it has prepared space to receive data)
        isWritable: this.isReadable(),
        elemMeta,
      });
      buffer = newBufferMeta.buffer;
      buffer.setTarget(`component [${componentIdx}] StreamReadableEnd buffer (id [${newBufferMeta.id}], count [${count}], eventCode [${eventCode}])`);
    }
    
    const streamEnd = this;
    const processFn = (result, reclaimBufferFn, rejectedLength) => {
      if (reclaimBufferFn) { reclaimBufferFn(); }
      
      // Copy events are materialized lazily. Cancellation may begin
      // after progress queued a COMPLETED event but before the guest
      // consumed it; preserve the count and report the cancellation.
      if (result === StreamEnd.CopyResult.COMPLETED
      && streamEnd.getCopyState() === StreamEnd.CopyState.CANCELLING_COPY
      && !streamEnd.hasHostInject()) {
        result = StreamEnd.CopyResult.CANCELLED;
      }
      
      if (result === StreamEnd.CopyResult.DROPPED) {
        streamEnd.setCopyState(StreamEnd.CopyState.DONE);
      } else {
        streamEnd.setCopyState(StreamEnd.CopyState.IDLE);
      }
      
      if (result < 0 || result >= 16) {
        throw new Error(`unsupported stream copy result [${result}]`);
      }
      if (buffer.processed >= ManagedBuffer.MAX_LENGTH) {
        throw new Error(`processed count [${buffer.processed}] greater than max length`);
      }
      if (buffer.capacity > 2**28) { throw new Error('buffer uses reserved space'); }
      
      const packedResult = (Number(buffer.processed) << 4) | result;
      const event = { code: eventCode, payload0: streamEnd.waitableIdx(), payload1: packedResult };
      if (rejectedLength !== undefined) {
        event.rejectedLength = rejectedLength;
      }
      
      return event;
    };
    
    const onCopyFn = (reclaimBufferFn, result = StreamEnd.CopyResult.COMPLETED) => {
      streamEnd.setPendingEvent(() => {
        return processFn(result, reclaimBufferFn);
      });
    };
    
    const onCopyDoneFn = (result, rejectedLength) => {
      streamEnd.setPendingEvent(() => {
        return processFn(result, undefined, rejectedLength);
      });
    };
    
    return { buffer, onCopyFn, onCopyDoneFn };
  }
  
  
  copy(args) {
    const {
      isAsync,
      memory,
      componentIdx,
      ptr,
      count,
      eventCode,
      stringEncoding,
      rejectLength,
      elemMeta,
      dropAfterCopy,
      deferSyncFinish,
    } = args;
    if (eventCode === undefined) { throw new TypeError('missing/invalid event code'); }
    
    // The operation's metadata supplies the current component's
    // lift/lower functions, while the stream's metadata supplies
    // the canonical payload identity shared across components.
    const copyElemMeta = elemMeta
    ? { ...elemMeta, payloadTypeName: this.#elemMeta.payloadTypeName }
    : this.#elemMeta;
    if (copyElemMeta.stringEncoding === undefined && stringEncoding) {
      copyElemMeta.stringEncoding = stringEncoding;
    }
    if (copyElemMeta.stringEncoding && stringEncoding && copyElemMeta.stringEncoding !== stringEncoding) {
      throw new Error(`inconsistent string encoding (previously [${copyElemMeta.stringEncoding}], now [${stringEncoding}])`);
    }
    
    if (args.getReallocFn && copyElemMeta.getReallocFn === undefined) {
      copyElemMeta.getReallocFn = args.getReallocFn;
    }
    
    // An end stays busy until the event of its previous copy is delivered,
    // so that event is never handed to another copy.
    if (this.isCopying()) {
      throw new WebAssemblyRuntimeError("cannot have concurrent operations active on a future/stream");
    }
    
    if (this.hasPendingEvent()) {
      const event = this.getPendingEvent();
      if (event.code !== eventCode || event.payload0 !== this.waitableIdx()) {
        throw new Error("invalid pending event during stream operation");
      }
      if (this.isWritable() && this.isPeerDropped()) {
        this.setCopyState(StreamEnd.CopyState.DONE);
        return (event.payload1 & ~0xf) | StreamEnd.CopyResult.DROPPED;
      }
      return event.payload1;
    }
    
    if (this.isDropped() || this.isPeerDropped()) {
      if (this.#pendingBufferMeta?.onCopyDoneFn) {
        const f = this.#pendingBufferMeta.onCopyDoneFn;
        this.#pendingBufferMeta.onCopyDoneFn = null;
        f(StreamEnd.CopyResult.DROPPED);
      }
      this.setCopyState(StreamEnd.CopyState.DONE);
      return StreamEnd.CopyResult.DROPPED;
    }
    
    const { buffer, onCopyFn, onCopyDoneFn } = this.setupCopy({
      memory,
      eventCode,
      componentIdx,
      ptr,
      count,
      buffer: args.buffer,
      elemMeta: copyElemMeta,
    });
    
    // If the stream is readable and was lowered from the host, the
    // writer is host-side. Register the read first; host injection
    // will no-op if the read already produced a pending event.
    const injectHostWrite = this.isReadable() && !!this.#hostInjectFn;
    
    // Perform the read/write
    this._read({
      buffer,
      onCopyFn,
      onCopyDoneFn,
      componentIdx,
      rejectLength,
      dropAfterCopy,
    });
    
    let injectedWritePromise;
    if (injectHostWrite) {
      injectedWritePromise = this.#hostInjectFn({ count, componentIdx });
      if (!isAsync) {
        // The guest is suspended until this read has an event, so a failed
        // host copy must produce one: report it like a dropped peer.
        injectedWritePromise = injectedWritePromise.catch(() => {
          this.resetPendingBufferMeta();
          this.notifyDropped();
          return () => {};
        });
      }
    }
    
    const finishCopy = () => {
      const event = this.getPendingEvent();
      if (!event) { throw new Error("unexpectedly missing pending event"); }
      if (event.code === undefined || event.payload0 === undefined || event.payload1 === undefined) {
        throw new Error("unexpectedly malformed event");
      }
      
      const { code, payload0: index, payload1: payload } = event;
      
      const waitableIdx = this.getWaitable().idx();
      if (code !== eventCode  || index !== waitableIdx || payload === ASYNC_BLOCKED_CODE) {
        const errMsg = "invalid event code/event during stream operation";
        _debugLog(errMsg, {
          event,
          payload,
          payloadIsBlockedConst: payload === ASYNC_BLOCKED_CODE,
          code,
          eventCode,
          codeDoesNotMatchEventCode: code !== eventCode,
          index,
          internalEndIdx: waitableIdx,
          indexDoesNotMatch: index !== waitableIdx,
        });
        throw new Error(errMsg);
      }
      
      if (event.rejectedLength !== undefined) {
        this.#rejectedLength = event.rejectedLength;
      }
      if (this.isWritable() && this.isPeerDropped()) {
        this.setCopyState(StreamEnd.CopyState.DONE);
        return (payload & ~0xf) | StreamEnd.CopyResult.DROPPED;
      }
      return payload;
    };
    
    if (!this.hasPendingEvent()) {
      if (isAsync) {
        this.setCopyState(StreamEnd.CopyState.ASYNC_COPYING);
        _debugLog('[StreamEnd#copy()] blocked', { componentIdx, eventCode, self: this });
        if (injectedWritePromise) {
          // Do not await here: the injected write may depend on sibling
          // guest work running, so the canonical read must return BLOCKED.
          injectedWritePromise.then(
          cleanupFn => cleanupFn(),
          // Report the failed copy like a dropped peer: an event function that throws
          // would escape getPendingEvent() as an uncaught exception.
          () => {
            this.resetPendingBufferMeta();
            this.notifyDropped();
          },
          );
        }
        return ASYNC_BLOCKED_CODE;
      } else {
        this.setCopyState(StreamEnd.CopyState.SYNC_COPYING);
        
        const taskMeta = getCurrentTask(componentIdx);
        if (!taskMeta) { throw new Error(`missing task meta for component idx [${componentIdx}]`); }
        
        const task = taskMeta.task;
        if (!task) { throw new Error('missing task task from task meta'); }
        
        const streamEnd = this;
        const waitable = this.getWaitable();
        waitable.setSyncWaiter(true);
        return task.suspendUntil({
          readyFn: () => streamEnd.hasPendingEvent(),
        }).finally(() => waitable.setSyncWaiter(false)).then(async () => {
          if (deferSyncFinish) { await Promise.resolve(); }
          if (!injectedWritePromise) { return finishCopy(); }
          return injectedWritePromise.then(cleanupFn => {
            cleanupFn();
            return finishCopy();
          });
        });
      }
    }
    
    if (!injectedWritePromise) { return finishCopy(); }
    if (isAsync) {
      injectedWritePromise.then(
      cleanupFn => cleanupFn(),
      () => {
        this.resetPendingBufferMeta();
        this.notifyDropped();
      },
      );
      return finishCopy();
    }
    return injectedWritePromise.then(cleanupFn => {
      cleanupFn();
      return finishCopy();
    });
  }
  
  
  setPendingBufferMeta(args) {
    const { componentIdx, buffer, onCopyFn, onCopyDoneFn, rejectLength, dropAfterCopy } = args;
    this.#pendingBufferMeta.componentIdx = componentIdx;
    this.#pendingBufferMeta.buffer = buffer;
    this.#pendingBufferMeta.onCopyFn = onCopyFn;
    this.#pendingBufferMeta.onCopyDoneFn = onCopyDoneFn;
    this.#pendingBufferMeta.rejectLength = rejectLength;
    this.#pendingBufferMeta.dropAfterCopy = dropAfterCopy;
    this.#trackHostWait();
  }
  
  // Record that the host holds an end of this stream (it was lifted to the host).
  markHostHeld() {
    this.#pendingBufferMeta.hostHeld = true;
    this.#trackHostWait();
  }
  
  // Record that the host no longer holds an end of this stream (it was
  // lowered back into a guest).
  clearHostHeld() {
    this.#pendingBufferMeta.hostHeld = false;
    this.#trackHostWait();
  }
  
  // A guest copy pending on a stream whose other end the host holds can
  // only be completed by the host, whenever it reads, writes or drops
  // that end: count it like a host operation, so the deadlock check
  // does not report the guest waiting on the host.
  #trackHostWait() {
    const meta = this.#pendingBufferMeta;
    const guestCopyPending = !!meta.buffer && meta.componentIdx !== -1 && meta.componentIdx != null;
    if (!guestCopyPending || !meta.hostHeld) {
      const endHostWait = meta.endHostWait;
      meta.endHostWait = null;
      endHostWait?.();
      return;
    }
    if (meta.endHostWait || STORE_TRAP.stopped) { return; }
    const hostWait = new Promise((resolve) => { meta.endHostWait = resolve; });
    Promise.resolve(_trackHostOperation(() => hostWait, meta.componentIdx)).catch(() => {});
  }
  
  resetPendingBufferMeta() {
    this.setPendingBufferMeta({ componentIdx: null, buffer: null, onCopyFn: null, onCopyDoneFn: null, rejectLength: undefined, dropAfterCopy: false });
  }
  
  getPendingBufferMeta() { return this.#pendingBufferMeta; }
  hasPendingBuffer() { return !!this.#pendingBufferMeta?.buffer; }
  
  resetAndNotifyPending(result) {
    const f = this.#pendingBufferMeta.onCopyDoneFn;
    this.resetPendingBufferMeta();
    if (f) { f(result); }
  }
  
  cancel() {
    _debugLog('[StreamEnd#cancel()]');
    const token = (this.#cancelToken = Symbol());
    const completeCancel = () => {
      if (this.isDropped()) { return; }
      // The deferred timer can outlive the cancel it belongs to: host
      // injection may have completed the copy, the cancel returned,
      // and the guest started a new read on this end. Only a copy
      // that is still being cancelled may be cancelled here.
      if (this.#cancelToken !== token || this.getCopyState() !== StreamEnd.CopyState.CANCELLING_COPY) { return; }
      // Host injection may complete the copy before this deferred
      // cancellation runs. Preserve that completion event instead of
      // cancelling the next operation or starting a duplicate write.
      if (this.hasPendingEvent()) { return; }
      if (this.#hostCancelFn?.()) { return; }
      this.resetAndNotifyPending(StreamEnd.CopyResult.CANCELLED);
    };
    if (this.#hostInjectFn) {
      // The deferral is runtime work the guest is waiting on: a task
      // suspended in a synchronous cancel resumes only when it runs.
      // Count it like a host operation so a deadlock check scheduled
      // before this timer does not report the wait as a deadlock. It
      // counts for the cancelling instance, whose thread it makes ready.
      // Nothing awaits this promise. Catch its rejection when the instance stops.
      Promise.resolve(_trackHostOperation(() => new Promise((resolve) => {
        setTimeout(() => {
          try { completeCancel(); } finally { resolve(); }
        }, 0);
      }), this.getWaitable().componentIdx())).catch(() => {});
    } else {
      completeCancel();
    }
  }
  
  drop(opts = {}) {
    _debugLog('[StreamEnd#drop()]');
    if (this.isDropped()) { return; }
    const hostDropFn = this.#hostDropFn;
    this.#hostDropFn = null;
    super.drop(opts);
    // A source drop hook can re-enter the component, so both ends must
    // observe the drop before the hook (which is deferred) wakes a waiting writer.
    if (hostDropFn) { hostDropFn(); }
    if (this.#pendingBufferMeta) {
      this.resetAndNotifyPending(StreamEnd.CopyResult.DROPPED);
    }
  }
}

class StreamWritableEnd extends StreamEnd {
  #elemMeta = null;
  // held by both write and read ends
  #pendingBufferMeta = null;
  #cancelToken;
  
  // table index that the stream is in (can change after a stream transfer)
  #streamTableIdx;
  // handle (index) inside the given table (can change after a stream transfer)
  #handle;
  
  // internal stream (which has both ends) rep
  #globalStreamMapRep;
  
  // only populated for lowered (read) stream ends
  #hostInjectFn;
  #hostDropFn;
  #hostCancelFn;
  // only populated for the write side of a lowered read stream end
  
  #result = null;
  #sourceRebufferFn = null;
  
  #endOfStream = false;
  #rejectedLength = null;
  #stopError = null;
  
  onInstanceStop() {
    // An ordinary close that precedes shutdown must still look like EOF.
    if (!this.isDropped() && !this.isPeerDropped() && !this.isDoneState()) {
      this.#stopError = Object.assign(new Error('component instance has been stopped'), {
        code: 'ERR_COMPONENT_STOPPED',
      });
    }
    this.drop({ allowPendingEvent: true });
  }
  
  constructor(args) {
    _debugLog('[StreamWritableEnd#constructor()] args', args);
    super(args);
    
    if (!args.elemMeta) { throw new Error('missing/invalid element meta'); }
    this.#elemMeta = args.elemMeta;
    
    if (!args.pendingBufferMeta) { throw new Error('missing/invalid shared pending buffer meta'); }
    this.#pendingBufferMeta = args.pendingBufferMeta;
    
    if (args.tableIdx === undefined) { throw new Error('missing index for stream table idx'); }
    this.#streamTableIdx = args.tableIdx;
  }
  
  streamTableIdx() { return this.#streamTableIdx; }
  setStreamTableIdx(idx) { this.#streamTableIdx = idx; }
  
  handle() { return this.#handle; }
  setHandle(h) { this.#handle = h; }
  
  globalStreamMapRep() { return this.#globalStreamMapRep; }
  setGlobalStreamMapRep(rep) { this.#globalStreamMapRep = rep; }
  
  waitableIdx() { return this.getWaitable().idx(); }
  setWaitableIdx(idx) {
    const w = this.getWaitable();
    w.setIdx(idx);
    w.setTarget(`waitable for write end (waitable [${idx}])`);
  }
  
  setHostInjectFn(f) {
    if (this.#hostInjectFn) { throw new Error('host injection fn is already set'); }
    this.#hostInjectFn = f;
  }
  setHostDropFn(f) {
    if (this.#hostDropFn) { throw new Error('host drop fn is already set'); }
    this.#hostDropFn = f;
  }
  setHostCancelFn(f) { this.#hostCancelFn = f; }
  hasHostInject() { return !!this.#hostInjectFn; }
  setSourceRebufferFn(f) { this.#sourceRebufferFn = f; }
  
  getElemMeta() { return {...this.#elemMeta}; }
  
  
  isReadable() { return false; }
  isWritable() { return true; }
  
  
  isDoneState() { return this.getCopyState() === StreamEnd.CopyState.DONE; }
  isIdleState() { return this.getCopyState() === StreamEnd.CopyState.IDLE; }
  
  
  async write(v) {
    _debugLog('[StreamWritableEnd#write()] args', { v });
    
    let data;
    if (this.#elemMeta.isNumeric) {
      if (v instanceof ArrayBuffer) {
        v = new Uint8Array(v);
      }
      data = Array.isArray(v) || (ArrayBuffer.isView(v) && typeof v.length === 'number') ? Array.from(v) : [v];
    } else {
      data = [v];
    }
    return this.writeMany(data);
  }
  
  // Offers `values` to the reader. Every writable end is written by the host, just in time
  // for a guest read, so a write the reader has not taken yet stays pending and is not awaited.
  async writeMany(values, opts = {}) {
    _debugLog('[StreamWritableEnd#writeMany()] args', { values });
    if (!Array.isArray(values)) { throw new TypeError("writeMany values must be an array"); }
    
    const count = values.length;
    const { id: bufferID, buffer } = BUFFER_MGR.createBuffer({
      componentIdx: -1,
      count,
      isReadable: true, // we need to read from this buffer later
      isWritable: false,
      elemMeta: this.#elemMeta,
      data: values,
    });
    buffer.setTarget(`host stream write buffer (id [${bufferID}], count [${count}])`);
    
    const copied = this.copy({
      isAsync: true,
      count,
      buffer,
      eventCode: ASYNC_EVENT_CODE.STREAM_WRITE,
      componentIdx: -1,
      dropAfterCopy: opts.dropAfterCopy === true,
    });
    if (this.hasPendingEvent()) {
      // The guest read path consumes the pending event, so waiting here can deadlock.
      Promise.resolve(copied).catch(() => {});
      return;
    }
    await copied;
  }
  
  
  _write(args) {
    const { buffer, onCopyFn, onCopyDoneFn, componentIdx, dropAfterCopy } = args;
    if (!buffer) { throw new TypeError('missing/invalid buffer'); }
    if (!onCopyFn) { throw new TypeError("missing/invalid onCopy handler"); }
    if (!onCopyDoneFn) { throw new TypeError("missing/invalid onCopyDone handler"); }
    if (this.isDropped()) {
      onCopyDoneFn(StreamEnd.CopyResult.DROPPED);
      return;
    }
    
    if (!this.#pendingBufferMeta.buffer) {
      // A just-in-time host-injected write found no reader buffer: the
      // target read was cancelled. Return the undelivered items to the
      // source (redelivered by a later read) instead of stranding
      // (which blocks on a future read -- can deadlock a stream whose
      // write waits on its reader -- or is dropped at stream end).
      if (this.#sourceRebufferFn && buffer.isHostOwned()) {
        const remaining = buffer.remaining();
        if (remaining > 0) { this.#sourceRebufferFn(buffer.read(remaining)); }
        onCopyDoneFn(StreamEnd.CopyResult.COMPLETED);
        return;
      }
      this.setPendingBufferMeta({ componentIdx, buffer, onCopyFn, onCopyDoneFn, dropAfterCopy });
      return;
    }
    
    const pendingElemMeta = this.#pendingBufferMeta.buffer.getElemMeta();
    const newBufferElemMeta = buffer.getElemMeta();
    if (pendingElemMeta.payloadTypeName !== newBufferElemMeta.payloadTypeName) {
      throw new WebAssemblyRuntimeError("stream end type does not match internal buffer");
    }
    
    // If the buffer came from the same component that is currently doing the operation
    // we're doing an intra-component write, and only unit or numeric types are allowed.
    // End.copy checks this even when either buffer is empty.
    const pendingElemIsNoneOrNumeric = pendingElemMeta.isNone || pendingElemMeta.isNumeric;
    if (this.#pendingBufferMeta.componentIdx === buffer.componentIdx() && buffer.componentIdx() !== -1 && !pendingElemIsNoneOrNumeric) {
      throw new WebAssemblyRuntimeError('cannot read from and write to intra-component future/stream with non-numeric payload');
    }
    
    // If original capacities were zero, we're dealing with a unit stream,
    // a write to the unit stream is instantly copied without any work.
    if (buffer.capacity === 0 && this.#pendingBufferMeta.buffer.capacity === 0) {
      onCopyDoneFn(StreamEnd.CopyResult.COMPLETED);
      return;
    }
    
    // If the internal buffer has no space left to take writes,
    // the write is complete, we must reset and wait for another read
    // to clear up space in the buffer.
    if (this.#pendingBufferMeta.buffer.remaining() === 0) {
      this.resetAndNotifyPending(StreamEnd.CopyResult.COMPLETED);
      this.setPendingBufferMeta({ componentIdx, buffer, onCopyFn, onCopyDoneFn, dropAfterCopy });
      return;
    }
    
    const shouldDropAfterCopy = dropAfterCopy || this.#pendingBufferMeta.dropAfterCopy;
    
    // At this point it is implied that remaining is > 0,
    // so if there is still remaining capacity in the incoming buffer, perform copy of values
    // to the internal buffer from the incoming buffer
    let transferred = false;
    if (buffer.remaining() > 0) {
      const rejectLength = this.#pendingBufferMeta.rejectLength;
      if (rejectLength !== undefined && buffer.remaining() > rejectLength) {
        const pendingOnCopyDoneFn = this.#pendingBufferMeta.onCopyDoneFn;
        this.resetPendingBufferMeta();
        pendingOnCopyDoneFn(StreamEnd.CopyResult.DROPPED, buffer.remaining());
        onCopyDoneFn(StreamEnd.CopyResult.DROPPED);
        return;
      }
      const numElements = Math.min(buffer.remaining(), this.#pendingBufferMeta.buffer.remaining());
      const transferResources = buffer.componentIdx() !== -1
      && this.#pendingBufferMeta.buffer.componentIdx() !== -1;
      this.#pendingBufferMeta.buffer.write(
      buffer.read(numElements, { transferResources }),
      { transferResources },
      );
      this.#pendingBufferMeta.onCopyFn(
      () => this.resetPendingBufferMeta(),
      shouldDropAfterCopy
      ? StreamEnd.CopyResult.DROPPED
      : StreamEnd.CopyResult.COMPLETED,
      );
      transferred = true;
    }
    
    onCopyDoneFn(
    shouldDropAfterCopy
    ? StreamEnd.CopyResult.DROPPED
    : StreamEnd.CopyResult.COMPLETED,
    );
  }
  
  
  setupCopy(args) {
    const {
      memory,
      ptr,
      count,
      eventCode,
      componentIdx,
    } = args;
    if (eventCode === undefined) { throw new Error("missing/invalid event code"); }
    
    let buffer = args.buffer;
    
    if (this.isCopying()) {
      throw new WebAssemblyRuntimeError("cannot have concurrent operations active on a future/stream");
    }
    if (this.getCopyState() !== StreamEnd.CopyState.IDLE) {
      throw new Error(`stream copy state is not idle`);
    }
    
    const elemMeta = args.elemMeta ?? this.getElemMeta();
    if (elemMeta.isBorrowed) { throw new Error('borrowed types cannot be sent over streams'); }
    
    // If we already have a managed buffer (likely host case), we can use that, otherwise we must
    // create a buffer (likely in the guest case)
    if (!buffer) {
      const newBufferMeta = BUFFER_MGR.createBuffer({
        componentIdx,
        memory,
        start: ptr,
        count,
        // If creating a buffer for a write operation, the buffer we are encapsulating
        // is a *readable* buffer from the view of the component (as it has written to that buffer data that)
        // should be sent out
        isReadable: this.isWritable(),
        // If creating a buffer for a read operation, the buffer we are encapsulating
        // is a *writable* buffer from the view of the component (as it has prepared space to receive data)
        isWritable: this.isReadable(),
        elemMeta,
      });
      buffer = newBufferMeta.buffer;
      buffer.setTarget(`component [${componentIdx}] StreamWritableEnd buffer (id [${newBufferMeta.id}], count [${count}], eventCode [${eventCode}])`);
    }
    
    const streamEnd = this;
    const processFn = (result, reclaimBufferFn, rejectedLength) => {
      if (reclaimBufferFn) { reclaimBufferFn(); }
      
      // Copy events are materialized lazily. Cancellation may begin
      // after progress queued a COMPLETED event but before the guest
      // consumed it; preserve the count and report the cancellation.
      if (result === StreamEnd.CopyResult.COMPLETED
      && streamEnd.getCopyState() === StreamEnd.CopyState.CANCELLING_COPY
      && !streamEnd.hasHostInject()) {
        result = StreamEnd.CopyResult.CANCELLED;
      }
      
      if (result === StreamEnd.CopyResult.DROPPED) {
        streamEnd.setCopyState(StreamEnd.CopyState.DONE);
      } else {
        streamEnd.setCopyState(StreamEnd.CopyState.IDLE);
      }
      
      if (result < 0 || result >= 16) {
        throw new Error(`unsupported stream copy result [${result}]`);
      }
      if (buffer.processed >= ManagedBuffer.MAX_LENGTH) {
        throw new Error(`processed count [${buffer.processed}] greater than max length`);
      }
      if (buffer.capacity > 2**28) { throw new Error('buffer uses reserved space'); }
      
      const packedResult = (Number(buffer.processed) << 4) | result;
      const event = { code: eventCode, payload0: streamEnd.waitableIdx(), payload1: packedResult };
      if (rejectedLength !== undefined) {
        event.rejectedLength = rejectedLength;
      }
      
      return event;
    };
    
    const onCopyFn = (reclaimBufferFn, result = StreamEnd.CopyResult.COMPLETED) => {
      streamEnd.setPendingEvent(() => {
        return processFn(result, reclaimBufferFn);
      });
    };
    
    const onCopyDoneFn = (result, rejectedLength) => {
      streamEnd.setPendingEvent(() => {
        return processFn(result, undefined, rejectedLength);
      });
    };
    
    return { buffer, onCopyFn, onCopyDoneFn };
  }
  
  
  copy(args) {
    const {
      isAsync,
      memory,
      componentIdx,
      ptr,
      count,
      eventCode,
      stringEncoding,
      rejectLength,
      elemMeta,
      dropAfterCopy,
      deferSyncFinish,
    } = args;
    if (eventCode === undefined) { throw new TypeError('missing/invalid event code'); }
    
    // The operation's metadata supplies the current component's
    // lift/lower functions, while the stream's metadata supplies
    // the canonical payload identity shared across components.
    const copyElemMeta = elemMeta
    ? { ...elemMeta, payloadTypeName: this.#elemMeta.payloadTypeName }
    : this.#elemMeta;
    if (copyElemMeta.stringEncoding === undefined && stringEncoding) {
      copyElemMeta.stringEncoding = stringEncoding;
    }
    if (copyElemMeta.stringEncoding && stringEncoding && copyElemMeta.stringEncoding !== stringEncoding) {
      throw new Error(`inconsistent string encoding (previously [${copyElemMeta.stringEncoding}], now [${stringEncoding}])`);
    }
    
    if (args.getReallocFn && copyElemMeta.getReallocFn === undefined) {
      copyElemMeta.getReallocFn = args.getReallocFn;
    }
    
    // An end stays busy until the event of its previous copy is delivered,
    // so that event is never handed to another copy.
    if (this.isCopying()) {
      throw new WebAssemblyRuntimeError("cannot have concurrent operations active on a future/stream");
    }
    
    if (this.hasPendingEvent()) {
      const event = this.getPendingEvent();
      if (event.code !== eventCode || event.payload0 !== this.waitableIdx()) {
        throw new Error("invalid pending event during stream operation");
      }
      if (this.isWritable() && this.isPeerDropped()) {
        this.setCopyState(StreamEnd.CopyState.DONE);
        return (event.payload1 & ~0xf) | StreamEnd.CopyResult.DROPPED;
      }
      return event.payload1;
    }
    
    if (this.isDropped() || this.isPeerDropped()) {
      if (this.#pendingBufferMeta?.onCopyDoneFn) {
        const f = this.#pendingBufferMeta.onCopyDoneFn;
        this.#pendingBufferMeta.onCopyDoneFn = null;
        f(StreamEnd.CopyResult.DROPPED);
      }
      this.setCopyState(StreamEnd.CopyState.DONE);
      return StreamEnd.CopyResult.DROPPED;
    }
    
    const { buffer, onCopyFn, onCopyDoneFn } = this.setupCopy({
      memory,
      eventCode,
      componentIdx,
      ptr,
      count,
      buffer: args.buffer,
      elemMeta: copyElemMeta,
    });
    
    // If the stream is readable and was lowered from the host, the
    // writer is host-side. Register the read first; host injection
    // will no-op if the read already produced a pending event.
    const injectHostWrite = this.isReadable() && !!this.#hostInjectFn;
    
    // Perform the read/write
    this._write({
      buffer,
      onCopyFn,
      onCopyDoneFn,
      componentIdx,
      rejectLength,
      dropAfterCopy,
    });
    
    let injectedWritePromise;
    if (injectHostWrite) {
      injectedWritePromise = this.#hostInjectFn({ count, componentIdx });
      if (!isAsync) {
        // The guest is suspended until this read has an event, so a failed
        // host copy must produce one: report it like a dropped peer.
        injectedWritePromise = injectedWritePromise.catch(() => {
          this.resetPendingBufferMeta();
          this.notifyDropped();
          return () => {};
        });
      }
    }
    
    const finishCopy = () => {
      const event = this.getPendingEvent();
      if (!event) { throw new Error("unexpectedly missing pending event"); }
      if (event.code === undefined || event.payload0 === undefined || event.payload1 === undefined) {
        throw new Error("unexpectedly malformed event");
      }
      
      const { code, payload0: index, payload1: payload } = event;
      
      const waitableIdx = this.getWaitable().idx();
      if (code !== eventCode  || index !== waitableIdx || payload === ASYNC_BLOCKED_CODE) {
        const errMsg = "invalid event code/event during stream operation";
        _debugLog(errMsg, {
          event,
          payload,
          payloadIsBlockedConst: payload === ASYNC_BLOCKED_CODE,
          code,
          eventCode,
          codeDoesNotMatchEventCode: code !== eventCode,
          index,
          internalEndIdx: waitableIdx,
          indexDoesNotMatch: index !== waitableIdx,
        });
        throw new Error(errMsg);
      }
      
      if (event.rejectedLength !== undefined) {
        this.#rejectedLength = event.rejectedLength;
      }
      if (this.isWritable() && this.isPeerDropped()) {
        this.setCopyState(StreamEnd.CopyState.DONE);
        return (payload & ~0xf) | StreamEnd.CopyResult.DROPPED;
      }
      return payload;
    };
    
    if (!this.hasPendingEvent()) {
      if (isAsync) {
        this.setCopyState(StreamEnd.CopyState.ASYNC_COPYING);
        _debugLog('[StreamEnd#copy()] blocked', { componentIdx, eventCode, self: this });
        if (injectedWritePromise) {
          // Do not await here: the injected write may depend on sibling
          // guest work running, so the canonical read must return BLOCKED.
          injectedWritePromise.then(
          cleanupFn => cleanupFn(),
          // Report the failed copy like a dropped peer: an event function that throws
          // would escape getPendingEvent() as an uncaught exception.
          () => {
            this.resetPendingBufferMeta();
            this.notifyDropped();
          },
          );
        }
        return ASYNC_BLOCKED_CODE;
      } else {
        this.setCopyState(StreamEnd.CopyState.SYNC_COPYING);
        
        const taskMeta = getCurrentTask(componentIdx);
        if (!taskMeta) { throw new Error(`missing task meta for component idx [${componentIdx}]`); }
        
        const task = taskMeta.task;
        if (!task) { throw new Error('missing task task from task meta'); }
        
        const streamEnd = this;
        const waitable = this.getWaitable();
        waitable.setSyncWaiter(true);
        return task.suspendUntil({
          readyFn: () => streamEnd.hasPendingEvent(),
        }).finally(() => waitable.setSyncWaiter(false)).then(async () => {
          if (deferSyncFinish) { await Promise.resolve(); }
          if (!injectedWritePromise) { return finishCopy(); }
          return injectedWritePromise.then(cleanupFn => {
            cleanupFn();
            return finishCopy();
          });
        });
      }
    }
    
    if (!injectedWritePromise) { return finishCopy(); }
    if (isAsync) {
      injectedWritePromise.then(
      cleanupFn => cleanupFn(),
      () => {
        this.resetPendingBufferMeta();
        this.notifyDropped();
      },
      );
      return finishCopy();
    }
    return injectedWritePromise.then(cleanupFn => {
      cleanupFn();
      return finishCopy();
    });
  }
  
  
  setPendingBufferMeta(args) {
    const { componentIdx, buffer, onCopyFn, onCopyDoneFn, rejectLength, dropAfterCopy } = args;
    this.#pendingBufferMeta.componentIdx = componentIdx;
    this.#pendingBufferMeta.buffer = buffer;
    this.#pendingBufferMeta.onCopyFn = onCopyFn;
    this.#pendingBufferMeta.onCopyDoneFn = onCopyDoneFn;
    this.#pendingBufferMeta.rejectLength = rejectLength;
    this.#pendingBufferMeta.dropAfterCopy = dropAfterCopy;
    this.#trackHostWait();
  }
  
  // Record that the host holds an end of this stream (it was lifted to the host).
  markHostHeld() {
    this.#pendingBufferMeta.hostHeld = true;
    this.#trackHostWait();
  }
  
  // Record that the host no longer holds an end of this stream (it was
  // lowered back into a guest).
  clearHostHeld() {
    this.#pendingBufferMeta.hostHeld = false;
    this.#trackHostWait();
  }
  
  // A guest copy pending on a stream whose other end the host holds can
  // only be completed by the host, whenever it reads, writes or drops
  // that end: count it like a host operation, so the deadlock check
  // does not report the guest waiting on the host.
  #trackHostWait() {
    const meta = this.#pendingBufferMeta;
    const guestCopyPending = !!meta.buffer && meta.componentIdx !== -1 && meta.componentIdx != null;
    if (!guestCopyPending || !meta.hostHeld) {
      const endHostWait = meta.endHostWait;
      meta.endHostWait = null;
      endHostWait?.();
      return;
    }
    if (meta.endHostWait || STORE_TRAP.stopped) { return; }
    const hostWait = new Promise((resolve) => { meta.endHostWait = resolve; });
    Promise.resolve(_trackHostOperation(() => hostWait, meta.componentIdx)).catch(() => {});
  }
  
  resetPendingBufferMeta() {
    this.setPendingBufferMeta({ componentIdx: null, buffer: null, onCopyFn: null, onCopyDoneFn: null, rejectLength: undefined, dropAfterCopy: false });
  }
  
  getPendingBufferMeta() { return this.#pendingBufferMeta; }
  hasPendingBuffer() { return !!this.#pendingBufferMeta?.buffer; }
  
  resetAndNotifyPending(result) {
    const f = this.#pendingBufferMeta.onCopyDoneFn;
    this.resetPendingBufferMeta();
    if (f) { f(result); }
  }
  
  cancel() {
    _debugLog('[StreamEnd#cancel()]');
    const token = (this.#cancelToken = Symbol());
    const completeCancel = () => {
      if (this.isDropped()) { return; }
      // The deferred timer can outlive the cancel it belongs to: host
      // injection may have completed the copy, the cancel returned,
      // and the guest started a new read on this end. Only a copy
      // that is still being cancelled may be cancelled here.
      if (this.#cancelToken !== token || this.getCopyState() !== StreamEnd.CopyState.CANCELLING_COPY) { return; }
      // Host injection may complete the copy before this deferred
      // cancellation runs. Preserve that completion event instead of
      // cancelling the next operation or starting a duplicate write.
      if (this.hasPendingEvent()) { return; }
      if (this.#hostCancelFn?.()) { return; }
      this.resetAndNotifyPending(StreamEnd.CopyResult.CANCELLED);
    };
    if (this.#hostInjectFn) {
      // The deferral is runtime work the guest is waiting on: a task
      // suspended in a synchronous cancel resumes only when it runs.
      // Count it like a host operation so a deadlock check scheduled
      // before this timer does not report the wait as a deadlock. It
      // counts for the cancelling instance, whose thread it makes ready.
      // Nothing awaits this promise. Catch its rejection when the instance stops.
      Promise.resolve(_trackHostOperation(() => new Promise((resolve) => {
        setTimeout(() => {
          try { completeCancel(); } finally { resolve(); }
        }, 0);
      }), this.getWaitable().componentIdx())).catch(() => {});
    } else {
      completeCancel();
    }
  }
  
  drop(opts = {}) {
    _debugLog('[StreamEnd#drop()]');
    if (this.isDropped()) { return; }
    const hostDropFn = this.#hostDropFn;
    this.#hostDropFn = null;
    super.drop(opts);
    // A source drop hook can re-enter the component, so both ends must
    // observe the drop before the hook (which is deferred) wakes a waiting writer.
    if (hostDropFn) { hostDropFn(); }
    if (this.#pendingBufferMeta) {
      this.resetAndNotifyPending(StreamEnd.CopyResult.DROPPED);
    }
  }
}

class InternalStream {
  #pendingBufferMeta = {}; // shared between read/write ends
  #elemMeta;
  
  #globalStreamMapRep;
  
  #readEnd;
  #writeEnd;
  
  constructor(args) {
    _debugLog('[InternalStream#constructor()] args', args);
    if (!args.elemMeta) { throw new Error('missing/invalid stream element metadata'); }
    if (args.tableIdx === undefined) { throw new Error('missing/invalid stream table idx'); }
    if (!args.readWaitable) { throw new Error('missing/invalid read waitable'); }
    if (!args.writeWaitable) { throw new Error('missing/invalid write waitable'); }
    const { tableIdx, elemMeta, readWaitable, writeWaitable, } = args;
    
    this.#elemMeta = elemMeta;
    
    this.#readEnd = new StreamReadableEnd({
      tableIdx,
      elemMeta: this.#elemMeta,
      pendingBufferMeta: this.#pendingBufferMeta,
      target: "stream read end (@ init)",
      waitable: readWaitable,
      isPeerDroppedFn: () => this.#writeEnd?.isDropped() ?? false,
      notifyPeerDroppedFn: () => this.#writeEnd?.notifyDropped(),
    });
    
    this.#writeEnd = new StreamWritableEnd({
      tableIdx,
      elemMeta: this.#elemMeta,
      pendingBufferMeta: this.#pendingBufferMeta,
      target: "stream write end (@ init)",
      waitable: writeWaitable,
      isPeerDroppedFn: () => this.#readEnd.isDropped(),
      notifyPeerDroppedFn: () => this.#readEnd.notifyDropped(),
    });
  }
  
  elemMeta() { return this.#elemMeta; }
  
  globalStreamMapRep() { return this.#globalStreamMapRep; }
  setGlobalStreamMapRep(rep) {
    this.#globalStreamMapRep = rep;
    this.#readEnd.setGlobalStreamMapRep(rep);
    this.#writeEnd.setGlobalStreamMapRep(rep);
  }
  
  readEnd() { return this.#readEnd; }
  writeEnd() { return this.#writeEnd; }
  
  // The instance stopped. Dropping an end settles a copy pending on either,
  // whose event the host's polling read or write is yet to consume.
  onInstanceStop() {
    this.#readEnd.onInstanceStop();
    this.#writeEnd.drop({ allowPendingEvent: true });
  }
}

function createStream(cstate, args) {
  _debugLog('[createStream()] args', args);
  const { tableIdx, elemMeta } = args;
  if (tableIdx === undefined) { throw new Error("missing table idx while adding stream"); }
  if (elemMeta === undefined) { throw new Error("missing element metadata while adding stream"); }
  
  const { table: localStreamTable, componentIdx } = STREAM_TABLES[tableIdx];
  if (!localStreamTable) {
    throw new Error(`missing global stream table lookup for table [${tableIdx}] while creating stream`);
  }
  if (componentIdx !== cstate.componentIdx()) {
    throw new Error('component idx mismatch while creating stream');
  }
  
  const readWaitable = cstate.createWaitable();
  const writeWaitable = cstate.createWaitable();
  
  const stream = new InternalStream({
    tableIdx,
    elemMeta,
    readWaitable,
    writeWaitable,
  });
  stream.setGlobalStreamMapRep(STREAMS.insert(stream));
  
  const readEnd = stream.readEnd();
  readEnd.setWaitableIdx(cstate.handles.insert(readEnd));
  readEnd.setHandle(localStreamTable.insert(readEnd));
  if (readEnd.streamTableIdx() !== tableIdx) { throw new Error("unexpectedly mismatched stream table"); }
  
  const readEndWaitableIdx = readEnd.waitableIdx();
  const readEndHandle = readEnd.handle();
  readWaitable.setTarget(`waitable for read end (waitable [${readEndWaitableIdx}])`);
  readEnd.setTarget(`stream read end (waitable [${readEndWaitableIdx}])`);
  
  const writeEnd = stream.writeEnd();
  writeEnd.setWaitableIdx(cstate.handles.insert(writeEnd));
  writeEnd.setHandle(localStreamTable.insert(writeEnd));
  if (writeEnd.streamTableIdx() !== tableIdx) { throw new Error("unexpectedly mismatched stream table"); }
  
  const writeEndWaitableIdx = writeEnd.waitableIdx();
  const writeEndHandle = writeEnd.handle();
  writeWaitable.setTarget(`waitable for stream write end (waitable [${writeEndWaitableIdx}])`);
  writeEnd.setTarget(`stream write end (waitable [${writeEndWaitableIdx}])`);
  
  return {
    writeEnd,
    writeEndWaitableIdx,
    writeEndHandle,
    readEndWaitableIdx,
    readEndHandle,
    readEnd,
  };
}

const symbolIterator = Symbol.iterator;

if (!ReadableStream) {
  throw new Error('builtin stream class [ReadableStream] is not available');
}
const _PlatformReadableStream= ReadableStream;


function _isStreamLowerableObject(obj) {
  if (obj === null || typeof obj !== 'object') { return false; }
  return obj instanceof Stream
  || symbolAsyncIterator in obj
  || symbolIterator in obj
  || obj instanceof _PlatformReadableStream;
}

class PendingValueQueue {
  #readFn;
  #elemMeta;
  #done = false;
  #sourceReadPromise = null;
  #chunks = [];
  #offset = 0;
  #length = 0;
  
  constructor(readFn, elemMeta) {
    this.#readFn = readFn;
    this.#elemMeta = elemMeta;
  }
  
  get length() { return this.#length; }
  get done() { return this.#done; }
  get sourceIsSync() { return !!this.#readFn.sourceIsSync; }
  
  push(source) {
    if (source.length === 0) { return 0; }
    this.#chunks.push(source);
    this.#length += source.length;
    return source.length;
  }
  
  appendReadValue(value) {
    if (value === undefined) { return 0; }
    if (this.#elemMeta.isNumeric) {
      if (value instanceof ArrayBuffer) {
        value = new Uint8Array(value);
      }
      if (Array.isArray(value) || (ArrayBuffer.isView(value) && typeof value.length === 'number')) {
        return this.push(value);
      }
    }
    return this.push([value]);
  }
  
  // `componentIdx` is the instance reading the stream.
  async readSource(componentIdx) {
    if (!this.#sourceReadPromise) {
      this.#sourceReadPromise = (async () => {
        let hostRead;
        let res;
        try {
          // (counted for the reading instance, whose threads it may make ready)
          res = await _trackHostOperation(() => (hostRead = this.#readFn()), componentIdx);
        } catch (err) {
          if (!STORE_TRAP.stopped) { throw err; }
          // Stopping settled this wait, but not the host's read.
          Promise.resolve(hostRead).then(
          (late) => _disposeHostValue(late?.value),
          () => {},
          );
          this.#done = true;
          return 0;
        }
        // Nothing will take what arrives after the stream was dropped.
        if (this.#readFn.dropped) {
          _disposeHostValue(res.value);
          this.#done = true;
          return 0;
        }
        const appended = this.appendReadValue(res.value);
        this.#done = !!res.done;
        return appended;
      })().finally(() => {
        this.#sourceReadPromise = null;
      });
    }
    return this.#sourceReadPromise;
  }
  
  prepend(source) {
    if (source.length === 0) { return; }
    if (this.#offset !== 0 && this.#chunks.length > 0) {
      this.#chunks[0] = this.#chunks[0].slice(this.#offset);
      this.#offset = 0;
    }
    this.#chunks.unshift(source);
    this.#length += source.length;
  }
  
  drainInto(target, maxCount) {
    let transferred = 0;
    let remaining = Math.min(maxCount, this.#length);
    while (remaining > 0) {
      const chunk = this.#chunks[0];
      const transfer = Math.min(remaining, chunk.length - this.#offset);
      for (let i = 0; i < transfer; i++) {
        target.push(chunk[this.#offset + i]);
      }
      this.#offset += transfer;
      this.#length -= transfer;
      transferred += transfer;
      remaining -= transfer;
      if (this.#offset === chunk.length) {
        this.#chunks.shift();
        this.#offset = 0;
      }
    }
    return transferred;
  }
}

function _genStreamHostInjectFn(genArgs) {
  const { readFn, hostWriteEnd, readEnd } = genArgs;
  if (!readEnd) { throw new TypeError('missing read end'); }
  const doNothingFn = () => {};
  const resetWriteEndToIdleFn = () => {
    // After the write is finished, we consume the event that was generated
    // by the just-in-time write (and the subsequent read), if one was generated
    if (hostWriteEnd.hasPendingEvent()) { hostWriteEnd.getPendingEvent(); }
  };
  
  const elemMeta = hostWriteEnd.getElemMeta();
  
  const pendingValues = new PendingValueQueue(readFn, elemMeta);
  hostWriteEnd.setSourceRebufferFn((items) => pendingValues.prepend(items));
  
  return async function generatedStreamHostInject(args) {
    let { count } = args;
    if (count < 0) { throw new Error('invalid count'); }
    if (readEnd.hasPendingEvent()) { return resetWriteEndToIdleFn; }
    
    if (hostWriteEnd.isDoneState()) {
      return doNothingFn;
    }
    
    const values = [];
    const hasPendingReadBuffer = () => !!readEnd.getPendingBufferMeta?.().buffer;
    
    const drainPendingValues = () => {
      count -= pendingValues.drainInto(values, count);
    };
    
    const writeValues = async (writeValues, dropAfterCopy = false) => {
      // The previous injected write's completion event is consumed lazily,
      // and consuming it is what returns the write end to idle. A guest
      // that issues reads back to back within one turn can start the next
      // injected write before that happens, which would fail as a
      // concurrent operation and leave the read with no completion.
      resetWriteEndToIdleFn();
      const writePromise = hostWriteEnd.writeMany(writeValues, { dropAfterCopy });
      if (hostWriteEnd.hasPendingEvent()) {
        void writePromise.catch(() => {});
      } else {
        await writePromise;
      }
      resetWriteEndToIdleFn();
    };
    
    const bail = () => {
      pendingValues.prepend(values);
      return doNothingFn;
    };
    
    readEnd.setHostCancelFn?.(() => {
      const buffer = readEnd.getPendingBufferMeta?.().buffer;
      if (!buffer || pendingValues.length === 0) { return false; }
      const cancelValues = [];
      pendingValues.drainInto(cancelValues, buffer.remaining());
      if (cancelValues.length === 0) { return false; }
      resetWriteEndToIdleFn();
      const writePromise = hostWriteEnd.writeMany(cancelValues);
      if (!hostWriteEnd.hasPendingEvent()) {
        pendingValues.prepend(cancelValues);
        return false;
      }
      void writePromise.catch(() => {});
      resetWriteEndToIdleFn();
      return true;
    });
    
    if (!hasPendingReadBuffer()) { return doNothingFn; }
    if (count === 0) {
      if (pendingValues.length === 0 && !pendingValues.done) {
        await pendingValues.readSource(args.componentIdx);
        if (readEnd.hasPendingEvent() || !hasPendingReadBuffer()) { return doNothingFn; }
      }
      if (pendingValues.length > 0) {
        // Readiness signal for a zero-length read: complete it with zero
        // items rather than draining/buffering one (which the wasmtime
        // host contract warns can be lost, and which stores a pending
        // write that corrupts the next read's rendezvous).
        readEnd.resetAndNotifyPending(readEnd.constructor.CopyResult.COMPLETED);
      } else if (pendingValues.done) {
        hostWriteEnd.getPendingEvent();
        hostWriteEnd.drop();
      }
      return doNothingFn;
    }
    drainPendingValues();
    
    // Values already buffered from an asynchronous source complete the read at
    // once: waiting on the source for more would hold them until it produces
    // again, and a read cancelled meanwhile would strand them
    while (count > 0 && !pendingValues.done && (values.length === 0 || pendingValues.sourceIsSync)) {
      const appended = await pendingValues.readSource(args.componentIdx);
      if (readEnd.hasPendingEvent()) { return bail(); }
      if (!hasPendingReadBuffer()) { return bail(); }
      drainPendingValues();
      // Deliver data as soon as any is available rather than
      // waiting on the source for a full count -- except for
      // synchronous sources, which can be drained eagerly
      // without waiting
      if (values.length > 0 && !pendingValues.sourceIsSync) { break; }
      if (appended === 0 && !pendingValues.done) { count -= 1; }
      if (pendingValues.done) { break; }
    }
    
    // Iterator provided `done: true` with no final value
    if (pendingValues.done && values.length === 0 && pendingValues.length > 0 && hasPendingReadBuffer()) {
      drainPendingValues();
    }
    if (pendingValues.done && values.length === 0) {
      hostWriteEnd.getPendingEvent();
      hostWriteEnd.drop();
      return doNothingFn;
    }
    
    if (!hasPendingReadBuffer()) { return bail(); }
    await writeValues(values, pendingValues.done);
    
    return doNothingFn;
  };
}

function _genReadFnFromLowerableStream(stream) {
  if (!_isStreamLowerableObject(stream)) {
    throw new Error("cannot generate read fn: object is not a stream lowerable object");
  }
  
  let readFn;
  if (symbolAsyncIterator in stream) {
    let asyncIterator = stream[symbolAsyncIterator]();
    readFn = () => asyncIterator.next();
    readFn.drop = (reason) => asyncIterator.return
    ? _disposeHostValue(asyncIterator, () => asyncIterator.return(reason))
    : _disposeHostValue(stream);
  } else if (symbolIterator in stream) {
    let iterator = stream[symbolIterator]();
    readFn = async () => iterator.next();
    readFn.drop = (reason) => iterator.return
    ? _disposeHostValue(iterator, () => iterator.return(reason))
    : _disposeHostValue(stream);
    // Synchronous sources can be drained eagerly (up to a
    // requested count) without risking an indefinite wait
    readFn.sourceIsSync = true;
  } else if (stream instanceof _PlatformReadableStream) {
    // At this point we're dealing with a readable stream that *somehow *does not*
    // implement the async iterator protocol.
    const lockedReader = stream.getReader();
    readFn = () => lockedReader.read();
    readFn.drop = (reason) => _disposeHostValue(
    lockedReader,
    () => lockedReader.cancel(reason).finally(() => lockedReader.releaseLock()),
    );
  } else {
    throw new Error("invalid stream object, cannot generate read fn");
  }
  
  const drop = readFn.drop;
  readFn.drop = (reason) => {
    readFn.dropped = true;
    return drop(reason);
  };
  return readFn;
}

function _lowerFlatStream(meta) {
  const {
    componentIdx,
    streamTableIdx,
    elemMeta,
  } = meta;
  
  return function _lowerFlatStreamInner(ctx) {
    _debugLog('[_lowerFlatStream()] args', { ctx });
    
    const stream = ctx.vals[0];
    if (!stream) { throw new Error("missing external stream value"); }
    
    let globalRep;
    let waitableIdx;
    if (stream instanceof Stream) {
      globalRep = stream[symbolRscRep];
      const internalStream = STREAMS.get(globalRep);
      if (!internalStream || !(internalStream instanceof InternalStream)) {
        throw new Error(`failed to find internal stream with rep [${globalRep}]`);
      }
      waitableIdx = internalStream.readEnd().waitableIdx();
    } else if (_isStreamLowerableObject(stream)) {
      globalRep = stream[symbolRscRep];
      
      if (globalRep) {
        const hostStream = STREAMS.get(globalRep);
        if (!hostStream) {
          throw new Error(`missing host stream with global rep [${globalRep}]`);
        }
        waitableIdx = hostStream.returnToGuest();
      } else {
        const cstate = getOrCreateAsyncState(componentIdx);
        if (!cstate) {
          throw new Error(`missing async state for component [${componentIdx}]`);
        }
        
        const { writeEnd, readEnd } = createStream(cstate, {
          tableIdx: streamTableIdx,
          elemMeta,
        });
        
        const readFn = _genReadFnFromLowerableStream(stream);
        const hostInjectFn = _genStreamHostInjectFn({
          readFn,
          hostWriteEnd: writeEnd,
          readEnd,
        });
        readEnd.setHostInjectFn(hostInjectFn);
        readEnd.setHostDropFn(readFn.drop);
        
        waitableIdx = readEnd.waitableIdx();
      }
    } else {
      throw new Error('object does not conform to supported stream interfaces');
    }
    
    // Write the idx of the waitable to memory (a waiting async task or caller)
    if (ctx.storagePtr !== undefined && ctx.storagePtr !== null) {
      ctx.vals[0] = waitableIdx;
      _lowerFlatU32(ctx);
    }
    
    return waitableIdx;
  }
}

function removeStreamEndFromTable(args) {
  _debugLog('[removeStreamEndFromTable()] args', args);
  
  const { tableIdx, streamWaitableIdx } = args;
  if (tableIdx === undefined) { throw new Error("missing table idx while removing stream end"); }
  if (streamWaitableIdx === undefined) {
    throw new Error("missing stream end waitable idx while removing stream end");
  }
  
  const { table, componentIdx } = STREAM_TABLES[tableIdx];
  if (!table) { throw new Error(`missing/invalid table [${tableIdx}] while removing stream end`); }
  
  const cstate = getOrCreateAsyncState(componentIdx);
  
  const streamEnd = cstate.handles.get(streamWaitableIdx);
  if (!(streamEnd instanceof StreamEnd) || streamEnd.streamTableIdx() !== tableIdx) {
    throw new WebAssemblyRuntimeError('invalid stream end for table [' + tableIdx + ']');
  }
  const handle = streamEnd.handle();
  
  let removed = cstate.handles.remove(streamWaitableIdx);
  if (!removed) {
    throw new Error(`failed to remove streamEnd from handles (waitable idx [${streamWaitableIdx}]), component [${componentIdx}])`);
  }
  
  removed = table.remove(handle);
  if (!removed) {
    throw new Error(`failed to remove streamEnd from table (handle [${handle}]), table [${tableIdx}], component [${componentIdx}])`);
  }
  
  return streamEnd;
}

class HostStream {
  #componentIdx;
  #streamEndWaitableIdx;
  #streamTableIdx;
  
  #payloadLiftFn;
  #payloadLowerFn;
  
  #rep = null;
  
  constructor(args) {
    _debugLog('[HostStream#constructor()] args', args);
    if (args.componentIdx === undefined) { throw new TypeError("missing component idx"); }
    this.#componentIdx = args.componentIdx;
    
    if (!args.payloadLiftFn) { throw new TypeError("missing payload lift fn"); }
    this.#payloadLiftFn = args.payloadLiftFn;
    
    if (!args.payloadLowerFn) { throw new TypeError("missing payload lower fn"); }
    this.#payloadLowerFn = args.payloadLowerFn;
    
    if (args.streamEndWaitableIdx === undefined) { throw new Error("missing stream idx"); }
    if (args.streamTableIdx === undefined) { throw new Error("missing stream table idx"); }
    this.#streamEndWaitableIdx = args.streamEndWaitableIdx;
    this.#streamTableIdx = args.streamTableIdx;
  }
  
  setRep(rep) { this.#rep = rep; }
  getStreamEndWaitableIdx() { return this.#streamEndWaitableIdx; }
  
  // Hand the end back to the guest it was lifted from: only the guest
  // can complete a copy on it now.
  returnToGuest() {
    getStreamEnd({
      tableIdx: this.#streamTableIdx,
      streamEndWaitableIdx: this.#streamEndWaitableIdx,
    }).clearHostHeld();
    return this.#streamEndWaitableIdx;
  }
  
  createUserStream() {
    if (this.#rep === null) { throw new Error("unexpectedly missing rep for host stream"); }
    
    const streamEnd = getStreamEnd({
      tableIdx: this.#streamTableIdx,
      streamEndWaitableIdx: this.#streamEndWaitableIdx
    });
    if (streamEnd.isDoneState()) {
      throw new WebAssemblyRuntimeError('cannot lift stream after being notified that the writable end dropped');
    }
    if (streamEnd.isInSet()) { throw new WebAssemblyRuntimeError("cannot lift stream while it's in a waitable set"); }
    streamEnd.markHostHeld();
    
    return new Stream({
      isReadable: streamEnd.isReadable(),
      isWritable: streamEnd.isWritable(),
      globalRep: this.#rep,
      readFn: async (opts) => {
        return await streamEnd.read(opts);
      },
      writeFn: async (v) => {
        await streamEnd.write(v);
      },
      // The host may dispose while an already-completed read is
      // between event publication and its polling continuation.
      // Preserve that event for the in-flight host promise.
      dropFn: () => streamEnd.drop({ allowPendingEvent: true }),
    });
  }
}

function streamNew(ctx) {
  _debugLog('[streamNew()] args', { ctx });
  const {
    streamTableIdx,
    callerComponentIdx,
    elemMeta,
  } = ctx;
  if (callerComponentIdx === undefined) { throw new Error("missing caller component idx during stream.new"); }
  
  const taskMeta = getCurrentTask(callerComponentIdx);
  if (!taskMeta) { throw new Error('missing async task metadata during stream.new'); }
  
  const task = taskMeta.task
  if (!task) { throw new Error('invalid/missing async task during stream.new'); }
  
  if (task.componentIdx() !== callerComponentIdx) {
    throw new Error(`task component idx [${task.componentIdx()}] does not match stream new intrinsic component idx [${callerComponentIdx}]`);
  }
  
  const cstate = getOrCreateAsyncState(callerComponentIdx);
  if (!cstate.mayLeave) {
    throw new Error('component instance is not marked as may leave during stream.new');
  }
  
  const { writeEndWaitableIdx, readEndWaitableIdx, writeEndHandle, readEndHandle } = createStream(cstate, {
    tableIdx: streamTableIdx,
    elemMeta,
  });
  
  _debugLog('[streamNew()] created stream ends', {
    writeEnd: {
      waitableIdx: writeEndWaitableIdx,
      handle: writeEndHandle,
    },
    readEnd: {
      waitableIdx: readEndWaitableIdx,
      handle: readEndHandle,
    },
    streamTableIdx,
    callerComponentIdx,
  });
  
  return (BigInt(writeEndWaitableIdx) << 32n) | BigInt(readEndWaitableIdx);
}

function streamNewFromLift(ctx) {
  _debugLog('[streamNewFromLift()] args', { ctx });
  const {
    componentIdx,
    streamEndWaitableIdx,
    streamTableIdx,
    payloadLiftFn,
    payloadTypeSize32,
    payloadLowerFn,
  } = ctx;
  
  const stream = new HostStream({
    componentIdx,
    streamEndWaitableIdx,
    streamTableIdx,
    payloadLiftFn: payloadLiftFn,
    payloadLowerFn: payloadLowerFn,
  });
  
  const rep = STREAMS.insert(stream);
  stream.setRep(rep);
  
  return stream.createUserStream();
}

function streamRead(
ctx,
streamEndWaitableIdx,
ptr,
count,
) {
  _debugLog('[streamRead()] args', { ctx, streamEndWaitableIdx, ptr, count });
  const {
    componentIdx,
    memoryIdx,
    getMemoryFn,
    reallocIdx,
    getReallocFn,
    stringEncoding,
    isAsync,
    streamTableIdx,
    elemMeta,
    syncFastOnly,
    deferSyncFinish,
  } = ctx;
  
  if (componentIdx === undefined) { throw new TypeError("missing/invalid component idx"); }
  if (streamTableIdx === undefined) { throw new TypeError("missing/invalid stream table idx"); }
  if (streamEndWaitableIdx === undefined) { throw new TypeError("missing/invalid stream end idx"); }
  
  // pointers at or above 2GiB come in as negative values
  ptr >>>= 0;
  
  // count may come in as u32::MAX which is mangled by JS into a negative value
  count = Math.min(count >>> 0, ManagedBuffer.MAX_LENGTH);
  
  const cstate = getOrCreateAsyncState(componentIdx);
  if (!cstate.mayLeave) { throw new Error('component instance is not marked as may leave'); }
  
  const streamEnd = getStreamEnd({ tableIdx: streamTableIdx, streamEndWaitableIdx });
  if (!(streamEnd instanceof StreamReadableEnd)) {
    throw new WebAssemblyRuntimeError('invalid stream type, expected StreamReadableEnd');
  }
  if (streamEnd.streamTableIdx() !== streamTableIdx) {
    throw new Error(`stream end table idx [${streamEnd.streamTableIdx()}] != operation table idx [${streamTableIdx}]`);
  }
  if (streamEnd.isDoneState()) {
    const message = streamEnd.isWritable()
    ? 'cannot write to stream after being notified that the readable end dropped'
    : 'cannot read from stream after being notified that the writable end dropped';
    throw new WebAssemblyRuntimeError(message);
  }
  if (!isAsync && streamEnd.isInSet()) {
    throw new WebAssemblyRuntimeError("waitable cannot be used synchronously while added to a waitable set");
  }
  
  // Validate before copy's early return for a dropped peer, too.
  const memory = getMemoryFn?.();
  ManagedBuffer.validateGuestBuffer(memory, ptr, count, elemMeta ?? streamEnd.getElemMeta());
  
  // A synchronous canonical operation is exposed through a
  // plain Wasm fast path so an already-queued event can be
  // consumed without entering JSPI. If it would block, the
  // generated conditional trampoline retries on its
  // suspending slow path.
  if (syncFastOnly
  && !streamEnd.hasPendingEvent()
  && !streamEnd.isPeerDropped()
  && !streamEnd.hasPendingBuffer()) {
    // -2 tells the conditional trampoline to take its suspending
    // slow path (a synchronous copy must block, never report BLOCKED).
    return 0xFFFFFFFE;
  }
  
  return streamEnd.copy({
    isAsync,
    memory,
    ptr,
    count,
    eventCode: ASYNC_EVENT_CODE.STREAM_READ,
    componentIdx,
    stringEncoding,
    getReallocFn,
    elemMeta,
    deferSyncFinish,
  });
}

function streamWrite(
ctx,
streamEndWaitableIdx,
ptr,
count,
) {
  _debugLog('[streamWrite()] args', { ctx, streamEndWaitableIdx, ptr, count });
  const {
    componentIdx,
    memoryIdx,
    getMemoryFn,
    reallocIdx,
    getReallocFn,
    stringEncoding,
    isAsync,
    streamTableIdx,
    elemMeta,
    syncFastOnly,
    deferSyncFinish,
  } = ctx;
  
  if (componentIdx === undefined) { throw new TypeError("missing/invalid component idx"); }
  if (streamTableIdx === undefined) { throw new TypeError("missing/invalid stream table idx"); }
  if (streamEndWaitableIdx === undefined) { throw new TypeError("missing/invalid stream end idx"); }
  
  // pointers at or above 2GiB come in as negative values
  ptr >>>= 0;
  
  // count may come in as u32::MAX which is mangled by JS into a negative value
  count = Math.min(count >>> 0, ManagedBuffer.MAX_LENGTH);
  
  const cstate = getOrCreateAsyncState(componentIdx);
  if (!cstate.mayLeave) { throw new Error('component instance is not marked as may leave'); }
  
  const streamEnd = getStreamEnd({ tableIdx: streamTableIdx, streamEndWaitableIdx });
  if (!(streamEnd instanceof StreamWritableEnd)) {
    throw new WebAssemblyRuntimeError('invalid stream type, expected StreamWritableEnd');
  }
  if (streamEnd.streamTableIdx() !== streamTableIdx) {
    throw new Error(`stream end table idx [${streamEnd.streamTableIdx()}] != operation table idx [${streamTableIdx}]`);
  }
  if (streamEnd.isDoneState()) {
    const message = streamEnd.isWritable()
    ? 'cannot write to stream after being notified that the readable end dropped'
    : 'cannot read from stream after being notified that the writable end dropped';
    throw new WebAssemblyRuntimeError(message);
  }
  if (!isAsync && streamEnd.isInSet()) {
    throw new WebAssemblyRuntimeError("waitable cannot be used synchronously while added to a waitable set");
  }
  
  // Validate before copy's early return for a dropped peer, too.
  const memory = getMemoryFn?.();
  ManagedBuffer.validateGuestBuffer(memory, ptr, count, elemMeta ?? streamEnd.getElemMeta());
  
  // A synchronous canonical operation is exposed through a
  // plain Wasm fast path so an already-queued event can be
  // consumed without entering JSPI. If it would block, the
  // generated conditional trampoline retries on its
  // suspending slow path.
  if (syncFastOnly
  && !streamEnd.hasPendingEvent()
  && !streamEnd.isPeerDropped()
  && !streamEnd.hasPendingBuffer()) {
    // -2 tells the conditional trampoline to take its suspending
    // slow path (a synchronous copy must block, never report BLOCKED).
    return 0xFFFFFFFE;
  }
  
  return streamEnd.copy({
    isAsync,
    memory,
    ptr,
    count,
    eventCode: ASYNC_EVENT_CODE.STREAM_WRITE,
    componentIdx,
    stringEncoding,
    getReallocFn,
    elemMeta,
    deferSyncFinish,
  });
}

function streamCancelRead(ctx, streamEndWaitableIdx) {
  _debugLog('[streamCancelRead()] args', { ctx, streamEndWaitableIdx });
  const { streamTableIdx, isAsync, componentIdx } = ctx;
  
  const cstate = getOrCreateAsyncState(componentIdx);
  if (!cstate.mayLeave) { throw new Error('component instance is not marked as may leave'); }
  
  const streamEnd = getStreamEnd({ streamEndWaitableIdx, tableIdx: streamTableIdx });
  if (!(streamEnd instanceof StreamReadableEnd)) { throw new Error('invalid stream end, expected value of type [StreamReadableEnd]'); }
  
  if (!streamEnd.isCopying()) { throw new WebAssemblyRuntimeError('stream end is not copying, cannot cancel'); }
  if (streamEnd.getWaitable().hasSyncWaiter()) {
    throw new WebAssemblyRuntimeError("cannot cancel a copy that a synchronous operation is waiting on");
  }
  if (!isAsync && streamEnd.isInSet()) {
    throw new WebAssemblyRuntimeError("waitable cannot be used synchronously while added to a waitable set");
  }
  
  streamEnd.setCopyState(StreamReadableEnd.CopyState.CANCELLING_COPY);
  
  const finishCancel = () => {
    const event = streamEnd.getPendingEvent();
    const { code, payload0: index, payload1: payload } = event;
    if (streamEnd.isCopying()) {
      throw new Error(`stream end (idx [${streamEndWaitableIdx}]) is still in copying state`);
    }
    if (code !== ASYNC_EVENT_CODE.STREAM_READ) {
      throw new Error(`unexpected event code [${code}], expected [ASYNC_EVENT_CODE.STREAM_READ]`);
    }
    if (index !== streamEnd.waitableIdx()) { throw new Error('event index does not match stream end'); }
    
    _debugLog('[streamCancelRead()] successful cancel', { ctx, streamEndWaitableIdx, streamEnd, event });
    return payload;
  };
  
  if (!streamEnd.hasPendingEvent()) {
    streamEnd.cancel();
    
    if (!streamEnd.hasPendingEvent()) {
      if (isAsync) { return ASYNC_BLOCKED_CODE; }
      
      const taskMeta = getCurrentTask(componentIdx);
      if (!taskMeta) { throw new Error('missing current task metadata while cancelling a stream copy'); }
      const task = taskMeta.task;
      if (!task) { throw new Error('missing task while cancelling a stream copy'); }
      const waitable = streamEnd.getWaitable();
      waitable.setSyncWaiter(true);
      return task.suspendUntil({
        readyFn: () => streamEnd.hasPendingEvent(),
      }).finally(() => waitable.setSyncWaiter(false)).then(finishCancel);
    }
  }
  
  return finishCancel();
}

function streamCancelWrite(ctx, streamEndWaitableIdx) {
  _debugLog('[streamCancelWrite()] args', { ctx, streamEndWaitableIdx });
  const { streamTableIdx, isAsync, componentIdx } = ctx;
  
  const cstate = getOrCreateAsyncState(componentIdx);
  if (!cstate.mayLeave) { throw new Error('component instance is not marked as may leave'); }
  
  const streamEnd = getStreamEnd({ streamEndWaitableIdx, tableIdx: streamTableIdx });
  if (!(streamEnd instanceof StreamWritableEnd)) { throw new Error('invalid stream end, expected value of type [StreamWritableEnd]'); }
  
  if (!streamEnd.isCopying()) { throw new WebAssemblyRuntimeError('stream end is not copying, cannot cancel'); }
  if (streamEnd.getWaitable().hasSyncWaiter()) {
    throw new WebAssemblyRuntimeError("cannot cancel a copy that a synchronous operation is waiting on");
  }
  if (!isAsync && streamEnd.isInSet()) {
    throw new WebAssemblyRuntimeError("waitable cannot be used synchronously while added to a waitable set");
  }
  
  streamEnd.setCopyState(StreamWritableEnd.CopyState.CANCELLING_COPY);
  
  const finishCancel = () => {
    const event = streamEnd.getPendingEvent();
    const { code, payload0: index, payload1: payload } = event;
    if (streamEnd.isCopying()) {
      throw new Error(`stream end (idx [${streamEndWaitableIdx}]) is still in copying state`);
    }
    if (code !== ASYNC_EVENT_CODE.STREAM_WRITE) {
      throw new Error(`unexpected event code [${code}], expected [ASYNC_EVENT_CODE.STREAM_WRITE]`);
    }
    if (index !== streamEnd.waitableIdx()) { throw new Error('event index does not match stream end'); }
    
    _debugLog('[streamCancelWrite()] successful cancel', { ctx, streamEndWaitableIdx, streamEnd, event });
    return payload;
  };
  
  if (!streamEnd.hasPendingEvent()) {
    streamEnd.cancel();
    
    if (!streamEnd.hasPendingEvent()) {
      if (isAsync) { return ASYNC_BLOCKED_CODE; }
      
      const taskMeta = getCurrentTask(componentIdx);
      if (!taskMeta) { throw new Error('missing current task metadata while cancelling a stream copy'); }
      const task = taskMeta.task;
      if (!task) { throw new Error('missing task while cancelling a stream copy'); }
      const waitable = streamEnd.getWaitable();
      waitable.setSyncWaiter(true);
      return task.suspendUntil({
        readyFn: () => streamEnd.hasPendingEvent(),
      }).finally(() => waitable.setSyncWaiter(false)).then(finishCancel);
    }
  }
  
  return finishCancel();
}

function streamDropReadable(ctx, streamEndWaitableIdx) {
  _debugLog('[streamDropReadable()] args', { ctx, streamEndWaitableIdx });
  const { streamTableIdx, componentIdx } = ctx;
  
  const task = getCurrentTask(componentIdx);
  if (!task) { throw new Error('invalid/missing async task'); }
  
  const streamEnd = getStreamEnd({ tableIdx: streamTableIdx, streamEndWaitableIdx });
  
  if (!(streamEnd instanceof StreamReadableEnd)) {
    throw new WebAssemblyRuntimeError('invalid stream end class, expected [StreamReadableEnd]');
  }
  
  if (streamEnd.isCopying()) {
    throw new WebAssemblyRuntimeError('cannot remove busy stream');
  }
  
  const removedStreamEnd = removeStreamEndFromTable({
    tableIdx: streamTableIdx,
    streamWaitableIdx: streamEndWaitableIdx,
  });
  if (removedStreamEnd !== streamEnd) {
    throw new Error('removed stream end does not match validated stream end');
  }
  streamEnd.drop();
}

function streamDropWritable(ctx, streamEndWaitableIdx) {
  _debugLog('[streamDropWritable()] args', { ctx, streamEndWaitableIdx });
  const { streamTableIdx, componentIdx } = ctx;
  
  const task = getCurrentTask(componentIdx);
  if (!task) { throw new Error('invalid/missing async task'); }
  
  const streamEnd = getStreamEnd({ tableIdx: streamTableIdx, streamEndWaitableIdx });
  
  if (!(streamEnd instanceof StreamWritableEnd)) {
    throw new WebAssemblyRuntimeError('invalid stream end class, expected [StreamWritableEnd]');
  }
  
  if (streamEnd.isCopying()) {
    throw new WebAssemblyRuntimeError('cannot drop busy stream');
  }
  
  const removedStreamEnd = removeStreamEndFromTable({
    tableIdx: streamTableIdx,
    streamWaitableIdx: streamEndWaitableIdx,
  });
  if (removedStreamEnd !== streamEnd) {
    throw new Error('removed stream end does not match validated stream end');
  }
  streamEnd.drop();
}

function removeFutureEndFromTable(args) {
  _debugLog('[removeFutureEndFromTable()] args', args);
  const { tableIdx, futureWaitableIdx } = args;
  if (tableIdx === undefined) { throw new Error("missing table idx while removing future end"); }
  if (futureWaitableIdx === undefined) {
    throw new Error("missing future end waitable idx while removing future end");
  }
  
  const { table, componentIdx } = FUTURE_TABLES[tableIdx];
  if (!table) { throw new Error(`missing/invalid table [${tableIdx}] while removing future end`); }
  
  const cstate = getOrCreateAsyncState(componentIdx);
  
  const futureEnd = cstate.handles.get(futureWaitableIdx);
  if (!(futureEnd instanceof FutureEnd) || futureEnd.futureTableIdx() !== tableIdx) {
    throw new WebAssemblyRuntimeError('invalid future end for table [' + tableIdx + ']');
  }
  const handle = futureEnd.handle();
  
  let removed = cstate.handles.remove(futureWaitableIdx);
  if (!removed) {
    throw new Error(`failed to remove futureEnd from handles (waitable idx [${futureWaitableIdx}]), component [${componentIdx}])`);
  }
  
  removed = table.remove(handle);
  if (!removed) {
    throw new Error(`failed to remove futureEnd from table (handle [${handle}]), table [${tableIdx}], component [${componentIdx}])`);
  }
  
  return futureEnd;
}

class HostFuture {
  #componentIdx;
  #futureEndWaitableIdx;
  #futureTableIdx;
  
  #payloadLiftFn;
  #payloadLowerFn;
  
  #userFuture;
  
  #rep = null;
  
  constructor(args) {
    _debugLog('[HostFuture#constructor()] args', args);
    if (args.componentIdx === undefined) { throw new TypeError("missing component idx"); }
    this.#componentIdx = args.componentIdx;
    
    if (!args.payloadLiftFn) { throw new TypeError("missing payload lift fn"); }
    this.#payloadLiftFn = args.payloadLiftFn;
    
    if (!args.payloadLowerFn) { throw new TypeError("missing payload lower fn"); }
    this.#payloadLowerFn = args.payloadLowerFn;
    
    if (args.futureEndWaitableIdx === undefined) { throw new Error("missing future idx"); }
    if (args.futureTableIdx === undefined) { throw new Error("missing future table idx"); }
    this.#futureEndWaitableIdx = args.futureEndWaitableIdx;
    this.#futureTableIdx = args.futureTableIdx;
  }
  
  setRep(rep) { this.#rep = rep; }
  getFutureEndWaitableIdx() { return this.#futureEndWaitableIdx; }
  
  // Hand the end back to the guest it was lifted from: only the guest
  // can complete a copy on it now.
  returnToGuest() {
    getFutureEnd({
      tableIdx: this.#futureTableIdx,
      futureEndWaitableIdx: this.#futureEndWaitableIdx,
    })?.clearHostHeld();
    return this.#futureEndWaitableIdx;
  }
  
  createUserFuture() {
    if (this.#userFuture) { return this.#userFuture; }
    if (this.#rep === null) { throw new Error("unexpectedly missing rep for host future"); }
    
    const cstate = getOrCreateAsyncState(this.#componentIdx);
    if (!cstate) { throw new Error(`missing async state for component [${this.#componentIdx}]`); }
    
    const futureEnd = getFutureEnd({
      tableIdx: this.#futureTableIdx,
      futureEndWaitableIdx: this.#futureEndWaitableIdx
    });
    if (!futureEnd) {
      throw new Error(`missing future [${this.#futureEndWaitableIdx}] (table [${this.#futureTableIdx}], component [${this.#componentIdx}]`);
    }
    if (futureEnd.isDoneState()) {
      throw new WebAssemblyRuntimeError('cannot lift future after previous read succeeded');
    }
    if (futureEnd.isInSet()) { throw new WebAssemblyRuntimeError("cannot lift future while it's in a waitable set"); }
    futureEnd.markHostHeld();
    
    return futureEnd.promise();
  }
}

function futureNew(ctx) {
  _debugLog('[futureNew()] args', { ctx });
  const { componentIdx, futureTableIdx, elemMeta } = ctx;
  
  const taskMeta = getCurrentTask(componentIdx);
  if (!taskMeta) { throw new Error('invalid/missing async task meta'); }
  const task = taskMeta.task;
  if (!task) { throw new Error('invalid/missing async task'); }
  
  const cstate = getOrCreateAsyncState(componentIdx);
  if (!cstate.mayLeave) { throw new Error('component instance is not marked as may leave'); }
  
  const { readEnd, writeEnd } = createFuture(cstate, {
    tableIdx: futureTableIdx,
    elemMeta,
  });
  
  let writeEndWaitableIdx = writeEnd.waitableIdx();
  let readEndWaitableIdx = readEnd.waitableIdx();
  
  return BigInt(writeEndWaitableIdx) << 32n | BigInt(readEndWaitableIdx);
}


function futureNewFromLift(ctx) {
  _debugLog('[futureNewFromLift()] args', { ctx });
  const {
    componentIdx,
    futureEndWaitableIdx,
    futureTableIdx,
    payloadLiftFn,
    payloadTypeSize32,
    payloadLowerFn,
  } = ctx;
  
  const future = new HostFuture({
    componentIdx,
    futureEndWaitableIdx,
    futureTableIdx,
    payloadLiftFn: payloadLiftFn,
    payloadLowerFn: payloadLowerFn,
  });
  
  const rep = FUTURES.insert(future);
  future.setRep(rep);
  
  return future.createUserFuture();
}

function futureRead(
ctx,
futureEndWaitableIdx,
ptr,
) {
  _debugLog('[futureRead()] args', {
    ctx,
    futureEndWaitableIdx,
    ptr,
  });
  const {
    componentIdx,
    futureTableIdx,
    elemMeta,
    memoryIdx,
    getMemoryFn,
    reallocIdx,
    getReallocFn,
    stringEncoding,
    isAsync,
  } = ctx;
  
  // pointers at or above 2GiB come in as negative values
  ptr >>>= 0;
  
  const taskMeta = getCurrentTask(componentIdx);
  if (!taskMeta) { throw new Error('missing task metadata during future operation'); }
  
  const task = taskMeta.task;
  if (!task) { throw new Error('missing task in metadata during future operation'); }
  
  const cstate = getOrCreateAsyncState(componentIdx);
  if (!cstate.mayLeave) { throw new Error('component instance is not marked as may leave'); }
  
  if (!task.mayBlock() && !isAsync) {
    throw new WebAssemblyRuntimeError('cannot block a synchronous task before returning');
  }
  
  const futureEnd = getFutureEnd({ tableIdx: futureTableIdx, futureEndWaitableIdx });
  if (!futureEnd) {
    throw new Error(`missing future with waitable idx [${futureEndWaitableIdx}] (component [${componentIdx}])`);
  }
  if (!(futureEnd instanceof FutureReadableEnd)) {
    throw new WebAssemblyRuntimeError('invalid future end, expected [FutureReadableEnd]');
  }
  if (futureEnd.isDoneState()) {
    const message = futureEnd.isWritable()
    ? 'cannot write to future after previous write succeeded or readable end dropped'
    : 'cannot read from future after previous read succeeded';
    throw new WebAssemblyRuntimeError(message);
  }
  if (!futureEnd.isIdleState()) {
    throw new WebAssemblyRuntimeError("cannot have concurrent operations active on a future/stream");
  }
  if (!isAsync && futureEnd.isInSet()) {
    throw new WebAssemblyRuntimeError("waitable cannot be used synchronously while added to a waitable set");
  }
  
  if (futureEnd.hasPendingEvent()) {
    const { code, payload0: index, payload1: payload } = futureEnd.getPendingEvent();
    if (code !== ASYNC_EVENT_CODE.FUTURE_READ) {
      throw new Error(`mismatched event code [${code}] (expected ASYNC_EVENT_CODE.FUTURE_READ)`);
    }
    if (index !== futureEnd.waitableIdx()) { throw new Error('mismatched future end index'); }
    return payload;
  }
  
  futureEnd.guestRead({
    componentIdx,
    stringEncoding,
    elemMeta,
    memory: getMemoryFn?.(),
    realloc: getReallocFn?.(),
    getReallocFn,
    ptr,
  });
  
  if (!futureEnd.hasPendingEvent()) {
    if (isAsync) {
      futureEnd.setCopyState(FutureEnd.CopyState.ASYNC_COPYING);
      return ASYNC_BLOCKED_CODE;
    } else {
      futureEnd.setCopyState(FutureEnd.CopyState.SYNC_COPYING);
      const waitable = futureEnd.getWaitable();
      waitable.setSyncWaiter(true);
      return task.suspendUntil({
        readyFn: () => futureEnd.hasPendingEvent(),
      }).finally(() => waitable.setSyncWaiter(false)).then((completed) => {
        // The wait is resumed without the copy's event when the
        // task is torn down (e.g. the store trapped meanwhile).
        if (!completed || !futureEnd.hasPendingEvent()) {
          throw task.isErrored() ?? new WebAssemblyRuntimeError('synchronous future operation interrupted before completion');
        }
        const { code, payload0: index, payload1: payload } = futureEnd.getPendingEvent();
        if (code !== ASYNC_EVENT_CODE.FUTURE_READ) {
          throw new Error(`mismatched event code [${code}] (expected ASYNC_EVENT_CODE.FUTURE_READ)`);
        }
        if (index !== futureEnd.waitableIdx()) { throw new Error('mismatched future end index'); }
        return payload;
      });
    }
  }
  
  const { code, payload0: index, payload1: payload } = futureEnd.getPendingEvent();
  if (code !== ASYNC_EVENT_CODE.FUTURE_READ) {
    throw new Error(`mismatched event code [${code}] (expected ASYNC_EVENT_CODE.FUTURE_READ)`);
  }
  if (index !== futureEnd.waitableIdx()) { throw new Error('mismatched future end index'); }
  
  return payload;
}


function futureWrite(
ctx,
futureEndWaitableIdx,
ptr,
) {
  _debugLog('[futureWrite()] args', {
    ctx,
    futureEndWaitableIdx,
    ptr,
  });
  const {
    componentIdx,
    futureTableIdx,
    elemMeta,
    memoryIdx,
    getMemoryFn,
    reallocIdx,
    getReallocFn,
    stringEncoding,
    isAsync,
  } = ctx;
  
  // pointers at or above 2GiB come in as negative values
  ptr >>>= 0;
  
  const taskMeta = getCurrentTask(componentIdx);
  if (!taskMeta) { throw new Error('missing task metadata during future operation'); }
  
  const task = taskMeta.task;
  if (!task) { throw new Error('missing task in metadata during future operation'); }
  
  const cstate = getOrCreateAsyncState(componentIdx);
  if (!cstate.mayLeave) { throw new Error('component instance is not marked as may leave'); }
  
  if (!task.mayBlock() && !isAsync) {
    throw new WebAssemblyRuntimeError('cannot block a synchronous task before returning');
  }
  
  const futureEnd = getFutureEnd({ tableIdx: futureTableIdx, futureEndWaitableIdx });
  if (!futureEnd) {
    throw new Error(`missing future with waitable idx [${futureEndWaitableIdx}] (component [${componentIdx}])`);
  }
  if (!(futureEnd instanceof FutureWritableEnd)) {
    throw new WebAssemblyRuntimeError('invalid future end, expected [FutureWritableEnd]');
  }
  if (futureEnd.isDoneState()) {
    const message = futureEnd.isWritable()
    ? 'cannot write to future after previous write succeeded or readable end dropped'
    : 'cannot read from future after previous read succeeded';
    throw new WebAssemblyRuntimeError(message);
  }
  if (!futureEnd.isIdleState()) {
    throw new WebAssemblyRuntimeError("cannot have concurrent operations active on a future/stream");
  }
  if (!isAsync && futureEnd.isInSet()) {
    throw new WebAssemblyRuntimeError("waitable cannot be used synchronously while added to a waitable set");
  }
  
  if (futureEnd.hasPendingEvent()) {
    const { code, payload0: index, payload1: payload } = futureEnd.getPendingEvent();
    if (code !== ASYNC_EVENT_CODE.FUTURE_WRITE) {
      throw new Error(`mismatched event code [${code}] (expected ASYNC_EVENT_CODE.FUTURE_WRITE)`);
    }
    if (index !== futureEnd.waitableIdx()) { throw new Error('mismatched future end index'); }
    return payload;
  }
  
  futureEnd.guestWrite({
    componentIdx,
    stringEncoding,
    elemMeta,
    memory: getMemoryFn?.(),
    realloc: getReallocFn?.(),
    getReallocFn,
    ptr,
  });
  
  if (!futureEnd.hasPendingEvent()) {
    if (isAsync) {
      futureEnd.setCopyState(FutureEnd.CopyState.ASYNC_COPYING);
      return ASYNC_BLOCKED_CODE;
    } else {
      futureEnd.setCopyState(FutureEnd.CopyState.SYNC_COPYING);
      const waitable = futureEnd.getWaitable();
      waitable.setSyncWaiter(true);
      return task.suspendUntil({
        readyFn: () => futureEnd.hasPendingEvent(),
      }).finally(() => waitable.setSyncWaiter(false)).then((completed) => {
        // The wait is resumed without the copy's event when the
        // task is torn down (e.g. the store trapped meanwhile).
        if (!completed || !futureEnd.hasPendingEvent()) {
          throw task.isErrored() ?? new WebAssemblyRuntimeError('synchronous future operation interrupted before completion');
        }
        const { code, payload0: index, payload1: payload } = futureEnd.getPendingEvent();
        if (code !== ASYNC_EVENT_CODE.FUTURE_WRITE) {
          throw new Error(`mismatched event code [${code}] (expected ASYNC_EVENT_CODE.FUTURE_WRITE)`);
        }
        if (index !== futureEnd.waitableIdx()) { throw new Error('mismatched future end index'); }
        return payload;
      });
    }
  }
  
  const { code, payload0: index, payload1: payload } = futureEnd.getPendingEvent();
  if (code !== ASYNC_EVENT_CODE.FUTURE_WRITE) {
    throw new Error(`mismatched event code [${code}] (expected ASYNC_EVENT_CODE.FUTURE_WRITE)`);
  }
  if (index !== futureEnd.waitableIdx()) { throw new Error('mismatched future end index'); }
  
  return payload;
}


function futureCancelRead(
ctx,
futureEndWaitableIdx,
) {
  _debugLog('[futureCancelRead()] args', {
    ctx,
    futureEndWaitableIdx,
  });
  const { componentIdx, futureTableIdx, isAsync } = ctx;
  
  const cstate = getOrCreateAsyncState(componentIdx);
  if (!cstate.mayLeave) { throw new Error('component instance is not marked as may leave'); }
  
  const futureEnd = getFutureEnd({ tableIdx: futureTableIdx, futureEndWaitableIdx });
  if (!futureEnd) { throw new WebAssemblyRuntimeError(`missing future end with idx [${futureEndWaitableIdx >>> 0}]`); }
  if (!(futureEnd instanceof FutureReadableEnd)) {
    throw new WebAssemblyRuntimeError('invalid future end, expected value of type [FutureReadableEnd]');
  }
  
  if (!futureEnd.isCopying()) { throw new WebAssemblyRuntimeError('future end is not copying, cannot cancel'); }
  if (futureEnd.getWaitable().hasSyncWaiter()) {
    throw new WebAssemblyRuntimeError("cannot cancel a copy that a synchronous operation is waiting on");
  }
  if (!isAsync && futureEnd.isInSet()) {
    throw new WebAssemblyRuntimeError("waitable cannot be used synchronously while added to a waitable set");
  }
  
  futureEnd.setCopyState(FutureReadableEnd.CopyState.CANCELLING_COPY);
  
  const finishCancel = () => {
    const { code, payload0: index, payload1: payload } = futureEnd.getPendingEvent();
    if (futureEnd.isCopying()) { throw new Error('future end is still in copying state'); }
    if (code !== ASYNC_EVENT_CODE.FUTURE_READ) { throw new Error('unexpected event code [' + code + '], expected [' + ASYNC_EVENT_CODE.FUTURE_READ + ']'); }
    if (index !== futureEndWaitableIdx) { throw new Error('index does not match future end'); }
    
    return payload;
  };
  
  if (!futureEnd.hasPendingEvent()) {
    futureEnd.cancel();
    
    if (!futureEnd.hasPendingEvent()) {
      if (isAsync) { return ASYNC_BLOCKED_CODE; }
      
      const taskMeta = getCurrentTask(componentIdx);
      if (!taskMeta?.task) { throw new Error('missing current task while cancelling future'); }
      const waitable = futureEnd.getWaitable();
      waitable.setSyncWaiter(true);
      return taskMeta.task
      .suspendUntil({ readyFn: () => futureEnd.hasPendingEvent() })
      .finally(() => waitable.setSyncWaiter(false))
      .then(finishCancel);
    }
  }
  
  return finishCancel();
}

function futureCancelWrite(
ctx,
futureEndWaitableIdx,
) {
  _debugLog('[futureCancelWrite()] args', {
    ctx,
    futureEndWaitableIdx,
  });
  const { componentIdx, futureTableIdx, isAsync } = ctx;
  
  const cstate = getOrCreateAsyncState(componentIdx);
  if (!cstate.mayLeave) { throw new Error('component instance is not marked as may leave'); }
  
  const futureEnd = getFutureEnd({ tableIdx: futureTableIdx, futureEndWaitableIdx });
  if (!futureEnd) { throw new WebAssemblyRuntimeError(`missing future end with idx [${futureEndWaitableIdx >>> 0}]`); }
  if (!(futureEnd instanceof FutureWritableEnd)) {
    throw new WebAssemblyRuntimeError('invalid future end, expected value of type [FutureWritableEnd]');
  }
  
  if (!futureEnd.isCopying()) { throw new WebAssemblyRuntimeError('future end is not copying, cannot cancel'); }
  if (futureEnd.getWaitable().hasSyncWaiter()) {
    throw new WebAssemblyRuntimeError("cannot cancel a copy that a synchronous operation is waiting on");
  }
  if (!isAsync && futureEnd.isInSet()) {
    throw new WebAssemblyRuntimeError("waitable cannot be used synchronously while added to a waitable set");
  }
  
  futureEnd.setCopyState(FutureWritableEnd.CopyState.CANCELLING_COPY);
  
  const finishCancel = () => {
    const { code, payload0: index, payload1: payload } = futureEnd.getPendingEvent();
    if (futureEnd.isCopying()) { throw new Error('future end is still in copying state'); }
    if (code !== ASYNC_EVENT_CODE.FUTURE_WRITE) { throw new Error('unexpected event code [' + code + '], expected [' + ASYNC_EVENT_CODE.FUTURE_WRITE + ']'); }
    if (index !== futureEndWaitableIdx) { throw new Error('index does not match future end'); }
    
    return payload;
  };
  
  if (!futureEnd.hasPendingEvent()) {
    futureEnd.cancel();
    
    if (!futureEnd.hasPendingEvent()) {
      if (isAsync) { return ASYNC_BLOCKED_CODE; }
      
      const taskMeta = getCurrentTask(componentIdx);
      if (!taskMeta?.task) { throw new Error('missing current task while cancelling future'); }
      const waitable = futureEnd.getWaitable();
      waitable.setSyncWaiter(true);
      return taskMeta.task
      .suspendUntil({ readyFn: () => futureEnd.hasPendingEvent() })
      .finally(() => waitable.setSyncWaiter(false))
      .then(finishCancel);
    }
  }
  
  return finishCancel();
}

function futureDropReadable(ctx, futureEndWaitableIdx) {
  _debugLog('[futureDropReadable()] args', { ctx });
  const { componentIdx, futureTableIdx } = ctx;
  
  const cstate = getOrCreateAsyncState(componentIdx);
  if (!cstate.mayLeave) { throw new Error('component instance is not marked as may leave'); }
  
  const futureEnd = getFutureEnd({
    tableIdx: futureTableIdx,
    futureEndWaitableIdx
  });
  if (!(futureEnd instanceof FutureReadableEnd)) {
    throw new WebAssemblyRuntimeError('invalid future end, expected [FutureReadableEnd]');
  }
  
  if (futureEnd.isCopying()) {
    throw new WebAssemblyRuntimeError('cannot remove busy future');
  }
  
  const removedFutureEnd = removeFutureEndFromTable({
    tableIdx: futureTableIdx,
    futureWaitableIdx: futureEndWaitableIdx
  });
  if (removedFutureEnd !== futureEnd) {
    throw new Error('removed future end does not match validated future end');
  }
  futureEnd.drop();
}

function futureDropWritable(ctx, futureEndWaitableIdx) {
  _debugLog('[futureDropWritable()] args', { ctx });
  const { componentIdx, futureTableIdx } = ctx;
  
  const cstate = getOrCreateAsyncState(componentIdx);
  if (!cstate.mayLeave) { throw new Error('component instance is not marked as may leave'); }
  
  const futureEnd = getFutureEnd({
    tableIdx: futureTableIdx,
    futureEndWaitableIdx
  });
  if (!(futureEnd instanceof FutureWritableEnd)) {
    throw new WebAssemblyRuntimeError('invalid future end, expected [FutureWritableEnd]');
  }
  
  if (futureEnd.isCopying()) {
    throw new WebAssemblyRuntimeError('cannot drop busy future');
  }
  
  const removedFutureEnd = removeFutureEndFromTable({
    tableIdx: futureTableIdx,
    futureWaitableIdx: futureEndWaitableIdx
  });
  if (removedFutureEnd !== futureEnd) {
    throw new Error('removed future end does not match validated future end');
  }
  futureEnd.drop();
}

function _stopInstance() {
  if (STORE_TRAP.stopped) { return; }
  STORE_TRAP.stopped = true;
  const err = new WebAssemblyRuntimeError('component instance has been stopped');
  STORE_TRAP.error ??= err;
  clearTimeout(STORE_ASYNC_STATE.deadlockCheck);
  STORE_ASYNC_STATE.deadlockCheck = null;
  
  // Poison every component before releasing any continuation or
  // calling host cleanup, which can reenter the instance.
  for (const state of ASYNC_STATE.values()) { state.markTrapped(err); }
  for (const reject of STORE_TRAP.stopWaiters) { reject(err); }
  STORE_TRAP.stopWaiters.clear();
  const pending = [...ASYNC_TASKS_BY_COMPONENT_IDX.values()].flat().map(meta => meta.task);
  for (const task of pending) { task.stop(err); }
  for (const state of ASYNC_STATE.values()) { state.stop(); }
  
  // Both ends of every stream and future, whichever side either end is on.
  const errors = [];
  for (const channels of [STREAMS, FUTURES]) {
    // data() is part of both inline and external table contracts.
    for (let i = 2, data = channels.data(); i < data.length; i += 2) {
      const channel = data[i];
      if (channel === undefined || channel === RepTable.FREE) { continue; }
      // (what a host has lifted is only a view of one of these)
      try { channel.onInstanceStop?.(); } catch (e) { errors.push(e); }
    }
  }
  
  // A capture table also contains borrowed resources. Only live
  // owned handles belong to the guest; lifting an own back to the
  // host removes its capture. Shared tables/reps are deduplicated.
  const resources = new Set();
  for (const { handles, captures } of STORE_TRAP.resourceTables) {
    for (let i = 2; i < handles.length; i += 2) {
      if ((handles[i] & T_FLAG) !== 0 || !(handles[i + 1] >= T_OWN)) { continue; }
      const resource = captures.get(handles[i + 1] - T_OWN);
      if (resource !== undefined) { resources.add(resource); }
    }
  }
  for (const { captures } of STORE_TRAP.resourceTables) { captures.clear(); }
  STORE_TRAP.resourceTables.length = 0;
  for (const resource of resources) {
    // A guest holding it twice may have dropped the other handle.
    if (STORE_TRAP.disposed.has(resource)) { continue; }
    try { resource[symbolDispose]?.(); }
    catch (error) { errors.push(error); }
  }
  if (errors.length) { throw new AggregateError(errors, 'failed to dispose stopped instance resources'); }
}


function _whenIdle() {
  if (_isIdle()) { return Promise.resolve(); }
  return new Promise((resolve) => { STORE_ASYNC_STATE.idleWaiters.add(resolve); });
}

function _guardMayLeave(componentIdx, fn) {
  return function (...args) {
    _checkMayLeave(componentIdx);
    return fn.apply(this, args);
  };
}

function _guardTrap(componentIdx, fn, convertsRangeErrors = false) {
  return function (...args) {
    try {
      return fn.apply(this, args);
    } catch (err) {
      throw _recordTrap(componentIdx, err, convertsRangeErrors);
    }
  };
}

const isNode = typeof process !== 'undefined' && process.versions && process.versions.node;

let _fs;
async function fetchCompile (url) {
  if (isNode) {
    _fs = _fs || await import('node:fs/promises');
    return WebAssembly.compile(await _fs.readFile(url));
  }
  return fetch(url).then(WebAssembly.compileStreaming);
}


let _fsForCompressed, _zlib;
async function fetchCompressedCompile (url) {
  if (isNode) {
    _fsForCompressed = _fsForCompressed || await import('node:fs/promises');
    _zlib = _zlib || await import('node:zlib');
    return WebAssembly.compile(_zlib.gunzipSync(await _fsForCompressed.readFile(url)));
  }
  const response = await fetch(url);
  const decompressed = new globalThis.Response(response.body.pipeThrough(new DecompressionStream('gzip')), {
    headers: { 'Content-Type': 'application/wasm' }
  });
  return WebAssembly.compileStreaming(decompressed);
}


const symbolCabiDispose = Symbol.for('cabiDispose');

const symbolRscHandle = Symbol('handle');

const instantiateCore = WebAssembly.instantiate;

function registerGlobalMemoryForComponent(args) {
  const { componentIdx, memory, memoryIdx } = args ?? {};
  if (componentIdx === undefined) { throw new TypeError('missing component idx'); }
  if (memory === undefined && memoryIdx === undefined) { throw new TypeError('missing both memory & memory idx'); }
  let inner = GLOBAL_COMPONENT_MEMORY_MAP.get(componentIdx);
  if (!inner) {
    inner = {};
    GLOBAL_COMPONENT_MEMORY_MAP.set(componentIdx, inner);
  }
  
  inner[memoryIdx] = { memory, memoryIdx, componentIdx };
}

function _suspendingImport(componentIdx, fn, syncOnly = false, switchesTask = false, convertsRangeErrors = true, callsHost = false) {
  return function (...args) {
    _checkMayLeave(componentIdx);
    const saved = CURRENT_TASK_META[componentIdx] ?? null;
    
    const savedThread = saved
    ? getCurrentThread(saved.componentIdx, saved.threadID, saved.taskID)
    : null;
    const mayBlock = savedThread
    ? (savedThread?.task.mayBlock() ?? (CURRENT_TASK_MAY_BLOCK.value !== 0))
    : false;
    if (!saved && !mayBlock && !callsHost) {
      throw new WebAssemblyRuntimeError('cannot block a synchronous task before returning');
    }
    
    if (syncOnly || !mayBlock) {
      let result;
      try {
        result = fn.apply(null, args);
      } catch (err) {
        CURRENT_TASK_META[componentIdx] = saved;
        if (!switchesTask) { CURRENT_TASK_META.current = saved; }
        // A trap is recorded before it propagates: nothing else in
        // the store may run after it, not even a queued call.
        throw _recordTrap(componentIdx, err, convertsRangeErrors);
      }
      
      CURRENT_TASK_META[componentIdx] = saved;
      if (!switchesTask) { CURRENT_TASK_META.current = saved; }
      
      if (result !== null &&
      (typeof result === 'object' || typeof result === 'function') &&
      typeof result.then === 'function') {
        // The helper may already have returned a rejected promise.
        // Mark it handled before replacing it with the canonical
        // synchronous-task trap.
        Promise.resolve(result).catch(() => {});
        throw new WebAssemblyRuntimeError('cannot block a synchronous task before returning');
      }
      return result;
    }
    
    // A built-in that traps before blocking traps the calling stack at
    // once, rather than suspending it with a rejected promise that lets
    // the caller of a not-yet-blocked callee carry on first.
    let started;
    try {
      started = fn.apply(null, args);
    } catch (err) {
      CURRENT_TASK_META[componentIdx] = saved;
      if (!switchesTask) { CURRENT_TASK_META.current = saved; }
      throw _recordTrap(componentIdx, err, convertsRangeErrors);
    }
    
    // A host import that returns a promise blocks the calling thread.
    const state = getOrCreateAsyncState(componentIdx);
    if (callsHost && started !== null && typeof started === 'object' && typeof started.then === 'function') {
      savedThread?.task.endInitialInvocationOnBlock();
    }
    // A result that is not a promise still suspends, as JSPI scheduling expects.
    const settled = (async () => started)();
    
    // The suspended stack resumes in a later job than the one which
    // settles the promise returned here. The registers must still name
    // this stack's task when it does, so stacks resume one at a time.
    let resolveResumption;
    let rejectResumption;
    const resumption = new Promise((resolve, reject) => {
      resolveResumption = resolve;
      rejectResumption = reject;
    });
    
    // Restore this stack's task and let the stack resume, once every
    // stack resumed before it has run. Were two stacks released in the
    // same turn, the second would restore its task before the first had
    // continued, and the first would run as the second's task.
    const resume = (deliver) => {
      const previous = CURRENT_TASK_META.resumed ?? Promise.resolve();
      CURRENT_TASK_META.resumed = previous.then(() => {
        CURRENT_TASK_META[componentIdx] = saved;
        if (!switchesTask) { CURRENT_TASK_META.current = saved; }
        try {
          resolveResumption(deliver());
        } catch (err) {
          rejectResumption(_recordTrap(componentIdx, err, convertsRangeErrors));
        }
        // The engine reacts to the promise before this does, so the stack
        // has run until it suspended again or returned by the time this
        // settles.
        return resumption.then(() => {}, () => {});
      });
    };
    
    // Resume once no sync call into another instance holds this
    // stack back.
    const release = (deliver) => {
      state.resumeWhenNotHeld(savedThread?.task, () => resume(deliver));
    };
    
    settled.then(
    (result) => release(() => {
      // The instance trapped while this stack was suspended: it
      // must not resume into guest code (Canonical ABI).
      state.throwIfInterrupted();
      return result;
    }),
    (err) => release(() => { throw err; }),
    );
    return resumption;
  };
}
const CONDITIONAL_SUSPENDING_WASM = {};

CONDITIONAL_SUSPENDING_WASM._conditionalSuspending1I32ToI32 = new WebAssembly.Module(new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00, 0x01, 0x06, 0x01, 0x60, 0x01, 0x7f, 0x01, 0x7f, 0x02, 0x11, 0x02, 0x00, 0x04, 0x66, 0x61, 0x73, 0x74, 0x00, 0x00, 0x00, 0x04, 0x73, 0x6c, 0x6f, 0x77, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x72, 0x75, 0x6e, 0x00, 0x02, 0x0a, 0x19, 0x01, 0x17, 0x01, 0x01, 0x7f, 0x20, 0x00, 0x10, 0x00, 0x22, 0x01, 0x41, 0x7e, 0x47, 0x04, 0x7f, 0x20, 0x01, 0x05, 0x20, 0x00, 0x10, 0x01, 0x0b, 0x0b]));

function _conditionalSuspending1I32ToI32(fast, slow) {
  return new WebAssembly.Instance(
  CONDITIONAL_SUSPENDING_WASM._conditionalSuspending1I32ToI32,
  { '': { fast, slow: new WebAssembly.Suspending(slow) } },
  ).exports.run;
}

CONDITIONAL_SUSPENDING_WASM._conditionalSuspending2I32ToI32 = new WebAssembly.Module(new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00, 0x01, 0x07, 0x01, 0x60, 0x02, 0x7f, 0x7f, 0x01, 0x7f, 0x02, 0x11, 0x02, 0x00, 0x04, 0x66, 0x61, 0x73, 0x74, 0x00, 0x00, 0x00, 0x04, 0x73, 0x6c, 0x6f, 0x77, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x72, 0x75, 0x6e, 0x00, 0x02, 0x0a, 0x1d, 0x01, 0x1b, 0x01, 0x01, 0x7f, 0x20, 0x00, 0x20, 0x01, 0x10, 0x00, 0x22, 0x02, 0x41, 0x7f, 0x47, 0x04, 0x7f, 0x20, 0x02, 0x05, 0x20, 0x00, 0x20, 0x01, 0x10, 0x01, 0x0b, 0x0b]));

function _conditionalSuspending2I32ToI32(fast, slow) {
  return new WebAssembly.Instance(
  CONDITIONAL_SUSPENDING_WASM._conditionalSuspending2I32ToI32,
  { '': { fast, slow: new WebAssembly.Suspending(slow) } },
  ).exports.run;
}
let _jcoLiftFn1Value;
function _jcoLiftFn1() { return _jcoLiftFn1Value || (_jcoLiftFn1Value = _liftFlatResult({
  caseMetas: [['ok', null, 0, 0, 0, []],['err', (_liftFlatEnum({
    caseMetas: [["io", null, 1, 1, 1],["illegal-byte-sequence", null, 1, 1, 1],["pipe", null, 1, 1, 1],],
    variantSize32: 1,
    variantAlign32: 1,
    variantPayloadOffset32: 1,
    variantFlatCount: 1,
  })), 1, 1, 1, ['i32']],],
  variantSize32: 2,
  variantAlign32: 1,
  variantPayloadOffset32: 1,
  variantFlatCount: 2,
  variantPayloadFlatTypes: ['i32'],
})); }
let _jcoLowerFn3Value;
function _jcoLowerFn3() { return _jcoLowerFn3Value || (_jcoLowerFn3Value = _lowerFlatResult({
  caseMetas: [
  [ 'ok', null, 2, 1, 1 ],
  [ 'err', (_lowerFlatEnum({
    caseMetas: [["io", null, 1, 1, 1],["illegal-byte-sequence", null, 1, 1, 1],["pipe", null, 1, 1, 1],],
    variantSize32: 1,
    variantAlign32: 1,
    variantPayloadOffset32: 1,
    variantFlatCount: 1,
  })), 2, 1, 1 ],
  ],
  variantSize32: 2,
  variantAlign32: 1,
  variantPayloadOffset32: 1,
  variantFlatCount: 2,
})); }
let _jcoLiftFn4Value;
function _jcoLiftFn4() { return _jcoLiftFn4Value || (_jcoLiftFn4Value = _liftFlatOption({
  caseMetas: [
  ['none', null, 0, 0, 0, [] ],
  ['some', _liftFlatStringAny, 8, 4, 2, ['i32','i32'] ],
  ],
  variantSize32: 12,
  variantAlign32: 4,
  variantPayloadOffset32: 4,
  variantFlatCount: 3,
  variantPayloadFlatTypes: ['i32','i32'],
  payloadMaybeNull: false,
})); }
let _jcoLiftFn6Value;
function _jcoLiftFn6() { return _jcoLiftFn6Value || (_jcoLiftFn6Value = _liftFlatResult({
  caseMetas: [['ok', null, 0, 0, 0, []],['err', (_liftFlatVariant({
    caseMetas: [["access", null, 0, 0, 0, []],["already", null, 0, 0, 0, []],["bad-descriptor", null, 0, 0, 0, []],["busy", null, 0, 0, 0, []],["deadlock", null, 0, 0, 0, []],["quota", null, 0, 0, 0, []],["exist", null, 0, 0, 0, []],["file-too-large", null, 0, 0, 0, []],["illegal-byte-sequence", null, 0, 0, 0, []],["in-progress", null, 0, 0, 0, []],["interrupted", null, 0, 0, 0, []],["invalid", null, 0, 0, 0, []],["io", null, 0, 0, 0, []],["is-directory", null, 0, 0, 0, []],["loop", null, 0, 0, 0, []],["too-many-links", null, 0, 0, 0, []],["message-size", null, 0, 0, 0, []],["name-too-long", null, 0, 0, 0, []],["no-device", null, 0, 0, 0, []],["no-entry", null, 0, 0, 0, []],["no-lock", null, 0, 0, 0, []],["insufficient-memory", null, 0, 0, 0, []],["insufficient-space", null, 0, 0, 0, []],["not-directory", null, 0, 0, 0, []],["not-empty", null, 0, 0, 0, []],["not-recoverable", null, 0, 0, 0, []],["unsupported", null, 0, 0, 0, []],["no-tty", null, 0, 0, 0, []],["no-such-device", null, 0, 0, 0, []],["overflow", null, 0, 0, 0, []],["not-permitted", null, 0, 0, 0, []],["pipe", null, 0, 0, 0, []],["read-only", null, 0, 0, 0, []],["invalid-seek", null, 0, 0, 0, []],["text-file-busy", null, 0, 0, 0, []],["cross-device", null, 0, 0, 0, []],["other", _jcoLiftFn4(), 12, 4, 3, ['i32','i32','i32']],],
    variantSize32: 16,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 4,
    variantPayloadFlatTypes: ['i32','i32','i32'],
  } )), 16, 4, 4, ['i32','i32','i32','i32']],],
  variantSize32: 20,
  variantAlign32: 4,
  variantPayloadOffset32: 4,
  variantFlatCount: 5,
  variantPayloadFlatTypes: ['i32','i32','i32','i32'],
})); }
let _jcoLowerFn7Value;
function _jcoLowerFn7() { return _jcoLowerFn7Value || (_jcoLowerFn7Value = _lowerFlatOption({
  caseMetas: [
  [ 'none', null, 0, 0, 0 ],
  [ 'some', _lowerFlatStringAny, 8, 4, 2],
  ],
  variantSize32: 12,
  variantAlign32: 4,
  variantPayloadOffset32: 4,
  variantFlatCount: 3,
  payloadMaybeNull: false,
})); }
let _jcoLowerFn8Value;
function _jcoLowerFn8() { return _jcoLowerFn8Value || (_jcoLowerFn8Value = _lowerFlatVariant({
  caseMetas: [[ "access", null, 0, 0, 0 ],[ "already", null, 0, 0, 0 ],[ "bad-descriptor", null, 0, 0, 0 ],[ "busy", null, 0, 0, 0 ],[ "deadlock", null, 0, 0, 0 ],[ "quota", null, 0, 0, 0 ],[ "exist", null, 0, 0, 0 ],[ "file-too-large", null, 0, 0, 0 ],[ "illegal-byte-sequence", null, 0, 0, 0 ],[ "in-progress", null, 0, 0, 0 ],[ "interrupted", null, 0, 0, 0 ],[ "invalid", null, 0, 0, 0 ],[ "io", null, 0, 0, 0 ],[ "is-directory", null, 0, 0, 0 ],[ "loop", null, 0, 0, 0 ],[ "too-many-links", null, 0, 0, 0 ],[ "message-size", null, 0, 0, 0 ],[ "name-too-long", null, 0, 0, 0 ],[ "no-device", null, 0, 0, 0 ],[ "no-entry", null, 0, 0, 0 ],[ "no-lock", null, 0, 0, 0 ],[ "insufficient-memory", null, 0, 0, 0 ],[ "insufficient-space", null, 0, 0, 0 ],[ "not-directory", null, 0, 0, 0 ],[ "not-empty", null, 0, 0, 0 ],[ "not-recoverable", null, 0, 0, 0 ],[ "unsupported", null, 0, 0, 0 ],[ "no-tty", null, 0, 0, 0 ],[ "no-such-device", null, 0, 0, 0 ],[ "overflow", null, 0, 0, 0 ],[ "not-permitted", null, 0, 0, 0 ],[ "pipe", null, 0, 0, 0 ],[ "read-only", null, 0, 0, 0 ],[ "invalid-seek", null, 0, 0, 0 ],[ "text-file-busy", null, 0, 0, 0 ],[ "cross-device", null, 0, 0, 0 ],[ "other", _jcoLowerFn7(), 12, 4, 3 ],],
  variantSize32: 16,
  variantAlign32: 4,
  variantPayloadOffset32: 4,
  variantFlatCount: 4,
} )); }
let _jcoLowerFn9Value;
function _jcoLowerFn9() { return _jcoLowerFn9Value || (_jcoLowerFn9Value = _lowerFlatResult({
  caseMetas: [
  [ 'ok', null, 20, 4, 4 ],
  [ 'err', _jcoLowerFn8(), 20, 4, 4 ],
  ],
  variantSize32: 20,
  variantAlign32: 4,
  variantPayloadOffset32: 4,
  variantFlatCount: 5,
})); }
let _jcoLiftFn14Value;
function _jcoLiftFn14() { return _jcoLiftFn14Value || (_jcoLiftFn14Value = _liftFlatOption({
  caseMetas: [
  ['none', null, 0, 0, 0, [] ],
  ['some', _liftFlatU64, 8, 8, 1, ['i64'] ],
  ],
  variantSize32: 16,
  variantAlign32: 8,
  variantPayloadOffset32: 8,
  variantFlatCount: 2,
  variantPayloadFlatTypes: ['i64'],
  payloadMaybeNull: false,
})); }
let _jcoLiftFn15Value;
function _jcoLiftFn15() { return _jcoLiftFn15Value || (_jcoLiftFn15Value = _liftFlatOption({
  caseMetas: [
  ['none', null, 0, 0, 0, [] ],
  ['some', _liftFlatU32, 4, 4, 1, ['i32'] ],
  ],
  variantSize32: 8,
  variantAlign32: 4,
  variantPayloadOffset32: 4,
  variantFlatCount: 2,
  variantPayloadFlatTypes: ['i32'],
  payloadMaybeNull: false,
})); }
let _jcoLiftFn18Value;
function _jcoLiftFn18() { return _jcoLiftFn18Value || (_jcoLiftFn18Value = _liftFlatVariant({
  caseMetas: [["DNS-timeout", null, 0, 0, 0, []],["DNS-error", (_liftFlatRecord({ fieldMetas: [['rcode', _jcoLiftFn4(), 12, 4],['infoCode', (_liftFlatOption({
    caseMetas: [
    ['none', null, 0, 0, 0, [] ],
    ['some', _liftFlatU16, 2, 2, 1, ['i32'] ],
    ],
    variantSize32: 4,
    variantAlign32: 2,
    variantPayloadOffset32: 2,
    variantFlatCount: 2,
    variantPayloadFlatTypes: ['i32'],
    payloadMaybeNull: false,
  })), 4, 2],], size32: 16, align32: 4 })), 16, 4, 5, ['i32','i32','i32','i32','i32']],["destination-not-found", null, 0, 0, 0, []],["destination-unavailable", null, 0, 0, 0, []],["destination-IP-prohibited", null, 0, 0, 0, []],["destination-IP-unroutable", null, 0, 0, 0, []],["connection-refused", null, 0, 0, 0, []],["connection-terminated", null, 0, 0, 0, []],["connection-timeout", null, 0, 0, 0, []],["connection-read-timeout", null, 0, 0, 0, []],["connection-write-timeout", null, 0, 0, 0, []],["connection-limit-reached", null, 0, 0, 0, []],["TLS-protocol-error", null, 0, 0, 0, []],["TLS-certificate-error", null, 0, 0, 0, []],["TLS-alert-received", (_liftFlatRecord({ fieldMetas: [['alertId', (_liftFlatOption({
    caseMetas: [
    ['none', null, 0, 0, 0, [] ],
    ['some', _liftFlatU8, 1, 1, 1, ['i32'] ],
    ],
    variantSize32: 2,
    variantAlign32: 1,
    variantPayloadOffset32: 1,
    variantFlatCount: 2,
    variantPayloadFlatTypes: ['i32'],
    payloadMaybeNull: false,
  })), 2, 1],['alertMessage', _jcoLiftFn4(), 12, 4],], size32: 16, align32: 4 })), 16, 4, 5, ['i32','i32','i32','i32','i32']],["HTTP-request-denied", null, 0, 0, 0, []],["HTTP-request-length-required", null, 0, 0, 0, []],["HTTP-request-body-size", _jcoLiftFn14(), 16, 8, 2, ['i32','i64']],["HTTP-request-method-invalid", null, 0, 0, 0, []],["HTTP-request-URI-invalid", null, 0, 0, 0, []],["HTTP-request-URI-too-long", null, 0, 0, 0, []],["HTTP-request-header-section-size", _jcoLiftFn15(), 8, 4, 2, ['i32','i32']],["HTTP-request-header-size", (_liftFlatOption({
    caseMetas: [
    ['none', null, 0, 0, 0, [] ],
    ['some', (_liftFlatRecord({ fieldMetas: [['fieldName', _jcoLiftFn4(), 12, 4],['fieldSize', _jcoLiftFn15(), 8, 4],], size32: 20, align32: 4 })), 20, 4, 5, ['i32','i32','i32','i32','i32'] ],
    ],
    variantSize32: 24,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 6,
    variantPayloadFlatTypes: ['i32','i32','i32','i32','i32'],
    payloadMaybeNull: false,
  })), 24, 4, 6, ['i32','i32','i32','i32','i32','i32']],["HTTP-request-trailer-section-size", _jcoLiftFn15(), 8, 4, 2, ['i32','i32']],["HTTP-request-trailer-size", (_liftFlatRecord({ fieldMetas: [['fieldName', _jcoLiftFn4(), 12, 4],['fieldSize', _jcoLiftFn15(), 8, 4],], size32: 20, align32: 4 })), 20, 4, 5, ['i32','i32','i32','i32','i32']],["HTTP-response-incomplete", null, 0, 0, 0, []],["HTTP-response-header-section-size", _jcoLiftFn15(), 8, 4, 2, ['i32','i32']],["HTTP-response-header-size", (_liftFlatRecord({ fieldMetas: [['fieldName', _jcoLiftFn4(), 12, 4],['fieldSize', _jcoLiftFn15(), 8, 4],], size32: 20, align32: 4 })), 20, 4, 5, ['i32','i32','i32','i32','i32']],["HTTP-response-body-size", _jcoLiftFn14(), 16, 8, 2, ['i32','i64']],["HTTP-response-trailer-section-size", _jcoLiftFn15(), 8, 4, 2, ['i32','i32']],["HTTP-response-trailer-size", (_liftFlatRecord({ fieldMetas: [['fieldName', _jcoLiftFn4(), 12, 4],['fieldSize', _jcoLiftFn15(), 8, 4],], size32: 20, align32: 4 })), 20, 4, 5, ['i32','i32','i32','i32','i32']],["HTTP-response-transfer-coding", _jcoLiftFn4(), 12, 4, 3, ['i32','i32','i32']],["HTTP-response-content-coding", _jcoLiftFn4(), 12, 4, 3, ['i32','i32','i32']],["HTTP-response-timeout", null, 0, 0, 0, []],["HTTP-upgrade-failed", null, 0, 0, 0, []],["HTTP-protocol-error", null, 0, 0, 0, []],["loop-detected", null, 0, 0, 0, []],["configuration-error", null, 0, 0, 0, []],["internal-error", _jcoLiftFn4(), 12, 4, 3, ['i32','i32','i32']],],
  variantSize32: 32,
  variantAlign32: 8,
  variantPayloadOffset32: 8,
  variantFlatCount: 7,
  variantPayloadFlatTypes: ['i32','i64','i32','i32','i32','i32'],
} )); }
let _jcoLiftFn19Value;
function _jcoLiftFn19() { return _jcoLiftFn19Value || (_jcoLiftFn19Value = _liftFlatResult({
  caseMetas: [['ok', null, 0, 0, 0, []],['err', _jcoLiftFn18(), 32, 8, 7, ['i32','i32','i64','i32','i32','i32','i32']],],
  variantSize32: 40,
  variantAlign32: 8,
  variantPayloadOffset32: 8,
  variantFlatCount: 8,
  variantPayloadFlatTypes: ['i32','i32','i64','i32','i32','i32','i32'],
})); }
let _jcoLowerFn25Value;
function _jcoLowerFn25() { return _jcoLowerFn25Value || (_jcoLowerFn25Value = _lowerFlatOption({
  caseMetas: [
  [ 'none', null, 0, 0, 0 ],
  [ 'some', _lowerFlatU32, 4, 4, 1],
  ],
  variantSize32: 8,
  variantAlign32: 4,
  variantPayloadOffset32: 4,
  variantFlatCount: 2,
  payloadMaybeNull: false,
})); }
let _jcoLowerFn28Value;
function _jcoLowerFn28() { return _jcoLowerFn28Value || (_jcoLowerFn28Value = _lowerFlatVariant({
  caseMetas: [[ "DNS-timeout", null, 0, 0, 0 ],[ "DNS-error", (_lowerFlatRecord({ fieldMetas: [['rcode', _jcoLowerFn7(), 12, 4 ],['infoCode', (_lowerFlatOption({
    caseMetas: [
    [ 'none', null, 0, 0, 0 ],
    [ 'some', _lowerFlatU16, 2, 2, 1],
    ],
    variantSize32: 4,
    variantAlign32: 2,
    variantPayloadOffset32: 2,
    variantFlatCount: 2,
    payloadMaybeNull: false,
  })), 4, 2 ],], size32: 16, align32: 4 })), 16, 4, 5 ],[ "destination-not-found", null, 0, 0, 0 ],[ "destination-unavailable", null, 0, 0, 0 ],[ "destination-IP-prohibited", null, 0, 0, 0 ],[ "destination-IP-unroutable", null, 0, 0, 0 ],[ "connection-refused", null, 0, 0, 0 ],[ "connection-terminated", null, 0, 0, 0 ],[ "connection-timeout", null, 0, 0, 0 ],[ "connection-read-timeout", null, 0, 0, 0 ],[ "connection-write-timeout", null, 0, 0, 0 ],[ "connection-limit-reached", null, 0, 0, 0 ],[ "TLS-protocol-error", null, 0, 0, 0 ],[ "TLS-certificate-error", null, 0, 0, 0 ],[ "TLS-alert-received", (_lowerFlatRecord({ fieldMetas: [['alertId', (_lowerFlatOption({
    caseMetas: [
    [ 'none', null, 0, 0, 0 ],
    [ 'some', _lowerFlatU8, 1, 1, 1],
    ],
    variantSize32: 2,
    variantAlign32: 1,
    variantPayloadOffset32: 1,
    variantFlatCount: 2,
    payloadMaybeNull: false,
  })), 2, 1 ],['alertMessage', _jcoLowerFn7(), 12, 4 ],], size32: 16, align32: 4 })), 16, 4, 5 ],[ "HTTP-request-denied", null, 0, 0, 0 ],[ "HTTP-request-length-required", null, 0, 0, 0 ],[ "HTTP-request-body-size", (_lowerFlatOption({
    caseMetas: [
    [ 'none', null, 0, 0, 0 ],
    [ 'some', _lowerFlatU64, 8, 8, 1],
    ],
    variantSize32: 16,
    variantAlign32: 8,
    variantPayloadOffset32: 8,
    variantFlatCount: 2,
    payloadMaybeNull: false,
  })), 16, 8, 2 ],[ "HTTP-request-method-invalid", null, 0, 0, 0 ],[ "HTTP-request-URI-invalid", null, 0, 0, 0 ],[ "HTTP-request-URI-too-long", null, 0, 0, 0 ],[ "HTTP-request-header-section-size", _jcoLowerFn25(), 8, 4, 2 ],[ "HTTP-request-header-size", (_lowerFlatOption({
    caseMetas: [
    [ 'none', null, 0, 0, 0 ],
    [ 'some', (_lowerFlatRecord({ fieldMetas: [['fieldName', _jcoLowerFn7(), 12, 4 ],['fieldSize', _jcoLowerFn25(), 8, 4 ],], size32: 20, align32: 4 })), 20, 4, 5],
    ],
    variantSize32: 24,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 6,
    payloadMaybeNull: false,
  })), 24, 4, 6 ],[ "HTTP-request-trailer-section-size", _jcoLowerFn25(), 8, 4, 2 ],[ "HTTP-request-trailer-size", (_lowerFlatRecord({ fieldMetas: [['fieldName', _jcoLowerFn7(), 12, 4 ],['fieldSize', _jcoLowerFn25(), 8, 4 ],], size32: 20, align32: 4 })), 20, 4, 5 ],[ "HTTP-response-incomplete", null, 0, 0, 0 ],[ "HTTP-response-header-section-size", _jcoLowerFn25(), 8, 4, 2 ],[ "HTTP-response-header-size", (_lowerFlatRecord({ fieldMetas: [['fieldName', _jcoLowerFn7(), 12, 4 ],['fieldSize', _jcoLowerFn25(), 8, 4 ],], size32: 20, align32: 4 })), 20, 4, 5 ],[ "HTTP-response-body-size", (_lowerFlatOption({
    caseMetas: [
    [ 'none', null, 0, 0, 0 ],
    [ 'some', _lowerFlatU64, 8, 8, 1],
    ],
    variantSize32: 16,
    variantAlign32: 8,
    variantPayloadOffset32: 8,
    variantFlatCount: 2,
    payloadMaybeNull: false,
  })), 16, 8, 2 ],[ "HTTP-response-trailer-section-size", _jcoLowerFn25(), 8, 4, 2 ],[ "HTTP-response-trailer-size", (_lowerFlatRecord({ fieldMetas: [['fieldName', _jcoLowerFn7(), 12, 4 ],['fieldSize', _jcoLowerFn25(), 8, 4 ],], size32: 20, align32: 4 })), 20, 4, 5 ],[ "HTTP-response-transfer-coding", _jcoLowerFn7(), 12, 4, 3 ],[ "HTTP-response-content-coding", _jcoLowerFn7(), 12, 4, 3 ],[ "HTTP-response-timeout", null, 0, 0, 0 ],[ "HTTP-upgrade-failed", null, 0, 0, 0 ],[ "HTTP-protocol-error", null, 0, 0, 0 ],[ "loop-detected", null, 0, 0, 0 ],[ "configuration-error", null, 0, 0, 0 ],[ "internal-error", _jcoLowerFn7(), 12, 4, 3 ],],
  variantSize32: 32,
  variantAlign32: 8,
  variantPayloadOffset32: 8,
  variantFlatCount: 7,
} )); }
let _jcoLowerFn29Value;
function _jcoLowerFn29() { return _jcoLowerFn29Value || (_jcoLowerFn29Value = _lowerFlatResult({
  caseMetas: [
  [ 'ok', null, 40, 8, 8 ],
  [ 'err', _jcoLowerFn28(), 40, 8, 8 ],
  ],
  variantSize32: 40,
  variantAlign32: 8,
  variantPayloadOffset32: 8,
  variantFlatCount: 8,
})); }
let _jcoLiftFn30Value;
function _jcoLiftFn30() { return _jcoLiftFn30Value || (_jcoLiftFn30Value = _liftFlatOwn({
  componentIdx: 0,
  tableIdx: 3,
  classNameFn: () => Fields,
  createResourceFn: 
  (handle) => {
    const entry = rscTableGet(handleTable3, handle); if (!entry.own) { throw new WebAssemblyRuntimeError('cannot lift a borrow handle as own'); }
    if (entry.scope !== 0) { throw new WebAssemblyRuntimeError('cannot remove owned resource while borrowed'); }
    const rep = entry.rep;
    let resourceObj = captureTable3.get(rep);
    if (!resourceObj) {
      resourceObj = Object.create(Fields.prototype);
      Object.defineProperty(resourceObj, symbolRscHandle, { writable: true, value: handle });
      Object.defineProperty(resourceObj, symbolRscRep, { writable: true, value: rep });
    } else {
      captureTable3.delete(rep);
    }
    rscTableRemove(handleTable3, handle);
    return resourceObj;
  }
  ,
})); }
let _jcoLiftFn32Value;
function _jcoLiftFn32() { return _jcoLiftFn32Value || (_jcoLiftFn32Value = _liftFlatResult({
  caseMetas: [['ok', (_liftFlatOption({
    caseMetas: [
    ['none', null, 0, 0, 0, [] ],
    ['some', _jcoLiftFn30(), 4, 4, 1, ['i32'] ],
    ],
    variantSize32: 8,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 2,
    variantPayloadFlatTypes: ['i32'],
    payloadMaybeNull: false,
  })), 8, 4, 2, ['i32','i32']],['err', _jcoLiftFn18(), 32, 8, 7, ['i32','i32','i64','i32','i32','i32','i32']],],
  variantSize32: 40,
  variantAlign32: 8,
  variantPayloadOffset32: 8,
  variantFlatCount: 8,
  variantPayloadFlatTypes: ['i32','i32','i64','i32','i32','i32','i32'],
})); }
let _jcoLowerFn33Value;
function _jcoLowerFn33() { return _jcoLowerFn33Value || (_jcoLowerFn33Value = _lowerFlatOwn({
  componentIdx: 0,
  tableIdx: 3,
  lowerFn: 
  function lowerImportedOwnedHost_Fields(obj) {
    if (!(obj instanceof Fields)) {
      throw new TypeError('Resource error: Not a valid \"Fields\" resource.');
    }
    let handle = obj[symbolRscHandle];
    if (!handle) {
      const rep = (obj[symbolRscRep] ?? ++captureCnt3) >>> 0;
      captureTable3.set(rep, obj);
      handle = rscTableCreateOwn(handleTable3, rep);
    }
    return handle;
  }
  ,
})); }
let _jcoLowerFn35Value;
function _jcoLowerFn35() { return _jcoLowerFn35Value || (_jcoLowerFn35Value = _lowerFlatResult({
  caseMetas: [
  [ 'ok', (_lowerFlatOption({
    caseMetas: [
    [ 'none', null, 0, 0, 0 ],
    [ 'some', _jcoLowerFn33(), 4, 4, 1],
    ],
    variantSize32: 8,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 2,
    payloadMaybeNull: false,
  })), 40, 8, 8 ],
  [ 'err', _jcoLowerFn28(), 40, 8, 8 ],
  ],
  variantSize32: 40,
  variantAlign32: 8,
  variantPayloadOffset32: 8,
  variantFlatCount: 8,
})); }
let _jcoLowerFn37Value;
function _jcoLowerFn37() { return _jcoLowerFn37Value || (_jcoLowerFn37Value = _lowerFlatOwn({
  componentIdx: 0,
  tableIdx: 2,
  lowerFn: 
  function lowerImportedOwnedHost_RequestOptions(obj) {
    if (!(obj instanceof RequestOptions)) {
      throw new TypeError('Resource error: Not a valid \"RequestOptions\" resource.');
    }
    let handle = obj[symbolRscHandle];
    if (!handle) {
      const rep = (obj[symbolRscRep] ?? ++captureCnt2) >>> 0;
      captureTable2.set(rep, obj);
      handle = rscTableCreateOwn(handleTable2, rep);
    }
    return handle;
  }
  ,
})); }
let _jcoLowerFn40Value;
function _jcoLowerFn40() { return _jcoLowerFn40Value || (_jcoLowerFn40Value = _lowerFlatResult({
  caseMetas: [
  [ 'ok', null, 1, 1, 1 ],
  [ 'err', null, 1, 1, 1 ],
  ],
  variantSize32: 1,
  variantAlign32: 1,
  variantPayloadOffset32: 1,
  variantFlatCount: 1,
})); }
let _jcoLowerFn43Value;
function _jcoLowerFn43() { return _jcoLowerFn43Value || (_jcoLowerFn43Value = _lowerFlatFuture({
  futureTableIdx: 0,
  futureNestingLevel: 0,
  componentIdx: 0,
  elemMeta: {
    liftFn: _jcoLiftFn1(),
    lowerFn: _jcoLowerFn3(),
    payloadTypeName: 'Result(TypeResultIndex(0))',
    isNone: false,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    flatCount: 2,
    align32: 1,
    size32: 2,
  },
})); }
let _jcoLowerFn45Value;
function _jcoLowerFn45() { return _jcoLowerFn45Value || (_jcoLowerFn45Value = _lowerFlatFuture({
  futureTableIdx: 3,
  futureNestingLevel: 0,
  componentIdx: 0,
  elemMeta: {
    liftFn: _jcoLiftFn6(),
    lowerFn: _jcoLowerFn9(),
    payloadTypeName: 'Result(TypeResultIndex(7))',
    isNone: false,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    flatCount: 5,
    align32: 4,
    size32: 20,
  },
})); }
let _jcoLiftFn46Value;
function _jcoLiftFn46() { return _jcoLiftFn46Value || (_jcoLiftFn46Value = _liftFlatOwn({
  componentIdx: 0,
  tableIdx: 0,
  classNameFn: () => Response,
  createResourceFn: 
  (handle) => {
    const entry = rscTableGet(handleTable0, handle); if (!entry.own) { throw new WebAssemblyRuntimeError('cannot lift a borrow handle as own'); }
    if (entry.scope !== 0) { throw new WebAssemblyRuntimeError('cannot remove owned resource while borrowed'); }
    const rep = entry.rep;
    let resourceObj = captureTable0.get(rep);
    if (!resourceObj) {
      resourceObj = Object.create(Response.prototype);
      Object.defineProperty(resourceObj, symbolRscHandle, { writable: true, value: handle });
      Object.defineProperty(resourceObj, symbolRscRep, { writable: true, value: rep });
    } else {
      captureTable0.delete(rep);
    }
    rscTableRemove(handleTable0, handle);
    return resourceObj;
  }
  ,
})); }
let _jcoLowerFn48Value;
function _jcoLowerFn48() { return _jcoLowerFn48Value || (_jcoLowerFn48Value = _lowerFlatOwn({
  componentIdx: 0,
  tableIdx: 0,
  lowerFn: 
  function lowerImportedOwnedHost_Response(obj) {
    if (!(obj instanceof Response)) {
      throw new TypeError('Resource error: Not a valid \"Response\" resource.');
    }
    let handle = obj[symbolRscHandle];
    if (!handle) {
      const rep = (obj[symbolRscRep] ?? ++captureCnt0) >>> 0;
      captureTable0.set(rep, obj);
      handle = rscTableCreateOwn(handleTable0, rep);
    }
    return handle;
  }
  ,
})); }
let _jcoLiftFn54Value;
function _jcoLiftFn54() { return _jcoLiftFn54Value || (_jcoLiftFn54Value = _liftFlatOwn({
  componentIdx: 0,
  tableIdx: 1,
  classNameFn: () => Request,
  createResourceFn: 
  (handle) => {
    const entry = rscTableGet(handleTable1, handle); if (!entry.own) { throw new WebAssemblyRuntimeError('cannot lift a borrow handle as own'); }
    if (entry.scope !== 0) { throw new WebAssemblyRuntimeError('cannot remove owned resource while borrowed'); }
    const rep = entry.rep;
    let resourceObj = captureTable1.get(rep);
    if (!resourceObj) {
      resourceObj = Object.create(Request.prototype);
      Object.defineProperty(resourceObj, symbolRscHandle, { writable: true, value: handle });
      Object.defineProperty(resourceObj, symbolRscRep, { writable: true, value: rep });
    } else {
      captureTable1.delete(rep);
    }
    rscTableRemove(handleTable1, handle);
    return resourceObj;
  }
  ,
})); }
let _jcoLowerFn56Value;
function _jcoLowerFn56() { return _jcoLowerFn56Value || (_jcoLowerFn56Value = _lowerFlatStream({
  streamTableIdx: 0,
  componentIdx: 0,
  elemMeta: {
    liftFn: _liftFlatU8,
    lowerFn: _lowerFlatU8,
    payloadTypeName: 'U8',
    isNone: false,
    isNumeric: true,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: Uint8Array,
    flatCount: 1,
    align32: 1,
    size32: 1,
  },
})); }
let _jcoLowerFn89Value;
function _jcoLowerFn89() { return _jcoLowerFn89Value || (_jcoLowerFn89Value = _lowerFlatOption({
  caseMetas: [
  [ 'none', null, 0, 0, 0 ],
  [ 'some', (_lowerFlatRecord({ fieldMetas: [['seconds', _lowerFlatS64, 8, 8 ],['nanoseconds', _lowerFlatU32, 4, 4 ],], size32: 16, align32: 8 })), 16, 8, 2],
  ],
  variantSize32: 24,
  variantAlign32: 8,
  variantPayloadOffset32: 8,
  variantFlatCount: 3,
  payloadMaybeNull: false,
})); }
STREAM_TABLES[0] = { componentIdx: 0, table: new RepTable() };
STREAM_TABLES[1] = { componentIdx: 0, table: new RepTable() };
FUTURE_TABLES[0] = { componentIdx: 0, table: new RepTable() };
FUTURE_TABLES[1] = { componentIdx: 0, table: new RepTable() };
FUTURE_TABLES[2] = { componentIdx: 0, table: new RepTable() };
FUTURE_TABLES[3] = { componentIdx: 0, table: new RepTable() };
let exports0;

const _trampoline0 = function() {
  DEBUG: _debugLog('[iface="wasi:random/random@0.3.2", function="get-random-u64"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getRandomU64',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => getRandomU64(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  DEBUG: _debugLog('[iface="wasi:random/random@0.3.2", function="get-random-u64"][Instruction::Return]', {
    funcName: 'get-random-u64',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  const taskResult0 = toUint64(ret);
  task.resolve([taskResult0]);
  task.exit();
  return taskResult0;
}
_trampoline0.fnName = 'wasi:random/random@0.3.2#getRandomU64';
const handleTable1 = [T_FLAG, 0];
handleTable1._createdReps = new Set();
handleTable1._componentIdx = 0;
handleTable1._resourceKind = 'host-defined resource';

const captureTable1 = new Map();
let captureCnt1= 0;

STORE_TRAP.resourceTables.push({ handles: handleTable1, captures: captureTable1 });
HANDLE_TABLES[1] = handleTable1;
const handleTable3 = [T_FLAG, 0];
handleTable3._createdReps = new Set();
handleTable3._componentIdx = 0;
handleTable3._resourceKind = 'host-defined resource';
handleTable3._resourcePeers = handleTable1._resourcePeers ??= [handleTable1];
handleTable3._resourcePeers.push(handleTable3);

const captureTable3 = new Map();
let captureCnt3= 0;

STORE_TRAP.resourceTables.push({ handles: handleTable3, captures: captureTable3 });
HANDLE_TABLES[3] = handleTable3;

const _trampoline1 = function(arg0) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable1, handle1).rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-headers"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getHeaders',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.getHeaders(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  
  if (!(ret instanceof Fields)) {
    throw new TypeError('Resource error: Not a valid \"Headers\" resource.');
  }
  
  
  var handle3 = ret[symbolRscHandle];
  if (!handle3) {
    
    const rep = (ret[symbolRscRep] ?? ++captureCnt3) >>> 0;
    captureTable3.set(rep, ret);
    handle3 = rscTableCreateOwn(handleTable3, rep);
  }
  
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-headers"][Instruction::Return]', {
    funcName: '[method]request.get-headers',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([handle3]);
  task.exit();
  return handle3;
}
_trampoline1.fnName = 'wasi:http/types@0.3.2#getHeaders';
const handleTable2 = [T_FLAG, 0];
handleTable2._createdReps = new Set();
handleTable2._componentIdx = 0;
handleTable2._resourceKind = 'host-defined resource';
handleTable2._resourcePeers = handleTable1._resourcePeers ??= [handleTable1];
handleTable2._resourcePeers.push(handleTable2);

const captureTable2 = new Map();
let captureCnt2= 0;

STORE_TRAP.resourceTables.push({ handles: handleTable2, captures: captureTable2 });
HANDLE_TABLES[2] = handleTable2;

const _trampoline2 = function() {
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[constructor]request-options"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'new RequestOptions',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => new RequestOptions(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  
  if (!(ret instanceof RequestOptions)) {
    throw new TypeError('Resource error: Not a valid \"RequestOptions\" resource.');
  }
  
  
  var handle0 = ret[symbolRscHandle];
  if (!handle0) {
    
    const rep = (ret[symbolRscRep] ?? ++captureCnt2) >>> 0;
    captureTable2.set(rep, ret);
    handle0 = rscTableCreateOwn(handleTable2, rep);
  }
  
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[constructor]request-options"][Instruction::Return]', {
    funcName: '[constructor]request-options',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([handle0]);
  task.exit();
  return handle0;
}
_trampoline2.fnName = 'wasi:http/types@0.3.2#new RequestOptions';

const _trampoline3 = function(arg0) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable2, handle1).rep;
  var rsc0 = captureTable2.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(RequestOptions.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request-options.clone"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'clone',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.clone(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  
  if (!(ret instanceof RequestOptions)) {
    throw new TypeError('Resource error: Not a valid \"RequestOptions\" resource.');
  }
  
  
  var handle3 = ret[symbolRscHandle];
  if (!handle3) {
    
    const rep = (ret[symbolRscRep] ?? ++captureCnt2) >>> 0;
    captureTable2.set(rep, ret);
    handle3 = rscTableCreateOwn(handleTable2, rep);
  }
  
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request-options.clone"][Instruction::Return]', {
    funcName: '[method]request-options.clone',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([handle3]);
  task.exit();
  return handle3;
}
_trampoline3.fnName = 'wasi:http/types@0.3.2#clone';
const handleTable0 = [T_FLAG, 0];
handleTable0._createdReps = new Set();
handleTable0._componentIdx = 0;
handleTable0._resourceKind = 'host-defined resource';
handleTable0._resourcePeers = handleTable1._resourcePeers ??= [handleTable1];
handleTable0._resourcePeers.push(handleTable0);

const captureTable0 = new Map();
let captureCnt0= 0;

STORE_TRAP.resourceTables.push({ handles: handleTable0, captures: captureTable0 });
HANDLE_TABLES[0] = handleTable0;

const _trampoline4 = function(arg0) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable0, handle1).rep;
  var rsc0 = captureTable0.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Response.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]response.get-status-code"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getStatusCode',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.getStatusCode(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]response.get-status-code"][Instruction::Return]', {
    funcName: '[method]response.get-status-code',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  const taskResult3 = toUint16(ret);
  task.resolve([taskResult3]);
  task.exit();
  return taskResult3;
}
_trampoline4.fnName = 'wasi:http/types@0.3.2#getStatusCode';

const _trampoline5 = function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable0, handle1).rep;
  var rsc0 = captureTable0.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Response.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]response.set-status-code"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'setStatusCode',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  try {
    const hostRet3 = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.setStatusCode((arg1 & 0xffff)), 0),
    })
    ;
    ret = hostRet3 !== null && typeof hostRet3 === 'object' && (hostRet3.tag === 'ok' || hostRet3.tag === 'err')
    ? hostRet3
    : { tag: 'ok', val: hostRet3};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant4 = ret;
  let variant4_0;
  switch (variant4.tag) {
    case 'ok': {
      const e = variant4.val;
      variant4_0 = 0;
      
      break;
    }
    case 'err': {
      const e = variant4.val;
      variant4_0 = 1;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant4, valueType: typeof variant4});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]response.set-status-code"][Instruction::Return]', {
    funcName: '[method]response.set-status-code',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([variant4_0]);
  task.exit();
  return variant4_0;
}
_trampoline5.fnName = 'wasi:http/types@0.3.2#setStatusCode';

const _trampoline6 = function(arg0) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable0, handle1).rep;
  var rsc0 = captureTable0.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Response.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]response.get-headers"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getHeaders',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.getHeaders(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  
  if (!(ret instanceof Fields)) {
    throw new TypeError('Resource error: Not a valid \"Headers\" resource.');
  }
  
  
  var handle3 = ret[symbolRscHandle];
  if (!handle3) {
    
    const rep = (ret[symbolRscRep] ?? ++captureCnt3) >>> 0;
    captureTable3.set(rep, ret);
    handle3 = rscTableCreateOwn(handleTable3, rep);
  }
  
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]response.get-headers"][Instruction::Return]', {
    funcName: '[method]response.get-headers',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([handle3]);
  task.exit();
  return handle3;
}
_trampoline6.fnName = 'wasi:http/types@0.3.2#getHeaders';

const _trampoline22 = function() {
  DEBUG: _debugLog('[iface="wasi:clocks/monotonic-clock@0.3.2", function="now"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'now',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => now(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  DEBUG: _debugLog('[iface="wasi:clocks/monotonic-clock@0.3.2", function="now"][Instruction::Return]', {
    funcName: 'now',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  const taskResult0 = toUint64(ret);
  task.resolve([taskResult0]);
  task.exit();
  return taskResult0;
}
_trampoline22.fnName = 'wasi:clocks/monotonic-clock@0.3.2#now';

const _trampoline24 = _maybeSyncGenerator(function*(arg0) {
  DEBUG: _debugLog('[iface="wasi:clocks/monotonic-clock@0.3.2", function="wait-until"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'waitUntil',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  
  const started = task.enterHost();
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  
  try {
    ret = yield  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = waitUntil(BigInt.asUintN(64, BigInt(arg0)));
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during async call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  task.resolve([ret]); task.exit(); return ret;
});
_trampoline24.fnName = 'wasi:clocks/monotonic-clock@0.3.2#waitUntil';

const _trampoline25 = _maybeSyncGenerator(function*(arg0) {
  DEBUG: _debugLog('[iface="wasi:clocks/monotonic-clock@0.3.2", function="wait-for"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'waitFor',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  
  const started = task.enterHost();
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  
  try {
    ret = yield  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = waitFor(BigInt.asUintN(64, BigInt(arg0)));
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during async call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  task.resolve([ret]); task.exit(); return ret;
});
_trampoline25.fnName = 'wasi:clocks/monotonic-clock@0.3.2#waitFor';

const _trampoline44 = function(arg0) {
  let variant0;
  switch (arg0) {
    case 0: {
      variant0= {
        tag: 'ok',
        val: undefined
      };
      break;
    }
    case 1: {
      variant0= {
        tag: 'err',
        val: undefined
      };
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for expected');
    }
  }
  DEBUG: _debugLog('[iface="wasi:cli/exit@0.3.2", function="exit"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'exit',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => exit(variant0), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  DEBUG: _debugLog('[iface="wasi:cli/exit@0.3.2", function="exit"][Instruction::Return]', {
    funcName: 'exit',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline44.fnName = 'wasi:cli/exit@0.3.2#exit';

const _trampoline45 = function(arg0) {
  DEBUG: _debugLog('[iface="wasi:cli/exit@0.3.2", function="exit-with-code"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'exitWithCode',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => exitWithCode((arg0 & 0xff)), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  DEBUG: _debugLog('[iface="wasi:cli/exit@0.3.2", function="exit-with-code"][Instruction::Return]', {
    funcName: 'exit-with-code',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline45.fnName = 'wasi:cli/exit@0.3.2#exitWithCode';

const _trampoline46 = function(arg0) {
  
  const streamResult0 = streamNewFromLift({
    componentIdx: 0,
    streamTableIdx: 0,
    streamEndWaitableIdx: arg0,
    payloadLiftFn: _liftFlatU8,
    payloadLowerFn: _lowerFlatU8,
    payloadTypeSize32: 1,
    payloadTypeAlign32: 1,
  });
  
  DEBUG: _debugLog('[iface="wasi:cli/stdout@0.3.2", function="write-via-stream"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'writeViaStream',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => writeViaStream(streamResult0), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  
  if (!_isFutureLowerableObject(ret)) {
    DEBUG: _debugLog('[Instruction::FutureLower] object is not a Promise/Thenable', { ret});
    throw new Error('unrecognized future object (not Promise/Thenable)');
  }
  
  const cstate1 = getOrCreateAsyncState(0);
  if (!cstate1) {
    throw new Error(`missing component state for component [0]`);
  }
  
  // TODO(feat): facilitate non utf8 string encoding for lowered futures
  const stringEncoding1= 'utf8';
  
  let outermostReadEnd1;
  let futuresList1= [];
  let future1 = ret;
  let nextFuture1;
  let openedCount1= -1;
  // Lower exactly this future layer. If its payload is another
  // future, elemMeta.lowerFn recursively creates that endpoint.
  let futureNestingLevel1= 0;
  
  while (futureNestingLevel1>= 0) {
    const {
      writeEnd,
      writeEndWaitableIdx,
      readEnd,
      readEndWaitableIdx
    } = createFuture(cstate1, {
      tableIdx: 0,
      elemMeta: {
        liftFn: _jcoLiftFn1(),
        lowerFn: _jcoLowerFn3(),
        payloadTypeName: 'Result(TypeResultIndex(0))',
        isNone: false,
        isNumeric: false,
        isBorrowed: false,
        isAsyncValue: false,
        flatCount: 2,
        align32: 1,
        size32: 2,
        stringEncoding: stringEncoding1,
        getReallocFn: undefined,
      }
    });
    
    const hostInjectFn1 = _genFutureHostInjectFn({
      promise: future1,
      stringEncoding: stringEncoding1,
      hostWriteEnd: writeEnd,
    });
    readEnd.setHostInjectFn(hostInjectFn1);
    
    const meta1= {
      isInnermost: futureNestingLevel1 === 0,
      level: futureNestingLevel1,
    };
    
    const innerFuture = future1;
    future1= { };
    future1[NESTED_FUTURE_SYMBOL] = meta1;
    future1.readEndWaitableIdx = readEndWaitableIdx;
    future1.writeEndWaitableIdx = writeEndWaitableIdx;
    future1.futureTableIdx = 0;
    future1.componentIdx = 0;
    future1.then = async (resolve, reject) => {
      let p;
      if (openedCount1 === 0) {
        p = innerFuture;
      } else {
        openedCount1++;
        p = futuresList1[futuresList1.length - (openedCount1+ 1)];
      }
      
      try {
        resolve(await p);
      } catch (err) {
        reject(err);
      }
    };
    
    outermostReadEnd1= readEnd;
    
    futuresList1.push(future1);
    futureNestingLevel1--;
  }
  
  const readEnd1 = outermostReadEnd1;
  
  // TODO: need to *lower* the internal future???
  
  const futureWaitableIdx1 = readEnd1.waitableIdx();
  
  DEBUG: _debugLog('[iface="wasi:cli/stdout@0.3.2", function="write-via-stream"][Instruction::Return]', {
    funcName: 'write-via-stream',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([futureWaitableIdx1]);
  task.exit();
  return futureWaitableIdx1;
}
_trampoline46.fnName = 'wasi:cli/stdout@0.3.2#writeViaStream';

const _trampoline47 = function(arg0) {
  
  const streamResult0 = streamNewFromLift({
    componentIdx: 0,
    streamTableIdx: 0,
    streamEndWaitableIdx: arg0,
    payloadLiftFn: _liftFlatU8,
    payloadLowerFn: _lowerFlatU8,
    payloadTypeSize32: 1,
    payloadTypeAlign32: 1,
  });
  
  DEBUG: _debugLog('[iface="wasi:cli/stderr@0.3.2", function="write-via-stream"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'writeViaStream$1',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => writeViaStream$1(streamResult0), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  
  if (!_isFutureLowerableObject(ret)) {
    DEBUG: _debugLog('[Instruction::FutureLower] object is not a Promise/Thenable', { ret});
    throw new Error('unrecognized future object (not Promise/Thenable)');
  }
  
  const cstate1 = getOrCreateAsyncState(0);
  if (!cstate1) {
    throw new Error(`missing component state for component [0]`);
  }
  
  // TODO(feat): facilitate non utf8 string encoding for lowered futures
  const stringEncoding1= 'utf8';
  
  let outermostReadEnd1;
  let futuresList1= [];
  let future1 = ret;
  let nextFuture1;
  let openedCount1= -1;
  // Lower exactly this future layer. If its payload is another
  // future, elemMeta.lowerFn recursively creates that endpoint.
  let futureNestingLevel1= 0;
  
  while (futureNestingLevel1>= 0) {
    const {
      writeEnd,
      writeEndWaitableIdx,
      readEnd,
      readEndWaitableIdx
    } = createFuture(cstate1, {
      tableIdx: 0,
      elemMeta: {
        liftFn: _jcoLiftFn1(),
        lowerFn: _jcoLowerFn3(),
        payloadTypeName: 'Result(TypeResultIndex(0))',
        isNone: false,
        isNumeric: false,
        isBorrowed: false,
        isAsyncValue: false,
        flatCount: 2,
        align32: 1,
        size32: 2,
        stringEncoding: stringEncoding1,
        getReallocFn: undefined,
      }
    });
    
    const hostInjectFn1 = _genFutureHostInjectFn({
      promise: future1,
      stringEncoding: stringEncoding1,
      hostWriteEnd: writeEnd,
    });
    readEnd.setHostInjectFn(hostInjectFn1);
    
    const meta1= {
      isInnermost: futureNestingLevel1 === 0,
      level: futureNestingLevel1,
    };
    
    const innerFuture = future1;
    future1= { };
    future1[NESTED_FUTURE_SYMBOL] = meta1;
    future1.readEndWaitableIdx = readEndWaitableIdx;
    future1.writeEndWaitableIdx = writeEndWaitableIdx;
    future1.futureTableIdx = 0;
    future1.componentIdx = 0;
    future1.then = async (resolve, reject) => {
      let p;
      if (openedCount1 === 0) {
        p = innerFuture;
      } else {
        openedCount1++;
        p = futuresList1[futuresList1.length - (openedCount1+ 1)];
      }
      
      try {
        resolve(await p);
      } catch (err) {
        reject(err);
      }
    };
    
    outermostReadEnd1= readEnd;
    
    futuresList1.push(future1);
    futureNestingLevel1--;
  }
  
  const readEnd1 = outermostReadEnd1;
  
  // TODO: need to *lower* the internal future???
  
  const futureWaitableIdx1 = readEnd1.waitableIdx();
  
  DEBUG: _debugLog('[iface="wasi:cli/stderr@0.3.2", function="write-via-stream"][Instruction::Return]', {
    funcName: 'write-via-stream',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([futureWaitableIdx1]);
  task.exit();
  return futureWaitableIdx1;
}
_trampoline47.fnName = 'wasi:cli/stderr@0.3.2#writeViaStream$1';
const handleTable6 = [T_FLAG, 0];
handleTable6._createdReps = new Set();
handleTable6._componentIdx = 0;
handleTable6._resourceKind = 'host-defined resource';
handleTable6._resourcePeers = handleTable0._resourcePeers ??= [handleTable0];
handleTable6._resourcePeers.push(handleTable6);

const captureTable6 = new Map();
let captureCnt6= 0;

STORE_TRAP.resourceTables.push({ handles: handleTable6, captures: captureTable6 });
HANDLE_TABLES[6] = handleTable6;

const _trampoline48 = function(arg0, arg1, arg2) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  
  const streamResult3 = streamNewFromLift({
    componentIdx: 0,
    streamTableIdx: 0,
    streamEndWaitableIdx: arg1,
    payloadLiftFn: _liftFlatU8,
    payloadLowerFn: _lowerFlatU8,
    payloadTypeSize32: 1,
    payloadTypeAlign32: 1,
  });
  
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.write-via-stream"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'writeViaStream',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.writeViaStream(streamResult3, BigInt.asUintN(64, BigInt(arg2))), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  
  if (!_isFutureLowerableObject(ret)) {
    DEBUG: _debugLog('[Instruction::FutureLower] object is not a Promise/Thenable', { ret});
    throw new Error('unrecognized future object (not Promise/Thenable)');
  }
  
  const cstate4 = getOrCreateAsyncState(0);
  if (!cstate4) {
    throw new Error(`missing component state for component [0]`);
  }
  
  // TODO(feat): facilitate non utf8 string encoding for lowered futures
  const stringEncoding4= 'utf8';
  
  let outermostReadEnd4;
  let futuresList4= [];
  let future4 = ret;
  let nextFuture4;
  let openedCount4= -1;
  // Lower exactly this future layer. If its payload is another
  // future, elemMeta.lowerFn recursively creates that endpoint.
  let futureNestingLevel4= 0;
  
  while (futureNestingLevel4>= 0) {
    const {
      writeEnd,
      writeEndWaitableIdx,
      readEnd,
      readEndWaitableIdx
    } = createFuture(cstate4, {
      tableIdx: 3,
      elemMeta: {
        liftFn: _jcoLiftFn6(),
        lowerFn: _jcoLowerFn9(),
        payloadTypeName: 'Result(TypeResultIndex(7))',
        isNone: false,
        isNumeric: false,
        isBorrowed: false,
        isAsyncValue: false,
        flatCount: 5,
        align32: 4,
        size32: 20,
        stringEncoding: stringEncoding4,
        getReallocFn: undefined,
      }
    });
    
    const hostInjectFn4 = _genFutureHostInjectFn({
      promise: future4,
      stringEncoding: stringEncoding4,
      hostWriteEnd: writeEnd,
    });
    readEnd.setHostInjectFn(hostInjectFn4);
    
    const meta4= {
      isInnermost: futureNestingLevel4 === 0,
      level: futureNestingLevel4,
    };
    
    const innerFuture = future4;
    future4= { };
    future4[NESTED_FUTURE_SYMBOL] = meta4;
    future4.readEndWaitableIdx = readEndWaitableIdx;
    future4.writeEndWaitableIdx = writeEndWaitableIdx;
    future4.futureTableIdx = 3;
    future4.componentIdx = 0;
    future4.then = async (resolve, reject) => {
      let p;
      if (openedCount4 === 0) {
        p = innerFuture;
      } else {
        openedCount4++;
        p = futuresList4[futuresList4.length - (openedCount4+ 1)];
      }
      
      try {
        resolve(await p);
      } catch (err) {
        reject(err);
      }
    };
    
    outermostReadEnd4= readEnd;
    
    futuresList4.push(future4);
    futureNestingLevel4--;
  }
  
  const readEnd4 = outermostReadEnd4;
  
  // TODO: need to *lower* the internal future???
  
  const futureWaitableIdx4 = readEnd4.waitableIdx();
  
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.write-via-stream"][Instruction::Return]', {
    funcName: '[method]descriptor.write-via-stream',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([futureWaitableIdx4]);
  task.exit();
  return futureWaitableIdx4;
}
_trampoline48.fnName = 'wasi:filesystem/types@0.3.2#writeViaStream';

const _trampoline49 = function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  
  const streamResult3 = streamNewFromLift({
    componentIdx: 0,
    streamTableIdx: 0,
    streamEndWaitableIdx: arg1,
    payloadLiftFn: _liftFlatU8,
    payloadLowerFn: _lowerFlatU8,
    payloadTypeSize32: 1,
    payloadTypeAlign32: 1,
  });
  
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.append-via-stream"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'appendViaStream',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.appendViaStream(streamResult3), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  
  if (!_isFutureLowerableObject(ret)) {
    DEBUG: _debugLog('[Instruction::FutureLower] object is not a Promise/Thenable', { ret});
    throw new Error('unrecognized future object (not Promise/Thenable)');
  }
  
  const cstate4 = getOrCreateAsyncState(0);
  if (!cstate4) {
    throw new Error(`missing component state for component [0]`);
  }
  
  // TODO(feat): facilitate non utf8 string encoding for lowered futures
  const stringEncoding4= 'utf8';
  
  let outermostReadEnd4;
  let futuresList4= [];
  let future4 = ret;
  let nextFuture4;
  let openedCount4= -1;
  // Lower exactly this future layer. If its payload is another
  // future, elemMeta.lowerFn recursively creates that endpoint.
  let futureNestingLevel4= 0;
  
  while (futureNestingLevel4>= 0) {
    const {
      writeEnd,
      writeEndWaitableIdx,
      readEnd,
      readEndWaitableIdx
    } = createFuture(cstate4, {
      tableIdx: 3,
      elemMeta: {
        liftFn: _jcoLiftFn6(),
        lowerFn: _jcoLowerFn9(),
        payloadTypeName: 'Result(TypeResultIndex(7))',
        isNone: false,
        isNumeric: false,
        isBorrowed: false,
        isAsyncValue: false,
        flatCount: 5,
        align32: 4,
        size32: 20,
        stringEncoding: stringEncoding4,
        getReallocFn: undefined,
      }
    });
    
    const hostInjectFn4 = _genFutureHostInjectFn({
      promise: future4,
      stringEncoding: stringEncoding4,
      hostWriteEnd: writeEnd,
    });
    readEnd.setHostInjectFn(hostInjectFn4);
    
    const meta4= {
      isInnermost: futureNestingLevel4 === 0,
      level: futureNestingLevel4,
    };
    
    const innerFuture = future4;
    future4= { };
    future4[NESTED_FUTURE_SYMBOL] = meta4;
    future4.readEndWaitableIdx = readEndWaitableIdx;
    future4.writeEndWaitableIdx = writeEndWaitableIdx;
    future4.futureTableIdx = 3;
    future4.componentIdx = 0;
    future4.then = async (resolve, reject) => {
      let p;
      if (openedCount4 === 0) {
        p = innerFuture;
      } else {
        openedCount4++;
        p = futuresList4[futuresList4.length - (openedCount4+ 1)];
      }
      
      try {
        resolve(await p);
      } catch (err) {
        reject(err);
      }
    };
    
    outermostReadEnd4= readEnd;
    
    futuresList4.push(future4);
    futureNestingLevel4--;
  }
  
  const readEnd4 = outermostReadEnd4;
  
  // TODO: need to *lower* the internal future???
  
  const futureWaitableIdx4 = readEnd4.waitableIdx();
  
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.append-via-stream"][Instruction::Return]', {
    funcName: '[method]descriptor.append-via-stream',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([futureWaitableIdx4]);
  task.exit();
  return futureWaitableIdx4;
}
_trampoline49.fnName = 'wasi:filesystem/types@0.3.2#appendViaStream';
let exports1;
let memory0;
let realloc0;
let realloc0Async;

const _trampoline51 = function(arg0, arg1) {
  DEBUG: _debugLog('[iface="wasi:random/random@0.3.2", function="get-random-bytes"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getRandomBytes',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => getRandomBytes(BigInt.asUintN(64, BigInt(arg0))), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var val0 = ret;
  var len0 = Array.isArray(val0) ? val0.length : val0.byteLength;
  var ptr0 = realloc0(0, 0, 1, len0 * 1);
  ptr0 >>>= 0;
  {
    const remaining = memory0.buffer.byteLength - ptr0;
    if (remaining < 0 || len0 > remaining) throw new WebAssemblyRuntimeError('realloc return: beyond end of memory');
  }
  
  let valData0;
  const valLenBytes0 = len0 * 1;
  if (Array.isArray(val0)) {
    // Regular array likely containing numbers, write values to memory
    let offset = 0;
    const dv0 = new DataView(memory0.buffer);
    for (const v of val0) {
      _requireValidNumericPrimitive('u8', v);
      dv0.setUint8(ptr0+ offset, v, true);
      offset += 1;
    }
  } else {
    // TypedArray / ArrayBuffer-like, direct copy
    valData0 = new Uint8Array(val0.buffer || val0, val0.byteOffset, valLenBytes0);
    const out0 = new Uint8Array(memory0.buffer, ptr0, valLenBytes0);
    out0.set(valData0);
  }
  
  dataView(memory0).setUint32(((arg1 >>> 0)) + 4, len0, true);
  dataView(memory0).setUint32(((arg1 >>> 0)) + 0, ptr0, true);
  DEBUG: _debugLog('[iface="wasi:random/random@0.3.2", function="get-random-bytes"][Instruction::Return]', {
    funcName: 'get-random-bytes',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline51.fnName = 'wasi:random/random@0.3.2#getRandomBytes';

const _trampoline52 = function(arg0, arg1, arg2, arg3, arg4) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable1, handle1).rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  let variant5;
  switch (arg1) {
    case 0: {
      variant5 = undefined;
      break;
    }
    case 1: {
      let variant4;
      switch (arg2) {
        case 0: {
          variant4= {
            tag: 'HTTP',
          };
          break;
        }
        case 1: {
          variant4= {
            tag: 'HTTPS',
          };
          break;
        }
        case 2: {
          var ptr3 = (arg3 >>> 0) >>> 0;
          var len3 = arg4 >>> 0;
          
          var buffer3 = memory0.buffer;
          if (ptr3 + len3 * 1 > buffer3.byteLength) {
            throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
          }
          
          var result3 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
          variant4= {
            tag: 'other',
            val: result3
          };
          break;
        }
        default: {
          throw new TypeError('invalid variant discriminant for Scheme');
        }
      }
      variant5 = variant4;
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for option');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.set-scheme"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'setScheme',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  try {
    const hostRet6 = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.setScheme(variant5), 0),
    })
    ;
    ret = hostRet6 !== null && typeof hostRet6 === 'object' && (hostRet6.tag === 'ok' || hostRet6.tag === 'err')
    ? hostRet6
    : { tag: 'ok', val: hostRet6};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant7 = ret;
  let variant7_0;
  switch (variant7.tag) {
    case 'ok': {
      const e = variant7.val;
      variant7_0 = 0;
      
      break;
    }
    case 'err': {
      const e = variant7.val;
      variant7_0 = 1;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant7, valueType: typeof variant7});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.set-scheme"][Instruction::Return]', {
    funcName: '[method]request.set-scheme',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([variant7_0]);
  task.exit();
  return variant7_0;
}
_trampoline52.fnName = 'wasi:http/types@0.3.2#setScheme';

const _trampoline53 = function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable1, handle1).rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-authority"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getAuthority',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.getAuthority(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant4 = ret;
  if (variant4 === null || variant4=== undefined) {
    dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 0, true);
  } else {
    const e = variant4;
    dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 1, true);
    
    var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
    var ptr3= encodeRes.ptr;
    var len3 = encodeRes.len;
    
    dataView(memory0).setUint32(((arg1 >>> 0)) + 8, len3, true);
    dataView(memory0).setUint32(((arg1 >>> 0)) + 4, ptr3, true);
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-authority"][Instruction::Return]', {
    funcName: '[method]request.get-authority',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline53.fnName = 'wasi:http/types@0.3.2#getAuthority';

const _trampoline54 = function(arg0, arg1, arg2, arg3) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable1, handle1).rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  let variant4;
  switch (arg1) {
    case 0: {
      variant4 = undefined;
      break;
    }
    case 1: {
      var ptr3 = (arg2 >>> 0) >>> 0;
      var len3 = arg3 >>> 0;
      
      var buffer3 = memory0.buffer;
      if (ptr3 + len3 * 1 > buffer3.byteLength) {
        throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
      }
      
      var result3 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
      variant4 = result3;
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for option');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.set-authority"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'setAuthority',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  try {
    const hostRet5 = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.setAuthority(variant4), 0),
    })
    ;
    ret = hostRet5 !== null && typeof hostRet5 === 'object' && (hostRet5.tag === 'ok' || hostRet5.tag === 'err')
    ? hostRet5
    : { tag: 'ok', val: hostRet5};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant6 = ret;
  let variant6_0;
  switch (variant6.tag) {
    case 'ok': {
      const e = variant6.val;
      variant6_0 = 0;
      
      break;
    }
    case 'err': {
      const e = variant6.val;
      variant6_0 = 1;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant6, valueType: typeof variant6});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.set-authority"][Instruction::Return]', {
    funcName: '[method]request.set-authority',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([variant6_0]);
  task.exit();
  return variant6_0;
}
_trampoline54.fnName = 'wasi:http/types@0.3.2#setAuthority';

const _trampoline55 = function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable1, handle1).rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-options"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getOptions',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.getOptions(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant4 = ret;
  if (variant4 === null || variant4=== undefined) {
    dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 0, true);
  } else {
    const e = variant4;
    dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 1, true);
    
    if (!(e instanceof RequestOptions)) {
      throw new TypeError('Resource error: Not a valid \"RequestOptions\" resource.');
    }
    
    
    var handle3 = e[symbolRscHandle];
    if (!handle3) {
      
      const rep = (e[symbolRscRep] ?? ++captureCnt2) >>> 0;
      captureTable2.set(rep, e);
      handle3 = rscTableCreateOwn(handleTable2, rep);
    }
    
    dataView(memory0).setInt32(((arg1 >>> 0)) + 4, handle3, true);
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-options"][Instruction::Return]', {
    funcName: '[method]request.get-options',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline55.fnName = 'wasi:http/types@0.3.2#getOptions';

const _trampoline56 = function(arg0, arg1, arg2) {
  var handle1 = arg0;
  var handle1Entry = rscTableGet(handleTable1, handle1); if (!handle1Entry.own) { throw new WebAssemblyRuntimeError('cannot lift a borrow handle as own'); }
  if (handle1Entry.scope !== 0) { throw new WebAssemblyRuntimeError('cannot remove owned resource while borrowed'); }
  
  var rep2 = handle1Entry.rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  else {
    captureTable1.delete(rep2);
  }
  rscTableRemove(handleTable1, handle1);
  
  const futureResult3 = futureNewFromLift({
    componentIdx: 0,
    futureTableIdx: 2,
    futureEndWaitableIdx: arg1,
    payloadLiftFn: _jcoLiftFn19(),
    payloadLowerFn: _jcoLowerFn29(),
    payloadTypeSize32: 40,
    payloadTypeAlign32: 8,
  });
  
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[static]request.consume-body"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'Request.consumeBody',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => Request.consumeBody(rsc0, futureResult3), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var [tuple4_0, tuple4_1] = ret;
  
  if (!(symbolAsyncIterator in tuple4_0)
  && !(symbolIterator in tuple4_0)
  && !(tuple4_0 instanceof _PlatformReadableStream)) {
    DEBUG: _debugLog('[Instruction::StreamLower] object with no supported stream protocol', { tuple4_0});
    throw new Error('unrecognized stream object (no supported stream protocol)');
  }
  
  const cstate5 = getOrCreateAsyncState(0);
  if (!cstate5) { throw new Error(`missing component state for component [0]`); }
  
  const { writeEnd: hostWriteEnd5, readEnd: readEnd5 } = createStream(cstate5, {
    tableIdx: 0,
    elemMeta: {
      liftFn: _liftFlatU8,
      lowerFn: _lowerFlatU8,
      payloadTypeName: 'U8',
      isNone: false,
      isNumeric: true,
      isBorrowed: false,
      isAsyncValue: false,
      flatCount: 1,
      align32: 1,
      size32: 1,
      // TODO(feat): facilitate non utf8 string encoding for lowered streams
      stringEncoding: 'utf8',
      getReallocFn: undefined,
    },
  });
  
  const readFn5 = _genReadFnFromLowerableStream(tuple4_0);
  
  const hostInjectFn5 = _genStreamHostInjectFn({
    readFn: readFn5,
    hostWriteEnd: hostWriteEnd5,
    readEnd: readEnd5,
  });
  readEnd5.setHostInjectFn(hostInjectFn5);
  readEnd5.setHostDropFn(readFn5.drop);
  
  const streamWaitableIdx5 = readEnd5.waitableIdx();
  
  dataView(memory0).setInt32(((arg2 >>> 0)) + 0, streamWaitableIdx5, true);
  
  if (!_isFutureLowerableObject(tuple4_1)) {
    DEBUG: _debugLog('[Instruction::FutureLower] object is not a Promise/Thenable', { tuple4_1});
    throw new Error('unrecognized future object (not Promise/Thenable)');
  }
  
  const cstate6 = getOrCreateAsyncState(0);
  if (!cstate6) {
    throw new Error(`missing component state for component [0]`);
  }
  
  // TODO(feat): facilitate non utf8 string encoding for lowered futures
  const stringEncoding6= 'utf8';
  
  let outermostReadEnd6;
  let futuresList6= [];
  let future6 = tuple4_1;
  let nextFuture6;
  let openedCount6= -1;
  // Lower exactly this future layer. If its payload is another
  // future, elemMeta.lowerFn recursively creates that endpoint.
  let futureNestingLevel6= 0;
  
  while (futureNestingLevel6>= 0) {
    const {
      writeEnd,
      writeEndWaitableIdx,
      readEnd,
      readEndWaitableIdx
    } = createFuture(cstate6, {
      tableIdx: 1,
      elemMeta: {
        liftFn: _jcoLiftFn32(),
        lowerFn: _jcoLowerFn35(),
        payloadTypeName: 'Result(TypeResultIndex(2))',
        isNone: false,
        isNumeric: false,
        isBorrowed: false,
        isAsyncValue: false,
        flatCount: 8,
        align32: 8,
        size32: 40,
        stringEncoding: stringEncoding6,
        getReallocFn: undefined,
      }
    });
    
    const hostInjectFn6 = _genFutureHostInjectFn({
      promise: future6,
      stringEncoding: stringEncoding6,
      hostWriteEnd: writeEnd,
    });
    readEnd.setHostInjectFn(hostInjectFn6);
    
    const meta6= {
      isInnermost: futureNestingLevel6 === 0,
      level: futureNestingLevel6,
    };
    
    const innerFuture = future6;
    future6= { };
    future6[NESTED_FUTURE_SYMBOL] = meta6;
    future6.readEndWaitableIdx = readEndWaitableIdx;
    future6.writeEndWaitableIdx = writeEndWaitableIdx;
    future6.futureTableIdx = 1;
    future6.componentIdx = 0;
    future6.then = async (resolve, reject) => {
      let p;
      if (openedCount6 === 0) {
        p = innerFuture;
      } else {
        openedCount6++;
        p = futuresList6[futuresList6.length - (openedCount6+ 1)];
      }
      
      try {
        resolve(await p);
      } catch (err) {
        reject(err);
      }
    };
    
    outermostReadEnd6= readEnd;
    
    futuresList6.push(future6);
    futureNestingLevel6--;
  }
  
  const readEnd6 = outermostReadEnd6;
  
  // TODO: need to *lower* the internal future???
  
  const futureWaitableIdx6 = readEnd6.waitableIdx();
  
  dataView(memory0).setInt32(((arg2 >>> 0)) + 4, futureWaitableIdx6, true);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[static]request.consume-body"][Instruction::Return]', {
    funcName: '[static]request.consume-body',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline56.fnName = 'wasi:http/types@0.3.2#Request.consumeBody';

const _trampoline57 = function(arg0, arg1, arg2, arg3) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable2, handle1).rep;
  var rsc0 = captureTable2.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(RequestOptions.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  let variant3;
  switch (arg1) {
    case 0: {
      variant3 = undefined;
      break;
    }
    case 1: {
      variant3 = BigInt.asUintN(64, BigInt(arg2));
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for option');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request-options.set-connect-timeout"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'setConnectTimeout',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  try {
    const hostRet4 = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.setConnectTimeout(variant3), 0),
    })
    ;
    ret = hostRet4 !== null && typeof hostRet4 === 'object' && (hostRet4.tag === 'ok' || hostRet4.tag === 'err')
    ? hostRet4
    : { tag: 'ok', val: hostRet4};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant8 = ret;
  switch (variant8.tag) {
    case 'ok': {
      const e = variant8.val;
      dataView(memory0).setInt8(((arg3 >>> 0)) + 0, 0, true);
      
      break;
    }
    case 'err': {
      const e = variant8.val;
      dataView(memory0).setInt8(((arg3 >>> 0)) + 0, 1, true);
      var variant7 = e;
      switch (variant7.tag) {
        case 'not-supported': {
          dataView(memory0).setInt8(((arg3 >>> 0)) + 4, 0, true);
          break;
        }
        case 'immutable': {
          dataView(memory0).setInt8(((arg3 >>> 0)) + 4, 1, true);
          break;
        }
        case 'other': {
          const e = variant7.val;
          dataView(memory0).setInt8(((arg3 >>> 0)) + 4, 2, true);
          var variant6 = e;
          if (variant6 === null || variant6=== undefined) {
            dataView(memory0).setInt8(((arg3 >>> 0)) + 8, 0, true);
          } else {
            const e = variant6;
            dataView(memory0).setInt8(((arg3 >>> 0)) + 8, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr5= encodeRes.ptr;
            var len5 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg3 >>> 0)) + 16, len5, true);
            dataView(memory0).setUint32(((arg3 >>> 0)) + 12, ptr5, true);
          }
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`RequestOptionsError\``);
        }
      }
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant8, valueType: typeof variant8});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request-options.set-connect-timeout"][Instruction::Return]', {
    funcName: '[method]request-options.set-connect-timeout',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline57.fnName = 'wasi:http/types@0.3.2#setConnectTimeout';

const _trampoline58 = function(arg0, arg1, arg2, arg3) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable2, handle1).rep;
  var rsc0 = captureTable2.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(RequestOptions.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  let variant3;
  switch (arg1) {
    case 0: {
      variant3 = undefined;
      break;
    }
    case 1: {
      variant3 = BigInt.asUintN(64, BigInt(arg2));
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for option');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request-options.set-first-byte-timeout"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'setFirstByteTimeout',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  try {
    const hostRet4 = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.setFirstByteTimeout(variant3), 0),
    })
    ;
    ret = hostRet4 !== null && typeof hostRet4 === 'object' && (hostRet4.tag === 'ok' || hostRet4.tag === 'err')
    ? hostRet4
    : { tag: 'ok', val: hostRet4};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant8 = ret;
  switch (variant8.tag) {
    case 'ok': {
      const e = variant8.val;
      dataView(memory0).setInt8(((arg3 >>> 0)) + 0, 0, true);
      
      break;
    }
    case 'err': {
      const e = variant8.val;
      dataView(memory0).setInt8(((arg3 >>> 0)) + 0, 1, true);
      var variant7 = e;
      switch (variant7.tag) {
        case 'not-supported': {
          dataView(memory0).setInt8(((arg3 >>> 0)) + 4, 0, true);
          break;
        }
        case 'immutable': {
          dataView(memory0).setInt8(((arg3 >>> 0)) + 4, 1, true);
          break;
        }
        case 'other': {
          const e = variant7.val;
          dataView(memory0).setInt8(((arg3 >>> 0)) + 4, 2, true);
          var variant6 = e;
          if (variant6 === null || variant6=== undefined) {
            dataView(memory0).setInt8(((arg3 >>> 0)) + 8, 0, true);
          } else {
            const e = variant6;
            dataView(memory0).setInt8(((arg3 >>> 0)) + 8, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr5= encodeRes.ptr;
            var len5 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg3 >>> 0)) + 16, len5, true);
            dataView(memory0).setUint32(((arg3 >>> 0)) + 12, ptr5, true);
          }
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`RequestOptionsError\``);
        }
      }
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant8, valueType: typeof variant8});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request-options.set-first-byte-timeout"][Instruction::Return]', {
    funcName: '[method]request-options.set-first-byte-timeout',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline58.fnName = 'wasi:http/types@0.3.2#setFirstByteTimeout';

const _trampoline59 = function(arg0, arg1, arg2, arg3) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable2, handle1).rep;
  var rsc0 = captureTable2.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(RequestOptions.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  let variant3;
  switch (arg1) {
    case 0: {
      variant3 = undefined;
      break;
    }
    case 1: {
      variant3 = BigInt.asUintN(64, BigInt(arg2));
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for option');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request-options.set-between-bytes-timeout"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'setBetweenBytesTimeout',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  try {
    const hostRet4 = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.setBetweenBytesTimeout(variant3), 0),
    })
    ;
    ret = hostRet4 !== null && typeof hostRet4 === 'object' && (hostRet4.tag === 'ok' || hostRet4.tag === 'err')
    ? hostRet4
    : { tag: 'ok', val: hostRet4};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant8 = ret;
  switch (variant8.tag) {
    case 'ok': {
      const e = variant8.val;
      dataView(memory0).setInt8(((arg3 >>> 0)) + 0, 0, true);
      
      break;
    }
    case 'err': {
      const e = variant8.val;
      dataView(memory0).setInt8(((arg3 >>> 0)) + 0, 1, true);
      var variant7 = e;
      switch (variant7.tag) {
        case 'not-supported': {
          dataView(memory0).setInt8(((arg3 >>> 0)) + 4, 0, true);
          break;
        }
        case 'immutable': {
          dataView(memory0).setInt8(((arg3 >>> 0)) + 4, 1, true);
          break;
        }
        case 'other': {
          const e = variant7.val;
          dataView(memory0).setInt8(((arg3 >>> 0)) + 4, 2, true);
          var variant6 = e;
          if (variant6 === null || variant6=== undefined) {
            dataView(memory0).setInt8(((arg3 >>> 0)) + 8, 0, true);
          } else {
            const e = variant6;
            dataView(memory0).setInt8(((arg3 >>> 0)) + 8, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr5= encodeRes.ptr;
            var len5 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg3 >>> 0)) + 16, len5, true);
            dataView(memory0).setUint32(((arg3 >>> 0)) + 12, ptr5, true);
          }
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`RequestOptionsError\``);
        }
      }
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant8, valueType: typeof variant8});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request-options.set-between-bytes-timeout"][Instruction::Return]', {
    funcName: '[method]request-options.set-between-bytes-timeout',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline59.fnName = 'wasi:http/types@0.3.2#setBetweenBytesTimeout';

const _trampoline60 = function(arg0, arg1, arg2, arg3, arg4) {
  var handle1 = arg0;
  var handle1Entry = rscTableGet(handleTable3, handle1); if (!handle1Entry.own) { throw new WebAssemblyRuntimeError('cannot lift a borrow handle as own'); }
  if (handle1Entry.scope !== 0) { throw new WebAssemblyRuntimeError('cannot remove owned resource while borrowed'); }
  
  var rep2 = handle1Entry.rep;
  var rsc0 = captureTable3.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Fields.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  else {
    captureTable3.delete(rep2);
  }
  rscTableRemove(handleTable3, handle1);
  let variant4;
  switch (arg1) {
    case 0: {
      variant4 = undefined;
      break;
    }
    case 1: {
      
      const streamResult3 = streamNewFromLift({
        componentIdx: 0,
        streamTableIdx: 0,
        streamEndWaitableIdx: arg2,
        payloadLiftFn: _liftFlatU8,
        payloadLowerFn: _lowerFlatU8,
        payloadTypeSize32: 1,
        payloadTypeAlign32: 1,
      });
      
      variant4 = streamResult3;
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for option');
    }
  }
  
  const futureResult5 = futureNewFromLift({
    componentIdx: 0,
    futureTableIdx: 1,
    futureEndWaitableIdx: arg3,
    payloadLiftFn: _jcoLiftFn32(),
    payloadLowerFn: _jcoLowerFn35(),
    payloadTypeSize32: 40,
    payloadTypeAlign32: 8,
  });
  
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[static]response.new"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'Response.new',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => Response.new(rsc0, variant4, futureResult5), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var [tuple6_0, tuple6_1] = ret;
  
  if (!(tuple6_0 instanceof Response)) {
    throw new TypeError('Resource error: Not a valid \"Response\" resource.');
  }
  
  
  var handle7 = tuple6_0[symbolRscHandle];
  if (!handle7) {
    
    const rep = (tuple6_0[symbolRscRep] ?? ++captureCnt0) >>> 0;
    captureTable0.set(rep, tuple6_0);
    handle7 = rscTableCreateOwn(handleTable0, rep);
  }
  
  dataView(memory0).setInt32(((arg4 >>> 0)) + 0, handle7, true);
  
  if (!_isFutureLowerableObject(tuple6_1)) {
    DEBUG: _debugLog('[Instruction::FutureLower] object is not a Promise/Thenable', { tuple6_1});
    throw new Error('unrecognized future object (not Promise/Thenable)');
  }
  
  const cstate8 = getOrCreateAsyncState(0);
  if (!cstate8) {
    throw new Error(`missing component state for component [0]`);
  }
  
  // TODO(feat): facilitate non utf8 string encoding for lowered futures
  const stringEncoding8= 'utf8';
  
  let outermostReadEnd8;
  let futuresList8= [];
  let future8 = tuple6_1;
  let nextFuture8;
  let openedCount8= -1;
  // Lower exactly this future layer. If its payload is another
  // future, elemMeta.lowerFn recursively creates that endpoint.
  let futureNestingLevel8= 0;
  
  while (futureNestingLevel8>= 0) {
    const {
      writeEnd,
      writeEndWaitableIdx,
      readEnd,
      readEndWaitableIdx
    } = createFuture(cstate8, {
      tableIdx: 2,
      elemMeta: {
        liftFn: _jcoLiftFn19(),
        lowerFn: _jcoLowerFn29(),
        payloadTypeName: 'Result(TypeResultIndex(3))',
        isNone: false,
        isNumeric: false,
        isBorrowed: false,
        isAsyncValue: false,
        flatCount: 8,
        align32: 8,
        size32: 40,
        stringEncoding: stringEncoding8,
        getReallocFn: undefined,
      }
    });
    
    const hostInjectFn8 = _genFutureHostInjectFn({
      promise: future8,
      stringEncoding: stringEncoding8,
      hostWriteEnd: writeEnd,
    });
    readEnd.setHostInjectFn(hostInjectFn8);
    
    const meta8= {
      isInnermost: futureNestingLevel8 === 0,
      level: futureNestingLevel8,
    };
    
    const innerFuture = future8;
    future8= { };
    future8[NESTED_FUTURE_SYMBOL] = meta8;
    future8.readEndWaitableIdx = readEndWaitableIdx;
    future8.writeEndWaitableIdx = writeEndWaitableIdx;
    future8.futureTableIdx = 2;
    future8.componentIdx = 0;
    future8.then = async (resolve, reject) => {
      let p;
      if (openedCount8 === 0) {
        p = innerFuture;
      } else {
        openedCount8++;
        p = futuresList8[futuresList8.length - (openedCount8+ 1)];
      }
      
      try {
        resolve(await p);
      } catch (err) {
        reject(err);
      }
    };
    
    outermostReadEnd8= readEnd;
    
    futuresList8.push(future8);
    futureNestingLevel8--;
  }
  
  const readEnd8 = outermostReadEnd8;
  
  // TODO: need to *lower* the internal future???
  
  const futureWaitableIdx8 = readEnd8.waitableIdx();
  
  dataView(memory0).setInt32(((arg4 >>> 0)) + 4, futureWaitableIdx8, true);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[static]response.new"][Instruction::Return]', {
    funcName: '[static]response.new',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline60.fnName = 'wasi:http/types@0.3.2#Response.new';

const _trampoline61 = function(arg0, arg1, arg2) {
  var handle1 = arg0;
  var handle1Entry = rscTableGet(handleTable0, handle1); if (!handle1Entry.own) { throw new WebAssemblyRuntimeError('cannot lift a borrow handle as own'); }
  if (handle1Entry.scope !== 0) { throw new WebAssemblyRuntimeError('cannot remove owned resource while borrowed'); }
  
  var rep2 = handle1Entry.rep;
  var rsc0 = captureTable0.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Response.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  else {
    captureTable0.delete(rep2);
  }
  rscTableRemove(handleTable0, handle1);
  
  const futureResult3 = futureNewFromLift({
    componentIdx: 0,
    futureTableIdx: 2,
    futureEndWaitableIdx: arg1,
    payloadLiftFn: _jcoLiftFn19(),
    payloadLowerFn: _jcoLowerFn29(),
    payloadTypeSize32: 40,
    payloadTypeAlign32: 8,
  });
  
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[static]response.consume-body"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'Response.consumeBody',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => Response.consumeBody(rsc0, futureResult3), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var [tuple4_0, tuple4_1] = ret;
  
  if (!(symbolAsyncIterator in tuple4_0)
  && !(symbolIterator in tuple4_0)
  && !(tuple4_0 instanceof _PlatformReadableStream)) {
    DEBUG: _debugLog('[Instruction::StreamLower] object with no supported stream protocol', { tuple4_0});
    throw new Error('unrecognized stream object (no supported stream protocol)');
  }
  
  const cstate5 = getOrCreateAsyncState(0);
  if (!cstate5) { throw new Error(`missing component state for component [0]`); }
  
  const { writeEnd: hostWriteEnd5, readEnd: readEnd5 } = createStream(cstate5, {
    tableIdx: 0,
    elemMeta: {
      liftFn: _liftFlatU8,
      lowerFn: _lowerFlatU8,
      payloadTypeName: 'U8',
      isNone: false,
      isNumeric: true,
      isBorrowed: false,
      isAsyncValue: false,
      flatCount: 1,
      align32: 1,
      size32: 1,
      // TODO(feat): facilitate non utf8 string encoding for lowered streams
      stringEncoding: 'utf8',
      getReallocFn: undefined,
    },
  });
  
  const readFn5 = _genReadFnFromLowerableStream(tuple4_0);
  
  const hostInjectFn5 = _genStreamHostInjectFn({
    readFn: readFn5,
    hostWriteEnd: hostWriteEnd5,
    readEnd: readEnd5,
  });
  readEnd5.setHostInjectFn(hostInjectFn5);
  readEnd5.setHostDropFn(readFn5.drop);
  
  const streamWaitableIdx5 = readEnd5.waitableIdx();
  
  dataView(memory0).setInt32(((arg2 >>> 0)) + 0, streamWaitableIdx5, true);
  
  if (!_isFutureLowerableObject(tuple4_1)) {
    DEBUG: _debugLog('[Instruction::FutureLower] object is not a Promise/Thenable', { tuple4_1});
    throw new Error('unrecognized future object (not Promise/Thenable)');
  }
  
  const cstate6 = getOrCreateAsyncState(0);
  if (!cstate6) {
    throw new Error(`missing component state for component [0]`);
  }
  
  // TODO(feat): facilitate non utf8 string encoding for lowered futures
  const stringEncoding6= 'utf8';
  
  let outermostReadEnd6;
  let futuresList6= [];
  let future6 = tuple4_1;
  let nextFuture6;
  let openedCount6= -1;
  // Lower exactly this future layer. If its payload is another
  // future, elemMeta.lowerFn recursively creates that endpoint.
  let futureNestingLevel6= 0;
  
  while (futureNestingLevel6>= 0) {
    const {
      writeEnd,
      writeEndWaitableIdx,
      readEnd,
      readEndWaitableIdx
    } = createFuture(cstate6, {
      tableIdx: 1,
      elemMeta: {
        liftFn: _jcoLiftFn32(),
        lowerFn: _jcoLowerFn35(),
        payloadTypeName: 'Result(TypeResultIndex(2))',
        isNone: false,
        isNumeric: false,
        isBorrowed: false,
        isAsyncValue: false,
        flatCount: 8,
        align32: 8,
        size32: 40,
        stringEncoding: stringEncoding6,
        getReallocFn: undefined,
      }
    });
    
    const hostInjectFn6 = _genFutureHostInjectFn({
      promise: future6,
      stringEncoding: stringEncoding6,
      hostWriteEnd: writeEnd,
    });
    readEnd.setHostInjectFn(hostInjectFn6);
    
    const meta6= {
      isInnermost: futureNestingLevel6 === 0,
      level: futureNestingLevel6,
    };
    
    const innerFuture = future6;
    future6= { };
    future6[NESTED_FUTURE_SYMBOL] = meta6;
    future6.readEndWaitableIdx = readEndWaitableIdx;
    future6.writeEndWaitableIdx = writeEndWaitableIdx;
    future6.futureTableIdx = 1;
    future6.componentIdx = 0;
    future6.then = async (resolve, reject) => {
      let p;
      if (openedCount6 === 0) {
        p = innerFuture;
      } else {
        openedCount6++;
        p = futuresList6[futuresList6.length - (openedCount6+ 1)];
      }
      
      try {
        resolve(await p);
      } catch (err) {
        reject(err);
      }
    };
    
    outermostReadEnd6= readEnd;
    
    futuresList6.push(future6);
    futureNestingLevel6--;
  }
  
  const readEnd6 = outermostReadEnd6;
  
  // TODO: need to *lower* the internal future???
  
  const futureWaitableIdx6 = readEnd6.waitableIdx();
  
  dataView(memory0).setInt32(((arg2 >>> 0)) + 4, futureWaitableIdx6, true);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[static]response.consume-body"][Instruction::Return]', {
    funcName: '[static]response.consume-body',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline61.fnName = 'wasi:http/types@0.3.2#Response.consumeBody';

const _trampoline62 = function(arg0, arg1, arg2) {
  var len2 = arg1;
  var base2 = (arg0 >>> 0) >>> 0;
  if (base2 < 0 || len2 < 0 || len2 > 16777215 || base2 > memory0.buffer.byteLength || len2 > Math.floor((memory0.buffer.byteLength - base2) / 16)) throw new WebAssemblyRuntimeError('wasm trap: out of bounds memory access');
  if (base2 % 4 !== 0) throw new TypeError(`list pointer [${base2}] is not aligned to 4`);
  var result2 = [];
  for (let i = 0; i < len2; i++) {
    const base = base2 + i * 16;
    var ptr0 = dataView(memory0).getUint32((base) + 0, true) >>> 0;
    var len0 = dataView(memory0).getUint32((base) + 4, true) >>> 0;
    
    var buffer0 = memory0.buffer;
    if (ptr0 + len0 * 1 > buffer0.byteLength) {
      throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
    }
    
    var result0 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer0, ptr0, len0));
    var ptr1 = dataView(memory0).getUint32((base) + 8, true) >>> 0;
    var len1 = dataView(memory0).getUint32((base) + 12, true);
    if (ptr1 < 0 || len1 < 0 || len1 > 268435455 || ptr1 > memory0.buffer.byteLength || len1 > Math.floor((memory0.buffer.byteLength - ptr1) / 1)) throw new WebAssemblyRuntimeError('wasm trap: out of bounds memory access');
    if (ptr1 % 1 !== 0) throw new TypeError(`list pointer [${ptr1}] is not aligned to 1`);
    var result1 = new Uint8Array(memory0.buffer, ptr1, len1).slice();
    result2.push([result0, result1]);
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[static]fields.from-list"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'Fields.fromList',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  try {
    const hostRet3 = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => Fields.fromList(result2), 0),
    })
    ;
    ret = hostRet3 !== null && typeof hostRet3 === 'object' && (hostRet3.tag === 'ok' || hostRet3.tag === 'err')
    ? hostRet3
    : { tag: 'ok', val: hostRet3};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var variant8 = ret;
  switch (variant8.tag) {
    case 'ok': {
      const e = variant8.val;
      dataView(memory0).setInt8(((arg2 >>> 0)) + 0, 0, true);
      
      if (!(e instanceof Fields)) {
        throw new TypeError('Resource error: Not a valid \"Fields\" resource.');
      }
      
      
      var handle4 = e[symbolRscHandle];
      if (!handle4) {
        
        const rep = (e[symbolRscRep] ?? ++captureCnt3) >>> 0;
        captureTable3.set(rep, e);
        handle4 = rscTableCreateOwn(handleTable3, rep);
      }
      
      dataView(memory0).setInt32(((arg2 >>> 0)) + 4, handle4, true);
      
      break;
    }
    case 'err': {
      const e = variant8.val;
      dataView(memory0).setInt8(((arg2 >>> 0)) + 0, 1, true);
      var variant7 = e;
      switch (variant7.tag) {
        case 'invalid-syntax': {
          dataView(memory0).setInt8(((arg2 >>> 0)) + 4, 0, true);
          break;
        }
        case 'forbidden': {
          dataView(memory0).setInt8(((arg2 >>> 0)) + 4, 1, true);
          break;
        }
        case 'immutable': {
          dataView(memory0).setInt8(((arg2 >>> 0)) + 4, 2, true);
          break;
        }
        case 'size-exceeded': {
          dataView(memory0).setInt8(((arg2 >>> 0)) + 4, 3, true);
          break;
        }
        case 'other': {
          const e = variant7.val;
          dataView(memory0).setInt8(((arg2 >>> 0)) + 4, 4, true);
          var variant6 = e;
          if (variant6 === null || variant6=== undefined) {
            dataView(memory0).setInt8(((arg2 >>> 0)) + 8, 0, true);
          } else {
            const e = variant6;
            dataView(memory0).setInt8(((arg2 >>> 0)) + 8, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr5= encodeRes.ptr;
            var len5 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg2 >>> 0)) + 16, len5, true);
            dataView(memory0).setUint32(((arg2 >>> 0)) + 12, ptr5, true);
          }
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`HeaderError\``);
        }
      }
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant8, valueType: typeof variant8});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[static]fields.from-list"][Instruction::Return]', {
    funcName: '[static]fields.from-list',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline62.fnName = 'wasi:http/types@0.3.2#Fields.fromList';

const _trampoline63 = function(arg0, arg1, arg2, arg3) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable3, handle1).rep;
  var rsc0 = captureTable3.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Fields.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  var ptr3 = (arg1 >>> 0) >>> 0;
  var len3 = arg2 >>> 0;
  
  var buffer3 = memory0.buffer;
  if (ptr3 + len3 * 1 > buffer3.byteLength) {
    throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
  }
  
  var result3 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]fields.get"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'get',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.get(result3), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var vec5 = ret;
  var len5 = vec5.length;
  var result5 = realloc0(0, 0, 4, len5 * 8);
  result5 >>>= 0;
  if (result5 % 4 !== 0) throw new WebAssemblyRuntimeError('realloc return: result not aligned');
  {
    const remaining = memory0.buffer.byteLength - result5;
    if (remaining < 0 || len5 > Math.floor(remaining / 8)) throw new WebAssemblyRuntimeError('realloc return: beyond end of memory');
  }
  if (result5 < 0 || len5 < 0 || len5 > 33554431 || result5 > memory0.buffer.byteLength || len5 > Math.floor((memory0.buffer.byteLength - result5) / 8)) throw new WebAssemblyRuntimeError('wasm trap: out of bounds memory access');
  for (let i = 0; i < len5; i++) {
    const e = vec5[i];
    const base = result5 + i * 8;var val4 = e;
    var len4 = Array.isArray(val4) ? val4.length : val4.byteLength;
    var ptr4 = realloc0(0, 0, 1, len4 * 1);
    ptr4 >>>= 0;
    {
      const remaining = memory0.buffer.byteLength - ptr4;
      if (remaining < 0 || len4 > remaining) throw new WebAssemblyRuntimeError('realloc return: beyond end of memory');
    }
    
    let valData4;
    const valLenBytes4 = len4 * 1;
    if (Array.isArray(val4)) {
      // Regular array likely containing numbers, write values to memory
      let offset = 0;
      const dv4 = new DataView(memory0.buffer);
      for (const v of val4) {
        _requireValidNumericPrimitive('u8', v);
        dv4.setUint8(ptr4+ offset, v, true);
        offset += 1;
      }
    } else {
      // TypedArray / ArrayBuffer-like, direct copy
      valData4 = new Uint8Array(val4.buffer || val4, val4.byteOffset, valLenBytes4);
      const out4 = new Uint8Array(memory0.buffer, ptr4, valLenBytes4);
      out4.set(valData4);
    }
    
    dataView(memory0).setUint32((base) + 4, len4, true);
    dataView(memory0).setUint32((base) + 0, ptr4, true);
  }
  dataView(memory0).setUint32(((arg3 >>> 0)) + 4, len5, true);
  dataView(memory0).setUint32(((arg3 >>> 0)) + 0, result5, true);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]fields.get"][Instruction::Return]', {
    funcName: '[method]fields.get',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline63.fnName = 'wasi:http/types@0.3.2#get';

const _trampoline64 = function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable3, handle1).rep;
  var rsc0 = captureTable3.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Fields.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]fields.copy-all"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'copyAll',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.copyAll(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var vec6 = ret;
  var len6 = vec6.length;
  var result6 = realloc0(0, 0, 4, len6 * 16);
  result6 >>>= 0;
  if (result6 % 4 !== 0) throw new WebAssemblyRuntimeError('realloc return: result not aligned');
  {
    const remaining = memory0.buffer.byteLength - result6;
    if (remaining < 0 || len6 > Math.floor(remaining / 16)) throw new WebAssemblyRuntimeError('realloc return: beyond end of memory');
  }
  if (result6 < 0 || len6 < 0 || len6 > 16777215 || result6 > memory0.buffer.byteLength || len6 > Math.floor((memory0.buffer.byteLength - result6) / 16)) throw new WebAssemblyRuntimeError('wasm trap: out of bounds memory access');
  for (let i = 0; i < len6; i++) {
    const e = vec6[i];
    const base = result6 + i * 16;var [tuple3_0, tuple3_1] = e;
    
    var encodeRes = _utf8AllocateAndEncode(tuple3_0, realloc0, memory0);
    var ptr4= encodeRes.ptr;
    var len4 = encodeRes.len;
    
    dataView(memory0).setUint32((base) + 4, len4, true);
    dataView(memory0).setUint32((base) + 0, ptr4, true);
    var val5 = tuple3_1;
    var len5 = Array.isArray(val5) ? val5.length : val5.byteLength;
    var ptr5 = realloc0(0, 0, 1, len5 * 1);
    ptr5 >>>= 0;
    {
      const remaining = memory0.buffer.byteLength - ptr5;
      if (remaining < 0 || len5 > remaining) throw new WebAssemblyRuntimeError('realloc return: beyond end of memory');
    }
    
    let valData5;
    const valLenBytes5 = len5 * 1;
    if (Array.isArray(val5)) {
      // Regular array likely containing numbers, write values to memory
      let offset = 0;
      const dv5 = new DataView(memory0.buffer);
      for (const v of val5) {
        _requireValidNumericPrimitive('u8', v);
        dv5.setUint8(ptr5+ offset, v, true);
        offset += 1;
      }
    } else {
      // TypedArray / ArrayBuffer-like, direct copy
      valData5 = new Uint8Array(val5.buffer || val5, val5.byteOffset, valLenBytes5);
      const out5 = new Uint8Array(memory0.buffer, ptr5, valLenBytes5);
      out5.set(valData5);
    }
    
    dataView(memory0).setUint32((base) + 12, len5, true);
    dataView(memory0).setUint32((base) + 8, ptr5, true);
  }
  dataView(memory0).setUint32(((arg1 >>> 0)) + 4, len6, true);
  dataView(memory0).setUint32(((arg1 >>> 0)) + 0, result6, true);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]fields.copy-all"][Instruction::Return]', {
    funcName: '[method]fields.copy-all',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline64.fnName = 'wasi:http/types@0.3.2#copyAll';

const _trampoline65 = function(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
  var handle1 = arg0;
  var handle1Entry = rscTableGet(handleTable3, handle1); if (!handle1Entry.own) { throw new WebAssemblyRuntimeError('cannot lift a borrow handle as own'); }
  if (handle1Entry.scope !== 0) { throw new WebAssemblyRuntimeError('cannot remove owned resource while borrowed'); }
  
  var rep2 = handle1Entry.rep;
  var rsc0 = captureTable3.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Fields.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  else {
    captureTable3.delete(rep2);
  }
  rscTableRemove(handleTable3, handle1);
  let variant4;
  switch (arg1) {
    case 0: {
      variant4 = undefined;
      break;
    }
    case 1: {
      
      const streamResult3 = streamNewFromLift({
        componentIdx: 0,
        streamTableIdx: 0,
        streamEndWaitableIdx: arg2,
        payloadLiftFn: _liftFlatU8,
        payloadLowerFn: _lowerFlatU8,
        payloadTypeSize32: 1,
        payloadTypeAlign32: 1,
      });
      
      variant4 = streamResult3;
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for option');
    }
  }
  
  const futureResult5 = futureNewFromLift({
    componentIdx: 0,
    futureTableIdx: 1,
    futureEndWaitableIdx: arg3,
    payloadLiftFn: _jcoLiftFn32(),
    payloadLowerFn: _jcoLowerFn35(),
    payloadTypeSize32: 40,
    payloadTypeAlign32: 8,
  });
  
  let variant9;
  switch (arg4) {
    case 0: {
      variant9 = undefined;
      break;
    }
    case 1: {
      var handle7 = arg5;
      var handle7Entry = rscTableGet(handleTable2, handle7); if (!handle7Entry.own) { throw new WebAssemblyRuntimeError('cannot lift a borrow handle as own'); }
      if (handle7Entry.scope !== 0) { throw new WebAssemblyRuntimeError('cannot remove owned resource while borrowed'); }
      
      var rep8 = handle7Entry.rep;
      var rsc6 = captureTable2.get(rep8);
      if (!rsc6) {
        rsc6 = Object.create(RequestOptions.prototype);
        Object.defineProperty(rsc6, symbolRscHandle, { writable: true, value: handle7});
        Object.defineProperty(rsc6, symbolRscRep, { writable: true, value: rep8});
        
      }
      
      else {
        captureTable2.delete(rep8);
      }
      rscTableRemove(handleTable2, handle7);
      variant9 = rsc6;
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for option');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[static]request.new"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'Request.new',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => Request.new(rsc0, variant4, futureResult5, variant9), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var [tuple10_0, tuple10_1] = ret;
  
  if (!(tuple10_0 instanceof Request)) {
    throw new TypeError('Resource error: Not a valid \"Request\" resource.');
  }
  
  
  var handle11 = tuple10_0[symbolRscHandle];
  if (!handle11) {
    
    const rep = (tuple10_0[symbolRscRep] ?? ++captureCnt1) >>> 0;
    captureTable1.set(rep, tuple10_0);
    handle11 = rscTableCreateOwn(handleTable1, rep);
  }
  
  dataView(memory0).setInt32(((arg6 >>> 0)) + 0, handle11, true);
  
  if (!_isFutureLowerableObject(tuple10_1)) {
    DEBUG: _debugLog('[Instruction::FutureLower] object is not a Promise/Thenable', { tuple10_1});
    throw new Error('unrecognized future object (not Promise/Thenable)');
  }
  
  const cstate12 = getOrCreateAsyncState(0);
  if (!cstate12) {
    throw new Error(`missing component state for component [0]`);
  }
  
  // TODO(feat): facilitate non utf8 string encoding for lowered futures
  const stringEncoding12= 'utf8';
  
  let outermostReadEnd12;
  let futuresList12= [];
  let future12 = tuple10_1;
  let nextFuture12;
  let openedCount12= -1;
  // Lower exactly this future layer. If its payload is another
  // future, elemMeta.lowerFn recursively creates that endpoint.
  let futureNestingLevel12= 0;
  
  while (futureNestingLevel12>= 0) {
    const {
      writeEnd,
      writeEndWaitableIdx,
      readEnd,
      readEndWaitableIdx
    } = createFuture(cstate12, {
      tableIdx: 2,
      elemMeta: {
        liftFn: _jcoLiftFn19(),
        lowerFn: _jcoLowerFn29(),
        payloadTypeName: 'Result(TypeResultIndex(3))',
        isNone: false,
        isNumeric: false,
        isBorrowed: false,
        isAsyncValue: false,
        flatCount: 8,
        align32: 8,
        size32: 40,
        stringEncoding: stringEncoding12,
        getReallocFn: undefined,
      }
    });
    
    const hostInjectFn12 = _genFutureHostInjectFn({
      promise: future12,
      stringEncoding: stringEncoding12,
      hostWriteEnd: writeEnd,
    });
    readEnd.setHostInjectFn(hostInjectFn12);
    
    const meta12= {
      isInnermost: futureNestingLevel12 === 0,
      level: futureNestingLevel12,
    };
    
    const innerFuture = future12;
    future12= { };
    future12[NESTED_FUTURE_SYMBOL] = meta12;
    future12.readEndWaitableIdx = readEndWaitableIdx;
    future12.writeEndWaitableIdx = writeEndWaitableIdx;
    future12.futureTableIdx = 2;
    future12.componentIdx = 0;
    future12.then = async (resolve, reject) => {
      let p;
      if (openedCount12 === 0) {
        p = innerFuture;
      } else {
        openedCount12++;
        p = futuresList12[futuresList12.length - (openedCount12+ 1)];
      }
      
      try {
        resolve(await p);
      } catch (err) {
        reject(err);
      }
    };
    
    outermostReadEnd12= readEnd;
    
    futuresList12.push(future12);
    futureNestingLevel12--;
  }
  
  const readEnd12 = outermostReadEnd12;
  
  // TODO: need to *lower* the internal future???
  
  const futureWaitableIdx12 = readEnd12.waitableIdx();
  
  dataView(memory0).setInt32(((arg6 >>> 0)) + 4, futureWaitableIdx12, true);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[static]request.new"][Instruction::Return]', {
    funcName: '[static]request.new',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline65.fnName = 'wasi:http/types@0.3.2#Request.new';

const _trampoline66 = function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable1, handle1).rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-method"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getMethod',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.getMethod(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant4 = ret;
  switch (variant4.tag) {
    case 'get': {
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 0, true);
      break;
    }
    case 'head': {
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 1, true);
      break;
    }
    case 'post': {
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 2, true);
      break;
    }
    case 'put': {
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 3, true);
      break;
    }
    case 'delete': {
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 4, true);
      break;
    }
    case 'connect': {
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 5, true);
      break;
    }
    case 'options': {
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 6, true);
      break;
    }
    case 'trace': {
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 7, true);
      break;
    }
    case 'patch': {
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 8, true);
      break;
    }
    case 'other': {
      const e = variant4.val;
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 9, true);
      
      var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
      var ptr3= encodeRes.ptr;
      var len3 = encodeRes.len;
      
      dataView(memory0).setUint32(((arg1 >>> 0)) + 8, len3, true);
      dataView(memory0).setUint32(((arg1 >>> 0)) + 4, ptr3, true);
      break;
    }
    default: {
      throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant4.tag)}\` (received \`${variant4}\`) specified for \`Method\``);
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-method"][Instruction::Return]', {
    funcName: '[method]request.get-method',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline66.fnName = 'wasi:http/types@0.3.2#getMethod';

const _trampoline67 = function(arg0, arg1, arg2, arg3) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable1, handle1).rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  let variant4;
  switch (arg1) {
    case 0: {
      variant4= {
        tag: 'get',
      };
      break;
    }
    case 1: {
      variant4= {
        tag: 'head',
      };
      break;
    }
    case 2: {
      variant4= {
        tag: 'post',
      };
      break;
    }
    case 3: {
      variant4= {
        tag: 'put',
      };
      break;
    }
    case 4: {
      variant4= {
        tag: 'delete',
      };
      break;
    }
    case 5: {
      variant4= {
        tag: 'connect',
      };
      break;
    }
    case 6: {
      variant4= {
        tag: 'options',
      };
      break;
    }
    case 7: {
      variant4= {
        tag: 'trace',
      };
      break;
    }
    case 8: {
      variant4= {
        tag: 'patch',
      };
      break;
    }
    case 9: {
      var ptr3 = (arg2 >>> 0) >>> 0;
      var len3 = arg3 >>> 0;
      
      var buffer3 = memory0.buffer;
      if (ptr3 + len3 * 1 > buffer3.byteLength) {
        throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
      }
      
      var result3 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
      variant4= {
        tag: 'other',
        val: result3
      };
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for Method');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.set-method"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'setMethod',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  try {
    const hostRet5 = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.setMethod(variant4), 0),
    })
    ;
    ret = hostRet5 !== null && typeof hostRet5 === 'object' && (hostRet5.tag === 'ok' || hostRet5.tag === 'err')
    ? hostRet5
    : { tag: 'ok', val: hostRet5};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant6 = ret;
  let variant6_0;
  switch (variant6.tag) {
    case 'ok': {
      const e = variant6.val;
      variant6_0 = 0;
      
      break;
    }
    case 'err': {
      const e = variant6.val;
      variant6_0 = 1;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant6, valueType: typeof variant6});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.set-method"][Instruction::Return]', {
    funcName: '[method]request.set-method',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([variant6_0]);
  task.exit();
  return variant6_0;
}
_trampoline67.fnName = 'wasi:http/types@0.3.2#setMethod';

const _trampoline68 = function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable1, handle1).rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-path-with-query"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getPathWithQuery',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.getPathWithQuery(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant4 = ret;
  if (variant4 === null || variant4=== undefined) {
    dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 0, true);
  } else {
    const e = variant4;
    dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 1, true);
    
    var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
    var ptr3= encodeRes.ptr;
    var len3 = encodeRes.len;
    
    dataView(memory0).setUint32(((arg1 >>> 0)) + 8, len3, true);
    dataView(memory0).setUint32(((arg1 >>> 0)) + 4, ptr3, true);
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-path-with-query"][Instruction::Return]', {
    funcName: '[method]request.get-path-with-query',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline68.fnName = 'wasi:http/types@0.3.2#getPathWithQuery';

const _trampoline69 = function(arg0, arg1, arg2, arg3) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable1, handle1).rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  let variant4;
  switch (arg1) {
    case 0: {
      variant4 = undefined;
      break;
    }
    case 1: {
      var ptr3 = (arg2 >>> 0) >>> 0;
      var len3 = arg3 >>> 0;
      
      var buffer3 = memory0.buffer;
      if (ptr3 + len3 * 1 > buffer3.byteLength) {
        throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
      }
      
      var result3 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
      variant4 = result3;
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for option');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.set-path-with-query"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'setPathWithQuery',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  try {
    const hostRet5 = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.setPathWithQuery(variant4), 0),
    })
    ;
    ret = hostRet5 !== null && typeof hostRet5 === 'object' && (hostRet5.tag === 'ok' || hostRet5.tag === 'err')
    ? hostRet5
    : { tag: 'ok', val: hostRet5};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant6 = ret;
  let variant6_0;
  switch (variant6.tag) {
    case 'ok': {
      const e = variant6.val;
      variant6_0 = 0;
      
      break;
    }
    case 'err': {
      const e = variant6.val;
      variant6_0 = 1;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant6, valueType: typeof variant6});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.set-path-with-query"][Instruction::Return]', {
    funcName: '[method]request.set-path-with-query',
    paramCount: 1,
    async: false,
    postReturn: false
  });
  task.resolve([variant6_0]);
  task.exit();
  return variant6_0;
}
_trampoline69.fnName = 'wasi:http/types@0.3.2#setPathWithQuery';

const _trampoline70 = function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable1, handle1).rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-scheme"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getScheme',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.getScheme(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant5 = ret;
  if (variant5 === null || variant5=== undefined) {
    dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 0, true);
  } else {
    const e = variant5;
    dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 1, true);
    var variant4 = e;
    switch (variant4.tag) {
      case 'HTTP': {
        dataView(memory0).setInt8(((arg1 >>> 0)) + 4, 0, true);
        break;
      }
      case 'HTTPS': {
        dataView(memory0).setInt8(((arg1 >>> 0)) + 4, 1, true);
        break;
      }
      case 'other': {
        const e = variant4.val;
        dataView(memory0).setInt8(((arg1 >>> 0)) + 4, 2, true);
        
        var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
        var ptr3= encodeRes.ptr;
        var len3 = encodeRes.len;
        
        dataView(memory0).setUint32(((arg1 >>> 0)) + 12, len3, true);
        dataView(memory0).setUint32(((arg1 >>> 0)) + 8, ptr3, true);
        break;
      }
      default: {
        throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant4.tag)}\` (received \`${variant4}\`) specified for \`Scheme\``);
      }
    }
  }
  DEBUG: _debugLog('[iface="wasi:http/types@0.3.2", function="[method]request.get-scheme"][Instruction::Return]', {
    funcName: '[method]request.get-scheme',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline70.fnName = 'wasi:http/types@0.3.2#getScheme';

const _trampoline81 = _maybeSyncGenerator(function*(arg0, arg1) {
  var handle1 = arg0;
  var handle1Entry = rscTableGet(handleTable1, handle1); if (!handle1Entry.own) { throw new WebAssemblyRuntimeError('cannot lift a borrow handle as own'); }
  if (handle1Entry.scope !== 0) { throw new WebAssemblyRuntimeError('cannot remove owned resource while borrowed'); }
  
  var rep2 = handle1Entry.rep;
  var rsc0 = captureTable1.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Request.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  else {
    captureTable1.delete(rep2);
  }
  rscTableRemove(handleTable1, handle1);
  DEBUG: _debugLog('[iface="wasi:http/client@0.3.2", function="send"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'send',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  
  const started = task.enterHost();
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet3 = yield  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = send(rsc0);
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet3 !== null && typeof hostRet3 === 'object' && (hostRet3.tag === 'ok' || hostRet3.tag === 'err')
    ? hostRet3
    : { tag: 'ok', val: hostRet3};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var variant43 = ret;
  switch (variant43.tag) {
    case 'ok': {
      const e = variant43.val;
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 0, true);
      
      if (!(e instanceof Response)) {
        throw new TypeError('Resource error: Not a valid \"Response\" resource.');
      }
      
      
      var handle4 = e[symbolRscHandle];
      if (!handle4) {
        
        const rep = (e[symbolRscRep] ?? ++captureCnt0) >>> 0;
        captureTable0.set(rep, e);
        handle4 = rscTableCreateOwn(handleTable0, rep);
      }
      
      dataView(memory0).setInt32(((arg1 >>> 0)) + 8, handle4, true);
      
      break;
    }
    case 'err': {
      const e = variant43.val;
      dataView(memory0).setInt8(((arg1 >>> 0)) + 0, 1, true);
      var variant42 = e;
      switch (variant42.tag) {
        case 'DNS-timeout': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 0, true);
          break;
        }
        case 'DNS-error': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 1, true);
          var {rcode: v5_0, infoCode: v5_1 } = e;
          var variant7 = v5_0;
          if (variant7 === null || variant7=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant7;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr6= encodeRes.ptr;
            var len6 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg1 >>> 0)) + 24, len6, true);
            dataView(memory0).setUint32(((arg1 >>> 0)) + 20, ptr6, true);
          }
          var variant8 = v5_1;
          if (variant8 === null || variant8=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 28, 0, true);
          } else {
            const e = variant8;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 28, 1, true);
            dataView(memory0).setInt16(((arg1 >>> 0)) + 30, toUint16(e), true);
          }
          break;
        }
        case 'destination-not-found': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 2, true);
          break;
        }
        case 'destination-unavailable': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 3, true);
          break;
        }
        case 'destination-IP-prohibited': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 4, true);
          break;
        }
        case 'destination-IP-unroutable': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 5, true);
          break;
        }
        case 'connection-refused': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 6, true);
          break;
        }
        case 'connection-terminated': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 7, true);
          break;
        }
        case 'connection-timeout': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 8, true);
          break;
        }
        case 'connection-read-timeout': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 9, true);
          break;
        }
        case 'connection-write-timeout': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 10, true);
          break;
        }
        case 'connection-limit-reached': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 11, true);
          break;
        }
        case 'TLS-protocol-error': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 12, true);
          break;
        }
        case 'TLS-certificate-error': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 13, true);
          break;
        }
        case 'TLS-alert-received': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 14, true);
          var {alertId: v9_0, alertMessage: v9_1 } = e;
          var variant10 = v9_0;
          if (variant10 === null || variant10=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant10;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            dataView(memory0).setInt8(((arg1 >>> 0)) + 17, toUint8(e), true);
          }
          var variant12 = v9_1;
          if (variant12 === null || variant12=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 20, 0, true);
          } else {
            const e = variant12;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 20, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr11= encodeRes.ptr;
            var len11 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg1 >>> 0)) + 28, len11, true);
            dataView(memory0).setUint32(((arg1 >>> 0)) + 24, ptr11, true);
          }
          break;
        }
        case 'HTTP-request-denied': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 15, true);
          break;
        }
        case 'HTTP-request-length-required': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 16, true);
          break;
        }
        case 'HTTP-request-body-size': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 17, true);
          var variant13 = e;
          if (variant13 === null || variant13=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant13;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            dataView(memory0).setBigInt64(((arg1 >>> 0)) + 24, toUint64(e), true);
          }
          break;
        }
        case 'HTTP-request-method-invalid': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 18, true);
          break;
        }
        case 'HTTP-request-URI-invalid': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 19, true);
          break;
        }
        case 'HTTP-request-URI-too-long': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 20, true);
          break;
        }
        case 'HTTP-request-header-section-size': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 21, true);
          var variant14 = e;
          if (variant14 === null || variant14=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant14;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            dataView(memory0).setInt32(((arg1 >>> 0)) + 20, toUint32(e), true);
          }
          break;
        }
        case 'HTTP-request-header-size': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 22, true);
          var variant19 = e;
          if (variant19 === null || variant19=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant19;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            var {fieldName: v15_0, fieldSize: v15_1 } = e;
            var variant17 = v15_0;
            if (variant17 === null || variant17=== undefined) {
              dataView(memory0).setInt8(((arg1 >>> 0)) + 20, 0, true);
            } else {
              const e = variant17;
              dataView(memory0).setInt8(((arg1 >>> 0)) + 20, 1, true);
              
              var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
              var ptr16= encodeRes.ptr;
              var len16 = encodeRes.len;
              
              dataView(memory0).setUint32(((arg1 >>> 0)) + 28, len16, true);
              dataView(memory0).setUint32(((arg1 >>> 0)) + 24, ptr16, true);
            }
            var variant18 = v15_1;
            if (variant18 === null || variant18=== undefined) {
              dataView(memory0).setInt8(((arg1 >>> 0)) + 32, 0, true);
            } else {
              const e = variant18;
              dataView(memory0).setInt8(((arg1 >>> 0)) + 32, 1, true);
              dataView(memory0).setInt32(((arg1 >>> 0)) + 36, toUint32(e), true);
            }
          }
          break;
        }
        case 'HTTP-request-trailer-section-size': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 23, true);
          var variant20 = e;
          if (variant20 === null || variant20=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant20;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            dataView(memory0).setInt32(((arg1 >>> 0)) + 20, toUint32(e), true);
          }
          break;
        }
        case 'HTTP-request-trailer-size': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 24, true);
          var {fieldName: v21_0, fieldSize: v21_1 } = e;
          var variant23 = v21_0;
          if (variant23 === null || variant23=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant23;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr22= encodeRes.ptr;
            var len22 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg1 >>> 0)) + 24, len22, true);
            dataView(memory0).setUint32(((arg1 >>> 0)) + 20, ptr22, true);
          }
          var variant24 = v21_1;
          if (variant24 === null || variant24=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 28, 0, true);
          } else {
            const e = variant24;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 28, 1, true);
            dataView(memory0).setInt32(((arg1 >>> 0)) + 32, toUint32(e), true);
          }
          break;
        }
        case 'HTTP-response-incomplete': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 25, true);
          break;
        }
        case 'HTTP-response-header-section-size': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 26, true);
          var variant25 = e;
          if (variant25 === null || variant25=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant25;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            dataView(memory0).setInt32(((arg1 >>> 0)) + 20, toUint32(e), true);
          }
          break;
        }
        case 'HTTP-response-header-size': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 27, true);
          var {fieldName: v26_0, fieldSize: v26_1 } = e;
          var variant28 = v26_0;
          if (variant28 === null || variant28=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant28;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr27= encodeRes.ptr;
            var len27 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg1 >>> 0)) + 24, len27, true);
            dataView(memory0).setUint32(((arg1 >>> 0)) + 20, ptr27, true);
          }
          var variant29 = v26_1;
          if (variant29 === null || variant29=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 28, 0, true);
          } else {
            const e = variant29;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 28, 1, true);
            dataView(memory0).setInt32(((arg1 >>> 0)) + 32, toUint32(e), true);
          }
          break;
        }
        case 'HTTP-response-body-size': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 28, true);
          var variant30 = e;
          if (variant30 === null || variant30=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant30;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            dataView(memory0).setBigInt64(((arg1 >>> 0)) + 24, toUint64(e), true);
          }
          break;
        }
        case 'HTTP-response-trailer-section-size': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 29, true);
          var variant31 = e;
          if (variant31 === null || variant31=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant31;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            dataView(memory0).setInt32(((arg1 >>> 0)) + 20, toUint32(e), true);
          }
          break;
        }
        case 'HTTP-response-trailer-size': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 30, true);
          var {fieldName: v32_0, fieldSize: v32_1 } = e;
          var variant34 = v32_0;
          if (variant34 === null || variant34=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant34;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr33= encodeRes.ptr;
            var len33 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg1 >>> 0)) + 24, len33, true);
            dataView(memory0).setUint32(((arg1 >>> 0)) + 20, ptr33, true);
          }
          var variant35 = v32_1;
          if (variant35 === null || variant35=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 28, 0, true);
          } else {
            const e = variant35;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 28, 1, true);
            dataView(memory0).setInt32(((arg1 >>> 0)) + 32, toUint32(e), true);
          }
          break;
        }
        case 'HTTP-response-transfer-coding': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 31, true);
          var variant37 = e;
          if (variant37 === null || variant37=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant37;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr36= encodeRes.ptr;
            var len36 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg1 >>> 0)) + 24, len36, true);
            dataView(memory0).setUint32(((arg1 >>> 0)) + 20, ptr36, true);
          }
          break;
        }
        case 'HTTP-response-content-coding': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 32, true);
          var variant39 = e;
          if (variant39 === null || variant39=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant39;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr38= encodeRes.ptr;
            var len38 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg1 >>> 0)) + 24, len38, true);
            dataView(memory0).setUint32(((arg1 >>> 0)) + 20, ptr38, true);
          }
          break;
        }
        case 'HTTP-response-timeout': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 33, true);
          break;
        }
        case 'HTTP-upgrade-failed': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 34, true);
          break;
        }
        case 'HTTP-protocol-error': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 35, true);
          break;
        }
        case 'loop-detected': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 36, true);
          break;
        }
        case 'configuration-error': {
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 37, true);
          break;
        }
        case 'internal-error': {
          const e = variant42.val;
          dataView(memory0).setInt8(((arg1 >>> 0)) + 8, 38, true);
          var variant41 = e;
          if (variant41 === null || variant41=== undefined) {
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 0, true);
          } else {
            const e = variant41;
            dataView(memory0).setInt8(((arg1 >>> 0)) + 16, 1, true);
            
            var encodeRes = _utf8AllocateAndEncode(e, realloc0, memory0);
            var ptr40= encodeRes.ptr;
            var len40 = encodeRes.len;
            
            dataView(memory0).setUint32(((arg1 >>> 0)) + 24, len40, true);
            dataView(memory0).setUint32(((arg1 >>> 0)) + 20, ptr40, true);
          }
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant42.tag)}\` (received \`${variant42}\`) specified for \`ErrorCode\``);
        }
      }
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant43, valueType: typeof variant43});
      throw new TypeError('invalid variant specified for result');
    }
  }
  task.resolve([ret]); task.exit(); return ret;
});
_trampoline81.fnName = 'wasi:http/client@0.3.2#send';

const _trampoline82 = function(arg0) {
  DEBUG: _debugLog('[iface="wasi:random/insecure-seed@0.3.2", function="get-insecure-seed"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getInsecureSeed',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => getInsecureSeed(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var [tuple0_0, tuple0_1] = ret;
  dataView(memory0).setBigInt64(((arg0 >>> 0)) + 0, toUint64(tuple0_0), true);
  dataView(memory0).setBigInt64(((arg0 >>> 0)) + 8, toUint64(tuple0_1), true);
  DEBUG: _debugLog('[iface="wasi:random/insecure-seed@0.3.2", function="get-insecure-seed"][Instruction::Return]', {
    funcName: 'get-insecure-seed',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline82.fnName = 'wasi:random/insecure-seed@0.3.2#getInsecureSeed';

const _trampoline84 = function(arg0) {
  DEBUG: _debugLog('[iface="wasi:cli/stdin@0.3.2", function="read-via-stream"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'readViaStream',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => readViaStream(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var [tuple0_0, tuple0_1] = ret;
  
  if (!(symbolAsyncIterator in tuple0_0)
  && !(symbolIterator in tuple0_0)
  && !(tuple0_0 instanceof _PlatformReadableStream)) {
    DEBUG: _debugLog('[Instruction::StreamLower] object with no supported stream protocol', { tuple0_0});
    throw new Error('unrecognized stream object (no supported stream protocol)');
  }
  
  const cstate1 = getOrCreateAsyncState(0);
  if (!cstate1) { throw new Error(`missing component state for component [0]`); }
  
  const { writeEnd: hostWriteEnd1, readEnd: readEnd1 } = createStream(cstate1, {
    tableIdx: 0,
    elemMeta: {
      liftFn: _liftFlatU8,
      lowerFn: _lowerFlatU8,
      payloadTypeName: 'U8',
      isNone: false,
      isNumeric: true,
      isBorrowed: false,
      isAsyncValue: false,
      flatCount: 1,
      align32: 1,
      size32: 1,
      // TODO(feat): facilitate non utf8 string encoding for lowered streams
      stringEncoding: 'utf8',
      getReallocFn: undefined,
    },
  });
  
  const readFn1 = _genReadFnFromLowerableStream(tuple0_0);
  
  const hostInjectFn1 = _genStreamHostInjectFn({
    readFn: readFn1,
    hostWriteEnd: hostWriteEnd1,
    readEnd: readEnd1,
  });
  readEnd1.setHostInjectFn(hostInjectFn1);
  readEnd1.setHostDropFn(readFn1.drop);
  
  const streamWaitableIdx1 = readEnd1.waitableIdx();
  
  dataView(memory0).setInt32(((arg0 >>> 0)) + 0, streamWaitableIdx1, true);
  
  if (!_isFutureLowerableObject(tuple0_1)) {
    DEBUG: _debugLog('[Instruction::FutureLower] object is not a Promise/Thenable', { tuple0_1});
    throw new Error('unrecognized future object (not Promise/Thenable)');
  }
  
  const cstate2 = getOrCreateAsyncState(0);
  if (!cstate2) {
    throw new Error(`missing component state for component [0]`);
  }
  
  // TODO(feat): facilitate non utf8 string encoding for lowered futures
  const stringEncoding2= 'utf8';
  
  let outermostReadEnd2;
  let futuresList2= [];
  let future2 = tuple0_1;
  let nextFuture2;
  let openedCount2= -1;
  // Lower exactly this future layer. If its payload is another
  // future, elemMeta.lowerFn recursively creates that endpoint.
  let futureNestingLevel2= 0;
  
  while (futureNestingLevel2>= 0) {
    const {
      writeEnd,
      writeEndWaitableIdx,
      readEnd,
      readEndWaitableIdx
    } = createFuture(cstate2, {
      tableIdx: 0,
      elemMeta: {
        liftFn: _jcoLiftFn1(),
        lowerFn: _jcoLowerFn3(),
        payloadTypeName: 'Result(TypeResultIndex(0))',
        isNone: false,
        isNumeric: false,
        isBorrowed: false,
        isAsyncValue: false,
        flatCount: 2,
        align32: 1,
        size32: 2,
        stringEncoding: stringEncoding2,
        getReallocFn: undefined,
      }
    });
    
    const hostInjectFn2 = _genFutureHostInjectFn({
      promise: future2,
      stringEncoding: stringEncoding2,
      hostWriteEnd: writeEnd,
    });
    readEnd.setHostInjectFn(hostInjectFn2);
    
    const meta2= {
      isInnermost: futureNestingLevel2 === 0,
      level: futureNestingLevel2,
    };
    
    const innerFuture = future2;
    future2= { };
    future2[NESTED_FUTURE_SYMBOL] = meta2;
    future2.readEndWaitableIdx = readEndWaitableIdx;
    future2.writeEndWaitableIdx = writeEndWaitableIdx;
    future2.futureTableIdx = 0;
    future2.componentIdx = 0;
    future2.then = async (resolve, reject) => {
      let p;
      if (openedCount2 === 0) {
        p = innerFuture;
      } else {
        openedCount2++;
        p = futuresList2[futuresList2.length - (openedCount2+ 1)];
      }
      
      try {
        resolve(await p);
      } catch (err) {
        reject(err);
      }
    };
    
    outermostReadEnd2= readEnd;
    
    futuresList2.push(future2);
    futureNestingLevel2--;
  }
  
  const readEnd2 = outermostReadEnd2;
  
  // TODO: need to *lower* the internal future???
  
  const futureWaitableIdx2 = readEnd2.waitableIdx();
  
  dataView(memory0).setInt32(((arg0 >>> 0)) + 4, futureWaitableIdx2, true);
  DEBUG: _debugLog('[iface="wasi:cli/stdin@0.3.2", function="read-via-stream"][Instruction::Return]', {
    funcName: 'read-via-stream',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline84.fnName = 'wasi:cli/stdin@0.3.2#readViaStream';

const _trampoline86 = function(arg0, arg1, arg2) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.read-via-stream"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'readViaStream',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => rsc0.readViaStream(BigInt.asUintN(64, BigInt(arg1))), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var [tuple3_0, tuple3_1] = ret;
  
  if (!(symbolAsyncIterator in tuple3_0)
  && !(symbolIterator in tuple3_0)
  && !(tuple3_0 instanceof _PlatformReadableStream)) {
    DEBUG: _debugLog('[Instruction::StreamLower] object with no supported stream protocol', { tuple3_0});
    throw new Error('unrecognized stream object (no supported stream protocol)');
  }
  
  const cstate4 = getOrCreateAsyncState(0);
  if (!cstate4) { throw new Error(`missing component state for component [0]`); }
  
  const { writeEnd: hostWriteEnd4, readEnd: readEnd4 } = createStream(cstate4, {
    tableIdx: 0,
    elemMeta: {
      liftFn: _liftFlatU8,
      lowerFn: _lowerFlatU8,
      payloadTypeName: 'U8',
      isNone: false,
      isNumeric: true,
      isBorrowed: false,
      isAsyncValue: false,
      flatCount: 1,
      align32: 1,
      size32: 1,
      // TODO(feat): facilitate non utf8 string encoding for lowered streams
      stringEncoding: 'utf8',
      getReallocFn: undefined,
    },
  });
  
  const readFn4 = _genReadFnFromLowerableStream(tuple3_0);
  
  const hostInjectFn4 = _genStreamHostInjectFn({
    readFn: readFn4,
    hostWriteEnd: hostWriteEnd4,
    readEnd: readEnd4,
  });
  readEnd4.setHostInjectFn(hostInjectFn4);
  readEnd4.setHostDropFn(readFn4.drop);
  
  const streamWaitableIdx4 = readEnd4.waitableIdx();
  
  dataView(memory0).setInt32(((arg2 >>> 0)) + 0, streamWaitableIdx4, true);
  
  if (!_isFutureLowerableObject(tuple3_1)) {
    DEBUG: _debugLog('[Instruction::FutureLower] object is not a Promise/Thenable', { tuple3_1});
    throw new Error('unrecognized future object (not Promise/Thenable)');
  }
  
  const cstate5 = getOrCreateAsyncState(0);
  if (!cstate5) {
    throw new Error(`missing component state for component [0]`);
  }
  
  // TODO(feat): facilitate non utf8 string encoding for lowered futures
  const stringEncoding5= 'utf8';
  
  let outermostReadEnd5;
  let futuresList5= [];
  let future5 = tuple3_1;
  let nextFuture5;
  let openedCount5= -1;
  // Lower exactly this future layer. If its payload is another
  // future, elemMeta.lowerFn recursively creates that endpoint.
  let futureNestingLevel5= 0;
  
  while (futureNestingLevel5>= 0) {
    const {
      writeEnd,
      writeEndWaitableIdx,
      readEnd,
      readEndWaitableIdx
    } = createFuture(cstate5, {
      tableIdx: 3,
      elemMeta: {
        liftFn: _jcoLiftFn6(),
        lowerFn: _jcoLowerFn9(),
        payloadTypeName: 'Result(TypeResultIndex(7))',
        isNone: false,
        isNumeric: false,
        isBorrowed: false,
        isAsyncValue: false,
        flatCount: 5,
        align32: 4,
        size32: 20,
        stringEncoding: stringEncoding5,
        getReallocFn: undefined,
      }
    });
    
    const hostInjectFn5 = _genFutureHostInjectFn({
      promise: future5,
      stringEncoding: stringEncoding5,
      hostWriteEnd: writeEnd,
    });
    readEnd.setHostInjectFn(hostInjectFn5);
    
    const meta5= {
      isInnermost: futureNestingLevel5 === 0,
      level: futureNestingLevel5,
    };
    
    const innerFuture = future5;
    future5= { };
    future5[NESTED_FUTURE_SYMBOL] = meta5;
    future5.readEndWaitableIdx = readEndWaitableIdx;
    future5.writeEndWaitableIdx = writeEndWaitableIdx;
    future5.futureTableIdx = 3;
    future5.componentIdx = 0;
    future5.then = async (resolve, reject) => {
      let p;
      if (openedCount5 === 0) {
        p = innerFuture;
      } else {
        openedCount5++;
        p = futuresList5[futuresList5.length - (openedCount5+ 1)];
      }
      
      try {
        resolve(await p);
      } catch (err) {
        reject(err);
      }
    };
    
    outermostReadEnd5= readEnd;
    
    futuresList5.push(future5);
    futureNestingLevel5--;
  }
  
  const readEnd5 = outermostReadEnd5;
  
  // TODO: need to *lower* the internal future???
  
  const futureWaitableIdx5 = readEnd5.waitableIdx();
  
  dataView(memory0).setInt32(((arg2 >>> 0)) + 4, futureWaitableIdx5, true);
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.read-via-stream"][Instruction::Return]', {
    funcName: '[method]descriptor.read-via-stream',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline86.fnName = 'wasi:filesystem/types@0.3.2#readViaStream';

const _trampoline87 = async function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.get-flags"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'getFlags',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet3 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.getFlags();
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet3 !== null && typeof hostRet3 === 'object' && (hostRet3.tag === 'ok' || hostRet3.tag === 'err')
    ? hostRet3
    : { tag: 'ok', val: hostRet3};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant8 = ret;
  let variant8_0;
  let variant8_1;
  let variant8_2;
  let variant8_3;
  let variant8_4;
  switch (variant8.tag) {
    case 'ok': {
      const e = variant8.val;
      let flags4 = 0;
      if (typeof e === 'object' && e !== null) {
        flags4 = Boolean(e.read) << 0 | Boolean(e.write) << 1 | Boolean(e.fileIntegritySync) << 2 | Boolean(e.dataIntegritySync) << 3 | Boolean(e.requestedWriteSync) << 4 | Boolean(e.mutateDirectory) << 5;
      } else if (e !== null && e!== undefined) {
        throw new TypeError('only an object, undefined or null can be converted to flags');
      }
      variant8_0 = 0;
      variant8_1 = flags4;
      variant8_2 = 0;
      variant8_3 = 0;
      variant8_4 = 0;
      
      break;
    }
    case 'err': {
      const e = variant8.val;
      var variant7 = e;
      let variant7_0;
      let variant7_1;
      let variant7_2;
      let variant7_3;
      switch (variant7.tag) {
        case 'access': {
          variant7_0 = 0;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'already': {
          variant7_0 = 1;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant7_0 = 2;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'busy': {
          variant7_0 = 3;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'deadlock': {
          variant7_0 = 4;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'quota': {
          variant7_0 = 5;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'exist': {
          variant7_0 = 6;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant7_0 = 7;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant7_0 = 8;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'in-progress': {
          variant7_0 = 9;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'interrupted': {
          variant7_0 = 10;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'invalid': {
          variant7_0 = 11;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'io': {
          variant7_0 = 12;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'is-directory': {
          variant7_0 = 13;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'loop': {
          variant7_0 = 14;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant7_0 = 15;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'message-size': {
          variant7_0 = 16;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant7_0 = 17;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-device': {
          variant7_0 = 18;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-entry': {
          variant7_0 = 19;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-lock': {
          variant7_0 = 20;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant7_0 = 21;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant7_0 = 22;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-directory': {
          variant7_0 = 23;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-empty': {
          variant7_0 = 24;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant7_0 = 25;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'unsupported': {
          variant7_0 = 26;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-tty': {
          variant7_0 = 27;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant7_0 = 28;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'overflow': {
          variant7_0 = 29;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant7_0 = 30;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'pipe': {
          variant7_0 = 31;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'read-only': {
          variant7_0 = 32;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant7_0 = 33;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant7_0 = 34;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'cross-device': {
          variant7_0 = 35;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'other': {
          const e = variant7.val;
          var variant6 = e;
          let variant6_0;
          let variant6_1;
          let variant6_2;
          if (variant6 === null || variant6=== undefined) {
            variant6_0 = 0;
            variant6_1 = 0;
            variant6_2 = 0;
          } else {
            const e = variant6;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr5= encodeRes.ptr;
            var len5 = encodeRes.len;
            
            variant6_0 = 1;
            variant6_1 = ptr5;
            variant6_2 = len5;
          }
          variant7_0 = 36;
          variant7_1 = variant6_0;
          variant7_2 = variant6_1;
          variant7_3 = variant6_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`ErrorCode\``);
        }
      }
      variant8_0 = 1;
      variant8_1 = variant7_0;
      variant8_2 = variant7_1;
      variant8_3 = variant7_2;
      variant8_4 = variant7_3;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant8, valueType: typeof variant8});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.get-flags"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.get-flags',
    paramCount: 5,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.get-flags',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.get-flags',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline87.fnName = 'wasi:filesystem/types@0.3.2#getFlags';

const _trampoline88 = async function(arg0, arg1, arg2) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.set-size"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'setSize',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet3 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.setSize(BigInt.asUintN(64, BigInt(arg1)));
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet3 !== null && typeof hostRet3 === 'object' && (hostRet3.tag === 'ok' || hostRet3.tag === 'err')
    ? hostRet3
    : { tag: 'ok', val: hostRet3};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant7 = ret;
  let variant7_0;
  let variant7_1;
  let variant7_2;
  let variant7_3;
  let variant7_4;
  switch (variant7.tag) {
    case 'ok': {
      const e = variant7.val;
      variant7_0 = 0;
      variant7_1 = 0;
      variant7_2 = 0;
      variant7_3 = 0;
      variant7_4 = 0;
      
      break;
    }
    case 'err': {
      const e = variant7.val;
      var variant6 = e;
      let variant6_0;
      let variant6_1;
      let variant6_2;
      let variant6_3;
      switch (variant6.tag) {
        case 'access': {
          variant6_0 = 0;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'already': {
          variant6_0 = 1;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant6_0 = 2;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'busy': {
          variant6_0 = 3;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'deadlock': {
          variant6_0 = 4;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'quota': {
          variant6_0 = 5;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'exist': {
          variant6_0 = 6;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant6_0 = 7;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant6_0 = 8;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'in-progress': {
          variant6_0 = 9;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'interrupted': {
          variant6_0 = 10;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'invalid': {
          variant6_0 = 11;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'io': {
          variant6_0 = 12;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'is-directory': {
          variant6_0 = 13;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'loop': {
          variant6_0 = 14;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant6_0 = 15;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'message-size': {
          variant6_0 = 16;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant6_0 = 17;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'no-device': {
          variant6_0 = 18;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'no-entry': {
          variant6_0 = 19;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'no-lock': {
          variant6_0 = 20;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant6_0 = 21;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant6_0 = 22;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'not-directory': {
          variant6_0 = 23;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'not-empty': {
          variant6_0 = 24;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant6_0 = 25;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'unsupported': {
          variant6_0 = 26;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'no-tty': {
          variant6_0 = 27;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant6_0 = 28;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'overflow': {
          variant6_0 = 29;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant6_0 = 30;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'pipe': {
          variant6_0 = 31;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'read-only': {
          variant6_0 = 32;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant6_0 = 33;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant6_0 = 34;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'cross-device': {
          variant6_0 = 35;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'other': {
          const e = variant6.val;
          var variant5 = e;
          let variant5_0;
          let variant5_1;
          let variant5_2;
          if (variant5 === null || variant5=== undefined) {
            variant5_0 = 0;
            variant5_1 = 0;
            variant5_2 = 0;
          } else {
            const e = variant5;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr4= encodeRes.ptr;
            var len4 = encodeRes.len;
            
            variant5_0 = 1;
            variant5_1 = ptr4;
            variant5_2 = len4;
          }
          variant6_0 = 36;
          variant6_1 = variant5_0;
          variant6_2 = variant5_1;
          variant6_3 = variant5_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant6.tag)}\` (received \`${variant6}\`) specified for \`ErrorCode\``);
        }
      }
      variant7_0 = 1;
      variant7_1 = variant6_0;
      variant7_2 = variant6_1;
      variant7_3 = variant6_2;
      variant7_4 = variant6_3;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant7, valueType: typeof variant7});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.set-size"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.set-size',
    paramCount: 5,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.set-size',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.set-size',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline88.fnName = 'wasi:filesystem/types@0.3.2#setSize';

const _trampoline89 = async function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.sync"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'sync',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet3 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.sync();
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet3 !== null && typeof hostRet3 === 'object' && (hostRet3.tag === 'ok' || hostRet3.tag === 'err')
    ? hostRet3
    : { tag: 'ok', val: hostRet3};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant7 = ret;
  let variant7_0;
  let variant7_1;
  let variant7_2;
  let variant7_3;
  let variant7_4;
  switch (variant7.tag) {
    case 'ok': {
      const e = variant7.val;
      variant7_0 = 0;
      variant7_1 = 0;
      variant7_2 = 0;
      variant7_3 = 0;
      variant7_4 = 0;
      
      break;
    }
    case 'err': {
      const e = variant7.val;
      var variant6 = e;
      let variant6_0;
      let variant6_1;
      let variant6_2;
      let variant6_3;
      switch (variant6.tag) {
        case 'access': {
          variant6_0 = 0;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'already': {
          variant6_0 = 1;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant6_0 = 2;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'busy': {
          variant6_0 = 3;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'deadlock': {
          variant6_0 = 4;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'quota': {
          variant6_0 = 5;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'exist': {
          variant6_0 = 6;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant6_0 = 7;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant6_0 = 8;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'in-progress': {
          variant6_0 = 9;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'interrupted': {
          variant6_0 = 10;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'invalid': {
          variant6_0 = 11;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'io': {
          variant6_0 = 12;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'is-directory': {
          variant6_0 = 13;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'loop': {
          variant6_0 = 14;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant6_0 = 15;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'message-size': {
          variant6_0 = 16;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant6_0 = 17;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'no-device': {
          variant6_0 = 18;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'no-entry': {
          variant6_0 = 19;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'no-lock': {
          variant6_0 = 20;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant6_0 = 21;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant6_0 = 22;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'not-directory': {
          variant6_0 = 23;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'not-empty': {
          variant6_0 = 24;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant6_0 = 25;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'unsupported': {
          variant6_0 = 26;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'no-tty': {
          variant6_0 = 27;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant6_0 = 28;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'overflow': {
          variant6_0 = 29;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant6_0 = 30;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'pipe': {
          variant6_0 = 31;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'read-only': {
          variant6_0 = 32;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant6_0 = 33;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant6_0 = 34;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'cross-device': {
          variant6_0 = 35;
          variant6_1 = 0;
          variant6_2 = 0;
          variant6_3 = 0;
          break;
        }
        case 'other': {
          const e = variant6.val;
          var variant5 = e;
          let variant5_0;
          let variant5_1;
          let variant5_2;
          if (variant5 === null || variant5=== undefined) {
            variant5_0 = 0;
            variant5_1 = 0;
            variant5_2 = 0;
          } else {
            const e = variant5;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr4= encodeRes.ptr;
            var len4 = encodeRes.len;
            
            variant5_0 = 1;
            variant5_1 = ptr4;
            variant5_2 = len4;
          }
          variant6_0 = 36;
          variant6_1 = variant5_0;
          variant6_2 = variant5_1;
          variant6_3 = variant5_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant6.tag)}\` (received \`${variant6}\`) specified for \`ErrorCode\``);
        }
      }
      variant7_0 = 1;
      variant7_1 = variant6_0;
      variant7_2 = variant6_1;
      variant7_3 = variant6_2;
      variant7_4 = variant6_3;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant7, valueType: typeof variant7});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.sync"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.sync',
    paramCount: 5,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.sync',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.sync',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline89.fnName = 'wasi:filesystem/types@0.3.2#sync';

const _trampoline90 = async function(arg0, arg1, arg2, arg3) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  var ptr3 = (arg1 >>> 0) >>> 0;
  var len3 = arg2 >>> 0;
  
  var buffer3 = memory0.buffer;
  if (ptr3 + len3 * 1 > buffer3.byteLength) {
    throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
  }
  
  var result3 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.create-directory-at"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'createDirectoryAt',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet4 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.createDirectoryAt(result3);
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet4 !== null && typeof hostRet4 === 'object' && (hostRet4.tag === 'ok' || hostRet4.tag === 'err')
    ? hostRet4
    : { tag: 'ok', val: hostRet4};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant8 = ret;
  let variant8_0;
  let variant8_1;
  let variant8_2;
  let variant8_3;
  let variant8_4;
  switch (variant8.tag) {
    case 'ok': {
      const e = variant8.val;
      variant8_0 = 0;
      variant8_1 = 0;
      variant8_2 = 0;
      variant8_3 = 0;
      variant8_4 = 0;
      
      break;
    }
    case 'err': {
      const e = variant8.val;
      var variant7 = e;
      let variant7_0;
      let variant7_1;
      let variant7_2;
      let variant7_3;
      switch (variant7.tag) {
        case 'access': {
          variant7_0 = 0;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'already': {
          variant7_0 = 1;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant7_0 = 2;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'busy': {
          variant7_0 = 3;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'deadlock': {
          variant7_0 = 4;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'quota': {
          variant7_0 = 5;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'exist': {
          variant7_0 = 6;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant7_0 = 7;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant7_0 = 8;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'in-progress': {
          variant7_0 = 9;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'interrupted': {
          variant7_0 = 10;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'invalid': {
          variant7_0 = 11;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'io': {
          variant7_0 = 12;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'is-directory': {
          variant7_0 = 13;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'loop': {
          variant7_0 = 14;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant7_0 = 15;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'message-size': {
          variant7_0 = 16;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant7_0 = 17;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-device': {
          variant7_0 = 18;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-entry': {
          variant7_0 = 19;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-lock': {
          variant7_0 = 20;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant7_0 = 21;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant7_0 = 22;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-directory': {
          variant7_0 = 23;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-empty': {
          variant7_0 = 24;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant7_0 = 25;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'unsupported': {
          variant7_0 = 26;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-tty': {
          variant7_0 = 27;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant7_0 = 28;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'overflow': {
          variant7_0 = 29;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant7_0 = 30;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'pipe': {
          variant7_0 = 31;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'read-only': {
          variant7_0 = 32;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant7_0 = 33;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant7_0 = 34;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'cross-device': {
          variant7_0 = 35;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'other': {
          const e = variant7.val;
          var variant6 = e;
          let variant6_0;
          let variant6_1;
          let variant6_2;
          if (variant6 === null || variant6=== undefined) {
            variant6_0 = 0;
            variant6_1 = 0;
            variant6_2 = 0;
          } else {
            const e = variant6;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr5= encodeRes.ptr;
            var len5 = encodeRes.len;
            
            variant6_0 = 1;
            variant6_1 = ptr5;
            variant6_2 = len5;
          }
          variant7_0 = 36;
          variant7_1 = variant6_0;
          variant7_2 = variant6_1;
          variant7_3 = variant6_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`ErrorCode\``);
        }
      }
      variant8_0 = 1;
      variant8_1 = variant7_0;
      variant8_2 = variant7_1;
      variant8_3 = variant7_2;
      variant8_4 = variant7_3;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant8, valueType: typeof variant8});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.create-directory-at"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.create-directory-at',
    paramCount: 5,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.create-directory-at',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.create-directory-at',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline90.fnName = 'wasi:filesystem/types@0.3.2#createDirectoryAt';

const _trampoline91 = async function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.stat"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'stat',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet3 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.stat();
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet3 !== null && typeof hostRet3 === 'object' && (hostRet3.tag === 'ok' || hostRet3.tag === 'err')
    ? hostRet3
    : { tag: 'ok', val: hostRet3};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant17 = ret;
  let variant17_0;
  let variant17_1;
  let variant17_2;
  let variant17_3;
  let variant17_4;
  let variant17_5;
  let variant17_6;
  let variant17_7;
  let variant17_8;
  let variant17_9;
  let variant17_10;
  let variant17_11;
  let variant17_12;
  let variant17_13;
  let variant17_14;
  let variant17_15;
  switch (variant17.tag) {
    case 'ok': {
      const e = variant17.val;
      var {type: v4_0, linkCount: v4_1, size: v4_2, dataAccessTimestamp: v4_3, dataModificationTimestamp: v4_4, statusChangeTimestamp: v4_5 } = e;
      var variant7 = v4_0;
      let variant7_0;
      let variant7_1;
      let variant7_2;
      let variant7_3;
      switch (variant7.tag) {
        case 'block-device': {
          variant7_0 = 0;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'character-device': {
          variant7_0 = 1;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'directory': {
          variant7_0 = 2;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'fifo': {
          variant7_0 = 3;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'symbolic-link': {
          variant7_0 = 4;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'regular-file': {
          variant7_0 = 5;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'socket': {
          variant7_0 = 6;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'other': {
          const e = variant7.val;
          var variant6 = e;
          let variant6_0;
          let variant6_1;
          let variant6_2;
          if (variant6 === null || variant6=== undefined) {
            variant6_0 = 0;
            variant6_1 = 0;
            variant6_2 = 0;
          } else {
            const e = variant6;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr5= encodeRes.ptr;
            var len5 = encodeRes.len;
            
            variant6_0 = 1;
            variant6_1 = ptr5;
            variant6_2 = len5;
          }
          variant7_0 = 7;
          variant7_1 = variant6_0;
          variant7_2 = variant6_1;
          variant7_3 = variant6_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`DescriptorType\``);
        }
      }
      var variant9 = v4_3;
      let variant9_0;
      let variant9_1;
      let variant9_2;
      if (variant9 === null || variant9=== undefined) {
        variant9_0 = 0;
        variant9_1 = 0n;
        variant9_2 = 0;
      } else {
        const e = variant9;
        var {seconds: v8_0, nanoseconds: v8_1 } = e;
        variant9_0 = 1;
        variant9_1 = toInt64(v8_0);
        variant9_2 = toUint32(v8_1);
      }
      var variant11 = v4_4;
      let variant11_0;
      let variant11_1;
      let variant11_2;
      if (variant11 === null || variant11=== undefined) {
        variant11_0 = 0;
        variant11_1 = 0n;
        variant11_2 = 0;
      } else {
        const e = variant11;
        var {seconds: v10_0, nanoseconds: v10_1 } = e;
        variant11_0 = 1;
        variant11_1 = toInt64(v10_0);
        variant11_2 = toUint32(v10_1);
      }
      var variant13 = v4_5;
      let variant13_0;
      let variant13_1;
      let variant13_2;
      if (variant13 === null || variant13=== undefined) {
        variant13_0 = 0;
        variant13_1 = 0n;
        variant13_2 = 0;
      } else {
        const e = variant13;
        var {seconds: v12_0, nanoseconds: v12_1 } = e;
        variant13_0 = 1;
        variant13_1 = toInt64(v12_0);
        variant13_2 = toUint32(v12_1);
      }
      variant17_0 = 0;
      variant17_1 = variant7_0;
      variant17_2 = variant7_1;
      variant17_3 = variant7_2;
      variant17_4 = variant7_3;
      variant17_5 = toUint64(v4_1);
      variant17_6 = toUint64(v4_2);
      variant17_7 = variant9_0;
      variant17_8 = variant9_1;
      variant17_9 = variant9_2;
      variant17_10 = variant11_0;
      variant17_11 = variant11_1;
      variant17_12 = variant11_2;
      variant17_13 = variant13_0;
      variant17_14 = variant13_1;
      variant17_15 = variant13_2;
      
      break;
    }
    case 'err': {
      const e = variant17.val;
      var variant16 = e;
      let variant16_0;
      let variant16_1;
      let variant16_2;
      let variant16_3;
      switch (variant16.tag) {
        case 'access': {
          variant16_0 = 0;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'already': {
          variant16_0 = 1;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant16_0 = 2;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'busy': {
          variant16_0 = 3;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'deadlock': {
          variant16_0 = 4;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'quota': {
          variant16_0 = 5;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'exist': {
          variant16_0 = 6;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant16_0 = 7;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant16_0 = 8;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'in-progress': {
          variant16_0 = 9;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'interrupted': {
          variant16_0 = 10;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'invalid': {
          variant16_0 = 11;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'io': {
          variant16_0 = 12;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'is-directory': {
          variant16_0 = 13;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'loop': {
          variant16_0 = 14;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant16_0 = 15;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'message-size': {
          variant16_0 = 16;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant16_0 = 17;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'no-device': {
          variant16_0 = 18;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'no-entry': {
          variant16_0 = 19;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'no-lock': {
          variant16_0 = 20;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant16_0 = 21;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant16_0 = 22;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'not-directory': {
          variant16_0 = 23;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'not-empty': {
          variant16_0 = 24;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant16_0 = 25;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'unsupported': {
          variant16_0 = 26;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'no-tty': {
          variant16_0 = 27;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant16_0 = 28;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'overflow': {
          variant16_0 = 29;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant16_0 = 30;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'pipe': {
          variant16_0 = 31;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'read-only': {
          variant16_0 = 32;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant16_0 = 33;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant16_0 = 34;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'cross-device': {
          variant16_0 = 35;
          variant16_1 = 0;
          variant16_2 = 0;
          variant16_3 = 0;
          break;
        }
        case 'other': {
          const e = variant16.val;
          var variant15 = e;
          let variant15_0;
          let variant15_1;
          let variant15_2;
          if (variant15 === null || variant15=== undefined) {
            variant15_0 = 0;
            variant15_1 = 0;
            variant15_2 = 0;
          } else {
            const e = variant15;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr14= encodeRes.ptr;
            var len14 = encodeRes.len;
            
            variant15_0 = 1;
            variant15_1 = ptr14;
            variant15_2 = len14;
          }
          variant16_0 = 36;
          variant16_1 = variant15_0;
          variant16_2 = variant15_1;
          variant16_3 = variant15_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant16.tag)}\` (received \`${variant16}\`) specified for \`ErrorCode\``);
        }
      }
      variant17_0 = 1;
      variant17_1 = variant16_0;
      variant17_2 = variant16_1;
      variant17_3 = variant16_2;
      variant17_4 = variant16_3;
      variant17_5 = 0n;
      variant17_6 = 0n;
      variant17_7 = 0;
      variant17_8 = 0n;
      variant17_9 = 0;
      variant17_10 = 0;
      variant17_11 = 0n;
      variant17_12 = 0;
      variant17_13 = 0;
      variant17_14 = 0n;
      variant17_15 = 0;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant17, valueType: typeof variant17});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.stat"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.stat',
    paramCount: 16,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.stat',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.stat',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline91.fnName = 'wasi:filesystem/types@0.3.2#stat';

const _trampoline92 = async function(arg0, arg1, arg2, arg3, arg4) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  var flags3 = {
    symlinkFollow: Boolean(arg1 & 1),
  };
  var ptr4 = (arg2 >>> 0) >>> 0;
  var len4 = arg3 >>> 0;
  
  var buffer4 = memory0.buffer;
  if (ptr4 + len4 * 1 > buffer4.byteLength) {
    throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
  }
  
  var result4 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer4, ptr4, len4));
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.stat-at"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'statAt',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet5 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.statAt(flags3, result4);
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet5 !== null && typeof hostRet5 === 'object' && (hostRet5.tag === 'ok' || hostRet5.tag === 'err')
    ? hostRet5
    : { tag: 'ok', val: hostRet5};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant19 = ret;
  let variant19_0;
  let variant19_1;
  let variant19_2;
  let variant19_3;
  let variant19_4;
  let variant19_5;
  let variant19_6;
  let variant19_7;
  let variant19_8;
  let variant19_9;
  let variant19_10;
  let variant19_11;
  let variant19_12;
  let variant19_13;
  let variant19_14;
  let variant19_15;
  switch (variant19.tag) {
    case 'ok': {
      const e = variant19.val;
      var {type: v6_0, linkCount: v6_1, size: v6_2, dataAccessTimestamp: v6_3, dataModificationTimestamp: v6_4, statusChangeTimestamp: v6_5 } = e;
      var variant9 = v6_0;
      let variant9_0;
      let variant9_1;
      let variant9_2;
      let variant9_3;
      switch (variant9.tag) {
        case 'block-device': {
          variant9_0 = 0;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'character-device': {
          variant9_0 = 1;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'directory': {
          variant9_0 = 2;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'fifo': {
          variant9_0 = 3;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'symbolic-link': {
          variant9_0 = 4;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'regular-file': {
          variant9_0 = 5;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'socket': {
          variant9_0 = 6;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'other': {
          const e = variant9.val;
          var variant8 = e;
          let variant8_0;
          let variant8_1;
          let variant8_2;
          if (variant8 === null || variant8=== undefined) {
            variant8_0 = 0;
            variant8_1 = 0;
            variant8_2 = 0;
          } else {
            const e = variant8;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr7= encodeRes.ptr;
            var len7 = encodeRes.len;
            
            variant8_0 = 1;
            variant8_1 = ptr7;
            variant8_2 = len7;
          }
          variant9_0 = 7;
          variant9_1 = variant8_0;
          variant9_2 = variant8_1;
          variant9_3 = variant8_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant9.tag)}\` (received \`${variant9}\`) specified for \`DescriptorType\``);
        }
      }
      var variant11 = v6_3;
      let variant11_0;
      let variant11_1;
      let variant11_2;
      if (variant11 === null || variant11=== undefined) {
        variant11_0 = 0;
        variant11_1 = 0n;
        variant11_2 = 0;
      } else {
        const e = variant11;
        var {seconds: v10_0, nanoseconds: v10_1 } = e;
        variant11_0 = 1;
        variant11_1 = toInt64(v10_0);
        variant11_2 = toUint32(v10_1);
      }
      var variant13 = v6_4;
      let variant13_0;
      let variant13_1;
      let variant13_2;
      if (variant13 === null || variant13=== undefined) {
        variant13_0 = 0;
        variant13_1 = 0n;
        variant13_2 = 0;
      } else {
        const e = variant13;
        var {seconds: v12_0, nanoseconds: v12_1 } = e;
        variant13_0 = 1;
        variant13_1 = toInt64(v12_0);
        variant13_2 = toUint32(v12_1);
      }
      var variant15 = v6_5;
      let variant15_0;
      let variant15_1;
      let variant15_2;
      if (variant15 === null || variant15=== undefined) {
        variant15_0 = 0;
        variant15_1 = 0n;
        variant15_2 = 0;
      } else {
        const e = variant15;
        var {seconds: v14_0, nanoseconds: v14_1 } = e;
        variant15_0 = 1;
        variant15_1 = toInt64(v14_0);
        variant15_2 = toUint32(v14_1);
      }
      variant19_0 = 0;
      variant19_1 = variant9_0;
      variant19_2 = variant9_1;
      variant19_3 = variant9_2;
      variant19_4 = variant9_3;
      variant19_5 = toUint64(v6_1);
      variant19_6 = toUint64(v6_2);
      variant19_7 = variant11_0;
      variant19_8 = variant11_1;
      variant19_9 = variant11_2;
      variant19_10 = variant13_0;
      variant19_11 = variant13_1;
      variant19_12 = variant13_2;
      variant19_13 = variant15_0;
      variant19_14 = variant15_1;
      variant19_15 = variant15_2;
      
      break;
    }
    case 'err': {
      const e = variant19.val;
      var variant18 = e;
      let variant18_0;
      let variant18_1;
      let variant18_2;
      let variant18_3;
      switch (variant18.tag) {
        case 'access': {
          variant18_0 = 0;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'already': {
          variant18_0 = 1;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant18_0 = 2;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'busy': {
          variant18_0 = 3;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'deadlock': {
          variant18_0 = 4;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'quota': {
          variant18_0 = 5;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'exist': {
          variant18_0 = 6;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant18_0 = 7;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant18_0 = 8;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'in-progress': {
          variant18_0 = 9;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'interrupted': {
          variant18_0 = 10;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'invalid': {
          variant18_0 = 11;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'io': {
          variant18_0 = 12;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'is-directory': {
          variant18_0 = 13;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'loop': {
          variant18_0 = 14;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant18_0 = 15;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'message-size': {
          variant18_0 = 16;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant18_0 = 17;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'no-device': {
          variant18_0 = 18;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'no-entry': {
          variant18_0 = 19;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'no-lock': {
          variant18_0 = 20;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant18_0 = 21;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant18_0 = 22;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'not-directory': {
          variant18_0 = 23;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'not-empty': {
          variant18_0 = 24;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant18_0 = 25;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'unsupported': {
          variant18_0 = 26;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'no-tty': {
          variant18_0 = 27;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant18_0 = 28;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'overflow': {
          variant18_0 = 29;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant18_0 = 30;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'pipe': {
          variant18_0 = 31;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'read-only': {
          variant18_0 = 32;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant18_0 = 33;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant18_0 = 34;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'cross-device': {
          variant18_0 = 35;
          variant18_1 = 0;
          variant18_2 = 0;
          variant18_3 = 0;
          break;
        }
        case 'other': {
          const e = variant18.val;
          var variant17 = e;
          let variant17_0;
          let variant17_1;
          let variant17_2;
          if (variant17 === null || variant17=== undefined) {
            variant17_0 = 0;
            variant17_1 = 0;
            variant17_2 = 0;
          } else {
            const e = variant17;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr16= encodeRes.ptr;
            var len16 = encodeRes.len;
            
            variant17_0 = 1;
            variant17_1 = ptr16;
            variant17_2 = len16;
          }
          variant18_0 = 36;
          variant18_1 = variant17_0;
          variant18_2 = variant17_1;
          variant18_3 = variant17_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant18.tag)}\` (received \`${variant18}\`) specified for \`ErrorCode\``);
        }
      }
      variant19_0 = 1;
      variant19_1 = variant18_0;
      variant19_2 = variant18_1;
      variant19_3 = variant18_2;
      variant19_4 = variant18_3;
      variant19_5 = 0n;
      variant19_6 = 0n;
      variant19_7 = 0;
      variant19_8 = 0n;
      variant19_9 = 0;
      variant19_10 = 0;
      variant19_11 = 0n;
      variant19_12 = 0;
      variant19_13 = 0;
      variant19_14 = 0n;
      variant19_15 = 0;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant19, valueType: typeof variant19});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.stat-at"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.stat-at',
    paramCount: 16,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.stat-at',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.stat-at',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline92.fnName = 'wasi:filesystem/types@0.3.2#statAt';

const _trampoline93 = async function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  var flags3 = {
    symlinkFollow: Boolean(arg1 & 1),
  };
  var ptr4 = (arg2 >>> 0) >>> 0;
  var len4 = arg3 >>> 0;
  
  var buffer4 = memory0.buffer;
  if (ptr4 + len4 * 1 > buffer4.byteLength) {
    throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
  }
  
  var result4 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer4, ptr4, len4));
  let variant5;
  switch (arg4) {
    case 0: {
      variant5= {
        tag: 'no-change',
      };
      break;
    }
    case 1: {
      variant5= {
        tag: 'now',
      };
      break;
    }
    case 2: {
      variant5= {
        tag: 'timestamp',
        val: {
          seconds: arg5,
          nanoseconds: arg6 >>> 0,
        }
      };
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for NewTimestamp');
    }
  }
  let variant6;
  switch (arg7) {
    case 0: {
      variant6= {
        tag: 'no-change',
      };
      break;
    }
    case 1: {
      variant6= {
        tag: 'now',
      };
      break;
    }
    case 2: {
      variant6= {
        tag: 'timestamp',
        val: {
          seconds: arg8,
          nanoseconds: arg9 >>> 0,
        }
      };
      break;
    }
    default: {
      throw new TypeError('invalid variant discriminant for NewTimestamp');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.set-times-at"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'setTimesAt',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet7 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.setTimesAt(flags3, result4, variant5, variant6);
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet7 !== null && typeof hostRet7 === 'object' && (hostRet7.tag === 'ok' || hostRet7.tag === 'err')
    ? hostRet7
    : { tag: 'ok', val: hostRet7};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant11 = ret;
  let variant11_0;
  let variant11_1;
  let variant11_2;
  let variant11_3;
  let variant11_4;
  switch (variant11.tag) {
    case 'ok': {
      const e = variant11.val;
      variant11_0 = 0;
      variant11_1 = 0;
      variant11_2 = 0;
      variant11_3 = 0;
      variant11_4 = 0;
      
      break;
    }
    case 'err': {
      const e = variant11.val;
      var variant10 = e;
      let variant10_0;
      let variant10_1;
      let variant10_2;
      let variant10_3;
      switch (variant10.tag) {
        case 'access': {
          variant10_0 = 0;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'already': {
          variant10_0 = 1;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant10_0 = 2;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'busy': {
          variant10_0 = 3;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'deadlock': {
          variant10_0 = 4;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'quota': {
          variant10_0 = 5;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'exist': {
          variant10_0 = 6;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant10_0 = 7;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant10_0 = 8;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'in-progress': {
          variant10_0 = 9;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'interrupted': {
          variant10_0 = 10;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'invalid': {
          variant10_0 = 11;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'io': {
          variant10_0 = 12;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'is-directory': {
          variant10_0 = 13;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'loop': {
          variant10_0 = 14;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant10_0 = 15;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'message-size': {
          variant10_0 = 16;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant10_0 = 17;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'no-device': {
          variant10_0 = 18;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'no-entry': {
          variant10_0 = 19;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'no-lock': {
          variant10_0 = 20;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant10_0 = 21;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant10_0 = 22;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'not-directory': {
          variant10_0 = 23;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'not-empty': {
          variant10_0 = 24;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant10_0 = 25;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'unsupported': {
          variant10_0 = 26;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'no-tty': {
          variant10_0 = 27;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant10_0 = 28;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'overflow': {
          variant10_0 = 29;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant10_0 = 30;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'pipe': {
          variant10_0 = 31;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'read-only': {
          variant10_0 = 32;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant10_0 = 33;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant10_0 = 34;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'cross-device': {
          variant10_0 = 35;
          variant10_1 = 0;
          variant10_2 = 0;
          variant10_3 = 0;
          break;
        }
        case 'other': {
          const e = variant10.val;
          var variant9 = e;
          let variant9_0;
          let variant9_1;
          let variant9_2;
          if (variant9 === null || variant9=== undefined) {
            variant9_0 = 0;
            variant9_1 = 0;
            variant9_2 = 0;
          } else {
            const e = variant9;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr8= encodeRes.ptr;
            var len8 = encodeRes.len;
            
            variant9_0 = 1;
            variant9_1 = ptr8;
            variant9_2 = len8;
          }
          variant10_0 = 36;
          variant10_1 = variant9_0;
          variant10_2 = variant9_1;
          variant10_3 = variant9_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant10.tag)}\` (received \`${variant10}\`) specified for \`ErrorCode\``);
        }
      }
      variant11_0 = 1;
      variant11_1 = variant10_0;
      variant11_2 = variant10_1;
      variant11_3 = variant10_2;
      variant11_4 = variant10_3;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant11, valueType: typeof variant11});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.set-times-at"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.set-times-at',
    paramCount: 5,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.set-times-at',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.set-times-at',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline93.fnName = 'wasi:filesystem/types@0.3.2#setTimesAt';

const _trampoline94 = async function(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  var flags3 = {
    symlinkFollow: Boolean(arg1 & 1),
  };
  var ptr4 = (arg2 >>> 0) >>> 0;
  var len4 = arg3 >>> 0;
  
  var buffer4 = memory0.buffer;
  if (ptr4 + len4 * 1 > buffer4.byteLength) {
    throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
  }
  
  var result4 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer4, ptr4, len4));
  var flags5 = {
    create: Boolean(arg4 & 1),
    directory: Boolean(arg4 & 2),
    exclusive: Boolean(arg4 & 4),
    truncate: Boolean(arg4 & 8),
  };
  var flags6 = {
    read: Boolean(arg5 & 1),
    write: Boolean(arg5 & 2),
    fileIntegritySync: Boolean(arg5 & 4),
    dataIntegritySync: Boolean(arg5 & 8),
    requestedWriteSync: Boolean(arg5 & 16),
    mutateDirectory: Boolean(arg5 & 32),
  };
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.open-at"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'openAt',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet7 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.openAt(flags3, result4, flags5, flags6);
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet7 !== null && typeof hostRet7 === 'object' && (hostRet7.tag === 'ok' || hostRet7.tag === 'err')
    ? hostRet7
    : { tag: 'ok', val: hostRet7};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant12 = ret;
  let variant12_0;
  let variant12_1;
  let variant12_2;
  let variant12_3;
  let variant12_4;
  switch (variant12.tag) {
    case 'ok': {
      const e = variant12.val;
      
      if (!(e instanceof Descriptor)) {
        throw new TypeError('Resource error: Not a valid \"Descriptor\" resource.');
      }
      
      
      var handle8 = e[symbolRscHandle];
      if (!handle8) {
        
        const rep = (e[symbolRscRep] ?? ++captureCnt6) >>> 0;
        captureTable6.set(rep, e);
        handle8 = rscTableCreateOwn(handleTable6, rep);
      }
      
      variant12_0 = 0;
      variant12_1 = handle8;
      variant12_2 = 0;
      variant12_3 = 0;
      variant12_4 = 0;
      
      break;
    }
    case 'err': {
      const e = variant12.val;
      var variant11 = e;
      let variant11_0;
      let variant11_1;
      let variant11_2;
      let variant11_3;
      switch (variant11.tag) {
        case 'access': {
          variant11_0 = 0;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'already': {
          variant11_0 = 1;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant11_0 = 2;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'busy': {
          variant11_0 = 3;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'deadlock': {
          variant11_0 = 4;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'quota': {
          variant11_0 = 5;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'exist': {
          variant11_0 = 6;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant11_0 = 7;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant11_0 = 8;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'in-progress': {
          variant11_0 = 9;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'interrupted': {
          variant11_0 = 10;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'invalid': {
          variant11_0 = 11;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'io': {
          variant11_0 = 12;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'is-directory': {
          variant11_0 = 13;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'loop': {
          variant11_0 = 14;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant11_0 = 15;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'message-size': {
          variant11_0 = 16;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant11_0 = 17;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'no-device': {
          variant11_0 = 18;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'no-entry': {
          variant11_0 = 19;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'no-lock': {
          variant11_0 = 20;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant11_0 = 21;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant11_0 = 22;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'not-directory': {
          variant11_0 = 23;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'not-empty': {
          variant11_0 = 24;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant11_0 = 25;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'unsupported': {
          variant11_0 = 26;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'no-tty': {
          variant11_0 = 27;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant11_0 = 28;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'overflow': {
          variant11_0 = 29;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant11_0 = 30;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'pipe': {
          variant11_0 = 31;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'read-only': {
          variant11_0 = 32;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant11_0 = 33;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant11_0 = 34;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'cross-device': {
          variant11_0 = 35;
          variant11_1 = 0;
          variant11_2 = 0;
          variant11_3 = 0;
          break;
        }
        case 'other': {
          const e = variant11.val;
          var variant10 = e;
          let variant10_0;
          let variant10_1;
          let variant10_2;
          if (variant10 === null || variant10=== undefined) {
            variant10_0 = 0;
            variant10_1 = 0;
            variant10_2 = 0;
          } else {
            const e = variant10;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr9= encodeRes.ptr;
            var len9 = encodeRes.len;
            
            variant10_0 = 1;
            variant10_1 = ptr9;
            variant10_2 = len9;
          }
          variant11_0 = 36;
          variant11_1 = variant10_0;
          variant11_2 = variant10_1;
          variant11_3 = variant10_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant11.tag)}\` (received \`${variant11}\`) specified for \`ErrorCode\``);
        }
      }
      variant12_0 = 1;
      variant12_1 = variant11_0;
      variant12_2 = variant11_1;
      variant12_3 = variant11_2;
      variant12_4 = variant11_3;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant12, valueType: typeof variant12});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.open-at"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.open-at',
    paramCount: 5,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.open-at',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.open-at',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline94.fnName = 'wasi:filesystem/types@0.3.2#openAt';

const _trampoline95 = async function(arg0, arg1, arg2, arg3) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  var ptr3 = (arg1 >>> 0) >>> 0;
  var len3 = arg2 >>> 0;
  
  var buffer3 = memory0.buffer;
  if (ptr3 + len3 * 1 > buffer3.byteLength) {
    throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
  }
  
  var result3 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.readlink-at"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'readlinkAt',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet4 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.readlinkAt(result3);
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet4 !== null && typeof hostRet4 === 'object' && (hostRet4.tag === 'ok' || hostRet4.tag === 'err')
    ? hostRet4
    : { tag: 'ok', val: hostRet4};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant9 = ret;
  let variant9_0;
  let variant9_1;
  let variant9_2;
  let variant9_3;
  let variant9_4;
  switch (variant9.tag) {
    case 'ok': {
      const e = variant9.val;
      
      var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
      var ptr5= encodeRes.ptr;
      var len5 = encodeRes.len;
      
      variant9_0 = 0;
      variant9_1 = ptr5;
      variant9_2 = len5;
      variant9_3 = 0;
      variant9_4 = 0;
      
      break;
    }
    case 'err': {
      const e = variant9.val;
      var variant8 = e;
      let variant8_0;
      let variant8_1;
      let variant8_2;
      let variant8_3;
      switch (variant8.tag) {
        case 'access': {
          variant8_0 = 0;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'already': {
          variant8_0 = 1;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant8_0 = 2;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'busy': {
          variant8_0 = 3;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'deadlock': {
          variant8_0 = 4;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'quota': {
          variant8_0 = 5;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'exist': {
          variant8_0 = 6;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant8_0 = 7;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant8_0 = 8;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'in-progress': {
          variant8_0 = 9;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'interrupted': {
          variant8_0 = 10;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'invalid': {
          variant8_0 = 11;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'io': {
          variant8_0 = 12;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'is-directory': {
          variant8_0 = 13;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'loop': {
          variant8_0 = 14;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant8_0 = 15;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'message-size': {
          variant8_0 = 16;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant8_0 = 17;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'no-device': {
          variant8_0 = 18;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'no-entry': {
          variant8_0 = 19;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'no-lock': {
          variant8_0 = 20;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant8_0 = 21;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant8_0 = 22;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'not-directory': {
          variant8_0 = 23;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'not-empty': {
          variant8_0 = 24;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant8_0 = 25;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'unsupported': {
          variant8_0 = 26;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'no-tty': {
          variant8_0 = 27;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant8_0 = 28;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'overflow': {
          variant8_0 = 29;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant8_0 = 30;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'pipe': {
          variant8_0 = 31;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'read-only': {
          variant8_0 = 32;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant8_0 = 33;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant8_0 = 34;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'cross-device': {
          variant8_0 = 35;
          variant8_1 = 0;
          variant8_2 = 0;
          variant8_3 = 0;
          break;
        }
        case 'other': {
          const e = variant8.val;
          var variant7 = e;
          let variant7_0;
          let variant7_1;
          let variant7_2;
          if (variant7 === null || variant7=== undefined) {
            variant7_0 = 0;
            variant7_1 = 0;
            variant7_2 = 0;
          } else {
            const e = variant7;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr6= encodeRes.ptr;
            var len6 = encodeRes.len;
            
            variant7_0 = 1;
            variant7_1 = ptr6;
            variant7_2 = len6;
          }
          variant8_0 = 36;
          variant8_1 = variant7_0;
          variant8_2 = variant7_1;
          variant8_3 = variant7_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant8.tag)}\` (received \`${variant8}\`) specified for \`ErrorCode\``);
        }
      }
      variant9_0 = 1;
      variant9_1 = (variant8_0 >>> 0);
      variant9_2 = variant8_1;
      variant9_3 = variant8_2;
      variant9_4 = variant8_3;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant9, valueType: typeof variant9});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.readlink-at"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.readlink-at',
    paramCount: 5,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.readlink-at',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.readlink-at',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline95.fnName = 'wasi:filesystem/types@0.3.2#readlinkAt';

const _trampoline96 = async function(arg0, arg1, arg2, arg3) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  var ptr3 = (arg1 >>> 0) >>> 0;
  var len3 = arg2 >>> 0;
  
  var buffer3 = memory0.buffer;
  if (ptr3 + len3 * 1 > buffer3.byteLength) {
    throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
  }
  
  var result3 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.remove-directory-at"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'removeDirectoryAt',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet4 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.removeDirectoryAt(result3);
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet4 !== null && typeof hostRet4 === 'object' && (hostRet4.tag === 'ok' || hostRet4.tag === 'err')
    ? hostRet4
    : { tag: 'ok', val: hostRet4};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant8 = ret;
  let variant8_0;
  let variant8_1;
  let variant8_2;
  let variant8_3;
  let variant8_4;
  switch (variant8.tag) {
    case 'ok': {
      const e = variant8.val;
      variant8_0 = 0;
      variant8_1 = 0;
      variant8_2 = 0;
      variant8_3 = 0;
      variant8_4 = 0;
      
      break;
    }
    case 'err': {
      const e = variant8.val;
      var variant7 = e;
      let variant7_0;
      let variant7_1;
      let variant7_2;
      let variant7_3;
      switch (variant7.tag) {
        case 'access': {
          variant7_0 = 0;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'already': {
          variant7_0 = 1;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant7_0 = 2;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'busy': {
          variant7_0 = 3;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'deadlock': {
          variant7_0 = 4;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'quota': {
          variant7_0 = 5;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'exist': {
          variant7_0 = 6;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant7_0 = 7;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant7_0 = 8;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'in-progress': {
          variant7_0 = 9;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'interrupted': {
          variant7_0 = 10;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'invalid': {
          variant7_0 = 11;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'io': {
          variant7_0 = 12;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'is-directory': {
          variant7_0 = 13;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'loop': {
          variant7_0 = 14;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant7_0 = 15;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'message-size': {
          variant7_0 = 16;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant7_0 = 17;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-device': {
          variant7_0 = 18;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-entry': {
          variant7_0 = 19;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-lock': {
          variant7_0 = 20;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant7_0 = 21;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant7_0 = 22;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-directory': {
          variant7_0 = 23;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-empty': {
          variant7_0 = 24;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant7_0 = 25;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'unsupported': {
          variant7_0 = 26;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-tty': {
          variant7_0 = 27;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant7_0 = 28;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'overflow': {
          variant7_0 = 29;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant7_0 = 30;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'pipe': {
          variant7_0 = 31;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'read-only': {
          variant7_0 = 32;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant7_0 = 33;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant7_0 = 34;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'cross-device': {
          variant7_0 = 35;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'other': {
          const e = variant7.val;
          var variant6 = e;
          let variant6_0;
          let variant6_1;
          let variant6_2;
          if (variant6 === null || variant6=== undefined) {
            variant6_0 = 0;
            variant6_1 = 0;
            variant6_2 = 0;
          } else {
            const e = variant6;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr5= encodeRes.ptr;
            var len5 = encodeRes.len;
            
            variant6_0 = 1;
            variant6_1 = ptr5;
            variant6_2 = len5;
          }
          variant7_0 = 36;
          variant7_1 = variant6_0;
          variant7_2 = variant6_1;
          variant7_3 = variant6_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`ErrorCode\``);
        }
      }
      variant8_0 = 1;
      variant8_1 = variant7_0;
      variant8_2 = variant7_1;
      variant8_3 = variant7_2;
      variant8_4 = variant7_3;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant8, valueType: typeof variant8});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.remove-directory-at"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.remove-directory-at',
    paramCount: 5,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.remove-directory-at',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.remove-directory-at',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline96.fnName = 'wasi:filesystem/types@0.3.2#removeDirectoryAt';

const _trampoline97 = async function(arg0, arg1, arg2, arg3) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  var ptr3 = (arg1 >>> 0) >>> 0;
  var len3 = arg2 >>> 0;
  
  var buffer3 = memory0.buffer;
  if (ptr3 + len3 * 1 > buffer3.byteLength) {
    throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
  }
  
  var result3 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.unlink-file-at"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'unlinkFileAt',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet4 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.unlinkFileAt(result3);
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet4 !== null && typeof hostRet4 === 'object' && (hostRet4.tag === 'ok' || hostRet4.tag === 'err')
    ? hostRet4
    : { tag: 'ok', val: hostRet4};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant8 = ret;
  let variant8_0;
  let variant8_1;
  let variant8_2;
  let variant8_3;
  let variant8_4;
  switch (variant8.tag) {
    case 'ok': {
      const e = variant8.val;
      variant8_0 = 0;
      variant8_1 = 0;
      variant8_2 = 0;
      variant8_3 = 0;
      variant8_4 = 0;
      
      break;
    }
    case 'err': {
      const e = variant8.val;
      var variant7 = e;
      let variant7_0;
      let variant7_1;
      let variant7_2;
      let variant7_3;
      switch (variant7.tag) {
        case 'access': {
          variant7_0 = 0;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'already': {
          variant7_0 = 1;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant7_0 = 2;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'busy': {
          variant7_0 = 3;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'deadlock': {
          variant7_0 = 4;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'quota': {
          variant7_0 = 5;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'exist': {
          variant7_0 = 6;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant7_0 = 7;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant7_0 = 8;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'in-progress': {
          variant7_0 = 9;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'interrupted': {
          variant7_0 = 10;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'invalid': {
          variant7_0 = 11;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'io': {
          variant7_0 = 12;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'is-directory': {
          variant7_0 = 13;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'loop': {
          variant7_0 = 14;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant7_0 = 15;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'message-size': {
          variant7_0 = 16;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant7_0 = 17;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-device': {
          variant7_0 = 18;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-entry': {
          variant7_0 = 19;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-lock': {
          variant7_0 = 20;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant7_0 = 21;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant7_0 = 22;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-directory': {
          variant7_0 = 23;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-empty': {
          variant7_0 = 24;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant7_0 = 25;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'unsupported': {
          variant7_0 = 26;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-tty': {
          variant7_0 = 27;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant7_0 = 28;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'overflow': {
          variant7_0 = 29;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant7_0 = 30;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'pipe': {
          variant7_0 = 31;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'read-only': {
          variant7_0 = 32;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant7_0 = 33;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant7_0 = 34;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'cross-device': {
          variant7_0 = 35;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'other': {
          const e = variant7.val;
          var variant6 = e;
          let variant6_0;
          let variant6_1;
          let variant6_2;
          if (variant6 === null || variant6=== undefined) {
            variant6_0 = 0;
            variant6_1 = 0;
            variant6_2 = 0;
          } else {
            const e = variant6;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr5= encodeRes.ptr;
            var len5 = encodeRes.len;
            
            variant6_0 = 1;
            variant6_1 = ptr5;
            variant6_2 = len5;
          }
          variant7_0 = 36;
          variant7_1 = variant6_0;
          variant7_2 = variant6_1;
          variant7_3 = variant6_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`ErrorCode\``);
        }
      }
      variant8_0 = 1;
      variant8_1 = variant7_0;
      variant8_2 = variant7_1;
      variant8_3 = variant7_2;
      variant8_4 = variant7_3;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant8, valueType: typeof variant8});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.unlink-file-at"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.unlink-file-at',
    paramCount: 5,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.unlink-file-at',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.unlink-file-at',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline97.fnName = 'wasi:filesystem/types@0.3.2#unlinkFileAt';

const _trampoline98 = async function(arg0, arg1) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.metadata-hash"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'metadataHash',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet3 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.metadataHash();
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet3 !== null && typeof hostRet3 === 'object' && (hostRet3.tag === 'ok' || hostRet3.tag === 'err')
    ? hostRet3
    : { tag: 'ok', val: hostRet3};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant8 = ret;
  let variant8_0;
  let variant8_1;
  let variant8_2;
  let variant8_3;
  let variant8_4;
  switch (variant8.tag) {
    case 'ok': {
      const e = variant8.val;
      var {lower: v4_0, upper: v4_1 } = e;
      variant8_0 = 0;
      variant8_1 = toUint64(v4_0);
      variant8_2 = toUint64(v4_1);
      variant8_3 = 0;
      variant8_4 = 0;
      
      break;
    }
    case 'err': {
      const e = variant8.val;
      var variant7 = e;
      let variant7_0;
      let variant7_1;
      let variant7_2;
      let variant7_3;
      switch (variant7.tag) {
        case 'access': {
          variant7_0 = 0;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'already': {
          variant7_0 = 1;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant7_0 = 2;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'busy': {
          variant7_0 = 3;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'deadlock': {
          variant7_0 = 4;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'quota': {
          variant7_0 = 5;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'exist': {
          variant7_0 = 6;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant7_0 = 7;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant7_0 = 8;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'in-progress': {
          variant7_0 = 9;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'interrupted': {
          variant7_0 = 10;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'invalid': {
          variant7_0 = 11;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'io': {
          variant7_0 = 12;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'is-directory': {
          variant7_0 = 13;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'loop': {
          variant7_0 = 14;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant7_0 = 15;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'message-size': {
          variant7_0 = 16;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant7_0 = 17;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-device': {
          variant7_0 = 18;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-entry': {
          variant7_0 = 19;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-lock': {
          variant7_0 = 20;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant7_0 = 21;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant7_0 = 22;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-directory': {
          variant7_0 = 23;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-empty': {
          variant7_0 = 24;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant7_0 = 25;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'unsupported': {
          variant7_0 = 26;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-tty': {
          variant7_0 = 27;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant7_0 = 28;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'overflow': {
          variant7_0 = 29;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant7_0 = 30;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'pipe': {
          variant7_0 = 31;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'read-only': {
          variant7_0 = 32;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant7_0 = 33;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant7_0 = 34;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'cross-device': {
          variant7_0 = 35;
          variant7_1 = 0;
          variant7_2 = 0;
          variant7_3 = 0;
          break;
        }
        case 'other': {
          const e = variant7.val;
          var variant6 = e;
          let variant6_0;
          let variant6_1;
          let variant6_2;
          if (variant6 === null || variant6=== undefined) {
            variant6_0 = 0;
            variant6_1 = 0;
            variant6_2 = 0;
          } else {
            const e = variant6;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr5= encodeRes.ptr;
            var len5 = encodeRes.len;
            
            variant6_0 = 1;
            variant6_1 = ptr5;
            variant6_2 = len5;
          }
          variant7_0 = 36;
          variant7_1 = variant6_0;
          variant7_2 = variant6_1;
          variant7_3 = variant6_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`ErrorCode\``);
        }
      }
      variant8_0 = 1;
      variant8_1 = BigInt(variant7_0);
      variant8_2 = BigInt(variant7_1);
      variant8_3 = variant7_2;
      variant8_4 = variant7_3;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant8, valueType: typeof variant8});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.metadata-hash"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.metadata-hash',
    paramCount: 5,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.metadata-hash',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.metadata-hash',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline98.fnName = 'wasi:filesystem/types@0.3.2#metadataHash';

const _trampoline99 = async function(arg0, arg1, arg2, arg3, arg4) {
  var handle1 = arg0;
  
  var rep2 = rscTableGet(handleTable6, handle1).rep;
  var rsc0 = captureTable6.get(rep2);
  if (!rsc0) {
    rsc0 = Object.create(Descriptor.prototype);
    Object.defineProperty(rsc0, symbolRscHandle, { writable: true, value: handle1});
    Object.defineProperty(rsc0, symbolRscRep, { writable: true, value: rep2});
    
  }
  
  var _jcoLenders; (_jcoLenders ??= []).push({ table: handleTable6, handle: handle1 });
  curResourceBorrows.push(rsc0);
  var flags3 = {
    symlinkFollow: Boolean(arg1 & 1),
  };
  var ptr4 = (arg2 >>> 0) >>> 0;
  var len4 = arg3 >>> 0;
  
  var buffer4 = memory0.buffer;
  if (ptr4 + len4 * 1 > buffer4.byteLength) {
    throw new WebAssemblyRuntimeError('string pointer/length out of bounds of memory');
  }
  
  var result4 = _decodeUtf8(TEXT_DECODER_UTF8, new Uint8Array(buffer4, ptr4, len4));
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.metadata-hash-at"] [Instruction::CallInterface] (async, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: true,
      entryFnName: 'metadataHashAt',
      
      callbackFnName: null,
      errHandling: 'result-catch-handler',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  var _jcoLenders;
  if (_jcoLenders) for (const { table, handle } of _jcoLenders) subtask?.addLender(table, handle);
  
  const started = await task.enter({ isHost: hostProvided });
  if (!started) {
    DEBUG: _debugLog('[Instruction::CallInterface] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  
  let ret;
  
  try {
    const hostRet5 = await  _withGlobalCurrentThreadMetaAsync({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => {
        const hostRet = rsc0.metadataHashAt(flags3, result4);
        subtask?.setHostPendingResult(hostRet);
        return hostRet;
      }, 0),
    })
    ;
    ret = hostRet5 !== null && typeof hostRet5 === 'object' && (hostRet5.tag === 'ok' || hostRet5.tag === 'err')
    ? hostRet5
    : { tag: 'ok', val: hostRet5};
  } catch (e) {
    if (getOrCreateAsyncState(0).markTrapped(e)) { throw e; }
    ret = { tag: 'err', val: getErrorPayload(e) };
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  for (const entry of curResourceBorrows) {
    const rsc = entry.rsc ?? entry;
    if (entry.drop) {
      if (rsc[symbolRscHandle]) {
        entry.drop(rsc[symbolRscHandle]);
      }
    }
    rsc[symbolRscHandle] = undefined;
  }
  curResourceBorrows = [];
  var variant10 = ret;
  let variant10_0;
  let variant10_1;
  let variant10_2;
  let variant10_3;
  let variant10_4;
  switch (variant10.tag) {
    case 'ok': {
      const e = variant10.val;
      var {lower: v6_0, upper: v6_1 } = e;
      variant10_0 = 0;
      variant10_1 = toUint64(v6_0);
      variant10_2 = toUint64(v6_1);
      variant10_3 = 0;
      variant10_4 = 0;
      
      break;
    }
    case 'err': {
      const e = variant10.val;
      var variant9 = e;
      let variant9_0;
      let variant9_1;
      let variant9_2;
      let variant9_3;
      switch (variant9.tag) {
        case 'access': {
          variant9_0 = 0;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'already': {
          variant9_0 = 1;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'bad-descriptor': {
          variant9_0 = 2;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'busy': {
          variant9_0 = 3;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'deadlock': {
          variant9_0 = 4;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'quota': {
          variant9_0 = 5;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'exist': {
          variant9_0 = 6;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'file-too-large': {
          variant9_0 = 7;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'illegal-byte-sequence': {
          variant9_0 = 8;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'in-progress': {
          variant9_0 = 9;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'interrupted': {
          variant9_0 = 10;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'invalid': {
          variant9_0 = 11;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'io': {
          variant9_0 = 12;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'is-directory': {
          variant9_0 = 13;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'loop': {
          variant9_0 = 14;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'too-many-links': {
          variant9_0 = 15;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'message-size': {
          variant9_0 = 16;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'name-too-long': {
          variant9_0 = 17;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'no-device': {
          variant9_0 = 18;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'no-entry': {
          variant9_0 = 19;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'no-lock': {
          variant9_0 = 20;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'insufficient-memory': {
          variant9_0 = 21;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'insufficient-space': {
          variant9_0 = 22;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'not-directory': {
          variant9_0 = 23;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'not-empty': {
          variant9_0 = 24;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'not-recoverable': {
          variant9_0 = 25;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'unsupported': {
          variant9_0 = 26;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'no-tty': {
          variant9_0 = 27;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'no-such-device': {
          variant9_0 = 28;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'overflow': {
          variant9_0 = 29;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'not-permitted': {
          variant9_0 = 30;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'pipe': {
          variant9_0 = 31;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'read-only': {
          variant9_0 = 32;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'invalid-seek': {
          variant9_0 = 33;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'text-file-busy': {
          variant9_0 = 34;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'cross-device': {
          variant9_0 = 35;
          variant9_1 = 0;
          variant9_2 = 0;
          variant9_3 = 0;
          break;
        }
        case 'other': {
          const e = variant9.val;
          var variant8 = e;
          let variant8_0;
          let variant8_1;
          let variant8_2;
          if (variant8 === null || variant8=== undefined) {
            variant8_0 = 0;
            variant8_1 = 0;
            variant8_2 = 0;
          } else {
            const e = variant8;
            
            var encodeRes = await _utf8AllocateAndEncodeAsync(e, realloc0Async, memory0);
            var ptr7= encodeRes.ptr;
            var len7 = encodeRes.len;
            
            variant8_0 = 1;
            variant8_1 = ptr7;
            variant8_2 = len7;
          }
          variant9_0 = 36;
          variant9_1 = variant8_0;
          variant9_2 = variant8_1;
          variant9_3 = variant8_2;
          break;
        }
        default: {
          throw new TypeError(`invalid variant tag value \`${JSON.stringify(variant9.tag)}\` (received \`${variant9}\`) specified for \`ErrorCode\``);
        }
      }
      variant10_0 = 1;
      variant10_1 = BigInt(variant9_0);
      variant10_2 = BigInt(variant9_1);
      variant10_3 = variant9_2;
      variant10_4 = variant9_3;
      
      break;
    }
    default: {
      DEBUG: _debugLog("ERROR: invalid value (expected result as object with 'tag' member)", { value: variant10, valueType: typeof variant10});
      throw new TypeError('invalid variant specified for result');
    }
  }
  DEBUG: _debugLog('[iface="wasi:filesystem/types@0.3.2", function="[method]descriptor.metadata-hash-at"][Instruction::AsyncTaskReturn]', {
    funcName: '[task-return][method]descriptor.metadata-hash-at',
    paramCount: 5,
    componentIdx: 0,
    postReturn: false,
    hostProvided,
  });
  
  if (hostProvided) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
      task: task.id(),
      subtask: subtask?.id(),
      result: ret,
    })
    task.resolve([ret]);
    task.exit();
    return ret;
  }
  
  // An async lift without a callback (stackful) is done when its core
  // function returns, but that function returns no values: the result
  // comes only from `task.return`, and returning without having called
  // it traps (`task.exit()` throws in that case).
  if (!task.hasCallback()) {
    if (!task.isResolvedState() && ret !== undefined) {
      // (legacy: a core function that returns its result directly)
      
      task.resolve([ret]);
      task.exit();
      return ret;
    }
    task.exit();
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  }
  
  const componentState = getOrCreateAsyncState(0);
  if (!componentState) { throw new Error('failed to lookup current component state'); }
  
  queueMicrotask(async (resolve, reject) => {
    try {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
        fnName: '[task-return][method]descriptor.metadata-hash-at',
        componentInstanceIdx: 0,
        taskID: task.id(),
      });
      await _driverLoop({
        componentInstanceIdx: 0,
        componentState,
        task,
        fnName: '[task-return][method]descriptor.metadata-hash-at',
        isAsync: true,
        callbackResult: ret,
      });
    } catch (err) {
      DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
    }
  });
  
  let taskRes = await task.completionPromise();
  if (task.getErrHandling() === 'throw-result-err') {
    if (typeof taskRes !== 'object') {
      return taskRes;
    }
    if (taskRes.tag === 'err') { throw taskRes.val;}
    if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
  }
  
  return taskRes;
  
}
_trampoline99.fnName = 'wasi:filesystem/types@0.3.2#metadataHashAt';

const _trampoline100 = function(arg0) {
  DEBUG: _debugLog('[iface="wasi:cli/environment@0.3.2", function="get-environment"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getEnvironment',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => getEnvironment(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var vec3 = ret;
  var len3 = vec3.length;
  var result3 = realloc0(0, 0, 4, len3 * 16);
  result3 >>>= 0;
  if (result3 % 4 !== 0) throw new WebAssemblyRuntimeError('realloc return: result not aligned');
  {
    const remaining = memory0.buffer.byteLength - result3;
    if (remaining < 0 || len3 > Math.floor(remaining / 16)) throw new WebAssemblyRuntimeError('realloc return: beyond end of memory');
  }
  if (result3 < 0 || len3 < 0 || len3 > 16777215 || result3 > memory0.buffer.byteLength || len3 > Math.floor((memory0.buffer.byteLength - result3) / 16)) throw new WebAssemblyRuntimeError('wasm trap: out of bounds memory access');
  for (let i = 0; i < len3; i++) {
    const e = vec3[i];
    const base = result3 + i * 16;var [tuple0_0, tuple0_1] = e;
    
    var encodeRes = _utf8AllocateAndEncode(tuple0_0, realloc0, memory0);
    var ptr1= encodeRes.ptr;
    var len1 = encodeRes.len;
    
    dataView(memory0).setUint32((base) + 4, len1, true);
    dataView(memory0).setUint32((base) + 0, ptr1, true);
    
    var encodeRes = _utf8AllocateAndEncode(tuple0_1, realloc0, memory0);
    var ptr2= encodeRes.ptr;
    var len2 = encodeRes.len;
    
    dataView(memory0).setUint32((base) + 12, len2, true);
    dataView(memory0).setUint32((base) + 8, ptr2, true);
  }
  dataView(memory0).setUint32(((arg0 >>> 0)) + 4, len3, true);
  dataView(memory0).setUint32(((arg0 >>> 0)) + 0, result3, true);
  DEBUG: _debugLog('[iface="wasi:cli/environment@0.3.2", function="get-environment"][Instruction::Return]', {
    funcName: 'get-environment',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline100.fnName = 'wasi:cli/environment@0.3.2#getEnvironment';
const handleTable4 = [T_FLAG, 0];
handleTable4._createdReps = new Set();
handleTable4._componentIdx = 0;
handleTable4._resourceKind = 'host-defined resource';
handleTable4._resourcePeers = handleTable0._resourcePeers ??= [handleTable0];
handleTable4._resourcePeers.push(handleTable4);

const captureTable4 = new Map();
let captureCnt4= 0;

STORE_TRAP.resourceTables.push({ handles: handleTable4, captures: captureTable4 });
HANDLE_TABLES[4] = handleTable4;

const _trampoline101 = function(arg0) {
  DEBUG: _debugLog('[iface="wasi:cli/terminal-stdin@0.3.2", function="get-terminal-stdin"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getTerminalStdin',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => getTerminalStdin(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var variant1 = ret;
  if (variant1 === null || variant1=== undefined) {
    dataView(memory0).setInt8(((arg0 >>> 0)) + 0, 0, true);
  } else {
    const e = variant1;
    dataView(memory0).setInt8(((arg0 >>> 0)) + 0, 1, true);
    
    if (!(e instanceof TerminalInput)) {
      throw new TypeError('Resource error: Not a valid \"TerminalInput\" resource.');
    }
    
    
    var handle0 = e[symbolRscHandle];
    if (!handle0) {
      
      const rep = (e[symbolRscRep] ?? ++captureCnt4) >>> 0;
      captureTable4.set(rep, e);
      handle0 = rscTableCreateOwn(handleTable4, rep);
    }
    
    dataView(memory0).setInt32(((arg0 >>> 0)) + 4, handle0, true);
  }
  DEBUG: _debugLog('[iface="wasi:cli/terminal-stdin@0.3.2", function="get-terminal-stdin"][Instruction::Return]', {
    funcName: 'get-terminal-stdin',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline101.fnName = 'wasi:cli/terminal-stdin@0.3.2#getTerminalStdin';
const handleTable5 = [T_FLAG, 0];
handleTable5._createdReps = new Set();
handleTable5._componentIdx = 0;
handleTable5._resourceKind = 'host-defined resource';
handleTable5._resourcePeers = handleTable0._resourcePeers ??= [handleTable0];
handleTable5._resourcePeers.push(handleTable5);

const captureTable5 = new Map();
let captureCnt5= 0;

STORE_TRAP.resourceTables.push({ handles: handleTable5, captures: captureTable5 });
HANDLE_TABLES[5] = handleTable5;

const _trampoline102 = function(arg0) {
  DEBUG: _debugLog('[iface="wasi:cli/terminal-stdout@0.3.2", function="get-terminal-stdout"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getTerminalStdout',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => getTerminalStdout(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var variant1 = ret;
  if (variant1 === null || variant1=== undefined) {
    dataView(memory0).setInt8(((arg0 >>> 0)) + 0, 0, true);
  } else {
    const e = variant1;
    dataView(memory0).setInt8(((arg0 >>> 0)) + 0, 1, true);
    
    if (!(e instanceof TerminalOutput)) {
      throw new TypeError('Resource error: Not a valid \"TerminalOutput\" resource.');
    }
    
    
    var handle0 = e[symbolRscHandle];
    if (!handle0) {
      
      const rep = (e[symbolRscRep] ?? ++captureCnt5) >>> 0;
      captureTable5.set(rep, e);
      handle0 = rscTableCreateOwn(handleTable5, rep);
    }
    
    dataView(memory0).setInt32(((arg0 >>> 0)) + 4, handle0, true);
  }
  DEBUG: _debugLog('[iface="wasi:cli/terminal-stdout@0.3.2", function="get-terminal-stdout"][Instruction::Return]', {
    funcName: 'get-terminal-stdout',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline102.fnName = 'wasi:cli/terminal-stdout@0.3.2#getTerminalStdout';

const _trampoline103 = function(arg0) {
  DEBUG: _debugLog('[iface="wasi:cli/terminal-stderr@0.3.2", function="get-terminal-stderr"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getTerminalStderr',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => getTerminalStderr(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var variant1 = ret;
  if (variant1 === null || variant1=== undefined) {
    dataView(memory0).setInt8(((arg0 >>> 0)) + 0, 0, true);
  } else {
    const e = variant1;
    dataView(memory0).setInt8(((arg0 >>> 0)) + 0, 1, true);
    
    if (!(e instanceof TerminalOutput)) {
      throw new TypeError('Resource error: Not a valid \"TerminalOutput\" resource.');
    }
    
    
    var handle0 = e[symbolRscHandle];
    if (!handle0) {
      
      const rep = (e[symbolRscRep] ?? ++captureCnt5) >>> 0;
      captureTable5.set(rep, e);
      handle0 = rscTableCreateOwn(handleTable5, rep);
    }
    
    dataView(memory0).setInt32(((arg0 >>> 0)) + 4, handle0, true);
  }
  DEBUG: _debugLog('[iface="wasi:cli/terminal-stderr@0.3.2", function="get-terminal-stderr"][Instruction::Return]', {
    funcName: 'get-terminal-stderr',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline103.fnName = 'wasi:cli/terminal-stderr@0.3.2#getTerminalStderr';

const _trampoline104 = function(arg0) {
  DEBUG: _debugLog('[iface="wasi:clocks/system-clock@0.3.2", function="now"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'now$1',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => now$1(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var {seconds: v0_0, nanoseconds: v0_1 } = ret;
  dataView(memory0).setBigInt64(((arg0 >>> 0)) + 0, toInt64(v0_0), true);
  dataView(memory0).setInt32(((arg0 >>> 0)) + 8, toUint32(v0_1), true);
  DEBUG: _debugLog('[iface="wasi:clocks/system-clock@0.3.2", function="now"][Instruction::Return]', {
    funcName: 'now',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline104.fnName = 'wasi:clocks/system-clock@0.3.2#now$1';

const _trampoline105 = function(arg0) {
  DEBUG: _debugLog('[iface="wasi:filesystem/preopens@0.3.2", function="get-directories"] [Instruction::CallInterface] (sync, @ enter)');
  const hostProvided = true;
  
  let parentTask;
  let task;
  let threadID;
  let subtask;
  
  const createTask = () => {
    ({ task, threadID } = createNewCurrentImplicitThread({
      componentIdx: -1,
      isAsync: false,
      entryFnName: 'getDirectories',
      
      callbackFnName: null,
      errHandling: 'none',
      callingWasmExport: false,
    }));
  };
  
  taskCreation: {
    parentTask = getCurrentTask(
    0,
    _getGlobalCurrentThreadMeta(0)?.taskID,
    )?.task;
    
    if (!parentTask) {
      createTask();
      break taskCreation;
    }
    
    createTask();
    
    if (hostProvided) {
      subtask = parentTask.getLatestSubtask();
      if (!subtask) {
        throw new Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
      }
      task.setParentSubtask(subtask);
    }
  }
  
  const started = task.enterSync();
  let ret;
  
  
  try {
    ret = _withGlobalCurrentThreadMeta({
      componentIdx: task.componentIdx(),
      taskID: task.id(),
      threadID,
      fn: () => _trackHostOperation(() => getDirectories(), 0),
    })
    ;
  } catch (err) {
    
    DEBUG: _debugLog('[Instruction::CallInterface] error during sync call', {
      taskID: task.id(),
      subtaskID: task.getParentSubtask()?.id(),
      err,
    });
    getOrCreateAsyncState(0).markTrapped(err);
    task.setErrored(err);
    task.reject(err);
    task.exit();
    throw err;
    
  }
  
  getOrCreateAsyncState(0).throwIfInterrupted();
  var vec3 = ret;
  var len3 = vec3.length;
  var result3 = realloc0(0, 0, 4, len3 * 12);
  result3 >>>= 0;
  if (result3 % 4 !== 0) throw new WebAssemblyRuntimeError('realloc return: result not aligned');
  {
    const remaining = memory0.buffer.byteLength - result3;
    if (remaining < 0 || len3 > Math.floor(remaining / 12)) throw new WebAssemblyRuntimeError('realloc return: beyond end of memory');
  }
  if (result3 < 0 || len3 < 0 || len3 > 22369621 || result3 > memory0.buffer.byteLength || len3 > Math.floor((memory0.buffer.byteLength - result3) / 12)) throw new WebAssemblyRuntimeError('wasm trap: out of bounds memory access');
  for (let i = 0; i < len3; i++) {
    const e = vec3[i];
    const base = result3 + i * 12;var [tuple0_0, tuple0_1] = e;
    
    if (!(tuple0_0 instanceof Descriptor)) {
      throw new TypeError('Resource error: Not a valid \"Descriptor\" resource.');
    }
    
    
    var handle1 = tuple0_0[symbolRscHandle];
    if (!handle1) {
      
      const rep = (tuple0_0[symbolRscRep] ?? ++captureCnt6) >>> 0;
      captureTable6.set(rep, tuple0_0);
      handle1 = rscTableCreateOwn(handleTable6, rep);
    }
    
    dataView(memory0).setInt32((base) + 0, handle1, true);
    
    var encodeRes = _utf8AllocateAndEncode(tuple0_1, realloc0, memory0);
    var ptr2= encodeRes.ptr;
    var len2 = encodeRes.len;
    
    dataView(memory0).setUint32((base) + 8, len2, true);
    dataView(memory0).setUint32((base) + 4, ptr2, true);
  }
  dataView(memory0).setUint32(((arg0 >>> 0)) + 4, len3, true);
  dataView(memory0).setUint32(((arg0 >>> 0)) + 0, result3, true);
  DEBUG: _debugLog('[iface="wasi:filesystem/preopens@0.3.2", function="get-directories"][Instruction::Return]', {
    funcName: 'get-directories',
    paramCount: 0,
    async: false,
    postReturn: false
  });
  task.resolve([ret]);
  task.exit();
}
_trampoline105.fnName = 'wasi:filesystem/preopens@0.3.2#getDirectories';
let exports2;
let callback_0;
const handleTable7 = [T_FLAG, 0];
handleTable7._createdReps = new Set();
handleTable7._componentIdx = 1;
handleTable7._resourceKind = 'host-defined resource';
STORE_TRAP.resourceTables.push({ handles: handleTable7, captures: captureTable1 });
HANDLE_TABLES[7] = handleTable7;
const handleTable8 = [T_FLAG, 0];
handleTable8._createdReps = new Set();
handleTable8._componentIdx = 1;
handleTable8._resourceKind = 'host-defined resource';
handleTable8._resourcePeers = handleTable7._resourcePeers ??= [handleTable7];
handleTable8._resourcePeers.push(handleTable8);
STORE_TRAP.resourceTables.push({ handles: handleTable8, captures: captureTable0 });
HANDLE_TABLES[8] = handleTable8;
let exports2Hook0;

async function handle(arg0) {
  
  const hostProvided = false;
  getOrCreateAsyncState(0).throwIfTrapped();
  
  // The implicit thread is indexed once the task enters.
  const { task } = createNewCurrentImplicitThread({
    componentIdx: 0,
    isAsync: true,
    isManualAsync: true,
    preserveFutureResult: false,
    entryFnName: 'exports2Hook0',
    getCallbackFn: () => callback_0,
    callbackFnName: callback_0,
    errHandling: 'throw-result-err',
    callingWasmExport: true,
    stringEncoding: 'utf8',
    indexOnEntry: true,
  });
  
  task.setCalleeIsAsync(true);
  task.setFuncTypeIsAsync(true);
  task.setReturnResultTypeIdx(37);
  
  const started = await task.enter();
  if (!started) {
    DEBUG: _debugLog('[Instruction::AsyncTaskReturn] failed to enter task', {
      taskID: task.id(),
      subtaskID: task.currentSubtask()?.id(),
    });
    // (the deadlock detector records why entry was given up on)
    throw task.isErrored() ?? new Error("failed to enter task");
  }
  // The store may have trapped while this task waited to enter: nothing
  // runs after a trap (Canonical ABI), so this call fails too.
  try {
    getOrCreateAsyncState(0).throwIfInterrupted();
  } catch (err) {
    task.setErrored(err);
    task.reject(err);
    task.exit({ skipExclusiveLockCheck: true });
    throw err;
  }
  
  const threadID = task.defaultThread().id();
  CURRENT_TASK_MAY_BLOCK.value = task.mayBlock() ? 1 : 0;
  task.setReturnMemoryIdx(0);
  task.setReturnMemory((() => memory0)());
  task.setLiftMemory((() => memory0)() ?? null);
  
  const finishCompletion = async () => {
    let taskRes = await task.completionPromise();
    if (task.getErrHandling() === 'throw-result-err') {
      if (typeof taskRes !== 'object') {
        return taskRes;
      }
      if (taskRes.tag === 'err') { throw taskRes.val;}
      if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
    }
    return taskRes;
  };
  const body = _withGlobalCurrentThreadMetaAsync({
    taskID: task.id(),
    threadID,
    componentIdx: task.componentIdx(),
    fn: async () => {
      try {
        
        
        if (!(arg0 instanceof Request)) {
          throw new TypeError('Resource error: Not a valid \"Request\" resource.');
        }
        
        
        var handle0 = arg0[symbolRscHandle];
        if (!handle0) {
          
          const rep = (arg0[symbolRscRep] ?? ++captureCnt1) >>> 0;
          captureTable1.set(rep, arg0);
          handle0 = rscTableCreateOwn(handleTable1, rep);
        }
        
        DEBUG: _debugLog('[iface="wasi:http/handler@0.3.2", function="handle"][Instruction::CallWasm] enter', {
          funcName: 'handle',
          paramCount: 1,
          async: true,
          postReturn: false,
        });
        
        let ret;
        
        try {
          ret =  await _withGlobalCurrentThreadMeta({
            taskID: task.id(),
            threadID,
            componentIdx: task.componentIdx(),
            fn: () => exports2Hook0(handle0),
          });
        } catch (err) {
          
          DEBUG: _debugLog('[Instruction::CallWasm] error during async call', {
            taskID: task.id(),
            err,
          });
          if (typeof WebAssembly.Exception === 'function' && err instanceof WebAssembly.Exception) {
            err = new WebAssemblyRuntimeError("wasm trap: uncaught exception propagated out of component", { cause: err });
          }
          getOrCreateAsyncState(0).markTrapped(err);
          task.setErrored(err);
          task.reject(err);
          task.exit();
          return task.completionPromise();
          
        }
        task.endInitialInvocation();
        
        DEBUG: _debugLog('[iface="wasi:http/handler@0.3.2", function="handle"][Instruction::AsyncTaskReturn]', {
          funcName: 'handle',
          paramCount: 1,
          componentIdx: 0,
          postReturn: false,
          hostProvided,
        });
        
        if (hostProvided) {
          DEBUG: _debugLog('[Instruction::AsyncTaskReturn] signaling host-provided async return completion', {
            task: task.id(),
            subtask: subtask?.id(),
            result: ret,
          })
          task.resolve([ret]);
          task.exit();
          return ret;
        }
        
        // An async lift without a callback (stackful) is done when its core
        // function returns, but that function returns no values: the result
        // comes only from `task.return`, and returning without having called
        // it traps (`task.exit()` throws in that case).
        if (!task.hasCallback()) {
          if (!task.isResolvedState() && ret !== undefined) {
            // (legacy: a core function that returns its result directly)
            
            task.resolve([ret]);
            task.exit();
            return ret;
          }
          task.exit();
          let taskRes = await task.completionPromise();
          if (task.getErrHandling() === 'throw-result-err') {
            if (typeof taskRes !== 'object') {
              return taskRes;
            }
            if (taskRes.tag === 'err') { throw taskRes.val;}
            if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
          }
          return taskRes;
        }
        
        const componentState = getOrCreateAsyncState(0);
        if (!componentState) { throw new Error('failed to lookup current component state'); }
        
        queueMicrotask(async (resolve, reject) => {
          try {
            DEBUG: _debugLog("[Instruction::AsyncTaskReturn] starting driver loop", {
              fnName: 'handle',
              componentInstanceIdx: 0,
              taskID: task.id(),
            });
            await _driverLoop({
              componentInstanceIdx: 0,
              componentState,
              task,
              fnName: 'handle',
              isAsync: true,
              callbackResult: ret,
            });
          } catch (err) {
            DEBUG: _debugLog("[Instruction::AsyncTaskReturn] driver loop call failure", { err });
          }
        });
        
        let taskRes = await task.completionPromise();
        if (task.getErrHandling() === 'throw-result-err') {
          if (typeof taskRes !== 'object') {
            return taskRes;
          }
          if (taskRes.tag === 'err') { throw taskRes.val;}
          if (taskRes.tag === 'ok') { taskRes = taskRes.val; }
        }
        
        return taskRes;
        
        
      } catch (err) {
        if (!task.isResolvedState()) {
          task.setErrored(err);
          task.reject(err);
        }
        if (!task.isExited()) { task.exit({ skipExclusiveLockCheck: true }); }
        throw err;
      }
    },
  });
  
  
  // (a failure after the task resolved is recorded on the store; the
  // caller already has, or is about to get, the task's result)
  body.catch(() => {});
  return await Promise.race([body, finishCompletion()]);
  
}
let trampoline0 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 0,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline0.manuallyAsync,
  paramLiftFns: [],
  resultLowerFns: [_lowerFlatU64],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline0,
});
let trampoline1 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 1,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline1.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 1))],
  resultLowerFns: [_jcoLowerFn33()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline1,
});
let trampoline2 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 2,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline2.manuallyAsync,
  paramLiftFns: [],
  resultLowerFns: [_jcoLowerFn37()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline2,
});
let trampoline3 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 3,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline3.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 2))],
  resultLowerFns: [_jcoLowerFn37()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline3,
});
let trampoline4 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 4,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline4.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 0))],
  resultLowerFns: [_lowerFlatU16],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline4,
});
let trampoline5 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 5,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline5.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 0)),_liftFlatU16],
  resultLowerFns: [_jcoLowerFn40()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline5,
});
let trampoline6 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 6,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline6.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 0))],
  resultLowerFns: [_jcoLowerFn33()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline6,
});
const trampoline7 = new WebAssembly.Suspending(_suspendingImport(0, streamCancelRead.bind(null, {
  streamTableIdx: 0,
  isAsync: false,
  componentIdx: 0,
})));
const trampoline8 = new WebAssembly.Suspending(_suspendingImport(0, streamCancelWrite.bind(null, {
  streamTableIdx: 0,
  isAsync: false,
  componentIdx: 0,
})));
const trampoline9 = streamDropReadable.bind(null, {
  streamTableIdx: 0,
  componentIdx: 0,
});

const trampoline10 = streamDropWritable.bind(null, {
  streamTableIdx: 0,
  componentIdx: 0,
});

const trampoline11 = streamNew.bind(null, {
  streamTableIdx: 0,
  callerComponentIdx: 0,
  elemMeta: {
    liftFn: _liftFlatU8,
    lowerFn: _lowerFlatU8,
    payloadTypeName: 'U8',
    isNone: false,
    isNumeric: true,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: Uint8Array,
    flatCount: 1,
    align32: 1,
    size32: 1,
  },
});

const trampoline12 = new WebAssembly.Suspending(_suspendingImport(0, futureCancelRead.bind(null, {
  futureTableIdx: 1,
  componentIdx: 0,
  isAsync: false,
})));
const trampoline13 = new WebAssembly.Suspending(_suspendingImport(0, futureCancelWrite.bind(null, {
  futureTableIdx: 1,
  componentIdx: 0,
  isAsync: false,
})));

const trampoline14 = futureDropReadable.bind(null, {
  futureTableIdx: 1,
  componentIdx: 0,
},
);


const trampoline15 = futureDropWritable.bind(null, {
  futureTableIdx: 1,
  componentIdx: 0,
},
);


const trampoline16 = futureNew.bind(null, {
  componentIdx: 0,
  futureTableIdx: 1,
  elemMeta: {
    liftFn: _jcoLiftFn32(),
    lowerFn: _jcoLowerFn35(),
    payloadTypeName: 'Result(TypeResultIndex(2))',
    isNone: false,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: undefined,
    flatCount: 8,
    align32: 8,
    size32: 40,
  },
});

const trampoline17 = new WebAssembly.Suspending(_suspendingImport(0, futureCancelRead.bind(null, {
  futureTableIdx: 2,
  componentIdx: 0,
  isAsync: false,
})));
const trampoline18 = new WebAssembly.Suspending(_suspendingImport(0, futureCancelWrite.bind(null, {
  futureTableIdx: 2,
  componentIdx: 0,
  isAsync: false,
})));

const trampoline19 = futureDropReadable.bind(null, {
  futureTableIdx: 2,
  componentIdx: 0,
},
);


const trampoline20 = futureDropWritable.bind(null, {
  futureTableIdx: 2,
  componentIdx: 0,
},
);


const trampoline21 = futureNew.bind(null, {
  componentIdx: 0,
  futureTableIdx: 2,
  elemMeta: {
    liftFn: _jcoLiftFn19(),
    lowerFn: _jcoLowerFn29(),
    payloadTypeName: 'Result(TypeResultIndex(3))',
    isNone: false,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: undefined,
    flatCount: 8,
    align32: 8,
    size32: 40,
  },
});

let trampoline22 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 22,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline22.manuallyAsync,
  paramLiftFns: [],
  resultLowerFns: [_lowerFlatU64],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline22,
});

const trampoline23Cancel = subtaskCancel.bind(null, 0, false);
const trampoline23 = _conditionalSuspending1I32ToI32(
_guardTrap(0, trampoline23Cancel, true),
_suspendingImport(0, (subtaskRep) => trampoline23Cancel(subtaskRep, true)),
);

let trampoline24 = _suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 24,
  componentIdx: 0,
  isAsync: true,
  isManualAsync: _trampoline24.manuallyAsync,
  paramLiftFns: [_liftFlatU64],
  resultLowerFns: [],
  hasResultPointer: false,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline24,
}), true, false, false);
let trampoline25 = _suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 25,
  componentIdx: 0,
  isAsync: true,
  isManualAsync: _trampoline25.manuallyAsync,
  paramLiftFns: [_liftFlatU64],
  resultLowerFns: [],
  hasResultPointer: false,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline25,
}), true, false, false);
function trampoline26(handle) {
  const handleEntry = rscTableRemove(handleTable2, handle);
  if (handleEntry.own) {
    const rsc = captureTable2.get(handleEntry.rep);
    if (rsc) {
      captureTable2.delete(handleEntry.rep);
      STORE_TRAP.disposed.add(rsc);
      if (rsc[symbolDispose]) rsc[symbolDispose]();
    } else if (RequestOptions[symbolCabiDispose]) {
      RequestOptions[symbolCabiDispose](handleEntry.rep);
    }
  }
}
function trampoline27(handle) {
  const handleEntry = rscTableRemove(handleTable3, handle);
  if (handleEntry.own) {
    const rsc = captureTable3.get(handleEntry.rep);
    if (rsc) {
      captureTable3.delete(handleEntry.rep);
      STORE_TRAP.disposed.add(rsc);
      if (rsc[symbolDispose]) rsc[symbolDispose]();
    } else if (Fields[symbolCabiDispose]) {
      Fields[symbolCabiDispose](handleEntry.rep);
    }
  }
}
function trampoline28(handle) {
  const handleEntry = rscTableRemove(handleTable1, handle);
  if (handleEntry.own) {
    const rsc = captureTable1.get(handleEntry.rep);
    if (rsc) {
      captureTable1.delete(handleEntry.rep);
      STORE_TRAP.disposed.add(rsc);
      if (rsc[symbolDispose]) rsc[symbolDispose]();
    } else if (Request[symbolCabiDispose]) {
      Request[symbolCabiDispose](handleEntry.rep);
    }
  }
}
function trampoline29(handle) {
  const handleEntry = rscTableRemove(handleTable0, handle);
  if (handleEntry.own) {
    const rsc = captureTable0.get(handleEntry.rep);
    if (rsc) {
      captureTable0.delete(handleEntry.rep);
      STORE_TRAP.disposed.add(rsc);
      if (rsc[symbolDispose]) rsc[symbolDispose]();
    } else if (Response[symbolCabiDispose]) {
      Response[symbolCabiDispose](handleEntry.rep);
    }
  }
}
const trampoline30 = streamNew.bind(null, {
  streamTableIdx: 1,
  callerComponentIdx: 0,
  elemMeta: {
    liftFn: null,
    lowerFn: null,
    payloadTypeName: null,
    isNone: true,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: undefined,
    flatCount: 0,
    align32: 0,
    size32: 0,
  },
});

const trampoline31 = waitableJoin.bind(null, 0);

const trampoline32 = new WebAssembly.Suspending(_suspendingImport(0, streamCancelRead.bind(null, {
  streamTableIdx: 1,
  isAsync: false,
  componentIdx: 0,
})));
const trampoline33 = waitableSetNew.bind(null, 0);

const trampoline34 = streamDropWritable.bind(null, {
  streamTableIdx: 1,
  componentIdx: 0,
});

const trampoline35 = taskCancel.bind(null, 0);

const trampoline36 = streamDropReadable.bind(null, {
  streamTableIdx: 1,
  componentIdx: 0,
});

const trampoline37 = waitableSetDrop.bind(null, 0);

const trampoline38 = subtaskDrop.bind(null, 0);

const trampoline39 = futureDropReadable.bind(null, {
  futureTableIdx: 0,
  componentIdx: 0,
},
);

function trampoline40(handle) {
  const handleEntry = rscTableRemove(handleTable4, handle);
  if (handleEntry.own) {
    const rsc = captureTable4.get(handleEntry.rep);
    if (rsc) {
      captureTable4.delete(handleEntry.rep);
      STORE_TRAP.disposed.add(rsc);
      if (rsc[symbolDispose]) rsc[symbolDispose]();
    } else if (TerminalInput[symbolCabiDispose]) {
      TerminalInput[symbolCabiDispose](handleEntry.rep);
    }
  }
}
function trampoline41(handle) {
  const handleEntry = rscTableRemove(handleTable5, handle);
  if (handleEntry.own) {
    const rsc = captureTable5.get(handleEntry.rep);
    if (rsc) {
      captureTable5.delete(handleEntry.rep);
      STORE_TRAP.disposed.add(rsc);
      if (rsc[symbolDispose]) rsc[symbolDispose]();
    } else if (TerminalOutput[symbolCabiDispose]) {
      TerminalOutput[symbolCabiDispose](handleEntry.rep);
    }
  }
}
function trampoline42(handle) {
  const handleEntry = rscTableRemove(handleTable6, handle);
  if (handleEntry.own) {
    const rsc = captureTable6.get(handleEntry.rep);
    if (rsc) {
      captureTable6.delete(handleEntry.rep);
      STORE_TRAP.disposed.add(rsc);
      if (rsc[symbolDispose]) rsc[symbolDispose]();
    } else if (Descriptor[symbolCabiDispose]) {
      Descriptor[symbolCabiDispose](handleEntry.rep);
    }
  }
}

const trampoline43 = futureDropReadable.bind(null, {
  futureTableIdx: 3,
  componentIdx: 0,
},
);

let trampoline44 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 44,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline44.manuallyAsync,
  paramLiftFns: [(_liftFlatResult({
    caseMetas: [['ok', null, 0, 0, 0, []],['err', null, 0, 0, 0, []],],
    variantSize32: 1,
    variantAlign32: 1,
    variantPayloadOffset32: 1,
    variantFlatCount: 1,
    variantPayloadFlatTypes: [],
  }))],
  resultLowerFns: [],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline44,
});
let trampoline45 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 45,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline45.manuallyAsync,
  paramLiftFns: [_liftFlatU8],
  resultLowerFns: [],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline45,
});
let trampoline46 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 46,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline46.manuallyAsync,
  paramLiftFns: [(_liftFlatStream({ streamTableIdx: 0, componentIdx: 0 }))],
  resultLowerFns: [_jcoLowerFn43()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline46,
});
let trampoline47 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 47,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline47.manuallyAsync,
  paramLiftFns: [(_liftFlatStream({ streamTableIdx: 0, componentIdx: 0 }))],
  resultLowerFns: [_jcoLowerFn43()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline47,
});
let trampoline48 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 48,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline48.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),(_liftFlatStream({ streamTableIdx: 0, componentIdx: 0 })),_liftFlatU64],
  resultLowerFns: [_jcoLowerFn45()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline48,
});
let trampoline49 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 49,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline49.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),(_liftFlatStream({ streamTableIdx: 0, componentIdx: 0 }))],
  resultLowerFns: [_jcoLowerFn45()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: null,
  stringEncoding: 'utf8',
  getMemoryFn: () => null,
  getReallocFn: undefined,
  importFn: _trampoline49,
});
const trampoline50 = taskReturn.bind(null, {
  componentIdx: 0,
  useDirectParams: true,
  getMemoryFn: () => memory0,
  memoryIdx: 0,
  callbackFnIdx: null,
  liftFns: [(_liftFlatResult({
    caseMetas: [['ok', _jcoLiftFn46(), 4, 4, 1, ['i32']],['err', _jcoLiftFn18(), 32, 8, 7, ['i32','i32','i64','i32','i32','i32','i32']],],
    variantSize32: 40,
    variantAlign32: 8,
    variantPayloadOffset32: 8,
    variantFlatCount: 8,
    variantPayloadFlatTypes: ['i32','i32','i64','i32','i32','i32','i32'],
  }))],
  lowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', _jcoLowerFn48(), 40, 8, 8 ],
    [ 'err', _jcoLowerFn28(), 40, 8, 8 ],
    ],
    variantSize32: 40,
    variantAlign32: 8,
    variantPayloadOffset32: 8,
    variantFlatCount: 8,
  }))],
  stringEncoding: 'utf8',
  resultTypeIdx: 37,
});
let trampoline51 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 51,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline51.manuallyAsync,
  paramLiftFns: [_liftFlatU64],
  resultLowerFns: [(_lowerFlatList({
    elemLowerFn: _lowerFlatU8,
    elemSize32: 1,
    elemAlign32: 1,
    typedArray: Uint8Array,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline51,
});
let trampoline52 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 52,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline52.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 1)),(_liftFlatOption({
    caseMetas: [
    ['none', null, 0, 0, 0, [] ],
    ['some', (_liftFlatVariant({
      caseMetas: [["HTTP", null, 0, 0, 0, []],["HTTPS", null, 0, 0, 0, []],["other", _liftFlatStringAny, 8, 4, 2, ['i32','i32']],],
      variantSize32: 12,
      variantAlign32: 4,
      variantPayloadOffset32: 4,
      variantFlatCount: 3,
      variantPayloadFlatTypes: ['i32','i32'],
    } )), 12, 4, 3, ['i32','i32','i32'] ],
    ],
    variantSize32: 16,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 4,
    variantPayloadFlatTypes: ['i32','i32','i32'],
    payloadMaybeNull: false,
  }))],
  resultLowerFns: [_jcoLowerFn40()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline52,
});
let trampoline53 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 53,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline53.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 1))],
  resultLowerFns: [_jcoLowerFn7()],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline53,
});
let trampoline54 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 54,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline54.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 1)),_jcoLiftFn4()],
  resultLowerFns: [_jcoLowerFn40()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline54,
});
let trampoline55 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 55,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline55.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 1))],
  resultLowerFns: [(_lowerFlatOption({
    caseMetas: [
    [ 'none', null, 0, 0, 0 ],
    [ 'some', _jcoLowerFn37(), 4, 4, 1],
    ],
    variantSize32: 8,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 2,
    payloadMaybeNull: false,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline55,
});
let trampoline56 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 56,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline56.manuallyAsync,
  paramLiftFns: [_jcoLiftFn54(),(_liftFlatFuture({ futureTableIdx: 2, componentIdx: 0 }))],
  resultLowerFns: [(_lowerFlatTuple({ elemLowerMetas: [[_jcoLowerFn56(), 4, 4],[(_lowerFlatFuture({
    futureTableIdx: 1,
    futureNestingLevel: 0,
    componentIdx: 0,
    elemMeta: {
      liftFn: _jcoLiftFn32(),
      lowerFn: _jcoLowerFn35(),
      payloadTypeName: 'Result(TypeResultIndex(2))',
      isNone: false,
      isNumeric: false,
      isBorrowed: false,
      isAsyncValue: false,
      flatCount: 8,
      align32: 8,
      size32: 40,
    },
  })), 4, 4],], size32: 8, align32: 4 }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline56,
});
let trampoline57 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 57,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline57.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 2)),_jcoLiftFn14()],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', null, 20, 4, 4 ],
    [ 'err', (_lowerFlatVariant({
      caseMetas: [[ "not-supported", null, 0, 0, 0 ],[ "immutable", null, 0, 0, 0 ],[ "other", _jcoLowerFn7(), 12, 4, 3 ],],
      variantSize32: 16,
      variantAlign32: 4,
      variantPayloadOffset32: 4,
      variantFlatCount: 4,
    } )), 20, 4, 4 ],
    ],
    variantSize32: 20,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 5,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline57,
});
let trampoline58 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 58,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline58.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 2)),_jcoLiftFn14()],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', null, 20, 4, 4 ],
    [ 'err', (_lowerFlatVariant({
      caseMetas: [[ "not-supported", null, 0, 0, 0 ],[ "immutable", null, 0, 0, 0 ],[ "other", _jcoLowerFn7(), 12, 4, 3 ],],
      variantSize32: 16,
      variantAlign32: 4,
      variantPayloadOffset32: 4,
      variantFlatCount: 4,
    } )), 20, 4, 4 ],
    ],
    variantSize32: 20,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 5,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline58,
});
let trampoline59 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 59,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline59.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 2)),_jcoLiftFn14()],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', null, 20, 4, 4 ],
    [ 'err', (_lowerFlatVariant({
      caseMetas: [[ "not-supported", null, 0, 0, 0 ],[ "immutable", null, 0, 0, 0 ],[ "other", _jcoLowerFn7(), 12, 4, 3 ],],
      variantSize32: 16,
      variantAlign32: 4,
      variantPayloadOffset32: 4,
      variantFlatCount: 4,
    } )), 20, 4, 4 ],
    ],
    variantSize32: 20,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 5,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline59,
});
let trampoline60 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 60,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline60.manuallyAsync,
  paramLiftFns: [_jcoLiftFn30(),(_liftFlatOption({
    caseMetas: [
    ['none', null, 0, 0, 0, [] ],
    ['some', (_liftFlatStream({ streamTableIdx: 0, componentIdx: 0 })), 4, 4, 1, ['i32'] ],
    ],
    variantSize32: 8,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 2,
    variantPayloadFlatTypes: ['i32'],
    payloadMaybeNull: false,
  })),(_liftFlatFuture({ futureTableIdx: 1, componentIdx: 0 }))],
  resultLowerFns: [(_lowerFlatTuple({ elemLowerMetas: [[_jcoLowerFn48(), 4, 4],[(_lowerFlatFuture({
    futureTableIdx: 2,
    futureNestingLevel: 0,
    componentIdx: 0,
    elemMeta: {
      liftFn: _jcoLiftFn19(),
      lowerFn: _jcoLowerFn29(),
      payloadTypeName: 'Result(TypeResultIndex(3))',
      isNone: false,
      isNumeric: false,
      isBorrowed: false,
      isAsyncValue: false,
      flatCount: 8,
      align32: 8,
      size32: 40,
    },
  })), 4, 4],], size32: 8, align32: 4 }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline60,
});
let trampoline61 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 61,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline61.manuallyAsync,
  paramLiftFns: [_jcoLiftFn46(),(_liftFlatFuture({ futureTableIdx: 2, componentIdx: 0 }))],
  resultLowerFns: [(_lowerFlatTuple({ elemLowerMetas: [[_jcoLowerFn56(), 4, 4],[(_lowerFlatFuture({
    futureTableIdx: 1,
    futureNestingLevel: 0,
    componentIdx: 0,
    elemMeta: {
      liftFn: _jcoLiftFn32(),
      lowerFn: _jcoLowerFn35(),
      payloadTypeName: 'Result(TypeResultIndex(2))',
      isNone: false,
      isNumeric: false,
      isBorrowed: false,
      isAsyncValue: false,
      flatCount: 8,
      align32: 8,
      size32: 40,
    },
  })), 4, 4],], size32: 8, align32: 4 }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline61,
});
let trampoline62 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 62,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline62.manuallyAsync,
  paramLiftFns: [(_liftFlatList({
    elemLiftFn: (_liftFlatTuple({ elemLiftFns: [[_liftFlatStringAny, 8, 4],[(_liftFlatList({
      elemLiftFn: _liftFlatU8,
      elemAlign32: 1,
      elemSize32: 1,
      typedArray: Uint8Array,
    })), 8, 4],], size32: 16, align32: 4 })),
    elemAlign32: 4,
    elemSize32: 16,
    typedArray: undefined,
  }))],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', _jcoLowerFn33(), 20, 4, 4 ],
    [ 'err', (_lowerFlatVariant({
      caseMetas: [[ "invalid-syntax", null, 0, 0, 0 ],[ "forbidden", null, 0, 0, 0 ],[ "immutable", null, 0, 0, 0 ],[ "size-exceeded", null, 0, 0, 0 ],[ "other", _jcoLowerFn7(), 12, 4, 3 ],],
      variantSize32: 16,
      variantAlign32: 4,
      variantPayloadOffset32: 4,
      variantFlatCount: 4,
    } )), 20, 4, 4 ],
    ],
    variantSize32: 20,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 5,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline62,
});
let trampoline63 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 63,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline63.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 3)),_liftFlatStringAny],
  resultLowerFns: [(_lowerFlatList({
    elemLowerFn: (_lowerFlatList({
      elemLowerFn: _lowerFlatU8,
      elemSize32: 1,
      elemAlign32: 1,
      typedArray: Uint8Array,
    })),
    elemSize32: 8,
    elemAlign32: 4,
    typedArray: undefined,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline63,
});
let trampoline64 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 64,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline64.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 3))],
  resultLowerFns: [(_lowerFlatList({
    elemLowerFn: (_lowerFlatTuple({ elemLowerMetas: [[_lowerFlatStringAny, 8, 4],[(_lowerFlatList({
      elemLowerFn: _lowerFlatU8,
      elemSize32: 1,
      elemAlign32: 1,
      typedArray: Uint8Array,
    })), 8, 4],], size32: 16, align32: 4 })),
    elemSize32: 16,
    elemAlign32: 4,
    typedArray: undefined,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline64,
});
let trampoline65 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 65,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline65.manuallyAsync,
  paramLiftFns: [_jcoLiftFn30(),(_liftFlatOption({
    caseMetas: [
    ['none', null, 0, 0, 0, [] ],
    ['some', (_liftFlatStream({ streamTableIdx: 0, componentIdx: 0 })), 4, 4, 1, ['i32'] ],
    ],
    variantSize32: 8,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 2,
    variantPayloadFlatTypes: ['i32'],
    payloadMaybeNull: false,
  })),(_liftFlatFuture({ futureTableIdx: 1, componentIdx: 0 })),(_liftFlatOption({
    caseMetas: [
    ['none', null, 0, 0, 0, [] ],
    ['some', (_liftFlatOwn({
      componentIdx: 0,
      tableIdx: 2,
      classNameFn: () => RequestOptions,
      createResourceFn: 
      (handle) => {
        const entry = rscTableGet(handleTable2, handle); if (!entry.own) { throw new WebAssemblyRuntimeError('cannot lift a borrow handle as own'); }
        if (entry.scope !== 0) { throw new WebAssemblyRuntimeError('cannot remove owned resource while borrowed'); }
        const rep = entry.rep;
        let resourceObj = captureTable2.get(rep);
        if (!resourceObj) {
          resourceObj = Object.create(RequestOptions.prototype);
          Object.defineProperty(resourceObj, symbolRscHandle, { writable: true, value: handle });
          Object.defineProperty(resourceObj, symbolRscRep, { writable: true, value: rep });
        } else {
          captureTable2.delete(rep);
        }
        rscTableRemove(handleTable2, handle);
        return resourceObj;
      }
      ,
    })), 4, 4, 1, ['i32'] ],
    ],
    variantSize32: 8,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 2,
    variantPayloadFlatTypes: ['i32'],
    payloadMaybeNull: false,
  }))],
  resultLowerFns: [(_lowerFlatTuple({ elemLowerMetas: [[(_lowerFlatOwn({
    componentIdx: 0,
    tableIdx: 1,
    lowerFn: 
    function lowerImportedOwnedHost_Request(obj) {
      if (!(obj instanceof Request)) {
        throw new TypeError('Resource error: Not a valid \"Request\" resource.');
      }
      let handle = obj[symbolRscHandle];
      if (!handle) {
        const rep = (obj[symbolRscRep] ?? ++captureCnt1) >>> 0;
        captureTable1.set(rep, obj);
        handle = rscTableCreateOwn(handleTable1, rep);
      }
      return handle;
    }
    ,
  })), 4, 4],[(_lowerFlatFuture({
    futureTableIdx: 2,
    futureNestingLevel: 0,
    componentIdx: 0,
    elemMeta: {
      liftFn: _jcoLiftFn19(),
      lowerFn: _jcoLowerFn29(),
      payloadTypeName: 'Result(TypeResultIndex(3))',
      isNone: false,
      isNumeric: false,
      isBorrowed: false,
      isAsyncValue: false,
      flatCount: 8,
      align32: 8,
      size32: 40,
    },
  })), 4, 4],], size32: 8, align32: 4 }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline65,
});
let trampoline66 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 66,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline66.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 1))],
  resultLowerFns: [(_lowerFlatVariant({
    caseMetas: [[ "get", null, 0, 0, 0 ],[ "head", null, 0, 0, 0 ],[ "post", null, 0, 0, 0 ],[ "put", null, 0, 0, 0 ],[ "delete", null, 0, 0, 0 ],[ "connect", null, 0, 0, 0 ],[ "options", null, 0, 0, 0 ],[ "trace", null, 0, 0, 0 ],[ "patch", null, 0, 0, 0 ],[ "other", _lowerFlatStringAny, 8, 4, 2 ],],
    variantSize32: 12,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 3,
  } ))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline66,
});
let trampoline67 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 67,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline67.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 1)),(_liftFlatVariant({
    caseMetas: [["get", null, 0, 0, 0, []],["head", null, 0, 0, 0, []],["post", null, 0, 0, 0, []],["put", null, 0, 0, 0, []],["delete", null, 0, 0, 0, []],["connect", null, 0, 0, 0, []],["options", null, 0, 0, 0, []],["trace", null, 0, 0, 0, []],["patch", null, 0, 0, 0, []],["other", _liftFlatStringAny, 8, 4, 2, ['i32','i32']],],
    variantSize32: 12,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 3,
    variantPayloadFlatTypes: ['i32','i32'],
  } ))],
  resultLowerFns: [_jcoLowerFn40()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline67,
});
let trampoline68 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 68,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline68.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 1))],
  resultLowerFns: [_jcoLowerFn7()],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline68,
});
let trampoline69 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 69,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline69.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 1)),_jcoLiftFn4()],
  resultLowerFns: [_jcoLowerFn40()],
  hasResultPointer: false,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline69,
});
let trampoline70 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 70,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline70.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 1))],
  resultLowerFns: [(_lowerFlatOption({
    caseMetas: [
    [ 'none', null, 0, 0, 0 ],
    [ 'some', (_lowerFlatVariant({
      caseMetas: [[ "HTTP", null, 0, 0, 0 ],[ "HTTPS", null, 0, 0, 0 ],[ "other", _lowerFlatStringAny, 8, 4, 2 ],],
      variantSize32: 12,
      variantAlign32: 4,
      variantPayloadOffset32: 4,
      variantFlatCount: 3,
    } )), 12, 4, 3],
    ],
    variantSize32: 16,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 4,
    payloadMaybeNull: false,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline70,
});
const trampoline71 = futureRead.bind(null, {
  componentIdx: 0,
  memoryIdx: 0,
  getMemoryFn: () => memory0,
  reallocIdx: 0,
  getReallocFn: () => realloc0,
  stringEncoding: 'utf8',
  futureTableIdx: 1,
  elemMeta: {
    liftFn: _jcoLiftFn32(),
    lowerFn: _jcoLowerFn35(),
    payloadTypeName: 'Result(TypeResultIndex(2))',
    isNone: false,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: undefined,
    flatCount: 8,
    align32: 8,
    size32: 40,
  },
  isAsync: true,
});
const trampoline72 = futureWrite.bind(null, {
  componentIdx: 0,
  memoryIdx: 0,
  getMemoryFn: () => memory0,
  reallocIdx: undefined,
  getReallocFn: undefined,
  stringEncoding: 'utf8',
  futureTableIdx: 1,
  elemMeta: {
    liftFn: _jcoLiftFn32(),
    lowerFn: _jcoLowerFn35(),
    payloadTypeName: 'Result(TypeResultIndex(2))',
    isNone: false,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: undefined,
    flatCount: 8,
    align32: 8,
    size32: 40,
  },
  isAsync: true,
});
const trampoline73 = futureRead.bind(null, {
  componentIdx: 0,
  memoryIdx: 0,
  getMemoryFn: () => memory0,
  reallocIdx: 0,
  getReallocFn: () => realloc0,
  stringEncoding: 'utf8',
  futureTableIdx: 2,
  elemMeta: {
    liftFn: _jcoLiftFn19(),
    lowerFn: _jcoLowerFn29(),
    payloadTypeName: 'Result(TypeResultIndex(3))',
    isNone: false,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: undefined,
    flatCount: 8,
    align32: 8,
    size32: 40,
  },
  isAsync: true,
});
const trampoline74 = futureWrite.bind(null, {
  componentIdx: 0,
  memoryIdx: 0,
  getMemoryFn: () => memory0,
  reallocIdx: undefined,
  getReallocFn: undefined,
  stringEncoding: 'utf8',
  futureTableIdx: 2,
  elemMeta: {
    liftFn: _jcoLiftFn19(),
    lowerFn: _jcoLowerFn29(),
    payloadTypeName: 'Result(TypeResultIndex(3))',
    isNone: false,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: undefined,
    flatCount: 8,
    align32: 8,
    size32: 40,
  },
  isAsync: true,
});
const trampoline75 = streamRead.bind(null, {
  componentIdx: 0,
  memoryIdx: 0,
  getMemoryFn: () => memory0,
  reallocIdx: undefined,
  getReallocFn: undefined,
  stringEncoding: 'utf8',
  isAsync: true,
  streamTableIdx: 0,
  elemMeta: {
    liftFn: _liftFlatU8,
    lowerFn: _lowerFlatU8,
    payloadTypeName: 'U8',
    isNone: false,
    isNumeric: true,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: Uint8Array,
    flatCount: 1,
    align32: 1,
    size32: 1,
  },
});
const trampoline76 = streamWrite.bind(null, {
  componentIdx: 0,
  memoryIdx: 0,
  getMemoryFn: () => memory0,
  reallocIdx: undefined,
  getReallocFn: undefined,
  stringEncoding: 'utf8',
  isAsync: true,
  streamTableIdx: 0,
  elemMeta: {
    liftFn: _liftFlatU8,
    lowerFn: _lowerFlatU8,
    payloadTypeName: 'U8',
    isNone: false,
    isNumeric: true,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: Uint8Array,
    flatCount: 1,
    align32: 1,
    size32: 1,
  },
});

const trampoline77 = waitableSetPoll.bind(null, { componentIdx: 0, isAsync: false, isCancellable: false, memoryIdx: 0, getMemoryFn: () => memory0 });

const trampoline78 = streamRead.bind(null, {
  componentIdx: 0,
  memoryIdx: 0,
  getMemoryFn: () => memory0,
  reallocIdx: undefined,
  getReallocFn: undefined,
  stringEncoding: 'utf8',
  isAsync: true,
  streamTableIdx: 1,
  elemMeta: {
    liftFn: null,
    lowerFn: null,
    payloadTypeName: null,
    isNone: true,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: undefined,
    flatCount: 0,
    align32: 0,
    size32: 0,
  },
});
const trampoline79 = streamWrite.bind(null, {
  componentIdx: 0,
  memoryIdx: 0,
  getMemoryFn: () => memory0,
  reallocIdx: undefined,
  getReallocFn: undefined,
  stringEncoding: 'utf8',
  isAsync: true,
  streamTableIdx: 1,
  elemMeta: {
    liftFn: null,
    lowerFn: null,
    payloadTypeName: null,
    isNone: true,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: undefined,
    flatCount: 0,
    align32: 0,
    size32: 0,
  },
});

const trampoline80Wait = waitableSetWait.bind(null, { componentIdx: 0, isAsync: false, isCancellable: false, memoryIdx: 0, getMemoryFn: () => memory0 });
const trampoline80 = _conditionalSuspending2I32ToI32(
_suspendingImport(0, (waitableSetRep, resultPtr) => trampoline80Wait(waitableSetRep, resultPtr, true), true),
_suspendingImport(0, trampoline80Wait),
);

let trampoline81 = _suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 81,
  componentIdx: 0,
  isAsync: true,
  isManualAsync: _trampoline81.manuallyAsync,
  paramLiftFns: [_jcoLiftFn54()],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', _jcoLowerFn48(), 40, 8, 8 ],
    [ 'err', _jcoLowerFn28(), 40, 8, 8 ],
    ],
    variantSize32: 40,
    variantAlign32: 8,
    variantPayloadOffset32: 8,
    variantFlatCount: 8,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline81,
}), true, false, false);
let trampoline82 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 82,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline82.manuallyAsync,
  paramLiftFns: [],
  resultLowerFns: [(_lowerFlatTuple({ elemLowerMetas: [[_lowerFlatU64, 8, 8],[_lowerFlatU64, 8, 8],], size32: 16, align32: 8 }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline82,
});
const trampoline83 = futureRead.bind(null, {
  componentIdx: 0,
  memoryIdx: 0,
  getMemoryFn: () => memory0,
  reallocIdx: undefined,
  getReallocFn: undefined,
  stringEncoding: 'utf8',
  futureTableIdx: 0,
  elemMeta: {
    liftFn: _jcoLiftFn1(),
    lowerFn: _jcoLowerFn3(),
    payloadTypeName: 'Result(TypeResultIndex(0))',
    isNone: false,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: undefined,
    flatCount: 2,
    align32: 1,
    size32: 2,
  },
  isAsync: true,
});
let trampoline84 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 84,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline84.manuallyAsync,
  paramLiftFns: [],
  resultLowerFns: [(_lowerFlatTuple({ elemLowerMetas: [[_jcoLowerFn56(), 4, 4],[_jcoLowerFn43(), 4, 4],], size32: 8, align32: 4 }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline84,
});
const trampoline85 = futureRead.bind(null, {
  componentIdx: 0,
  memoryIdx: 0,
  getMemoryFn: () => memory0,
  reallocIdx: 0,
  getReallocFn: () => realloc0,
  stringEncoding: 'utf8',
  futureTableIdx: 3,
  elemMeta: {
    liftFn: _jcoLiftFn6(),
    lowerFn: _jcoLowerFn9(),
    payloadTypeName: 'Result(TypeResultIndex(7))',
    isNone: false,
    isNumeric: false,
    isBorrowed: false,
    isAsyncValue: false,
    typedArray: undefined,
    flatCount: 5,
    align32: 4,
    size32: 20,
  },
  isAsync: true,
});
let trampoline86 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 86,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline86.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),_liftFlatU64],
  resultLowerFns: [(_lowerFlatTuple({ elemLowerMetas: [[_jcoLowerFn56(), 4, 4],[_jcoLowerFn45(), 4, 4],], size32: 8, align32: 4 }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline86,
});
let trampoline87 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 87,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline87.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6))],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', (_lowerFlatFlags({ names: ['read','write','fileIntegritySync','dataIntegritySync','requestedWriteSync','mutateDirectory'], size32: 1, align32: 1, intSizeBytes: 1 })), 20, 4, 4 ],
    [ 'err', _jcoLowerFn8(), 20, 4, 4 ],
    ],
    variantSize32: 20,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 5,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline87,
}), false, false, false));
let trampoline88 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 88,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline88.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),_liftFlatU64],
  resultLowerFns: [_jcoLowerFn9()],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline88,
}), false, false, false));
let trampoline89 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 89,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline89.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6))],
  resultLowerFns: [_jcoLowerFn9()],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline89,
}), false, false, false));
let trampoline90 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 90,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline90.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),_liftFlatStringAny],
  resultLowerFns: [_jcoLowerFn9()],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline90,
}), false, false, false));
let trampoline91 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 91,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline91.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6))],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', (_lowerFlatRecord({ fieldMetas: [['type', (_lowerFlatVariant({
      caseMetas: [[ "block-device", null, 0, 0, 0 ],[ "character-device", null, 0, 0, 0 ],[ "directory", null, 0, 0, 0 ],[ "fifo", null, 0, 0, 0 ],[ "symbolic-link", null, 0, 0, 0 ],[ "regular-file", null, 0, 0, 0 ],[ "socket", null, 0, 0, 0 ],[ "other", _jcoLowerFn7(), 12, 4, 3 ],],
      variantSize32: 16,
      variantAlign32: 4,
      variantPayloadOffset32: 4,
      variantFlatCount: 4,
    } )), 16, 4 ],['linkCount', _lowerFlatU64, 8, 8 ],['size', _lowerFlatU64, 8, 8 ],['dataAccessTimestamp', _jcoLowerFn89(), 24, 8 ],['dataModificationTimestamp', _jcoLowerFn89(), 24, 8 ],['statusChangeTimestamp', _jcoLowerFn89(), 24, 8 ],], size32: 104, align32: 8 })), 112, 8, 8 ],
    [ 'err', _jcoLowerFn8(), 112, 8, 8 ],
    ],
    variantSize32: 112,
    variantAlign32: 8,
    variantPayloadOffset32: 8,
    variantFlatCount: 16,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline91,
}), false, false, false));
let trampoline92 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 92,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline92.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),(_liftFlatFlags({ names: ['symlinkFollow'], size32: 1, align32: 1, intSizeBytes: 1 })),_liftFlatStringAny],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', (_lowerFlatRecord({ fieldMetas: [['type', (_lowerFlatVariant({
      caseMetas: [[ "block-device", null, 0, 0, 0 ],[ "character-device", null, 0, 0, 0 ],[ "directory", null, 0, 0, 0 ],[ "fifo", null, 0, 0, 0 ],[ "symbolic-link", null, 0, 0, 0 ],[ "regular-file", null, 0, 0, 0 ],[ "socket", null, 0, 0, 0 ],[ "other", _jcoLowerFn7(), 12, 4, 3 ],],
      variantSize32: 16,
      variantAlign32: 4,
      variantPayloadOffset32: 4,
      variantFlatCount: 4,
    } )), 16, 4 ],['linkCount', _lowerFlatU64, 8, 8 ],['size', _lowerFlatU64, 8, 8 ],['dataAccessTimestamp', _jcoLowerFn89(), 24, 8 ],['dataModificationTimestamp', _jcoLowerFn89(), 24, 8 ],['statusChangeTimestamp', _jcoLowerFn89(), 24, 8 ],], size32: 104, align32: 8 })), 112, 8, 8 ],
    [ 'err', _jcoLowerFn8(), 112, 8, 8 ],
    ],
    variantSize32: 112,
    variantAlign32: 8,
    variantPayloadOffset32: 8,
    variantFlatCount: 16,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline92,
}), false, false, false));
let trampoline93 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 93,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline93.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),(_liftFlatFlags({ names: ['symlinkFollow'], size32: 1, align32: 1, intSizeBytes: 1 })),_liftFlatStringAny,(_liftFlatVariant({
    caseMetas: [["no-change", null, 0, 0, 0, []],["now", null, 0, 0, 0, []],["timestamp", (_liftFlatRecord({ fieldMetas: [['seconds', _liftFlatS64, 8, 8],['nanoseconds', _liftFlatU32, 4, 4],], size32: 16, align32: 8 })), 16, 8, 2, ['i64','i32']],],
    variantSize32: 24,
    variantAlign32: 8,
    variantPayloadOffset32: 8,
    variantFlatCount: 3,
    variantPayloadFlatTypes: ['i64','i32'],
  } )),(_liftFlatVariant({
    caseMetas: [["no-change", null, 0, 0, 0, []],["now", null, 0, 0, 0, []],["timestamp", (_liftFlatRecord({ fieldMetas: [['seconds', _liftFlatS64, 8, 8],['nanoseconds', _liftFlatU32, 4, 4],], size32: 16, align32: 8 })), 16, 8, 2, ['i64','i32']],],
    variantSize32: 24,
    variantAlign32: 8,
    variantPayloadOffset32: 8,
    variantFlatCount: 3,
    variantPayloadFlatTypes: ['i64','i32'],
  } ))],
  resultLowerFns: [_jcoLowerFn9()],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline93,
}), false, false, false));
let trampoline94 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 94,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline94.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),(_liftFlatFlags({ names: ['symlinkFollow'], size32: 1, align32: 1, intSizeBytes: 1 })),_liftFlatStringAny,(_liftFlatFlags({ names: ['create','directory','exclusive','truncate'], size32: 1, align32: 1, intSizeBytes: 1 })),(_liftFlatFlags({ names: ['read','write','fileIntegritySync','dataIntegritySync','requestedWriteSync','mutateDirectory'], size32: 1, align32: 1, intSizeBytes: 1 }))],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', (_lowerFlatOwn({
      componentIdx: 0,
      tableIdx: 6,
      lowerFn: 
      function lowerImportedOwnedHost_Descriptor(obj) {
        if (!(obj instanceof Descriptor)) {
          throw new TypeError('Resource error: Not a valid \"Descriptor\" resource.');
        }
        let handle = obj[symbolRscHandle];
        if (!handle) {
          const rep = (obj[symbolRscRep] ?? ++captureCnt6) >>> 0;
          captureTable6.set(rep, obj);
          handle = rscTableCreateOwn(handleTable6, rep);
        }
        return handle;
      }
      ,
    })), 20, 4, 4 ],
    [ 'err', _jcoLowerFn8(), 20, 4, 4 ],
    ],
    variantSize32: 20,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 5,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline94,
}), false, false, false));
let trampoline95 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 95,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline95.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),_liftFlatStringAny],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', _lowerFlatStringAny, 20, 4, 4 ],
    [ 'err', _jcoLowerFn8(), 20, 4, 4 ],
    ],
    variantSize32: 20,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 5,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline95,
}), false, false, false));
let trampoline96 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 96,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline96.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),_liftFlatStringAny],
  resultLowerFns: [_jcoLowerFn9()],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline96,
}), false, false, false));
let trampoline97 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 97,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline97.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),_liftFlatStringAny],
  resultLowerFns: [_jcoLowerFn9()],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline97,
}), false, false, false));
let trampoline98 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 98,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline98.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6))],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', (_lowerFlatRecord({ fieldMetas: [['lower', _lowerFlatU64, 8, 8 ],['upper', _lowerFlatU64, 8, 8 ],], size32: 16, align32: 8 })), 24, 8, 8 ],
    [ 'err', _jcoLowerFn8(), 24, 8, 8 ],
    ],
    variantSize32: 24,
    variantAlign32: 8,
    variantPayloadOffset32: 8,
    variantFlatCount: 5,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline98,
}), false, false, false));
let trampoline99 = new WebAssembly.Suspending(_suspendingImport(0, _lowerImport.bind(null, {
  trampolineIdx: 99,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline99.manuallyAsync,
  paramLiftFns: [(_liftFlatBorrow.bind(null, 6)),(_liftFlatFlags({ names: ['symlinkFollow'], size32: 1, align32: 1, intSizeBytes: 1 })),_liftFlatStringAny],
  resultLowerFns: [(_lowerFlatResult({
    caseMetas: [
    [ 'ok', (_lowerFlatRecord({ fieldMetas: [['lower', _lowerFlatU64, 8, 8 ],['upper', _lowerFlatU64, 8, 8 ],], size32: 16, align32: 8 })), 24, 8, 8 ],
    [ 'err', _jcoLowerFn8(), 24, 8, 8 ],
    ],
    variantSize32: 24,
    variantAlign32: 8,
    variantPayloadOffset32: 8,
    variantFlatCount: 5,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: true,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline99,
}), false, false, false));
let trampoline100 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 100,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline100.manuallyAsync,
  paramLiftFns: [],
  resultLowerFns: [(_lowerFlatList({
    elemLowerFn: (_lowerFlatTuple({ elemLowerMetas: [[_lowerFlatStringAny, 8, 4],[_lowerFlatStringAny, 8, 4],], size32: 16, align32: 4 })),
    elemSize32: 16,
    elemAlign32: 4,
    typedArray: undefined,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline100,
});
let trampoline101 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 101,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline101.manuallyAsync,
  paramLiftFns: [],
  resultLowerFns: [(_lowerFlatOption({
    caseMetas: [
    [ 'none', null, 0, 0, 0 ],
    [ 'some', (_lowerFlatOwn({
      componentIdx: 0,
      tableIdx: 4,
      lowerFn: 
      function lowerImportedOwnedHost_TerminalInput(obj) {
        if (!(obj instanceof TerminalInput)) {
          throw new TypeError('Resource error: Not a valid \"TerminalInput\" resource.');
        }
        let handle = obj[symbolRscHandle];
        if (!handle) {
          const rep = (obj[symbolRscRep] ?? ++captureCnt4) >>> 0;
          captureTable4.set(rep, obj);
          handle = rscTableCreateOwn(handleTable4, rep);
        }
        return handle;
      }
      ,
    })), 4, 4, 1],
    ],
    variantSize32: 8,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 2,
    payloadMaybeNull: false,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline101,
});
let trampoline102 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 102,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline102.manuallyAsync,
  paramLiftFns: [],
  resultLowerFns: [(_lowerFlatOption({
    caseMetas: [
    [ 'none', null, 0, 0, 0 ],
    [ 'some', (_lowerFlatOwn({
      componentIdx: 0,
      tableIdx: 5,
      lowerFn: 
      function lowerImportedOwnedHost_TerminalOutput(obj) {
        if (!(obj instanceof TerminalOutput)) {
          throw new TypeError('Resource error: Not a valid \"TerminalOutput\" resource.');
        }
        let handle = obj[symbolRscHandle];
        if (!handle) {
          const rep = (obj[symbolRscRep] ?? ++captureCnt5) >>> 0;
          captureTable5.set(rep, obj);
          handle = rscTableCreateOwn(handleTable5, rep);
        }
        return handle;
      }
      ,
    })), 4, 4, 1],
    ],
    variantSize32: 8,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 2,
    payloadMaybeNull: false,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline102,
});
let trampoline103 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 103,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline103.manuallyAsync,
  paramLiftFns: [],
  resultLowerFns: [(_lowerFlatOption({
    caseMetas: [
    [ 'none', null, 0, 0, 0 ],
    [ 'some', (_lowerFlatOwn({
      componentIdx: 0,
      tableIdx: 5,
      lowerFn: 
      function lowerImportedOwnedHost_TerminalOutput(obj) {
        if (!(obj instanceof TerminalOutput)) {
          throw new TypeError('Resource error: Not a valid \"TerminalOutput\" resource.');
        }
        let handle = obj[symbolRscHandle];
        if (!handle) {
          const rep = (obj[symbolRscRep] ?? ++captureCnt5) >>> 0;
          captureTable5.set(rep, obj);
          handle = rscTableCreateOwn(handleTable5, rep);
        }
        return handle;
      }
      ,
    })), 4, 4, 1],
    ],
    variantSize32: 8,
    variantAlign32: 4,
    variantPayloadOffset32: 4,
    variantFlatCount: 2,
    payloadMaybeNull: false,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline103,
});
let trampoline104 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 104,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline104.manuallyAsync,
  paramLiftFns: [],
  resultLowerFns: [(_lowerFlatRecord({ fieldMetas: [['seconds', _lowerFlatS64, 8, 8 ],['nanoseconds', _lowerFlatU32, 4, 4 ],], size32: 16, align32: 8 }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: undefined,
  importFn: _trampoline104,
});
let trampoline105 = _lowerImportBackwardsCompat.bind(null, {
  trampolineIdx: 105,
  componentIdx: 0,
  isAsync: false,
  isManualAsync: _trampoline105.manuallyAsync,
  paramLiftFns: [],
  resultLowerFns: [(_lowerFlatList({
    elemLowerFn: (_lowerFlatTuple({ elemLowerMetas: [[(_lowerFlatOwn({
      componentIdx: 0,
      tableIdx: 6,
      lowerFn: 
      function lowerImportedOwnedHost_Descriptor(obj) {
        if (!(obj instanceof Descriptor)) {
          throw new TypeError('Resource error: Not a valid \"Descriptor\" resource.');
        }
        let handle = obj[symbolRscHandle];
        if (!handle) {
          const rep = (obj[symbolRscRep] ?? ++captureCnt6) >>> 0;
          captureTable6.set(rep, obj);
          handle = rscTableCreateOwn(handleTable6, rep);
        }
        return handle;
      }
      ,
    })), 4, 4],[_lowerFlatStringAny, 8, 4],], size32: 12, align32: 4 })),
    elemSize32: 12,
    elemAlign32: 4,
    typedArray: undefined,
  }))],
  hasResultPointer: true,
  funcTypeIsAsync: false,
  getCallbackFn: () => null,
  getPostReturnFn: () => null,
  isCancellable: false,
  memoryIdx: 0,
  stringEncoding: 'utf8',
  getMemoryFn: () => memory0,
  getReallocFn: () => realloc0,
  importFn: _trampoline105,
});
await (async () => {
  try {
    const module0 = fetchCompressedCompile(new URL('./aws_emulator_embedded_rds.core.wasm.gz', import.meta.url));
    Promise.resolve(module0).catch(() => {});
    const module1 = fetchCompile(new URL('./aws_emulator_embedded_rds.core2.wasm', import.meta.url));
    Promise.resolve(module1).catch(() => {});
    const module2 = fetchCompile(new URL('./aws_emulator_embedded_rds.core3.wasm', import.meta.url));
    Promise.resolve(module2).catch(() => {});
    const instanceFlags0 = new WebAssembly.Global({ value: "i32", mutable: true }, 1);
    INSTANCE_FLAGS.set(0, instanceFlags0);
    let _initTask0;
    let _initTaskID0;
    let _initThreadID0;
    try {
      
      {
        const { task, taskID, threadID } = createNewCurrentImplicitThread({
          componentIdx: 0,
          isAsync: false,
          callingWasmExport: true,
          entryFnName: '<initialize>',
        });
        _initTask0= task;
        _initTaskID0= taskID;
        _initThreadID0= threadID;
        _setGlobalCurrentThreadMeta({ componentIdx: 0, taskID, threadID });
      }
      
      ({ exports: exports0 } = await instantiateCore(await module1));
      ({ exports: exports1 } = await instantiateCore(await module0, (_setGlobalCurrentThreadMeta({ componentIdx: 0, taskID: _initTaskID0, threadID: _initThreadID0 }), {
        __proto__: null,
        ["$root"]: {
          __proto__: null,
          ["[async-lower][stream-read-unit]"]: exports0["31"],
          ["[async-lower][stream-write-unit]"]: exports0["32"],
          ["[stream-cancel-read-unit]"]: trampoline32,
          ["[stream-drop-readable-unit]"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline36), true), { _jcoMaySuspend: false }),
          ["[stream-drop-writable-unit]"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline34), true), { _jcoMaySuspend: false }),
          ["[stream-new-unit]"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline30), true), { _jcoMaySuspend: false }),
          ["[subtask-cancel]"]: trampoline23,
          ["[subtask-drop]"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline38), true), { _jcoMaySuspend: false }),
          ["[waitable-join]"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline31), true), { _jcoMaySuspend: false }),
          ["[waitable-set-drop]"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline37), true), { _jcoMaySuspend: false }),
          ["[waitable-set-new]"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline33), true), { _jcoMaySuspend: false }),
          ["[waitable-set-poll]"]: exports0["30"],
          ["[waitable-set-wait]"]: exports0["33"],
        },
        ["[export]$root"]: {
          __proto__: null,
          ["[task-cancel]"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline35), true), { _jcoMaySuspend: false }),
        },
        ["[export]wasi:http/handler@0.3.2"]: {
          __proto__: null,
          ["[task-return]handle"]: exports0["0"],
        },
        ["env"]: {
          __proto__: null,
          ["__wasm_get_stack_pointer"]: contextSlotAccessor({ componentIdx: 0, slot: 0 }, 'get'),
          ["__wasm_get_tls_base"]: Object.assign(exports0["$get-tls-base"], { _jcoMaySuspend: false }),
          ["__wasm_set_stack_pointer"]: contextSlotAccessor({ componentIdx: 0, slot: 0 }, 'set'),
          ["__wasm_set_tls_base"]: Object.assign(exports0["$set-tls-base"], { _jcoMaySuspend: false }),
        },
        ["wasi:cli/environment@0.3.0"]: {
          __proto__: null,
          ["get-environment"]: exports0["56"],
        },
        ["wasi:cli/exit@0.3.0"]: {
          __proto__: null,
          ["exit"]: Object.assign(_guardTrap(0, trampoline44, false), { _jcoMaySuspend: false }),
          ["exit-with-code"]: Object.assign(_guardTrap(0, trampoline45, false), { _jcoMaySuspend: false }),
        },
        ["wasi:cli/stderr@0.3.0"]: {
          __proto__: null,
          ["write-via-stream"]: Object.assign(_guardTrap(0, trampoline47, false), { _jcoMaySuspend: false }),
        },
        ["wasi:cli/stdin@0.3.0"]: {
          __proto__: null,
          ["[async-lower][future-read-1]read-via-stream"]: exports0["36"],
          ["[future-drop-readable-1]read-via-stream"]: Object.assign(_guardTrap(0, trampoline39, true), { _jcoMaySuspend: false }),
          ["[stream-drop-readable-0]read-via-stream"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline9), true), { _jcoMaySuspend: false }),
          ["[stream-new-0]read-via-stream"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline11), true), { _jcoMaySuspend: false }),
          ["read-via-stream"]: exports0["37"],
        },
        ["wasi:cli/stdin@0.3.2"]: {
          __proto__: null,
          ["[async-lower][stream-read-0]read-via-stream"]: exports0["28"],
          ["[async-lower][stream-write-0]read-via-stream"]: exports0["29"],
          ["[stream-cancel-read-0]read-via-stream"]: trampoline7,
          ["[stream-cancel-write-0]read-via-stream"]: trampoline8,
          ["[stream-drop-readable-0]read-via-stream"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline9), true), { _jcoMaySuspend: false }),
          ["[stream-drop-writable-0]read-via-stream"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline10), true), { _jcoMaySuspend: false }),
          ["[stream-new-0]read-via-stream"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline11), true), { _jcoMaySuspend: false }),
        },
        ["wasi:cli/stdout@0.3.0"]: {
          __proto__: null,
          ["[async-lower][future-read-1]write-via-stream"]: exports0["38"],
          ["[future-drop-readable-1]write-via-stream"]: Object.assign(_guardTrap(0, trampoline39, true), { _jcoMaySuspend: false }),
          ["write-via-stream"]: Object.assign(_guardTrap(0, trampoline46, false), { _jcoMaySuspend: false }),
        },
        ["wasi:cli/terminal-input@0.3.0"]: {
          __proto__: null,
          ["[resource-drop]terminal-input"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline40), true), { _jcoMaySuspend: false }),
        },
        ["wasi:cli/terminal-output@0.3.0"]: {
          __proto__: null,
          ["[resource-drop]terminal-output"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline41), true), { _jcoMaySuspend: false }),
        },
        ["wasi:cli/terminal-stderr@0.3.0"]: {
          __proto__: null,
          ["get-terminal-stderr"]: exports0["59"],
        },
        ["wasi:cli/terminal-stdin@0.3.0"]: {
          __proto__: null,
          ["get-terminal-stdin"]: exports0["57"],
        },
        ["wasi:cli/terminal-stdout@0.3.0"]: {
          __proto__: null,
          ["get-terminal-stdout"]: exports0["58"],
        },
        ["wasi:clocks/monotonic-clock@0.3.0"]: {
          __proto__: null,
          ["[async-lower]wait-for"]: Object.assign(trampoline25, { _jcoMaySuspend: false }),
          ["[async-lower]wait-until"]: Object.assign(trampoline24, { _jcoMaySuspend: false }),
          ["now"]: Object.assign(_guardTrap(0, trampoline22, false), { _jcoMaySuspend: false }),
        },
        ["wasi:clocks/monotonic-clock@0.3.2"]: {
          __proto__: null,
          ["[async-lower]wait-for"]: Object.assign(trampoline25, { _jcoMaySuspend: false }),
          ["[async-lower]wait-until"]: Object.assign(trampoline24, { _jcoMaySuspend: false }),
          ["now"]: Object.assign(_guardTrap(0, trampoline22, false), { _jcoMaySuspend: false }),
        },
        ["wasi:clocks/system-clock@0.3.0"]: {
          __proto__: null,
          ["now"]: exports0["60"],
        },
        ["wasi:filesystem/preopens@0.3.0"]: {
          __proto__: null,
          ["get-directories"]: exports0["61"],
        },
        ["wasi:filesystem/types@0.3.0"]: {
          __proto__: null,
          ["[async-lower][future-read-1][method]descriptor.read-via-stream"]: exports0["41"],
          ["[async-lower][stream-read-0][method]descriptor.read-via-stream"]: exports0["39"],
          ["[async-lower][stream-write-0][method]descriptor.read-via-stream"]: exports0["40"],
          ["[future-drop-readable-1][method]descriptor.read-via-stream"]: Object.assign(_guardTrap(0, trampoline43, true), { _jcoMaySuspend: false }),
          ["[method]descriptor.append-via-stream"]: Object.assign(_guardTrap(0, trampoline49, false), { _jcoMaySuspend: false }),
          ["[method]descriptor.create-directory-at"]: exports0["46"],
          ["[method]descriptor.get-flags"]: exports0["43"],
          ["[method]descriptor.metadata-hash"]: exports0["54"],
          ["[method]descriptor.metadata-hash-at"]: exports0["55"],
          ["[method]descriptor.open-at"]: exports0["50"],
          ["[method]descriptor.read-via-stream"]: exports0["42"],
          ["[method]descriptor.readlink-at"]: exports0["51"],
          ["[method]descriptor.remove-directory-at"]: exports0["52"],
          ["[method]descriptor.set-size"]: exports0["44"],
          ["[method]descriptor.set-times-at"]: exports0["49"],
          ["[method]descriptor.stat"]: exports0["47"],
          ["[method]descriptor.stat-at"]: exports0["48"],
          ["[method]descriptor.sync"]: exports0["45"],
          ["[method]descriptor.unlink-file-at"]: exports0["53"],
          ["[method]descriptor.write-via-stream"]: Object.assign(_guardTrap(0, trampoline48, false), { _jcoMaySuspend: false }),
          ["[resource-drop]descriptor"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline42), true), { _jcoMaySuspend: false }),
          ["[stream-cancel-read-0][method]descriptor.read-via-stream"]: trampoline7,
          ["[stream-cancel-write-0][method]descriptor.read-via-stream"]: trampoline8,
          ["[stream-drop-readable-0][method]descriptor.read-via-stream"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline9), true), { _jcoMaySuspend: false }),
          ["[stream-drop-writable-0][method]descriptor.read-via-stream"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline10), true), { _jcoMaySuspend: false }),
          ["[stream-new-0][method]descriptor.read-via-stream"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline11), true), { _jcoMaySuspend: false }),
        },
        ["wasi:http/client@0.3.2"]: {
          __proto__: null,
          ["[async-lower]send"]: exports0["34"],
        },
        ["wasi:http/types@0.3.2"]: {
          __proto__: null,
          ["[async-lower][future-read-1][static]request.new"]: exports0["22"],
          ["[async-lower][future-read-2][static]request.new"]: exports0["24"],
          ["[async-lower][future-write-1][static]request.new"]: exports0["23"],
          ["[async-lower][future-write-2][static]request.new"]: exports0["25"],
          ["[async-lower][stream-read-0][static]request.new"]: exports0["26"],
          ["[async-lower][stream-write-0][static]request.new"]: exports0["27"],
          ["[constructor]request-options"]: Object.assign(_guardTrap(0, trampoline2, false), { _jcoMaySuspend: false }),
          ["[future-cancel-read-1][static]request.new"]: trampoline12,
          ["[future-cancel-read-2][static]request.new"]: trampoline17,
          ["[future-cancel-write-1][static]request.new"]: trampoline13,
          ["[future-cancel-write-2][static]request.new"]: trampoline18,
          ["[future-drop-readable-1][static]request.new"]: Object.assign(_guardTrap(0, trampoline14, true), { _jcoMaySuspend: false }),
          ["[future-drop-readable-2][static]request.new"]: Object.assign(_guardTrap(0, trampoline19, true), { _jcoMaySuspend: false }),
          ["[future-drop-writable-1][static]request.new"]: Object.assign(_guardTrap(0, trampoline15, true), { _jcoMaySuspend: false }),
          ["[future-drop-writable-2][static]request.new"]: Object.assign(_guardTrap(0, trampoline20, true), { _jcoMaySuspend: false }),
          ["[future-new-1][static]request.new"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline16), true), { _jcoMaySuspend: false }),
          ["[future-new-2][static]request.new"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline21), true), { _jcoMaySuspend: false }),
          ["[method]fields.copy-all"]: exports0["15"],
          ["[method]fields.get"]: exports0["14"],
          ["[method]request-options.clone"]: Object.assign(_guardTrap(0, trampoline3, false), { _jcoMaySuspend: false }),
          ["[method]request-options.set-between-bytes-timeout"]: exports0["10"],
          ["[method]request-options.set-connect-timeout"]: exports0["8"],
          ["[method]request-options.set-first-byte-timeout"]: exports0["9"],
          ["[method]request.get-authority"]: exports0["4"],
          ["[method]request.get-headers"]: Object.assign(_guardTrap(0, trampoline1, false), { _jcoMaySuspend: false }),
          ["[method]request.get-method"]: exports0["17"],
          ["[method]request.get-options"]: exports0["6"],
          ["[method]request.get-path-with-query"]: exports0["19"],
          ["[method]request.get-scheme"]: exports0["21"],
          ["[method]request.set-authority"]: exports0["5"],
          ["[method]request.set-method"]: exports0["18"],
          ["[method]request.set-path-with-query"]: exports0["20"],
          ["[method]request.set-scheme"]: exports0["3"],
          ["[method]response.get-headers"]: Object.assign(_guardTrap(0, trampoline6, false), { _jcoMaySuspend: false }),
          ["[method]response.get-status-code"]: Object.assign(_guardTrap(0, trampoline4, false), { _jcoMaySuspend: false }),
          ["[method]response.set-status-code"]: Object.assign(_guardTrap(0, trampoline5, false), { _jcoMaySuspend: false }),
          ["[resource-drop]fields"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline27), true), { _jcoMaySuspend: false }),
          ["[resource-drop]request"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline28), true), { _jcoMaySuspend: false }),
          ["[resource-drop]request-options"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline26), true), { _jcoMaySuspend: false }),
          ["[resource-drop]response"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline29), true), { _jcoMaySuspend: false }),
          ["[static]fields.from-list"]: exports0["13"],
          ["[static]request.consume-body"]: exports0["7"],
          ["[static]request.new"]: exports0["16"],
          ["[static]response.consume-body"]: exports0["12"],
          ["[static]response.new"]: exports0["11"],
          ["[stream-cancel-read-0][static]request.new"]: trampoline7,
          ["[stream-cancel-write-0][static]request.new"]: trampoline8,
          ["[stream-drop-readable-0][static]request.new"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline9), true), { _jcoMaySuspend: false }),
          ["[stream-drop-writable-0][static]request.new"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline10), true), { _jcoMaySuspend: false }),
          ["[stream-new-0][static]request.new"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline11), true), { _jcoMaySuspend: false }),
        },
        ["wasi:random/insecure-seed@0.3.0"]: {
          __proto__: null,
          ["get-insecure-seed"]: exports0["35"],
        },
        ["wasi:random/random@0.3.0"]: {
          __proto__: null,
          ["get-random-bytes"]: exports0["1"],
          ["get-random-u64"]: Object.assign(_guardTrap(0, trampoline0, false), { _jcoMaySuspend: false }),
        },
      })));
      memory0 = exports1.memory;
      realloc0 = guardCannotLeave(0, (oldPtr, oldSize, align, newSize) => exports0["2"](oldPtr, oldSize, align, newSize) >>> 0, true);
      
      let hasJspi= false;
      try {
        hasJspi= typeof WebAssembly !== 'undefined' && typeof WebAssembly.promising === 'function';
      } catch {}
      
      
      realloc0Async = realloc0;
      if (hasJspi) {
        try {
          const realloc0Promising = guardCannotLeave(0, WebAssembly.promising(exports0["2"]), true);
          realloc0Async = async (oldPtr, oldSize, align, newSize) => (await realloc0Promising(oldPtr, oldSize, align, newSize)) >>> 0;
        } catch(err) {}
      }
      
      ({ exports: exports2 } = await instantiateCore(await module2, (_setGlobalCurrentThreadMeta({ componentIdx: 0, taskID: _initTaskID0, threadID: _initThreadID0 }), {
        __proto__: null,
        ["actual"]: {
          __proto__: null,
          ["0"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline50), true), { _jcoMaySuspend: false }),
          ["1"]: Object.assign(_guardTrap(0, trampoline51, false), { _jcoMaySuspend: false }),
          ["10"]: Object.assign(_guardTrap(0, trampoline59, false), { _jcoMaySuspend: false }),
          ["11"]: Object.assign(_guardTrap(0, trampoline60, false), { _jcoMaySuspend: false }),
          ["12"]: Object.assign(_guardTrap(0, trampoline61, false), { _jcoMaySuspend: false }),
          ["13"]: Object.assign(_guardTrap(0, trampoline62, false), { _jcoMaySuspend: false }),
          ["14"]: Object.assign(_guardTrap(0, trampoline63, false), { _jcoMaySuspend: false }),
          ["15"]: Object.assign(_guardTrap(0, trampoline64, false), { _jcoMaySuspend: false }),
          ["16"]: Object.assign(_guardTrap(0, trampoline65, false), { _jcoMaySuspend: false }),
          ["17"]: Object.assign(_guardTrap(0, trampoline66, false), { _jcoMaySuspend: false }),
          ["18"]: Object.assign(_guardTrap(0, trampoline67, false), { _jcoMaySuspend: false }),
          ["19"]: Object.assign(_guardTrap(0, trampoline68, false), { _jcoMaySuspend: false }),
          ["2"]: Object.assign(exports1.cabi_realloc, { _jcoMaySuspend: false }),
          ["20"]: Object.assign(_guardTrap(0, trampoline69, false), { _jcoMaySuspend: false }),
          ["21"]: Object.assign(_guardTrap(0, trampoline70, false), { _jcoMaySuspend: false }),
          ["22"]: Object.assign(_guardTrap(0, trampoline71, true), { _jcoMaySuspend: false }),
          ["23"]: Object.assign(_guardTrap(0, trampoline72, true), { _jcoMaySuspend: false }),
          ["24"]: Object.assign(_guardTrap(0, trampoline73, true), { _jcoMaySuspend: false }),
          ["25"]: Object.assign(_guardTrap(0, trampoline74, true), { _jcoMaySuspend: false }),
          ["26"]: Object.assign(_guardTrap(0, trampoline75, true), { _jcoMaySuspend: false }),
          ["27"]: Object.assign(_guardTrap(0, trampoline76, true), { _jcoMaySuspend: false }),
          ["28"]: Object.assign(_guardTrap(0, trampoline75, true), { _jcoMaySuspend: false }),
          ["29"]: Object.assign(_guardTrap(0, trampoline76, true), { _jcoMaySuspend: false }),
          ["3"]: Object.assign(_guardTrap(0, trampoline52, false), { _jcoMaySuspend: false }),
          ["30"]: Object.assign(_guardTrap(0, _guardMayLeave(0, trampoline77), true), { _jcoMaySuspend: false }),
          ["31"]: Object.assign(_guardTrap(0, trampoline78, true), { _jcoMaySuspend: false }),
          ["32"]: Object.assign(_guardTrap(0, trampoline79, true), { _jcoMaySuspend: false }),
          ["33"]: trampoline80,
          ["34"]: Object.assign(trampoline81, { _jcoMaySuspend: false }),
          ["35"]: Object.assign(_guardTrap(0, trampoline82, false), { _jcoMaySuspend: false }),
          ["36"]: Object.assign(_guardTrap(0, trampoline83, true), { _jcoMaySuspend: false }),
          ["37"]: Object.assign(_guardTrap(0, trampoline84, false), { _jcoMaySuspend: false }),
          ["38"]: Object.assign(_guardTrap(0, trampoline83, true), { _jcoMaySuspend: false }),
          ["39"]: Object.assign(_guardTrap(0, trampoline75, true), { _jcoMaySuspend: false }),
          ["4"]: Object.assign(_guardTrap(0, trampoline53, false), { _jcoMaySuspend: false }),
          ["40"]: Object.assign(_guardTrap(0, trampoline76, true), { _jcoMaySuspend: false }),
          ["41"]: Object.assign(_guardTrap(0, trampoline85, true), { _jcoMaySuspend: false }),
          ["42"]: Object.assign(_guardTrap(0, trampoline86, false), { _jcoMaySuspend: false }),
          ["43"]: trampoline87,
          ["44"]: trampoline88,
          ["45"]: trampoline89,
          ["46"]: trampoline90,
          ["47"]: trampoline91,
          ["48"]: trampoline92,
          ["49"]: trampoline93,
          ["5"]: Object.assign(_guardTrap(0, trampoline54, false), { _jcoMaySuspend: false }),
          ["50"]: trampoline94,
          ["51"]: trampoline95,
          ["52"]: trampoline96,
          ["53"]: trampoline97,
          ["54"]: trampoline98,
          ["55"]: trampoline99,
          ["56"]: Object.assign(_guardTrap(0, trampoline100, false), { _jcoMaySuspend: false }),
          ["57"]: Object.assign(_guardTrap(0, trampoline101, false), { _jcoMaySuspend: false }),
          ["58"]: Object.assign(_guardTrap(0, trampoline102, false), { _jcoMaySuspend: false }),
          ["59"]: Object.assign(_guardTrap(0, trampoline103, false), { _jcoMaySuspend: false }),
          ["6"]: Object.assign(_guardTrap(0, trampoline55, false), { _jcoMaySuspend: false }),
          ["60"]: Object.assign(_guardTrap(0, trampoline104, false), { _jcoMaySuspend: false }),
          ["61"]: Object.assign(_guardTrap(0, trampoline105, false), { _jcoMaySuspend: false }),
          ["7"]: Object.assign(_guardTrap(0, trampoline56, false), { _jcoMaySuspend: false }),
          ["8"]: Object.assign(_guardTrap(0, trampoline57, false), { _jcoMaySuspend: false }),
          ["9"]: Object.assign(_guardTrap(0, trampoline58, false), { _jcoMaySuspend: false }),
        },
        ["main"]: {
          __proto__: null,
          ["[async-lift]wasi:http/handler@0.3.2#handle"]: exports1["[async-lift]wasi:http/handler@0.3.2#handle"],
          ["[callback][async-lift]wasi:http/handler@0.3.2#handle"]: exports1["[callback][async-lift]wasi:http/handler@0.3.2#handle"],
          ["__wasm_task_hook"]: exports1.__wasm_task_hook,
          ["_initialize"]: Object.assign(exports1._initialize, { _jcoMaySuspend: false }),
          ["cabi_realloc"]: Object.assign(exports1.cabi_realloc, { _jcoMaySuspend: false }),
        },
        ["shim"]: {
          __proto__: null,
          ["$imports"]: exports0.$imports,
        },
      })));
      
      callback_0 = WebAssembly.promising(exports2.hook1);
      callback_0.fnName = "exports2.hook1";
      
      registerGlobalMemoryForComponent({
        componentIdx: 0,
        memoryIdx: 0,
        memory: memory0,
      });
      registerGlobalMemoryForComponent({
        componentIdx: 0,
        memoryIdx: 0,
        memory: memory0,
      });
      registerGlobalMemoryForComponent({
        componentIdx: 0,
        memoryIdx: 0,
        memory: memory0,
      });
      registerGlobalMemoryForComponent({
        componentIdx: 0,
        memoryIdx: 0,
        memory: memory0,
      });
    } finally {
      
      _clearCurrentTask({ componentIdx: 0, taskID: _initTaskID0, threadID: _initThreadID0});
      // Initialization is finished: retire its task and release the
      // implicit thread's instance-scoped index for the first call.
      if (_initTask0) {
        _initTask0.resolve([]);
        _initTask0.exit({ skipExclusiveLockCheck: true });
      }
      
    }
    exports2Hook0 = WebAssembly.promising(exports2.hook0);
  } catch (e) {
    if (typeof WebAssembly !== 'undefined' && typeof WebAssembly.SuspendError === 'function' && e instanceof WebAssembly.SuspendError) {
      throw new WebAssembly.RuntimeError('cannot block a synchronous task before returning');
    }
    throw e;
  }
})();const handler032 = {
  handle: handle,
  
};

export { handler032 as handler,  }
export const _util = {
  stop: _stopInstance, whenIdle: _whenIdle,
  
  Future: class Future {
    #value;
    #hidden = 0;
    constructor(value) {
      this.#value = value;
    }
    get then() {
      if (this.#hidden !== 0) {
        return undefined;
      }
      return (resolve) => {
        if (this.#value instanceof Future) {
          this.#value.resolveAsValue(resolve);
        } else {
          resolve(this.#value);
        }
      };
    }
    resolveAsValue(resolve) {
      this.#hidden++;
      try {
        resolve(this);
      } finally {
        this.#hidden--;
      }
    }
  },
  
}

