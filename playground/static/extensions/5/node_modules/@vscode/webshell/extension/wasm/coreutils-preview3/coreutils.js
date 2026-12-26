"use components";
const $cm$RESOURCE_TABLE_FLAG = 1 << 30;
function $cm$checkedEntryValue(context, table, handle, scope) {
	let value = table[handle * 2 + 1];
	if (value === void 0 || scope & 1073741824) {
		let owner = table._resourcePeers?.find((peer) => peer[handle * 2 + 1] !== void 0 && !(peer[handle * 2] & 1073741824));
		if (owner) throw new context.RuntimeError(`handle index ${handle} used with the wrong type, expected ${table._resourceKind} but found a different ${owner._resourceKind}`);
		throw new context.RuntimeError(`unknown handle index ${handle >>> 0}`);
	}
	return value;
}
function $cm$promiseWithResolvers() {
	if (Promise.withResolvers) return Promise.withResolvers();
	let resolve;
	let reject;
	return {
		promise: new Promise((res, rej) => {
			resolve = res;
			reject = rej;
		}),
		resolve,
		reject
	};
}
function $cm$isPromiseLike(value) {
	return value !== null && (typeof value == "object" || typeof value == "function") && typeof value.then == "function";
}
const $cm$initializeTaskRegisters = () => ({});
function $cm$registerSlot(componentIdx) {
	return componentIdx === -1 ? "host" : componentIdx;
}
function $cm$validate(args) {
	if (!args) throw TypeError("args missing");
	if (args.taskID === void 0) throw TypeError("missing task ID");
	if (args.threadID === void 0) throw TypeError("missing thread ID");
	if (args.componentIdx === void 0) throw TypeError("missing component idx");
}
function $cm$readTaskRegister(registers, componentIdx) {
	return (componentIdx == null ? registers.current : registers[$cm$registerSlot(componentIdx)]) ?? void 0;
}
const $cm$getCurrentTaskMeta = (registers, componentIdx) => {
	let value = $cm$readTaskRegister(registers, componentIdx);
	return value === void 0 ? void 0 : { ...value };
};
const $cm$setCurrentTaskMeta = (registers, args) => {
	$cm$validate(args);
	let { taskID, threadID, componentIdx } = args;
	return registers.current = registers[$cm$registerSlot(componentIdx)] = {
		taskID,
		threadID,
		componentIdx
	};
};
function $cm$withCurrentTaskMeta(registers, args) {
	$cm$validate(args);
	if (!args.fn) throw TypeError("missing fn");
	let { taskID, threadID, componentIdx, fn } = args;
	let previous = registers[$cm$registerSlot(componentIdx)] ?? null;
	let previousCurrent = registers.current ?? null;
	try {
		registers.current = registers[$cm$registerSlot(componentIdx)] = {
			taskID,
			threadID,
			componentIdx
		};
		return fn();
	} catch (error) {
		throw error;
	} finally {
		registers[$cm$registerSlot(componentIdx)] = previous;
		registers.current = previousCurrent;
	}
}
function $cm$withCurrentTaskMetaAsync(registers, args) {
	$cm$validate(args);
	if (!args.fn) throw TypeError("missing fn");
	let { taskID, threadID, componentIdx, fn } = args;
	let previous = registers[$cm$registerSlot(componentIdx)] ?? null;
	let previousCurrent = registers.current ?? null;
	let result;
	try {
		registers.current = registers[$cm$registerSlot(componentIdx)] = {
			taskID,
			threadID,
			componentIdx
		};
		result = fn();
	} catch (error) {
		registers[$cm$registerSlot(componentIdx)] = previous;
		registers.current = previousCurrent;
		throw error;
	}
	if (!$cm$isPromiseLike(result)) {
		registers[$cm$registerSlot(componentIdx)] = previous;
		registers.current = previousCurrent;
		return result;
	}
	return (async () => {
		try {
			return await result;
		} catch (error) {
			throw error;
		} finally {
			registers[$cm$registerSlot(componentIdx)]?.threadID === threadID && registers[$cm$registerSlot(componentIdx)]?.taskID === taskID && (registers[$cm$registerSlot(componentIdx)] = null);
			registers.current?.threadID === threadID && registers.current?.taskID === taskID && (registers.current = null);
		}
	})();
}
const $cm$clearCurrentTaskMeta = async (registers, args) => {
	$cm$validate(args);
	let { taskID, threadID, componentIdx } = args;
	let meta = registers[$cm$registerSlot(componentIdx)];
	if (!meta) throw Error(`missing current thread meta for component idx [${componentIdx}]`);
	if (meta.threadID !== threadID) throw Error(`thread ID [${meta.threadID}] != requested ID [${threadID}]`);
	if (meta.taskID !== taskID) throw Error(`task ID [${meta.taskID}] != requested ID [${taskID}]`);
	if (meta.componentIdx !== componentIdx) throw Error(`component idx [${meta.componentIdx}] != requested idx [${componentIdx}]`);
	registers[$cm$registerSlot(componentIdx)] = null;
	registers.current?.threadID === threadID && registers.current?.taskID === taskID && (registers.current = null);
};
let $cm$cursorKey;
function $cm$getParams() {
	let cursor = $cm$cursorFor(this);
	if (cursor.offset !== 0) {
		cursor.values = cursor.values.slice(cursor.offset);
		cursor.offset = 0;
	}
	cursor.exposed = !0;
	return cursor.values;
}
function $cm$setParams(values) {
	let cursor = $cm$cursorFor(this);
	cursor.values = values;
	cursor.offset = 0;
	cursor.exposed = !0;
}
function $cm$initializeParams(context, values) {
	$cm$cursorKey ??= Symbol("jco flat parameter cursor");
	Object.defineProperty(context, $cm$cursorKey, { value: {
		values,
		offset: 0,
		exposed: !0
	} });
	Object.defineProperty(context, "params", {
		get: $cm$getParams,
		set: $cm$setParams,
		enumerable: !0,
		configurable: !0
	});
}
function $cm$cursorFor(context) {
	return $cm$cursorKey ? context[$cm$cursorKey] : void 0;
}
function $cm$remainingParams(context) {
	let cursor = $cm$cursorFor(context);
	return cursor ? cursor.values.length - cursor.offset : context.params.length;
}
function $cm$readParam(context, index) {
	let cursor = $cm$cursorFor(context);
	return cursor ? cursor.values[cursor.offset + index] : context.params[index];
}
function $cm$copyParams(context, count) {
	let cursor = $cm$cursorFor(context);
	return cursor ? cursor.values.slice(cursor.offset, cursor.offset + count) : context.params.slice(0, count);
}
function $cm$consumeParams(context, count) {
	let cursor = $cm$cursorFor(context);
	if (!cursor) context.params = context.params.slice(count);
	else if (cursor.exposed) {
		cursor.values = cursor.values.slice(cursor.offset + count);
		cursor.offset = 0;
		cursor.exposed = !1;
	} else cursor.offset = Math.min(cursor.values.length, cursor.offset + count);
}
function $cm$takeParam(context, error) {
	let cursor = $cm$cursorFor(context);
	if (!cursor) {
		if (context.params.length === 0) throw Error(error);
		let value = context.params[0];
		context.params = context.params.slice(1);
		return value;
	}
	if (cursor.offset === cursor.values.length) throw Error(error);
	let value = cursor.values[cursor.offset];
	if (cursor.exposed) {
		cursor.values = cursor.values.slice(cursor.offset + 1);
		cursor.offset = 0;
		cursor.exposed = !1;
	} else cursor.offset++;
	return value;
}
function $cm$hasParamCursor(context) {
	return $cm$cursorFor(context) !== void 0;
}
function $cm$createLowerContext(options, useCursor = (options.params?.length ?? 0) >= 64) {
	let context = {
		componentIdx: options.componentIdx,
		vals: options.vals,
		memory: options.memory,
		memoryView: void 0,
		useDirectParams: options.useDirectParams,
		stringEncoding: options.stringEncoding,
		storagePtr: options.storagePtr,
		storageLen: options.storageLen,
		realloc: options.realloc,
		lowerResource: options.lowerResource
	};
	useCursor ? $cm$initializeParams(context, options.params) : context.params = options.params;
	return context;
}
function $cm$createBufferContext(options) {
	return {
		componentIdx: options.componentIdx,
		memory: options.memory,
		memoryView: void 0,
		storagePtr: options.storagePtr,
		stringEncoding: options.stringEncoding,
		realloc: options.realloc,
		getReallocFn: options.getReallocFn,
		vals: options.vals,
		liftResource: options.liftResource,
		lowerResource: options.lowerResource
	};
}
let $cm$scalarLifts;
function $cm$registerScalarLift(lift, direct, memory) {
	$cm$scalarLifts ??= new WeakMap();
	$cm$scalarLifts.set(lift, {
		direct,
		memory
	});
	return !0;
}
function $cm$scalarLiftValue(lift, direct) {
	let scalar = $cm$scalarLifts?.get(lift);
	return direct ? scalar?.direct : scalar?.memory;
}
function $cm$withConstructorStatics(constructor, statics) {
	Object.defineProperties(constructor, statics);
	return constructor;
}
function $cm$onNextMacrotask(callback) {
	if (typeof MessageChannel == "function") {
		let channel = new MessageChannel();
		let cancelled = !1;
		channel.port1.onmessage = () => {
			channel.port1.close();
			cancelled || callback();
		};
		channel.port2.postMessage(null);
		return () => {
			cancelled = !0;
			channel.port1.close();
		};
	}
	let handle = setTimeout(callback, 0);
	return () => clearTimeout(handle);
}
function $cm$yieldToHost() {
	return new Promise((resolve) => {
		$cm$onNextMacrotask(resolve);
	});
}
const $cm$reportTrap = (context, err) => {
	let { storeTrap, RuntimeError } = context;
	if (storeTrap.onTrap === null || storeTrap.stopped) return;
	if (!(err instanceof RuntimeError) || storeTrap.trapsReported.has(err)) return;
	storeTrap.trapsReported.add(err);
	let trap = $cm$normalizeCoreTrap(context.normalization, err);
	try {
		storeTrap.onTrap(trap);
	} catch (e) {
		queueMicrotask(() => {
			throw e;
		});
	}
};
function $cm$isIdle(context) {
	if (context.storeTrap.error !== null) return !0;
	for (let [componentIdx, metas] of context.tasks) if (componentIdx !== -1 && metas.length > 0) return !1;
	return !0;
}
const $cm$checkIdle = (context) => {
	context.checkCalls?.();
	let { idleWaiters } = context.storeAsyncState;
	if (idleWaiters.size === 0 || !$cm$isIdle(context)) return;
	let waiters = [...idleWaiters];
	idleWaiters.clear();
	for (let resolve of waiters) resolve();
};
const $cm$whenIdle = (context) => {
	if ($cm$isIdle(context)) return Promise.resolve();
	return new Promise((resolve) => {
		context.storeAsyncState.idleWaiters.add(resolve);
	});
};
const $cm$stopInstance = (context) => {
	let { storeTrap, storeAsyncState, asyncState, symbolDispose } = context;
	if (storeTrap.stopped) return;
	storeTrap.stopped = !0;
	let err = new context.RuntimeError("component instance has been stopped");
	storeTrap.error ??= err;
	clearTimeout(storeAsyncState.deadlockCheck);
	storeAsyncState.deadlockCheck = null;
	for (let state of asyncState.values()) state.markTrapped(err);
	for (let reject of storeTrap.stopWaiters) reject(err);
	storeTrap.stopWaiters.clear();
	let pending = [...context.tasks.values()].flat().map((meta) => meta.task);
	for (let task of pending) task.stop(err);
	for (let state of asyncState.values()) state.stop();
	let errors = [];
	for (let channels of context.channels) for (let i = 2, data = channels.data(); i < data.length; i += 2) {
		let channel = data[i];
		if (channel === void 0 || channel === context.RepTable.FREE) continue;
		try {
			channel.onInstanceStop?.();
		} catch (e) {
			errors.push(e);
		}
	}
	let resources = new Set();
	for (let { handles, captures } of storeTrap.resourceTables) for (let i = 2; i < handles.length; i += 2) {
		if ((handles[i] & $cm$tableFlag) !== 0 || !(handles[i + 1] >= $cm$tableOwn)) continue;
		let resource = captures.get(handles[i + 1] - $cm$tableOwn);
		resource !== void 0 && resources.add(resource);
	}
	for (let { captures } of storeTrap.resourceTables) captures.clear();
	storeTrap.resourceTables.length = 0;
	for (let resource of resources) {
		if (storeTrap.disposed.has(resource)) continue;
		try {
			resource[symbolDispose]?.();
		} catch (error) {
			errors.push(error);
		}
	}
	if (errors.length) throw AggregateError(errors, "failed to dispose stopped instance resources");
};
const $cm$initializeInstanceFlags = () => new Map();
const $cm$initializeStoreTrap = (onTrap = null) => ({
	error: null,
	stopped: !1,
	resourceTables: [],
	stopWaiters: new Set(),
	disposed: new WeakSet(),
	onTrap,
	trapsReported: new WeakSet()
});
const $cm$initializeStoreAsyncState = () => ({
	deadlockCheck: null,
	pendingHostOperations: 0,
	hostOperationsByComponent: null,
	hostWakeupScheduled: !1,
	idleWaiters: new Set(),
	syncCalls: [],
	heldResumptions: []
});
const $cm$initializeComponentAsyncStates = () => new Map();
const $cm$initializeCoreTrapMessages = (messages) => new Map(Object.entries(messages));
function $cm$normalizeCoreTrap(context, err) {
	let { RuntimeError, messages: trapMessages } = context;
	if (!(err instanceof RuntimeError)) return err;
	let message = trapMessages.get(err.message);
	message !== void 0 && (err.message = message);
	return err;
}
function $cm$describeTask(task) {
	return {
		taskID: task.id(),
		componentIdx: task.componentIdx(),
		state: task.taskState(),
		rootTaskID: task.getRootTask().id()
	};
}
function $cm$attachDeadlockDetail(err, pendingHostOperations, suspendedTasks, exitedTasks, unresolvedRoots) {
	err.deadlockDetail = {
		pendingHostOperations,
		suspendedTasks: [...suspendedTasks].map($cm$describeTask),
		exitedTasks: [...exitedTasks].map($cm$describeTask),
		unresolvedRootTaskIDs: [...unresolvedRoots].map((root) => root.id())
	};
}
function $cm$checkForDeadlock(context) {
	let { storeAsyncState, storeTrap, asyncState } = context;
	if (storeAsyncState.deadlockCheck !== null || storeTrap.error !== null) return;
	storeAsyncState.deadlockCheck = setTimeout(() => {
		storeAsyncState.deadlockCheck = null;
		if (storeTrap.error !== null) return;
		if ($cm$currentSyncCall(storeAsyncState) !== void 0) {
			$cm$checkSyncCallBlocked(context);
			return;
		}
		if (storeAsyncState.pendingHostOperations > 0) return;
		for (let state of asyncState.values()) if (state.hasPendingSchedulerWork()) {
			state.runTickLoop();
			return;
		}
		$cm$trapBlockedStore(context, void 0);
	}, 0);
}
function $cm$currentSyncCall(storeAsyncState) {
	let call = storeAsyncState.syncCalls.at(-1);
	if (call === void 0 || call.task.isResolvedState() || call.task.isRejected()) return;
	return call;
}
function $cm$checkSyncCallBlocked(context) {
	let { storeAsyncState, storeTrap, asyncState } = context;
	if (storeTrap.error !== null || storeTrap.stopped) return !1;
	let call = $cm$currentSyncCall(storeAsyncState);
	if (call === void 0) return !1;
	let hostOperations = storeAsyncState.hostOperationsByComponent;
	if (hostOperations?.has(call.componentIdx) || hostOperations?.has(-1)) return !1;
	for (let state of asyncState.values()) {
		if (state.componentIdx() === call.componentIdx && state.hasSyncCallCandidate()) return !1;
		if (state.hasRunningStackWithin(call)) return !1;
	}
	$cm$trapBlockedStore(context, call);
	return !0;
}
function $cm$trapBlockedStore(context, syncCall) {
	let { RuntimeError, storeAsyncState, storeTrap, asyncState } = context;
	let suspendedTasks = new Set();
	for (let state of asyncState.values()) for (let meta of state.suspendedTaskMetas()) suspendedTasks.add(meta.task);
	let unresolvedRoots = new Set();
	for (let task of suspendedTasks) {
		let root = task.getRootTask();
		root.isResolvedState() || unresolvedRoots.add(root);
	}
	let exitedTasks = new Set();
	for (let state of asyncState.values()) for (let task of state.unresolvedExitedTasks()) {
		exitedTasks.add(task);
		unresolvedRoots.add(task.getRootTask());
	}
	syncCall !== void 0 && unresolvedRoots.add(syncCall.task.getRootTask());
	if (unresolvedRoots.size === 0) return;
	let err = new RuntimeError(syncCall === void 0 ? "wasm trap: deadlock detected: event loop cannot make further progress" : "cannot block a synchronous task before returning");
	$cm$attachDeadlockDetail(err, storeAsyncState.pendingHostOperations, suspendedTasks, exitedTasks, unresolvedRoots);
	storeTrap.error = err;
	for (let root of unresolvedRoots) {
		root.setErrored(err);
		root.reject(err);
	}
	for (let task of [...suspendedTasks, ...exitedTasks]) if (!task.isResolvedState() && unresolvedRoots.has(task.getRootTask())) {
		task.setErrored(err);
		task.reject(err);
	}
	for (let state of asyncState.values()) state.markTrapped(err);
	for (let state of asyncState.values()) {
		state.abandonLockWaiters();
		state.abandonEntrySlotWaiters();
	}
	for (let state of asyncState.values()) state.runTickLoop();
}
function $cm$isWithinSyncCall(task, call) {
	let current = task;
	for (;;) {
		if (current === call.task || current.componentIdx() === call.componentIdx) return !0;
		let subtask = current.getParentSubtask();
		if (!subtask || subtask.isAsync) return !1;
		current = subtask.getParentTask();
	}
}
function $cm$trackHostOperation(context, operation, componentIdx) {
	let { storeAsyncState, asyncState, symbolDispose, storeTrap } = context;
	if (storeTrap.stopped) throw storeTrap.error;
	let result = operation();
	if (!$cm$isPromiseLike(result)) {
		if (storeTrap.stopped) throw storeTrap.error;
		return result;
	}
	return $cm$trackHostPromise(context, result, storeTrap, storeAsyncState, asyncState, symbolDispose, componentIdx);
}
function $cm$trackHostPromise(context, result, storeTrap, storeAsyncState, asyncState, symbolDispose, componentIdx) {
	storeAsyncState.pendingHostOperations++;
	let owner = componentIdx ?? -1;
	let byComponent = storeAsyncState.hostOperationsByComponent ??= new Map();
	byComponent.set(owner, (byComponent.get(owner) ?? 0) + 1);
	let rejectStopped;
	let stopped = new Promise((_, reject) => {
		rejectStopped = reject;
	});
	storeTrap.stopWaiters.add(rejectStopped);
	storeTrap.stopped && rejectStopped(storeTrap.error);
	let tracked = Promise.race([result, stopped]).finally(() => {
		storeTrap.stopWaiters.delete(rejectStopped);
		storeAsyncState.pendingHostOperations--;
		let remaining = (byComponent.get(owner) ?? 0) - 1;
		remaining > 0 ? byComponent.set(owner, remaining) : byComponent.delete(owner);
		if (storeAsyncState.pendingHostOperations < 0) throw Error("negative pending host operation count");
		if (!storeAsyncState.hostWakeupScheduled) {
			storeAsyncState.hostWakeupScheduled = !0;
			queueMicrotask(() => {
				storeAsyncState.hostWakeupScheduled = !1;
				if (storeTrap.stopped) return;
				for (let state of asyncState.values()) state.runTickLoop();
				$cm$checkForDeadlock(context);
			});
		}
	});
	for (let sym of [Symbol.asyncDispose, symbolDispose]) typeof sym == "symbol" && typeof result[sym] == "function" && (tracked[sym] = () => result[sym]());
	return tracked;
}
function $cm$checkMayLeave(context, componentIdx) {
	let { RuntimeError, instanceFlags } = context;
	if (instanceFlags.get(componentIdx)?.value !== 1) throw new RuntimeError("cannot leave component instance");
}
function $cm$guardMayLeave(context, componentIdx, fn) {
	return function(...args) {
		$cm$checkMayLeave(context, componentIdx);
		return fn.apply(this, args);
	};
}
function $cm$recordTrap(context, componentIdx, err, convertsRangeErrors = !1) {
	let { RuntimeError, registers: currentTaskMeta } = context;
	convertsRangeErrors && err instanceof RangeError && (err = new RuntimeError("out of bounds memory access"));
	if (err instanceof RuntimeError) {
		let idx = componentIdx ?? currentTaskMeta.current?.componentIdx;
		idx != null && $cm$getOrCreateAsyncState(context.lookup, idx).markTrapped(err);
	}
	return err;
}
function $cm$guardTrap(context, componentIdx, fn, convertsRangeErrors = !1) {
	return function(...args) {
		try {
			return fn.apply(this, args);
		} catch (err) {
			throw $cm$recordTrap(context, componentIdx, err, convertsRangeErrors);
		}
	};
}
function $cm$getOrCreateAsyncState(context, componentIdx) {
	let { asyncState, ComponentAsyncState } = context;
	let state = asyncState.get(componentIdx);
	if (state === void 0 && !asyncState.has(componentIdx)) {
		state = new ComponentAsyncState({ componentIdx });
		asyncState.set(componentIdx, state);
	}
	return state;
}
const $cm$TICK_DONE = "done";
const $cm$TICK_RESUMED = "resumed";
const $cm$TICK_IDLE = "idle";
function $cm$afterDelay(callback, ms) {
	let handle = setTimeout(callback, ms);
	return () => clearTimeout(handle);
}
function $cm$defineComponentAsyncState() {
	return class ComponentAsyncState {
		#$16;
		static EVENT_HANDLER_EVENTS = ["backpressure-change"];
		static TickResult = {
			DONE: $cm$TICK_DONE,
			RESUMED: $cm$TICK_RESUMED,
			IDLE: $cm$TICK_IDLE
		};
		#$15;
		#$b = !1;
		#$8d;
		#$4f = null;
		#$50 = [];
		#$56 = 0;
		#$21 = null;
		#$24 = [];
		#$23 = null;
		#$4e = !1;
		#$62 = 0;
		#$8b = new Map();
		#$96 = new Set();
		#$26 = null;
		#$95 = !1;
		#$94 = null;
		#$3 = 0;
		#$4 = 0n;
		#$31 = [];
		#$54 = 0n;
		#$92 = null;
		#$57;
		#$51 = !0;
		handles;
		subtasks;
		threads;
		constructor(context, args) {
			this.#$16 = context;
			this.#$15 = args.componentIdx;
			this.handles = new this.#$16.RepTable({
				target: `component [${this.#$15}] handles (waitable objects)`,
				space: $cm$getHandleIndexSpace(this.#$16.indexSpaces, this.#$15)
			});
			this.subtasks = new this.#$16.RepTable({ target: `component [${this.#$15}] subtasks` });
			this.threads = new this.#$16.RepTable({ target: `component [${this.#$15}] threads` });
		}
		componentIdx() {
			return this.#$15;
		}
		get mayLeave() {
			let flags = this.#$16.instanceFlags.get(this.#$15);
			return flags === void 0 ? this.#$51 : flags.value === 1;
		}
		set mayLeave(value) {
			if (typeof value != "boolean") throw TypeError("mayLeave must be a boolean");
			this.#$51 = value;
			let flags = this.#$16.instanceFlags.get(this.#$15);
			flags !== void 0 && (flags.value = +!!value);
		}
		errored() {
			return this.#$26 !== null;
		}
		setErrored(err) {
			if (this.#$26) return;
			err ||= Object.assign(Error("error elswehere (see other component instance error)"), { componentIdx: this.#$15 });
			this.#$26 = err;
		}
		markTrapped(err) {
			if (!(err instanceof this.#$16.RuntimeError)) return !1;
			let trap = $cm$normalizeCoreTrap(this.#$16.normalization, err);
			this.#$95 = !0;
			this.#$94 === null && (this.#$94 = trap);
			this.#$16.storeTrap.error === null && (this.#$16.storeTrap.error = trap);
			this.#$16.reportTrap?.(trap);
			this.#$16.checkIdle?.();
			return !0;
		}
		isTrapped() {
			return this.#$95;
		}
		throwIfInterrupted() {
			if (this.#$16.storeTrap.stopped) throw this.#$16.storeTrap.error;
			if (this.#$95) throw this.#$94 ?? new this.#$16.RuntimeError(this.#$16.cannotEnter);
		}
		throwIfTrapped() {
			if (this.#$16.storeTrap.stopped) throw this.#$16.storeTrap.error;
			if (this.#$95) throw new this.#$16.RuntimeError(this.#$16.cannotEnter);
		}
		callingSyncImport(val) {
			if (val === void 0) return this.#$b;
			if (typeof val != "boolean") throw TypeError("invalid setting for async import");
			let prev = this.#$b;
			this.#$b = val;
			prev === !0 && this.#$b === !1 && this.#notifySyncImportEnd();
		}
		#notifySyncImportEnd() {
			let existing = this.#$8d;
			this.#$8d = void 0;
			existing?.resolve();
		}
		async waitForSyncImportCallEnd() {
			await (this.#$8d ??= $cm$promiseWithResolvers()).promise;
		}
		setBackpressure(v) {
			this.#$3 = v;
			for (let handler of this.#$31.filter((handler) => handler.event === "backpressure-change")) handler.fn(v);
			return this.#$3;
		}
		getBackpressure() {
			return this.#$3;
		}
		incrementBackpressure() {
			let current = this.#$3;
			if (current < 0 || current > 2 ** 16) throw Error(`invalid current backpressure value [${current}]`);
			let newValue = this.getBackpressure() + 1;
			if (newValue >= 2 ** 16) throw new this.#$16.RuntimeError("backpressure counter overflow");
			return this.setBackpressure(newValue);
		}
		decrementBackpressure() {
			let current = this.#$3;
			if (current < 0 || current > 2 ** 16) throw Error(`invalid current backpressure value [${current}]`);
			let newValue = current - 1;
			if (newValue < 0) throw new this.#$16.RuntimeError("backpressure counter underflow");
			return this.setBackpressure(newValue);
		}
		hasBackpressure() {
			return this.#$3 > 0;
		}
		waitForBackpressure() {
			if (!this.hasBackpressure()) return Promise.resolve(null);
			this.addBackpressureWaiter();
			return new Promise((resolve) => {
				let pending = !0;
				let handlerID = this.registerHandler({
					event: "backpressure-change",
					fn: (bp) => {
						if (bp !== 0 || !pending) return;
						pending = !1;
						this.removeHandler({
							event: "backpressure-change",
							handlerID
						});
						this.removeBackpressureWaiter();
						resolve(null);
					}
				});
			});
		}
		registerHandler(args) {
			let { event, fn } = args;
			if (!event) throw Error("missing handler event");
			if (!fn) throw Error("missing handler fn");
			if (!ComponentAsyncState.EVENT_HANDLER_EVENTS.includes(event)) throw Error(`unrecognized event handler [${event}]`);
			let handlerID = this.#$54++;
			this.#$31.push({
				id: handlerID,
				fn,
				event
			});
			return handlerID;
		}
		removeHandler(args) {
			let { event, handlerID } = args;
			this.#$31 = this.#$31.filter((handler) => handler.event !== event || handler.id !== handlerID);
		}
		getBackpressureWaiters() {
			return this.#$4;
		}
		addBackpressureWaiter() {
			this.#$4++;
		}
		removeBackpressureWaiter() {
			this.#$4--;
			if (this.#$4 < 0) throw Error("unexepctedly negative number of backpressure waiters");
		}
		isExclusivelyLocked() {
			return this.#$4f !== null;
		}
		exclusivelyLockedBy(taskID) {
			return this.#$4f === taskID;
		}
		exclusiveLock(taskID) {
			if (taskID == null) throw Error("exclusive lock requires the acquiring task id");
			if (this.#$4f !== null) throw Error(`component [${this.#$15}] exclusive lock held by task [${this.#$4f}], requested by [${taskID}]`);
			this.#$4f = taskID;
		}
		acquireExclusiveLock(taskID) {
			if (taskID == null) throw Error("exclusive lock requires the acquiring task id");
			if (this.#$4f === null) {
				this.#$4f = taskID;
				return;
			}
			if (this.#$4f === taskID) throw Error(`task [${taskID}] already holds the lock for component [${this.#$15}]`);
			return new Promise((resolve) => {
				this.#$50.push({
					taskID,
					resolve
				});
			});
		}
		numWaitingToEnter() {
			return this.#$56;
		}
		addWaitingToEnter() {
			this.#$56++;
		}
		removeWaitingToEnter() {
			if (this.#$56 === 0) throw Error("unexpectedly negative number of tasks waiting to enter");
			this.#$56--;
		}
		hasEnteringTask() {
			return this.#$21 !== null;
		}
		entrySlotBusy(taskID) {
			if (this.#$21 !== null) return !0;
			if (this.#$23 !== null) return this.#$23 !== taskID;
			return this.#$24.length > 0;
		}
		waitForEntrySlot(taskID) {
			return new Promise((resolve) => {
				this.#$24.push({
					taskID,
					resolve
				});
			});
		}
		passEntrySlot(taskID) {
			if (this.#$23 !== taskID) return !1;
			this.#$23 = null;
			this.#handOffEntrySlot();
			return !0;
		}
		#handOffEntrySlot() {
			if (this.#$21 !== null || this.#$23 !== null) return;
			let next = this.#$24.shift();
			if (!next) {
				this.#$8b.size > 0 && this.runTickLoop();
				return;
			}
			this.#$23 = next.taskID;
			next.resolve();
		}
		abandonEntrySlotWaiters() {
			this.#$23 = null;
			for (let waiter of this.#$24.splice(0)) waiter.resolve();
		}
		beginEntry(taskID) {
			if (this.#$21 !== null) throw Error(`task [${taskID}] cannot enter component [${this.#$15}] while task [${this.#$21}] is entering`);
			this.#$23 === taskID && (this.#$23 = null);
			this.#$21 = taskID;
		}
		endEntry(taskID) {
			if (this.#$21 !== taskID) return !1;
			this.#$21 = null;
			this.#handOffEntrySlot();
			return !0;
		}
		abandonLockWaiters() {
			let waiters = this.#$50.splice(0);
			for (let waiter of waiters) waiter.resolve();
		}
		cancelExclusiveLockWaiter(taskID) {
			let idx = this.#$50.findIndex((waiter) => waiter.taskID === taskID);
			if (idx === -1) return !1;
			let [waiter] = this.#$50.splice(idx, 1);
			waiter.resolve();
			return !0;
		}
		exclusiveRelease(taskID) {
			if (this.#$4f !== taskID) return !1;
			this.#$4f = null;
			let handlers = this.#$57;
			if (handlers?.callbacks.length) {
				for (; handlers.next < handlers.callbacks.length;) {
					let index = handlers.next++;
					let fn = handlers.callbacks[index];
					handlers.callbacks[index] = void 0;
					try {
						fn();
					} catch (err) {
						throw err;
					}
				}
				handlers.callbacks.length = 0;
				handlers.next = 0;
			}
			this.#scheduleLockHandoff();
			return !0;
		}
		#scheduleLockHandoff() {
			if (this.#$4e || this.#$50.length === 0) return;
			this.#$4e = !0;
			queueMicrotask(() => {
				this.#$4e = !1;
				if (this.#$4f !== null) return;
				let next = this.#$50.shift();
				if (!next) return;
				this.#$4f = next.taskID;
				next.resolve();
			});
		}
		onNextExclusiveRelease(fn) {
			(this.#$57 ??= {
				callbacks: [],
				next: 0
			}).callbacks.push(fn);
		}
		async waitForExclusiveRelease() {
			for (; this.isExclusivelyLocked();) await new Promise((resolve) => this.onNextExclusiveRelease(resolve));
		}
		#getSuspendedTaskMeta(taskID) {
			let metas = [...this.#$8b.values()].filter((meta) => meta.thread.taskID() === taskID);
			return metas.find((meta) => meta.cancellable && this.suspendedThreadReady(meta.thread)) ?? metas[0];
		}
		suspendTask(args) {
			let { task, ...opts } = args;
			task.endInitialInvocationOnBlock();
			return this.suspendThread({
				thread: task.defaultThread(),
				...opts
			});
		}
		resumeTaskByID(taskID) {
			let meta = this.#getSuspendedTaskMeta(taskID);
			return meta ? this.resumeThread(meta.thread) : !1;
		}
		suspendedTaskReady(taskID) {
			let meta = this.#getSuspendedTaskMeta(taskID);
			return meta ? this.suspendedThreadReady(meta.thread) : !1;
		}
		suspendedTaskCancellable(taskID) {
			return !!this.#getSuspendedTaskMeta(taskID)?.cancellable;
		}
		isTaskSuspended(taskID) {
			return !!this.#getSuspendedTaskMeta(taskID);
		}
		*suspendedTaskMetas() {
			for (let meta of this.#$8b.values()) yield {
				...meta,
				task: meta.thread.task()
			};
		}
		noteUnresolvedExit(task) {
			this.#$96.add(task);
			$cm$checkForDeadlock(this.#$16.deadlock);
		}
		*unresolvedExitedTasks() {
			for (let task of this.#$96) {
				let root = task.getRootTask();
				root.isResolvedState() || root.isRejected() ? this.#$96.delete(task) : yield task;
			}
		}
		#removeSuspendedThreadMeta(thread) {
			let meta = this.#$8b.get(thread);
			this.#$8b.delete(thread);
			return meta;
		}
		suspendThread(args) {
			let { thread, readyFn, cancellable, onResume, suspended = !1, switching = !1 } = args;
			if (thread.componentIdx() !== this.#$15) throw Error("assert: thread component idx should match async state");
			if (this.#$8b.has(thread)) throw Error(`thread [${thread.id()}] already suspended`);
			let promise;
			let resume;
			if (onResume) resume = () => onResume(!thread.isCancelled() && !thread.isRejected() && !this.isTrapped());
			else {
				let resolvers = $cm$promiseWithResolvers();
				promise = resolvers.promise;
				resume = () => resolvers.resolve(!thread.isCancelled() && !thread.isRejected() && !this.isTrapped());
			}
			if (this.#$16.storeTrap.stopped) {
				this.markTrapped(this.#$16.storeTrap.error);
				resume();
				return promise;
			}
			this.#$8b.set(thread, {
				thread,
				cancellable,
				readyFn,
				resume,
				suspended
			});
			thread.notifyProgress();
			this.runTickLoop();
			$cm$checkForDeadlock(this.#$16.deadlock);
			switching || this.checkSyncCallBlocked();
			return promise;
		}
		resumeThread(thread) {
			let meta = this.#removeSuspendedThreadMeta(thread);
			if (!meta) return !1;
			meta.resume();
			return !0;
		}
		markThreadReady(thread) {
			let meta = this.#$8b.get(thread);
			if (!meta || !meta.suspended) return !1;
			meta.suspended = !1;
			meta.readyFn = () => !0;
			this.runTickLoop();
			return !0;
		}
		isThreadSuspended(thread) {
			return this.#$8b.get(thread)?.suspended ?? !1;
		}
		isThreadReady(thread) {
			let meta = this.#$8b.get(thread);
			return !!meta && !meta.suspended && this.suspendedThreadReady(thread);
		}
		suspendedThreadReady(thread) {
			let meta = this.#$8b.get(thread);
			if (!meta) return !1;
			if (!meta.readyFn) throw Error(`suspended thread [${thread.id()}] is missing a readiness function`);
			if (this.isTrapped() || meta.thread.isRejected()) return !0;
			if (!meta.readyFn()) return !1;
			if (!meta.thread.isImplicit()) return !0;
			let task = meta.thread.task();
			return !task.needsExclusiveLock() || !this.isExclusivelyLocked() || this.exclusivelyLockedBy(task.id());
		}
		addPendingTaskStart() {
			this.#$62++;
		}
		removePendingTaskStart() {
			this.#$62--;
		}
		hasPendingSchedulerWork() {
			if (this.#$62 > 0) return !0;
			if (this.#$4e) return !0;
			if (this.#$8b.size === 0 || this.#heldBySyncCall()) return !1;
			for (let meta of this.#$8b.values()) if (this.suspendedThreadReady(meta.thread)) return !0;
			return !1;
		}
		hasSyncCallCandidate() {
			for (let thread of this.#$8b.keys()) {
				if (!thread.hasIndex()) continue;
				if (this.suspendedThreadReady(thread)) return !0;
			}
			return !1;
		}
		hasRunningStackWithin(call) {
			if (this.#$62 > 0 || this.#$4e) return !0;
			let data = this.threads.data();
			for (let i = 2; i < data.length; i += 2) {
				let thread = data[i];
				if (typeof thread != "object" || !thread) continue;
				if (this.#$8b.has(thread) || !$cm$isWithinSyncCall(thread.task(), call)) continue;
				let callee = thread.awaitedCallee();
				if (callee !== null && !this.#calleeLetsCallerRun(callee)) continue;
				return !0;
			}
			return !1;
		}
		#calleeLetsCallerRun(callee) {
			if (callee.isResolvedState() || callee.isRejected()) return !0;
			if (callee.hasEntered()) return !1;
			for (let state of this.#$16.deadlock.asyncState.values()) if (state.componentIdx() === callee.componentIdx()) return !state.isTaskSuspended(callee.id());
			return !0;
		}
		checkSyncCallBlocked() {
			return $cm$checkSyncCallBlocked(this.#$16.deadlock);
		}
		beginSyncCall(task) {
			this.#$16.deadlock.storeAsyncState.syncCalls.push({
				componentIdx: this.#$15,
				task
			});
		}
		endSyncCall(task) {
			let storeAsyncState = this.#$16.deadlock.storeAsyncState;
			let syncCalls = storeAsyncState.syncCalls;
			if (syncCalls.length === 1 && syncCalls[0].task === task) syncCalls.pop();
			else {
				let idx = syncCalls.findIndex((call) => call.task === task);
				if (idx === -1) return;
				syncCalls.splice(idx, 1);
			}
			let top = syncCalls.at(-1);
			let held = storeAsyncState.heldResumptions;
			for (let i = 0; i < held.length;) {
				let { task: heldTask, resume } = held[i];
				if (top !== void 0 && !$cm$isWithinSyncCall(heldTask, top)) {
					i++;
					continue;
				}
				held.splice(i, 1);
				resume();
			}
			for (let state of this.#$16.deadlock.asyncState.values()) state.hasPendingSchedulerWork() && state.runTickLoop();
		}
		resumeWhenNotHeld(task, resume) {
			let storeAsyncState = this.#$16.deadlock.storeAsyncState;
			let call = storeAsyncState.syncCalls.at(-1);
			if (call === void 0 || task == null || $cm$isWithinSyncCall(task, call)) {
				resume();
				return;
			}
			storeAsyncState.heldResumptions.push({
				task,
				resume
			});
		}
		#heldBySyncCall() {
			let top = this.#$16.deadlock.storeAsyncState.syncCalls.at(-1);
			return top !== void 0 && top.componentIdx !== this.#$15;
		}
		stop() {
			this.#$92?.();
			this.#$92 = null;
			this.abandonLockWaiters();
			this.abandonEntrySlotWaiters();
			let held = this.#$16.deadlock.storeAsyncState.heldResumptions;
			for (let i = 0; i < held.length;) {
				if (held[i].task.componentIdx() !== this.#$15) {
					i++;
					continue;
				}
				let [{ resume }] = held.splice(i, 1);
				resume();
			}
			for (let thread of [...this.#$8b.keys()]) this.resumeThread(thread);
		}
		runTickLoop() {
			if (this.#$16.storeTrap.stopped || this.#$92 !== null) return;
			let run = () => {
				if (this.#$16.storeTrap.stopped) {
					this.#$92 = null;
					return;
				}
				let result = this.tick();
				if (this.#$16.storeTrap.stopped || result === $cm$TICK_DONE) {
					this.#$92 = null;
					return;
				}
				result === $cm$TICK_IDLE && $cm$checkForDeadlock(this.#$16.deadlock);
				this.#$92 = result === $cm$TICK_RESUMED ? $cm$onNextMacrotask(run) : $cm$afterDelay(run, 10);
			};
			this.#$92 = $cm$onNextMacrotask(run);
		}
		tick() {
			let held = this.#heldBySyncCall();
			for (let [thread, meta] of this.#$8b) {
				if (!meta || !meta.readyFn) throw Error(`missing/invalid thread meta despite thread [${thread.id()}] being present`);
				if (this.isTrapped() || meta.thread.isRejected()) {
					this.resumeThread(thread);
					return $cm$TICK_RESUMED;
				}
				if (held || !this.suspendedThreadReady(thread)) continue;
				this.resumeThread(thread);
				return $cm$TICK_RESUMED;
			}
			return this.#$8b.size > 0 ? $cm$TICK_IDLE : $cm$TICK_DONE;
		}
		createWaitable(args) {
			let Waitable = this.#$16.Waitable;
			if (!Waitable) throw TypeError("this component state does not support waitables");
			return new Waitable({ target: args?.target });
		}
	};
}
let $cm$sharedComponentAsyncState;
function $cm$initializeComponentAsyncStateClass(context) {
	let ComponentAsyncState = $cm$sharedComponentAsyncState ??= $cm$defineComponentAsyncState();
	class ContextComponentAsyncState extends ComponentAsyncState {
		constructor(options) {
			super(context, options);
		}
	}
	return $cm$withConstructorStatics(ContextComponentAsyncState, {
		EVENT_HANDLER_EVENTS: {
			value: [...ComponentAsyncState.EVENT_HANDLER_EVENTS],
			enumerable: !0
		},
		TickResult: {
			value: { ...ComponentAsyncState.TickResult },
			enumerable: !0
		}
	});
}
const $cm$postReturnTrap = (context, componentIdx, error) => {
	let trap;
	if (error instanceof context.RuntimeError) trap = error;
	else {
		let message = /call stack|stack overflow|too much recursion/i.test(error?.message ?? "") ? context.stackOverflow : context.uncaughtException;
		trap = new context.RuntimeError(message, { cause: error });
	}
	$cm$getOrCreateAsyncState(context.lookup, componentIdx).markTrapped(trap);
	return trap;
};
function $cm$getCurrentTask(_context, componentIdx, taskID) {
	if (componentIdx == null) throw Error("missing component idx");
	let taskMetas = _context.tasks.get(componentIdx);
	if (taskMetas === void 0 || taskMetas.length === 0) return;
	let last = taskMetas[taskMetas.length - 1];
	if (taskID) return last.task.id() === taskID ? last : taskMetas.find((meta) => meta.task.id() === taskID);
	let current = _context.registers[$cm$registerSlot(componentIdx)];
	if (current && current.taskID !== void 0) {
		let currentMeta = last.task.id() === current.taskID ? last : taskMetas.find((meta) => meta.task.id() === current.taskID);
		if (currentMeta) return currentMeta;
	}
	let taskMeta = taskMetas[taskMetas.length - 1];
	if (!taskMeta || !taskMeta.task) return;
	return taskMeta;
}
function $cm$createNewCurrentImplicitThread(_context, args) {
	let { componentIdx, isAsync, isManualAsync, preserveFutureResult, entryFnName, callbackFnName, getCallbackFn, stringEncoding, errHandling, getCalleeParamsFn, resultPtr, callingWasmExport, indexOnEntry } = args;
	if (componentIdx == null) throw Error("missing/invalid component instance index while starting task");
	let taskMetas = _context.tasks.get(componentIdx);
	let callbackFn = getCallbackFn ? getCallbackFn() : null;
	let newTask = new _context.AsyncTask({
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
		callingWasmExport
	});
	let thread = newTask.addThread(new _context.AsyncThread({
		componentIdx,
		task: newTask
	}), { indexOnEntry });
	let newTaskID = newTask.id();
	let newTaskMeta = {
		id: newTaskID,
		componentIdx,
		task: newTask
	};
	_context.taskIds.push(newTaskID);
	_context.componentIdxs.push(componentIdx);
	if (taskMetas) taskMetas.push(newTaskMeta);
	else {
		taskMetas = [newTaskMeta];
		_context.tasks.set(componentIdx, [newTaskMeta]);
	}
	return {
		task: newTask,
		taskID: newTaskID,
		thread,
		threadID: thread.id()
	};
}
function $cm$clearCurrentThread(_context, componentIdx, taskID, options = {}) {
	if (componentIdx == null) throw Error("missing/invalid component instance index while ending current task");
	let tasks = _context.tasks.get(componentIdx);
	if (!tasks || !Array.isArray(tasks)) throw Error("missing/invalid tasks for component instance while ending task");
	if (tasks.length == 0) throw Error(`no current tasks for component instance [${componentIdx}] while ending task`);
	let lastIdx = tasks.length - 1;
	let taskIdx = taskID === void 0 || tasks[lastIdx].id === taskID ? lastIdx : tasks.findIndex((meta) => meta.id === taskID);
	if (taskIdx === -1) return;
	let taskMeta = tasks[taskIdx];
	if (!options.preserveTask) {
		taskIdx === lastIdx ? tasks.pop() : tasks.splice(taskIdx, 1);
		_context.checkIdle?.();
	}
	let { taskIds, componentIdxs } = _context;
	if (taskIds.length > 0 && taskIds[taskIds.length - 1] === taskMeta.id) {
		taskIds.pop();
		componentIdxs.pop();
	} else {
		let globalTaskIdx = taskIds.lastIndexOf(taskMeta.id);
		if (globalTaskIdx !== -1) {
			taskIds.splice(globalTaskIdx, 1);
			componentIdxs.splice(globalTaskIdx, 1);
		}
	}
	return taskMeta.task;
}
const $cm$RESOURCE_TABLE_OWN = 2 ** 32;
const $cm$MAX_HANDLE_INDEX = 2 ** 28 - 1;
const $cm$tableGet = (context, table, handle) => {
	let scope = table[handle * 2];
	let value = $cm$checkedEntryValue(context, table, handle, scope);
	let own = value >= $cm$RESOURCE_TABLE_OWN;
	return {
		rep: own ? value - $cm$RESOURCE_TABLE_OWN : value,
		scope,
		own
	};
};
const $cm$tableFlag = $cm$RESOURCE_TABLE_FLAG;
const $cm$tableOwn = $cm$RESOURCE_TABLE_OWN;
const $cm$initializeHandleIndexSpaces = () => new Map();
const $cm$initializeHandleTables = () => [];
const $cm$initializeCurrentBorrows = () => ({ borrows: [] });
const $cm$initializeResourceScopeCounter = () => ({ value: 0 });
const $cm$initializeResourceScopeTasks = () => new Map();
const $cm$getHandleIndexSpace = (spaces, key) => {
	let space = spaces.get(key);
	if (space === void 0) {
		space = {
			next: 1,
			free: [],
			alloc() {
				if (this.free.length > 0) return this.free.pop();
				if (this.next > $cm$MAX_HANDLE_INDEX) throw new WebAssembly.RuntimeError("handle table full");
				return this.next++;
			},
			release(index) {
				this.free.push(index);
			}
		};
		spaces.set(key, space);
	}
	return space;
};
const $cm$tableCreateOwn = (spaces, table, rep, trackRep = !0) => {
	rep >>>= 0;
	trackRep && table._createdReps.add(rep);
	let handle = $cm$getHandleIndexSpace(spaces, table._componentIdx ?? table).alloc();
	table[handle * 2] = 0;
	table[handle * 2 + 1] = rep + $cm$RESOURCE_TABLE_OWN;
	return handle;
};
const $cm$tableRemove = (context, table, handle, requireOwn = !1) => {
	let scope = table[handle * 2];
	let value = $cm$checkedEntryValue(context, table, handle, scope);
	let own = value >= $cm$RESOURCE_TABLE_OWN;
	let rep = own ? value - $cm$RESOURCE_TABLE_OWN : value;
	if (requireOwn && !own) throw new context.RuntimeError("cannot lift a borrow handle as own");
	if (own && scope !== 0) throw new context.RuntimeError("cannot remove owned resource while borrowed");
	let borrowTask = own ? void 0 : context.scopeTasks.get(scope);
	table[handle * 2] = $cm$RESOURCE_TABLE_FLAG;
	table[handle * 2 + 1] = 0;
	$cm$getHandleIndexSpace(context.indexSpaces, table._componentIdx ?? table).release(handle);
	borrowTask?.removeBorrowedHandle();
	return {
		rep,
		scope,
		own
	};
};
const $cm$isInt8 = (value) => typeof value == "number" && value === value << 24 >> 24;
const $cm$isUint8 = (value) => typeof value == "number" && value === (value & 255);
const $cm$isInt16 = (value) => typeof value == "number" && value === value << 16 >> 16;
const $cm$isUint16 = (value) => typeof value == "number" && value === (value & 65535);
const $cm$isInt32 = (value) => typeof value == "number" && value === (value | 0);
const $cm$isUint32 = (value) => typeof value == "number" && value === value >>> 0;
const $cm$isInt64 = (value) => typeof value == "bigint" && value === BigInt.asIntN(64, value);
const $cm$isUint64 = (value) => typeof value == "bigint" && value === BigInt.asUintN(64, value);
function $cm$invalidNumericPrimitive(type, value) {
	throw TypeError(`invalid ${type} value [${value}]`);
}
const $cm$toUint32 = (context, value) => {
	context.strict && !$cm$isUint32(value) && $cm$invalidNumericPrimitive("u32", value);
	return value >>> 0;
};
const $cm$toInt64 = (context, value) => {
	let converted = BigInt(value);
	context.strict && !$cm$isInt64(converted) && $cm$invalidNumericPrimitive("s64", converted);
	return BigInt.asIntN(64, converted);
};
const $cm$toUint64 = (context, value) => {
	let converted = BigInt(value);
	context.strict && !$cm$isUint64(converted) && $cm$invalidNumericPrimitive("u64", converted);
	return BigInt.asUintN(64, converted);
};
const $cm$isValidNumericPrimitive = (type, value) => {
	switch (type) {
		case "bool": return value === 0 || value === 1;
		case "s8": return $cm$isInt8(value);
		case "u8": return $cm$isUint8(value);
		case "s16": return $cm$isInt16(value);
		case "u16": return $cm$isUint16(value);
		case "s32": return $cm$isInt32(value);
		case "u32": return $cm$isUint32(value);
		case "s64": return $cm$isInt64(value);
		case "u64": return $cm$isUint64(value);
		case "f32":
		case "f64": return typeof value == "number";
		default: return !1;
	}
};
const $cm$requireValidNumericPrimitive = (type, value) => {
	$cm$isValidNumericPrimitive(type, value) || $cm$invalidNumericPrimitive(type, value);
	return !0;
};
function $cm$getCurrentThread(context, componentIdx, threadID, taskID) {
	if (componentIdx === -1 || threadID == null || threadID === 0) return;
	let thread = $cm$getOrCreateAsyncState(context.lookup, componentIdx).threads.get(threadID);
	if (!thread || taskID !== void 0 && thread.taskID() !== taskID) return;
	return {
		id: threadID,
		componentIdx,
		taskID: thread.taskID(),
		task: thread.task(),
		thread
	};
}
const $cm$emptyFunc = () => {};
const $cm$initializeDataViewCache = () => ({ view: new DataView(new ArrayBuffer(0)) });
const $cm$dataView = (context, memory) => context.view.buffer === memory.buffer ? context.view : context.view = new DataView(memory.buffer);
const $cm$maybeSyncGenerator = (genFn) => function(...args) {
	let gen = genFn.apply(this, args);
	let step = (method, value) => {
		for (;;) {
			let { value: yielded, done } = gen[method](value);
			if (done) return yielded;
			if (yielded === null || typeof yielded != "object" && typeof yielded != "function" || typeof yielded.then != "function") {
				method = "next";
				value = yielded;
				continue;
			}
			return Promise.resolve(yielded).then((res) => step("next", res), (err) => step("throw", err));
		}
	};
	return step("next", void 0);
};
const $cm$nonAscii = /[^\x00-\x7f]/;
function $cm$requireString(value) {
	if (typeof value != "string") throw TypeError("expected a string, received [" + typeof value + "]");
	return value;
}
function $cm$utf8Size(s) {
	if (s.length >= 256 && !$cm$nonAscii.test(s)) return s.length;
	let len = 0;
	for (let i = 0; i < s.length; i++) {
		let ch = s.charCodeAt(i);
		if (ch < 128) len += 1;
		else if (ch < 2048) len += 2;
		else if (ch >= 55296 && ch <= 56319 && i + 1 < s.length && (s.charCodeAt(i + 1) & 64512) == 56320) {
			len += 4;
			i++;
		} else len += 3;
	}
	return len;
}
const $cm$initializeUtf8Decoder = () => new TextDecoder("utf-8", {
	fatal: !0,
	ignoreBOM: !0
});
const $cm$initializeUtf16Decoder = () => new TextDecoder("utf-16", {
	fatal: !0,
	ignoreBOM: !0
});
const $cm$initializeUtf8Encoder = () => new TextEncoder();
const $cm$initializeUtf16Encoding = () => ({ littleEndian: new Uint8Array(new Uint16Array([1]).buffer)[0] === 1 });
function $cm$writeUtf16(context, str, ptr, memory) {
	let len = str.length;
	let out = new Uint16Array(memory.buffer, ptr, len);
	for (let i = 0; i < len; i++) {
		let ch = str.charCodeAt(i);
		if ((ch & 63488) == 55296) {
			if (ch < 56320 && i + 1 < len && (str.charCodeAt(i + 1) & 64512) == 56320) {
				out[i++] = ch;
				ch = str.charCodeAt(i);
			} else ch = 65533;
		}
		out[i] = ch;
	}
	if (!context.littleEndian) for (let i = 0; i < len; i++) out[i] = (out[i] & 255) << 8 | out[i] >>> 8;
	return {
		ptr,
		len
	};
}
function $cm$writeUtf8(encoder, s, ptr, len, memory, shortAscii = !1) {
	let out = new Uint8Array(memory.buffer, ptr, len);
	if (shortAscii && len <= 32 && len === s.length) {
		for (let i = 0; i < len; i++) out[i] = s.charCodeAt(i);
		return {
			ptr,
			len
		};
	}
	let { read, written } = encoder.encodeInto(s, out);
	(read !== s.length || written !== len) && $cm$finishUtf8(s, read, out, written);
	return {
		ptr,
		len
	};
}
function $cm$finishUtf8(s, read, out, written) {
	let failure = "failed to encode whole string";
	if (read >>> 0 !== read || read > s.length || written >>> 0 !== written || written > out.length) throw Error(failure);
	if (read > 0 && (s.charCodeAt(read - 1) & 64512) == 55296 && (s.charCodeAt(read) & 64512) == 56320) throw Error(failure);
	for (let i = read; i < s.length; i++) {
		let scalar = s.charCodeAt(i);
		let size = 3;
		if (scalar < 128) size = 1;
		else if (scalar < 2048) size = 2;
		else if ((scalar & 63488) == 55296) {
			let next = s.charCodeAt(i + 1);
			if (scalar < 56320 && (next & 64512) == 56320) {
				scalar = 65536 + (scalar - 55296 << 10) + (next - 56320);
				size = 4;
				i++;
			} else scalar = 65533;
		}
		if (written + size > out.length) throw Error(failure);
		if (size === 1) {
			out[written++] = scalar;
			continue;
		}
		if (size === 2) out[written++] = 192 | scalar >> 6;
		else if (size === 3) out[written++] = 224 | scalar >> 12;
		else {
			out[written++] = 240 | scalar >> 18;
			out[written++] = 128 | scalar >> 12 & 63;
		}
		size > 2 && (out[written++] = 128 | scalar >> 6 & 63);
		out[written++] = 128 | scalar & 63;
	}
	if (written !== out.length) throw Error(failure);
}
const $cm$utf16Encode = (context, value, realloc, memory) => {
	let str = $cm$requireString(value);
	return $cm$writeUtf16(context, str, realloc(0, 0, 2, str.length * 2), memory);
};
const $cm$utf8Encode = (encoder, value, realloc, memory, shortAscii = !1) => {
	let s = $cm$requireString(value);
	if (s.length === 0) return {
		ptr: 1,
		len: 0
	};
	let len = $cm$utf8Size(s);
	return $cm$writeUtf8(encoder, s, realloc(0, 0, 1, len), len, memory, shortAscii);
};
const $cm$utf8EncodeAsync = async (encoder, value, realloc, memory) => {
	let s = $cm$requireString(value);
	if (s.length === 0) return {
		ptr: 1,
		len: 0
	};
	let len = $cm$utf8Size(s);
	return $cm$writeUtf8(encoder, s, await realloc(0, 0, 1, len), len, memory);
};
const $cm$compactUtf16Decode = (decoder, memory, ptr, taggedLength) => {
	ptr >>>= 0;
	taggedLength >>>= 0;
	if (ptr % 2 != 0) throw RangeError("unaligned compact UTF-16 string");
	if (taggedLength & 2147483648) return decoder.decode(new Uint8Array(memory.buffer, ptr, (taggedLength & 2147483647) * 2));
	let bytes = new Uint8Array(memory.buffer, ptr, taggedLength);
	let value = "";
	for (let i = 0; i < bytes.length; i += 32768) value += String.fromCharCode(...bytes.subarray(i, i + 32768));
	return value;
};
const $cm$compactUtf16Encode = (context, value, realloc, memory) => {
	if (typeof value != "string") throw TypeError("expected a string");
	if (value.length >= 2147483648) throw RangeError("compact UTF-16 string is too long");
	for (let i = 0; i < value.length; i++) if (value.charCodeAt(i) > 255) {
		let encoded = $cm$utf16Encode(context, value, realloc, memory);
		return {
			...encoded,
			len: (encoded.len | 2147483648) >>> 0
		};
	}
	let ptr = realloc(0, 0, 2, value.length) >>> 0;
	if (ptr % 2 != 0) throw RangeError("unaligned compact UTF-16 allocation");
	let bytes = new Uint8Array(memory.buffer, ptr, value.length);
	for (let i = 0; i < value.length; i++) bytes[i] = value.charCodeAt(i);
	return {
		ptr,
		len: value.length
	};
};
const $cm$MAX_LENGTH = 2 ** 28 - 1;
function $cm$defineRepTable() {
	return class RepTable {
		#$16;
		#$87;
		#$18 = [0, null];
		#$7f = 0;
		target;
		#$82 = null;
		constructor(context, store, args) {
			this.#$16 = context;
			this.#$87 = store;
			this.target = args?.target;
			this.#$82 = args?.space ?? null;
		}
		data() {
			return this.#$18;
		}
		#slot(rep) {
			if (!Number.isInteger(rep) || rep <= 0 || rep > $cm$MAX_LENGTH) return -1;
			let idx = rep * 2;
			return idx < this.#$18.length ? idx : -1;
		}
		insert(val) {
			if (this.#$82 !== null) {
				let rep = this.#$82.alloc();
				this.#$18[rep * 2] = val;
				this.#$18[rep * 2 + 1] = null;
				this.#$7f += 1;
				return rep;
			}
			let freeIdx = this.#$18[0];
			if (freeIdx === 0) {
				let rep = this.#$18.length >> 1;
				if (rep > $cm$MAX_LENGTH) throw new this.#$16.RuntimeError("handle table full");
				this.#$18.push(val);
				this.#$18.push(null);
				this.#$7f += 1;
				return rep;
			}
			let placementIdx = freeIdx * 2;
			SAFETY: if (this.#$18[placementIdx] !== this.#$87.free) throw Error("corrupt rep table freelist: head does not point at a freed slot");
			this.#$18[0] = this.#$18[placementIdx + 1];
			this.#$18[placementIdx] = val;
			this.#$18[placementIdx + 1] = null;
			this.#$7f += 1;
			return freeIdx;
		}
		get(rep) {
			if (rep === 0) throw new this.#$16.RuntimeError("invalid resource rep during get, (cannot be 0)");
			let baseIdx = this.#slot(rep);
			if (baseIdx < 0) return;
			let val = this.#$18[baseIdx];
			if (val === this.#$87.free) return;
			return val;
		}
		contains(rep) {
			if (rep === 0) throw new this.#$16.RuntimeError("invalid resource rep during contains, (cannot be 0)");
			let baseIdx = this.#slot(rep);
			if (baseIdx < 0) return !1;
			let val = this.#$18[baseIdx];
			return val !== this.#$87.free && !!val;
		}
		remove(rep) {
			if (rep === 0) throw new this.#$16.RuntimeError("invalid resource rep during remove, (cannot be 0)");
			let baseIdx = this.#slot(rep);
			if (baseIdx < 0) throw new this.#$16.RuntimeError(`unknown handle index ${rep >>> 0}`);
			if (this.#$82 !== null) {
				let val = this.#$18[baseIdx];
				if (val === void 0 || val === this.#$87.free) throw new this.#$16.RuntimeError(`unknown handle index ${rep >>> 0}`);
				this.#$18[baseIdx] = this.#$87.free;
				this.#$18[baseIdx + 1] = null;
				--this.#$7f;
				this.#$82.release(rep);
				return val;
			}
			let val = this.#$18[baseIdx];
			if (val === this.#$87.free) throw new this.#$16.RuntimeError(`double removal of rep [${rep >>> 0}] (already freed)`);
			this.#$18[baseIdx] = this.#$87.free;
			this.#$18[baseIdx + 1] = this.#$18[0];
			this.#$18[0] = rep;
			--this.#$7f;
			return val;
		}
		size() {
			return this.#$7f;
		}
		clear() {
			if (this.#$82) for (let rep = 1; rep < this.#$18.length / 2; rep++) this.#$18[rep * 2 + 1] === null && this.#$18[rep * 2] !== this.#$87.free && this.#$82.release(rep);
			this.#$7f = 0;
			this.#$18 = [0, null];
		}
	};
}
let $cm$sharedRepTable;
function $cm$initializeRepTableClass(context) {
	let RepTable = $cm$sharedRepTable ??= $cm$defineRepTable();
	let store = { free: Symbol("RepTable.free") };
	class ContextRepTable extends RepTable {
		constructor(options) {
			super(context, store, options);
		}
	}
	return $cm$withConstructorStatics(ContextRepTable, { FREE: {
		value: store.free,
		enumerable: !0
	} });
}
function $cm$validateGuestBuffer(context, memory, start, count, elemMeta) {
	if (!memory || elemMeta.isNone) return;
	if (start % elemMeta.align32 !== 0) throw new context.RuntimeError("buffer pointer not aligned");
	if (start + count * elemMeta.size32 > memory.buffer.byteLength) throw new context.RuntimeError("buffer pointer out of bounds of memory");
}
function $cm$defineManagedBuffer() {
	return class ManagedBuffer {
		static MAX_LENGTH = 2 ** 28 - 1;
		#$16;
		#$87;
		#$15;
		#$52;
		#$1e;
		#$83;
		#ptr;
		capacity;
		processed = 0;
		#$3e;
		#$38 = null;
		#$37 = 0;
		#$3d = 0;
		#$3a = !0;
		target;
		static constructedIn(value, store) {
			return typeof value == "object" && !!value && #$87 in value && value.#$87 === store;
		}
		constructor(context, store, args) {
			this.#$16 = context;
			this.#$87 = store;
			if (args.capacity > ManagedBuffer.MAX_LENGTH) throw Error(`buffer size [${args.capacity}] greater than max length`);
			if (args.componentIdx === void 0) throw TypeError("missing/invalid component idx");
			if (args.capacity === void 0) throw TypeError("missing/invalid capacity");
			if (!args.elemMeta || typeof args.elemMeta.align32 != "number") throw TypeError("missing/invalid element metadata");
			if (!args.memory && args.start === void 0 && args.data === void 0) throw TypeError("either memory and start ptr or data must be provided for managed buffers");
			if (args.memory && args.start == null) throw TypeError("missing/invalid start ptr, depsite memory being present");
			$cm$validateGuestBuffer(context, args.memory, args.start, args.capacity, args.elemMeta);
			this.#$15 = args.componentIdx;
			this.#$52 = args.memory;
			this.#$83 = args.start;
			this.#ptr = this.#$83;
			this.capacity = args.capacity;
			this.#$1e = args.elemMeta;
			if (args.data !== void 0 && !Array.isArray(args.data)) throw TypeError("host-only data must be an array");
			this.#$3e = args.data;
			this.target = args.target;
		}
		setTarget(tgt) {
			this.target = tgt;
		}
		remaining() {
			return this.capacity - this.processed;
		}
		componentIdx() {
			return this.#$15;
		}
		getElemMeta() {
			return this.#$1e;
		}
		isHostOwned() {
			return !this.#$52;
		}
		copyTo(target, count) {
			if (target === this || !ManagedBuffer.constructedIn(target, this.#$87) || this.#$1e.payloadTypeName !== "U8" || target.#$1e.payloadTypeName !== "U8") return !1;
			if (!this.#$52 && !this.#$38 || !target.#$52 && !target.#$38 && target.#$3e.length !== 0) return !1;
			if (!Number.isInteger(count) || count < 0 || count > this.remaining() || count > target.remaining()) throw RangeError("byte copy exceeds remaining buffer capacity");
			let source = this.#$52 ? new Uint8Array(this.#$52.buffer, this.#ptr, count) : this.#$38.subarray(this.#$3d, this.#$3d + count);
			if (source.length !== count) throw RangeError("byte copy exceeds available host data");
			if (target.#$52) {
				new Uint8Array(target.#$52.buffer, target.#ptr, count).set(source);
				target.#ptr += count;
			} else {
				let length = target.#$37 + count;
				if (!target.#$38 || target.#$38.length < length) {
					let bytes = new Uint8Array(Math.min(target.capacity, Math.max(length, (target.#$38?.length ?? 0) * 2, 64)));
					target.#$38 && bytes.set(target.#$38.subarray(0, target.#$37));
					target.#$38 = bytes;
				}
				target.#$38.set(source, target.#$37);
				target.#$37 = length;
			}
			this.#$52 ? this.#ptr += count : this.#$3d += count;
			this.processed += count;
			target.processed += count;
			return !0;
		}
		readBytes(count) {
			if (this.#$1e.payloadTypeName !== "U8" || !this.#$52 && !this.#$38) return;
			if (!Number.isInteger(count) || count <= 0 || count > this.capacity) throw RangeError("invalid byte read count");
			let bytes;
			if (this.#$52) {
				bytes = new Uint8Array(this.#$52.buffer, this.#ptr, count).slice();
				this.#ptr += count;
			} else {
				if (this.#$3d + count > this.#$37) throw RangeError("byte read exceeds available host data");
				bytes = this.#$38.slice(this.#$3d, this.#$3d + count);
				this.#$3d += count;
			}
			this.processed += count;
			return bytes;
		}
		read(count, opts = {}) {
			if (this.#$38) return Array.from(this.readBytes(count));
			if (count === void 0 || count <= 0) throw TypeError(`missing/invalid count [${count}]`);
			let cap = this.capacity;
			if (count > cap) throw Error(`cannot read [${count}] elements from buffer with capacity [${cap}]`);
			let values = [];
			if (this.#$1e.isNone) values = [...Array(count)].map(() => null);
			else if (this.isHostOwned()) {
				values = this.#$3e.slice(this.#$3d, this.#$3d + count);
				if (this.#$3a) {
					this.#$3e = this.#$3e.slice(this.#$3d + count);
					this.#$3a = !1;
					this.#$3d = 0;
				} else {
					this.#$3e.fill(void 0, this.#$3d, this.#$3d + count);
					this.#$3d += count;
					if (this.#$3d === this.#$3e.length) {
						this.#$3e = [];
						this.#$3d = 0;
					} else if (this.#$3d >= 1024 && this.#$3d * 2 >= this.#$3e.length) {
						this.#$3e = this.#$3e.slice(this.#$3d);
						this.#$3d = 0;
					}
				}
			} else if (this.#$1e.payloadTypeName === "U8") {
				values = Array.from(new Uint8Array(this.#$52.buffer, this.#ptr, count));
				this.#ptr += count;
			} else {
				let currentCount = count;
				let startPtr = this.#ptr;
				if (this.#$1e.stringEncoding === void 0) throw Error("string encoding unknown during read");
				let liftCtx = $cm$createBufferContext({
					storagePtr: startPtr,
					memory: this.#$52,
					componentIdx: this.#$15,
					stringEncoding: this.#$1e.stringEncoding,
					liftResource: opts.transferResources ? (handle, tableIdx) => {
						let { rep } = $cm$tableRemove(this.#$16, this.#$16.tables[tableIdx], handle, !0);
						return { rep };
					} : void 0
				});
				if (currentCount < 0) throw Error("unexpectedly invalid count");
				for (; currentCount > 0;) {
					let [value] = this.#$1e.liftFn(liftCtx);
					values.push(value);
					--currentCount;
				}
				this.#ptr = liftCtx.storagePtr;
			}
			this.processed += count;
			return values;
		}
		write(values, opts = {}) {
			if (!Array.isArray(values)) throw TypeError("values input to write() must be an array");
			let rc = this.remaining();
			if (values.length > rc) throw Error(`cannot write [${values.length}] elements to managed buffer with remaining capacity [${rc}]`);
			if (this.#$1e.isNone) {
				if (!values.every((v) => v === null)) throw Error("non-null values in write() to unit managed buffer");
			} else if (this.isHostOwned()) {
				if (this.#$38) {
					this.#$3e = Array.from(this.#$38.subarray(this.#$3d, this.#$37));
					this.#$38 = null;
					this.#$37 = 0;
					this.#$3d = 0;
					this.#$3a = !1;
				}
				if (this.#$3a) {
					this.#$3e = this.#$3e.slice(this.#$3d);
					this.#$3d = 0;
					this.#$3a = !1;
				}
				for (let value of values) this.#$3e.push(value);
			} else if (this.#$1e.payloadTypeName === "U8") {
				new Uint8Array(this.#$52.buffer, this.#ptr, values.length).set(values);
				this.#ptr += values.length;
			} else {
				let startPtr = this.#ptr;
				if (this.#$1e.stringEncoding === void 0) throw Error("string encoding unknown during write");
				let lowerCtx = $cm$createBufferContext({
					memory: this.#$52,
					storagePtr: startPtr,
					componentIdx: this.#$15,
					stringEncoding: this.#$1e.stringEncoding,
					realloc: this.#$1e.getReallocFn?.(),
					getReallocFn: this.#$1e.getReallocFn,
					lowerResource: opts.transferResources ? (value, tableIdx) => {
						let table = this.#$16.tables[tableIdx];
						if (!table) {
							table = [$cm$tableFlag, 0];
							table._createdReps = new Set();
							this.#$16.tables[tableIdx] = table;
						}
						return $cm$tableCreateOwn(this.#$16.indexSpaces, table, value.rep);
					} : void 0
				});
				for (let v of values) {
					lowerCtx.vals = [v];
					this.#$1e.lowerFn(lowerCtx);
				}
				this.#ptr = lowerCtx.storagePtr;
			}
			this.processed += values.length;
		}
	};
}
let $cm$sharedManagedBuffer;
function $cm$initializeManagedBufferClass(context) {
	let ManagedBuffer = $cm$sharedManagedBuffer ??= $cm$defineManagedBuffer();
	let store = {};
	class StoreManagedBuffer extends ManagedBuffer {
		constructor(args) {
			super(context, store, args);
		}
	}
	return $cm$withConstructorStatics(StoreManagedBuffer, {
		MAX_LENGTH: {
			value: ManagedBuffer.MAX_LENGTH,
			enumerable: !0
		},
		validateGuestBuffer: { value: (memory, start, count, elemMeta) => $cm$validateGuestBuffer(context, memory, start, count, elemMeta) }
	});
}
function $cm$defineBufferManager() {
	return class BufferManager {
		#$0;
		#$6 = new Map();
		#$5 = new Map();
		constructor(ManagedBuffer) {
			this.#$0 = ManagedBuffer;
		}
		getNextBufferID(componentIdx) {
			let current = this.#$5.get(componentIdx);
			if (current === void 0) {
				this.#$5.set(componentIdx, 1n);
				return 1n;
			}
			let next = current + 1n;
			this.#$5.set(componentIdx, next);
			return next;
		}
		getBuffer(componentIdx, bufferID) {
			return this.#$6.get(componentIdx)?.get(bufferID);
		}
		createBuffer(args) {
			if (!args || typeof args != "object") throw TypeError("missing/invalid argument object");
			if (args.start === void 0 && args.data === void 0) throw TypeError("either a starting pointer or initial values must be provided");
			if (args.start !== void 0 && args.componentIdx === void 0) throw TypeError("missing/invalid component idx");
			if (args.count === void 0) throw TypeError("missing/invalid obj count");
			if (!args.elemMeta) throw TypeError("missing/invalid element metadata for use with managed buffer");
			let { componentIdx } = args;
			this.#$6.has(componentIdx) || this.#$6.set(componentIdx, new Map());
			let instanceBuffers = this.#$6.get(componentIdx);
			let nextBufID = this.getNextBufferID(componentIdx);
			let buffer = new this.#$0({
				componentIdx,
				memory: args.memory,
				start: args.start,
				capacity: args.count,
				elemMeta: args.elemMeta,
				data: args.data,
				target: args.target
			});
			if (instanceBuffers.has(nextBufID)) throw Error(`managed buffer with ID [${nextBufID}] already exists`);
			instanceBuffers.set(nextBufID, buffer);
			return {
				id: nextBufID,
				buffer
			};
		}
		deleteBuffer(componentIdx, bufferID) {
			return this.#$6.get(componentIdx)?.delete(bufferID);
		}
	};
}
let $cm$sharedBufferManager;
function $cm$initializeBufferManagerClass(ManagedBuffer) {
	let BufferManager = $cm$sharedBufferManager ??= $cm$defineBufferManager();
	class StoreBufferManager extends BufferManager {
		constructor() {
			super(ManagedBuffer);
		}
	}
	return StoreBufferManager;
}
function $cm$transferBuffer(source, target, count, options = {}) {
	if (source.copyTo?.(target, count)) return;
	target.write(source.read(count, options), options);
}
const $cm$initializeAsyncDeterminism = (mode) => mode;
const $cm$initializeRuntimeErrorConstructor = (platform) => platform.RuntimeError;
const $cm$initializeReadableStream = (chosen) => {
	if (!chosen) throw Error("builtin stream class [ReadableStream] is not available");
	return chosen;
};
const $cm$initializeComponentErrorClass = () => {
	class ComponentError extends Error {
		constructor(value) {
			let enumerable = typeof value != "string";
			super(enumerable ? `${String(value)} (see error.payload)` : value);
			Object.defineProperty(this, "payload", {
				value,
				enumerable
			});
		}
	}
	return ComponentError;
};
const $cm$initializeBufferManager = (BufferManager) => new BufferManager();
const $cm$initializeSymbolCabiDispose = () => Symbol.for("cabiDispose");
const $cm$initializeSymbolResourceHandle = () => Symbol("handle");
const $cm$initializeSymbolResourceRep = () => Symbol.for("cabiRep");
const $cm$initializeSymbolDispose = () => Symbol.dispose || Symbol.for("dispose");
const $cm$initializeSymbolAsyncIterator = () => Symbol.asyncIterator;
const $cm$initializeSymbolIterator = () => Symbol.iterator;
const $cm$initializeEndianness = () => new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;
const $cm$initializeHasOwnProperty = () => Object.prototype.hasOwnProperty;
const $cm$initializeAsyncEventCodes = () => ({
	NONE: 0,
	SUBTASK: 1,
	STREAM_READ: 2,
	STREAM_WRITE: 3,
	FUTURE_READ: 4,
	FUTURE_WRITE: 5,
	TASK_CANCELLED: 6
});
const $cm$initializeComponentMemoryMap = () => new Map();
const $cm$initializeConditionalSuspendingWasm = () => ({});
const $cm$initializeFileCompileCache = (nodejsCompat) => ({
	node: !!(nodejsCompat && globalThis.process?.versions?.node),
	fs: void 0
});
const $cm$coinFlip = () => Math.random() > .5;
const $cm$typeCheckValidI32 = (value) => typeof value == "number" && value >= -2147483648 && value <= 2147483647;
const $cm$fetchCompile = async (context, url) => {
	if (url.protocol === "file:" && context.nodejsCompat && context.fileCache.node) {
		let moduleUrl = new URL("node:fs/promises");
		context.fileCache.fs ??= await import(moduleUrl.href);
		return context.WebAssembly.compile(await context.fileCache.fs.readFile(url));
	}
	return fetch(url).then(context.WebAssembly.compileStreaming);
};
const $cm$getErrorPayload = (hasOwnProperty, error) => {
	if (error && hasOwnProperty.call(error, "payload")) return error.payload;
	if (error instanceof Error) throw error;
	return error;
};
const $cm$disposeHostValue = (disposeSymbol, value, disposeFn) => {
	if (!disposeFn) {
		if (value === null || typeof value != "object" && typeof value != "function") return;
		let disposable = value;
		if (typeof Symbol.asyncDispose == "symbol" && typeof disposable[Symbol.asyncDispose] == "function") disposeFn = disposable[Symbol.asyncDispose];
		else if (typeof disposable[disposeSymbol] == "function") disposeFn = disposable[disposeSymbol];
		else return;
	}
	let dispose = disposeFn;
	let report = (error) => console.error("[jco] error while disposing discarded host value", error);
	queueMicrotask(() => {
		try {
			let result = dispose.call(value);
			result && typeof result.then == "function" && result.then(void 0, report);
		} catch (error) {
			report(error);
		}
	});
};
const $cm$registerMemory = (map, args) => {
	let { componentIdx, memory, memoryIdx } = args ?? {};
	if (componentIdx === void 0) throw TypeError("missing component idx");
	if (memory === void 0 && memoryIdx === void 0) throw TypeError("missing both memory & memory idx");
	let inner = map.get(componentIdx);
	if (!inner) {
		inner = {};
		map.set(componentIdx, inner);
	}
	inner[String(memoryIdx)] = {
		memory,
		memoryIdx,
		componentIdx
	};
};
function $cm$lookupMemories(map, args) {
	let { componentIdx } = args ?? {};
	if (args.componentIdx === void 0) throw TypeError("missing component idx");
	let metas = map.get(componentIdx);
	if (!metas) return [];
	return args.memoryIdx === void 0 ? Object.values(metas) : metas[args.memoryIdx]?.memory;
}
const $cm$suspendingImport = (context, componentIdx, fn, syncOnly = !1, switchesTask = !1, convertsRangeErrors = !0, callsHost = !1) => {
	let { registers: currentTaskMeta, RuntimeError } = context;
	return function(...args) {
		$cm$checkMayLeave(context.mayLeave, componentIdx);
		let saved = currentTaskMeta[componentIdx] ?? null;
		let savedThread = saved ? $cm$getCurrentThread(context.threadLookup, saved.componentIdx, saved.threadID, saved.taskID) : null;
		let mayBlock = savedThread ? savedThread.task.mayBlock() ?? (context.mayBlock === !1 ? void 0 : context.mayBlock.value) !== 0 : !1;
		if (!saved && !mayBlock && !callsHost) throw new RuntimeError("cannot block a synchronous task before returning");
		if (syncOnly || !mayBlock) {
			let result;
			try {
				result = fn.apply(null, args);
			} catch (error) {
				currentTaskMeta[componentIdx] = saved;
				switchesTask || (currentTaskMeta.current = saved);
				throw $cm$recordTrap(context.traps, componentIdx, error, convertsRangeErrors);
			}
			currentTaskMeta[componentIdx] = saved;
			switchesTask || (currentTaskMeta.current = saved);
			if ($cm$isPromiseLike(result)) {
				Promise.resolve(result).catch($cm$emptyFunc);
				throw new RuntimeError("cannot block a synchronous task before returning");
			}
			return result;
		}
		let started;
		try {
			started = fn.apply(null, args);
		} catch (error) {
			currentTaskMeta[componentIdx] = saved;
			switchesTask || (currentTaskMeta.current = saved);
			throw $cm$recordTrap(context.traps, componentIdx, error, convertsRangeErrors);
		}
		let state = $cm$getOrCreateAsyncState(context.states, componentIdx);
		callsHost && $cm$isPromiseLike(started) && savedThread?.task.endInitialInvocationOnBlock();
		let settled = (async () => started)();
		let resumption = $cm$promiseWithResolvers();
		let resume = (deliver) => $cm$resumeInTurn(currentTaskMeta, () => {
			currentTaskMeta[componentIdx] = saved;
			switchesTask || (currentTaskMeta.current = saved);
			try {
				resumption.resolve(deliver());
			} catch (error) {
				resumption.reject($cm$recordTrap(context.traps, componentIdx, error, convertsRangeErrors));
			}
			return resumption.promise;
		});
		let release = (deliver) => {
			state.resumeWhenNotHeld(savedThread?.task, () => resume(deliver));
		};
		settled.then((result) => release(() => {
			state.throwIfInterrupted();
			return result;
		}), (error) => release(() => {
			throw error;
		}));
		return resumption.promise;
	};
};
function $cm$resumeInTurn(registers, release) {
	registers.resumed = (registers.resumed ?? Promise.resolve()).then(() => release().then($cm$emptyFunc, $cm$emptyFunc));
}
function $cm$instantiateTrampoline(platform, module, fast, slow) {
	return new platform.Instance(module, { "": {
		fast,
		slow: new platform.Suspending(slow)
	} }).exports.run;
}
const $cm$conditionalSuspending1I32ToI32 = (context, fast, slow) => $cm$instantiateTrampoline(context.WebAssembly, context.modules._conditionalSuspending1I32ToI32, fast, slow);
const $cm$conditionalSuspending2I32ToI32 = (context, fast, slow) => $cm$instantiateTrampoline(context.WebAssembly, context.modules._conditionalSuspending2I32ToI32, fast, slow);
const $cm$isThenable = (value) => !!value && typeof value.then == "function";
function $cm$storeEventInComponentMemory(args) {
	let { memory, ptr, event } = args;
	if (!memory) throw Error("unexpectedly missing memory");
	if (ptr == null) throw Error("unexpectedly missing pointer");
	if (!event) throw Error("event object missing");
	if (event.code === void 0) throw Error("invalid event object, missing code");
	if (event.payload0 === void 0) throw Error("invalid event object, missing payload0");
	if (event.payload1 === void 0) throw Error("invalid event object, missing payload1");
	let dv = new DataView(memory.buffer);
	dv.setUint32(ptr >>> 0, event.payload0, !0);
	dv.setUint32((ptr >>> 0) + 4, event.payload1, !0);
	return event.code;
}
const $cm$WAITABLE_SYNC_IN_SET = "waitable cannot be used synchronously while added to a waitable set";
function $cm$waitSynchronously(waitable, wait) {
	waitable.setSyncWaiter(!0);
	return wait.finally(() => waitable.setSyncWaiter(!1));
}
function $cm$defineWaitable() {
	return class Waitable {
		#$15;
		#$60 = null;
		#$67;
		#$71;
		#$6b;
		#$99 = null;
		#$33 = !1;
		#idx = null;
		target;
		constructor(args) {
			let { componentIdx } = args;
			this.#$15 = componentIdx;
			this.target = args.target;
			this.#resetPromise();
		}
		componentIdx() {
			return this.#$15;
		}
		isInSet() {
			return this.#$99 !== null;
		}
		hasSyncWaiter() {
			return this.#$33;
		}
		setSyncWaiter(value) {
			this.#$33 = value;
		}
		idx() {
			return this.#idx;
		}
		setIdx(idx) {
			if (idx === 0) throw Error("waitable idx cannot be zero");
			this.#idx = idx;
		}
		setTarget(tgt) {
			this.target = tgt;
		}
		#resetPromise() {
			let { promise, resolve, reject } = $cm$promiseWithResolvers();
			this.#$67 = promise;
			this.#$71 = resolve;
			this.#$6b = reject;
		}
		resolve() {
			this.#$71();
		}
		reject(err) {
			this.#$6b(err);
		}
		promise() {
			return this.#$67;
		}
		hasPendingEvent() {
			return this.#$60 !== null;
		}
		setPendingEvent(fn) {
			this.#$60 = fn;
		}
		getPendingEvent() {
			if (this.#$60 === null) return null;
			let eventFn = this.#$60;
			this.#$60 = null;
			let e = eventFn();
			this.#resetPromise();
			return e;
		}
		join(waitableSet) {
			if (waitableSet === void 0) throw TypeError("waitable set must be not be undefined");
			this.#$99 && this.#$99.removeWaitable(this);
			this.#$99 = waitableSet;
			waitableSet && waitableSet.addWaitable(this);
		}
		drop() {
			this.join(null);
		}
		async waitForPendingEvent(args) {
			let { cstate } = args;
			if (!cstate) throw TypeError("missing component state");
			if (this.#$99 !== null || this.#$33) throw Error("waitable is already in a set/has a sync waiter");
			this.#$33 = !0;
			try {
				await cstate.waitUntil({
					cancellable: !1,
					readyFn: () => this.hasPendingEvent()
				});
			} finally {
				this.#$33 = !1;
			}
		}
	};
}
let $cm$sharedWaitable;
function $cm$initializeWaitableClass() {
	let Waitable = $cm$sharedWaitable ??= $cm$defineWaitable();
	return class StoreWaitable extends Waitable {};
}
function $cm$defineWaitableSet() {
	return class WaitableSet {
		#$1;
		#$15;
		#$9a = [];
		#$9b = 0;
		target;
		constructor(asyncEventCode, componentIdx) {
			this.#$1 = asyncEventCode;
			if (componentIdx === void 0) throw TypeError("missing/invalid component idx");
			this.#$15 = componentIdx;
			this.target = `component [${this.#$15}] waitable set`;
		}
		componentIdx() {
			return this.#$15;
		}
		numWaitables() {
			return this.#$9a.length;
		}
		numWaiting() {
			return this.#$9b;
		}
		incrementNumWaiting(n) {
			this.#$9b += n ?? 1;
		}
		decrementNumWaiting(n) {
			this.#$9b -= n ?? 1;
		}
		targets() {
			return this.#$9a.map((w) => w.target);
		}
		setTarget(tgt) {
			this.target = tgt;
		}
		shuffleWaitables() {
			this.#$9a = this.#$9a.map((value) => ({
				value,
				sort: Math.random()
			})).sort((a, b) => a.sort - b.sort).map(({ value }) => value);
		}
		removeWaitable(waitable) {
			if (!this.#$9a.find((w) => w === waitable)) return;
			this.#$9a = this.#$9a.filter((w) => w !== waitable);
			return waitable;
		}
		addWaitable(waitable) {
			this.removeWaitable(waitable);
			this.#$9a.push(waitable);
		}
		hasPendingEvent() {
			return this.#$9a.some((waitable) => waitable.hasPendingEvent());
		}
		getPendingEvent() {
			for (let waitable of this.#$9a) {
				if (!waitable.hasPendingEvent()) continue;
				return waitable.getPendingEvent();
			}
			throw Error("no waitables had a pending event");
		}
		#eventAfterWait(keepGoing) {
			return keepGoing ? this.getPendingEvent() : {
				code: this.#$1.TASK_CANCELLED,
				payload0: 0,
				payload1: 0
			};
		}
		tryWait(opts) {
			let { readyFn, task, cancellable } = opts;
			if (task.deliverPendingCancel({ cancellable })) return this.#eventAfterWait(!1);
			let hasPendingEvent = this.hasPendingEvent();
			if (readyFn() && hasPendingEvent) return this.getPendingEvent();
			return null;
		}
		waitUntil(opts) {
			let event = this.tryWait(opts);
			if (event !== null) return event;
			let { readyFn, task, cancellable } = opts;
			let isReady = () => readyFn() && this.hasPendingEvent();
			this.incrementNumWaiting();
			return task.suspendUntil({
				readyFn: isReady,
				cancellable
			}).then((keepGoing) => {
				if (!keepGoing && task.isErrored()) {
					this.decrementNumWaiting();
					throw task.isErrored();
				}
				let readyEvent = this.#eventAfterWait(keepGoing);
				this.decrementNumWaiting();
				return readyEvent;
			}, (err) => {
				this.decrementNumWaiting();
				throw err;
			});
		}
		waitUntilCallback(opts, onEvent) {
			let event = this.tryWait(opts);
			if (event !== null) {
				onEvent(event);
				return;
			}
			let { readyFn, task, cancellable } = opts;
			this.incrementNumWaiting();
			task.suspendUntilCallback({
				readyFn: () => readyFn() && this.hasPendingEvent(),
				cancellable
			}, (keepGoing) => {
				let resumedEvent = this.#eventAfterWait(keepGoing);
				this.decrementNumWaiting();
				onEvent(resumedEvent);
			});
		}
	};
}
let $cm$sharedWaitableSet;
function $cm$initializeWaitableSetClass(asyncEventCode) {
	let WaitableSet = $cm$sharedWaitableSet ??= $cm$defineWaitableSet();
	return class StoreWaitableSet extends WaitableSet {
		constructor(componentIdx) {
			super(asyncEventCode, componentIdx);
		}
	};
}
function $cm$waitableSetNew(context, componentIdx) {
	let { WaitableSet } = context;
	let state = $cm$getOrCreateAsyncState(context.lookup, componentIdx);
	if (!state) throw Error(`missing async state for component idx [${componentIdx}]`);
	let wset = new WaitableSet(componentIdx);
	let rep = state.handles.insert(wset);
	if (typeof rep != "number") throw Error(`invalid/missing waitable set rep [${rep}]`);
	return rep;
}
function $cm$waitableSetWait(context, ctx, waitableSetRep, resultPtr, syncOnly = !1) {
	let { RuntimeError, WaitableSet } = context;
	let { componentIdx, memoryIdx, getMemoryFn } = ctx;
	let taskMeta = $cm$getCurrentTask(context.taskLookup, componentIdx);
	if (!taskMeta) throw Error("invalid/missing async task meta");
	let task = taskMeta.task;
	if (!task) throw Error("invalid/missing async task");
	if (task.componentIdx() !== componentIdx) throw Error(`task component [${task.componentIdx()}] !== executing component [${componentIdx}]`);
	let memory = getMemoryFn();
	let wset = $cm$getOrCreateAsyncState(context.lookup, componentIdx).handles.get(waitableSetRep);
	if (!(wset instanceof WaitableSet)) throw new RuntimeError(`non-waitable set returned from component state handles @ [${waitableSetRep >>> 0}]`);
	let storeEvent = (event) => $cm$storeEventInComponentMemory({
		memory,
		ptr: resultPtr,
		event,
		componentIdx,
		task,
		memoryIdx
	});
	let waitOpts = {
		readyFn: () => !0,
		task,
		cancellable: !1
	};
	let event = syncOnly ? wset.tryWait(waitOpts) : wset.waitUntil(waitOpts);
	if (event === null) return -1;
	if ($cm$isThenable(event)) return event.then(storeEvent);
	return storeEvent(event);
}
function $cm$waitableSetPoll(context, ctx, waitableSetRep, resultPtr) {
	let { RuntimeError, WaitableSet, events: asyncEventCode } = context;
	let { componentIdx, memoryIdx, getMemoryFn } = ctx;
	let taskMeta = $cm$getCurrentTask(context.taskLookup, componentIdx);
	if (!taskMeta) throw Error("invalid/missing current task meta");
	if (taskMeta.componentIdx !== componentIdx) throw Error("task component idx [" + taskMeta.componentIdx + "] != component instance ID [" + componentIdx + "]");
	let task = taskMeta.task;
	if (!task) throw Error("invalid/missing async task in task meta");
	if (task.componentIdx() !== componentIdx) throw Error(`task component idx [${task.componentIdx()}] does not match generated [${componentIdx}]`);
	let cstate = $cm$getOrCreateAsyncState(context.lookup, task.componentIdx());
	let wset = waitableSetRep === 0 ? void 0 : cstate.handles.get(waitableSetRep);
	if (!(wset instanceof WaitableSet)) throw new RuntimeError(`unknown handle index ${waitableSetRep >>> 0}`);
	let event;
	event = wset.hasPendingEvent() ? wset.getPendingEvent() : {
		code: asyncEventCode.NONE,
		payload0: 0,
		payload1: 0
	};
	return $cm$storeEventInComponentMemory({
		event,
		ptr: resultPtr,
		memory: getMemoryFn(),
		componentIdx,
		task,
		memoryIdx
	});
}
function $cm$waitableSetDrop(context, componentIdx, waitableSetRep) {
	let task = $cm$getCurrentTask(context.taskLookup, componentIdx);
	if (!task) throw Error("invalid/missing async task");
	if (task.componentIdx !== componentIdx) throw Error("task component idx [" + task.componentIdx + "] != component instance ID [" + componentIdx + "]");
	let state = $cm$getOrCreateAsyncState(context.lookup, componentIdx);
	if (!state.mayLeave) throw new context.RuntimeError("component instance is not marked as may leave, cannot drop waitable set");
	$cm$removeWaitableSet(context, {
		state,
		waitableSetRep
	});
}
function $cm$removeWaitableSet(context, args) {
	let { RuntimeError, WaitableSet } = context;
	let { state, waitableSetRep } = args;
	if (!state) throw TypeError("missing component state");
	let ws = state.handles.get(waitableSetRep);
	if (!(ws instanceof WaitableSet)) throw new RuntimeError("cannot remove waitable set: no set present with rep [" + (waitableSetRep >>> 0) + "]");
	if (ws.hasPendingEvent()) throw new RuntimeError("waitable set cannot be removed with pending items remaining");
	if (ws.numWaitables() > 0) throw new RuntimeError("waitable set still contains waitables");
	if (ws.numWaiting() > 0) throw new RuntimeError("cannot drop waitable set with waiters");
	state.handles.remove(waitableSetRep);
}
function $cm$waitableJoin(context, componentIdx, waitableRep, waitableSetRep) {
	let { RuntimeError, Waitable, WaitableSet } = context;
	let state = $cm$getOrCreateAsyncState(context.lookup, componentIdx);
	if (!state) throw Error(`invalid/missing async state for component instance [${componentIdx}]`);
	if (!state.mayLeave) throw new RuntimeError("component instance is not marked as may leave, cannot join waitable");
	let waitableObj = state.handles.get(waitableRep);
	if (!waitableObj) throw new RuntimeError(`missing waitable obj (rep [${waitableRep >>> 0}]), component idx [${componentIdx}])`);
	let waitable = waitableObj.getWaitable ? waitableObj.getWaitable() : waitableObj;
	if (!(waitable instanceof Waitable)) throw new RuntimeError("handle does not name a waitable");
	if (waitable.hasSyncWaiter()) throw new RuntimeError($cm$WAITABLE_SYNC_IN_SET);
	let waitableSet = waitableSetRep === 0 ? null : state.handles.get(waitableSetRep);
	if (waitableSetRep !== 0 && !(waitableSet instanceof WaitableSet)) throw new RuntimeError(`missing waitable set [${waitableSetRep >>> 0}] in component idx [${componentIdx}]`);
	waitable.join(waitableSet ?? null);
}
const $cm$asyncBlockedCode = 4294967295;
const $cm$initializeTasksByComponent = () => new Map();
const $cm$initializeCurrentTaskIds = () => [];
const $cm$initializeCurrentComponentIdxs = () => [];
const $cm$initializeCurrentTaskMayBlock = (platform) => {
	if (platform === !1) return !1;
	let Global = platform.Global;
	if (!Global) throw TypeError("async task registers require WebAssembly.Global");
	return new Global({
		value: "i32",
		mutable: !0
	}, 0);
};
const $cm$contextSlotsModule = () => new Uint8Array([
	0,
	97,
	115,
	109,
	1,
	0,
	0,
	0,
	1,
	9,
	2,
	96,
	0,
	1,
	127,
	96,
	1,
	127,
	0,
	2,
	61,
	4,
	7,
	99,
	111,
	110,
	116,
	101,
	120,
	116,
	4,
	103,
	101,
	116,
	48,
	0,
	0,
	7,
	99,
	111,
	110,
	116,
	101,
	120,
	116,
	4,
	115,
	101,
	116,
	48,
	0,
	1,
	7,
	99,
	111,
	110,
	116,
	101,
	120,
	116,
	4,
	103,
	101,
	116,
	49,
	0,
	0,
	7,
	99,
	111,
	110,
	116,
	101,
	120,
	116,
	4,
	115,
	101,
	116,
	49,
	0,
	1,
	3,
	5,
	4,
	0,
	1,
	0,
	1,
	6,
	16,
	3,
	127,
	1,
	65,
	0,
	11,
	127,
	1,
	65,
	0,
	11,
	127,
	1,
	65,
	0,
	11,
	7,
	54,
	7,
	6,
	108,
	111,
	97,
	100,
	101,
	100,
	3,
	0,
	5,
	115,
	108,
	111,
	116,
	48,
	3,
	1,
	5,
	115,
	108,
	111,
	116,
	49,
	3,
	2,
	4,
	103,
	101,
	116,
	48,
	0,
	4,
	4,
	115,
	101,
	116,
	48,
	0,
	5,
	4,
	103,
	101,
	116,
	49,
	0,
	6,
	4,
	115,
	101,
	116,
	49,
	0,
	7,
	10,
	61,
	4,
	12,
	0,
	35,
	0,
	4,
	127,
	35,
	1,
	5,
	16,
	0,
	11,
	11,
	16,
	0,
	35,
	0,
	4,
	64,
	32,
	0,
	36,
	1,
	5,
	32,
	0,
	16,
	1,
	11,
	11,
	12,
	0,
	35,
	0,
	4,
	127,
	35,
	2,
	5,
	16,
	2,
	11,
	11,
	16,
	0,
	35,
	0,
	4,
	64,
	32,
	0,
	36,
	2,
	5,
	32,
	0,
	16,
	3,
	11,
	11
]);
function $cm$resolveThread(context, meta) {
	if (!meta || meta.componentIdx === -1 || !meta.threadID) return;
	let { threads } = $cm$getOrCreateAsyncState(context.lookup, meta.componentIdx);
	let thread = threads.get(meta.threadID);
	return thread && thread.taskID() === meta.taskID ? thread : void 0;
}
function $cm$activeSlots(context, componentIdx, operation) {
	let { registers } = context;
	let own = componentIdx == null ? void 0 : $cm$resolveThread(context, registers[$cm$registerSlot(componentIdx)]);
	let slots = registers.freshContextSlots ?? (own ?? $cm$resolveThread(context, registers.current))?.storage;
	if (!slots) throw Error(`missing/incomplete global current thread meta for component idx [${componentIdx}] during context ${operation}`);
	return slots;
}
function $cm$globalsHolding(registers, storage) {
	return registers.contextSlots?.components.find((globals) => globals.storage === storage);
}
function $cm$loadSlots(globals, next) {
	let previous = globals.storage;
	if (previous === next) return;
	for (let slot = 0; slot < 2; slot++) {
		previous !== void 0 && (previous[slot] = globals.slots[slot].value);
		next !== void 0 && (globals.slots[slot].value = next[slot]);
	}
	globals.storage = next;
	globals.loaded.value = next === void 0 ? 0 : 1;
}
function $cm$syncInstance(context, globals) {
	let { registers } = context;
	if (registers.freshContextSlots !== void 0) {
		$cm$loadSlots(globals, void 0);
		return;
	}
	let own = $cm$resolveThread(context, registers[globals.componentIdx]);
	globals.followsExecutingTask = own === void 0;
	let thread = own ?? $cm$resolveThread(context, registers.current);
	$cm$loadSlots(globals, thread?.componentIdx() === globals.componentIdx ? thread.storage : void 0);
}
function $cm$syncContextSlots(registers) {
	let state = registers.contextSlots;
	if (state === void 0) return;
	for (let globals of state.components) $cm$syncInstance(state.context, globals);
}
function $cm$watchRegister(registers, key, onWrite) {
	let value = registers[key];
	Object.defineProperty(registers, key, {
		enumerable: !0,
		configurable: !0,
		get: () => value,
		set(next) {
			value = next;
			onWrite();
		}
	});
}
function $cm$contextSlotGlobals(context, componentIdx) {
	let { registers } = context;
	let existing = registers.contextSlots?.components.find((globals) => globals.componentIdx === componentIdx);
	if (existing) return existing;
	let wasm = globalThis.WebAssembly;
	if (typeof wasm?.Module != "function" || typeof wasm.Instance != "function") return;
	let exports;
	try {
		exports = new wasm.Instance(new wasm.Module($cm$contextSlotsModule()), { context: {
			get0: $cm$contextGet.bind(null, context, {
				componentIdx,
				slot: 0
			}),
			set0: $cm$contextSet.bind(null, context, {
				componentIdx,
				slot: 0
			}),
			get1: $cm$contextGet.bind(null, context, {
				componentIdx,
				slot: 1
			}),
			set1: $cm$contextSet.bind(null, context, {
				componentIdx,
				slot: 1
			})
		} }).exports;
	} catch {
		return;
	}
	let globals = {
		componentIdx,
		loaded: exports.loaded,
		slots: [exports.slot0, exports.slot1],
		getters: [exports.get0, exports.get1],
		setters: [exports.set0, exports.set1],
		storage: void 0,
		followsExecutingTask: !0
	};
	if (registers.contextSlots === void 0) {
		let components = [];
		registers.contextSlots = {
			context,
			components
		};
		$cm$watchRegister(registers, "freshContextSlots", () => $cm$syncContextSlots(registers));
		$cm$watchRegister(registers, "current", () => {
			for (let other of components) other.followsExecutingTask && $cm$syncInstance(context, other);
		});
	}
	registers.contextSlots.components.push(globals);
	$cm$watchRegister(registers, componentIdx, () => $cm$syncInstance(context, globals));
	$cm$syncInstance(context, globals);
	return globals;
}
const $cm$contextSlotAccessor = (_context, ctx, operation) => {
	let { componentIdx, slot } = ctx;
	if (slot === void 0 || slot < 0 || slot >= 2) throw TypeError("invalid slot");
	let globals = componentIdx === void 0 ? void 0 : $cm$contextSlotGlobals(_context, componentIdx);
	if (globals === void 0) return operation === "get" ? $cm$contextGet.bind(null, _context, ctx) : $cm$contextSet.bind(null, _context, ctx);
	return operation === "get" ? globals.getters[slot] : globals.setters[slot];
};
function $cm$contextSet(_context, ctx, value) {
	let { slot } = ctx;
	if (slot === void 0) throw TypeError("missing slot");
	if (!$cm$typeCheckValidI32(value)) throw Error("invalid value for context set (not valid i32)");
	let storage = $cm$activeSlots(_context, ctx.componentIdx, "set");
	if (slot < 0 || slot >= storage.length) throw Error("invalid slot for current thread");
	let globals = $cm$globalsHolding(_context.registers, storage);
	globals === void 0 ? storage[slot] = value : globals.slots[slot].value = value;
}
function $cm$contextGet(_context, ctx) {
	let { slot } = ctx;
	if (slot === void 0) throw TypeError("missing slot");
	let storage = $cm$activeSlots(_context, ctx.componentIdx, "get");
	if (slot < 0 || slot >= storage.length) throw Error("invalid slot for current thread");
	let globals = $cm$globalsHolding(_context.registers, storage);
	return globals === void 0 ? storage[slot] : globals.slots[slot].value;
}
function $cm$guardCannotLeave(context, componentIdx, fn, freshContextSlots = !1) {
	let { registers } = context;
	return (...args) => {
		let state = $cm$getOrCreateAsyncState(context.lookup, componentIdx);
		let previousMayLeave = state.mayLeave;
		state.mayLeave = !1;
		if (freshContextSlots) {
			let slots = [0, 0];
			registers.freshContextSlots = slots;
			let globals = registers.contextSlots?.components.find((other) => other.componentIdx === componentIdx);
			globals !== void 0 && $cm$loadSlots(globals, slots);
		}
		try {
			return fn(...args);
		} finally {
			freshContextSlots && (registers.freshContextSlots = void 0);
			state.mayLeave = previousMayLeave;
		}
	};
}
const $cm$NONE$1 = [];
const $cm$TASK_INITIAL = "initial";
const $cm$TASK_CANCEL_PENDING = "cancel-pending";
const $cm$TASK_CANCEL_DELIVERED = "cancel-delivered";
const $cm$TASK_RESOLVED = "resolved";
function $cm$defineAsyncTask() {
	return class AsyncTask {
		#$16;
		#$87;
		static State = {
			INITIAL: $cm$TASK_INITIAL,
			CANCELLED: "cancelled",
			CANCEL_PENDING: $cm$TASK_CANCEL_PENDING,
			CANCEL_DELIVERED: $cm$TASK_CANCEL_DELIVERED,
			RESOLVED: $cm$TASK_RESOLVED
		};
		static BlockResult = {
			CANCELLED: "block.cancelled",
			NOT_CANCELLED: "block.not-cancelled"
		};
		#id;
		#$15;
		#$85;
		#$44;
		#$46;
		#$c = !0;
		#$4d = !1;
		#$65;
		#$22;
		#$59 = null;
		#$66 = null;
		#$11;
		#$72;
		#$6c;
		#$13 = !1;
		#$14;
		#$12 = !1;
		#$6d = !1;
		#$27;
		#$73;
		#$53 = null;
		#$52 = null;
		#$4c = void 0;
		#$8 = null;
		#$9 = null;
		#$63 = null;
		#$2d = null;
		#$a = null;
		#$36 = !1;
		#$2a = !1;
		#$8c = !1;
		#$7c = null;
		#$7d = null;
		#$5b = null;
		#$25;
		#$7b = null;
		#$78;
		#$75 = 0;
		#$76 = null;
		#$77 = !1;
		#$8a = null;
		#$29;
		#$91;
		#$20 = !1;
		#$28 = !1;
		#$26 = null;
		get storage() {
			return this.defaultThread().storage;
		}
		cancelled = !1;
		cancelRequested = !1;
		alwaysTaskReturn = !1;
		returnCalls = 0;
		tmpRetI64HighBits = 0;
		constructor(context, store, opts) {
			this.#$16 = context;
			this.#$87 = store;
			this.#id = ++store.id;
			this.#$78 = ++this.#$16.scopeCounter.value;
			store.scopeTasks?.set(this.#$78, this);
			if (opts?.componentIdx === void 0) throw TypeError("missing component id during task creation");
			this.#$15 = opts.componentIdx;
			this.#$85 = $cm$TASK_INITIAL;
			this.#$44 = opts.isAsync ?? !1;
			this.#$46 = opts.isManualAsync ?? !1;
			this.#$65 = opts.preserveFutureResult ?? !1;
			this.#$22 = opts.entryFnName;
			this.#$c = opts.callingWasmExport !== !1;
			if (this.#$44 || this.#$46) {
				this.#ensureCompletionPromise();
				(this.#$59 ??= []).push((results) => {
					if (this.#$5b !== null) return;
					this.#$14 = results;
					this.#$12 = !0;
				});
			}
			opts.callbackFn && (this.#$8 = opts.callbackFn);
			opts.callbackFnName && (this.#$9 = opts.callbackFnName);
			opts.getCalleeParamsFn && (this.#$2d = opts.getCalleeParamsFn);
			opts.parentSubtask && (this.#$5b = opts.parentSubtask);
			opts.errHandling && (this.#$25 = opts.errHandling);
			opts.stringEncoding && (this.#$7d = opts.stringEncoding);
		}
		taskState() {
			return this.#$85;
		}
		id() {
			return this.#id;
		}
		componentIdx() {
			return this.#$15;
		}
		entryFnName() {
			return this.#$22;
		}
		resourceScopeId() {
			return this.#$78;
		}
		addBorrowedHandle() {
			if (this.#$77) throw Error("cannot add a borrow to an exited resource scope");
			this.#$75++;
		}
		removeBorrowedHandle() {
			if (this.#$75 === 0) throw Error("resource borrow count underflow");
			this.#$75--;
		}
		addResourceLender(table, handle) {
			if (this.#$77) throw Error("cannot add a lender to an exited resource scope");
			(this.#$76 ??= []).push({
				table,
				handle
			});
		}
		validateResourceBorrowScope() {
			if (this.#$77) return;
			if (this.#$16.storeTrap.stopped) {
				this.#$76 = null;
				this.#$77 = !0;
				this.#$87.scopeTasks?.delete(this.#$78);
				return;
			}
			if (this.#$75 !== 0) throw new this.#$16.RuntimeError("borrow handles still remain at the end of the call");
			for (let { table, handle } of this.#$76 ?? $cm$NONE$1) {
				let idx = handle * 2;
				let lendCount = table[idx];
				if (!Number.isInteger(lendCount) || lendCount <= 0 || lendCount >= 2 ** 30) throw Error("invalid resource lender state at scope exit");
				table[idx] = lendCount - 1;
			}
			this.#$76 = null;
			this.#$77 = !0;
			this.#$87.scopeTasks?.delete(this.#$78);
		}
		#ensureCompletionPromise() {
			if (this.#$11 === void 0) {
				let { promise, resolve, reject } = $cm$promiseWithResolvers();
				this.#$11 = promise;
				this.#$72 = resolve;
				this.#$6c = reject;
				promise.then($cm$emptyFunc, $cm$emptyFunc);
			}
			return this.#$11;
		}
		#settleCompletionPromise() {
			if (this.#$13 || !this.#$12) return;
			this.#$13 = !0;
			this.#ensureCompletionPromise();
			let resolve = this.#$72;
			let reject = this.#$6c;
			this.#$26 === null ? this.#$6d ? reject(this.#$14) : this.#$65 && this.#$16.FutureValue && this.#$14 instanceof this.#$16.FutureValue ? this.#$14.resolveAsValue(resolve) : resolve(this.#$14) : reject(this.#$26);
		}
		completionPromise() {
			return this.#ensureCompletionPromise();
		}
		settleCompletion() {
			this.#settleCompletionPromise();
		}
		exitPromise() {
			if (this.#$27 === void 0) {
				if (this.#$28) this.#$27 = Promise.resolve();
				else {
					let { promise, resolve } = $cm$promiseWithResolvers();
					this.#$27 = promise;
					this.#$73 = resolve;
				}
			}
			return this.#$27;
		}
		waitForProgress() {
			let { promise, resolve } = $cm$promiseWithResolvers();
			(this.#$66 ??= []).push(resolve);
			return promise;
		}
		notifyProgress() {
			let waiters = this.#$66;
			if (waiters === null) return;
			this.#$66 = null;
			for (let resolve of waiters) resolve();
		}
		isAsync() {
			return this.#$44;
		}
		isManualAsync() {
			return this.#$46;
		}
		isSync() {
			return !this.isAsync();
		}
		getErrHandling() {
			return this.#$25;
		}
		hasCallback() {
			return this.#$8 !== null;
		}
		getReturnMemoryIdx() {
			return this.#$53;
		}
		setReturnMemoryIdx(idx) {
			if (idx === null) return;
			this.#$53 = idx;
		}
		getReturnMemory() {
			return this.#$52;
		}
		getReturnStringEncoding() {
			return this.#$7d;
		}
		getLiftMemory() {
			return this.#$4c;
		}
		setLiftMemory(m) {
			this.#$4c = m;
		}
		setReturnMemory(m) {
			if (m === null) return;
			this.#$52 = m;
		}
		setReturnLowerFns(fns) {
			this.#$7b = fns;
		}
		getReturnLowerFns() {
			return this.#$7b;
		}
		setCalleeIsAsync(value) {
			if (typeof value != "boolean") throw TypeError("callee async state must be a boolean");
			this.#$a = value;
		}
		setParentSubtask(subtask) {
			if (!subtask || !this.#$16.AsyncSubtask || !(subtask instanceof this.#$16.AsyncSubtask)) return;
			if (this.#$5b) throw Error("parent subtask can only be set once");
			this.#$5b = subtask;
		}
		getParentSubtask() {
			return this.#$5b;
		}
		getRootTask() {
			let currentSubtask = this.getParentSubtask();
			let task = this;
			for (; currentSubtask;) {
				task = currentSubtask.getParentTask();
				currentSubtask = task.getParentSubtask();
			}
			return task;
		}
		setPostReturnFn(f) {
			if (!f) return;
			if (this.#$63) throw Error("postReturn fn can only be set once");
			this.#$63 = f;
		}
		setCallbackFn(f, name) {
			if (!f) return;
			if (this.#$8) throw Error("callback fn can only be set once");
			this.#$8 = f;
			this.#$9 = name;
		}
		getCallbackFnName() {
			if (!this.#$9) return;
			return this.#$9;
		}
		runCallbackFn(...args) {
			if (!this.#$8) throw Error("no callback function has been set for task");
			if (this.#$8._jcoMaySuspend === !1) return $cm$withCurrentTaskMeta(this.#$16.registers, {
				taskID: this.#id,
				threadID: this.defaultThread().id(),
				componentIdx: this.#$15,
				fn: () => this.#$8.apply(null, args)
			});
			return $cm$withCurrentTaskMetaAsync(this.#$16.registers, {
				taskID: this.#id,
				threadID: this.defaultThread().id(),
				componentIdx: this.#$15,
				fn: () => this.#$8.apply(null, args)
			});
		}
		getCalleeParams() {
			if (!this.#$2d) throw Error("missing/invalid getCalleeParamsFn");
			return this.#$2d();
		}
		mayBlock() {
			return this.isAsync() || this.isManualAsync() || this.isResolvedState() || this.#$2a;
		}
		setFuncTypeIsAsync(v) {
			this.#$2a = v;
		}
		beginSyncCall() {
			if (this.#$8c || this.#$2a || this.#$15 === -1 || this.isResolvedState()) return;
			this.#$8c = !0;
			$cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15).beginSyncCall(this);
		}
		#beginGuestSyncCall() {
			this.#$c && this.beginSyncCall();
		}
		#endSyncCall() {
			if (!this.#$8c) return;
			this.#$8c = !1;
			$cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15).endSyncCall(this);
		}
		setReturnResultTypeIdx(v) {
			this.#$7c = v;
		}
		returnResultTypeIdx() {
			return this.#$7c;
		}
		mayEnter(task) {
			let cstate = $cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
			if (cstate.hasBackpressure()) return !1;
			if (!cstate.callingSyncImport()) return !1;
			if (!Reflect.get(cstate, "callingSyncExport") || task.isAsync) return !1;
			return !0;
		}
		enterSync() {
			if (this.needsExclusiveLock()) {
				let cstate = $cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
				cstate.isExclusivelyLocked() ? this.#$4d = !0 : cstate.exclusiveLock(this.#id);
			}
			this.#indexImplicitThread();
			this.#beginGuestSyncCall();
			return !0;
		}
		tryEnter() {
			if (this.#$20) throw Error(`task with ID [${this.#id}] should not be entered twice`);
			if (this.deliverPendingCancel({ cancellable: !0 })) {
				this.cancel();
				return !1;
			}
			let cstate = $cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
			if (!this.#isAsyncEntry()) {
				this.#$20 = !0;
				this.#indexImplicitThread();
				this.#beginGuestSyncCall();
				return !0;
			}
			if (cstate.numWaitingToEnter() > 0 || !this.#mayEnter(cstate)) return null;
			this.needsExclusiveLock() && cstate.exclusiveLock(this.#id);
			if (this.deliverPendingCancel({ cancellable: !0 })) {
				cstate.exclusiveRelease(this.#id);
				this.cancel();
				return !1;
			}
			this.#$20 = !0;
			this.#indexImplicitThread();
			this.#beginGuestSyncCall();
			return !0;
		}
		async enter(opts) {
			if (opts?.isHost) return this.enterHost();
			if (this.#$20) throw Error(`task with ID [${this.#id}] should not be entered twice`);
			if (this.deliverPendingCancel({ cancellable: !0 })) {
				this.cancel();
				return !1;
			}
			let cstate = $cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
			if (!this.#isAsyncEntry()) {
				this.#$20 = !0;
				this.#indexImplicitThread();
				this.#beginGuestSyncCall();
				return this.#$20;
			}
			let entered = !1;
			try {
				entered = await this.#enterImplicitThread(cstate);
				return entered;
			} finally {
				entered || this.endInitialInvocation();
			}
		}
		endInitialInvocation() {
			if (!this.#$36) return;
			this.#$36 = !1;
			$cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15).endEntry(this.#id);
		}
		endFirstSlice() {
			this.endInitialInvocation();
		}
		endInitialInvocationOnBlock() {
			let task = this;
			for (;;) {
				task.endInitialInvocation();
				let subtask = task.getParentSubtask();
				if (!subtask || subtask.isAsync) return;
				task = subtask.getParentTask();
			}
		}
		#isAsyncEntry() {
			return this.#$15 !== -1 && this.#$c && this.#$2a;
		}
		#mayEnter(cstate) {
			if (cstate.entrySlotBusy(this.#id) || cstate.hasBackpressure()) return !1;
			return !this.needsExclusiveLock() || !cstate.isExclusivelyLocked();
		}
		async #enterImplicitThread(cstate) {
			cstate.numWaitingToEnter() === 0 && cstate.entrySlotBusy(this.#id) && await cstate.waitForEntrySlot(this.#id);
			try {
				return await this.#enterImplicitThreadAfterSlotWait(cstate);
			} finally {
				cstate.passEntrySlot(this.#id);
			}
		}
		async #enterImplicitThreadAfterSlotWait(cstate) {
			if (this.isResolvedState() || this.isCancelled()) return !1;
			let keepGoing = !0;
			if (cstate.numWaitingToEnter() > 0 || !this.#mayEnter(cstate)) {
				cstate.passEntrySlot(this.#id);
				cstate.addWaitingToEnter();
				try {
					do
						keepGoing = await this.waitUntil({
							readyFn: () => this.#mayEnter(cstate),
							cancellable: !0
						});
					while (keepGoing && !this.isResolvedState() && !this.isCancelled() && !this.#mayEnter(cstate));
				} finally {
					cstate.removeWaitingToEnter();
				}
				if (this.isResolvedState() || this.isCancelled()) return !1;
				if (!keepGoing && this.#$85 === $cm$TASK_CANCEL_DELIVERED) {
					this.cancel();
					return !1;
				}
			}
			try {
				cstate.throwIfInterrupted();
			} catch (err) {
				this.setErrored(err);
				return !1;
			}
			if (!keepGoing) return !1;
			if (this.deliverPendingCancel({ cancellable: !0 })) {
				this.cancel();
				return !1;
			}
			this.needsExclusiveLock() && cstate.exclusiveLock(this.#id);
			cstate.beginEntry(this.#id);
			this.#$36 = !0;
			this.#$20 = !0;
			this.#indexImplicitThread();
			this.#beginGuestSyncCall();
			return this.#$20;
		}
		isRunningState() {
			return this.#$85 !== $cm$TASK_RESOLVED;
		}
		isResolvedState() {
			return this.#$85 === $cm$TASK_RESOLVED;
		}
		isResolved() {
			return this.#$85 === $cm$TASK_RESOLVED;
		}
		isExited() {
			return this.#$28;
		}
		hasEntered() {
			return this.#$20;
		}
		async waitUntil(opts) {
			let { readyFn, cancellable } = opts;
			return await this.suspendUntil({
				readyFn,
				cancellable
			});
		}
		async yieldUntil(opts) {
			let { readyFn, cancellable } = opts;
			return {
				code: await this.immediateSuspend({
					readyFn,
					cancellable
				}) ? this.#$16.events.NONE : this.#$16.events.TASK_CANCELLED,
				payload0: 0,
				payload1: 0
			};
		}
		async suspendUntil(opts) {
			let { cancellable, readyFn } = opts;
			if (this.deliverPendingCancel({ cancellable })) return !1;
			return await this.immediateSuspendUntil({
				readyFn,
				cancellable
			});
		}
		suspendUntilCallback(opts, onResume) {
			let { cancellable, readyFn } = opts;
			if (this.deliverPendingCancel({ cancellable })) {
				onResume(!1);
				return;
			}
			$cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15).suspendTask({
				task: this,
				cancellable: !!cancellable,
				readyFn: () => {
					if (cancellable && this.#$85 === $cm$TASK_CANCEL_PENDING) return !0;
					return readyFn();
				},
				onResume: (keepGoing) => {
					keepGoing && this.deliverPendingCancel({ cancellable }) && (keepGoing = !1);
					onResume(keepGoing);
				}
			});
		}
		async immediateSuspendUntil(opts) {
			let { cancellable, readyFn } = opts;
			if (readyFn() && this.#$16.determinism === "random" && $cm$coinFlip()) return !0;
			return await this.immediateSuspend({
				cancellable,
				readyFn
			});
		}
		async immediateSuspend(opts) {
			let cstate = $cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
			let thread = this.#$20 ? cstate.threads.get($cm$readTaskRegister(this.#$16.registers, this.#$15).threadID) : this.defaultThread();
			if (!thread || thread.task() !== this) throw Error("invalid current thread for wait");
			return thread.suspend({
				...opts,
				releaseLock: !1
			});
		}
		deliverPendingCancel(opts) {
			let { cancellable } = opts;
			if (cancellable && this.#$85 === $cm$TASK_CANCEL_PENDING) {
				this.#$85 = $cm$TASK_CANCEL_DELIVERED;
				return !0;
			}
			return !1;
		}
		isCancelled() {
			return this.cancelled;
		}
		cancellationRequested() {
			return this.cancelRequested;
		}
		requestCancellation() {
			if (this.isResolvedState() || this.cancelRequested) return;
			this.cancelRequested = !0;
			if (this.#$85 === $cm$TASK_INITIAL) {
				this.#$85 = $cm$TASK_CANCEL_PENDING;
				if (!this.#$20) {
					this.deliverPendingCancel({ cancellable: !0 });
					this.cancel();
					let cstate = $cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
					cstate.resumeTaskByID(this.#id);
					cstate.cancelExclusiveLockWaiter(this.#id);
					this.exit({ skipExclusiveLockCheck: !0 });
					return;
				}
			}
			$cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15).runTickLoop();
		}
		cancel(args) {
			if (this.taskState() !== $cm$TASK_CANCEL_DELIVERED) throw new this.#$16.RuntimeError("`task.cancel` called by task which has not been cancelled");
			this.validateResourceBorrowScope();
			this.cancelled = !0;
			this.onResolve(args?.error ?? null);
			this.#$85 = $cm$TASK_RESOLVED;
			this.#endSyncCall();
			this.#$20 || this.notifyProgress();
		}
		onResolve(taskValue) {
			let handlers = this.#$59 ?? $cm$NONE$1;
			this.#$59 = null;
			for (let f of handlers) try {
				f(taskValue);
			} catch (err) {
				throw err;
			}
			if (this.#$6d) {
				this.#$5b?.reject(taskValue);
				return;
			}
			let parentSubtaskPending = this.#$5b && !this.#$5b.isResolved();
			let taskReturned = !this.isCancelled();
			if (parentSubtaskPending && taskReturned) {
				let meta = this.#$5b.getCallMetadata();
				if (meta.returnFn && !meta.returnFnCalled) {
					let callerTask = this.#$5b.getParentTask();
					meta.returnFnResult = $cm$withCurrentTaskMeta(this.#$16.registers, {
						taskID: callerTask.id(),
						threadID: meta.callerThreadID,
						componentIdx: callerTask.componentIdx(),
						fn: () => meta.returnFn.apply(null, [taskValue, meta.resultPtr])
					});
					meta.returnFnCalled = !0;
				}
			}
			if (this.#$63 && taskReturned) try {
				$cm$withCurrentTaskMeta(this.#$16.registers, {
					taskID: this.#id,
					threadID: this.defaultThread().id(),
					componentIdx: this.#$15,
					fn: () => this.#$63(taskValue)
				});
			} catch (err) {
				err = $cm$postReturnTrap(this.#$16.postReturn, this.#$15, err);
				this.reject(err);
				throw err;
			}
			parentSubtaskPending && this.#$5b.onResolve(taskValue);
		}
		registerOnResolveHandler(f) {
			(this.#$59 ??= []).push(f);
		}
		isRejected() {
			return this.#$6d;
		}
		isErrored() {
			return this.#$26;
		}
		setErrored(err) {
			this.#$26 === null && (this.#$26 = err);
		}
		stop(err) {
			this.reject(err);
			this.#$12 = !0;
			this.#settleCompletionPromise();
		}
		reject(taskErr) {
			this.setErrored(taskErr);
			if (this.#$6d) return;
			if (this.isResolvedState()) {
				this.#$6d = !0;
				this.#$26 = taskErr;
				let parentTask = this.#$5b?.getParentTask();
				parentTask && parentTask.reject(taskErr);
				return;
			}
			this.#$6d = !0;
			this.cancelRequested = !0;
			this.#$85 = $cm$TASK_CANCEL_PENDING;
			this.deliverPendingCancel({ cancellable: !0 });
			this.cancel({ error: taskErr });
			this.#$28 && this.#$29 === void 0 && this.#settleCompletionPromise();
		}
		resolve(results) {
			if (this.#$85 === $cm$TASK_RESOLVED) {
				if (this.#$26 !== null) throw this.#$26;
				throw new this.#$16.RuntimeError("task has already resolved");
			}
			this.validateResourceBorrowScope();
			this.#$85 = $cm$TASK_RESOLVED;
			this.#endSyncCall();
			switch (results.length) {
				case 0:
					this.onResolve(void 0);
					break;
				case 1:
					this.onResolve(results[0]);
					break;
				default: throw Error("unexpected number of results");
			}
		}
		exit(args) {
			this.endInitialInvocation();
			this.#endSyncCall();
			if (this.#$28) throw Error("task has already exited");
			this.validateResourceBorrowScope();
			let state = this.#$15 === -1 ? null : $cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
			if (!state && this.#$15 !== -1) throw Error("missing async state for component [" + this.#$15 + "]");
			if (state && !args?.skipExclusiveLockCheck && !this.#$4d && this.needsExclusiveLock() && !state.exclusivelyLockedBy(this.#id)) throw Error(`task [${this.#id}] exit: component [${this.#$15}] should have been exclusively locked by it`);
			state && state.exclusiveRelease(this.#id);
			this.notifyProgress();
			try {
				this.#$5b === null && (this.#$44 || this.#$46) && this.#settleCompletionPromise();
				this.#$73?.();
			} catch (err) {
				console.error("error during task exit handler", err);
				throw err;
			}
			this.#$28 = !0;
			this.removeThread(this.defaultThread());
			this.#$29 !== void 0 && $cm$clearCurrentThread(this.#$16.clearing, this.#$15, this.#id, { preserveTask: !0 });
		}
		needsExclusiveLock() {
			if (this.#$15 === -1) return !1;
			if (!this.#$c) return !1;
			if (!this.#$2a) return !1;
			return !this.#liftIsAsync() || this.hasCallback();
		}
		#liftIsAsync() {
			return this.#$a ?? this.#$44;
		}
		createSubtask(args) {
			let { componentIdx, childTask, callMetadata, fnName, isAsync, isManualAsync } = args;
			if (!$cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15)) throw Error(`invalid/missing async state for component idx [${componentIdx}]`);
			let { AsyncSubtask, Waitable } = this.#$16;
			if (!AsyncSubtask || !Waitable) throw TypeError("this task context does not support subtasks");
			let waitable = new Waitable({
				componentIdx: this.#$15,
				target: `subtask (internal ID [${this.#id}])`
			});
			let newSubtask = new AsyncSubtask({
				componentIdx,
				childTask,
				parentTask: this,
				callMetadata,
				isAsync,
				isManualAsync,
				fnName,
				waitable
			});
			(this.#$8a ??= []).push(newSubtask);
			newSubtask.setTarget(`subtask (internal ID [${newSubtask.id()}], waitable [${waitable.idx()}], component [${componentIdx}])`);
			return newSubtask;
		}
		getLatestSubtask() {
			return this.#$8a?.at(-1);
		}
		getSubtaskByWaitableRep(rep) {
			if (rep === void 0) throw TypeError("missing rep");
			return this.#$8a?.find((s) => s.waitableRep() === rep);
		}
		currentSubtask() {
			if (this.#$8a === null || this.#$8a.length === 0) return;
			return this.#$8a?.at(-1);
		}
		removeSubtask(subtask) {
			let subtasks = this.#$8a;
			if (subtasks === null || subtasks.length === 0) throw Error("cannot end current subtask: no current subtask");
			subtasks[subtasks.length - 1] === subtask ? subtasks.pop() : this.#$8a = subtasks.filter((t) => t !== subtask);
			return subtask;
		}
		cancellationPending() {
			return this.#$85 === $cm$TASK_CANCEL_PENDING;
		}
		enterHost() {
			if (this.#$20) throw Error(`task with ID [${this.#id}] should not be entered twice`);
			if (this.deliverPendingCancel({ cancellable: !0 })) {
				this.cancel();
				return !1;
			}
			$cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
			this.#$20 = !0;
			let parentTask = this.#$5b?.getParentTask();
			(parentTask?.taskState() === $cm$TASK_CANCEL_DELIVERED || parentTask && !parentTask.hasCallback()) && parentTask.notifyProgress();
			return this.#$20;
		}
		defaultThread() {
			return this.#$29;
		}
		removeThread(thread) {
			this.settleCompletion();
			let cstate = this.#$15 === -1 ? null : $cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
			cstate && thread.hasIndex() && cstate.threads.remove(thread.id());
			if (this.#$91) {
				this.#$91[this.#$91.length - 1] === thread ? this.#$91.pop() : this.#$91 = this.#$91.filter((t) => t !== thread);
				this.#$29 = this.#$91[0];
			} else this.#$29 === thread && (this.#$29 = void 0);
			$cm$syncContextSlots(this.#$16.registers);
			cstate && this.#$29 === void 0 && !this.isResolvedState() && !this.isRejected() && cstate.noteUnresolvedExit(this);
			cstate?.checkSyncCallBlocked();
			this.#$28 && this.#$29 === void 0 && $cm$clearCurrentThread(this.#$16.clearing, this.#$15, this.#id);
		}
		addThread(thread, opts) {
			this.#$15 === -1 && thread.setId(++this.#$87.hostThreadID);
			this.#$91 ? this.#$91.push(thread) : this.#$29 && (this.#$91 = [this.#$29, thread]);
			this.#$29 ??= thread;
			this.#$15 !== -1 && !opts?.indexOnEntry && this.#insertThread(thread);
			return thread;
		}
		#insertThread(thread) {
			let cstate = $cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
			thread.setId(cstate.threads.insert(thread));
			$cm$syncContextSlots(this.#$16.registers);
		}
		#indexImplicitThread() {
			let thread = this.defaultThread();
			if (this.#$15 === -1 || !thread || thread.hasIndex()) return;
			this.#insertThread(thread);
		}
		calleeIsAsync() {
			return this.#$a === !0;
		}
	};
}
let $cm$sharedAsyncTask;
function $cm$initializeAsyncTaskClass(context) {
	let AsyncTask = $cm$sharedAsyncTask ??= $cm$defineAsyncTask();
	let store = {
		id: 0n,
		hostThreadID: 0,
		scopeTasks: context.canCreateBorrowHandles === !1 ? void 0 : context.scopeTasks
	};
	class ContextAsyncTask extends AsyncTask {
		constructor(options) {
			super(context, store, options);
		}
	}
	return $cm$withConstructorStatics(ContextAsyncTask, {
		_ID: {
			get: () => store.id,
			set: (id) => {
				store.id = id;
			},
			enumerable: !0
		},
		State: {
			value: { ...AsyncTask.State },
			enumerable: !0
		},
		BlockResult: {
			value: { ...AsyncTask.BlockResult },
			enumerable: !0
		}
	});
}
const $cm$NONE = [];
function $cm$defineAsyncSubtask() {
	return class AsyncSubtask {
		#$16;
		static State = {
			STARTING: 0,
			STARTED: 1,
			RETURNED: 2,
			CANCELLED_BEFORE_STARTED: 3,
			CANCELLED_BEFORE_RETURNED: 4
		};
		#id;
		#$85 = 0;
		#$15;
		#$5c;
		#$f = null;
		#$d = !1;
		#$4a = null;
		#$98;
		#$8 = null;
		#$63 = null;
		#$58 = null;
		#$7 = {};
		#$74 = !1;
		#$59 = null;
		#$5a = null;
		#$79 = null;
		#$7a = !1;
		#$3f = null;
		fnName;
		target;
		isAsync;
		isManualAsync;
		cancelProgress = null;
		constructor(context, store, args) {
			this.#$16 = context;
			if (typeof args.componentIdx != "number") throw Error("invalid componentIdx for subtask creation");
			this.#$15 = args.componentIdx;
			this.#id = ++store.id;
			this.fnName = args.fnName;
			if (!args.parentTask) throw Error("missing parent task during subtask creation");
			this.#$5c = args.parentTask;
			args.childTask && (this.#$f = args.childTask);
			if (!args.waitable) throw Error("missing/invalid waitable");
			this.#$98 = args.waitable;
			args.callMetadata && (this.#$7 = args.callMetadata);
			this.#$4a = [];
			this.target = args.target;
			this.isAsync = args.isAsync;
			this.isManualAsync = args.isManualAsync;
		}
		id() {
			return this.#id;
		}
		parentTaskID() {
			return this.#$5c?.id();
		}
		childTaskID() {
			return this.#$f?.id();
		}
		state() {
			return this.#$85;
		}
		getWaitable() {
			return this.#$98;
		}
		waitable() {
			return this.#$98;
		}
		waitableRep() {
			return this.#$98.idx();
		}
		ensureHandle() {
			let existing = this.#$98.idx();
			if (existing != null) return existing;
			let idx = this.#getComponentState().handles.insert(this);
			this.#$98.setIdx(idx);
			this.#$98.setTarget(`waitable for subtask (waitable id [${idx}], subtask internal ID [${this.id()}])`);
			return idx;
		}
		join(set) {
			return this.#$98.join(set);
		}
		getPendingEvent() {
			return this.#$98.getPendingEvent();
		}
		hasPendingEvent() {
			return this.#$98.hasPendingEvent();
		}
		setPendingEvent(fn) {
			return this.#$98.setPendingEvent(fn);
		}
		setTarget(tgt) {
			this.target = tgt;
		}
		getResult() {
			if (!this.#$7a) throw Error("subtask result has not been set");
			return this.#$79;
		}
		setResult(v) {
			if (this.#$7a) throw Error("subtask result has already been set");
			this.#$79 = v;
			this.#$7a = !0;
		}
		componentIdx() {
			return this.#$15;
		}
		setChildTask(t) {
			if (!t) throw Error("cannot set missing/invalid child task on subtask");
			if (this.#$f) throw Error("child task is already set on subtask");
			if (this.#$5c === t) throw Error("parent cannot be child");
			this.#$f = t;
		}
		getChildTask() {
			return this.#$f;
		}
		getParentTask() {
			return this.#$5c;
		}
		setCallbackFn(f, _name) {
			if (!f) return;
			if (this.#$8) throw Error("callback fn can only be set once");
			this.#$8 = f;
		}
		getCallbackFnName() {
			return this.#$8?.name;
		}
		setPostReturnFn(f) {
			if (!f) return;
			if (this.#$63) throw Error("postReturn fn can only be set once");
			this.#$63 = f;
		}
		setOnProgressFn(f) {
			if (this.#$58) throw Error("on progress fn can only be set once");
			this.#$58 = f;
		}
		isNotStarted() {
			return this.#$85 == 0;
		}
		cancellationRequested() {
			return this.#$d;
		}
		requestCancellation() {
			if (this.#$d) throw Error("cancellation has already been requested for this subtask");
			this.#$d = !0;
			if (this.#$74) return;
			if (this.#$f) {
				this.#$f.requestCancellation();
				return;
			}
			this.onResolve(null);
			this.#disposeHostPendingResult();
		}
		setHostPendingResult(v) {
			if (!$cm$isPromiseLike(v)) return;
			this.#$3f = v;
			this.#$74 && this.#$85 !== 2 && this.#disposeHostPendingResult();
		}
		#disposeHostPendingResult() {
			let pending = this.#$3f;
			if (!pending) return;
			this.#$3f = null;
			$cm$disposeHostValue(this.#$16.disposeSymbol, pending);
		}
		registerOnStartHandler(f) {
			(this.#$5a ??= []).push(f);
		}
		onStart(args) {
			this.#$58?.();
			this.#$5c.notifyProgress();
			this.#$85 = 1;
			let result;
			this.#$7.startFn && (result = this.#$7.startFn.apply(null, args?.startFnParams ?? []));
			return result;
		}
		registerOnResolveHandler(f) {
			(this.#$59 ??= []).push(f);
		}
		reject(subtaskErr) {
			if (this.#$74) return;
			this.#$58?.();
			if (this.#$85 >= 2) throw Error("cannot reject a completed subtask");
			this.#$85 = this.#$85 === 0 ? 3 : 4;
			this.#$74 = !0;
			this.#$3f = null;
			this.#$5c.removeSubtask(this);
			this.#$5c.reject(subtaskErr);
		}
		onResolve(subtaskValue) {
			if (this.#$74) throw Error("subtask has already been resolved");
			this.#$58?.();
			if (subtaskValue === null && this.#$d) {
				if (this.#$85 >= 2) throw Error("resolved subtask must have been started before cancellation");
				this.#$85 = this.#$85 === 0 ? 3 : 4;
			} else {
				if (this.#$85 !== 1) throw Error("resolved subtask must have been started before completion");
				this.#$85 = 2;
				this.#$3f = null;
			}
			this.setResult(subtaskValue);
			for (let f of this.#$59 ?? $cm$NONE) try {
				f(subtaskValue);
			} catch (err) {
				console.error("error during subtask resolve handler", err);
				throw err;
			}
			let callMetadata = this.getCallMetadata();
			let memory = callMetadata.memory ?? this.#$5c?.getReturnMemory() ?? $cm$lookupMemories(this.#$16.memories, { componentIdx: this.#$5c.componentIdx() })[0]?.memory;
			if (this.#$85 === 2 && callMetadata && !callMetadata.returnFn && (this.isAsync || callMetadata.funcTypeIsAsync) && callMetadata.resultPtr && memory) {
				let { resultPtr, realloc } = callMetadata;
				let lowers = callMetadata.lowers;
				lowers && lowers.length > 0 && lowers[0]({
					componentIdx: this.#$15,
					memory,
					realloc,
					vals: [subtaskValue],
					storagePtr: resultPtr,
					stringEncoding: callMetadata.stringEncoding
				});
			}
			this.#$74 = !0;
			this.#$5c.removeSubtask(this);
			if (!this.isAsync) {
				this.deliverResolve();
				let rep = this.waitableRep();
				if (rep) try {
					if (this.#getComponentState().handles.remove(rep) !== this) throw Error("unexpectedly received non-self Subtask from handle removal");
					this.drop();
				} catch {}
			}
		}
		getStateNumber() {
			return this.#$85;
		}
		isReturned() {
			return this.#$85 === 2;
		}
		getCallMetadata() {
			return this.#$7;
		}
		isResolved() {
			return this.#$85 >= 2;
		}
		addLender(handle) {
			if (!handle || typeof handle.lends != "number") throw Error("missing/invalid lender handle [" + handle + "]");
			if (this.#$4a === null || this.isResolved()) throw Error("subtask has no lendors or has already been resolved");
			handle.lends++;
			this.#$4a.push(handle);
		}
		deliverResolve() {
			if (this.resolveDelivered() || !this.isResolved()) throw Error("subtask cannot deliver resolution twice, and the subtask must be resolved");
			for (let lender of this.#$4a) lender.lends--;
			this.#$4a = null;
		}
		resolveDelivered() {
			if (this.#$4a === null && !this.isResolved()) throw Error("invalid subtask state, lenders missing and subtask has not been resolved");
			return this.#$4a === null;
		}
		drop() {
			if (!this.#$98) throw Error("missing/invalid inner waitable");
			if (!this.resolveDelivered()) throw new this.#$16.RuntimeError("cannot drop a subtask which has not yet resolved");
			this.#$98 && this.#$98.drop();
		}
		#getComponentState() {
			let state = $cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
			if (!state) throw Error("invalid/missing async state for component [" + this.#$15 + "]");
			return state;
		}
		getWaitableHandleIdx() {
			if (!this.#$98) throw Error("missing/invalid waitable");
			return this.waitableRep();
		}
	};
}
let $cm$sharedAsyncSubtask;
function $cm$initializeAsyncSubtaskClass(context) {
	let AsyncSubtask = $cm$sharedAsyncSubtask ??= $cm$defineAsyncSubtask();
	let store = { id: 0n };
	class ContextAsyncSubtask extends AsyncSubtask {
		constructor(options) {
			super(context, store, options);
		}
	}
	return $cm$withConstructorStatics(ContextAsyncSubtask, {
		_ID: {
			get: () => store.id,
			set: (id) => {
				store.id = id;
			},
			enumerable: !0
		},
		State: {
			value: { ...AsyncSubtask.State },
			enumerable: !0
		}
	});
}
function $cm$subtaskDrop(_context, componentIdx, subtaskWaitableRep) {
	let cstate = $cm$getOrCreateAsyncState(_context.lookup, componentIdx);
	if (!cstate.mayLeave) throw new _context.RuntimeError("component is not marked as may leave, cannot drop subtask");
	let subtask = cstate.handles.get(subtaskWaitableRep);
	if (!(subtask instanceof _context.AsyncSubtask)) throw new _context.RuntimeError("invalid subtask handle for drop");
	cstate.handles.remove(subtaskWaitableRep);
	subtask.drop();
}
function $cm$subtaskCancel(_context, componentIdx, isAsync, subtaskRep, slowOnly = !1) {
	let state = $cm$getOrCreateAsyncState(_context.lookup, componentIdx);
	if (!state.mayLeave) throw new _context.RuntimeError("component instance is not marked as may leave, cannot cancel subtask");
	let subtask = state.handles.get(subtaskRep);
	if (!(subtask instanceof _context.AsyncSubtask)) throw new _context.RuntimeError("missing/invalid subtask [" + subtaskRep + "] specified for cancel in component instance");
	if (subtask.resolveDelivered()) throw new _context.RuntimeError("`subtask.cancel` called after terminal status delivered");
	if (subtask.waitable().isInSet()) throw new _context.RuntimeError($cm$WAITABLE_SYNC_IN_SET);
	let finishCancel = () => {
		subtask.hasPendingEvent() && subtask.getPendingEvent();
		subtask.resolveDelivered() || subtask.deliverResolve();
		return subtask.getStateNumber();
	};
	if (subtask.cancellationRequested()) {
		if (!slowOnly) throw new _context.RuntimeError("cancellation has already been requested for this subtask");
		if (subtask.isResolved()) return finishCancel();
		if (subtask.cancelProgress) {
			let progress = subtask.cancelProgress;
			subtask.cancelProgress = null;
			return progress.then(() => {
				if (subtask.isResolved()) return finishCancel();
				if (isAsync) return 4294967295;
				let { taskID } = $cm$readTaskRegister(_context.registers, componentIdx);
				let taskMeta = $cm$getCurrentTask(_context, componentIdx, taskID);
				if (!taskMeta || !taskMeta.task) throw Error("invalid/missing async task");
				return $cm$waitSynchronously(subtask.waitable(), taskMeta.task.waitUntil({
					cancellable: !1,
					readyFn: () => subtask.isResolved()
				})).then(finishCancel);
			});
		}
		let { taskID } = $cm$readTaskRegister(_context.registers, componentIdx);
		let taskMeta = $cm$getCurrentTask(_context, componentIdx, taskID);
		if (!taskMeta || !taskMeta.task) throw Error("invalid/missing async task");
		return $cm$waitSynchronously(subtask.waitable(), taskMeta.task.waitUntil({
			cancellable: !1,
			readyFn: () => subtask.isResolved()
		})).then(finishCancel);
	}
	let cancellationWillCompleteAsync = !1;
	if (!subtask.isResolved()) {
		let childTask = subtask.getChildTask();
		subtask.requestCancellation();
		if (!subtask.isResolved() && childTask?.hasCallback()) {
			let childState = $cm$getOrCreateAsyncState(_context.lookup, childTask.componentIdx());
			if (childState.suspendedTaskCancellable(childTask.id()) && childState.suspendedTaskReady(childTask.id())) {
				let progress = childTask.waitForProgress();
				if (!childState.resumeTaskByID(childTask.id())) throw Error("failed to resume cancelled callback task");
				cancellationWillCompleteAsync = !0;
				subtask.cancelProgress = progress;
			}
		}
		if (!subtask.isResolved()) {
			if (isAsync) return cancellationWillCompleteAsync ? 4294967294 : 4294967295;
			if (!slowOnly) return 4294967294;
			let { taskID } = $cm$readTaskRegister(_context.registers, componentIdx);
			let taskMeta = $cm$getCurrentTask(_context, componentIdx, taskID);
			if (!taskMeta || !taskMeta.task) throw Error("invalid/missing async task");
			return $cm$waitSynchronously(subtask.waitable(), taskMeta.task.waitUntil({
				cancellable: !1,
				readyFn: () => subtask.isResolved()
			})).then(finishCancel);
		}
	}
	return finishCancel();
}
function $cm$lowerImport(_context, args, ...params) {
	let { componentIdx, isAsync, isManualAsync, resultLowerFns, hasResultPointer, funcTypeIsAsync, memoryIdx, getMemoryFn, getReallocFn, stringEncoding, importFn } = args;
	$cm$checkMayLeave(_context.mayLeave, componentIdx);
	let { taskID, threadID } = $cm$readTaskRegister(_context.registers, componentIdx);
	let taskMeta = $cm$getCurrentTask(_context, componentIdx, taskID);
	if (!taskMeta) throw Error("invalid/missing async task meta");
	let task = taskMeta.task;
	if (!task) throw Error("invalid/missing async task");
	let cstate = $cm$getOrCreateAsyncState(_context.lookup, componentIdx);
	if (!task.mayBlock() && funcTypeIsAsync && !isAsync) throw Error("non async exports cannot synchronously call async functions");
	let memory = getMemoryFn();
	let resultPtr = hasResultPointer ? params[params.length - 1] >>> 0 : void 0;
	let subtask = task.createSubtask({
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
			stringEncoding
		}
	});
	task.setReturnMemoryIdx(memoryIdx);
	task.setReturnMemory(getMemoryFn());
	subtask.onStart();
	if (!isManualAsync && !isAsync && !funcTypeIsAsync) {
		importFn(...params);
		if (!funcTypeIsAsync && !subtask.isReturned()) throw Error("post-execution subtasks must either be async or returned");
		return subtask.getResult();
	}
	if (!isManualAsync && !isAsync && funcTypeIsAsync) {
		let { promise, resolve, reject } = $cm$promiseWithResolvers();
		queueMicrotask(async () => {
			try {
				let pending = $cm$withCurrentTaskMetaAsync(_context.registers, {
					taskID: task.id(),
					threadID,
					componentIdx: task.componentIdx(),
					fn: () => importFn(...params)
				});
				$cm$isPromiseLike(pending) && task.endInitialInvocationOnBlock();
				await pending;
				subtask.isResolved() || await task.suspendUntil({ readyFn: () => subtask.isResolved() });
				resolve(subtask.getResult());
			} catch (err) {
				reject(err);
			}
		});
		return promise;
	}
	subtask.setOnProgressFn(() => {
		subtask.setPendingEvent(() => {
			subtask.isResolved() && subtask.deliverResolve();
			return {
				code: _context.events.SUBTASK,
				payload0: subtask.waitableRep(),
				payload1: subtask.getStateNumber()
			};
		});
	});
	let requiresManualAsyncResult = !isAsync && !funcTypeIsAsync && isManualAsync;
	let manualAsyncResult;
	requiresManualAsyncResult && (manualAsyncResult = $cm$promiseWithResolvers());
	let finishAsyncLower = () => {
		let subtaskState = subtask.getStateNumber();
		if (subtaskState < 0 || subtaskState >= 16) throw Error("invalid subtask state, out of valid range");
		let res;
		if (subtask.isReturned()) {
			subtask.hasPendingEvent() && subtask.getPendingEvent();
			subtask.resolveDelivered() || subtask.deliverResolve();
			if (subtask.waitableRep() !== null && cstate.handles.remove(subtask.waitableRep()) !== subtask) throw Error("subtask handle cleanup removed unexpected entry");
			subtask.drop();
			res = subtaskState;
		} else res = Number(subtask.ensureHandle()) << 4 | subtaskState;
		return res;
	};
	if (isAsync) try {
		if (!subtask.cancellationRequested() && task.taskState() !== _context.AsyncTask.State.CANCEL_PENDING) {
			let pending = $cm$withCurrentTaskMeta(_context.registers, {
				taskID: task.id(),
				threadID,
				componentIdx: task.componentIdx(),
				fn: () => importFn(...params)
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
	queueMicrotask(async () => {
		try {
			if (subtask.cancellationRequested() || task.taskState() === _context.AsyncTask.State.CANCEL_PENDING) return;
			await $cm$withCurrentTaskMetaAsync(_context.registers, {
				taskID: task.id(),
				threadID,
				componentIdx: task.componentIdx(),
				fn: () => importFn(...params)
			});
			requiresManualAsyncResult && manualAsyncResult.resolve(subtask.getResult());
		} catch (err) {
			if (requiresManualAsyncResult) {
				manualAsyncResult.reject(err);
				return;
			}
			task.setErrored(err);
			task.reject(err);
		}
	});
	if (requiresManualAsyncResult) return manualAsyncResult.promise;
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			try {
				resolve(finishAsyncLower());
			} catch (err) {
				reject(err);
			}
		}, 0);
	});
}
function $cm$createImplicitImportTask(context, componentIdx, isAsync, isManualAsync) {
	let created = $cm$createNewCurrentImplicitThread(context.creation, {
		componentIdx,
		isAsync,
		isManualAsync,
		callingWasmExport: !1
	});
	let { task, taskID, threadID } = created;
	task.registerOnResolveHandler(() => {
		$cm$clearCurrentTaskMeta(context.registers, {
			taskID,
			threadID,
			componentIdx: task.componentIdx()
		});
	});
	$cm$setCurrentTaskMeta(context.registers, {
		componentIdx,
		taskID,
		threadID
	});
	return created;
}
function $cm$callWithSyncTask(task, importFn, params) {
	task.enterSync();
	try {
		let result = importFn(...params);
		task.resolve([result]);
		return result;
	} catch (error) {
		task.reject(error);
		throw error;
	} finally {
		task.exit();
	}
}
function $cm$lowerSyncImport(context, componentIdx, importFn, ...params) {
	$cm$checkMayLeave(context.mayLeave, componentIdx);
	let { task, taskID, threadID } = $cm$createNewCurrentImplicitThread(context.creation, {
		componentIdx,
		isAsync: !1,
		callingWasmExport: !1
	});
	return $cm$withCurrentTaskMeta(context.registers, {
		componentIdx,
		taskID,
		threadID,
		fn: () => $cm$callWithSyncTask(task, importFn, params)
	});
}
function $cm$lowerImportBackwardsCompat(_context, args, ...params) {
	let { componentIdx, isAsync, isManualAsync, resultLowerFns, hasResultPointer, funcTypeIsAsync, memoryIdx, getMemoryFn, getReallocFn, importFn, stringEncoding } = args;
	$cm$checkMayLeave(_context.mayLeave, componentIdx);
	if (args.directSync) {
		let current = $cm$readTaskRegister(_context.registers);
		let owner = _context.tasks.get(componentIdx)?.at(-1);
		let activeComponent = current ? current.componentIdx : _context.creation.componentIdxs.at(-1);
		let activeID = current ? current.taskID : _context.creation.taskIds.at(-1);
		if (owner && activeComponent === componentIdx && owner.id === activeID) return importFn(...params);
		return $cm$lowerSyncImport(_context, componentIdx, importFn, ...params);
	}
	let meta = $cm$readTaskRegister(_context.registers, componentIdx);
	let taskMeta = meta && $cm$getCurrentTask(_context, componentIdx, meta.taskID);
	let createdTask;
	if (!taskMeta) {
		if (funcTypeIsAsync || isAsync && !isManualAsync) throw Error("p3 async wasm exports cannot use backwards compat auto-task init");
		let created = $cm$createImplicitImportTask(_context, componentIdx, isAsync, isManualAsync);
		createdTask = created.task;
		taskMeta = $cm$getCurrentTask(_context, componentIdx, created.taskID);
	}
	if (!taskMeta) throw Error("invalid/missing async task meta");
	let task = taskMeta.task;
	if (!task) throw Error("invalid/missing async task");
	$cm$getOrCreateAsyncState(_context.lookup, componentIdx);
	if (!task.mayBlock() && funcTypeIsAsync && !isAsync) throw Error("non async exports cannot synchronously call async functions");
	let memory = getMemoryFn();
	let resultPtr = hasResultPointer ? params[params.length - 1] >>> 0 : void 0;
	let subtask = task.createSubtask({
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
			stringEncoding
		}
	});
	task.setReturnMemoryIdx(memoryIdx);
	task.setReturnMemory(getMemoryFn());
	subtask.onStart();
	if (!isManualAsync && !isAsync && !funcTypeIsAsync) {
		createdTask && createdTask.enterSync();
		importFn(...params);
		if (!funcTypeIsAsync && !subtask.isReturned()) throw Error("post-execution subtasks must either be async or returned");
		let syncRes = subtask.getResult();
		if (createdTask) {
			createdTask.resolve([syncRes]);
			createdTask.exit();
		}
		return syncRes;
	}
	if (!isManualAsync && !isAsync && funcTypeIsAsync) {
		let { promise, resolve, reject } = $cm$promiseWithResolvers();
		queueMicrotask(async () => {
			try {
				await importFn(...params);
				subtask.isResolved() || await task.suspendUntil({ readyFn: () => subtask.isResolved() });
				resolve(subtask.getResult());
			} catch (err) {
				reject(err);
			}
		});
		return promise;
	}
	let subtaskState = subtask.getStateNumber();
	if (subtaskState < 0 || subtaskState >= 16) throw Error("invalid subtask state, out of valid range");
	subtask.setOnProgressFn(() => {
		subtask.setPendingEvent(() => {
			subtask.isResolved() && subtask.deliverResolve();
			return {
				code: _context.events.SUBTASK,
				payload0: subtask.waitableRep(),
				payload1: subtask.getStateNumber()
			};
		});
	});
	if (!isAsync && !funcTypeIsAsync && isManualAsync) {
		createdTask && createdTask.enterSync();
		try {
			let result = importFn(...params);
			let isPromise = $cm$isPromiseLike(result);
			createdTask && createdTask.resolve([isPromise ? void 0 : result]);
			if (!isPromise) return subtask.getResult();
			return Promise.resolve(result).then(() => subtask.getResult());
		} catch (error) {
			createdTask && createdTask.reject(error);
			throw error;
		} finally {
			createdTask && createdTask.exit();
		}
	}
	queueMicrotask(async () => {
		try {
			createdTask && await createdTask.enter();
			let asyncRes = await importFn(...params);
			createdTask && createdTask.resolve([asyncRes]);
		} catch (err) {
			task.setErrored(err);
			task.reject(err);
		}
	});
	return Number(subtask.ensureHandle()) << 4 | subtaskState;
}
const $cm$THREAD_NOT_STARTED = "not-started";
const $cm$THREAD_RUNNING = "running";
const $cm$THREAD_COMPLETED = "completed";
function $cm$defineAsyncThread() {
	return class AsyncThread {
		#$16;
		static State = {
			NOT_STARTED: $cm$THREAD_NOT_STARTED,
			RUNNING: $cm$THREAD_RUNNING,
			COMPLETED: $cm$THREAD_COMPLETED
		};
		#id = null;
		#$15;
		#$8f;
		#$85;
		#$84 = null;
		#$43;
		#$2 = null;
		storage = [0, 0];
		constructor(context, opts) {
			this.#$16 = context;
			if (opts?.componentIdx === void 0) throw TypeError("missing component id during thread creation");
			this.#$15 = opts.componentIdx;
			if (!opts?.task) throw TypeError("missing task during thread creation");
			this.#$8f = opts.task;
			if (opts.startFn) {
				this.#$84 = opts.startFn;
				this.#$85 = $cm$THREAD_NOT_STARTED;
			} else this.#$85 = $cm$THREAD_RUNNING;
			this.#$43 = !opts.startFn;
		}
		isImplicit() {
			return this.#$43;
		}
		id() {
			return this.#id;
		}
		awaitedCallee() {
			return this.#$2;
		}
		setAwaitedCallee(task) {
			this.#$2 = task;
		}
		hasIndex() {
			return this.#id !== null;
		}
		setId(id) {
			if (this.#id !== null) throw Error("thread id can only be assigned once");
			this.#id = id;
		}
		componentIdx() {
			return this.#$15;
		}
		task() {
			return this.#$8f;
		}
		taskID() {
			return this.#$8f.id();
		}
		state() {
			return this.#$85;
		}
		isCancelled() {
			return this.#$8f.isCancelled();
		}
		isRejected() {
			return this.#$8f.isRejected();
		}
		notifyProgress() {
			return this.#$8f.notifyProgress();
		}
		entryFnName() {
			return this.#$8f.entryFnName();
		}
		getParentSubtask() {
			return this.#$8f.getParentSubtask();
		}
		async suspend(opts) {
			let cstate = $cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15);
			let task = this.#$8f;
			task.endInitialInvocationOnBlock();
			task.settleCompletion();
			let { cancellable, readyFn, releaseLock = !1 } = opts;
			if (task.deliverPendingCancel({ cancellable })) return !1;
			let reacquireLock = releaseLock && task.needsExclusiveLock() && cstate.exclusivelyLockedBy(task.id());
			reacquireLock && cstate.exclusiveRelease(task.id());
			try {
				let keepGoing = await cstate.suspendThread({
					...opts,
					cancellable: !!cancellable,
					thread: this,
					readyFn: () => cancellable && task.cancellationPending() || readyFn()
				});
				cstate.throwIfInterrupted();
				if (keepGoing && task.deliverPendingCancel({ cancellable })) return !1;
				return !!keepGoing;
			} finally {
				reacquireLock && !cstate.exclusivelyLockedBy(task.id()) && await cstate.acquireExclusiveLock(task.id());
			}
		}
		start() {
			if (this.#$85 !== $cm$THREAD_NOT_STARTED) throw Error(`cannot start thread [${this.#id}] in state [${this.#$85}]`);
			this.#$85 = $cm$THREAD_RUNNING;
			let startFn = this.#$84;
			this.#$84 = null;
			$cm$withCurrentTaskMetaAsync(this.#$16.registers, {
				threadID: this.#id,
				taskID: this.#$8f.id(),
				componentIdx: this.#$15,
				fn: async () => {
					$cm$getOrCreateAsyncState(this.#$16.lookup, this.#$15).throwIfInterrupted();
					return startFn();
				}
			}).then(() => {
				this.#$85 = $cm$THREAD_COMPLETED;
				this.#$8f.removeThread(this);
			}).catch((err) => {
				err = $cm$recordTrap(this.#$16.traps, this.#$15, err);
				this.#$85 = $cm$THREAD_COMPLETED;
				this.#$8f.setErrored(err);
				this.#$8f.reject(err);
				this.#$8f.removeThread(this);
			});
		}
	};
}
let $cm$sharedAsyncThread;
function $cm$initializeAsyncThreadClass(context) {
	let AsyncThread = $cm$sharedAsyncThread ??= $cm$defineAsyncThread();
	class ContextAsyncThread extends AsyncThread {
		constructor(options) {
			super(context, options);
		}
	}
	return $cm$withConstructorStatics(ContextAsyncThread, { State: {
		value: { ...AsyncThread.State },
		enumerable: !0
	} });
}
function $cm$memoryView(context) {
	let buffer = context.memory.buffer;
	let view = context.memoryView;
	(view === void 0 || view.buffer !== buffer) && (context.memoryView = view = new DataView(buffer));
	return view;
}
const $cm$initializeStreams = (RepTable) => new RepTable({ target: "global stream map" });
const $cm$initializeStreamTables = () => ({});
function $cm$createStream(_context, cstate, args) {
	let { tableIdx, elemMeta } = args;
	if (tableIdx === void 0) throw Error("missing table idx while adding stream");
	if (elemMeta === void 0) throw Error("missing element metadata while adding stream");
	let { table: localStreamTable, componentIdx } = _context.tables[tableIdx];
	if (!localStreamTable) throw Error(`missing global stream table lookup for table [${tableIdx}] while creating stream`);
	if (componentIdx !== cstate.componentIdx()) throw Error("component idx mismatch while creating stream");
	let readWaitable = cstate.createWaitable();
	let writeWaitable = cstate.createWaitable();
	let stream = new _context.InternalStream({
		tableIdx,
		elemMeta,
		readWaitable,
		writeWaitable
	});
	stream.setGlobalStreamMapRep(_context.streams.insert(stream));
	let readEnd = stream.readEnd();
	readEnd.setWaitableIdx(cstate.handles.insert(readEnd));
	readEnd.setHandle(localStreamTable.insert(readEnd));
	if (readEnd.streamTableIdx() !== tableIdx) throw Error("unexpectedly mismatched stream table");
	let readEndWaitableIdx = readEnd.waitableIdx();
	let readEndHandle = readEnd.handle();
	readWaitable.setTarget(`waitable for read end (waitable [${readEndWaitableIdx}])`);
	readEnd.setTarget(`stream read end (waitable [${readEndWaitableIdx}])`);
	let writeEnd = stream.writeEnd();
	writeEnd.setWaitableIdx(cstate.handles.insert(writeEnd));
	writeEnd.setHandle(localStreamTable.insert(writeEnd));
	if (writeEnd.streamTableIdx() !== tableIdx) throw Error("unexpectedly mismatched stream table");
	let writeEndWaitableIdx = writeEnd.waitableIdx();
	let writeEndHandle = writeEnd.handle();
	writeWaitable.setTarget(`waitable for stream write end (waitable [${writeEndWaitableIdx}])`);
	writeEnd.setTarget(`stream write end (waitable [${writeEndWaitableIdx}])`);
	return {
		writeEnd,
		writeEndWaitableIdx,
		writeEndHandle,
		readEndWaitableIdx,
		readEndHandle,
		readEnd
	};
}
function $cm$getStreamEnd(_context, args) {
	let { tableIdx, streamEndHandle, streamEndWaitableIdx } = args;
	if (tableIdx === void 0) throw Error("missing table idx while getting stream end");
	let { table, componentIdx } = _context.tables[tableIdx];
	let cstate = $cm$getOrCreateAsyncState(_context.lookup, componentIdx);
	let streamEnd;
	if (streamEndWaitableIdx !== void 0) streamEnd = cstate.handles.get(streamEndWaitableIdx);
	else if (streamEndHandle !== void 0) {
		if (!table) throw Error(`missing/invalid table [${tableIdx}] while getting stream end`);
		streamEnd = table.get(streamEndHandle);
	} else throw TypeError("must specify either waitable idx or handle to retrieve stream");
	if (!(streamEnd instanceof _context.StreamEnd)) throw new _context.RuntimeError(`missing stream end (tableIdx [${tableIdx}], handle [${streamEndHandle}], waitableIdx [${streamEndWaitableIdx}])`);
	if (streamEnd.streamTableIdx() !== tableIdx) throw new _context.RuntimeError(`stream end table idx [${streamEnd.streamTableIdx()}] does not match [${tableIdx}]`);
	return streamEnd;
}
function $cm$removeStreamEndFromTable(_context, args) {
	let { tableIdx, streamWaitableIdx } = args;
	if (tableIdx === void 0) throw Error("missing table idx while removing stream end");
	if (streamWaitableIdx === void 0) throw Error("missing stream end waitable idx while removing stream end");
	let { table, componentIdx } = _context.tables[tableIdx];
	if (!table) throw Error(`missing/invalid table [${tableIdx}] while removing stream end`);
	let cstate = $cm$getOrCreateAsyncState(_context.lookup, componentIdx);
	let streamEnd = cstate.handles.get(streamWaitableIdx);
	if (!(streamEnd instanceof _context.StreamEnd) || streamEnd.streamTableIdx() !== tableIdx) throw new _context.RuntimeError(`invalid stream end for table [${tableIdx}]`);
	let handle = streamEnd.handle();
	let removed = cstate.handles.remove(streamWaitableIdx);
	if (!removed) throw Error(`failed to remove streamEnd from handles (waitable idx [${streamWaitableIdx}]), component [${componentIdx}])`);
	removed = table.remove(handle);
	if (!removed) throw Error(`failed to remove streamEnd from table (handle [${handle}]), table [${tableIdx}], component [${componentIdx}])`);
	return streamEnd;
}
const $cm$initializeFutures = (RepTable) => new RepTable({ target: "global future map" });
const $cm$initializeFutureTables = () => ({});
const $cm$initializeNestedFutureSymbol = () => Symbol.for("nested-future");
function $cm$createFuture(_context, cstate, args) {
	let { tableIdx, elemMeta, hostInjectFn } = args;
	if (tableIdx === void 0) throw Error("missing table idx while adding future");
	if (elemMeta === void 0) throw Error("missing element metadata while adding future");
	let { table: futureTable, componentIdx } = _context.tables[tableIdx];
	if (!futureTable) throw Error(`missing global future table lookup for table [${tableIdx}] while creating future`);
	if (componentIdx !== cstate.componentIdx()) throw Error("component idx mismatch while creating future");
	let readWaitable = cstate.createWaitable();
	let writeWaitable = cstate.createWaitable();
	let future = new _context.InternalFuture({
		tableIdx,
		componentIdx: cstate.componentIdx(),
		elemMeta,
		readWaitable,
		writeWaitable,
		hostInjectFn
	});
	future.setGlobalFutureMapRep(_context.futures.insert(future));
	let readEnd = future.readEnd();
	readEnd.setWaitableIdx(cstate.handles.insert(readEnd));
	readEnd.setHandle(futureTable.insert(readEnd));
	if (readEnd.futureTableIdx() !== tableIdx) throw Error("unexpectedly mismatched future table");
	let readEndWaitableIdx = readEnd.waitableIdx();
	let readEndHandle = readEnd.handle();
	readWaitable.setTarget(`waitable for read end (waitable [${readEndWaitableIdx}])`);
	readEnd.setTarget(`future read end (waitable [${readEndWaitableIdx}])`);
	let writeEnd = future.writeEnd();
	writeEnd.setWaitableIdx(cstate.handles.insert(writeEnd));
	writeEnd.setHandle(futureTable.insert(writeEnd));
	if (writeEnd.futureTableIdx() !== tableIdx) throw Error("unexpectedly mismatched future table");
	let writeEndWaitableIdx = writeEnd.waitableIdx();
	let writeEndHandle = writeEnd.handle();
	writeWaitable.setTarget(`waitable for future write end (waitable [${writeEndWaitableIdx}])`);
	writeEnd.setTarget(`future write end (waitable [${writeEndWaitableIdx}])`);
	return {
		writeEnd,
		writeEndWaitableIdx,
		writeEndHandle,
		readEndWaitableIdx,
		readEndHandle,
		readEnd
	};
}
function $cm$getFutureEnd(_context, args) {
	let { tableIdx, futureEndHandle, futureEndWaitableIdx } = args;
	if (tableIdx === void 0) throw Error("missing table idx while getting future end");
	let { table, componentIdx } = _context.tables[tableIdx];
	let cstate = $cm$getOrCreateAsyncState(_context.lookup, componentIdx);
	let futureEnd;
	if (futureEndWaitableIdx !== void 0) futureEnd = cstate.handles.get(futureEndWaitableIdx);
	else if (futureEndHandle !== void 0) {
		if (!table) throw Error(`missing/invalid table [${tableIdx}] while getting future end`);
		futureEnd = table.get(futureEndHandle);
	} else throw TypeError("must specify either waitable idx or handle to retrieve future");
	if (!(futureEnd instanceof _context.FutureEnd)) throw new _context.RuntimeError(`missing future end (tableIdx [${tableIdx}], handle [${futureEndHandle}], waitableIdx [${futureEndWaitableIdx}])`);
	if (futureEnd.futureTableIdx() !== tableIdx) throw new _context.RuntimeError(`future end table idx [${futureEnd.futureTableIdx()}] does not match [${tableIdx}]`);
	return futureEnd;
}
function $cm$removeFutureEndFromTable(_context, args) {
	let { tableIdx, futureWaitableIdx } = args;
	if (tableIdx === void 0) throw Error("missing table idx while removing future end");
	if (futureWaitableIdx === void 0) throw Error("missing future end waitable idx while removing future end");
	let { table, componentIdx } = _context.tables[tableIdx];
	if (!table) throw Error(`missing/invalid table [${tableIdx}] while removing future end`);
	let cstate = $cm$getOrCreateAsyncState(_context.lookup, componentIdx);
	let futureEnd = cstate.handles.get(futureWaitableIdx);
	if (!(futureEnd instanceof _context.FutureEnd) || futureEnd.futureTableIdx() !== tableIdx) throw new _context.RuntimeError(`invalid future end for table [${tableIdx}]`);
	let handle = futureEnd.handle();
	let removed = cstate.handles.remove(futureWaitableIdx);
	if (!removed) throw Error(`failed to remove futureEnd from handles (waitable idx [${futureWaitableIdx}]), component [${componentIdx}])`);
	removed = table.remove(handle);
	if (!removed) throw Error(`failed to remove futureEnd from table (handle [${handle}]), table [${tableIdx}], component [${componentIdx}])`);
	return futureEnd;
}
const $cm$decodeUtf8 = (RuntimeError, decoder, input, shortAscii = !1) => {
	ascii: if (shortAscii && input instanceof Uint8Array && input.length > 0 && input.length <= 32) {
		let length = input.length;
		if (length === 2) {
			let a = input[0], b = input[1];
			if ((a | b) >= 128) break ascii;
			return String.fromCharCode(a, b);
		}
		let text = "";
		let i = 0;
		for (; i + 4 <= length; i += 4) {
			let a = input[i], b = input[i + 1], c = input[i + 2], d = input[i + 3];
			if ((a | b | c | d) >= 128) break ascii;
			text += String.fromCharCode(a, b, c, d);
		}
		for (; i < length; i++) {
			let byte = input[i];
			if (byte >= 128) break ascii;
			text += String.fromCharCode(byte);
		}
		return text;
	}
	try {
		return decoder.decode(input);
	} catch (error) {
		if (!(error instanceof TypeError)) throw error;
		let bytes;
		try {
			bytes = ArrayBuffer.isView(input) ? new Uint8Array(input.buffer, input.byteOffset, input.byteLength) : new Uint8Array(input);
		} catch {
			throw error;
		}
		for (let i = 0; i < bytes.length; i++) {
			let lead = bytes[i];
			if (lead < 128) continue;
			let count = lead >= 194 && lead <= 223 ? 1 : lead >= 224 && lead <= 239 ? 2 : lead >= 240 && lead <= 244 ? 3 : -1;
			if (count < 0) throw new RuntimeError("invalid utf-8");
			for (let j = 1; j <= count; j++) {
				if (i + j >= bytes.length) throw new RuntimeError("incomplete utf-8 byte sequence");
				let byte = bytes[i + j];
				if (byte < 128 || byte > 191 || j === 1 && (lead === 224 && byte < 160 || lead === 237 && byte > 159 || lead === 240 && byte < 144 || lead === 244 && byte > 143)) throw new RuntimeError("invalid utf-8");
			}
			i += count;
		}
		throw error;
	}
};
const $cm$initializeLiftVariant = () => ({ scratch: new DataView(new ArrayBuffer(8)) });
let $cm$registeredU8;
function $cm$liftFlatU8(ctx) {
	$cm$registeredU8 ||= $cm$registerScalarLift($cm$liftFlatU8, $cm$liftFlatU8Direct, $cm$liftFlatU8Memory);
	if (ctx.useDirectParams) {
		if (ctx.params.length === 0) throw Error("expected at least a single i32 argument");
		let value = ctx.params[0] & 255;
		ctx.params = ctx.params.slice(1);
		return [value, ctx];
	}
	return [$cm$liftFlatU8Memory(ctx), ctx];
}
function $cm$liftFlatU8Value(ctx) {
	return ctx.useDirectParams ? $cm$liftFlatU8Direct(ctx) : $cm$liftFlatU8Memory(ctx);
}
function $cm$liftFlatU8Direct(ctx) {
	return $cm$takeParam(ctx, "expected at least a single i32 argument") & 255;
}
function $cm$liftFlatU8Memory(ctx) {
	let val;
	if (ctx.storageLen !== void 0 && ctx.storageLen < 1) throw Error(`insufficient storage ([${ctx.storageLen}] bytes) for lift (u8 requires 1 byte)`);
	val = $cm$memoryView(ctx).getUint8(ctx.storagePtr);
	ctx.storagePtr += 1;
	ctx.storageLen !== void 0 && --ctx.storageLen;
	return val;
}
function $cm$liftFlatU16Value(ctx) {
	return ctx.useDirectParams ? $cm$liftFlatU16Direct(ctx) : $cm$liftFlatU16Memory(ctx);
}
function $cm$liftFlatU16Direct(ctx) {
	return $cm$takeParam(ctx, "expected at least a single i32 argument") & 65535;
}
function $cm$liftFlatU16Memory(ctx) {
	let val;
	if (ctx.storageLen !== void 0 && ctx.storageLen < 2) throw Error(`insufficient storage ([${ctx.storageLen}] bytes) for lift (u16 requires 2 bytes)`);
	val = $cm$memoryView(ctx).getUint16(ctx.storagePtr, !0);
	ctx.storagePtr += 2;
	ctx.storageLen !== void 0 && (ctx.storageLen -= 2);
	let rem = ctx.storagePtr % 2;
	rem !== 0 && (ctx.storagePtr += 2 - rem);
	return val;
}
let $cm$registeredU32;
function $cm$liftFlatU32(ctx) {
	$cm$registeredU32 ||= $cm$registerScalarLift($cm$liftFlatU32, $cm$liftFlatU32Direct, $cm$liftFlatU32Memory);
	return [ctx.useDirectParams ? $cm$liftFlatU32Direct(ctx) : $cm$liftFlatU32Memory(ctx), ctx];
}
function $cm$liftFlatU32Value(ctx) {
	return ctx.useDirectParams ? $cm$liftFlatU32Direct(ctx) : $cm$liftFlatU32Memory(ctx);
}
function $cm$liftFlatU32Direct(ctx) {
	let val;
	if ($cm$remainingParams(ctx) === 0) throw Error("expected at least a single i34 argument");
	val = $cm$readParam(ctx, 0) >>> 0;
	$cm$consumeParams(ctx, 1);
	return val;
}
function $cm$liftFlatU32Memory(ctx) {
	let val;
	if (ctx.storageLen !== void 0 && ctx.storageLen < 4) throw Error(`insufficient storage ([${ctx.storageLen}] bytes) for lift (u32 requires 4 bytes)`);
	val = $cm$memoryView(ctx).getUint32(ctx.storagePtr, !0);
	ctx.storagePtr += 4;
	ctx.storageLen !== void 0 && (ctx.storageLen -= 4);
	return val;
}
let $cm$registeredS64;
function $cm$liftFlatS64(ctx) {
	$cm$registeredS64 ||= $cm$registerScalarLift($cm$liftFlatS64, $cm$liftFlatS64Direct, $cm$liftFlatS64Memory);
	return [ctx.useDirectParams ? $cm$liftFlatS64Direct(ctx) : $cm$liftFlatS64Memory(ctx), ctx];
}
function $cm$liftFlatS64Direct(ctx) {
	let val;
	if ($cm$remainingParams(ctx) === 0) throw Error("expected at least one single i64 argument");
	if (typeof $cm$readParam(ctx, 0) != "bigint") throw Error("expected bigint");
	val = $cm$readParam(ctx, 0);
	$cm$consumeParams(ctx, 1);
	return val;
}
function $cm$liftFlatS64Memory(ctx) {
	let val;
	if (ctx.storageLen !== void 0 && ctx.storageLen < 8) throw Error(`insufficient storage ([${ctx.storageLen}] bytes) for lift (s64 requires 8 bytes)`);
	val = $cm$memoryView(ctx).getBigInt64(ctx.storagePtr, !0);
	ctx.storagePtr += 8;
	ctx.storageLen !== void 0 && (ctx.storageLen -= 8);
	return val;
}
let $cm$registeredU64;
function $cm$liftFlatU64(ctx) {
	$cm$registeredU64 ||= $cm$registerScalarLift($cm$liftFlatU64, $cm$liftFlatU64Direct, $cm$liftFlatU64Memory);
	return [ctx.useDirectParams ? $cm$liftFlatU64Direct(ctx) : $cm$liftFlatU64Memory(ctx), ctx];
}
function $cm$liftFlatU64Direct(ctx) {
	let val;
	if ($cm$remainingParams(ctx) === 0) throw Error("expected at least one single i64 argument");
	if (typeof $cm$readParam(ctx, 0) != "bigint") throw Error("expected bigint");
	val = BigInt.asUintN(64, $cm$readParam(ctx, 0));
	$cm$consumeParams(ctx, 1);
	return val;
}
function $cm$liftFlatU64Memory(ctx) {
	let val;
	if (ctx.storageLen !== void 0 && ctx.storageLen < 8) throw Error(`insufficient storage ([${ctx.storageLen}] bytes) for lift (u64 requires 8 bytes)`);
	val = $cm$memoryView(ctx).getBigUint64(ctx.storagePtr, !0);
	ctx.storagePtr += 8;
	ctx.storageLen !== void 0 && (ctx.storageLen -= 8);
	return val;
}
function $cm$liftFlatStringAny(_context, ctx) {
	switch (ctx.stringEncoding) {
		case "utf8": return $cm$liftFlatStringUTF8(_context, ctx);
		case "utf16": return $cm$liftFlatStringUTF16(_context, ctx);
		case "compact-utf16": {
			let [ptr, ptrCtx] = $cm$liftFlatU32(ctx);
			let [len, newCtx] = $cm$liftFlatU32(ptrCtx);
			return [$cm$compactUtf16Decode(_context.utf16, ctx.memory, ptr, len), newCtx];
		}
		default: throw Error(`missing/unrecognized/unsupported string encoding [${ctx.stringEncoding}]`);
	}
}
function $cm$requireStringInMemory(RuntimeError, memory, offset, codeUnits, unitSize) {
	if (offset % unitSize !== 0) throw new RuntimeError("wasm trap: unaligned pointer");
	let byteLength = memory.buffer.byteLength;
	if (offset > byteLength || codeUnits < 0 || codeUnits > Math.floor((byteLength - offset) / unitSize)) throw new RuntimeError("string pointer/length out of bounds of memory");
}
function $cm$liftFlatStringUTF8(_context, ctx) {
	let val;
	if (ctx.useDirectParams) {
		if ($cm$remainingParams(ctx) < 2) throw Error("expected at least two u32 arguments");
		let offset = $cm$readParam(ctx, 0);
		typeof offset == "bigint" ? offset = Number(offset) : offset >>>= 0;
		if (!Number.isSafeInteger(offset)) throw Error("invalid offset");
		let len = $cm$readParam(ctx, 1);
		if (!Number.isSafeInteger(len)) throw Error("invalid len");
		$cm$requireStringInMemory(_context.RuntimeError, ctx.memory, offset, len, 1);
		val = $cm$decodeUtf8(_context.RuntimeError, _context.utf8, new DataView(ctx.memory.buffer, offset, len));
		$cm$consumeParams(ctx, 2);
		return [val, ctx];
	}
	let rem = ctx.storagePtr % 4;
	rem !== 0 && (ctx.storagePtr += 4 - rem);
	let dv = $cm$memoryView(ctx);
	let start = dv.getUint32(ctx.storagePtr, !0);
	let codeUnits = dv.getUint32(ctx.storagePtr + 4, !0);
	$cm$requireStringInMemory(_context.RuntimeError, ctx.memory, start, codeUnits, 1);
	val = $cm$decodeUtf8(_context.RuntimeError, _context.utf8, new Uint8Array(ctx.memory.buffer, start, codeUnits));
	ctx.storagePtr += 8;
	ctx.storageLen !== void 0 && (ctx.storageLen -= 8);
	return [val, ctx];
}
function $cm$liftFlatStringUTF16(_context, ctx) {
	let val;
	if (ctx.useDirectParams) {
		if ($cm$remainingParams(ctx) < 2) throw Error("expected at least two u32 arguments");
		let offset = $cm$readParam(ctx, 0);
		typeof offset == "bigint" ? offset = Number(offset) : offset >>>= 0;
		if (!Number.isSafeInteger(offset)) throw Error("invalid offset");
		let len = $cm$readParam(ctx, 1);
		if (!Number.isSafeInteger(len)) throw Error("invalid len");
		$cm$requireStringInMemory(_context.RuntimeError, ctx.memory, offset, len, 2);
		val = _context.utf16.decode(new DataView(ctx.memory.buffer, offset, len * 2));
		$cm$consumeParams(ctx, 2);
		return [val, ctx];
	}
	let rem = ctx.storagePtr % 4;
	rem !== 0 && (ctx.storagePtr += 4 - rem);
	let dv = $cm$memoryView(ctx);
	let start = dv.getUint32(ctx.storagePtr, !0);
	let codeUnits = dv.getUint32(ctx.storagePtr + 4, !0);
	$cm$requireStringInMemory(_context.RuntimeError, ctx.memory, start, codeUnits, 2);
	val = _context.utf16.decode(new DataView(ctx.memory.buffer, start, codeUnits * 2));
	ctx.storagePtr += 8;
	ctx.storageLen !== void 0 && (ctx.storageLen -= 8);
	return [val, ctx];
}
function $cm$liftFlatRecord(meta) {
	let { fieldMetas, size32: recordSize32, align32: recordAlign32 } = meta;
	return function liftFlatRecordInner(ctx) {
		let originalPtr = ctx.storagePtr;
		let res = {};
		let useScalars = !ctx.useDirectParams || $cm$hasParamCursor(ctx);
		for (let [key, liftFn, size32, align32] of fieldMetas) {
			let fieldPtr;
			if (ctx.storagePtr !== void 0) {
				let rem = ctx.storagePtr % align32;
				rem !== 0 && (ctx.storagePtr += align32 - rem);
				fieldPtr = ctx.storagePtr;
			}
			let fieldLen;
			ctx.storageLen !== void 0 && (fieldLen = ctx.storageLen);
			let scalar = useScalars ? $cm$scalarLiftValue(liftFn, ctx.useDirectParams) : void 0;
			if (scalar) res[key] = scalar(ctx);
			else {
				let [val, newCtx] = liftFn(ctx);
				res[key] = val;
				ctx = newCtx;
			}
			fieldPtr !== void 0 && (ctx.storagePtr = Math.max(ctx.storagePtr, fieldPtr + size32));
			fieldLen !== void 0 && (ctx.storageLen = fieldLen - size32);
		}
		originalPtr !== void 0 && (ctx.storagePtr = Math.max(ctx.storagePtr, originalPtr + recordSize32));
		if (ctx.storagePtr !== void 0) {
			let rem = ctx.storagePtr % recordAlign32;
			rem !== 0 && (ctx.storagePtr += recordAlign32 - rem);
		}
		return [res, ctx];
	};
}
function $cm$liftFlatVariant(_context, meta) {
	let { caseMetas, variantSize32, variantAlign32, variantPayloadOffset32, variantFlatCount, variantPayloadFlatTypes, isEnum } = meta;
	return function liftFlatVariantInner(ctx) {
		let origUseParams = ctx.useDirectParams;
		let caseIdx;
		let originalPtr = ctx.storagePtr;
		let numCases = caseMetas.length;
		if (caseMetas.length < 256) caseIdx = $cm$liftFlatU8Value(ctx);
		else if (numCases >= 256 && numCases < 65536) caseIdx = $cm$liftFlatU16Value(ctx);
		else if (numCases >= 65536 && numCases < 4294967296) caseIdx = $cm$liftFlatU32Value(ctx);
		else throw Error(`unsupported number of variant cases [${numCases}]`);
		let [tag, liftFn, , , caseFlatCount, caseFlatTypes] = caseMetas[caseIdx];
		if (variantPayloadOffset32 === void 0) throw Error("unexpectedly missing payload offset");
		originalPtr !== void 0 && (ctx.storagePtr = originalPtr + variantPayloadOffset32);
		let val;
		if (liftFn === null) {
			val = { tag };
			originalPtr !== void 0 && (ctx.storagePtr = originalPtr + variantSize32);
		} else {
			if (ctx.useDirectParams) {
				if (!variantPayloadFlatTypes || !caseFlatTypes) throw Error("missing variant flat type metadata during direct-param lift");
				let scratch = _context.scratch;
				for (let i = 0; i < caseFlatTypes.length; i++) {
					let have = variantPayloadFlatTypes[i];
					let want = caseFlatTypes[i];
					if (have === want) continue;
					let val = $cm$readParam(ctx, i);
					if (have === "i64" && want === "i32") ctx.params[i] = Number(BigInt.asIntN(32, val));
					else if (have === "i64" && want === "f32") {
						scratch.setInt32(0, Number(BigInt.asIntN(32, val)), !0);
						ctx.params[i] = scratch.getFloat32(0, !0);
					} else if (have === "i64" && want === "f64") {
						scratch.setBigInt64(0, val, !0);
						ctx.params[i] = scratch.getFloat64(0, !0);
					} else if (have === "i32" && want === "f32") {
						scratch.setInt32(0, val, !0);
						ctx.params[i] = scratch.getFloat32(0, !0);
					} else throw Error(`invalid variant payload coercion [${have}] -> [${want}]`);
				}
			}
			let [newVal, newCtx] = liftFn(ctx);
			val = {
				tag,
				val: newVal
			};
			ctx = newCtx;
		}
		if (origUseParams) {
			if (variantFlatCount == null) throw Error("cannot lift variant with unknown flat count");
			if (caseFlatCount == null) throw Error("cannot lift case with unknown flat count");
			let remainingPayloadParams = variantFlatCount - caseFlatCount - +!isEnum;
			if (remainingPayloadParams < 0) throw Error("invalid variant flat count metadata");
			if ($cm$remainingParams(ctx) < remainingPayloadParams) throw Error(`expected at least [${remainingPayloadParams}] remaining variant payload params, but got [${$cm$remainingParams(ctx)}]`);
			$cm$consumeParams(ctx, remainingPayloadParams);
		}
		if (ctx.storagePtr !== void 0) {
			let rem = ctx.storagePtr % variantAlign32;
			rem !== 0 && (ctx.storagePtr += variantAlign32 - rem);
		}
		return [val, ctx];
	};
}
function $cm$liftFlatList(_context, meta) {
	let { elemLiftFn, elemSize32, elemAlign32, knownLen, typedArray } = meta;
	let listValue = typedArray === void 0 ? (values) => values : (values) => new typedArray(values);
	let readValuesAndReset = (ctx, originalPtr, originalLen, dataPtr, len) => {
		if (dataPtr < 0 || len < 0 || elemSize32 !== 0 && len > Math.floor(((1 << 28) - 1) / elemSize32) || dataPtr > ctx.memory.buffer.byteLength || elemSize32 !== 0 && len > Math.floor((ctx.memory.buffer.byteLength - dataPtr) / elemSize32)) throw new _context.RuntimeError("wasm trap: out of bounds memory access");
		if (dataPtr % elemAlign32 !== 0) throw TypeError(`list pointer [${dataPtr}] is not aligned to ${elemAlign32}`);
		ctx.storagePtr = dataPtr;
		let val;
		if (typedArray !== void 0 && (_context.littleEndian || elemSize32 === 1)) {
			ctx.storagePtr = dataPtr + len * elemSize32;
			val = new typedArray(ctx.memory.buffer, dataPtr, len).slice();
		} else {
			let values = [];
			let scalar = $cm$scalarLiftValue(elemLiftFn, ctx.useDirectParams);
			for (let i = 0; i < len; i++) {
				let elemPtr = dataPtr + i * elemSize32;
				ctx.storagePtr = elemPtr;
				if (scalar) values.push(scalar(ctx));
				else {
					let [res, nextCtx] = elemLiftFn(ctx);
					values.push(res);
					ctx = nextCtx;
				}
				ctx.storagePtr = Math.max(ctx.storagePtr, elemPtr + elemSize32);
			}
			val = listValue(values);
		}
		originalPtr !== null && (ctx.storagePtr = originalPtr);
		originalLen !== null && (ctx.storageLen = originalLen);
		return [val, ctx];
	};
	return function liftFlatListInner(ctx) {
		let liftResults;
		if (knownLen !== void 0) {
			if (ctx.useDirectParams) {
				liftResults = [listValue($cm$copyParams(ctx, knownLen)), ctx];
				$cm$consumeParams(ctx, knownLen);
			} else {
				if (ctx.memory === null) throw Error(`memory missing while lifting known length (${knownLen}) list`);
				let originalLen = ctx.storageLen;
				ctx.storageLen = knownLen * elemSize32;
				liftResults = readValuesAndReset(ctx, null, originalLen, ctx.storagePtr, knownLen);
			}
		} else if (ctx.useDirectParams) {
			let dataPtr = $cm$readParam(ctx, 0) >>> 0;
			let len = $cm$readParam(ctx, 1);
			$cm$consumeParams(ctx, 2);
			ctx.useDirectParams = !1;
			let originalPtr = ctx.storagePtr;
			let originalLen = ctx.storageLen;
			ctx.storageLen = len * elemSize32;
			liftResults = readValuesAndReset(ctx, originalPtr, originalLen, dataPtr, len);
			ctx.useDirectParams = !0;
		} else {
			let originalLen = ctx.storageLen;
			ctx.storageLen = 8;
			let dataPtr = $cm$liftFlatU32Value(ctx);
			let len = $cm$liftFlatU32Value(ctx);
			let originalPtr = ctx.storagePtr;
			ctx.storagePtr = dataPtr;
			ctx.storageLen = len * elemSize32;
			liftResults = readValuesAndReset(ctx, originalPtr, originalLen, dataPtr, len);
		}
		return liftResults;
	};
}
function $cm$liftFlatEnum(_context, meta) {
	meta.isEnum = !0;
	let f = $cm$liftFlatVariant(_context, meta);
	return function liftFlatEnumInner(ctx) {
		let res = f(ctx);
		res[0] = res[0].tag;
		return res;
	};
}
function $cm$liftFlatOption(_context, meta) {
	let { payloadMaybeNull } = meta;
	let f = $cm$liftFlatVariant(_context, meta);
	return function liftFlatOptionInner(ctx) {
		let res = f(ctx);
		if (!payloadMaybeNull) {
			let value = res[0];
			res[0] = value.tag === "none" ? void 0 : value.val;
		}
		return res;
	};
}
function $cm$liftFlatResult(_context, meta) {
	let f = $cm$liftFlatVariant(_context, meta);
	return function liftFlatResultInner(ctx) {
		let res = f(ctx);
		let value = res[0];
		"val" in value || (value.val = void 0);
		return res;
	};
}
function $cm$liftFlatFlags(_context, meta) {
	let { names, align32, intSizeBytes } = meta;
	return function liftFlatFlagsInner(ctx) {
		let val = _context.asBigInt ? null : {};
		let bits;
		switch (intSizeBytes) {
			case 1:
				bits = $cm$liftFlatU8Value(ctx);
				break;
			case 2:
				bits = $cm$liftFlatU16Value(ctx);
				break;
			case 4:
				bits = $cm$liftFlatU32Value(ctx);
				break;
			default: throw Error("invalid flags size");
		}
		if (_context.asBigInt) val = BigInt.asUintN(names.length, BigInt(bits >>> 0));
		else for (let name of names) {
			val[name] = (bits & 1) == 1;
			bits >>>= 1;
		}
		let rem = ctx.storagePtr % align32;
		rem !== 0 && (ctx.storagePtr += align32 - rem);
		return [val, ctx];
	};
}
function $cm$liftFlatBorrow(componentTableIdx, size, memory, vals, storagePtr, storageLen) {
	throw Error("flat lift for borrowed resources is not supported!");
}
function $cm$liftFlatStream(_context, meta) {
	let { streamTableIdx, componentIdx } = meta;
	return function liftFlatStreamInner(ctx) {
		let streamMeta = _context.tables[streamTableIdx];
		if (streamMeta.componentIdx !== componentIdx) throw Error("unexpectedly mismatched component idx");
		let { table } = streamMeta;
		if (componentIdx === void 0 || !table) throw Error(`invalid global stream table state for table [${streamTableIdx}]`);
		let streamEndWaitableIdx;
		if (ctx.useDirectParams) {
			streamEndWaitableIdx = $cm$readParam(ctx, 0);
			$cm$consumeParams(ctx, 1);
		} else {
			let [waitableIdx, newCtx] = $cm$liftFlatU32(ctx);
			ctx = newCtx;
			streamEndWaitableIdx = waitableIdx;
		}
		if (!streamEndWaitableIdx) throw new _context.RuntimeError("missing stream idx");
		if (!$cm$getOrCreateAsyncState(_context.lookup, componentIdx)) throw Error(`missing async state for component [${componentIdx}]`);
		let streamEnd = $cm$getStreamEnd(_context, {
			tableIdx: streamTableIdx,
			streamEndWaitableIdx
		});
		if (!streamEnd) throw Error(`missing stream end [${streamEndWaitableIdx}] (table [${streamTableIdx}]) in component [${componentIdx}] during lift`);
		if (ctx.isBorrowed) throw Error("cannot lift flat stream of borrowed type");
		if (streamEnd.isWritable()) throw new _context.RuntimeError("only readable streams can be lifted");
		if (streamEnd.isDoneState()) throw new _context.RuntimeError("cannot lift stream after being notified that the writable end dropped");
		if (!streamEnd.isIdleState()) throw new _context.RuntimeError("streams must be in idle state");
		if (streamEnd.isInSet()) throw new _context.RuntimeError("cannot lift stream while it's in a waitable set");
		return [new _context.Stream({
			globalRep: streamEnd.globalStreamMapRep(),
			isReadable: streamEnd.isReadable(),
			isWritable: streamEnd.isWritable(),
			writeFn: (v) => streamEnd.write(v),
			readFn: (opts) => streamEnd.read(opts),
			dropFn: () => streamEnd.drop({ allowPendingEvent: !0 })
		}), ctx];
	};
}
function $cm$isStreamLowerableObject(context, obj) {
	if (typeof obj != "object" || !obj) return !1;
	return obj instanceof context.Stream || context.asyncIteratorSymbol in obj || context.iteratorSymbol in obj || obj instanceof context.ReadableStream;
}
function $cm$genReadFnFromLowerableStream(context, stream) {
	if (!$cm$isStreamLowerableObject(context.lowerable, stream)) throw Error("cannot generate read fn: object is not a stream lowerable object");
	let { asyncIteratorSymbol, iteratorSymbol, ReadableStream } = context.lowerable;
	let source = stream;
	let dropIterator = (iterator) => (reason) => iterator.return ? $cm$disposeHostValue(context.disposeSymbol, iterator, () => iterator.return(reason)) : $cm$disposeHostValue(context.disposeSymbol, stream);
	let readFn;
	if (asyncIteratorSymbol in source) {
		let iterator = source[asyncIteratorSymbol]();
		readFn = () => iterator.next();
		readFn.drop = dropIterator(iterator);
	} else if (iteratorSymbol in source) {
		let iterator = source[iteratorSymbol]();
		readFn = async () => iterator.next();
		readFn.drop = dropIterator(iterator);
		readFn.sourceIsSync = !0;
	} else if (stream instanceof ReadableStream) {
		let reader = stream.getReader();
		readFn = () => reader.read();
		readFn.drop = (reason) => $cm$disposeHostValue(context.disposeSymbol, reader, () => reader.cancel(reason).finally(() => reader.releaseLock()));
	} else throw Error("invalid stream object, cannot generate read fn");
	let drop = readFn.drop;
	readFn.drop = (reason) => {
		readFn.dropped = !0;
		return drop(reason);
	};
	return readFn;
}
function $cm$genStreamHostInjectFn(_context, genArgs) {
	let { readFn, hostWriteEnd, readEnd } = genArgs;
	if (!readEnd) throw TypeError("missing read end");
	let doNothingFn = () => {};
	let resetWriteEndToIdleFn = () => {
		hostWriteEnd.hasPendingEvent() && hostWriteEnd.getPendingEvent();
	};
	let elemMeta = hostWriteEnd.getElemMeta();
	let pendingValues = new _context.PendingValueQueue(readFn, elemMeta);
	hostWriteEnd.setSourceRebufferFn((items) => pendingValues.prepend(items));
	readEnd.setHostSource?.({
		values: pendingValues,
		close: () => {
			hostWriteEnd.getPendingEvent();
			hostWriteEnd.drop();
		}
	});
	return async function generatedStreamHostInject(args) {
		let { count } = args;
		if (count < 0) throw Error("invalid count");
		if (readEnd.hasPendingEvent()) return resetWriteEndToIdleFn;
		if (hostWriteEnd.isDoneState()) return doNothingFn;
		let values = [];
		let hasPendingReadBuffer = () => !!readEnd.getPendingBufferMeta?.().buffer;
		let drainPendingValues = () => {
			count -= pendingValues.drainInto(values, count);
		};
		let writeValues = async (writeValues, dropAfterCopy = !1) => {
			resetWriteEndToIdleFn();
			let writePromise = hostWriteEnd.writeMany(writeValues, { dropAfterCopy });
			hostWriteEnd.hasPendingEvent() ? writePromise.catch(() => {}) : await writePromise;
			resetWriteEndToIdleFn();
		};
		let bail = () => {
			pendingValues.prepend(values);
			return doNothingFn;
		};
		readEnd.setHostCancelFn?.(() => {
			let buffer = readEnd.getPendingBufferMeta?.().buffer;
			if (!buffer || pendingValues.length === 0 && values.length === 0) return !1;
			values.length > 0 && pendingValues.prepend(values.splice(0));
			let cancelValues = [];
			pendingValues.drainInto(cancelValues, buffer.remaining());
			if (cancelValues.length === 0) return !1;
			resetWriteEndToIdleFn();
			let remaining = buffer.remaining();
			let writePromise = hostWriteEnd.writeMany(cancelValues);
			if (!hostWriteEnd.hasPendingEvent() && buffer.remaining() === remaining) {
				pendingValues.prepend(cancelValues);
				return !1;
			}
			writePromise.catch(() => {});
			resetWriteEndToIdleFn();
			return !0;
		});
		if (!hasPendingReadBuffer()) return doNothingFn;
		if (count === 0) {
			if (pendingValues.length === 0 && !pendingValues.done) {
				let result = pendingValues.readSourceOrPromise?.(args.componentIdx) ?? pendingValues.readSource(args.componentIdx);
				typeof result != "number" && await result;
				if (readEnd.hasPendingEvent() || !hasPendingReadBuffer()) return doNothingFn;
			}
			if (pendingValues.length > 0) readEnd.resetAndNotifyPending(readEnd.constructor.CopyResult.COMPLETED);
			else if (pendingValues.done) {
				hostWriteEnd.getPendingEvent();
				hostWriteEnd.drop();
			}
			return doNothingFn;
		}
		drainPendingValues();
		for (; count > 0 && !pendingValues.done && (values.length === 0 || pendingValues.sourceIsSync);) {
			let result = pendingValues.readSourceOrPromise?.(args.componentIdx) ?? pendingValues.readSource(args.componentIdx);
			let appended = typeof result == "number" ? result : await result;
			if (readEnd.hasPendingEvent()) return bail();
			if (!hasPendingReadBuffer()) return bail();
			drainPendingValues();
			if (values.length > 0 && !pendingValues.sourceIsSync) break;
			appended === 0 && !pendingValues.done && --count;
			if (pendingValues.done) break;
		}
		pendingValues.done && values.length === 0 && pendingValues.length > 0 && hasPendingReadBuffer() && drainPendingValues();
		if (pendingValues.done && values.length === 0) {
			hostWriteEnd.getPendingEvent();
			hostWriteEnd.drop();
			return doNothingFn;
		}
		if (!hasPendingReadBuffer()) return bail();
		await writeValues(values, pendingValues.done);
		return doNothingFn;
	};
}
function $cm$futureRead(_context, ctx, futureEndWaitableIdx, ptr) {
	let { componentIdx, futureTableIdx, memoryIdx, getMemoryFn, reallocIdx, getReallocFn, stringEncoding, isAsync, elemMeta } = ctx;
	ptr >>>= 0;
	let taskMeta = $cm$getCurrentTask(_context.taskLookup, componentIdx);
	if (!taskMeta) throw Error("missing task metadata during future operation");
	let task = taskMeta.task;
	if (!task) throw Error("missing task in metadata during future operation");
	if (!$cm$getOrCreateAsyncState(_context.lookup, componentIdx).mayLeave) throw Error("component instance is not marked as may leave");
	if (!task.mayBlock() && !isAsync) throw new _context.RuntimeError("cannot block a synchronous task before returning");
	let futureEnd = $cm$getFutureEnd(_context.ends, {
		tableIdx: futureTableIdx,
		futureEndWaitableIdx
	});
	if (!futureEnd) throw Error(`missing future with waitable idx [${futureEndWaitableIdx}] (component [${componentIdx}])`);
	if (!(futureEnd instanceof _context.FutureEnd)) throw new _context.RuntimeError("invalid future end, expected [FutureReadableEnd]");
	if (futureEnd.isDoneState()) {
		let message = futureEnd.isWritable() ? "cannot write to future after previous write succeeded or readable end dropped" : "cannot read from future after previous read succeeded";
		throw new _context.RuntimeError(message);
	}
	if (!futureEnd.isIdleState()) throw new _context.RuntimeError("cannot have concurrent operations active on a future/stream");
	if (!isAsync && futureEnd.isInSet()) throw new _context.RuntimeError($cm$WAITABLE_SYNC_IN_SET);
	if (futureEnd.hasPendingEvent()) {
		let { code, payload0: index, payload1: payload } = futureEnd.getPendingEvent();
		if (code !== _context.events.FUTURE_READ) throw Error(`mismatched event code [${code}] (expected ASYNC_EVENT_CODE.FUTURE_READ)`);
		if (index !== futureEnd.waitableIdx()) throw Error("mismatched future end index");
		return payload;
	}
	futureEnd.guestRead({
		componentIdx,
		stringEncoding,
		elemMeta,
		memory: getMemoryFn?.(),
		realloc: getReallocFn?.(),
		getReallocFn,
		ptr
	});
	if (!futureEnd.hasPendingEvent()) {
		if (isAsync) {
			futureEnd.setCopyState(_context.Base.CopyState.ASYNC_COPYING);
			return $cm$asyncBlockedCode;
		} else {
			futureEnd.setCopyState(_context.Base.CopyState.SYNC_COPYING);
			return $cm$waitSynchronously(futureEnd.getWaitable(), task.suspendUntil({ readyFn: () => futureEnd.hasPendingEvent() })).then((completed) => {
				if (!completed || !futureEnd.hasPendingEvent()) throw task.isErrored() ?? new _context.RuntimeError("synchronous future operation interrupted before completion");
				let { code, payload0: index, payload1: payload } = futureEnd.getPendingEvent();
				if (code !== _context.events.FUTURE_READ) throw Error(`mismatched event code [${code}] (expected ASYNC_EVENT_CODE.FUTURE_READ)`);
				if (index !== futureEnd.waitableIdx()) throw Error("mismatched future end index");
				return payload;
			});
		}
	}
	let { code, payload0: index, payload1: payload } = futureEnd.getPendingEvent();
	if (code !== _context.events.FUTURE_READ) throw Error(`mismatched event code [${code}] (expected ASYNC_EVENT_CODE.FUTURE_READ)`);
	if (index !== futureEnd.waitableIdx()) throw Error("mismatched future end index");
	return payload;
}
const $cm$DROP_READABLE = {
	end: "FutureReadableEnd",
	busyDrop: "cannot remove busy future"
};
function $cm$futureDrop(_context, direction, ctx, futureEndWaitableIdx) {
	let { componentIdx, futureTableIdx } = ctx;
	if (!$cm$getOrCreateAsyncState(_context.tables.lookup, componentIdx).mayLeave) throw Error("component instance is not marked as may leave");
	let futureEnd = $cm$getFutureEnd(_context.tables, {
		tableIdx: futureTableIdx,
		futureEndWaitableIdx
	});
	if (!(futureEnd instanceof _context.FutureEnd)) throw new _context.RuntimeError(`invalid future end, expected [${direction.end}]`);
	if (futureEnd.isCopying()) throw new _context.RuntimeError(direction.busyDrop);
	if ($cm$removeFutureEndFromTable(_context.tables, {
		tableIdx: futureTableIdx,
		futureWaitableIdx: futureEndWaitableIdx
	}) !== futureEnd) throw Error("removed future end does not match validated future end");
	futureEnd.drop();
}
function $cm$futureDropReadable(_context, ctx, futureEndWaitableIdx) {
	$cm$futureDrop(_context, $cm$DROP_READABLE, ctx, futureEndWaitableIdx);
}
function $cm$genFutureHostInjectFn(_context, genArgs) {
	let { promise, hostWriteEnd, stringEncoding, getReallocFn } = genArgs;
	promise instanceof Promise && promise.catch(() => {});
	let delivered = !1;
	let inject = async function generateFutureHostInject(args) {
		let { count } = args;
		if (count !== 1) throw Error("invalid count");
		if (hostWriteEnd.isDoneState()) return () => {
			throw Error("cannot inject write: host must write to future before closing");
		};
		let value;
		try {
			value = await $cm$trackHostOperation(_context.tracking, () => promise, args.componentIdx);
		} catch (err) {
			if (hostWriteEnd.isPeerDropped()) return () => {};
			if (!hostWriteEnd.getElemMeta().payloadTypeName?.startsWith("Result(")) throw Error("cannot inject write: promise failed");
			value = {
				tag: "err",
				val: $cm$getErrorPayload(_context.hasOwnProperty, err)
			};
		}
		if (hostWriteEnd.isPeerDropped()) return () => {};
		try {
			value && typeof value == "object" && value[_context.nestedSymbol] && (value = Promise.resolve(value));
			delivered = await hostWriteEnd.hostWrite({
				stringEncoding,
				value,
				getReallocFn
			});
		} catch {
			throw Error("cannot inject write: promise failed");
		}
		hostWriteEnd.getPendingEvent();
		hostWriteEnd.drop();
		return () => {
			hostWriteEnd.hasPendingEvent() && hostWriteEnd.getPendingEvent();
		};
	};
	inject.drop = () => {
		delivered || $cm$disposeHostValue(_context.disposeSymbol, promise);
	};
	return inject;
}
function $cm$isFutureLowerableObject(obj) {
	if (typeof obj != "object" || !obj) return !1;
	return obj instanceof Promise || "then" in obj && typeof obj.then == "function";
}
function $cm$flagsValue(context, value, names) {
	if (context.asBigInt) {
		if (typeof value != "bigint") throw TypeError("flags must be a bigint");
		if (value < 0n || value >> BigInt(names.length) !== 0n) throw TypeError("flags have extraneous bits set");
		return Number(value);
	}
	let bits = 0;
	if (typeof value == "object" && value) for (let [idx, name] of names.entries()) value[name] === !0 && (bits |= 1 << idx);
	else if (value != null) throw TypeError("only an object, undefined or null can be converted to flags");
	return bits;
}
function $cm$lowerFlatU8(_context, ctx) {
	if (ctx.vals.length !== 1) throw Error(`unexpected number [${ctx.vals.length}] of vals (expected 1)`);
	_context.strict && !$cm$isUint8(ctx.vals[0]) && $cm$invalidNumericPrimitive("u8", ctx.vals[0]);
	if (!ctx.memory) throw Error("missing memory for lower");
	$cm$memoryView(ctx).setUint8(ctx.storagePtr, ctx.vals[0]);
	ctx.storagePtr += 1;
}
function $cm$lowerFlatU16(_context, ctx) {
	if (!ctx.memory) throw Error("missing memory for lower");
	if (ctx.vals.length !== 1) throw Error(`unexpected number [${ctx.vals.length}] of vals (expected 1)`);
	let rem = ctx.storagePtr % 2;
	rem !== 0 && (ctx.storagePtr += 2 - rem);
	_context.strict && !$cm$isUint16(ctx.vals[0]) && $cm$invalidNumericPrimitive("u16", ctx.vals[0]);
	$cm$memoryView(ctx).setUint16(ctx.storagePtr, ctx.vals[0], !0);
	ctx.storagePtr += 2;
}
function $cm$lowerFlatU32(_context, ctx) {
	if (ctx.vals.length !== 1) throw Error(`expected single value to lower, got [${ctx.vals.length}]`);
	let rem = ctx.storagePtr % 4;
	rem !== 0 && (ctx.storagePtr += 4 - rem);
	_context.strict && !$cm$isUint32(ctx.vals[0]) && $cm$invalidNumericPrimitive("u32", ctx.vals[0]);
	$cm$memoryView(ctx).setUint32(ctx.storagePtr, ctx.vals[0], !0);
	ctx.storagePtr += 4;
}
function $cm$lowerFlatS64(_context, ctx) {
	if (ctx.vals.length !== 1) throw Error("unexpected number of vals");
	let rem = ctx.storagePtr % 8;
	rem !== 0 && (ctx.storagePtr += 8 - rem);
	_context.strict && !$cm$isInt64(ctx.vals[0]) && $cm$invalidNumericPrimitive("s64", ctx.vals[0]);
	$cm$memoryView(ctx).setBigInt64(ctx.storagePtr, ctx.vals[0], !0);
	ctx.storagePtr += 8;
}
function $cm$lowerFlatU64(_context, ctx) {
	if (ctx.vals.length !== 1) throw Error("unexpected number of vals");
	let rem = ctx.storagePtr % 8;
	rem !== 0 && (ctx.storagePtr += 8 - rem);
	_context.strict && !$cm$isUint64(ctx.vals[0]) && $cm$invalidNumericPrimitive("u64", ctx.vals[0]);
	$cm$memoryView(ctx).setBigUint64(ctx.storagePtr, ctx.vals[0], !0);
	ctx.storagePtr += 8;
}
function $cm$lowerFlatStringAny(_context, ctx) {
	switch (ctx.stringEncoding) {
		case "utf8": return $cm$lowerFlatStringUTF8(_context.utf8, ctx);
		case "utf16": return $cm$lowerFlatStringUTF16(_context.utf16, ctx);
		case "compact-utf16": {
			if (!ctx.realloc) throw Error("missing realloc during flat string lower");
			let { ptr, len } = $cm$compactUtf16Encode(_context.utf16, ctx.vals[0], ctx.realloc, ctx.memory);
			let view = $cm$memoryView(ctx);
			view.setUint32(ctx.storagePtr, ptr, !0);
			view.setUint32(ctx.storagePtr + 4, len, !0);
			ctx.storagePtr += 8;
			return;
		}
		default: throw Error(`missing/unrecognized/unsupported string encoding [${ctx.stringEncoding}]`);
	}
}
function $cm$lowerFlatStringUTF16(_context, ctx) {
	if (!ctx.realloc) throw Error("missing realloc during flat string lower");
	let { ptr, len } = $cm$utf16Encode(_context, ctx.vals[0], ctx.realloc, ctx.memory);
	let view = $cm$memoryView(ctx);
	view.setUint32(ctx.storagePtr, ptr, !0);
	view.setUint32(ctx.storagePtr + 4, len, !0);
	ctx.storagePtr += 8;
}
function $cm$lowerFlatStringUTF8(_context, ctx) {
	if (!ctx.realloc) throw Error("missing realloc during flat string lower");
	let { ptr, len } = $cm$utf8Encode(_context, ctx.vals[0], ctx.realloc, ctx.memory);
	let view = $cm$memoryView(ctx);
	view.setUint32(ctx.storagePtr, ptr, !0);
	view.setUint32(ctx.storagePtr + 4, len, !0);
	ctx.storagePtr += 8;
}
function $cm$lowerFlatRecord(meta) {
	let { fieldMetas, size32: recordSize32, align32: recordAlign32 } = meta;
	return function lowerFlatRecordInner(ctx) {
		let originalPtr = ctx.storagePtr;
		let r = ctx.vals[0];
		for (let [tag, lowerFn, size32, align32] of fieldMetas) {
			let rem = ctx.storagePtr % align32;
			rem !== 0 && (ctx.storagePtr += align32 - rem);
			let fieldPtr = ctx.storagePtr;
			ctx.vals = [r[tag]];
			lowerFn(ctx);
			ctx.storagePtr = Math.max(ctx.storagePtr, fieldPtr + size32);
		}
		ctx.storagePtr = Math.max(ctx.storagePtr, originalPtr + recordSize32);
		let rem = ctx.storagePtr % recordAlign32;
		rem !== 0 && (ctx.storagePtr += recordAlign32 - rem);
	};
}
function $cm$lowerFlatVariant(_context, meta) {
	let { variantSize32, variantAlign32, variantPayloadOffset32, caseMetas } = meta;
	let caseLookup = Object.create(null);
	for (let [idx, meta] of caseMetas.entries()) {
		let tag = meta[0];
		caseLookup[tag] = {
			discriminant: idx,
			meta
		};
	}
	return function lowerFlatVariantInner(ctx) {
		let { tag, val } = ctx.vals[0];
		let variantCase = caseLookup[tag];
		if (!variantCase) throw Error(`missing tag [${tag}] (valid tags: ${Object.keys(caseLookup)})`);
		let [, lowerFn] = variantCase.meta;
		let originalPtr = ctx.storagePtr;
		ctx.vals = [variantCase.discriminant];
		if (caseMetas.length < 256) $cm$lowerFlatU8(_context, ctx);
		else if (caseMetas.length >= 256 && caseMetas.length < 65536) $cm$lowerFlatU16(_context, ctx);
		else if (caseMetas.length >= 65536 && caseMetas.length < 4294967296) $cm$lowerFlatU32(_context, ctx);
		else throw Error(`unsupported number of cases [${caseMetas.length}]`);
		ctx.storagePtr = originalPtr + variantPayloadOffset32;
		ctx.vals = [val];
		lowerFn && lowerFn(ctx);
		ctx.storagePtr = Math.max(ctx.storagePtr, originalPtr + variantSize32);
		let rem = ctx.storagePtr % variantAlign32;
		rem !== 0 && (ctx.storagePtr += variantAlign32 - rem);
	};
}
function $cm$lowerFlatList(_context, meta) {
	let { elemLowerFn, knownLen, size32, elemSize32, elemAlign32, typedArray } = meta;
	if (!elemLowerFn) throw TypeError("missing/invalid element lower fn for list");
	return function lowerFlatListInner(ctx) {
		if (ctx.useDirectParams) {
			if ($cm$remainingParams(ctx) < 2) throw Error("insufficient params left to lower list");
			let storagePtr = $cm$readParam(ctx, 0) >>> 0;
			let elemCount = $cm$readParam(ctx, 1);
			$cm$consumeParams(ctx, 2);
			let list = ctx.vals[0];
			if (!list) throw Error("missing direct param value");
			if (elemCount !== list.length) throw Error("list length does not match allocated storage");
			let lowerCtx = $cm$createLowerContext({
				storagePtr,
				memory: ctx.memory,
				stringEncoding: ctx.stringEncoding,
				componentIdx: ctx.componentIdx,
				realloc: ctx.realloc,
				lowerResource: ctx.lowerResource,
				vals: []
			});
			for (let idx = 0; idx < list.length; idx++) {
				let elemPtr = storagePtr + idx * elemSize32;
				lowerCtx.storagePtr = elemPtr;
				lowerCtx.vals = list.slice(idx, idx + 1);
				elemLowerFn(lowerCtx);
				lowerCtx.storagePtr = Math.max(lowerCtx.storagePtr, elemPtr + elemSize32);
			}
			ctx.storagePtr = lowerCtx.storagePtr;
			return;
		}
		let elems = ctx.vals[0];
		let totalSizeBytes = knownLen === void 0 ? 8 : size32 ?? elems.length * elemSize32;
		if (ctx.storageLen !== void 0 && totalSizeBytes > ctx.storageLen) throw Error("not enough storage remaining for list flat lower");
		if (knownLen === void 0) {
			if (!ctx.realloc) throw Error("missing realloc during flat string lower");
			let dataPtr = ctx.realloc(0, 0, elemAlign32, elemSize32 * elems.length);
			ctx.vals[0] = dataPtr;
			$cm$lowerFlatU32(_context.numeric, ctx);
			ctx.vals[0] = elems.length;
			$cm$lowerFlatU32(_context.numeric, ctx);
			let origPtr = ctx.storagePtr;
			ctx.storagePtr = dataPtr;
			if (typedArray !== void 0 && elems instanceof typedArray && (_context.littleEndian || elemSize32 === 1)) new Uint8Array(ctx.memory.buffer, dataPtr, elems.byteLength).set(new Uint8Array(elems.buffer, elems.byteOffset, elems.byteLength));
			else for (let [idx, elem] of elems.entries()) {
				let elemPtr = dataPtr + idx * elemSize32;
				ctx.storagePtr = elemPtr;
				ctx.vals = [elem];
				elemLowerFn(ctx);
				ctx.storagePtr = Math.max(ctx.storagePtr, elemPtr + elemSize32);
			}
			ctx.storagePtr = origPtr;
		} else {
			if (elems.length !== knownLen) throw TypeError(`invalid list input of length [${elems.length}], must be length [${knownLen}]`);
			let originalPtr = ctx.storagePtr;
			for (let [idx, elem] of elems.entries()) {
				let elemPtr = originalPtr + idx * elemSize32;
				ctx.storagePtr = elemPtr;
				ctx.vals = [elem];
				elemLowerFn(ctx);
				ctx.storagePtr = Math.max(ctx.storagePtr, elemPtr + elemSize32);
			}
		}
	};
}
function $cm$lowerFlatTuple(meta) {
	let { elemLowerMetas, size32: tupleSize32, align32: tupleAlign32 } = meta;
	return function lowerFlatTupleInner(ctx) {
		let originalPtr = ctx.storagePtr;
		let tuple = ctx.vals[0];
		for (let [idx, [lowerFn, size32, align32]] of elemLowerMetas.entries()) {
			let rem = ctx.storagePtr % align32;
			rem !== 0 && (ctx.storagePtr += align32 - rem);
			let elemPtr = ctx.storagePtr;
			ctx.vals = [tuple[idx]];
			lowerFn(ctx);
			ctx.storagePtr = Math.max(ctx.storagePtr, elemPtr + size32);
		}
		ctx.storagePtr = Math.max(ctx.storagePtr, originalPtr + tupleSize32);
		let rem = ctx.storagePtr % tupleAlign32;
		rem !== 0 && (ctx.storagePtr += tupleAlign32 - rem);
	};
}
function $cm$lowerFlatFlags(_context, meta) {
	let { names, align32, intSizeBytes } = meta;
	return function lowerFlatFlagsInner(ctx) {
		if (ctx.vals.length !== 1) throw Error("unexpected number of vals");
		let flagValue = $cm$flagsValue(_context, ctx.vals[0], names);
		let rem = ctx.storagePtr % align32;
		rem !== 0 && (ctx.storagePtr += align32 - rem);
		let dv = $cm$memoryView(ctx);
		if (intSizeBytes === 1) dv.setUint8(ctx.storagePtr, flagValue);
		else if (intSizeBytes === 2) dv.setUint16(ctx.storagePtr, flagValue, !0);
		else if (intSizeBytes === 4) dv.setUint32(ctx.storagePtr, flagValue, !0);
		else throw Error(`unrecognized flag size [${intSizeBytes} bytes]`);
		ctx.storagePtr += intSizeBytes;
	};
}
function $cm$lowerFlatEnum(_context, meta) {
	let f = $cm$lowerFlatVariant(_context, meta);
	return function lowerFlatEnumInner(ctx) {
		let v = ctx.vals[0];
		typeof v == "object" && v && Object.keys(v).length === 2 && "tag" in v || (ctx.vals[0] = { tag: v });
		f(ctx);
	};
}
function $cm$lowerFlatOption(_context, meta) {
	let { payloadMaybeNull } = meta;
	let f = $cm$lowerFlatVariant(_context, meta);
	return function lowerFlatOptionInner(ctx) {
		let v = ctx.vals[0];
		v == null ? ctx.vals[0] = { tag: "none" } : payloadMaybeNull ? (typeof v != "object" || Object.keys(v).length !== 2 || !("tag" in v) || v.tag !== "some" && v.tag !== "none" || !("val" in v)) && (ctx.vals[0] = {
			tag: "some",
			val: v
		}) : ctx.vals[0] = {
			tag: "some",
			val: v
		};
		f(ctx);
	};
}
function $cm$lowerFlatResult(_context, meta) {
	let f = $cm$lowerFlatVariant(_context, meta);
	return function lowerFlatResultInner(ctx) {
		let v = ctx.vals[0];
		typeof v == "object" && v && Object.keys(v).length === 2 && "tag" in v && (v.tag === "ok" || v.tag === "err") && "val" in v || (ctx.vals[0] = {
			tag: "ok",
			val: v
		});
		f(ctx);
	};
}
function $cm$lowerFlatOwn(_context, meta) {
	let { lowerFn, componentIdx, tableIdx } = meta;
	return function lowerFlatOwnInner(ctx) {
		if (ctx.componentIdx !== componentIdx) throw Error(`component index mismatch (expected [${componentIdx}], lift called from [${ctx.componentIdx}])`);
		let obj = ctx.vals[0];
		if (obj == null) throw Error("missing resource");
		let handle = ctx.lowerResource ? ctx.lowerResource(obj, tableIdx) : lowerFn(obj);
		ctx.vals[0] = handle;
		$cm$lowerFlatU32(_context, ctx);
	};
}
function $cm$lowerFlatFuture(_context, meta) {
	let { componentIdx, futureTableIdx, elemMeta } = meta;
	return function lowerFlatFutureInner(ctx) {
		let future = ctx.vals[0];
		if (!future) throw Error("missing external future value");
		$cm$isFutureLowerableObject(future) || (future = Promise.resolve(future));
		let globalRep = future[_context.resourceRep];
		let waitableIdx;
		if (globalRep) {
			let hostFuture = _context.futures.get(globalRep);
			if (!hostFuture) throw Error(`missing host future with global rep [${globalRep}]`);
			waitableIdx = hostFuture.returnToGuest();
		} else {
			let cstate = $cm$getOrCreateAsyncState(_context.lookup, componentIdx);
			if (!cstate) throw Error(`missing async state for component [${componentIdx}]`);
			elemMeta.stringEncoding = "utf8";
			let { writeEnd, readEnd } = $cm$createFuture(_context.creation, cstate, {
				tableIdx: futureTableIdx,
				elemMeta
			});
			let hostInjectFn = $cm$genFutureHostInjectFn(_context.injection, {
				promise: future,
				stringEncoding: elemMeta.stringEncoding,
				hostWriteEnd: writeEnd
			});
			readEnd.setHostInjectFn(hostInjectFn);
			waitableIdx = readEnd.waitableIdx();
		}
		if (ctx.storagePtr !== void 0 && ctx.storagePtr !== null) {
			ctx.vals[0] = waitableIdx;
			$cm$lowerFlatU32(_context.numeric, ctx);
		}
		return waitableIdx;
	};
}
function $cm$lowerFlatStream(_context, meta) {
	let { componentIdx, streamTableIdx, elemMeta } = meta;
	return function lowerFlatStreamInner(ctx) {
		let stream = ctx.vals[0];
		if (!stream) throw Error("missing external stream value");
		let globalRep;
		let waitableIdx;
		if (stream instanceof _context.lowerable.Stream) {
			globalRep = stream[_context.resourceRep];
			let internalStream = _context.streams.get(globalRep);
			if (!internalStream || !(internalStream instanceof _context.InternalStream)) throw Error(`failed to find internal stream with rep [${globalRep}]`);
			waitableIdx = internalStream.readEnd().waitableIdx();
		} else if ($cm$isStreamLowerableObject(_context.lowerable, stream)) {
			globalRep = stream[_context.resourceRep];
			if (globalRep) {
				let hostStream = _context.streams.get(globalRep);
				if (!hostStream) throw Error(`missing host stream with global rep [${globalRep}]`);
				waitableIdx = hostStream.returnToGuest();
			} else {
				let cstate = $cm$getOrCreateAsyncState(_context.lookup, componentIdx);
				if (!cstate) throw Error(`missing async state for component [${componentIdx}]`);
				let { writeEnd, readEnd } = $cm$createStream(_context.creation, cstate, {
					tableIdx: streamTableIdx,
					elemMeta
				});
				let readFn = $cm$genReadFnFromLowerableStream(_context.source, stream);
				let hostInjectFn = $cm$genStreamHostInjectFn(_context.injection, {
					readFn,
					hostWriteEnd: writeEnd,
					readEnd
				});
				readEnd.setHostInjectFn(hostInjectFn);
				readEnd.setHostDropFn(readFn.drop);
				waitableIdx = readEnd.waitableIdx();
			}
		} else throw Error("object does not conform to supported stream interfaces");
		if (ctx.storagePtr !== void 0 && ctx.storagePtr !== null) {
			ctx.vals[0] = waitableIdx;
			$cm$lowerFlatU32(_context.numeric, ctx);
		}
		return waitableIdx;
	};
}
let $cm$dropFutureValue;
function $cm$defineBaseFutureValue() {
	return class BaseFutureValue {
		static {
			$cm$dropFutureValue = (value) => value.#drop();
		}
		#$1a;
		#$87;
		#$83;
		#$1c;
		#$1d = !1;
		#$19 = !1;
		#$7e;
		#$35 = 0;
		#$90;
		constructor(disposeSymbol, store, start, dropFn) {
			this.#$1a = disposeSymbol;
			this.#$87 = store;
			if (typeof start != "function") throw TypeError("future start operation must be a function");
			this.#$83 = start;
			this.#$1c = dropFn;
			this.#$90 = this.#then.bind(this);
		}
		get then() {
			return this.#$35 === 0 ? this.#$90 : void 0;
		}
		#read() {
			this.#$7e ||= Promise.resolve().then(this.#$83);
			return this.#$7e;
		}
		resolveAsValue(resolve) {
			this.#$35++;
			try {
				resolve(this);
			} finally {
				this.#$35--;
			}
		}
		#deliver(resolve, value) {
			if (typeof value == "object" && value && #$87 in value && value.#$87 === this.#$87) {
				value.resolveAsValue(resolve);
				return;
			}
			resolve(value);
		}
		#then(resolve, reject) {
			let droppedError = () => Error("future was dropped");
			return (this.#$1d ? Promise.reject(droppedError()) : this.#read()).then((box) => {
				if (this.#$1d) {
					if (typeof reject == "function") return reject(droppedError());
					throw droppedError();
				}
				this.#$19 = !0;
				return this.#deliver(resolve, box.value);
			}, reject);
		}
		#drop() {
			if (this.#$1d) return;
			this.#$1d = !0;
			this.#$1c?.();
			this.#$7e?.then((box) => {
				this.#$19 || $cm$disposeHostValue(this.#$1a, box.value);
			}, () => {});
		}
	};
}
let $cm$sharedBaseFutureValue;
function $cm$initializeFutureValueClass(disposeSymbol) {
	let BaseFutureValue = $cm$sharedBaseFutureValue ??= $cm$defineBaseFutureValue();
	let store = {};
	return class FutureValue extends BaseFutureValue {
		constructor(start, dropFn) {
			super(disposeSymbol, store, start, dropFn);
		}
		[disposeSymbol]() {
			$cm$dropFutureValue(this);
		}
	};
}
function $cm$trackGuestWaitOnHost(context, meta) {
	if (!(meta.buffer && meta.componentIdx !== -1 && meta.componentIdx != null) || !meta.hostHeld) {
		let endHostWait = meta.endHostWait;
		meta.endHostWait = null;
		endHostWait?.();
		return;
	}
	if (meta.endHostWait || context.storeTrap.stopped) return;
	let { promise, resolve } = $cm$promiseWithResolvers();
	meta.endHostWait = resolve;
	Promise.resolve($cm$trackHostOperation(context, () => promise, meta.componentIdx)).catch($cm$emptyFunc);
}
function $cm$initializeFutureEndClass(events, tracking) {
	var _a;
	class FutureEnd {
		static CopyResult = {
			COMPLETED: 0,
			DROPPED: 1,
			CANCELLED: 2
		};
		static CopyState = {
			IDLE: 1,
			SYNC_COPYING: 2,
			ASYNC_COPYING: 3,
			CANCELLING_COPY: 4,
			DONE: 5
		};
		#$5f;
		#$98;
		#$17 = _a.CopyState.IDLE;
		#$1d = !1;
		#$47;
		#$55;
		constructor(args) {
			if (!args.pendingBufferMeta) throw Error("missing pending buffer");
			this.#$5f = args.pendingBufferMeta;
			if (!args.waitable) throw Error("missing pending buffer");
			this.#$98 = args.waitable;
			if (args.isPeerDroppedFn !== void 0 && typeof args.isPeerDroppedFn != "function") throw TypeError("isPeerDroppedFn must be a function");
			this.#$47 = args.isPeerDroppedFn ?? (() => !1);
			if (args.notifyPeerDroppedFn !== void 0 && typeof args.notifyPeerDroppedFn != "function") throw TypeError("notifyPeerDroppedFn must be a function");
			this.#$55 = args.notifyPeerDroppedFn ?? (() => {});
		}
		getWaitable() {
			return this.#$98;
		}
		setWaitable(w) {
			this.#$98 = w;
		}
		setCopyState(state) {
			this.#$17 = state;
		}
		getCopyState() {
			return this.#$17;
		}
		isDoneState() {
			return this.getCopyState() === _a.CopyState.DONE;
		}
		isCancelledState() {
			return this.getCopyState() === _a.CopyState.CANCELLED;
		}
		isIdleState() {
			return this.getCopyState() === _a.CopyState.IDLE;
		}
		isCopying() {
			switch (this.#$17) {
				case _a.CopyState.IDLE:
				case _a.CopyState.DONE: return !1;
				case _a.CopyState.SYNC_COPYING:
				case _a.CopyState.ASYNC_COPYING:
				case _a.CopyState.CANCELLING_COPY: return !0;
				default: throw Error("invalid/unknown copying state");
			}
		}
		setPendingBufferMeta(args) {
			let { componentIdx, buffer, isWrite, onCopyDoneFn } = args;
			this.#$5f.componentIdx = componentIdx;
			this.#$5f.buffer = buffer;
			this.#$5f.isWrite = isWrite;
			this.#$5f.onCopyDoneFn = onCopyDoneFn;
			this.#trackHostWait();
		}
		markHostHeld() {
			this.#$5f.hostHeld = !0;
			this.#trackHostWait();
		}
		clearHostHeld() {
			this.#$5f.hostHeld = !1;
			this.#trackHostWait();
		}
		#trackHostWait() {
			tracking && $cm$trackGuestWaitOnHost(tracking, this.#$5f);
		}
		resetPendingBufferMeta() {
			this.setPendingBufferMeta({
				componentIdx: null,
				buffer: null,
				isWrite: null,
				onCopyDoneFn: null
			});
		}
		getPendingBufferMeta() {
			return this.#$5f;
		}
		resetAndNotifyPending(result) {
			let f = this.#$5f.onCopyDoneFn;
			this.resetPendingBufferMeta();
			f && f(result);
		}
		setPendingEvent(fn) {
			if (!this.#$98) throw Error("missing/invalid waitable");
			this.#$98.setPendingEvent(fn);
		}
		hasPendingEvent() {
			if (!this.#$98) throw Error("missing/invalid waitable");
			return this.#$98.hasPendingEvent();
		}
		isInSet() {
			if (!this.#$98) throw Error("missing/invalid waitable");
			return this.#$98.isInSet();
		}
		getPendingEvent() {
			if (!this.#$98) throw Error("missing/invalid waitable");
			return this.#$98.getPendingEvent();
		}
		isDropped() {
			return this.#$1d;
		}
		isPeerDropped() {
			return this.#$47();
		}
		notifyDropped() {
			if (this.isDropped() || this.isDoneState() || this.hasPendingEvent()) return;
			let eventCode = this.isReadable() ? events.FUTURE_READ : events.FUTURE_WRITE;
			this.setPendingEvent(() => {
				this.setCopyState(_a.CopyState.DONE);
				return {
					code: eventCode,
					payload0: this.waitableIdx(),
					payload1: _a.CopyResult.DROPPED
				};
			});
		}
		onInstanceStop() {
			if (this.#$1d) return;
			this.resetPendingBufferMeta();
			this.notifyDropped();
			this.#$1d = !0;
			this.#$55();
			this.#$98.drop();
		}
		drop() {
			if (this.isDropped()) throw Error("future already dropped");
			if (this.#$5f.buffer) {
				if (!this.#$5f.isWrite) throw Error("non-writable pending buffer during drop (reader blocked)");
				this.resetAndNotifyPending(_a.CopyResult.DROPPED);
			}
			this.#$1d = !0;
			this.#$55();
			this.#$98.drop();
		}
	}
	_a = FutureEnd;
	return FutureEnd;
}
function $cm$initializeFutureReadableEndClass(_context) {
	let FutureEnd = _context.FutureEnd;
	let { FutureValue } = _context;
	class FutureReadableEnd extends FutureEnd {
		#$2e;
		#$2c;
		#$45;
		#$3c;
		#$1e;
		#$30;
		#$67;
		target;
		constructor(args) {
			super(args);
			if (!args.elemMeta) throw Error("missing/invalid element meta");
			this.#$1e = args.elemMeta;
			if (args.tableIdx === void 0) throw Error("missing index for future table idx");
			this.#$2c = args.tableIdx;
			this.#$3c = args.hostInjectFn;
			this.#$45 = args.hostOwned;
		}
		isReadable() {
			return !0;
		}
		isWritable() {
			return !1;
		}
		setTarget(tgt) {
			this.target = tgt;
		}
		getElemMeta() {
			return { ...this.#$1e };
		}
		futureTableIdx() {
			return this.#$2c;
		}
		setFutureTableIdx(idx) {
			this.#$2c = idx;
		}
		globalFutureMapRep() {
			return this.#$2e;
		}
		setGlobalFutureMapRep(rep) {
			this.#$2e = rep;
		}
		waitableIdx() {
			return this.getWaitable().idx();
		}
		setWaitableIdx(idx) {
			let w = this.getWaitable();
			w.setIdx(idx);
			w.setTarget(`waitable for FutureReadableEnd (waitable [${idx}])`);
		}
		handle() {
			return this.#$30;
		}
		setHandle(h) {
			this.#$30 = h;
		}
		setHostInjectFn(f) {
			if (this.#$3c) throw Error("host injection fn is already set");
			this.#$3c = f;
		}
		promise() {
			if (this.#$67) return this.#$67;
			this.#$67 = new FutureValue(() => this.hostRead({ stringEncoding: "utf8" }), () => this.hostDrop());
			return this.#$67;
		}
		cancel() {
			this.resetAndNotifyPending(FutureEnd.CopyResult.CANCELLED);
		}
		_read(args) {
			let { buffer, onCopyDoneFn, componentIdx } = args;
			if (!buffer) throw Error("missing buffer for future read");
			if (this.isDropped()) throw Error("cannot read from dropped future");
			if (buffer.remaining() !== 1) throw Error(`invalid remaining values in buffer (expecetd one, received [${buffer.remaining()}]`);
			let meta = this.getPendingBufferMeta();
			if (!meta) throw Error("missing pending buffer metadata");
			if (!meta.buffer) {
				this.setPendingBufferMeta({
					buffer,
					componentIdx,
					isWrite: !1,
					onCopyDoneFn
				});
				return;
			}
			if (componentIdx === meta.componentIdx && componentIdx !== -1 && !(this.#$1e.isNone || this.#$1e.isNumeric)) throw new _context.RuntimeError("cannot read from and write to intra-component future");
			let transferResources = buffer.componentIdx() !== -1 && meta.buffer.componentIdx() !== -1;
			$cm$transferBuffer(meta.buffer, buffer, 1, { transferResources });
			this.resetAndNotifyPending(FutureEnd.CopyResult.COMPLETED);
			onCopyDoneFn(FutureEnd.CopyResult.COMPLETED);
		}
		guestRead(args) {
			let { componentIdx, stringEncoding, memory, realloc, ptr, data } = args;
			let elemMeta = {
				...args.elemMeta ?? this.#$1e,
				stringEncoding: stringEncoding ?? this.#$1e.stringEncoding,
				getReallocFn: args.getReallocFn ?? this.#$1e.getReallocFn
			};
			if (elemMeta.isBorrowed) throw Error("cannot call future.read on a borrow");
			let buffer = args.buffer;
			buffer ||= _context.buffers.createBuffer({
				componentIdx,
				memory,
				realloc,
				start: ptr,
				data,
				count: 1,
				isReadable: this.isWritable(),
				isWritable: this.isReadable(),
				elemMeta
			}).buffer;
			let futureEvent = (res) => {
				if (buffer.remaining() === 0) {
					if (res !== FutureEnd.CopyResult.COMPLETED) throw Error("invalid buffer state, expected zero remaining post-completion");
				} else if (res === FutureEnd.CopyResult.COMPLETED) throw Error("invalid buffer state, expected 1 remaining post-completion");
				res === FutureEnd.CopyResult.DROPPED || res === FutureEnd.CopyResult.COMPLETED ? this.setCopyState(FutureEnd.CopyState.DONE) : this.setCopyState(FutureEnd.CopyState.IDLE);
				return {
					code: _context.events.FUTURE_READ,
					payload0: this.waitableIdx(),
					payload1: res
				};
			};
			let isReadableEnd = this.isReadable();
			let onCopyDoneFn = (res) => {
				if (res === FutureEnd.CopyResult.DROPPED && isReadableEnd) throw Error("cannot read from a dropped future");
				this.setPendingEvent(() => futureEvent(res));
			};
			let injectedWritePromise;
			this.#$3c && (injectedWritePromise = this.#$3c({
				count: 1,
				componentIdx
			}));
			this._read({
				buffer,
				onCopyDoneFn,
				componentIdx
			});
			injectedWritePromise && injectedWritePromise.then((cleanupFn) => cleanupFn(), (err) => this.setPendingEvent(() => {
				throw err;
			}));
			return { buffer };
		}
		async hostRead(args) {
			if (_context.storeTrap.stopped) throw _context.storeTrap.error;
			let { stringEncoding } = args;
			let { buffer } = await this.guestRead({
				stringEncoding,
				isAsync: !0,
				data: [],
				componentIdx: -1
			});
			if (!this.hasPendingEvent()) {
				this.setCopyState(FutureEnd.CopyState.ASYNC_COPYING);
				await new Promise((resolve) => {
					let waitInterval = setInterval(() => {
						if (!this.hasPendingEvent() && !this.isDropped()) return;
						clearInterval(waitInterval);
						resolve();
					});
				});
				if (!this.hasPendingEvent()) throw Error("future dropped while being read");
			}
			let { code, payload0: index, payload1: payload } = this.getPendingEvent();
			if (code !== _context.events.FUTURE_READ) throw Error(`mismatched event code [${code}] for host future read`);
			if (index !== this.waitableIdx()) throw Error("mismatched future end index");
			if (payload === FutureEnd.CopyResult.DROPPED && _context.storeTrap.stopped) throw _context.storeTrap.error;
			let vs = buffer.read(1);
			if (vs.length !== 1) throw Error("multiple results from future");
			let componentIdx = this.getWaitable().componentIdx();
			componentIdx !== -1 && await $cm$getOrCreateAsyncState(_context.lookup, componentIdx).waitForExclusiveRelease();
			return { value: vs[0] };
		}
		hostDrop() {
			if (this.isDropped()) return;
			let meta = this.getPendingBufferMeta();
			meta.buffer && !meta.isWrite && this.resetPendingBufferMeta();
			this.drop();
		}
		drop() {
			super.drop();
			this.#$3c?.drop?.();
		}
		onInstanceStop() {
			if (this.isDropped()) return;
			super.onInstanceStop();
			this.#$3c?.drop?.();
		}
	}
	return FutureReadableEnd;
}
function $cm$initializeFutureWritableEndClass(_context) {
	let FutureEnd = _context.FutureEnd;
	let { FutureValue } = _context;
	class FutureWritableEnd extends FutureEnd {
		#$2e;
		#$2c;
		#$45;
		#$3c;
		#$1e;
		#$30;
		#$67;
		target;
		constructor(args) {
			super(args);
			if (!args.elemMeta) throw Error("missing/invalid element meta");
			this.#$1e = args.elemMeta;
			if (args.tableIdx === void 0) throw Error("missing index for future table idx");
			this.#$2c = args.tableIdx;
			this.#$3c = args.hostInjectFn;
			this.#$45 = args.hostOwned;
		}
		isReadable() {
			return !1;
		}
		isWritable() {
			return !0;
		}
		setTarget(tgt) {
			this.target = tgt;
		}
		getElemMeta() {
			return { ...this.#$1e };
		}
		futureTableIdx() {
			return this.#$2c;
		}
		setFutureTableIdx(idx) {
			this.#$2c = idx;
		}
		globalFutureMapRep() {
			return this.#$2e;
		}
		setGlobalFutureMapRep(rep) {
			this.#$2e = rep;
		}
		waitableIdx() {
			return this.getWaitable().idx();
		}
		setWaitableIdx(idx) {
			let w = this.getWaitable();
			w.setIdx(idx);
			w.setTarget(`waitable for FutureWritableEnd (waitable [${idx}])`);
		}
		handle() {
			return this.#$30;
		}
		setHandle(h) {
			this.#$30 = h;
		}
		setHostInjectFn(f) {
			if (this.#$3c) throw Error("host injection fn is already set");
			this.#$3c = f;
		}
		promise() {
			if (this.#$67) return this.#$67;
			this.#$67 = new FutureValue(() => this.hostRead({ stringEncoding: "utf8" }));
			return this.#$67;
		}
		cancel() {
			this.resetAndNotifyPending(FutureEnd.CopyResult.CANCELLED);
		}
		_write(args) {
			let { buffer, onCopyDoneFn, componentIdx } = args;
			if (!buffer) throw Error("missing buffer for future write");
			if (buffer.remaining() !== 1) throw Error("invalid remaining capacity for pending buffer");
			if (this.isDropped()) throw Error("cannot write to dropped future");
			if (this.isPeerDropped()) {
				onCopyDoneFn(FutureEnd.CopyResult.DROPPED);
				return;
			}
			let meta = this.getPendingBufferMeta();
			if (!meta) throw Error("missing pending buffer metadata");
			if (!meta.buffer) {
				this.setPendingBufferMeta({
					buffer,
					componentIdx,
					isWrite: !0,
					onCopyDoneFn
				});
				return;
			}
			if (componentIdx === meta.componentIdx && componentIdx !== -1 && !(this.#$1e.isNone || this.#$1e.isNumeric)) throw new _context.RuntimeError("cannot read from and write to intra-component future");
			let transferResources = buffer.componentIdx() !== -1 && meta.buffer.componentIdx() !== -1;
			$cm$transferBuffer(buffer, meta.buffer, 1, { transferResources });
			this.resetAndNotifyPending(FutureEnd.CopyResult.COMPLETED);
			onCopyDoneFn(FutureEnd.CopyResult.COMPLETED);
		}
		guestWrite(args) {
			let { componentIdx, stringEncoding, memory, realloc, ptr, data } = args;
			let elemMeta = {
				...args.elemMeta ?? this.#$1e,
				stringEncoding: stringEncoding ?? this.#$1e.stringEncoding,
				getReallocFn: args.getReallocFn ?? this.#$1e.getReallocFn
			};
			if (elemMeta.isBorrowed) throw Error("cannot call future.read on a borrow");
			let buffer = args.buffer;
			buffer ||= _context.buffers.createBuffer({
				componentIdx,
				memory,
				realloc,
				start: ptr,
				data,
				count: 1,
				isReadable: this.isWritable(),
				isWritable: this.isReadable(),
				elemMeta
			}).buffer;
			let futureEvent = (res) => {
				if (buffer.remaining() === 0) {
					if (res !== FutureEnd.CopyResult.COMPLETED) throw Error("invalid buffer state, expected zero remaining post-completion");
				} else if (res === FutureEnd.CopyResult.COMPLETED) throw Error("invalid buffer state, expected 1 remaining post-completion");
				res === FutureEnd.CopyResult.DROPPED || res === FutureEnd.CopyResult.COMPLETED ? this.setCopyState(FutureEnd.CopyState.DONE) : this.setCopyState(FutureEnd.CopyState.IDLE);
				return {
					code: _context.events.FUTURE_WRITE,
					payload0: this.waitableIdx(),
					payload1: res
				};
			};
			let onCopyDoneFn = (res) => {
				this.setPendingEvent(() => futureEvent(res));
			};
			this._write({
				buffer,
				onCopyDoneFn,
				componentIdx
			});
			return { buffer };
		}
		async hostWrite(args) {
			let { stringEncoding, value, getReallocFn } = args;
			let { buffer } = await this.guestWrite({
				stringEncoding,
				getReallocFn,
				isAsync: !0,
				data: [value],
				componentIdx: -1
			});
			if (!this.hasPendingEvent()) {
				this.setCopyState(FutureEnd.CopyState.ASYNC_COPYING);
				await new Promise((resolve) => {
					let waitInterval = setInterval(() => {
						if (!this.hasPendingEvent()) return;
						clearInterval(waitInterval);
						resolve();
					});
				});
				if (!this.hasPendingEvent()) throw Error("missing pending event after blocked future write");
			}
			let { code, payload0: index, payload1: payload } = this.getPendingEvent();
			if (code !== _context.events.FUTURE_WRITE) throw Error(`mismatched event code [${code}] for host future write`);
			if (index !== this.waitableIdx()) throw Error("mismatched future end index");
			return payload === FutureEnd.CopyResult.COMPLETED;
		}
		drop() {
			if (this.isWritable() && !this.isDoneState()) throw new _context.RuntimeError("cannot drop future write end without first writing a value");
			super.drop();
			this.#$3c?.drop?.();
		}
		onInstanceStop() {
			if (this.isDropped()) return;
			super.onInstanceStop();
			this.#$3c?.drop?.();
		}
	}
	return FutureWritableEnd;
}
function $cm$defineInternalFuture() {
	return class InternalFuture {
		#$2e;
		#$5f = {};
		#$1e;
		#$69;
		#$9d;
		constructor(context, args) {
			if (!args.elemMeta) throw Error("missing/invalid future element metadata");
			if (args.tableIdx === void 0) throw Error("missing/invalid future table idx");
			if (!args.readWaitable) throw Error("missing/invalid read waitable");
			if (!args.writeWaitable) throw Error("missing/invalid write waitable");
			let { tableIdx, elemMeta, readWaitable, writeWaitable } = args;
			this.#$1e = args.elemMeta;
			this.#$69 = new context.FutureReadableEnd({
				tableIdx,
				elemMeta: this.#$1e,
				pendingBufferMeta: this.#$5f,
				target: "future read end (@ init)",
				waitable: readWaitable,
				hostInjectFn: args.hostInjectFn,
				isPeerDroppedFn: () => this.#$9d?.isDropped() ?? !1,
				notifyPeerDroppedFn: () => this.#$9d?.notifyDropped()
			});
			this.#$9d = new context.FutureWritableEnd({
				tableIdx,
				elemMeta: this.#$1e,
				pendingBufferMeta: this.#$5f,
				target: "future write end (@ init)",
				waitable: writeWaitable,
				hostOwned: !0,
				isPeerDroppedFn: () => this.#$69.isDropped(),
				notifyPeerDroppedFn: () => this.#$69.notifyDropped()
			});
		}
		onInstanceStop() {
			this.#$69.onInstanceStop();
			this.#$9d.onInstanceStop();
		}
		elemMeta() {
			return this.#$1e;
		}
		readEnd() {
			return this.#$69;
		}
		writeEnd() {
			return this.#$9d;
		}
		globalFutureMapRep() {
			return this.#$2e;
		}
		setGlobalFutureMapRep(rep) {
			this.#$2e = rep;
			this.#$69.setGlobalFutureMapRep(rep);
			this.#$9d.setGlobalFutureMapRep(rep);
		}
	};
}
let $cm$sharedInternalFuture;
function $cm$initializeInternalFutureClass(_context) {
	let InternalFuture = $cm$sharedInternalFuture ??= $cm$defineInternalFuture();
	class StoreInternalFuture extends InternalFuture {
		constructor(args) {
			super(_context, args);
		}
	}
	return StoreInternalFuture;
}
function $cm$initializeStreamEndClass(_context) {
	var _a;
	let { events } = _context;
	class StreamEnd {
		static CopyResult = {
			COMPLETED: 0,
			DROPPED: 1,
			CANCELLED: 2
		};
		static CopyState = {
			IDLE: 1,
			SYNC_COPYING: 2,
			ASYNC_COPYING: 3,
			CANCELLING_COPY: 4,
			DONE: 5
		};
		#$98;
		#$1e;
		#$5f;
		#$e;
		#$89;
		#$30;
		#$2f;
		#$3c;
		#$3b;
		#$39;
		#$6e = null;
		#$17 = _a.CopyState.IDLE;
		#$61 = [];
		#$1d = !1;
		#$47;
		#$55;
		target;
		constructor(args) {
			let { tableIdx } = args;
			if (tableIdx === void 0 || typeof tableIdx != "number") throw TypeError(`missing table idx [${tableIdx}]`);
			if (tableIdx < 0 || tableIdx > 2147483647) throw TypeError(`invalid  tableIdx [${tableIdx}]`);
			if (!args.waitable) throw Error("missing/invalid waitable");
			this.#$89 = args.tableIdx;
			this.#$98 = args.waitable;
			if (!args.elemMeta) throw Error("missing/invalid element meta");
			this.#$1e = args.elemMeta;
			if (!args.pendingBufferMeta) throw Error("missing/invalid shared pending buffer meta");
			this.#$5f = args.pendingBufferMeta;
			if (args.isPeerDroppedFn !== void 0 && typeof args.isPeerDroppedFn != "function") throw TypeError("isPeerDroppedFn must be a function");
			if (args.notifyPeerDroppedFn !== void 0 && typeof args.notifyPeerDroppedFn != "function") throw TypeError("notifyPeerDroppedFn must be a function");
			this.#$47 = args.isPeerDroppedFn ?? (() => !1);
			this.#$55 = args.notifyPeerDroppedFn ?? (() => {});
			this.target = args.target;
		}
		streamTableIdx() {
			return this.#$89;
		}
		setStreamTableIdx(idx) {
			this.#$89 = idx;
		}
		handle() {
			return this.#$30;
		}
		setHandle(h) {
			this.#$30 = h;
		}
		globalStreamMapRep() {
			return this.#$2f;
		}
		setGlobalStreamMapRep(rep) {
			this.#$2f = rep;
		}
		waitableIdx() {
			return this.getWaitable().idx();
		}
		setWaitableIdx(idx) {
			let w = this.getWaitable();
			w.setIdx(idx);
			w.setTarget(`waitable for ${this.isReadable() ? "read" : "write"} end (waitable [${idx}])`);
		}
		setHostInjectFn(f) {
			if (this.#$3c) throw Error("host injection fn is already set");
			this.#$3c = f;
		}
		setHostDropFn(f) {
			if (this.#$3b) throw Error("host drop fn is already set");
			this.#$3b = f;
		}
		setHostCancelFn(f) {
			this.#$39 = f;
		}
		hasHostInject() {
			return !!this.#$3c;
		}
		getElemMeta() {
			return { ...this.#$1e };
		}
		takeRejectedLength() {
			let rejectedLength = this.#$6e;
			this.#$6e = null;
			return rejectedLength;
		}
		setRejectedLength(rejectedLength) {
			this.#$6e = rejectedLength;
		}
		isDoneState() {
			return this.getCopyState() === _a.CopyState.DONE;
		}
		isIdleState() {
			return this.getCopyState() === _a.CopyState.IDLE;
		}
		setTarget(tgt) {
			this.target = tgt;
		}
		getWaitable() {
			return this.#$98;
		}
		setCopyState(state) {
			this.#$17 = state;
		}
		getCopyState() {
			return this.#$17;
		}
		isCopying() {
			switch (this.#$17) {
				case _a.CopyState.IDLE:
				case _a.CopyState.DONE: return !1;
				case _a.CopyState.SYNC_COPYING:
				case _a.CopyState.ASYNC_COPYING:
				case _a.CopyState.CANCELLING_COPY: return !0;
				default: throw Error("invalid/unknown copying state");
			}
		}
		setPendingEvent(fn) {
			this.#$98.setPendingEvent(fn);
			for (let wake of this.#$61.splice(0)) wake();
		}
		async waitForPendingEvent() {
			do {
				this.hasPendingEvent() || await new Promise((resolve) => this.#$61.push(resolve));
				await $cm$yieldToHost();
			} while (!this.hasPendingEvent());
		}
		hasPendingEvent() {
			return this.#$98.hasPendingEvent();
		}
		isInSet() {
			return this.#$98.isInSet();
		}
		getPendingEvent() {
			return this.#$98.getPendingEvent();
		}
		isDropped() {
			return this.#$1d;
		}
		isPeerDropped() {
			return this.#$47();
		}
		notifyDropped() {
			if (this.isDropped() || this.isDoneState() || this.hasPendingEvent()) return;
			let eventCode = this.isReadable() ? events.STREAM_READ : events.STREAM_WRITE;
			this.setPendingEvent(() => {
				this.setCopyState(_a.CopyState.DONE);
				return {
					code: eventCode,
					payload0: this.waitableIdx(),
					payload1: _a.CopyResult.DROPPED
				};
			});
		}
		#setupCopy(args) {
			let { memory, ptr, count, eventCode, componentIdx } = args;
			if (eventCode === void 0) throw Error("missing/invalid event code");
			let buffer = args.buffer;
			if (this.isCopying()) throw new _context.RuntimeError("cannot have concurrent operations active on a future/stream");
			if (this.getCopyState() !== _a.CopyState.IDLE) throw Error("stream copy state is not idle");
			let elemMeta = args.elemMeta ?? this.getElemMeta();
			if (elemMeta.isBorrowed) throw Error("borrowed types cannot be sent over streams");
			if (!buffer) {
				let newBufferMeta = _context.buffers.createBuffer({
					componentIdx,
					memory,
					start: ptr,
					count,
					isReadable: this.isWritable(),
					isWritable: this.isReadable(),
					elemMeta
				});
				buffer = newBufferMeta.buffer;
				buffer.setTarget(`component [${componentIdx}] ${this.isReadable() ? "StreamReadableEnd" : "StreamWritableEnd"} buffer (id [${newBufferMeta.id}], count [${count}], eventCode [${eventCode}])`);
			}
			let streamEnd = this;
			let processFn = (result, reclaimBufferFn, rejectedLength) => {
				reclaimBufferFn && reclaimBufferFn();
				result === _a.CopyResult.COMPLETED && streamEnd.getCopyState() === _a.CopyState.CANCELLING_COPY && !streamEnd.hasHostInject() && (result = _a.CopyResult.CANCELLED);
				result === _a.CopyResult.DROPPED ? streamEnd.setCopyState(_a.CopyState.DONE) : streamEnd.setCopyState(_a.CopyState.IDLE);
				if (result < 0 || result >= 16) throw Error(`unsupported stream copy result [${result}]`);
				if (buffer.processed >= _context.ManagedBuffer.MAX_LENGTH) throw Error(`processed count [${buffer.processed}] greater than max length`);
				if (buffer.capacity > 2 ** 28) throw Error("buffer uses reserved space");
				let packedResult = Number(buffer.processed) << 4 | result;
				let event = {
					code: eventCode,
					payload0: streamEnd.waitableIdx(),
					payload1: packedResult
				};
				rejectedLength !== void 0 && (event.rejectedLength = rejectedLength);
				return event;
			};
			let onCopyFn = (reclaimBufferFn, result = _a.CopyResult.COMPLETED) => {
				streamEnd.setPendingEvent(() => processFn(result, reclaimBufferFn));
			};
			let onCopyDoneFn = (result, rejectedLength) => {
				streamEnd.setPendingEvent(() => processFn(result, void 0, rejectedLength));
			};
			return {
				buffer,
				onCopyFn,
				onCopyDoneFn
			};
		}
		copy(args) {
			let { isAsync, memory, componentIdx, ptr, count, eventCode, stringEncoding, rejectLength, elemMeta, dropAfterCopy, deferSyncFinish } = args;
			if (eventCode === void 0) throw TypeError("missing/invalid event code");
			let copyElemMeta = elemMeta ? {
				...elemMeta,
				payloadTypeName: this.#$1e.payloadTypeName
			} : this.#$1e;
			copyElemMeta.stringEncoding === void 0 && stringEncoding && (copyElemMeta.stringEncoding = stringEncoding);
			if (copyElemMeta.stringEncoding && stringEncoding && copyElemMeta.stringEncoding !== stringEncoding) throw Error(`inconsistent string encoding (previously [${copyElemMeta.stringEncoding}], now [${stringEncoding}])`);
			args.getReallocFn && copyElemMeta.getReallocFn === void 0 && (copyElemMeta.getReallocFn = args.getReallocFn);
			if (this.isCopying()) throw new _context.RuntimeError("cannot have concurrent operations active on a future/stream");
			if (this.hasPendingEvent()) {
				let event = this.getPendingEvent();
				if (event.code !== eventCode || event.payload0 !== this.waitableIdx()) throw Error("invalid pending event during stream operation");
				if (this.isWritable() && this.isPeerDropped()) {
					this.setCopyState(_a.CopyState.DONE);
					return event.payload1 & -16 | _a.CopyResult.DROPPED;
				}
				return event.payload1;
			}
			if (this.isDropped() || this.isPeerDropped()) {
				if (this.#$5f.onCopyDoneFn) {
					let f = this.#$5f.onCopyDoneFn;
					this.#$5f.onCopyDoneFn = null;
					f(_a.CopyResult.DROPPED);
				}
				this.setCopyState(_a.CopyState.DONE);
				return _a.CopyResult.DROPPED;
			}
			let { buffer, onCopyFn, onCopyDoneFn } = this.#setupCopy({
				memory,
				eventCode,
				componentIdx,
				ptr,
				count,
				buffer: args.buffer,
				elemMeta: copyElemMeta
			});
			let injectHostWrite = this.isReadable() && !!this.#$3c;
			this._transfer({
				buffer,
				onCopyFn,
				onCopyDoneFn,
				componentIdx,
				rejectLength,
				dropAfterCopy
			});
			let injectedWritePromise;
			injectHostWrite && (injectedWritePromise = this.#$3c({
				count,
				componentIdx
			}));
			let finishCopy = () => {
				let event = this.getPendingEvent();
				if (!event) throw Error("unexpectedly missing pending event");
				if (event.code === void 0 || event.payload0 === void 0 || event.payload1 === void 0) throw Error("unexpectedly malformed event");
				let { code, payload0: index, payload1: payload } = event;
				let waitableIdx = this.getWaitable().idx();
				if (code !== eventCode || index !== waitableIdx || payload === 4294967295) throw Error("invalid event code/event during stream operation");
				event.rejectedLength !== void 0 && (this.#$6e = event.rejectedLength);
				if (this.isWritable() && this.isPeerDropped()) {
					this.setCopyState(_a.CopyState.DONE);
					return payload & -16 | _a.CopyResult.DROPPED;
				}
				return payload;
			};
			if (!this.hasPendingEvent()) {
				if (isAsync) {
					this.setCopyState(_a.CopyState.ASYNC_COPYING);
					injectedWritePromise && injectedWritePromise.then((cleanupFn) => cleanupFn(), (err) => this.setPendingEvent(() => {
						throw err;
					}));
					return $cm$asyncBlockedCode;
				} else {
					this.setCopyState(_a.CopyState.SYNC_COPYING);
					let taskMeta = $cm$getCurrentTask(_context.taskLookup, componentIdx);
					if (!taskMeta) throw Error(`missing task meta for component idx [${componentIdx}]`);
					let task = taskMeta.task;
					if (!task) throw Error("missing task task from task meta");
					let streamEnd = this;
					return $cm$waitSynchronously(this.#$98, task.suspendUntil({ readyFn: () => streamEnd.hasPendingEvent() })).then(async () => {
						deferSyncFinish && await Promise.resolve();
						if (!injectedWritePromise) return finishCopy();
						return injectedWritePromise.then((cleanupFn) => {
							cleanupFn();
							return finishCopy();
						});
					});
				}
			}
			if (!injectedWritePromise) return finishCopy();
			if (isAsync) {
				injectedWritePromise.then((cleanupFn) => cleanupFn(), (err) => this.setPendingEvent(() => {
					throw err;
				}));
				return finishCopy();
			}
			return injectedWritePromise.then((cleanupFn) => {
				cleanupFn();
				return finishCopy();
			});
		}
		setPendingBufferMeta(args) {
			let { componentIdx, buffer, onCopyFn, onCopyDoneFn, rejectLength, dropAfterCopy } = args;
			this.#$5f.componentIdx = componentIdx;
			this.#$5f.buffer = buffer;
			this.#$5f.onCopyFn = onCopyFn;
			this.#$5f.onCopyDoneFn = onCopyDoneFn;
			this.#$5f.rejectLength = rejectLength;
			this.#$5f.dropAfterCopy = dropAfterCopy;
			this.#trackHostWait();
		}
		markHostHeld() {
			this.#$5f.hostHeld = !0;
			this.#trackHostWait();
		}
		clearHostHeld() {
			this.#$5f.hostHeld = !1;
			this.#trackHostWait();
		}
		#trackHostWait() {
			$cm$trackGuestWaitOnHost(_context.tracking, this.#$5f);
		}
		resetPendingBufferMeta() {
			this.setPendingBufferMeta({
				componentIdx: null,
				buffer: null,
				onCopyFn: null,
				onCopyDoneFn: null,
				rejectLength: void 0,
				dropAfterCopy: !1
			});
		}
		getPendingBufferMeta() {
			return this.#$5f;
		}
		hasPendingBuffer() {
			return !!this.#$5f.buffer;
		}
		resetAndNotifyPending(result) {
			let f = this.#$5f.onCopyDoneFn;
			this.resetPendingBufferMeta();
			f && f(result);
		}
		cancel() {
			let token = this.#$e = Symbol();
			let completeCancel = () => {
				if (this.isDropped()) return;
				if (this.#$e !== token || this.getCopyState() !== _a.CopyState.CANCELLING_COPY) return;
				if (this.hasPendingEvent()) return;
				if (this.#$39?.()) return;
				this.resetAndNotifyPending(_a.CopyResult.CANCELLED);
			};
			this.#$3c ? $cm$trackHostOperation(_context.tracking, () => new Promise((resolve) => {
				setTimeout(() => {
					try {
						completeCancel();
					} finally {
						resolve();
					}
				}, 0);
			}), this.#$98.componentIdx()) : completeCancel();
		}
		drop(opts = {}) {
			if (this.isDropped()) return;
			let hostDropFn = this.#$3b;
			this.#$3b = null;
			this.#$1d = !0;
			this.#$55();
			opts.allowPendingEvent ? this.#$98.join(null) : this.#$98.drop();
			hostDropFn && hostDropFn();
			this.resetAndNotifyPending(_a.CopyResult.DROPPED);
		}
	}
	_a = StreamEnd;
	return StreamEnd;
}
let $cm$dropStream;
function $cm$defineBaseStream() {
	return class BaseStream {
		static {
			$cm$dropStream = (stream) => {
				stream.#$1c?.();
			};
		}
		#$16;
		#$48;
		#$49;
		#$9e;
		#$6a;
		#$1c;
		constructor(context, args) {
			this.#$16 = context;
			if (args.globalRep === void 0) throw TypeError("missing host stream rep");
			this[context.resourceRep] = args.globalRep;
			if (args.isReadable === void 0) throw TypeError("missing readable setting");
			this.#$48 = args.isReadable;
			if (args.isWritable === void 0) throw TypeError("missing writable setting");
			this.#$49 = args.isWritable;
			if (this.#$49 && args.writeFn === void 0) throw TypeError("missing write fn");
			this.#$9e = args.writeFn;
			if (this.#$48 && args.readFn === void 0) throw TypeError("missing read fn");
			this.#$6a = args.readFn;
			this.#$1c = args.dropFn;
		}
		async return() {
			this[this.#$16.disposeSymbol]();
			return { done: !0 };
		}
		async next() {
			return this.read();
		}
		async read(opts) {
			if (!this.#$48) throw Error("stream is not marked as readable and cannot be read from");
			return this.#$6a(opts);
		}
		async write(...objects) {
			if (!this.#$49) throw Error("stream is not marked as writable and cannot be written to");
			if (objects.length !== 1) throw Error("only single object writes are currently supported");
			let obj = objects[0];
			await this.#$9e(obj);
		}
	};
}
let $cm$sharedBaseStream;
function $cm$initializeExternalStreamClass(_context) {
	let BaseStream = $cm$sharedBaseStream ??= $cm$defineBaseStream();
	return class Stream extends BaseStream {
		constructor(args) {
			super(_context, args);
		}
		[_context.asyncIteratorSymbol]() {
			return this;
		}
		[_context.disposeSymbol]() {
			$cm$dropStream(this);
		}
	};
}
function $cm$defineHostStream() {
	return class HostStream {
		#$16;
		#$15;
		#$88;
		#$89;
		#$5d;
		#$5e;
		#rep = null;
		constructor(context, args) {
			this.#$16 = context;
			if (args.componentIdx === void 0) throw TypeError("missing component idx");
			this.#$15 = args.componentIdx;
			if (!args.payloadLiftFn) throw TypeError("missing payload lift fn");
			this.#$5d = args.payloadLiftFn;
			if (!args.payloadLowerFn) throw TypeError("missing payload lower fn");
			this.#$5e = args.payloadLowerFn;
			if (args.streamEndWaitableIdx === void 0) throw Error("missing stream idx");
			if (args.streamTableIdx === void 0) throw Error("missing stream table idx");
			this.#$88 = args.streamEndWaitableIdx;
			this.#$89 = args.streamTableIdx;
		}
		setRep(rep) {
			this.#rep = rep;
		}
		getStreamEndWaitableIdx() {
			return this.#$88;
		}
		returnToGuest() {
			$cm$getStreamEnd(this.#$16.ends, {
				tableIdx: this.#$89,
				streamEndWaitableIdx: this.#$88
			}).clearHostHeld();
			return this.#$88;
		}
		createUserStream() {
			if (this.#rep === null) throw Error("unexpectedly missing rep for host stream");
			let streamEnd = $cm$getStreamEnd(this.#$16.ends, {
				tableIdx: this.#$89,
				streamEndWaitableIdx: this.#$88
			});
			if (streamEnd.isDoneState()) throw new this.#$16.RuntimeError("cannot lift stream after being notified that the writable end dropped");
			if (streamEnd.isInSet()) throw new this.#$16.RuntimeError("cannot lift stream while it's in a waitable set");
			streamEnd.markHostHeld();
			return new this.#$16.Stream({
				isReadable: streamEnd.isReadable(),
				isWritable: streamEnd.isWritable(),
				globalRep: this.#rep,
				readFn: async (opts) => await streamEnd.read(opts),
				writeFn: async (v) => {
					await streamEnd.write(v);
				},
				dropFn: () => streamEnd.drop({ allowPendingEvent: !0 })
			});
		}
	};
}
let $cm$sharedHostStream;
function $cm$initializeHostStreamClass(_context) {
	let HostStream = $cm$sharedHostStream ??= $cm$defineHostStream();
	class StoreHostStream extends HostStream {
		constructor(args) {
			super(_context, args);
		}
	}
	return StoreHostStream;
}
function $cm$defineInternalStream() {
	return class InternalStream {
		#$5f = {};
		#$1e;
		#$2f;
		#$69;
		#$9d;
		constructor(context, args) {
			if (!args.elemMeta) throw Error("missing/invalid stream element metadata");
			if (args.tableIdx === void 0) throw Error("missing/invalid stream table idx");
			if (!args.readWaitable) throw Error("missing/invalid read waitable");
			if (!args.writeWaitable) throw Error("missing/invalid write waitable");
			let { tableIdx, elemMeta, readWaitable, writeWaitable } = args;
			this.#$1e = elemMeta;
			this.#$69 = new context.StreamReadableEnd({
				tableIdx,
				elemMeta: this.#$1e,
				pendingBufferMeta: this.#$5f,
				target: "stream read end (@ init)",
				waitable: readWaitable,
				isPeerDroppedFn: () => this.#$9d?.isDropped() ?? !1,
				notifyPeerDroppedFn: () => this.#$9d?.notifyDropped()
			});
			this.#$9d = new context.StreamWritableEnd({
				tableIdx,
				elemMeta: this.#$1e,
				pendingBufferMeta: this.#$5f,
				target: "stream write end (@ init)",
				waitable: writeWaitable,
				isPeerDroppedFn: () => this.#$69.isDropped(),
				notifyPeerDroppedFn: () => this.#$69.notifyDropped()
			});
		}
		elemMeta() {
			return this.#$1e;
		}
		globalStreamMapRep() {
			return this.#$2f;
		}
		setGlobalStreamMapRep(rep) {
			this.#$2f = rep;
			this.#$69.setGlobalStreamMapRep(rep);
			this.#$9d.setGlobalStreamMapRep(rep);
		}
		readEnd() {
			return this.#$69;
		}
		writeEnd() {
			return this.#$9d;
		}
		onInstanceStop() {
			this.#$69.onInstanceStop();
			this.#$9d.drop({ allowPendingEvent: !0 });
		}
	};
}
let $cm$sharedInternalStream;
function $cm$initializeInternalStreamClass(_context) {
	let InternalStream = $cm$sharedInternalStream ??= $cm$defineInternalStream();
	class StoreInternalStream extends InternalStream {
		constructor(args) {
			super(_context, args);
		}
	}
	return StoreInternalStream;
}
function $cm$definePendingValueQueue() {
	return class PendingValueQueue {
		#$93;
		#$6a;
		#$1e;
		#$1b = !1;
		#$80 = null;
		#$8e = 0;
		#$10 = [];
		#$34 = 0;
		#$64 = [];
		#$4b = 0;
		constructor(tracking, readFn, elemMeta) {
			this.#$93 = tracking;
			this.#$6a = readFn;
			this.#$1e = elemMeta;
		}
		get length() {
			return this.#$4b;
		}
		get done() {
			return this.#$1b;
		}
		get sourceIsSync() {
			return !!this.#$6a.sourceIsSync;
		}
		push(source) {
			if (source.length === 0) return 0;
			this.#$10.push({
				data: source,
				offset: 0
			});
			this.#$4b += source.length;
			return source.length;
		}
		appendReadValue(value) {
			if (value === void 0) return 0;
			if (this.#$1e.isNumeric) {
				value instanceof ArrayBuffer && (value = new Uint8Array(value));
				if (Array.isArray(value) || ArrayBuffer.isView(value) && "length" in value && typeof value.length == "number") return this.push(value);
			}
			return this.push([value]);
		}
		readSource(componentIdx) {
			if (this.#$80) return this.#$80;
			try {
				let result = this.readSourceOrPromise(componentIdx);
				if (typeof result != "number") return result;
				return this.#$80 = Promise.resolve(result).finally(() => {
					this.#$80 = null;
				});
			} catch (error) {
				return this.#$80 = Promise.reject(error).finally(() => {
					this.#$80 = null;
				});
			}
		}
		readSourceOrPromise(componentIdx) {
			if (this.#$80) return this.#$80;
			let hostRead;
			try {
				let result = $cm$trackHostOperation(this.#$93, () => {
					if (this.#$8e < 64) return hostRead = this.#$6a();
					return hostRead = $cm$yieldToHost().then(() => {
						if (this.#$93.storeTrap.stopped) throw this.#$93.storeTrap.error;
						return this.#$6a.dropped ? {
							done: !0,
							value: void 0
						} : this.#$6a();
					});
				}, componentIdx);
				if (!$cm$isPromiseLike(result)) {
					this.#$8e++;
					return this.#acceptRead(result);
				}
				this.#$8e = 0;
				return this.#$80 = Promise.resolve(result).then((value) => this.#acceptRead(value), (error) => this.#failedRead(error, hostRead)).finally(() => {
					this.#$80 = null;
				});
			} catch (error) {
				return this.#failedRead(error, hostRead);
			}
		}
		#acceptRead(result) {
			if (this.#$6a.dropped) {
				$cm$disposeHostValue(this.#$93.symbolDispose, result.value);
				this.#$1b = !0;
				return 0;
			}
			let appended = this.appendReadValue(result.value);
			this.#$1b = !!result.done;
			return appended;
		}
		#failedRead(error, hostRead) {
			if (!this.#$93.storeTrap.stopped) throw error;
			Promise.resolve(hostRead).then((late) => $cm$disposeHostValue(this.#$93.symbolDispose, late?.value), () => {});
			this.#$1b = !0;
			return 0;
		}
		prepend(source) {
			if (source.length === 0) return;
			let current = this.#$64.length > 0 ? this.#$64[this.#$64.length - 1] : this.#$10[this.#$34];
			if (current && current.offset !== 0) {
				current.data = current.data.slice(current.offset);
				current.offset = 0;
			}
			this.#$64.push({
				data: source,
				offset: 0
			});
			this.#$4b += source.length;
		}
		drainInto(target, maxCount) {
			let transferred = 0;
			let remaining = Math.min(maxCount, this.#$4b);
			for (; remaining > 0;) {
				let cursor = this.#front();
				let chunk = cursor.data;
				let transfer = Math.min(remaining, chunk.length - cursor.offset);
				for (let i = 0; i < transfer; i++) target.push(chunk[cursor.offset + i]);
				this.#advance(cursor, transfer);
				transferred += transfer;
				remaining -= transfer;
			}
			return transferred;
		}
		takeBytes(maxCount, allowShort) {
			let cursor = this.#front();
			if (!cursor || !(cursor.data instanceof Uint8Array)) return;
			let available = cursor.data.length - cursor.offset;
			if (available < maxCount && !allowShort) return;
			let transfer = Math.min(available, maxCount);
			let bytes = new Uint8Array(cursor.data.subarray(cursor.offset, cursor.offset + transfer));
			this.#advance(cursor, transfer);
			return bytes;
		}
		#front() {
			return this.#$64.length > 0 ? this.#$64[this.#$64.length - 1] : this.#$10[this.#$34];
		}
		#advance(cursor, count) {
			cursor.offset += count;
			this.#$4b -= count;
			if (cursor.offset !== cursor.data.length) return;
			if (this.#$64.length > 0) {
				this.#$64.pop();
				return;
			}
			this.#$10[this.#$34++] = void 0;
			if (this.#$34 === this.#$10.length) {
				this.#$10 = [];
				this.#$34 = 0;
			} else if (this.#$34 >= 1024 && this.#$34 * 2 >= this.#$10.length) {
				this.#$10 = this.#$10.slice(this.#$34);
				this.#$34 = 0;
			}
		}
	};
}
let $cm$sharedPendingValueQueue;
function $cm$initializePendingValueQueueClass(tracking) {
	let PendingValueQueue = $cm$sharedPendingValueQueue ??= $cm$definePendingValueQueue();
	class StorePendingValueQueue extends PendingValueQueue {
		constructor(readFn, elemMeta) {
			super(tracking, readFn, elemMeta);
		}
	}
	return StorePendingValueQueue;
}
function $cm$initializeStreamReadableEndClass(_context) {
	let StreamEnd = _context.StreamEnd;
	class StreamReadableEnd extends StreamEnd {
		#$1e;
		#$79 = null;
		#$1f = !1;
		#$86 = null;
		#$40 = null;
		#$9c = null;
		constructor(args) {
			super(args);
			this.#$1e = args.elemMeta;
		}
		isReadable() {
			return !0;
		}
		isWritable() {
			return !1;
		}
		setHostSource(source) {
			if (this.#$40) throw Error("host source is already set");
			this.#$40 = source;
		}
		drop(opts) {
			super.drop(opts);
			this.#$9c?.();
		}
		onInstanceStop() {
			this.isDropped() || this.isPeerDropped() || this.isDoneState() || (this.#$86 = Object.assign(Error("component instance has been stopped"), { code: "ERR_COMPONENT_STOPPED" }));
			this.drop({ allowPendingEvent: !0 });
		}
		async read(opts = 1) {
			if (this.#$1f) return {
				value: void 0,
				done: !0
			};
			if (this.#$86) throw this.#$86;
			let { count, rejectLength, dropAfterCopy } = this.#readOpts(opts);
			let newResult = $cm$promiseWithResolvers();
			if (this.#$79) try {
				let p = this.#$79.promise;
				this.#$79 = newResult;
				await p;
			} catch {}
			else this.#$79 = newResult;
			let { promise, resolve, reject } = newResult;
			count = Math.min(count, _context.ManagedBuffer.MAX_LENGTH);
			try {
				let hostSource = this.#$40;
				if (hostSource && this.isIdleState() && !this.hasPendingEvent() && !this.hasPendingBuffer() && !this.isDropped() && !this.isPeerDropped()) {
					let result = await this.#readHostSource(hostSource, count, rejectLength, dropAfterCopy);
					this.#$79 === newResult && (this.#$79 = null);
					resolve(result);
					return result;
				}
				let { id: bufferID, buffer } = _context.buffers.createBuffer({
					componentIdx: -1,
					count,
					isReadable: !1,
					isWritable: !0,
					elemMeta: this.#$1e,
					data: []
				});
				buffer.setTarget(`host stream read buffer (id [${bufferID}], count [${count}])`);
				let packedResult;
				packedResult = await this.copy({
					isAsync: !0,
					count,
					buffer,
					eventCode: _context.events.STREAM_READ,
					componentIdx: -1,
					rejectLength,
					dropAfterCopy
				});
				if (packedResult === 4294967295) {
					await this.waitForPendingEvent();
					let event = this.getPendingEvent();
					if (!event) throw Error("missing pending event after blocked stream read");
					let { code, payload0: index, payload1: payload } = event;
					if (code !== _context.events.STREAM_READ) throw Error(`mismatched event code [${code}] for host stream read`);
					if (index !== this.waitableIdx()) throw Error("invalid stream end index");
					event.rejectedLength !== void 0 && this.setRejectedLength(event.rejectedLength);
					packedResult = payload;
					if (packedResult === 4294967295) throw Error("unexpected double block during read");
				}
				let resultKind = packedResult & 15;
				let transferred = packedResult >> 4;
				let componentIdx = this.getWaitable().componentIdx();
				componentIdx !== -1 && await $cm$getOrCreateAsyncState(_context.lookup, componentIdx).waitForExclusiveRelease();
				if (resultKind === StreamEnd.CopyResult.DROPPED) {
					if (this.#$86) {
						if (transferred === 0) throw this.#$86;
					} else this.#$1f = !0;
				}
				this.#$79 === newResult && (this.#$79 = null);
				if (transferred > 0) {
					let { typedArray } = this.#$1e;
					let bytes = typedArray === Uint8Array ? buffer.readBytes?.(transferred) : void 0;
					let values = bytes ? void 0 : buffer.read(transferred);
					resolve({
						value: bytes ?? (typedArray === void 0 ? count === 1 ? values[0] : values : new typedArray(values)),
						done: !1
					});
				} else resolve({
					value: void 0,
					done: !0
				});
			} catch (err) {
				reject(err);
			}
			let result = await promise;
			let rejectedLength = this.takeRejectedLength();
			rejectedLength !== null && (result.rejectedLength = rejectedLength);
			return result;
		}
		async #readHostSource(source, count, rejectLength, dropAfterCopy) {
			let queue = source.values;
			let { typedArray, isNone, payloadTypeName } = this.#$1e;
			let keepsByteChunks = typedArray === void 0 && payloadTypeName === "U8";
			let values = [];
			let bytes;
			let remaining = count;
			let synchronousReads = 0;
			this.setCopyState(StreamEnd.CopyState.ASYNC_COPYING);
			try {
				for (;;) {
					if (count === 0) {
						if (queue.length > 0) return {
							value: void 0,
							done: !0
						};
					} else {
						if ((typedArray === Uint8Array || keepsByteChunks) && values.length === 0) {
							let allowShort = keepsByteChunks || !queue.sourceIsSync || queue.done;
							bytes = queue.takeBytes?.(remaining, allowShort);
							if (bytes) break;
						}
						remaining -= queue.drainInto(values, remaining);
						if (remaining === 0 || values.length > 0 && !queue.sourceIsSync) break;
					}
					if (queue.done) break;
					let appended = queue.readSourceOrPromise?.(null) ?? queue.readSource(null);
					if (typeof appended == "number") {
						if (++synchronousReads >= 64) {
							synchronousReads = 0;
							await $cm$yieldToHost();
						}
					} else {
						synchronousReads = 0;
						await new Promise((resolve, reject) => {
							this.#$9c = () => resolve(void 0);
							appended.then(resolve, reject);
						}).finally(() => {
							this.#$9c = null;
						});
					}
					if (this.isDropped()) {
						if (this.#$86) throw this.#$86;
						return this.#endHostSourceRead();
					}
				}
				let transferred = bytes ? bytes.length : values.length;
				if (rejectLength !== void 0 && transferred > rejectLength) return {
					...this.#endHostSourceRead(),
					rejectedLength: transferred
				};
				let exhausted = queue.done && queue.length === 0;
				let ended = exhausted || dropAfterCopy ? this.#endHostSourceRead() : void 0;
				exhausted && source.close();
				if (transferred === 0) return ended;
				if (bytes) return {
					value: bytes,
					done: !1
				};
				isNone && values.fill(null);
				return {
					value: typedArray === void 0 ? count === 1 ? values[0] : values : new typedArray(values),
					done: !1
				};
			} finally {
				this.getCopyState() === StreamEnd.CopyState.ASYNC_COPYING && this.setCopyState(StreamEnd.CopyState.IDLE);
			}
		}
		#endHostSourceRead() {
			this.#$1f = !0;
			this.setCopyState(StreamEnd.CopyState.DONE);
			return {
				value: void 0,
				done: !0
			};
		}
		#readOpts(opts) {
			let count = opts === void 0 ? 1 : typeof opts == "number" ? opts : opts && typeof opts == "object" ? opts.count ?? 1 : void 0;
			let rejectLength = opts && typeof opts == "object" ? opts.rejectLength : void 0;
			if (count === void 0 || !Number.isInteger(count) || count < +(rejectLength === void 0)) throw TypeError(`invalid stream read count [${count}]`);
			if (rejectLength !== void 0 && (!Number.isInteger(rejectLength) || rejectLength < 0)) throw TypeError(`invalid stream read reject length [${rejectLength}]`);
			return {
				count,
				rejectLength,
				dropAfterCopy: opts && typeof opts == "object" ? opts.dropAfterCopy === !0 : !1
			};
		}
		_transfer(args) {
			let { buffer, onCopyDoneFn, onCopyFn, componentIdx, rejectLength, dropAfterCopy } = args;
			let pending = this.getPendingBufferMeta();
			if (this.isDropped()) {
				onCopyDoneFn(StreamEnd.CopyResult.DROPPED);
				return;
			}
			if (!pending.buffer) {
				this.setPendingBufferMeta({
					componentIdx,
					buffer,
					onCopyFn,
					onCopyDoneFn,
					rejectLength,
					dropAfterCopy
				});
				return;
			}
			let pendingElemMeta = pending.buffer.getElemMeta();
			let newBufferElemMeta = buffer.getElemMeta();
			if (pendingElemMeta.payloadTypeName !== newBufferElemMeta.payloadTypeName) throw new _context.RuntimeError("stream end type does not match internal buffer");
			if (newBufferElemMeta.stringEncoding === void 0 || pendingElemMeta.stringEncoding === void 0) {
				let encoding = pendingElemMeta.stringEncoding ?? newBufferElemMeta.stringEncoding;
				if (encoding === void 0) throw Error("both writer & reader missing string encoding");
				newBufferElemMeta.stringEncoding = encoding;
				pendingElemMeta.stringEncoding = encoding;
			}
			let pendingElemIsNoneOrNumeric = pendingElemMeta.isNone || pendingElemMeta.isNumeric;
			if (pending.componentIdx === buffer.componentIdx() && buffer.componentIdx() !== -1 && !pendingElemIsNoneOrNumeric) throw new _context.RuntimeError("cannot read from and write to intra-component future/stream with non-numeric payload");
			let pendingRemaining = pending.buffer.remaining();
			let shouldDropAfterCopy = dropAfterCopy || pending.dropAfterCopy;
			if (pendingRemaining > 0) {
				let bufferRemaining = buffer.remaining();
				if (rejectLength !== void 0 && pendingRemaining > rejectLength) {
					this.resetAndNotifyPending(StreamEnd.CopyResult.DROPPED);
					onCopyDoneFn(StreamEnd.CopyResult.DROPPED, pendingRemaining);
					return;
				}
				if (bufferRemaining > 0) {
					let count = Math.min(pendingRemaining, bufferRemaining);
					let transferResources = buffer.componentIdx() !== -1 && pending.buffer.componentIdx() !== -1;
					$cm$transferBuffer(pending.buffer, buffer, count, { transferResources });
					pending.onCopyFn(() => this.resetPendingBufferMeta(), shouldDropAfterCopy ? StreamEnd.CopyResult.DROPPED : StreamEnd.CopyResult.COMPLETED);
				}
				onCopyDoneFn(shouldDropAfterCopy ? StreamEnd.CopyResult.DROPPED : StreamEnd.CopyResult.COMPLETED);
				return;
			}
			this.resetAndNotifyPending(StreamEnd.CopyResult.COMPLETED);
			this.setPendingBufferMeta({
				componentIdx,
				buffer,
				onCopyFn,
				onCopyDoneFn,
				rejectLength,
				dropAfterCopy
			});
		}
	}
	return StreamReadableEnd;
}
function $cm$initializeStreamWritableEndClass(_context) {
	let StreamEnd = _context.StreamEnd;
	class StreamWritableEnd extends StreamEnd {
		#$1e;
		#$81 = null;
		constructor(args) {
			super(args);
			this.#$1e = args.elemMeta;
		}
		isReadable() {
			return !1;
		}
		isWritable() {
			return !0;
		}
		setSourceRebufferFn(f) {
			this.#$81 = f;
		}
		async write(v) {
			let data;
			if (this.#$1e.isNumeric) {
				v instanceof ArrayBuffer && (v = new Uint8Array(v));
				data = Array.isArray(v) || ArrayBuffer.isView(v) && "length" in v && typeof v.length == "number" ? Array.from(v) : [v];
			} else data = [v];
			return this.writeMany(data);
		}
		async writeMany(values, opts = {}) {
			if (!Array.isArray(values)) throw TypeError("writeMany values must be an array");
			let count = values.length;
			let { id: bufferID, buffer } = _context.buffers.createBuffer({
				componentIdx: -1,
				count,
				isReadable: !0,
				isWritable: !1,
				elemMeta: this.#$1e,
				data: values
			});
			buffer.setTarget(`host stream write buffer (id [${bufferID}], count [${count}])`);
			let copied = this.copy({
				isAsync: !0,
				count,
				buffer,
				eventCode: _context.events.STREAM_WRITE,
				componentIdx: -1,
				dropAfterCopy: opts.dropAfterCopy === !0
			});
			if (this.hasPendingEvent()) {
				Promise.resolve(copied).catch(() => {});
				return;
			}
			await copied;
		}
		_transfer(args) {
			let { buffer, onCopyFn, onCopyDoneFn, componentIdx, dropAfterCopy } = args;
			let pending = this.getPendingBufferMeta();
			if (!buffer) throw TypeError("missing/invalid buffer");
			if (!onCopyFn) throw TypeError("missing/invalid onCopy handler");
			if (!onCopyDoneFn) throw TypeError("missing/invalid onCopyDone handler");
			if (this.isDropped()) {
				onCopyDoneFn(StreamEnd.CopyResult.DROPPED);
				return;
			}
			if (!pending.buffer) {
				if (this.#$81 && buffer.isHostOwned()) {
					let remaining = buffer.remaining();
					remaining > 0 && this.#$81(buffer.read(remaining));
					onCopyDoneFn(StreamEnd.CopyResult.COMPLETED);
					return;
				}
				this.setPendingBufferMeta({
					componentIdx,
					buffer,
					onCopyFn,
					onCopyDoneFn,
					dropAfterCopy
				});
				return;
			}
			let pendingElemMeta = pending.buffer.getElemMeta();
			let newBufferElemMeta = buffer.getElemMeta();
			if (pendingElemMeta.payloadTypeName !== newBufferElemMeta.payloadTypeName) throw new _context.RuntimeError("stream end type does not match internal buffer");
			let pendingElemIsNoneOrNumeric = pendingElemMeta.isNone || pendingElemMeta.isNumeric;
			if (pending.componentIdx === buffer.componentIdx() && buffer.componentIdx() !== -1 && !pendingElemIsNoneOrNumeric) throw new _context.RuntimeError("cannot read from and write to intra-component future/stream with non-numeric payload");
			if (buffer.capacity === 0 && pending.buffer.capacity === 0) {
				onCopyDoneFn(StreamEnd.CopyResult.COMPLETED);
				return;
			}
			if (pending.buffer.remaining() === 0) {
				this.resetAndNotifyPending(StreamEnd.CopyResult.COMPLETED);
				this.setPendingBufferMeta({
					componentIdx,
					buffer,
					onCopyFn,
					onCopyDoneFn,
					dropAfterCopy
				});
				return;
			}
			let shouldDropAfterCopy = dropAfterCopy || pending.dropAfterCopy;
			if (buffer.remaining() > 0) {
				let rejectLength = pending.rejectLength;
				if (rejectLength !== void 0 && buffer.remaining() > rejectLength) {
					let pendingOnCopyDoneFn = pending.onCopyDoneFn;
					this.resetPendingBufferMeta();
					pendingOnCopyDoneFn(StreamEnd.CopyResult.DROPPED, buffer.remaining());
					onCopyDoneFn(StreamEnd.CopyResult.DROPPED);
					return;
				}
				let numElements = Math.min(buffer.remaining(), pending.buffer.remaining());
				let transferResources = buffer.componentIdx() !== -1 && pending.buffer.componentIdx() !== -1;
				$cm$transferBuffer(buffer, pending.buffer, numElements, { transferResources });
				pending.onCopyFn(() => this.resetPendingBufferMeta(), shouldDropAfterCopy ? StreamEnd.CopyResult.DROPPED : StreamEnd.CopyResult.COMPLETED);
			}
			onCopyDoneFn(shouldDropAfterCopy ? StreamEnd.CopyResult.DROPPED : StreamEnd.CopyResult.COMPLETED);
		}
	}
	return StreamWritableEnd;
}
function $cm$streamNew(_context, ctx) {
	let { streamTableIdx, callerComponentIdx, elemMeta } = ctx;
	if (callerComponentIdx === void 0) throw Error("missing caller component idx during stream.new");
	let taskMeta = $cm$getCurrentTask(_context.taskLookup, callerComponentIdx);
	if (!taskMeta) throw Error("missing async task metadata during stream.new");
	let task = taskMeta.task;
	if (!task) throw Error("invalid/missing async task during stream.new");
	if (task.componentIdx() !== callerComponentIdx) throw Error(`task component idx [${task.componentIdx()}] does not match stream new intrinsic component idx [${callerComponentIdx}]`);
	let cstate = $cm$getOrCreateAsyncState(_context.lookup, callerComponentIdx);
	if (!cstate.mayLeave) throw Error("component instance is not marked as may leave during stream.new");
	let { writeEndWaitableIdx, readEndWaitableIdx, writeEndHandle, readEndHandle } = $cm$createStream(_context.creation, cstate, {
		tableIdx: streamTableIdx,
		elemMeta
	});
	return BigInt(writeEndWaitableIdx) << 32n | BigInt(readEndWaitableIdx);
}
function $cm$streamNewFromLift(_context, ctx) {
	let { componentIdx, streamEndWaitableIdx, streamTableIdx, payloadLiftFn, payloadTypeSize32, payloadLowerFn } = ctx;
	let stream = new _context.HostStream({
		componentIdx,
		streamEndWaitableIdx,
		streamTableIdx,
		payloadLiftFn,
		payloadLowerFn
	});
	let rep = _context.streams.insert(stream);
	stream.setRep(rep);
	return stream.createUserStream();
}
const $cm$READABLE = {
	end: "StreamReadableEnd",
	event: "STREAM_READ",
	copy: "streamRead",
	cancel: "streamCancelRead",
	drop: "streamDropReadable",
	busyDrop: "cannot remove busy stream"
};
const $cm$WRITABLE = {
	end: "StreamWritableEnd",
	event: "STREAM_WRITE",
	copy: "streamWrite",
	cancel: "streamCancelWrite",
	drop: "streamDropWritable",
	busyDrop: "cannot drop busy stream"
};
function $cm$streamCopy(_context, direction, ctx, streamEndWaitableIdx, ptr, count) {
	let { componentIdx, getMemoryFn, getReallocFn, stringEncoding, isAsync, streamTableIdx, elemMeta, syncFastOnly, deferSyncFinish } = ctx;
	if (componentIdx === void 0) throw TypeError("missing/invalid component idx");
	if (streamTableIdx === void 0) throw TypeError("missing/invalid stream table idx");
	if (streamEndWaitableIdx === void 0) throw TypeError("missing/invalid stream end idx");
	ptr >>>= 0;
	count = Math.min(count >>> 0, _context.ManagedBuffer.MAX_LENGTH);
	if (!$cm$getOrCreateAsyncState(_context.lookup, componentIdx).mayLeave) throw Error("component instance is not marked as may leave");
	let streamEnd = $cm$getStreamEnd(_context.ends, {
		tableIdx: streamTableIdx,
		streamEndWaitableIdx
	});
	if (!(streamEnd instanceof _context.StreamEnd)) throw new _context.RuntimeError(`invalid stream type, expected ${direction.end}`);
	if (streamEnd.isDoneState()) {
		let message = streamEnd.isWritable() ? "cannot write to stream after being notified that the readable end dropped" : "cannot read from stream after being notified that the writable end dropped";
		throw new _context.RuntimeError(message);
	}
	if (!isAsync && streamEnd.isInSet()) throw new _context.RuntimeError($cm$WAITABLE_SYNC_IN_SET);
	let memory = getMemoryFn?.();
	_context.ManagedBuffer.validateGuestBuffer(memory, ptr, count, elemMeta ?? streamEnd.getElemMeta());
	if (syncFastOnly && !streamEnd.hasPendingEvent() && !streamEnd.isPeerDropped() && !streamEnd.hasPendingBuffer()) return 4294967294;
	return streamEnd.copy({
		isAsync,
		memory,
		ptr,
		count,
		eventCode: _context.events[direction.event],
		componentIdx,
		stringEncoding,
		getReallocFn,
		elemMeta,
		deferSyncFinish
	});
}
function $cm$streamRead(_context, ctx, streamEndWaitableIdx, ptr, count) {
	return $cm$streamCopy(_context, $cm$READABLE, ctx, streamEndWaitableIdx, ptr, count);
}
function $cm$streamWrite(_context, ctx, streamEndWaitableIdx, ptr, count) {
	return $cm$streamCopy(_context, $cm$WRITABLE, ctx, streamEndWaitableIdx, ptr, count);
}
function $cm$streamCancel(_context, direction, ctx, streamEndWaitableIdx) {
	let { streamTableIdx, isAsync, componentIdx } = ctx;
	if (!$cm$getOrCreateAsyncState(_context.lookup, componentIdx).mayLeave) throw Error("component instance is not marked as may leave");
	let streamEnd = $cm$getStreamEnd(_context.ends, {
		streamEndWaitableIdx,
		tableIdx: streamTableIdx
	});
	if (!(streamEnd instanceof _context.StreamEnd)) throw Error(`invalid stream end, expected value of type [${direction.end}]`);
	if (!streamEnd.isCopying()) throw new _context.RuntimeError("stream end is not copying, cannot cancel");
	if (streamEnd.getWaitable().hasSyncWaiter()) throw new _context.RuntimeError("cannot cancel a copy that a synchronous operation is waiting on");
	if (!isAsync && streamEnd.isInSet()) throw new _context.RuntimeError($cm$WAITABLE_SYNC_IN_SET);
	streamEnd.setCopyState(_context.StreamEnd.CopyState.CANCELLING_COPY);
	let finishCancel = () => {
		let { code, payload0: index, payload1: payload } = streamEnd.getPendingEvent();
		if (streamEnd.isCopying()) throw Error(`stream end (idx [${streamEndWaitableIdx}]) is still in copying state`);
		if (code !== _context.events[direction.event]) throw Error(`unexpected event code [${code}], expected [ASYNC_EVENT_CODE.${direction.event}]`);
		if (index !== streamEnd.waitableIdx()) throw Error("event index does not match stream end");
		return payload;
	};
	if (!streamEnd.hasPendingEvent()) {
		streamEnd.cancel();
		if (!streamEnd.hasPendingEvent()) {
			if (isAsync) return $cm$asyncBlockedCode;
			let taskMeta = $cm$getCurrentTask(_context.taskLookup, componentIdx);
			if (!taskMeta) throw Error("missing current task metadata while cancelling a stream copy");
			let task = taskMeta.task;
			if (!task) throw Error("missing task while cancelling a stream copy");
			return $cm$waitSynchronously(streamEnd.getWaitable(), task.suspendUntil({ readyFn: () => streamEnd.hasPendingEvent() })).then(finishCancel);
		}
	}
	return finishCancel();
}
function $cm$streamCancelRead(_context, ctx, streamEndWaitableIdx) {
	return $cm$streamCancel(_context, $cm$READABLE, ctx, streamEndWaitableIdx);
}
function $cm$streamCancelWrite(_context, ctx, streamEndWaitableIdx) {
	return $cm$streamCancel(_context, $cm$WRITABLE, ctx, streamEndWaitableIdx);
}
function $cm$streamDrop(_context, direction, ctx, streamEndWaitableIdx) {
	let { streamTableIdx, componentIdx } = ctx;
	if (!$cm$getCurrentTask(_context.taskLookup, componentIdx)) throw Error("invalid/missing async task");
	let streamEnd = $cm$getStreamEnd(_context.ends, {
		tableIdx: streamTableIdx,
		streamEndWaitableIdx
	});
	if (!(streamEnd instanceof _context.StreamEnd)) throw new _context.RuntimeError(`invalid stream end class, expected [${direction.end}]`);
	if (streamEnd.isCopying()) throw new _context.RuntimeError(direction.busyDrop);
	if ($cm$removeStreamEndFromTable(_context.ends, {
		tableIdx: streamTableIdx,
		streamWaitableIdx: streamEndWaitableIdx
	}) !== streamEnd) throw Error("removed stream end does not match validated stream end");
	streamEnd.drop();
}
function $cm$streamDropReadable(_context, ctx, streamEndWaitableIdx) {
	$cm$streamDrop(_context, $cm$READABLE, ctx, streamEndWaitableIdx);
}
function $cm$streamDropWritable(_context, ctx, streamEndWaitableIdx) {
	$cm$streamDrop(_context, $cm$WRITABLE, ctx, streamEndWaitableIdx);
}
const contextSlotAccessor = $cm$contextSlotAccessor;
const createNewCurrentImplicitThread = $cm$createNewCurrentImplicitThread;
const getCurrentTask = $cm$getCurrentTask;
const guardCannotLeave = $cm$guardCannotLeave;
const _jcoInitializeAsyncSubtaskClass = $cm$initializeAsyncSubtaskClass;
const _jcoInitializeAsyncTaskClass = $cm$initializeAsyncTaskClass;
const _jcoInitializeAsyncThreadClass = $cm$initializeAsyncThreadClass;
const _jcoInitializeCurrentComponentIdxs = $cm$initializeCurrentComponentIdxs;
const _jcoInitializeCurrentTaskIds = $cm$initializeCurrentTaskIds;
const _jcoInitializeCurrentTaskMayBlock = $cm$initializeCurrentTaskMayBlock;
const _jcoInitializeTasksByComponent = $cm$initializeTasksByComponent;
const _lowerImport = $cm$lowerImport;
const _lowerImportBackwardsCompat = $cm$lowerImportBackwardsCompat;
const subtaskCancel = $cm$subtaskCancel;
const subtaskDrop = $cm$subtaskDrop;
const _checkIdle = $cm$checkIdle;
const getOrCreateAsyncState = $cm$getOrCreateAsyncState;
const _guardMayLeave = $cm$guardMayLeave;
const _guardTrap = $cm$guardTrap;
const _jcoInitializeComponentAsyncStateClass = $cm$initializeComponentAsyncStateClass;
const _jcoInitializeComponentAsyncStates = $cm$initializeComponentAsyncStates;
const _jcoInitializeCoreTrapMessages = $cm$initializeCoreTrapMessages;
const _jcoInitializeInstanceFlags = $cm$initializeInstanceFlags;
const _jcoInitializeStoreAsyncState = $cm$initializeStoreAsyncState;
const _jcoInitializeStoreTrap = $cm$initializeStoreTrap;
const _reportTrap = $cm$reportTrap;
const _stopInstance = $cm$stopInstance;
const _trackHostOperation = $cm$trackHostOperation;
const _whenIdle = $cm$whenIdle;
const _requireValidNumericPrimitive = $cm$requireValidNumericPrimitive;
const toInt64 = $cm$toInt64;
const toUint32 = $cm$toUint32;
const toUint64 = $cm$toUint64;
const _clearCurrentTask = $cm$clearCurrentTaskMeta;
const _conditionalSuspending1I32ToI32 = $cm$conditionalSuspending1I32ToI32;
const _conditionalSuspending2I32ToI32 = $cm$conditionalSuspending2I32ToI32;
const fetchCompile = $cm$fetchCompile;
const _getGlobalCurrentThreadMeta = $cm$getCurrentTaskMeta;
const getErrorPayload = $cm$getErrorPayload;
const _jcoInitializeAsyncDeterminism = $cm$initializeAsyncDeterminism;
const _jcoInitializeAsyncEventCodes = $cm$initializeAsyncEventCodes;
const _jcoInitializeBufferManager = $cm$initializeBufferManager;
const _jcoInitializeBufferManagerClass = $cm$initializeBufferManagerClass;
const _jcoInitializeComponentErrorClass = $cm$initializeComponentErrorClass;
const _jcoInitializeComponentMemoryMap = $cm$initializeComponentMemoryMap;
const _jcoInitializeConditionalSuspendingWasm = $cm$initializeConditionalSuspendingWasm;
const _jcoInitializeEndianness = $cm$initializeEndianness;
const _jcoInitializeFileCompileCache = $cm$initializeFileCompileCache;
const _jcoInitializeHasOwnProperty = $cm$initializeHasOwnProperty;
const _jcoInitializeManagedBufferClass = $cm$initializeManagedBufferClass;
const _jcoInitializeReadableStream = $cm$initializeReadableStream;
const _jcoInitializeRepTableClass = $cm$initializeRepTableClass;
const _jcoInitializeRuntimeErrorConstructor = $cm$initializeRuntimeErrorConstructor;
const _jcoInitializeSymbolAsyncIterator = $cm$initializeSymbolAsyncIterator;
const _jcoInitializeSymbolCabiDispose = $cm$initializeSymbolCabiDispose;
const _jcoInitializeSymbolDispose = $cm$initializeSymbolDispose;
const _jcoInitializeSymbolIterator = $cm$initializeSymbolIterator;
const _jcoInitializeSymbolResourceHandle = $cm$initializeSymbolResourceHandle;
const _jcoInitializeSymbolResourceRep = $cm$initializeSymbolResourceRep;
const _jcoInitializeTaskRegisters = $cm$initializeTaskRegisters;
const registerGlobalMemoryForComponent = $cm$registerMemory;
const _setGlobalCurrentThreadMeta = $cm$setCurrentTaskMeta;
const _suspendingImport = $cm$suspendingImport;
const _withGlobalCurrentThreadMeta = $cm$withCurrentTaskMeta;
const _withGlobalCurrentThreadMetaAsync = $cm$withCurrentTaskMetaAsync;
const createFuture = $cm$createFuture;
const futureDropReadable = $cm$futureDropReadable;
const futureRead = $cm$futureRead;
const _genFutureHostInjectFn = $cm$genFutureHostInjectFn;
const _jcoInitializeFutureEndClass = $cm$initializeFutureEndClass;
const _jcoInitializeFutureReadableEndClass = $cm$initializeFutureReadableEndClass;
const _jcoInitializeFutureTables = $cm$initializeFutureTables;
const _jcoInitializeFutureValueClass = $cm$initializeFutureValueClass;
const _jcoInitializeFutureWritableEndClass = $cm$initializeFutureWritableEndClass;
const _jcoInitializeFutures = $cm$initializeFutures;
const _jcoInitializeInternalFutureClass = $cm$initializeInternalFutureClass;
const _jcoInitializeNestedFutureSymbol = $cm$initializeNestedFutureSymbol;
const _isFutureLowerableObject = $cm$isFutureLowerableObject;
const dataView = $cm$dataView;
const _jcoInitializeDataViewCache = $cm$initializeDataViewCache;
const _maybeSyncGenerator = $cm$maybeSyncGenerator;
const _decodeUtf8 = $cm$decodeUtf8;
const _jcoInitializeLiftVariant = $cm$initializeLiftVariant;
const _liftFlatBorrow = $cm$liftFlatBorrow;
const _liftFlatEnum = $cm$liftFlatEnum;
const _liftFlatFlags = $cm$liftFlatFlags;
const _liftFlatList = $cm$liftFlatList;
const _liftFlatOption = $cm$liftFlatOption;
const _liftFlatRecord = $cm$liftFlatRecord;
const _liftFlatResult = $cm$liftFlatResult;
const _liftFlatS64 = $cm$liftFlatS64;
const _liftFlatStream = $cm$liftFlatStream;
const _liftFlatStringAny = $cm$liftFlatStringAny;
const _liftFlatU32 = $cm$liftFlatU32;
const _liftFlatU64 = $cm$liftFlatU64;
const _liftFlatU8 = $cm$liftFlatU8;
const _liftFlatVariant = $cm$liftFlatVariant;
const _lowerFlatEnum = $cm$lowerFlatEnum;
const _lowerFlatFlags = $cm$lowerFlatFlags;
const _lowerFlatFuture = $cm$lowerFlatFuture;
const _lowerFlatList = $cm$lowerFlatList;
const _lowerFlatOption = $cm$lowerFlatOption;
const _lowerFlatOwn = $cm$lowerFlatOwn;
const _lowerFlatRecord = $cm$lowerFlatRecord;
const _lowerFlatResult = $cm$lowerFlatResult;
const _lowerFlatS64 = $cm$lowerFlatS64;
const _lowerFlatStream = $cm$lowerFlatStream;
const _lowerFlatStringAny = $cm$lowerFlatStringAny;
const _lowerFlatTuple = $cm$lowerFlatTuple;
const _lowerFlatU32 = $cm$lowerFlatU32;
const _lowerFlatU64 = $cm$lowerFlatU64;
const _lowerFlatU8 = $cm$lowerFlatU8;
const _lowerFlatVariant = $cm$lowerFlatVariant;
const _jcoInitializeCurrentBorrows = $cm$initializeCurrentBorrows;
const _jcoInitializeHandleIndexSpaces = $cm$initializeHandleIndexSpaces;
const _jcoInitializeHandleTables = $cm$initializeHandleTables;
const _jcoInitializeResourceScopeCounter = $cm$initializeResourceScopeCounter;
const _jcoInitializeResourceScopeTasks = $cm$initializeResourceScopeTasks;
const rscTableCreateOwn = $cm$tableCreateOwn;
const T_FLAG = $cm$tableFlag;
const rscTableGet = $cm$tableGet;
const rscTableRemove = $cm$tableRemove;
const createStream = $cm$createStream;
const _genReadFnFromLowerableStream = $cm$genReadFnFromLowerableStream;
const _genStreamHostInjectFn = $cm$genStreamHostInjectFn;
const _jcoInitializeExternalStreamClass = $cm$initializeExternalStreamClass;
const _jcoInitializeHostStreamClass = $cm$initializeHostStreamClass;
const _jcoInitializeInternalStreamClass = $cm$initializeInternalStreamClass;
const _jcoInitializePendingValueQueueClass = $cm$initializePendingValueQueueClass;
const _jcoInitializeStreamEndClass = $cm$initializeStreamEndClass;
const _jcoInitializeStreamReadableEndClass = $cm$initializeStreamReadableEndClass;
const _jcoInitializeStreamTables = $cm$initializeStreamTables;
const _jcoInitializeStreamWritableEndClass = $cm$initializeStreamWritableEndClass;
const _jcoInitializeStreams = $cm$initializeStreams;
const streamCancelRead = $cm$streamCancelRead;
const streamCancelWrite = $cm$streamCancelWrite;
const streamDropReadable = $cm$streamDropReadable;
const streamDropWritable = $cm$streamDropWritable;
const streamNew = $cm$streamNew;
const streamNewFromLift = $cm$streamNewFromLift;
const streamRead = $cm$streamRead;
const streamWrite = $cm$streamWrite;
const _jcoInitializeUtf16Decoder = $cm$initializeUtf16Decoder;
const _jcoInitializeUtf16Encoding = $cm$initializeUtf16Encoding;
const _jcoInitializeUtf8Decoder = $cm$initializeUtf8Decoder;
const _jcoInitializeUtf8Encoder = $cm$initializeUtf8Encoder;
const _utf8AllocateAndEncode = $cm$utf8Encode;
const _utf8AllocateAndEncodeAsync = $cm$utf8EncodeAsync;
const _jcoInitializeWaitableClass = $cm$initializeWaitableClass;
const _jcoInitializeWaitableSetClass = $cm$initializeWaitableSetClass;
const waitableJoin = $cm$waitableJoin;
const waitableSetDrop = $cm$waitableSetDrop;
const waitableSetNew = $cm$waitableSetNew;
const waitableSetPoll = $cm$waitableSetPoll;
const waitableSetWait = $cm$waitableSetWait;
export function instantiate(getCoreModule, imports, instantiateCore, options) {
	let WebAssembly = options?.shim?.globals?.WebAssembly ?? globalThis.WebAssembly;
	if (instantiateCore === void 0) {
		if (WebAssembly === void 0) throw Error("no WebAssembly implementation is available: pass instantiateCore or options.shim.globals.WebAssembly");
		instantiateCore = (module, importObject) => WebAssembly.instantiate(module, importObject);
	}
	let _jcoDataViewCacheContext = _jcoInitializeDataViewCache();
	let _jcoStrictNumericContext = { strict: !1 };
	let TEXT_DECODER_UTF8 = _jcoInitializeUtf8Decoder();
	let TEXT_ENCODER_UTF8 = _jcoInitializeUtf8Encoder();
	let HANDLE_INDEX_SPACES = _jcoInitializeHandleIndexSpaces();
	let _jcoResourceTableGetContext = { RuntimeError: WebAssembly.RuntimeError };
	let RESOURCE_SCOPE_TASKS = _jcoInitializeResourceScopeTasks();
	let _jcoResourceRemoveContext = {
		RuntimeError: WebAssembly.RuntimeError,
		indexSpaces: HANDLE_INDEX_SPACES,
		scopeTasks: RESOURCE_SCOPE_TASKS
	};
	let _jcoCurrentBorrowContext = _jcoInitializeCurrentBorrows();
	let ASYNC_STATE = _jcoInitializeComponentAsyncStates();
	let Waitable = _jcoInitializeWaitableClass();
	let RepTable = _jcoInitializeRepTableClass(_jcoResourceTableGetContext);
	let INSTANCE_FLAGS = _jcoInitializeInstanceFlags();
	let STORE_TRAP = _jcoInitializeStoreTrap(options?.onTrap ?? null);
	let CORE_TRAP_MESSAGES = _jcoInitializeCoreTrapMessages({
		unreachable: "wasm trap: wasm `unreachable` instruction executed",
		"memory access out of bounds": "wasm trap: out of bounds memory access",
		"divide by zero": "wasm trap: integer divide by zero",
		"remainder by zero": "wasm trap: integer divide by zero",
		"divide result unrepresentable": "wasm trap: integer overflow",
		"float unrepresentable in integer range": "wasm trap: invalid conversion to integer",
		"table index is out of bounds": "wasm trap: undefined element: out of bounds table access",
		"function signature mismatch": "wasm trap: indirect call type mismatch",
		"call stack exhausted": "wasm trap: call stack exhausted"
	});
	let _jcoComponentNormalizeTrapContext = {
		RuntimeError: WebAssembly.RuntimeError,
		messages: CORE_TRAP_MESSAGES
	};
	let STORE_ASYNC_STATE = _jcoInitializeStoreAsyncState();
	let _jcoComponentDeadlockContext = {
		RuntimeError: WebAssembly.RuntimeError,
		storeTrap: STORE_TRAP,
		storeAsyncState: STORE_ASYNC_STATE,
		asyncState: ASYNC_STATE
	};
	let _jcoComponentStateLookupContext = {
		asyncState: ASYNC_STATE,
		ComponentAsyncState: _jcoInitializeComponentAsyncStateClass({
			RuntimeError: WebAssembly.RuntimeError,
			RepTable,
			indexSpaces: HANDLE_INDEX_SPACES,
			instanceFlags: INSTANCE_FLAGS,
			storeTrap: STORE_TRAP,
			normalization: _jcoComponentNormalizeTrapContext,
			cannotEnter: "wasm trap: cannot enter component instance",
			deadlock: _jcoComponentDeadlockContext,
			Waitable,
			reportTrap: (err) => _reportTrap(_jcoComponentReportTrapContext, err),
			checkIdle: () => _checkIdle(_jcoComponentIdleContext)
		})
	};
	let CURRENT_TASK_META = _jcoInitializeTaskRegisters();
	let _jcoThreadLookupContext = {
		lookup: _jcoComponentStateLookupContext,
		registers: CURRENT_TASK_META
	};
	let GLOBAL_COMPONENT_MEMORY_MAP = _jcoInitializeComponentMemoryMap();
	let symbolDispose = _jcoInitializeSymbolDispose();
	let AsyncSubtask = _jcoInitializeAsyncSubtaskClass({
		RuntimeError: WebAssembly.RuntimeError,
		lookup: _jcoComponentStateLookupContext,
		memories: GLOBAL_COMPONENT_MEMORY_MAP,
		disposeSymbol: symbolDispose
	});
	let _jcoSubtaskDropContext = {
		lookup: _jcoComponentStateLookupContext,
		AsyncSubtask,
		RuntimeError: WebAssembly.RuntimeError
	};
	let ASYNC_TASKS_BY_COMPONENT_IDX = _jcoInitializeTasksByComponent();
	let _jcoTaskLookupContext = {
		tasks: ASYNC_TASKS_BY_COMPONENT_IDX,
		registers: CURRENT_TASK_META
	};
	let WebAssemblyRuntimeError = _jcoInitializeRuntimeErrorConstructor(WebAssembly);
	let _jcoSubtaskCancelContext = {
		tasks: ASYNC_TASKS_BY_COMPONENT_IDX,
		registers: CURRENT_TASK_META,
		lookup: _jcoComponentStateLookupContext,
		AsyncSubtask,
		RuntimeError: WebAssembly.RuntimeError
	};
	let _jcoComponentPostReturnTrapContext = {
		RuntimeError: WebAssembly.RuntimeError,
		lookup: _jcoComponentStateLookupContext,
		stackOverflow: "wasm trap: call stack exhausted",
		uncaughtException: "wasm trap: uncaught exception propagated out of component"
	};
	let _jcoComponentRecordTrapContext = {
		RuntimeError: WebAssembly.RuntimeError,
		registers: CURRENT_TASK_META,
		lookup: _jcoComponentStateLookupContext
	};
	let ASYNC_EVENT_CODE = _jcoInitializeAsyncEventCodes();
	let ASYNC_DETERMINISM = _jcoInitializeAsyncDeterminism("random");
	let _jcoResourceScopeCounterContext = _jcoInitializeResourceScopeCounter();
	let ASYNC_CURRENT_TASK_IDS = _jcoInitializeCurrentTaskIds();
	let ASYNC_CURRENT_COMPONENT_IDXS = _jcoInitializeCurrentComponentIdxs();
	let _jcoTaskClearContext = {
		tasks: ASYNC_TASKS_BY_COMPONENT_IDX,
		taskIds: ASYNC_CURRENT_TASK_IDS,
		componentIdxs: ASYNC_CURRENT_COMPONENT_IDXS,
		checkIdle: () => _checkIdle(_jcoComponentIdleContext)
	};
	let FutureValue = _jcoInitializeFutureValueClass(symbolDispose);
	let AsyncTask = _jcoInitializeAsyncTaskClass({
		RuntimeError: WebAssemblyRuntimeError,
		postReturn: _jcoComponentPostReturnTrapContext,
		traps: _jcoComponentRecordTrapContext,
		AsyncSubtask,
		Waitable,
		lookup: _jcoComponentStateLookupContext,
		events: ASYNC_EVENT_CODE,
		determinism: ASYNC_DETERMINISM,
		scopeCounter: _jcoResourceScopeCounterContext,
		scopeTasks: RESOURCE_SCOPE_TASKS,
		storeTrap: STORE_TRAP,
		clearing: _jcoTaskClearContext,
		registers: CURRENT_TASK_META,
		FutureValue
	});
	let _jcoTaskCreateContext = {
		AsyncTask,
		AsyncThread: _jcoInitializeAsyncThreadClass({
			lookup: _jcoComponentStateLookupContext,
			registers: CURRENT_TASK_META,
			traps: _jcoComponentRecordTrapContext
		}),
		tasks: ASYNC_TASKS_BY_COMPONENT_IDX,
		taskIds: ASYNC_CURRENT_TASK_IDS,
		componentIdxs: ASYNC_CURRENT_COMPONENT_IDXS
	};
	let WaitableSet = _jcoInitializeWaitableSetClass(ASYNC_EVENT_CODE);
	let _jcoComponentMayLeaveContext = {
		RuntimeError: WebAssembly.RuntimeError,
		instanceFlags: INSTANCE_FLAGS
	};
	let _jcoTaskLowerImportContext = {
		tasks: ASYNC_TASKS_BY_COMPONENT_IDX,
		registers: CURRENT_TASK_META,
		lookup: _jcoComponentStateLookupContext,
		AsyncTask,
		mayLeave: _jcoComponentMayLeaveContext,
		events: ASYNC_EVENT_CODE
	};
	let _jcoTaskCompatImportContext = {
		tasks: ASYNC_TASKS_BY_COMPONENT_IDX,
		registers: CURRENT_TASK_META,
		lookup: _jcoComponentStateLookupContext,
		creation: _jcoTaskCreateContext,
		mayLeave: _jcoComponentMayLeaveContext,
		events: ASYNC_EVENT_CODE
	};
	let CURRENT_TASK_MAY_BLOCK = _jcoInitializeCurrentTaskMayBlock(WebAssembly !== void 0 && { Global: WebAssembly.Global });
	let _jcoWaitableSetNewContext = {
		lookup: _jcoComponentStateLookupContext,
		WaitableSet
	};
	let _jcoWaitableSetWaitContext = {
		RuntimeError: WebAssembly.RuntimeError,
		lookup: _jcoComponentStateLookupContext,
		WaitableSet,
		taskLookup: _jcoTaskLookupContext
	};
	let _jcoWaitableSetPollContext = {
		RuntimeError: WebAssembly.RuntimeError,
		lookup: _jcoComponentStateLookupContext,
		WaitableSet,
		taskLookup: _jcoTaskLookupContext,
		events: ASYNC_EVENT_CODE
	};
	let _jcoWaitableSetDropContext = {
		RuntimeError: WebAssembly.RuntimeError,
		lookup: _jcoComponentStateLookupContext,
		WaitableSet,
		taskLookup: _jcoTaskLookupContext
	};
	let _jcoWaitableJoinContext = {
		RuntimeError: WebAssembly.RuntimeError,
		lookup: _jcoComponentStateLookupContext,
		Waitable,
		WaitableSet
	};
	let _jcoLiftStringContext = {
		RuntimeError: WebAssemblyRuntimeError,
		utf8: TEXT_DECODER_UTF8,
		utf16: _jcoInitializeUtf16Decoder()
	};
	let _jcoLiftVariantContext = _jcoInitializeLiftVariant();
	let isLE = _jcoInitializeEndianness();
	let _jcoLiftListContext = {
		RuntimeError: WebAssemblyRuntimeError,
		littleEndian: isLE
	};
	let _jcoLiftFlagsContext = { asBigInt: !1 };
	let HANDLE_TABLES = _jcoInitializeHandleTables();
	let _jcoResourceTransferOwnContext = {
		RuntimeError: WebAssembly.RuntimeError,
		indexSpaces: HANDLE_INDEX_SPACES,
		scopeTasks: RESOURCE_SCOPE_TASKS,
		tables: HANDLE_TABLES
	};
	let ManagedBuffer = _jcoInitializeManagedBufferClass(_jcoResourceTransferOwnContext);
	let BufferManager = _jcoInitializeBufferManagerClass(ManagedBuffer);
	let BUFFER_MGR = _jcoInitializeBufferManager(BufferManager);
	let _jcoComponentHostOperationContext = {
		RuntimeError: WebAssembly.RuntimeError,
		storeTrap: STORE_TRAP,
		storeAsyncState: STORE_ASYNC_STATE,
		asyncState: ASYNC_STATE,
		symbolDispose
	};
	let StreamEnd = _jcoInitializeStreamEndClass({
		RuntimeError: WebAssemblyRuntimeError,
		ManagedBuffer,
		buffers: BUFFER_MGR,
		events: ASYNC_EVENT_CODE,
		taskLookup: _jcoTaskLookupContext,
		tracking: _jcoComponentHostOperationContext
	});
	let STREAM_TABLES = _jcoInitializeStreamTables();
	let _jcoStreamEndLookupContext = {
		StreamEnd,
		RuntimeError: WebAssemblyRuntimeError,
		tables: STREAM_TABLES,
		lookup: _jcoComponentStateLookupContext
	};
	let symbolAsyncIterator = _jcoInitializeSymbolAsyncIterator();
	let symbolRscRep = _jcoInitializeSymbolResourceRep();
	let Stream = _jcoInitializeExternalStreamClass({
		disposeSymbol: symbolDispose,
		asyncIteratorSymbol: symbolAsyncIterator,
		resourceRep: symbolRscRep
	});
	let _jcoLiftStreamContext = {
		RuntimeError: WebAssemblyRuntimeError,
		lookup: _jcoComponentStateLookupContext,
		tables: STREAM_TABLES,
		StreamEnd,
		Stream
	};
	let _jcoLowerStringContext = {
		utf8: TEXT_ENCODER_UTF8,
		utf16: _jcoInitializeUtf16Encoding()
	};
	let _jcoLowerListContext = {
		numeric: _jcoStrictNumericContext,
		littleEndian: isLE
	};
	let FUTURES = _jcoInitializeFutures(RepTable);
	let NESTED_FUTURE_SYMBOL = _jcoInitializeNestedFutureSymbol();
	let FutureEnd = _jcoInitializeFutureEndClass(ASYNC_EVENT_CODE, _jcoComponentHostOperationContext);
	let FutureReadableEnd = _jcoInitializeFutureReadableEndClass({
		RuntimeError: WebAssemblyRuntimeError,
		FutureEnd,
		FutureValue,
		buffers: BUFFER_MGR,
		events: ASYNC_EVENT_CODE,
		lookup: _jcoComponentStateLookupContext,
		storeTrap: STORE_TRAP
	});
	let FutureWritableEnd = _jcoInitializeFutureWritableEndClass({
		RuntimeError: WebAssemblyRuntimeError,
		FutureEnd,
		FutureValue,
		buffers: BUFFER_MGR,
		events: ASYNC_EVENT_CODE
	});
	let InternalFuture = _jcoInitializeInternalFutureClass({
		FutureReadableEnd,
		FutureWritableEnd
	});
	let FUTURE_TABLES = _jcoInitializeFutureTables();
	let _jcoFutureCreateContext = {
		InternalFuture,
		futures: FUTURES,
		tables: FUTURE_TABLES
	};
	let hasOwnProperty = _jcoInitializeHasOwnProperty();
	let _jcoFutureHostInjectContext = {
		nestedSymbol: NESTED_FUTURE_SYMBOL,
		hasOwnProperty,
		disposeSymbol: symbolDispose,
		tracking: _jcoComponentHostOperationContext
	};
	let _jcoLowerFutureContext = {
		numeric: _jcoStrictNumericContext,
		lookup: _jcoComponentStateLookupContext,
		resourceRep: symbolRscRep,
		nestedSymbol: NESTED_FUTURE_SYMBOL,
		futures: FUTURES,
		creation: _jcoFutureCreateContext,
		injection: _jcoFutureHostInjectContext
	};
	let STREAMS = _jcoInitializeStreams(RepTable);
	let StreamReadableEnd = _jcoInitializeStreamReadableEndClass({
		RuntimeError: WebAssemblyRuntimeError,
		StreamEnd,
		ManagedBuffer,
		buffers: BUFFER_MGR,
		events: ASYNC_EVENT_CODE,
		lookup: _jcoComponentStateLookupContext
	});
	let StreamWritableEnd = _jcoInitializeStreamWritableEndClass({
		RuntimeError: WebAssemblyRuntimeError,
		StreamEnd,
		ManagedBuffer,
		buffers: BUFFER_MGR,
		events: ASYNC_EVENT_CODE,
		lookup: _jcoComponentStateLookupContext
	});
	let InternalStream = _jcoInitializeInternalStreamClass({
		StreamReadableEnd,
		StreamWritableEnd
	});
	let symbolIterator = _jcoInitializeSymbolIterator();
	let _PlatformReadableStream = _jcoInitializeReadableStream(ReadableStream);
	let _jcoStreamLowerableContext = {
		Stream,
		asyncIteratorSymbol: symbolAsyncIterator,
		iteratorSymbol: symbolIterator,
		ReadableStream: _PlatformReadableStream
	};
	let _jcoStreamCreateContext = {
		InternalStream,
		streams: STREAMS,
		tables: STREAM_TABLES
	};
	let _jcoStreamSourceContext = {
		lowerable: _jcoStreamLowerableContext,
		disposeSymbol: symbolDispose
	};
	let _jcoStreamHostInjectContext = { PendingValueQueue: _jcoInitializePendingValueQueueClass(_jcoComponentHostOperationContext) };
	let _jcoLowerStreamContext = {
		numeric: _jcoStrictNumericContext,
		lookup: _jcoComponentStateLookupContext,
		resourceRep: symbolRscRep,
		streams: STREAMS,
		InternalStream,
		lowerable: _jcoStreamLowerableContext,
		creation: _jcoStreamCreateContext,
		source: _jcoStreamSourceContext,
		injection: _jcoStreamHostInjectContext
	};
	let _jcoStreamNewContext = {
		taskLookup: _jcoTaskLookupContext,
		lookup: _jcoComponentStateLookupContext,
		creation: _jcoStreamCreateContext
	};
	let _jcoStreamFromLiftContext = {
		HostStream: _jcoInitializeHostStreamClass({
			RuntimeError: WebAssemblyRuntimeError,
			ends: _jcoStreamEndLookupContext,
			Stream
		}),
		streams: STREAMS
	};
	let _jcoStreamReadContext = {
		RuntimeError: WebAssemblyRuntimeError,
		lookup: _jcoComponentStateLookupContext,
		ends: _jcoStreamEndLookupContext,
		ManagedBuffer,
		events: ASYNC_EVENT_CODE,
		StreamEnd: StreamReadableEnd
	};
	let _jcoStreamWriteContext = {
		RuntimeError: WebAssemblyRuntimeError,
		lookup: _jcoComponentStateLookupContext,
		ends: _jcoStreamEndLookupContext,
		ManagedBuffer,
		events: ASYNC_EVENT_CODE,
		StreamEnd: StreamWritableEnd
	};
	let _jcoStreamCancelReadContext = {
		RuntimeError: WebAssemblyRuntimeError,
		lookup: _jcoComponentStateLookupContext,
		ends: _jcoStreamEndLookupContext,
		taskLookup: _jcoTaskLookupContext,
		events: ASYNC_EVENT_CODE,
		StreamEnd: StreamReadableEnd
	};
	let _jcoStreamCancelWriteContext = {
		RuntimeError: WebAssemblyRuntimeError,
		lookup: _jcoComponentStateLookupContext,
		ends: _jcoStreamEndLookupContext,
		taskLookup: _jcoTaskLookupContext,
		events: ASYNC_EVENT_CODE,
		StreamEnd: StreamWritableEnd
	};
	let _jcoStreamDropReadContext = {
		RuntimeError: WebAssemblyRuntimeError,
		ends: _jcoStreamEndLookupContext,
		taskLookup: _jcoTaskLookupContext,
		StreamEnd: StreamReadableEnd
	};
	let _jcoStreamDropWriteContext = {
		RuntimeError: WebAssemblyRuntimeError,
		ends: _jcoStreamEndLookupContext,
		taskLookup: _jcoTaskLookupContext,
		StreamEnd: StreamWritableEnd
	};
	let _jcoFutureReadContext = {
		RuntimeError: WebAssemblyRuntimeError,
		lookup: _jcoComponentStateLookupContext,
		taskLookup: _jcoTaskLookupContext,
		ends: {
			FutureEnd,
			RuntimeError: WebAssemblyRuntimeError,
			tables: FUTURE_TABLES,
			lookup: _jcoComponentStateLookupContext
		},
		events: ASYNC_EVENT_CODE,
		Base: FutureEnd,
		FutureEnd: FutureReadableEnd
	};
	let _jcoFutureDropReadContext = {
		RuntimeError: WebAssemblyRuntimeError,
		tables: {
			FutureEnd,
			RuntimeError: WebAssemblyRuntimeError,
			tables: FUTURE_TABLES,
			lookup: _jcoComponentStateLookupContext
		},
		FutureEnd: FutureReadableEnd
	};
	let _jcoComponentStopContext = {
		RuntimeError: WebAssembly.RuntimeError,
		storeTrap: STORE_TRAP,
		storeAsyncState: STORE_ASYNC_STATE,
		asyncState: ASYNC_STATE,
		tasks: ASYNC_TASKS_BY_COMPONENT_IDX,
		symbolDispose,
		RepTable,
		channels: [STREAMS, FUTURES]
	};
	let _jcoComponentIdleContext = {
		storeTrap: STORE_TRAP,
		storeAsyncState: STORE_ASYNC_STATE,
		tasks: ASYNC_TASKS_BY_COMPONENT_IDX
	};
	let _jcoComponentReportTrapContext = {
		RuntimeError: WebAssembly.RuntimeError,
		storeTrap: STORE_TRAP,
		normalization: _jcoComponentNormalizeTrapContext
	};
	let _jcoFetchCompileContext = {
		WebAssembly,
		nodejsCompat: !0,
		fileCache: _jcoInitializeFileCompileCache(!0)
	};
	let symbolCabiDispose = _jcoInitializeSymbolCabiDispose();
	let symbolRscHandle = _jcoInitializeSymbolResourceHandle();
	let ComponentError = _jcoInitializeComponentErrorClass();
	let _jcoSuspendingImportContext = {
		registers: CURRENT_TASK_META,
		RuntimeError: WebAssembly.RuntimeError,
		mayLeave: _jcoComponentMayLeaveContext,
		traps: _jcoComponentRecordTrapContext,
		states: _jcoComponentStateLookupContext,
		threadLookup: _jcoThreadLookupContext,
		mayBlock: CURRENT_TASK_MAY_BLOCK
	};
	let CONDITIONAL_SUSPENDING_WASM = _jcoInitializeConditionalSuspendingWasm();
	let _jcoConditionalSuspendingContext = {
		WebAssembly,
		modules: CONDITIONAL_SUSPENDING_WASM
	};
	getCoreModule ||= (name) => fetchCompile(_jcoFetchCompileContext, new URL("./" + name, import.meta.url));
	let module0 = getCoreModule("coreutils.core.wasm");
	Promise.resolve(module0).catch(() => {});
	let module1 = getCoreModule("coreutils.core2.wasm");
	Promise.resolve(module1).catch(() => {});
	let module2 = getCoreModule("coreutils.core3.wasm");
	Promise.resolve(module2).catch(() => {});
	let module3 = getCoreModule("coreutils.core4.wasm");
	Promise.resolve(module3).catch(() => {});
	let { getArguments, getEnvironment } = imports["wasi:cli/environment"];
	if (getArguments === void 0) {
		let err = Error("unexpectedly undefined instance import 'getArguments', was 'getArguments' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	if (getEnvironment === void 0) {
		let err = Error("unexpectedly undefined instance import 'getEnvironment', was 'getEnvironment' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { exit, exitWithCode } = imports["wasi:cli/exit"];
	if (exit === void 0) {
		let err = Error("unexpectedly undefined instance import 'exit', was 'exit' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	if (exitWithCode === void 0) {
		let err = Error("unexpectedly undefined instance import 'exitWithCode', was 'exitWithCode' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { getStderr, writeViaStream: writeViaStream$1 } = imports["wasi:cli/stderr"];
	if (getStderr === void 0) {
		let err = Error("unexpectedly undefined instance import 'getStderr', was 'getStderr' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	if (writeViaStream$1 === void 0) {
		let err = Error("unexpectedly undefined instance import 'writeViaStream$1', was 'writeViaStream' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { readViaStream } = imports["wasi:cli/stdin"];
	if (readViaStream === void 0) {
		let err = Error("unexpectedly undefined instance import 'readViaStream', was 'readViaStream' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { writeViaStream } = imports["wasi:cli/stdout"];
	if (writeViaStream === void 0) {
		let err = Error("unexpectedly undefined instance import 'writeViaStream', was 'writeViaStream' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { TerminalInput } = imports["wasi:cli/terminal-input"];
	if (TerminalInput === void 0) {
		let err = Error("unexpectedly undefined instance import 'TerminalInput', was 'TerminalInput' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { TerminalOutput } = imports["wasi:cli/terminal-output"];
	if (TerminalOutput === void 0) {
		let err = Error("unexpectedly undefined instance import 'TerminalOutput', was 'TerminalOutput' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { getTerminalStderr } = imports["wasi:cli/terminal-stderr"];
	if (getTerminalStderr === void 0) {
		let err = Error("unexpectedly undefined instance import 'getTerminalStderr', was 'getTerminalStderr' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { getTerminalStdin } = imports["wasi:cli/terminal-stdin"];
	if (getTerminalStdin === void 0) {
		let err = Error("unexpectedly undefined instance import 'getTerminalStdin', was 'getTerminalStdin' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { getTerminalStdout } = imports["wasi:cli/terminal-stdout"];
	if (getTerminalStdout === void 0) {
		let err = Error("unexpectedly undefined instance import 'getTerminalStdout', was 'getTerminalStdout' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { getResolution, now, waitFor, waitUntil } = imports["wasi:clocks/monotonic-clock"];
	if (getResolution === void 0) {
		let err = Error("unexpectedly undefined instance import 'getResolution', was 'getResolution' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	if (now === void 0) {
		let err = Error("unexpectedly undefined instance import 'now', was 'now' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	if (waitFor === void 0) {
		let err = Error("unexpectedly undefined instance import 'waitFor', was 'waitFor' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	if (waitUntil === void 0) {
		let err = Error("unexpectedly undefined instance import 'waitUntil', was 'waitUntil' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { getResolution: getResolution$1, now: now$1 } = imports["wasi:clocks/system-clock"];
	if (getResolution$1 === void 0) {
		let err = Error("unexpectedly undefined instance import 'getResolution$1', was 'getResolution' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	if (now$1 === void 0) {
		let err = Error("unexpectedly undefined instance import 'now$1', was 'now' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { getDirectories } = imports["wasi:filesystem/preopens"];
	if (getDirectories === void 0) {
		let err = Error("unexpectedly undefined instance import 'getDirectories', was 'getDirectories' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { Descriptor } = imports["wasi:filesystem/types"];
	if (Descriptor === void 0) {
		let err = Error("unexpectedly undefined instance import 'Descriptor', was 'Descriptor' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { Error: Error$1 } = imports["wasi:io/error"];
	if (Error$1 === void 0) {
		let err = Error("unexpectedly undefined instance import 'Error$1', was 'Error' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { OutputStream } = imports["wasi:io/streams"];
	if (OutputStream === void 0) {
		let err = Error("unexpectedly undefined instance import 'OutputStream', was 'OutputStream' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { getInsecureSeed } = imports["wasi:random/insecure-seed"];
	if (getInsecureSeed === void 0) {
		let err = Error("unexpectedly undefined instance import 'getInsecureSeed', was 'getInsecureSeed' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let { getRandomBytes, getRandomU64 } = imports["wasi:random/random"];
	if (getRandomBytes === void 0) {
		let err = Error("unexpectedly undefined instance import 'getRandomBytes', was 'getRandomBytes' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	if (getRandomU64 === void 0) {
		let err = Error("unexpectedly undefined instance import 'getRandomU64', was 'getRandomU64' available at instantiation?");
		console.error("ERROR:", err.toString());
		throw err;
	}
	let gen = (function* _initGenerator() {
		CONDITIONAL_SUSPENDING_WASM._conditionalSuspending1I32ToI32 = (yield getCoreModule("coreutils.conditional-suspending-1-i32-to-i32.wasm")) ?? new WebAssembly.Module(new Uint8Array([
			0,
			97,
			115,
			109,
			1,
			0,
			0,
			0,
			1,
			6,
			1,
			96,
			1,
			127,
			1,
			127,
			2,
			17,
			2,
			0,
			4,
			102,
			97,
			115,
			116,
			0,
			0,
			0,
			4,
			115,
			108,
			111,
			119,
			0,
			0,
			3,
			2,
			1,
			0,
			7,
			7,
			1,
			3,
			114,
			117,
			110,
			0,
			2,
			10,
			25,
			1,
			23,
			1,
			1,
			127,
			32,
			0,
			16,
			0,
			34,
			1,
			65,
			126,
			71,
			4,
			127,
			32,
			1,
			5,
			32,
			0,
			16,
			1,
			11,
			11
		]));
		CONDITIONAL_SUSPENDING_WASM._conditionalSuspending2I32ToI32 = (yield getCoreModule("coreutils.conditional-suspending-2-i32-to-i32.wasm")) ?? new WebAssembly.Module(new Uint8Array([
			0,
			97,
			115,
			109,
			1,
			0,
			0,
			0,
			1,
			7,
			1,
			96,
			2,
			127,
			127,
			1,
			127,
			2,
			17,
			2,
			0,
			4,
			102,
			97,
			115,
			116,
			0,
			0,
			0,
			4,
			115,
			108,
			111,
			119,
			0,
			0,
			3,
			2,
			1,
			0,
			7,
			7,
			1,
			3,
			114,
			117,
			110,
			0,
			2,
			10,
			29,
			1,
			27,
			1,
			1,
			127,
			32,
			0,
			32,
			1,
			16,
			0,
			34,
			2,
			65,
			127,
			71,
			4,
			127,
			32,
			2,
			5,
			32,
			0,
			32,
			1,
			16,
			1,
			11,
			11
		]));
		let instanceFlags0 = new WebAssembly.Global({
			value: "i32",
			mutable: !0
		}, 1);
		INSTANCE_FLAGS.set(0, instanceFlags0);
		STREAM_TABLES[0] = {
			componentIdx: 0,
			table: new RepTable()
		};
		STREAM_TABLES[1] = {
			componentIdx: 0,
			table: new RepTable()
		};
		FUTURE_TABLES[0] = {
			componentIdx: 0,
			table: new RepTable()
		};
		FUTURE_TABLES[1] = {
			componentIdx: 0,
			table: new RepTable()
		};
		let exports0;
		let _trampoline0 = function() {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getRandomU64",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getRandomU64(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			let taskResult0 = toUint64(_jcoStrictNumericContext, ret);
			task.resolve([taskResult0]);
			task.exit();
			return taskResult0;
		};
		_trampoline0.fnName = "wasi:random/random@0.3.0#getRandomU64";
		let _trampoline17 = function(arg0) {
			let variant0;
			switch (arg0) {
				case 0:
					variant0 = {
						tag: "ok",
						val: void 0
					};
					break;
				case 1:
					variant0 = {
						tag: "err",
						val: void 0
					};
					break;
				default: throw TypeError("invalid variant discriminant for expected");
			}
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "exit",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				_withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => exit(variant0), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			task.resolve([ret]);
			task.exit();
		};
		_trampoline17.fnName = "wasi:cli/exit@0.3.0#exit";
		let _trampoline18 = function(arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "exitWithCode",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				_withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => exitWithCode(arg0 & 255), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			task.resolve([ret]);
			task.exit();
		};
		_trampoline18.fnName = "wasi:cli/exit@0.3.0#exitWithCode";
		let _trampoline19 = function(arg0) {
			let streamResult0 = streamNewFromLift(_jcoStreamFromLiftContext, {
				componentIdx: 0,
				streamTableIdx: 0,
				streamEndWaitableIdx: arg0,
				payloadLiftFn: _liftFlatU8,
				payloadLowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
				payloadTypeSize32: 1,
				payloadTypeAlign32: 1
			});
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "writeViaStream",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => writeViaStream(streamResult0), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			if (!_isFutureLowerableObject(ret)) throw Error("unrecognized future object (not Promise/Thenable)");
			let cstate1 = getOrCreateAsyncState(_jcoComponentStateLookupContext, 0);
			if (!cstate1) throw Error("missing component state for component [0]");
			let stringEncoding1 = "utf8";
			let outermostReadEnd1;
			let futuresList1 = [];
			let future1 = ret;
			let openedCount1 = -1;
			let futureNestingLevel1 = 0;
			for (; futureNestingLevel1 >= 0;) {
				let { writeEnd, writeEndWaitableIdx, readEnd, readEndWaitableIdx } = createFuture(_jcoFutureCreateContext, cstate1, {
					tableIdx: 0,
					elemMeta: {
						liftFn: _liftFlatResult(_jcoLiftVariantContext, {
							caseMetas: [[
								"ok",
								null,
								0,
								0,
								0,
								[]
							], [
								"err",
								_liftFlatEnum(_jcoLiftVariantContext, {
									caseMetas: [
										[
											"io",
											null,
											1,
											1,
											1
										],
										[
											"illegal-byte-sequence",
											null,
											1,
											1,
											1
										],
										[
											"pipe",
											null,
											1,
											1,
											1
										]
									],
									variantSize32: 1,
									variantAlign32: 1,
									variantPayloadOffset32: 1,
									variantFlatCount: 1
								}),
								1,
								1,
								1,
								["i32"]
							]],
							variantSize32: 2,
							variantAlign32: 1,
							variantPayloadOffset32: 1,
							variantFlatCount: 2,
							variantPayloadFlatTypes: ["i32"]
						}),
						lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
							caseMetas: [[
								"ok",
								null,
								2,
								1,
								1
							], [
								"err",
								_lowerFlatEnum(_jcoStrictNumericContext, {
									caseMetas: [
										[
											"io",
											null,
											1,
											1,
											1
										],
										[
											"illegal-byte-sequence",
											null,
											1,
											1,
											1
										],
										[
											"pipe",
											null,
											1,
											1,
											1
										]
									],
									variantSize32: 1,
									variantAlign32: 1,
									variantPayloadOffset32: 1,
									variantFlatCount: 1
								}),
								2,
								1,
								1
							]],
							variantSize32: 2,
							variantAlign32: 1,
							variantPayloadOffset32: 1,
							variantFlatCount: 2
						}),
						payloadTypeName: "Result(TypeResultIndex(1))",
						isNone: !1,
						isNumeric: !1,
						isBorrowed: !1,
						isAsyncValue: !1,
						flatCount: 2,
						align32: 1,
						size32: 2,
						stringEncoding: stringEncoding1,
						getReallocFn: void 0
					}
				});
				let hostInjectFn1 = _genFutureHostInjectFn(_jcoFutureHostInjectContext, {
					promise: future1,
					stringEncoding: stringEncoding1,
					hostWriteEnd: writeEnd
				});
				readEnd.setHostInjectFn(hostInjectFn1);
				let meta1 = {
					isInnermost: futureNestingLevel1 === 0,
					level: futureNestingLevel1
				};
				let innerFuture = future1;
				future1 = {};
				future1[NESTED_FUTURE_SYMBOL] = meta1;
				future1.readEndWaitableIdx = readEndWaitableIdx;
				future1.writeEndWaitableIdx = writeEndWaitableIdx;
				future1.futureTableIdx = 0;
				future1.componentIdx = 0;
				future1.then = async (resolve, reject) => {
					let p;
					if (openedCount1 === 0) p = innerFuture;
					else {
						openedCount1++;
						p = futuresList1[futuresList1.length - (openedCount1 + 1)];
					}
					try {
						resolve(await p);
					} catch (err) {
						reject(err);
					}
				};
				outermostReadEnd1 = readEnd;
				futuresList1.push(future1);
				futureNestingLevel1--;
			}
			let futureWaitableIdx1 = outermostReadEnd1.waitableIdx();
			task.resolve([futureWaitableIdx1]);
			task.exit();
			return futureWaitableIdx1;
		};
		_trampoline19.fnName = "wasi:cli/stdout@0.3.0#writeViaStream";
		let _trampoline20 = function(arg0) {
			let streamResult0 = streamNewFromLift(_jcoStreamFromLiftContext, {
				componentIdx: 0,
				streamTableIdx: 0,
				streamEndWaitableIdx: arg0,
				payloadLiftFn: _liftFlatU8,
				payloadLowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
				payloadTypeSize32: 1,
				payloadTypeAlign32: 1
			});
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "writeViaStream$1",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => writeViaStream$1(streamResult0), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			if (!_isFutureLowerableObject(ret)) throw Error("unrecognized future object (not Promise/Thenable)");
			let cstate1 = getOrCreateAsyncState(_jcoComponentStateLookupContext, 0);
			if (!cstate1) throw Error("missing component state for component [0]");
			let stringEncoding1 = "utf8";
			let outermostReadEnd1;
			let futuresList1 = [];
			let future1 = ret;
			let openedCount1 = -1;
			let futureNestingLevel1 = 0;
			for (; futureNestingLevel1 >= 0;) {
				let { writeEnd, writeEndWaitableIdx, readEnd, readEndWaitableIdx } = createFuture(_jcoFutureCreateContext, cstate1, {
					tableIdx: 0,
					elemMeta: {
						liftFn: _liftFlatResult(_jcoLiftVariantContext, {
							caseMetas: [[
								"ok",
								null,
								0,
								0,
								0,
								[]
							], [
								"err",
								_liftFlatEnum(_jcoLiftVariantContext, {
									caseMetas: [
										[
											"io",
											null,
											1,
											1,
											1
										],
										[
											"illegal-byte-sequence",
											null,
											1,
											1,
											1
										],
										[
											"pipe",
											null,
											1,
											1,
											1
										]
									],
									variantSize32: 1,
									variantAlign32: 1,
									variantPayloadOffset32: 1,
									variantFlatCount: 1
								}),
								1,
								1,
								1,
								["i32"]
							]],
							variantSize32: 2,
							variantAlign32: 1,
							variantPayloadOffset32: 1,
							variantFlatCount: 2,
							variantPayloadFlatTypes: ["i32"]
						}),
						lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
							caseMetas: [[
								"ok",
								null,
								2,
								1,
								1
							], [
								"err",
								_lowerFlatEnum(_jcoStrictNumericContext, {
									caseMetas: [
										[
											"io",
											null,
											1,
											1,
											1
										],
										[
											"illegal-byte-sequence",
											null,
											1,
											1,
											1
										],
										[
											"pipe",
											null,
											1,
											1,
											1
										]
									],
									variantSize32: 1,
									variantAlign32: 1,
									variantPayloadOffset32: 1,
									variantFlatCount: 1
								}),
								2,
								1,
								1
							]],
							variantSize32: 2,
							variantAlign32: 1,
							variantPayloadOffset32: 1,
							variantFlatCount: 2
						}),
						payloadTypeName: "Result(TypeResultIndex(1))",
						isNone: !1,
						isNumeric: !1,
						isBorrowed: !1,
						isAsyncValue: !1,
						flatCount: 2,
						align32: 1,
						size32: 2,
						stringEncoding: stringEncoding1,
						getReallocFn: void 0
					}
				});
				let hostInjectFn1 = _genFutureHostInjectFn(_jcoFutureHostInjectContext, {
					promise: future1,
					stringEncoding: stringEncoding1,
					hostWriteEnd: writeEnd
				});
				readEnd.setHostInjectFn(hostInjectFn1);
				let meta1 = {
					isInnermost: futureNestingLevel1 === 0,
					level: futureNestingLevel1
				};
				let innerFuture = future1;
				future1 = {};
				future1[NESTED_FUTURE_SYMBOL] = meta1;
				future1.readEndWaitableIdx = readEndWaitableIdx;
				future1.writeEndWaitableIdx = writeEndWaitableIdx;
				future1.futureTableIdx = 0;
				future1.componentIdx = 0;
				future1.then = async (resolve, reject) => {
					let p;
					if (openedCount1 === 0) p = innerFuture;
					else {
						openedCount1++;
						p = futuresList1[futuresList1.length - (openedCount1 + 1)];
					}
					try {
						resolve(await p);
					} catch (err) {
						reject(err);
					}
				};
				outermostReadEnd1 = readEnd;
				futuresList1.push(future1);
				futureNestingLevel1--;
			}
			let futureWaitableIdx1 = outermostReadEnd1.waitableIdx();
			task.resolve([futureWaitableIdx1]);
			task.exit();
			return futureWaitableIdx1;
		};
		_trampoline20.fnName = "wasi:cli/stderr@0.3.0#writeViaStream$1";
		let _trampoline21 = function() {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "now",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => now(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			let taskResult0 = toUint64(_jcoStrictNumericContext, ret);
			task.resolve([taskResult0]);
			task.exit();
			return taskResult0;
		};
		_trampoline21.fnName = "wasi:clocks/monotonic-clock@0.3.0#now";
		let _trampoline22 = function() {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getResolution",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getResolution(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			let taskResult0 = toUint64(_jcoStrictNumericContext, ret);
			task.resolve([taskResult0]);
			task.exit();
			return taskResult0;
		};
		_trampoline22.fnName = "wasi:clocks/monotonic-clock@0.3.0#getResolution";
		let _trampoline23 = _maybeSyncGenerator(function* (arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "waitUntil",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!task.enterHost()) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				ret = yield _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = waitUntil(BigInt.asUintN(64, BigInt(arg0)));
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			task.resolve([ret]);
			task.exit();
			return ret;
		});
		_trampoline23.fnName = "wasi:clocks/monotonic-clock@0.3.0#waitUntil";
		let _trampoline24 = _maybeSyncGenerator(function* (arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "waitFor",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!task.enterHost()) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				ret = yield _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = waitFor(BigInt.asUintN(64, BigInt(arg0)));
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			task.resolve([ret]);
			task.exit();
			return ret;
		});
		_trampoline24.fnName = "wasi:clocks/monotonic-clock@0.3.0#waitFor";
		let _trampoline25 = function() {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getResolution$1",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getResolution$1(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			let taskResult0 = toUint64(_jcoStrictNumericContext, ret);
			task.resolve([taskResult0]);
			task.exit();
			return taskResult0;
		};
		_trampoline25.fnName = "wasi:clocks/system-clock@0.3.0#getResolution$1";
		let handleTable2 = [T_FLAG, 0];
		handleTable2._createdReps = new Set();
		handleTable2._componentIdx = 0;
		handleTable2._resourceKind = "host-defined resource";
		let captureTable2 = new Map();
		let captureCnt2 = 0;
		STORE_TRAP.resourceTables.push({
			handles: handleTable2,
			captures: captureTable2
		});
		HANDLE_TABLES[2] = handleTable2;
		let _trampoline26 = function(arg0, arg1, arg2) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			let streamResult3 = streamNewFromLift(_jcoStreamFromLiftContext, {
				componentIdx: 0,
				streamTableIdx: 0,
				streamEndWaitableIdx: arg1,
				payloadLiftFn: _liftFlatU8,
				payloadLowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
				payloadTypeSize32: 1,
				payloadTypeAlign32: 1
			});
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "writeViaStream",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => rsc0.writeViaStream(streamResult3, BigInt.asUintN(64, BigInt(arg2))), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			if (!_isFutureLowerableObject(ret)) throw Error("unrecognized future object (not Promise/Thenable)");
			let cstate4 = getOrCreateAsyncState(_jcoComponentStateLookupContext, 0);
			if (!cstate4) throw Error("missing component state for component [0]");
			let stringEncoding4 = "utf8";
			let outermostReadEnd4;
			let futuresList4 = [];
			let future4 = ret;
			let openedCount4 = -1;
			let futureNestingLevel4 = 0;
			for (; futureNestingLevel4 >= 0;) {
				let { writeEnd, writeEndWaitableIdx, readEnd, readEndWaitableIdx } = createFuture(_jcoFutureCreateContext, cstate4, {
					tableIdx: 1,
					elemMeta: {
						liftFn: _liftFlatResult(_jcoLiftVariantContext, {
							caseMetas: [[
								"ok",
								null,
								0,
								0,
								0,
								[]
							], [
								"err",
								_liftFlatVariant(_jcoLiftVariantContext, {
									caseMetas: [
										[
											"access",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"already",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"bad-descriptor",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"busy",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"deadlock",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"quota",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"exist",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"file-too-large",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"illegal-byte-sequence",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"in-progress",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"interrupted",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"invalid",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"io",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"is-directory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"loop",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"too-many-links",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"message-size",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"name-too-long",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-entry",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-lock",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"insufficient-memory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"insufficient-space",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-directory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-empty",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-recoverable",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"unsupported",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-tty",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-such-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"overflow",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-permitted",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"pipe",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"read-only",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"invalid-seek",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"text-file-busy",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"cross-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"other",
											_liftFlatOption(_jcoLiftVariantContext, {
												caseMetas: [[
													"none",
													null,
													0,
													0,
													0,
													[]
												], [
													"some",
													_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
													8,
													4,
													2,
													["i32", "i32"]
												]],
												variantSize32: 12,
												variantAlign32: 4,
												variantPayloadOffset32: 4,
												variantFlatCount: 3,
												variantPayloadFlatTypes: ["i32", "i32"],
												payloadMaybeNull: !1
											}),
											12,
											4,
											3,
											[
												"i32",
												"i32",
												"i32"
											]
										]
									],
									variantSize32: 16,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 4,
									variantPayloadFlatTypes: [
										"i32",
										"i32",
										"i32"
									]
								}),
								16,
								4,
								4,
								[
									"i32",
									"i32",
									"i32",
									"i32"
								]
							]],
							variantSize32: 20,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 5,
							variantPayloadFlatTypes: [
								"i32",
								"i32",
								"i32",
								"i32"
							]
						}),
						lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
							caseMetas: [[
								"ok",
								null,
								20,
								4,
								4
							], [
								"err",
								_lowerFlatVariant(_jcoStrictNumericContext, {
									caseMetas: [
										[
											"access",
											null,
											0,
											0,
											0
										],
										[
											"already",
											null,
											0,
											0,
											0
										],
										[
											"bad-descriptor",
											null,
											0,
											0,
											0
										],
										[
											"busy",
											null,
											0,
											0,
											0
										],
										[
											"deadlock",
											null,
											0,
											0,
											0
										],
										[
											"quota",
											null,
											0,
											0,
											0
										],
										[
											"exist",
											null,
											0,
											0,
											0
										],
										[
											"file-too-large",
											null,
											0,
											0,
											0
										],
										[
											"illegal-byte-sequence",
											null,
											0,
											0,
											0
										],
										[
											"in-progress",
											null,
											0,
											0,
											0
										],
										[
											"interrupted",
											null,
											0,
											0,
											0
										],
										[
											"invalid",
											null,
											0,
											0,
											0
										],
										[
											"io",
											null,
											0,
											0,
											0
										],
										[
											"is-directory",
											null,
											0,
											0,
											0
										],
										[
											"loop",
											null,
											0,
											0,
											0
										],
										[
											"too-many-links",
											null,
											0,
											0,
											0
										],
										[
											"message-size",
											null,
											0,
											0,
											0
										],
										[
											"name-too-long",
											null,
											0,
											0,
											0
										],
										[
											"no-device",
											null,
											0,
											0,
											0
										],
										[
											"no-entry",
											null,
											0,
											0,
											0
										],
										[
											"no-lock",
											null,
											0,
											0,
											0
										],
										[
											"insufficient-memory",
											null,
											0,
											0,
											0
										],
										[
											"insufficient-space",
											null,
											0,
											0,
											0
										],
										[
											"not-directory",
											null,
											0,
											0,
											0
										],
										[
											"not-empty",
											null,
											0,
											0,
											0
										],
										[
											"not-recoverable",
											null,
											0,
											0,
											0
										],
										[
											"unsupported",
											null,
											0,
											0,
											0
										],
										[
											"no-tty",
											null,
											0,
											0,
											0
										],
										[
											"no-such-device",
											null,
											0,
											0,
											0
										],
										[
											"overflow",
											null,
											0,
											0,
											0
										],
										[
											"not-permitted",
											null,
											0,
											0,
											0
										],
										[
											"pipe",
											null,
											0,
											0,
											0
										],
										[
											"read-only",
											null,
											0,
											0,
											0
										],
										[
											"invalid-seek",
											null,
											0,
											0,
											0
										],
										[
											"text-file-busy",
											null,
											0,
											0,
											0
										],
										[
											"cross-device",
											null,
											0,
											0,
											0
										],
										[
											"other",
											_lowerFlatOption(_jcoStrictNumericContext, {
												caseMetas: [[
													"none",
													null,
													0,
													0,
													0
												], [
													"some",
													_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
													8,
													4,
													2
												]],
												variantSize32: 12,
												variantAlign32: 4,
												variantPayloadOffset32: 4,
												variantFlatCount: 3,
												payloadMaybeNull: !1
											}),
											12,
											4,
											3
										]
									],
									variantSize32: 16,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 4
								}),
								20,
								4,
								4
							]],
							variantSize32: 20,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 5
						}),
						payloadTypeName: "Result(TypeResultIndex(2))",
						isNone: !1,
						isNumeric: !1,
						isBorrowed: !1,
						isAsyncValue: !1,
						flatCount: 5,
						align32: 4,
						size32: 20,
						stringEncoding: stringEncoding4,
						getReallocFn: void 0
					}
				});
				let hostInjectFn4 = _genFutureHostInjectFn(_jcoFutureHostInjectContext, {
					promise: future4,
					stringEncoding: stringEncoding4,
					hostWriteEnd: writeEnd
				});
				readEnd.setHostInjectFn(hostInjectFn4);
				let meta4 = {
					isInnermost: futureNestingLevel4 === 0,
					level: futureNestingLevel4
				};
				let innerFuture = future4;
				future4 = {};
				future4[NESTED_FUTURE_SYMBOL] = meta4;
				future4.readEndWaitableIdx = readEndWaitableIdx;
				future4.writeEndWaitableIdx = writeEndWaitableIdx;
				future4.futureTableIdx = 1;
				future4.componentIdx = 0;
				future4.then = async (resolve, reject) => {
					let p;
					if (openedCount4 === 0) p = innerFuture;
					else {
						openedCount4++;
						p = futuresList4[futuresList4.length - (openedCount4 + 1)];
					}
					try {
						resolve(await p);
					} catch (err) {
						reject(err);
					}
				};
				outermostReadEnd4 = readEnd;
				futuresList4.push(future4);
				futureNestingLevel4--;
			}
			let futureWaitableIdx4 = outermostReadEnd4.waitableIdx();
			task.resolve([futureWaitableIdx4]);
			task.exit();
			return futureWaitableIdx4;
		};
		_trampoline26.fnName = "wasi:filesystem/types@0.3.0#writeViaStream";
		let _trampoline27 = function(arg0, arg1) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			let streamResult3 = streamNewFromLift(_jcoStreamFromLiftContext, {
				componentIdx: 0,
				streamTableIdx: 0,
				streamEndWaitableIdx: arg1,
				payloadLiftFn: _liftFlatU8,
				payloadLowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
				payloadTypeSize32: 1,
				payloadTypeAlign32: 1
			});
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "appendViaStream",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => rsc0.appendViaStream(streamResult3), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			if (!_isFutureLowerableObject(ret)) throw Error("unrecognized future object (not Promise/Thenable)");
			let cstate4 = getOrCreateAsyncState(_jcoComponentStateLookupContext, 0);
			if (!cstate4) throw Error("missing component state for component [0]");
			let stringEncoding4 = "utf8";
			let outermostReadEnd4;
			let futuresList4 = [];
			let future4 = ret;
			let openedCount4 = -1;
			let futureNestingLevel4 = 0;
			for (; futureNestingLevel4 >= 0;) {
				let { writeEnd, writeEndWaitableIdx, readEnd, readEndWaitableIdx } = createFuture(_jcoFutureCreateContext, cstate4, {
					tableIdx: 1,
					elemMeta: {
						liftFn: _liftFlatResult(_jcoLiftVariantContext, {
							caseMetas: [[
								"ok",
								null,
								0,
								0,
								0,
								[]
							], [
								"err",
								_liftFlatVariant(_jcoLiftVariantContext, {
									caseMetas: [
										[
											"access",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"already",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"bad-descriptor",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"busy",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"deadlock",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"quota",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"exist",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"file-too-large",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"illegal-byte-sequence",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"in-progress",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"interrupted",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"invalid",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"io",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"is-directory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"loop",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"too-many-links",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"message-size",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"name-too-long",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-entry",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-lock",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"insufficient-memory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"insufficient-space",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-directory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-empty",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-recoverable",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"unsupported",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-tty",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-such-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"overflow",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-permitted",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"pipe",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"read-only",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"invalid-seek",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"text-file-busy",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"cross-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"other",
											_liftFlatOption(_jcoLiftVariantContext, {
												caseMetas: [[
													"none",
													null,
													0,
													0,
													0,
													[]
												], [
													"some",
													_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
													8,
													4,
													2,
													["i32", "i32"]
												]],
												variantSize32: 12,
												variantAlign32: 4,
												variantPayloadOffset32: 4,
												variantFlatCount: 3,
												variantPayloadFlatTypes: ["i32", "i32"],
												payloadMaybeNull: !1
											}),
											12,
											4,
											3,
											[
												"i32",
												"i32",
												"i32"
											]
										]
									],
									variantSize32: 16,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 4,
									variantPayloadFlatTypes: [
										"i32",
										"i32",
										"i32"
									]
								}),
								16,
								4,
								4,
								[
									"i32",
									"i32",
									"i32",
									"i32"
								]
							]],
							variantSize32: 20,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 5,
							variantPayloadFlatTypes: [
								"i32",
								"i32",
								"i32",
								"i32"
							]
						}),
						lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
							caseMetas: [[
								"ok",
								null,
								20,
								4,
								4
							], [
								"err",
								_lowerFlatVariant(_jcoStrictNumericContext, {
									caseMetas: [
										[
											"access",
											null,
											0,
											0,
											0
										],
										[
											"already",
											null,
											0,
											0,
											0
										],
										[
											"bad-descriptor",
											null,
											0,
											0,
											0
										],
										[
											"busy",
											null,
											0,
											0,
											0
										],
										[
											"deadlock",
											null,
											0,
											0,
											0
										],
										[
											"quota",
											null,
											0,
											0,
											0
										],
										[
											"exist",
											null,
											0,
											0,
											0
										],
										[
											"file-too-large",
											null,
											0,
											0,
											0
										],
										[
											"illegal-byte-sequence",
											null,
											0,
											0,
											0
										],
										[
											"in-progress",
											null,
											0,
											0,
											0
										],
										[
											"interrupted",
											null,
											0,
											0,
											0
										],
										[
											"invalid",
											null,
											0,
											0,
											0
										],
										[
											"io",
											null,
											0,
											0,
											0
										],
										[
											"is-directory",
											null,
											0,
											0,
											0
										],
										[
											"loop",
											null,
											0,
											0,
											0
										],
										[
											"too-many-links",
											null,
											0,
											0,
											0
										],
										[
											"message-size",
											null,
											0,
											0,
											0
										],
										[
											"name-too-long",
											null,
											0,
											0,
											0
										],
										[
											"no-device",
											null,
											0,
											0,
											0
										],
										[
											"no-entry",
											null,
											0,
											0,
											0
										],
										[
											"no-lock",
											null,
											0,
											0,
											0
										],
										[
											"insufficient-memory",
											null,
											0,
											0,
											0
										],
										[
											"insufficient-space",
											null,
											0,
											0,
											0
										],
										[
											"not-directory",
											null,
											0,
											0,
											0
										],
										[
											"not-empty",
											null,
											0,
											0,
											0
										],
										[
											"not-recoverable",
											null,
											0,
											0,
											0
										],
										[
											"unsupported",
											null,
											0,
											0,
											0
										],
										[
											"no-tty",
											null,
											0,
											0,
											0
										],
										[
											"no-such-device",
											null,
											0,
											0,
											0
										],
										[
											"overflow",
											null,
											0,
											0,
											0
										],
										[
											"not-permitted",
											null,
											0,
											0,
											0
										],
										[
											"pipe",
											null,
											0,
											0,
											0
										],
										[
											"read-only",
											null,
											0,
											0,
											0
										],
										[
											"invalid-seek",
											null,
											0,
											0,
											0
										],
										[
											"text-file-busy",
											null,
											0,
											0,
											0
										],
										[
											"cross-device",
											null,
											0,
											0,
											0
										],
										[
											"other",
											_lowerFlatOption(_jcoStrictNumericContext, {
												caseMetas: [[
													"none",
													null,
													0,
													0,
													0
												], [
													"some",
													_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
													8,
													4,
													2
												]],
												variantSize32: 12,
												variantAlign32: 4,
												variantPayloadOffset32: 4,
												variantFlatCount: 3,
												payloadMaybeNull: !1
											}),
											12,
											4,
											3
										]
									],
									variantSize32: 16,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 4
								}),
								20,
								4,
								4
							]],
							variantSize32: 20,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 5
						}),
						payloadTypeName: "Result(TypeResultIndex(2))",
						isNone: !1,
						isNumeric: !1,
						isBorrowed: !1,
						isAsyncValue: !1,
						flatCount: 5,
						align32: 4,
						size32: 20,
						stringEncoding: stringEncoding4,
						getReallocFn: void 0
					}
				});
				let hostInjectFn4 = _genFutureHostInjectFn(_jcoFutureHostInjectContext, {
					promise: future4,
					stringEncoding: stringEncoding4,
					hostWriteEnd: writeEnd
				});
				readEnd.setHostInjectFn(hostInjectFn4);
				let meta4 = {
					isInnermost: futureNestingLevel4 === 0,
					level: futureNestingLevel4
				};
				let innerFuture = future4;
				future4 = {};
				future4[NESTED_FUTURE_SYMBOL] = meta4;
				future4.readEndWaitableIdx = readEndWaitableIdx;
				future4.writeEndWaitableIdx = writeEndWaitableIdx;
				future4.futureTableIdx = 1;
				future4.componentIdx = 0;
				future4.then = async (resolve, reject) => {
					let p;
					if (openedCount4 === 0) p = innerFuture;
					else {
						openedCount4++;
						p = futuresList4[futuresList4.length - (openedCount4 + 1)];
					}
					try {
						resolve(await p);
					} catch (err) {
						reject(err);
					}
				};
				outermostReadEnd4 = readEnd;
				futuresList4.push(future4);
				futureNestingLevel4--;
			}
			let futureWaitableIdx4 = outermostReadEnd4.waitableIdx();
			task.resolve([futureWaitableIdx4]);
			task.exit();
			return futureWaitableIdx4;
		};
		_trampoline27.fnName = "wasi:filesystem/types@0.3.0#appendViaStream";
		let exports1;
		let handleTable4 = [T_FLAG, 0];
		handleTable4._createdReps = new Set();
		handleTable4._componentIdx = 0;
		handleTable4._resourceKind = "host-defined resource";
		handleTable4._resourcePeers = handleTable2._resourcePeers ??= [handleTable2];
		handleTable4._resourcePeers.push(handleTable4);
		let captureTable4 = new Map();
		let captureCnt4 = 0;
		STORE_TRAP.resourceTables.push({
			handles: handleTable4,
			captures: captureTable4
		});
		HANDLE_TABLES[4] = handleTable4;
		let _trampoline30 = function() {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getStderr",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getStderr(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			if (!(ret instanceof OutputStream)) throw TypeError("Resource error: Not a valid \"OutputStream\" resource.");
			var handle0 = ret[symbolRscHandle];
			if (!handle0) {
				let rep = (ret[symbolRscRep] ?? ++captureCnt4) >>> 0;
				captureTable4.set(rep, ret);
				handle0 = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable4, rep);
			}
			task.resolve([handle0]);
			task.exit();
			return handle0;
		};
		_trampoline30.fnName = "wasi:cli/stderr@0.2.12#getStderr";
		let exports2;
		let memory0;
		let realloc0;
		let realloc0Async;
		let realloc1;
		let _trampoline31 = function(arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getInsecureSeed",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getInsecureSeed(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			var [tuple0_0, tuple0_1] = ret;
			dataView(_jcoDataViewCacheContext, memory0).setBigInt64((arg0 >>> 0) + 0, toUint64(_jcoStrictNumericContext, tuple0_0), !0);
			dataView(_jcoDataViewCacheContext, memory0).setBigInt64((arg0 >>> 0) + 8, toUint64(_jcoStrictNumericContext, tuple0_1), !0);
			task.resolve([ret]);
			task.exit();
		};
		_trampoline31.fnName = "wasi:random/insecure-seed@0.3.0#getInsecureSeed";
		let _trampoline32 = function(arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getArguments",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getArguments(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			var vec1 = ret;
			var len1 = vec1.length;
			var result1 = realloc0(0, 0, 4, len1 * 8);
			result1 >>>= 0;
			if (result1 % 4 != 0) throw new WebAssemblyRuntimeError("realloc return: result not aligned");
			{
				let remaining = memory0.buffer.byteLength - result1;
				if (remaining < 0 || len1 > Math.floor(remaining / 8)) throw new WebAssemblyRuntimeError("realloc return: beyond end of memory");
			}
			if (result1 < 0 || len1 < 0 || len1 > 33554431 || result1 > memory0.buffer.byteLength || len1 > Math.floor((memory0.buffer.byteLength - result1) / 8)) throw new WebAssemblyRuntimeError("wasm trap: out of bounds memory access");
			for (let i = 0; i < len1; i++) {
				let e = vec1[i];
				let base = result1 + i * 8;
				var encodeRes = _utf8AllocateAndEncode(TEXT_ENCODER_UTF8, e, realloc0, memory0);
				var ptr0 = encodeRes.ptr;
				var len0 = encodeRes.len;
				dataView(_jcoDataViewCacheContext, memory0).setUint32(base + 4, len0, !0);
				dataView(_jcoDataViewCacheContext, memory0).setUint32(base + 0, ptr0, !0);
			}
			dataView(_jcoDataViewCacheContext, memory0).setUint32((arg0 >>> 0) + 4, len1, !0);
			dataView(_jcoDataViewCacheContext, memory0).setUint32((arg0 >>> 0) + 0, result1, !0);
			task.resolve([ret]);
			task.exit();
		};
		_trampoline32.fnName = "wasi:cli/environment@0.3.0#getArguments";
		let _trampoline33 = function(arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getEnvironment",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getEnvironment(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			var vec3 = ret;
			var len3 = vec3.length;
			var result3 = realloc0(0, 0, 4, len3 * 16);
			result3 >>>= 0;
			if (result3 % 4 != 0) throw new WebAssemblyRuntimeError("realloc return: result not aligned");
			{
				let remaining = memory0.buffer.byteLength - result3;
				if (remaining < 0 || len3 > Math.floor(remaining / 16)) throw new WebAssemblyRuntimeError("realloc return: beyond end of memory");
			}
			if (result3 < 0 || len3 < 0 || len3 > 16777215 || result3 > memory0.buffer.byteLength || len3 > Math.floor((memory0.buffer.byteLength - result3) / 16)) throw new WebAssemblyRuntimeError("wasm trap: out of bounds memory access");
			for (let i = 0; i < len3; i++) {
				let e = vec3[i];
				let base = result3 + i * 16;
				var [tuple0_0, tuple0_1] = e;
				var encodeRes = _utf8AllocateAndEncode(TEXT_ENCODER_UTF8, tuple0_0, realloc0, memory0);
				var ptr1 = encodeRes.ptr;
				var len1 = encodeRes.len;
				dataView(_jcoDataViewCacheContext, memory0).setUint32(base + 4, len1, !0);
				dataView(_jcoDataViewCacheContext, memory0).setUint32(base + 0, ptr1, !0);
				var encodeRes = _utf8AllocateAndEncode(TEXT_ENCODER_UTF8, tuple0_1, realloc0, memory0);
				var ptr2 = encodeRes.ptr;
				var len2 = encodeRes.len;
				dataView(_jcoDataViewCacheContext, memory0).setUint32(base + 12, len2, !0);
				dataView(_jcoDataViewCacheContext, memory0).setUint32(base + 8, ptr2, !0);
			}
			dataView(_jcoDataViewCacheContext, memory0).setUint32((arg0 >>> 0) + 4, len3, !0);
			dataView(_jcoDataViewCacheContext, memory0).setUint32((arg0 >>> 0) + 0, result3, !0);
			task.resolve([ret]);
			task.exit();
		};
		_trampoline33.fnName = "wasi:cli/environment@0.3.0#getEnvironment";
		let _trampoline35 = function(arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "readViaStream",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => readViaStream(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			var [tuple0_0, tuple0_1] = ret;
			if (!(symbolAsyncIterator in tuple0_0) && !(symbolIterator in tuple0_0) && !(tuple0_0 instanceof _PlatformReadableStream)) throw Error("unrecognized stream object (no supported stream protocol)");
			let cstate1 = getOrCreateAsyncState(_jcoComponentStateLookupContext, 0);
			if (!cstate1) throw Error("missing component state for component [0]");
			let { writeEnd: hostWriteEnd1, readEnd: readEnd1 } = createStream(_jcoStreamCreateContext, cstate1, {
				tableIdx: 0,
				elemMeta: {
					liftFn: _liftFlatU8,
					lowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
					payloadTypeName: "U8",
					isNone: !1,
					isNumeric: !0,
					isBorrowed: !1,
					isAsyncValue: !1,
					flatCount: 1,
					align32: 1,
					size32: 1,
					stringEncoding: "utf8",
					getReallocFn: void 0
				}
			});
			let readFn1 = _genReadFnFromLowerableStream(_jcoStreamSourceContext, tuple0_0);
			let hostInjectFn1 = _genStreamHostInjectFn(_jcoStreamHostInjectContext, {
				readFn: readFn1,
				hostWriteEnd: hostWriteEnd1,
				readEnd: readEnd1
			});
			readEnd1.setHostInjectFn(hostInjectFn1);
			readEnd1.setHostDropFn(readFn1.drop);
			let streamWaitableIdx1 = readEnd1.waitableIdx();
			dataView(_jcoDataViewCacheContext, memory0).setInt32((arg0 >>> 0) + 0, streamWaitableIdx1, !0);
			if (!_isFutureLowerableObject(tuple0_1)) throw Error("unrecognized future object (not Promise/Thenable)");
			let cstate2 = getOrCreateAsyncState(_jcoComponentStateLookupContext, 0);
			if (!cstate2) throw Error("missing component state for component [0]");
			let stringEncoding2 = "utf8";
			let outermostReadEnd2;
			let futuresList2 = [];
			let future2 = tuple0_1;
			let openedCount2 = -1;
			let futureNestingLevel2 = 0;
			for (; futureNestingLevel2 >= 0;) {
				let { writeEnd, writeEndWaitableIdx, readEnd, readEndWaitableIdx } = createFuture(_jcoFutureCreateContext, cstate2, {
					tableIdx: 0,
					elemMeta: {
						liftFn: _liftFlatResult(_jcoLiftVariantContext, {
							caseMetas: [[
								"ok",
								null,
								0,
								0,
								0,
								[]
							], [
								"err",
								_liftFlatEnum(_jcoLiftVariantContext, {
									caseMetas: [
										[
											"io",
											null,
											1,
											1,
											1
										],
										[
											"illegal-byte-sequence",
											null,
											1,
											1,
											1
										],
										[
											"pipe",
											null,
											1,
											1,
											1
										]
									],
									variantSize32: 1,
									variantAlign32: 1,
									variantPayloadOffset32: 1,
									variantFlatCount: 1
								}),
								1,
								1,
								1,
								["i32"]
							]],
							variantSize32: 2,
							variantAlign32: 1,
							variantPayloadOffset32: 1,
							variantFlatCount: 2,
							variantPayloadFlatTypes: ["i32"]
						}),
						lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
							caseMetas: [[
								"ok",
								null,
								2,
								1,
								1
							], [
								"err",
								_lowerFlatEnum(_jcoStrictNumericContext, {
									caseMetas: [
										[
											"io",
											null,
											1,
											1,
											1
										],
										[
											"illegal-byte-sequence",
											null,
											1,
											1,
											1
										],
										[
											"pipe",
											null,
											1,
											1,
											1
										]
									],
									variantSize32: 1,
									variantAlign32: 1,
									variantPayloadOffset32: 1,
									variantFlatCount: 1
								}),
								2,
								1,
								1
							]],
							variantSize32: 2,
							variantAlign32: 1,
							variantPayloadOffset32: 1,
							variantFlatCount: 2
						}),
						payloadTypeName: "Result(TypeResultIndex(1))",
						isNone: !1,
						isNumeric: !1,
						isBorrowed: !1,
						isAsyncValue: !1,
						flatCount: 2,
						align32: 1,
						size32: 2,
						stringEncoding: stringEncoding2,
						getReallocFn: void 0
					}
				});
				let hostInjectFn2 = _genFutureHostInjectFn(_jcoFutureHostInjectContext, {
					promise: future2,
					stringEncoding: stringEncoding2,
					hostWriteEnd: writeEnd
				});
				readEnd.setHostInjectFn(hostInjectFn2);
				let meta2 = {
					isInnermost: futureNestingLevel2 === 0,
					level: futureNestingLevel2
				};
				let innerFuture = future2;
				future2 = {};
				future2[NESTED_FUTURE_SYMBOL] = meta2;
				future2.readEndWaitableIdx = readEndWaitableIdx;
				future2.writeEndWaitableIdx = writeEndWaitableIdx;
				future2.futureTableIdx = 0;
				future2.componentIdx = 0;
				future2.then = async (resolve, reject) => {
					let p;
					if (openedCount2 === 0) p = innerFuture;
					else {
						openedCount2++;
						p = futuresList2[futuresList2.length - (openedCount2 + 1)];
					}
					try {
						resolve(await p);
					} catch (err) {
						reject(err);
					}
				};
				outermostReadEnd2 = readEnd;
				futuresList2.push(future2);
				futureNestingLevel2--;
			}
			let futureWaitableIdx2 = outermostReadEnd2.waitableIdx();
			dataView(_jcoDataViewCacheContext, memory0).setInt32((arg0 >>> 0) + 4, futureWaitableIdx2, !0);
			task.resolve([ret]);
			task.exit();
		};
		_trampoline35.fnName = "wasi:cli/stdin@0.3.0#readViaStream";
		let _trampoline40 = function(arg0, arg1, arg2) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "readViaStream",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => rsc0.readViaStream(BigInt.asUintN(64, BigInt(arg1))), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var [tuple3_0, tuple3_1] = ret;
			if (!(symbolAsyncIterator in tuple3_0) && !(symbolIterator in tuple3_0) && !(tuple3_0 instanceof _PlatformReadableStream)) throw Error("unrecognized stream object (no supported stream protocol)");
			let cstate4 = getOrCreateAsyncState(_jcoComponentStateLookupContext, 0);
			if (!cstate4) throw Error("missing component state for component [0]");
			let { writeEnd: hostWriteEnd4, readEnd: readEnd4 } = createStream(_jcoStreamCreateContext, cstate4, {
				tableIdx: 0,
				elemMeta: {
					liftFn: _liftFlatU8,
					lowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
					payloadTypeName: "U8",
					isNone: !1,
					isNumeric: !0,
					isBorrowed: !1,
					isAsyncValue: !1,
					flatCount: 1,
					align32: 1,
					size32: 1,
					stringEncoding: "utf8",
					getReallocFn: void 0
				}
			});
			let readFn4 = _genReadFnFromLowerableStream(_jcoStreamSourceContext, tuple3_0);
			let hostInjectFn4 = _genStreamHostInjectFn(_jcoStreamHostInjectContext, {
				readFn: readFn4,
				hostWriteEnd: hostWriteEnd4,
				readEnd: readEnd4
			});
			readEnd4.setHostInjectFn(hostInjectFn4);
			readEnd4.setHostDropFn(readFn4.drop);
			let streamWaitableIdx4 = readEnd4.waitableIdx();
			dataView(_jcoDataViewCacheContext, memory0).setInt32((arg2 >>> 0) + 0, streamWaitableIdx4, !0);
			if (!_isFutureLowerableObject(tuple3_1)) throw Error("unrecognized future object (not Promise/Thenable)");
			let cstate5 = getOrCreateAsyncState(_jcoComponentStateLookupContext, 0);
			if (!cstate5) throw Error("missing component state for component [0]");
			let stringEncoding5 = "utf8";
			let outermostReadEnd5;
			let futuresList5 = [];
			let future5 = tuple3_1;
			let openedCount5 = -1;
			let futureNestingLevel5 = 0;
			for (; futureNestingLevel5 >= 0;) {
				let { writeEnd, writeEndWaitableIdx, readEnd, readEndWaitableIdx } = createFuture(_jcoFutureCreateContext, cstate5, {
					tableIdx: 1,
					elemMeta: {
						liftFn: _liftFlatResult(_jcoLiftVariantContext, {
							caseMetas: [[
								"ok",
								null,
								0,
								0,
								0,
								[]
							], [
								"err",
								_liftFlatVariant(_jcoLiftVariantContext, {
									caseMetas: [
										[
											"access",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"already",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"bad-descriptor",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"busy",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"deadlock",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"quota",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"exist",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"file-too-large",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"illegal-byte-sequence",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"in-progress",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"interrupted",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"invalid",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"io",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"is-directory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"loop",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"too-many-links",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"message-size",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"name-too-long",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-entry",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-lock",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"insufficient-memory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"insufficient-space",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-directory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-empty",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-recoverable",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"unsupported",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-tty",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-such-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"overflow",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-permitted",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"pipe",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"read-only",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"invalid-seek",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"text-file-busy",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"cross-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"other",
											_liftFlatOption(_jcoLiftVariantContext, {
												caseMetas: [[
													"none",
													null,
													0,
													0,
													0,
													[]
												], [
													"some",
													_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
													8,
													4,
													2,
													["i32", "i32"]
												]],
												variantSize32: 12,
												variantAlign32: 4,
												variantPayloadOffset32: 4,
												variantFlatCount: 3,
												variantPayloadFlatTypes: ["i32", "i32"],
												payloadMaybeNull: !1
											}),
											12,
											4,
											3,
											[
												"i32",
												"i32",
												"i32"
											]
										]
									],
									variantSize32: 16,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 4,
									variantPayloadFlatTypes: [
										"i32",
										"i32",
										"i32"
									]
								}),
								16,
								4,
								4,
								[
									"i32",
									"i32",
									"i32",
									"i32"
								]
							]],
							variantSize32: 20,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 5,
							variantPayloadFlatTypes: [
								"i32",
								"i32",
								"i32",
								"i32"
							]
						}),
						lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
							caseMetas: [[
								"ok",
								null,
								20,
								4,
								4
							], [
								"err",
								_lowerFlatVariant(_jcoStrictNumericContext, {
									caseMetas: [
										[
											"access",
											null,
											0,
											0,
											0
										],
										[
											"already",
											null,
											0,
											0,
											0
										],
										[
											"bad-descriptor",
											null,
											0,
											0,
											0
										],
										[
											"busy",
											null,
											0,
											0,
											0
										],
										[
											"deadlock",
											null,
											0,
											0,
											0
										],
										[
											"quota",
											null,
											0,
											0,
											0
										],
										[
											"exist",
											null,
											0,
											0,
											0
										],
										[
											"file-too-large",
											null,
											0,
											0,
											0
										],
										[
											"illegal-byte-sequence",
											null,
											0,
											0,
											0
										],
										[
											"in-progress",
											null,
											0,
											0,
											0
										],
										[
											"interrupted",
											null,
											0,
											0,
											0
										],
										[
											"invalid",
											null,
											0,
											0,
											0
										],
										[
											"io",
											null,
											0,
											0,
											0
										],
										[
											"is-directory",
											null,
											0,
											0,
											0
										],
										[
											"loop",
											null,
											0,
											0,
											0
										],
										[
											"too-many-links",
											null,
											0,
											0,
											0
										],
										[
											"message-size",
											null,
											0,
											0,
											0
										],
										[
											"name-too-long",
											null,
											0,
											0,
											0
										],
										[
											"no-device",
											null,
											0,
											0,
											0
										],
										[
											"no-entry",
											null,
											0,
											0,
											0
										],
										[
											"no-lock",
											null,
											0,
											0,
											0
										],
										[
											"insufficient-memory",
											null,
											0,
											0,
											0
										],
										[
											"insufficient-space",
											null,
											0,
											0,
											0
										],
										[
											"not-directory",
											null,
											0,
											0,
											0
										],
										[
											"not-empty",
											null,
											0,
											0,
											0
										],
										[
											"not-recoverable",
											null,
											0,
											0,
											0
										],
										[
											"unsupported",
											null,
											0,
											0,
											0
										],
										[
											"no-tty",
											null,
											0,
											0,
											0
										],
										[
											"no-such-device",
											null,
											0,
											0,
											0
										],
										[
											"overflow",
											null,
											0,
											0,
											0
										],
										[
											"not-permitted",
											null,
											0,
											0,
											0
										],
										[
											"pipe",
											null,
											0,
											0,
											0
										],
										[
											"read-only",
											null,
											0,
											0,
											0
										],
										[
											"invalid-seek",
											null,
											0,
											0,
											0
										],
										[
											"text-file-busy",
											null,
											0,
											0,
											0
										],
										[
											"cross-device",
											null,
											0,
											0,
											0
										],
										[
											"other",
											_lowerFlatOption(_jcoStrictNumericContext, {
												caseMetas: [[
													"none",
													null,
													0,
													0,
													0
												], [
													"some",
													_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
													8,
													4,
													2
												]],
												variantSize32: 12,
												variantAlign32: 4,
												variantPayloadOffset32: 4,
												variantFlatCount: 3,
												payloadMaybeNull: !1
											}),
											12,
											4,
											3
										]
									],
									variantSize32: 16,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 4
								}),
								20,
								4,
								4
							]],
							variantSize32: 20,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 5
						}),
						payloadTypeName: "Result(TypeResultIndex(2))",
						isNone: !1,
						isNumeric: !1,
						isBorrowed: !1,
						isAsyncValue: !1,
						flatCount: 5,
						align32: 4,
						size32: 20,
						stringEncoding: stringEncoding5,
						getReallocFn: void 0
					}
				});
				let hostInjectFn5 = _genFutureHostInjectFn(_jcoFutureHostInjectContext, {
					promise: future5,
					stringEncoding: stringEncoding5,
					hostWriteEnd: writeEnd
				});
				readEnd.setHostInjectFn(hostInjectFn5);
				let meta5 = {
					isInnermost: futureNestingLevel5 === 0,
					level: futureNestingLevel5
				};
				let innerFuture = future5;
				future5 = {};
				future5[NESTED_FUTURE_SYMBOL] = meta5;
				future5.readEndWaitableIdx = readEndWaitableIdx;
				future5.writeEndWaitableIdx = writeEndWaitableIdx;
				future5.futureTableIdx = 1;
				future5.componentIdx = 0;
				future5.then = async (resolve, reject) => {
					let p;
					if (openedCount5 === 0) p = innerFuture;
					else {
						openedCount5++;
						p = futuresList5[futuresList5.length - (openedCount5 + 1)];
					}
					try {
						resolve(await p);
					} catch (err) {
						reject(err);
					}
				};
				outermostReadEnd5 = readEnd;
				futuresList5.push(future5);
				futureNestingLevel5--;
			}
			let futureWaitableIdx5 = outermostReadEnd5.waitableIdx();
			dataView(_jcoDataViewCacheContext, memory0).setInt32((arg2 >>> 0) + 4, futureWaitableIdx5, !0);
			task.resolve([ret]);
			task.exit();
		};
		_trampoline40.fnName = "wasi:filesystem/types@0.3.0#readViaStream";
		let _trampoline41 = async function(arg0, arg1, arg2, arg3, arg4) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			let enum3;
			switch (arg3) {
				case 0:
					enum3 = "normal";
					break;
				case 1:
					enum3 = "sequential";
					break;
				case 2:
					enum3 = "random";
					break;
				case 3:
					enum3 = "will-need";
					break;
				case 4:
					enum3 = "dont-need";
					break;
				case 5:
					enum3 = "no-reuse";
					break;
				default: throw TypeError("invalid discriminant specified for Advice");
			}
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "advise",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet4 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.advise(BigInt.asUintN(64, BigInt(arg1)), BigInt.asUintN(64, BigInt(arg2)), enum3);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet4 == "object" && hostRet4 && (hostRet4.tag === "ok" || hostRet4.tag === "err") ? hostRet4 : {
					tag: "ok",
					val: hostRet4
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant8 = ret;
			switch (variant8.tag) {
				case "ok":
					variant8.val;
					break;
				case "err":
					var variant7 = variant8.val;
					switch (variant7.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant6 = variant7.val;
							if (variant6 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant6, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline41.fnName = "wasi:filesystem/types@0.3.0#advise";
		let _trampoline42 = async function(arg0, arg1) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "getFlags",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet3 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.getFlags();
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet3 == "object" && hostRet3 && (hostRet3.tag === "ok" || hostRet3.tag === "err") ? hostRet3 : {
					tag: "ok",
					val: hostRet3
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant8 = ret;
			switch (variant8.tag) {
				case "ok": {
					let e = variant8.val;
					if (typeof e == "object" && e) !!e.read | 0 | !!e.write << 1 | !!e.fileIntegritySync << 2 | !!e.dataIntegritySync << 3 | !!e.requestedWriteSync << 4 | !!e.mutateDirectory << 5;
					else if (e != null) throw TypeError("only an object, undefined or null can be converted to flags");
					break;
				}
				case "err":
					var variant7 = variant8.val;
					switch (variant7.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant6 = variant7.val;
							if (variant6 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant6, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline42.fnName = "wasi:filesystem/types@0.3.0#getFlags";
		let _trampoline43 = async function(arg0, arg1, arg2) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "setSize",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet3 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.setSize(BigInt.asUintN(64, BigInt(arg1)));
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet3 == "object" && hostRet3 && (hostRet3.tag === "ok" || hostRet3.tag === "err") ? hostRet3 : {
					tag: "ok",
					val: hostRet3
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant7 = ret;
			switch (variant7.tag) {
				case "ok":
					variant7.val;
					break;
				case "err":
					var variant6 = variant7.val;
					switch (variant6.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant5 = variant6.val;
							if (variant5 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant5, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant6.tag)}\` (received \`${variant6}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline43.fnName = "wasi:filesystem/types@0.3.0#setSize";
		let _trampoline44 = async function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			let variant3;
			switch (arg1) {
				case 0:
					variant3 = { tag: "no-change" };
					break;
				case 1:
					variant3 = { tag: "now" };
					break;
				case 2:
					variant3 = {
						tag: "timestamp",
						val: {
							seconds: arg2,
							nanoseconds: arg3 >>> 0
						}
					};
					break;
				default: throw TypeError("invalid variant discriminant for NewTimestamp");
			}
			let variant4;
			switch (arg4) {
				case 0:
					variant4 = { tag: "no-change" };
					break;
				case 1:
					variant4 = { tag: "now" };
					break;
				case 2:
					variant4 = {
						tag: "timestamp",
						val: {
							seconds: arg5,
							nanoseconds: arg6 >>> 0
						}
					};
					break;
				default: throw TypeError("invalid variant discriminant for NewTimestamp");
			}
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "setTimes",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet5 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.setTimes(variant3, variant4);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet5 == "object" && hostRet5 && (hostRet5.tag === "ok" || hostRet5.tag === "err") ? hostRet5 : {
					tag: "ok",
					val: hostRet5
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant9 = ret;
			switch (variant9.tag) {
				case "ok":
					variant9.val;
					break;
				case "err":
					var variant8 = variant9.val;
					switch (variant8.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant7 = variant8.val;
							if (variant7 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant7, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant8.tag)}\` (received \`${variant8}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline44.fnName = "wasi:filesystem/types@0.3.0#setTimes";
		let _trampoline45 = function(arg0, arg1) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "readDirectory",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => rsc0.readDirectory(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var [tuple3_0, tuple3_1] = ret;
			if (!(symbolAsyncIterator in tuple3_0) && !(symbolIterator in tuple3_0) && !(tuple3_0 instanceof _PlatformReadableStream)) throw Error("unrecognized stream object (no supported stream protocol)");
			let cstate4 = getOrCreateAsyncState(_jcoComponentStateLookupContext, 0);
			if (!cstate4) throw Error("missing component state for component [0]");
			let { writeEnd: hostWriteEnd4, readEnd: readEnd4 } = createStream(_jcoStreamCreateContext, cstate4, {
				tableIdx: 1,
				elemMeta: {
					liftFn: _liftFlatRecord({
						fieldMetas: [[
							"type",
							_liftFlatVariant(_jcoLiftVariantContext, {
								caseMetas: [
									[
										"block-device",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"character-device",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"directory",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"fifo",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"symbolic-link",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"regular-file",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"socket",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"other",
										_liftFlatOption(_jcoLiftVariantContext, {
											caseMetas: [[
												"none",
												null,
												0,
												0,
												0,
												[]
											], [
												"some",
												_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
												8,
												4,
												2,
												["i32", "i32"]
											]],
											variantSize32: 12,
											variantAlign32: 4,
											variantPayloadOffset32: 4,
											variantFlatCount: 3,
											variantPayloadFlatTypes: ["i32", "i32"],
											payloadMaybeNull: !1
										}),
										12,
										4,
										3,
										[
											"i32",
											"i32",
											"i32"
										]
									]
								],
								variantSize32: 16,
								variantAlign32: 4,
								variantPayloadOffset32: 4,
								variantFlatCount: 4,
								variantPayloadFlatTypes: [
									"i32",
									"i32",
									"i32"
								]
							}),
							16,
							4
						], [
							"name",
							_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
							8,
							4
						]],
						size32: 24,
						align32: 4
					}),
					lowerFn: _lowerFlatRecord({
						fieldMetas: [[
							"type",
							_lowerFlatVariant(_jcoStrictNumericContext, {
								caseMetas: [
									[
										"block-device",
										null,
										0,
										0,
										0
									],
									[
										"character-device",
										null,
										0,
										0,
										0
									],
									[
										"directory",
										null,
										0,
										0,
										0
									],
									[
										"fifo",
										null,
										0,
										0,
										0
									],
									[
										"symbolic-link",
										null,
										0,
										0,
										0
									],
									[
										"regular-file",
										null,
										0,
										0,
										0
									],
									[
										"socket",
										null,
										0,
										0,
										0
									],
									[
										"other",
										_lowerFlatOption(_jcoStrictNumericContext, {
											caseMetas: [[
												"none",
												null,
												0,
												0,
												0
											], [
												"some",
												_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
												8,
												4,
												2
											]],
											variantSize32: 12,
											variantAlign32: 4,
											variantPayloadOffset32: 4,
											variantFlatCount: 3,
											payloadMaybeNull: !1
										}),
										12,
										4,
										3
									]
								],
								variantSize32: 16,
								variantAlign32: 4,
								variantPayloadOffset32: 4,
								variantFlatCount: 4
							}),
							16,
							4
						], [
							"name",
							_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
							8,
							4
						]],
						size32: 24,
						align32: 4
					}),
					payloadTypeName: "Record(TypeRecordIndex(1))",
					isNone: !1,
					isNumeric: !1,
					isBorrowed: !1,
					isAsyncValue: !1,
					flatCount: 6,
					align32: 4,
					size32: 24,
					stringEncoding: "utf8",
					getReallocFn: void 0
				}
			});
			let readFn4 = _genReadFnFromLowerableStream(_jcoStreamSourceContext, tuple3_0);
			let hostInjectFn4 = _genStreamHostInjectFn(_jcoStreamHostInjectContext, {
				readFn: readFn4,
				hostWriteEnd: hostWriteEnd4,
				readEnd: readEnd4
			});
			readEnd4.setHostInjectFn(hostInjectFn4);
			readEnd4.setHostDropFn(readFn4.drop);
			let streamWaitableIdx4 = readEnd4.waitableIdx();
			dataView(_jcoDataViewCacheContext, memory0).setInt32((arg1 >>> 0) + 0, streamWaitableIdx4, !0);
			if (!_isFutureLowerableObject(tuple3_1)) throw Error("unrecognized future object (not Promise/Thenable)");
			let cstate5 = getOrCreateAsyncState(_jcoComponentStateLookupContext, 0);
			if (!cstate5) throw Error("missing component state for component [0]");
			let stringEncoding5 = "utf8";
			let outermostReadEnd5;
			let futuresList5 = [];
			let future5 = tuple3_1;
			let openedCount5 = -1;
			let futureNestingLevel5 = 0;
			for (; futureNestingLevel5 >= 0;) {
				let { writeEnd, writeEndWaitableIdx, readEnd, readEndWaitableIdx } = createFuture(_jcoFutureCreateContext, cstate5, {
					tableIdx: 1,
					elemMeta: {
						liftFn: _liftFlatResult(_jcoLiftVariantContext, {
							caseMetas: [[
								"ok",
								null,
								0,
								0,
								0,
								[]
							], [
								"err",
								_liftFlatVariant(_jcoLiftVariantContext, {
									caseMetas: [
										[
											"access",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"already",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"bad-descriptor",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"busy",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"deadlock",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"quota",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"exist",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"file-too-large",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"illegal-byte-sequence",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"in-progress",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"interrupted",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"invalid",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"io",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"is-directory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"loop",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"too-many-links",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"message-size",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"name-too-long",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-entry",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-lock",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"insufficient-memory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"insufficient-space",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-directory",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-empty",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-recoverable",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"unsupported",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-tty",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"no-such-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"overflow",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"not-permitted",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"pipe",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"read-only",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"invalid-seek",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"text-file-busy",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"cross-device",
											null,
											0,
											0,
											0,
											[]
										],
										[
											"other",
											_liftFlatOption(_jcoLiftVariantContext, {
												caseMetas: [[
													"none",
													null,
													0,
													0,
													0,
													[]
												], [
													"some",
													_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
													8,
													4,
													2,
													["i32", "i32"]
												]],
												variantSize32: 12,
												variantAlign32: 4,
												variantPayloadOffset32: 4,
												variantFlatCount: 3,
												variantPayloadFlatTypes: ["i32", "i32"],
												payloadMaybeNull: !1
											}),
											12,
											4,
											3,
											[
												"i32",
												"i32",
												"i32"
											]
										]
									],
									variantSize32: 16,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 4,
									variantPayloadFlatTypes: [
										"i32",
										"i32",
										"i32"
									]
								}),
								16,
								4,
								4,
								[
									"i32",
									"i32",
									"i32",
									"i32"
								]
							]],
							variantSize32: 20,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 5,
							variantPayloadFlatTypes: [
								"i32",
								"i32",
								"i32",
								"i32"
							]
						}),
						lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
							caseMetas: [[
								"ok",
								null,
								20,
								4,
								4
							], [
								"err",
								_lowerFlatVariant(_jcoStrictNumericContext, {
									caseMetas: [
										[
											"access",
											null,
											0,
											0,
											0
										],
										[
											"already",
											null,
											0,
											0,
											0
										],
										[
											"bad-descriptor",
											null,
											0,
											0,
											0
										],
										[
											"busy",
											null,
											0,
											0,
											0
										],
										[
											"deadlock",
											null,
											0,
											0,
											0
										],
										[
											"quota",
											null,
											0,
											0,
											0
										],
										[
											"exist",
											null,
											0,
											0,
											0
										],
										[
											"file-too-large",
											null,
											0,
											0,
											0
										],
										[
											"illegal-byte-sequence",
											null,
											0,
											0,
											0
										],
										[
											"in-progress",
											null,
											0,
											0,
											0
										],
										[
											"interrupted",
											null,
											0,
											0,
											0
										],
										[
											"invalid",
											null,
											0,
											0,
											0
										],
										[
											"io",
											null,
											0,
											0,
											0
										],
										[
											"is-directory",
											null,
											0,
											0,
											0
										],
										[
											"loop",
											null,
											0,
											0,
											0
										],
										[
											"too-many-links",
											null,
											0,
											0,
											0
										],
										[
											"message-size",
											null,
											0,
											0,
											0
										],
										[
											"name-too-long",
											null,
											0,
											0,
											0
										],
										[
											"no-device",
											null,
											0,
											0,
											0
										],
										[
											"no-entry",
											null,
											0,
											0,
											0
										],
										[
											"no-lock",
											null,
											0,
											0,
											0
										],
										[
											"insufficient-memory",
											null,
											0,
											0,
											0
										],
										[
											"insufficient-space",
											null,
											0,
											0,
											0
										],
										[
											"not-directory",
											null,
											0,
											0,
											0
										],
										[
											"not-empty",
											null,
											0,
											0,
											0
										],
										[
											"not-recoverable",
											null,
											0,
											0,
											0
										],
										[
											"unsupported",
											null,
											0,
											0,
											0
										],
										[
											"no-tty",
											null,
											0,
											0,
											0
										],
										[
											"no-such-device",
											null,
											0,
											0,
											0
										],
										[
											"overflow",
											null,
											0,
											0,
											0
										],
										[
											"not-permitted",
											null,
											0,
											0,
											0
										],
										[
											"pipe",
											null,
											0,
											0,
											0
										],
										[
											"read-only",
											null,
											0,
											0,
											0
										],
										[
											"invalid-seek",
											null,
											0,
											0,
											0
										],
										[
											"text-file-busy",
											null,
											0,
											0,
											0
										],
										[
											"cross-device",
											null,
											0,
											0,
											0
										],
										[
											"other",
											_lowerFlatOption(_jcoStrictNumericContext, {
												caseMetas: [[
													"none",
													null,
													0,
													0,
													0
												], [
													"some",
													_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
													8,
													4,
													2
												]],
												variantSize32: 12,
												variantAlign32: 4,
												variantPayloadOffset32: 4,
												variantFlatCount: 3,
												payloadMaybeNull: !1
											}),
											12,
											4,
											3
										]
									],
									variantSize32: 16,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 4
								}),
								20,
								4,
								4
							]],
							variantSize32: 20,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 5
						}),
						payloadTypeName: "Result(TypeResultIndex(2))",
						isNone: !1,
						isNumeric: !1,
						isBorrowed: !1,
						isAsyncValue: !1,
						flatCount: 5,
						align32: 4,
						size32: 20,
						stringEncoding: stringEncoding5,
						getReallocFn: void 0
					}
				});
				let hostInjectFn5 = _genFutureHostInjectFn(_jcoFutureHostInjectContext, {
					promise: future5,
					stringEncoding: stringEncoding5,
					hostWriteEnd: writeEnd
				});
				readEnd.setHostInjectFn(hostInjectFn5);
				let meta5 = {
					isInnermost: futureNestingLevel5 === 0,
					level: futureNestingLevel5
				};
				let innerFuture = future5;
				future5 = {};
				future5[NESTED_FUTURE_SYMBOL] = meta5;
				future5.readEndWaitableIdx = readEndWaitableIdx;
				future5.writeEndWaitableIdx = writeEndWaitableIdx;
				future5.futureTableIdx = 1;
				future5.componentIdx = 0;
				future5.then = async (resolve, reject) => {
					let p;
					if (openedCount5 === 0) p = innerFuture;
					else {
						openedCount5++;
						p = futuresList5[futuresList5.length - (openedCount5 + 1)];
					}
					try {
						resolve(await p);
					} catch (err) {
						reject(err);
					}
				};
				outermostReadEnd5 = readEnd;
				futuresList5.push(future5);
				futureNestingLevel5--;
			}
			let futureWaitableIdx5 = outermostReadEnd5.waitableIdx();
			dataView(_jcoDataViewCacheContext, memory0).setInt32((arg1 >>> 0) + 4, futureWaitableIdx5, !0);
			task.resolve([ret]);
			task.exit();
		};
		_trampoline45.fnName = "wasi:filesystem/types@0.3.0#readDirectory";
		let _trampoline46 = async function(arg0, arg1) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "sync",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet3 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.sync();
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet3 == "object" && hostRet3 && (hostRet3.tag === "ok" || hostRet3.tag === "err") ? hostRet3 : {
					tag: "ok",
					val: hostRet3
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant7 = ret;
			switch (variant7.tag) {
				case "ok":
					variant7.val;
					break;
				case "err":
					var variant6 = variant7.val;
					switch (variant6.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant5 = variant6.val;
							if (variant5 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant5, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant6.tag)}\` (received \`${variant6}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline46.fnName = "wasi:filesystem/types@0.3.0#sync";
		let _trampoline47 = async function(arg0, arg1, arg2, arg3) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var ptr3 = arg1 >>> 0 >>> 0;
			var len3 = arg2 >>> 0;
			var buffer3 = memory0.buffer;
			if (ptr3 + len3 * 1 > buffer3.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result3 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "createDirectoryAt",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet4 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.createDirectoryAt(result3);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet4 == "object" && hostRet4 && (hostRet4.tag === "ok" || hostRet4.tag === "err") ? hostRet4 : {
					tag: "ok",
					val: hostRet4
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant8 = ret;
			switch (variant8.tag) {
				case "ok":
					variant8.val;
					break;
				case "err":
					var variant7 = variant8.val;
					switch (variant7.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant6 = variant7.val;
							if (variant6 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant6, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline47.fnName = "wasi:filesystem/types@0.3.0#createDirectoryAt";
		let _trampoline48 = async function(arg0, arg1) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "stat",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet3 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.stat();
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet3 == "object" && hostRet3 && (hostRet3.tag === "ok" || hostRet3.tag === "err") ? hostRet3 : {
					tag: "ok",
					val: hostRet3
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant17 = ret;
			switch (variant17.tag) {
				case "ok":
					var { type: v4_0, linkCount: v4_1, size: v4_2, dataAccessTimestamp: v4_3, dataModificationTimestamp: v4_4, statusChangeTimestamp: v4_5 } = variant17.val;
					var variant7 = v4_0;
					switch (variant7.tag) {
						case "block-device": break;
						case "character-device": break;
						case "directory": break;
						case "fifo": break;
						case "symbolic-link": break;
						case "regular-file": break;
						case "socket": break;
						case "other":
							var variant6 = variant7.val;
							if (variant6 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant6, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`DescriptorType\``);
					}
					var variant9 = v4_3;
					if (variant9 != null) {
						var { seconds: v8_0, nanoseconds: v8_1 } = variant9;
						toInt64(_jcoStrictNumericContext, v8_0);
						toUint32(_jcoStrictNumericContext, v8_1);
					}
					var variant11 = v4_4;
					if (variant11 != null) {
						var { seconds: v10_0, nanoseconds: v10_1 } = variant11;
						toInt64(_jcoStrictNumericContext, v10_0);
						toUint32(_jcoStrictNumericContext, v10_1);
					}
					var variant13 = v4_5;
					if (variant13 != null) {
						var { seconds: v12_0, nanoseconds: v12_1 } = variant13;
						toInt64(_jcoStrictNumericContext, v12_0);
						toUint32(_jcoStrictNumericContext, v12_1);
					}
					toUint64(_jcoStrictNumericContext, v4_1);
					toUint64(_jcoStrictNumericContext, v4_2);
					break;
				case "err":
					var variant16 = variant17.val;
					switch (variant16.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant15 = variant16.val;
							if (variant15 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant15, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant16.tag)}\` (received \`${variant16}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline48.fnName = "wasi:filesystem/types@0.3.0#stat";
		let _trampoline49 = async function(arg0, arg1, arg2, arg3, arg4) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var flags3 = { symlinkFollow: !!(arg1 & 1) };
			var ptr4 = arg2 >>> 0 >>> 0;
			var len4 = arg3 >>> 0;
			var buffer4 = memory0.buffer;
			if (ptr4 + len4 * 1 > buffer4.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result4 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer4, ptr4, len4));
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "statAt",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet5 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.statAt(flags3, result4);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet5 == "object" && hostRet5 && (hostRet5.tag === "ok" || hostRet5.tag === "err") ? hostRet5 : {
					tag: "ok",
					val: hostRet5
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant19 = ret;
			switch (variant19.tag) {
				case "ok":
					var { type: v6_0, linkCount: v6_1, size: v6_2, dataAccessTimestamp: v6_3, dataModificationTimestamp: v6_4, statusChangeTimestamp: v6_5 } = variant19.val;
					var variant9 = v6_0;
					switch (variant9.tag) {
						case "block-device": break;
						case "character-device": break;
						case "directory": break;
						case "fifo": break;
						case "symbolic-link": break;
						case "regular-file": break;
						case "socket": break;
						case "other":
							var variant8 = variant9.val;
							if (variant8 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant8, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant9.tag)}\` (received \`${variant9}\`) specified for \`DescriptorType\``);
					}
					var variant11 = v6_3;
					if (variant11 != null) {
						var { seconds: v10_0, nanoseconds: v10_1 } = variant11;
						toInt64(_jcoStrictNumericContext, v10_0);
						toUint32(_jcoStrictNumericContext, v10_1);
					}
					var variant13 = v6_4;
					if (variant13 != null) {
						var { seconds: v12_0, nanoseconds: v12_1 } = variant13;
						toInt64(_jcoStrictNumericContext, v12_0);
						toUint32(_jcoStrictNumericContext, v12_1);
					}
					var variant15 = v6_5;
					if (variant15 != null) {
						var { seconds: v14_0, nanoseconds: v14_1 } = variant15;
						toInt64(_jcoStrictNumericContext, v14_0);
						toUint32(_jcoStrictNumericContext, v14_1);
					}
					toUint64(_jcoStrictNumericContext, v6_1);
					toUint64(_jcoStrictNumericContext, v6_2);
					break;
				case "err":
					var variant18 = variant19.val;
					switch (variant18.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant17 = variant18.val;
							if (variant17 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant17, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant18.tag)}\` (received \`${variant18}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline49.fnName = "wasi:filesystem/types@0.3.0#statAt";
		let _trampoline50 = async function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var flags3 = { symlinkFollow: !!(arg1 & 1) };
			var ptr4 = arg2 >>> 0 >>> 0;
			var len4 = arg3 >>> 0;
			var buffer4 = memory0.buffer;
			if (ptr4 + len4 * 1 > buffer4.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result4 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer4, ptr4, len4));
			let variant5;
			switch (arg4) {
				case 0:
					variant5 = { tag: "no-change" };
					break;
				case 1:
					variant5 = { tag: "now" };
					break;
				case 2:
					variant5 = {
						tag: "timestamp",
						val: {
							seconds: arg5,
							nanoseconds: arg6 >>> 0
						}
					};
					break;
				default: throw TypeError("invalid variant discriminant for NewTimestamp");
			}
			let variant6;
			switch (arg7) {
				case 0:
					variant6 = { tag: "no-change" };
					break;
				case 1:
					variant6 = { tag: "now" };
					break;
				case 2:
					variant6 = {
						tag: "timestamp",
						val: {
							seconds: arg8,
							nanoseconds: arg9 >>> 0
						}
					};
					break;
				default: throw TypeError("invalid variant discriminant for NewTimestamp");
			}
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "setTimesAt",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet7 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.setTimesAt(flags3, result4, variant5, variant6);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet7 == "object" && hostRet7 && (hostRet7.tag === "ok" || hostRet7.tag === "err") ? hostRet7 : {
					tag: "ok",
					val: hostRet7
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant11 = ret;
			switch (variant11.tag) {
				case "ok":
					variant11.val;
					break;
				case "err":
					var variant10 = variant11.val;
					switch (variant10.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant9 = variant10.val;
							if (variant9 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant9, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant10.tag)}\` (received \`${variant10}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline50.fnName = "wasi:filesystem/types@0.3.0#setTimesAt";
		let _trampoline51 = async function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var flags3 = { symlinkFollow: !!(arg1 & 1) };
			var ptr4 = arg2 >>> 0 >>> 0;
			var len4 = arg3 >>> 0;
			var buffer4 = memory0.buffer;
			if (ptr4 + len4 * 1 > buffer4.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result4 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer4, ptr4, len4));
			var handle6 = arg4;
			var rep7 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle6).rep;
			var rsc5 = captureTable2.get(rep7);
			if (!rsc5) {
				rsc5 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc5, symbolRscHandle, {
					writable: !0,
					value: handle6
				});
				Object.defineProperty(rsc5, symbolRscRep, {
					writable: !0,
					value: rep7
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc5);
			var ptr8 = arg5 >>> 0 >>> 0;
			var len8 = arg6 >>> 0;
			var buffer8 = memory0.buffer;
			if (ptr8 + len8 * 1 > buffer8.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result8 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer8, ptr8, len8));
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "linkAt",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet9 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.linkAt(flags3, result4, rsc5, result8);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet9 == "object" && hostRet9 && (hostRet9.tag === "ok" || hostRet9.tag === "err") ? hostRet9 : {
					tag: "ok",
					val: hostRet9
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant13 = ret;
			switch (variant13.tag) {
				case "ok":
					variant13.val;
					break;
				case "err":
					var variant12 = variant13.val;
					switch (variant12.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant11 = variant12.val;
							if (variant11 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant11, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant12.tag)}\` (received \`${variant12}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline51.fnName = "wasi:filesystem/types@0.3.0#linkAt";
		let _trampoline52 = async function(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var flags3 = { symlinkFollow: !!(arg1 & 1) };
			var ptr4 = arg2 >>> 0 >>> 0;
			var len4 = arg3 >>> 0;
			var buffer4 = memory0.buffer;
			if (ptr4 + len4 * 1 > buffer4.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result4 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer4, ptr4, len4));
			var flags5 = {
				create: !!(arg4 & 1),
				directory: !!(arg4 & 2),
				exclusive: !!(arg4 & 4),
				truncate: !!(arg4 & 8)
			};
			var flags6 = {
				read: !!(arg5 & 1),
				write: !!(arg5 & 2),
				fileIntegritySync: !!(arg5 & 4),
				dataIntegritySync: !!(arg5 & 8),
				requestedWriteSync: !!(arg5 & 16),
				mutateDirectory: !!(arg5 & 32)
			};
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "openAt",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet7 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.openAt(flags3, result4, flags5, flags6);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet7 == "object" && hostRet7 && (hostRet7.tag === "ok" || hostRet7.tag === "err") ? hostRet7 : {
					tag: "ok",
					val: hostRet7
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant12 = ret;
			switch (variant12.tag) {
				case "ok": {
					let e = variant12.val;
					if (!(e instanceof Descriptor)) throw TypeError("Resource error: Not a valid \"Descriptor\" resource.");
					var handle8 = e[symbolRscHandle];
					if (!handle8) {
						let rep = (e[symbolRscRep] ?? ++captureCnt2) >>> 0;
						captureTable2.set(rep, e);
						handle8 = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable2, rep);
					}
					break;
				}
				case "err":
					var variant11 = variant12.val;
					switch (variant11.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant10 = variant11.val;
							if (variant10 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant10, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant11.tag)}\` (received \`${variant11}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline52.fnName = "wasi:filesystem/types@0.3.0#openAt";
		let _trampoline53 = async function(arg0, arg1, arg2, arg3) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var ptr3 = arg1 >>> 0 >>> 0;
			var len3 = arg2 >>> 0;
			var buffer3 = memory0.buffer;
			if (ptr3 + len3 * 1 > buffer3.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result3 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "readlinkAt",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet4 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.readlinkAt(result3);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet4 == "object" && hostRet4 && (hostRet4.tag === "ok" || hostRet4.tag === "err") ? hostRet4 : {
					tag: "ok",
					val: hostRet4
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant9 = ret;
			switch (variant9.tag) {
				case "ok": {
					let e = variant9.val;
					var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, e, realloc0Async, memory0);
					encodeRes.ptr;
					encodeRes.len;
					break;
				}
				case "err": {
					var variant8 = variant9.val;
					let variant8_0;
					switch (variant8.tag) {
						case "access":
							variant8_0 = 0;
							break;
						case "already":
							variant8_0 = 1;
							break;
						case "bad-descriptor":
							variant8_0 = 2;
							break;
						case "busy":
							variant8_0 = 3;
							break;
						case "deadlock":
							variant8_0 = 4;
							break;
						case "quota":
							variant8_0 = 5;
							break;
						case "exist":
							variant8_0 = 6;
							break;
						case "file-too-large":
							variant8_0 = 7;
							break;
						case "illegal-byte-sequence":
							variant8_0 = 8;
							break;
						case "in-progress":
							variant8_0 = 9;
							break;
						case "interrupted":
							variant8_0 = 10;
							break;
						case "invalid":
							variant8_0 = 11;
							break;
						case "io":
							variant8_0 = 12;
							break;
						case "is-directory":
							variant8_0 = 13;
							break;
						case "loop":
							variant8_0 = 14;
							break;
						case "too-many-links":
							variant8_0 = 15;
							break;
						case "message-size":
							variant8_0 = 16;
							break;
						case "name-too-long":
							variant8_0 = 17;
							break;
						case "no-device":
							variant8_0 = 18;
							break;
						case "no-entry":
							variant8_0 = 19;
							break;
						case "no-lock":
							variant8_0 = 20;
							break;
						case "insufficient-memory":
							variant8_0 = 21;
							break;
						case "insufficient-space":
							variant8_0 = 22;
							break;
						case "not-directory":
							variant8_0 = 23;
							break;
						case "not-empty":
							variant8_0 = 24;
							break;
						case "not-recoverable":
							variant8_0 = 25;
							break;
						case "unsupported":
							variant8_0 = 26;
							break;
						case "no-tty":
							variant8_0 = 27;
							break;
						case "no-such-device":
							variant8_0 = 28;
							break;
						case "overflow":
							variant8_0 = 29;
							break;
						case "not-permitted":
							variant8_0 = 30;
							break;
						case "pipe":
							variant8_0 = 31;
							break;
						case "read-only":
							variant8_0 = 32;
							break;
						case "invalid-seek":
							variant8_0 = 33;
							break;
						case "text-file-busy":
							variant8_0 = 34;
							break;
						case "cross-device":
							variant8_0 = 35;
							break;
						case "other":
							var variant7 = variant8.val;
							if (variant7 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant7, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							variant8_0 = 36;
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant8.tag)}\` (received \`${variant8}\`) specified for \`ErrorCode\``);
					}
					variant8_0 >>> 0;
					break;
				}
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline53.fnName = "wasi:filesystem/types@0.3.0#readlinkAt";
		let _trampoline54 = async function(arg0, arg1, arg2, arg3) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var ptr3 = arg1 >>> 0 >>> 0;
			var len3 = arg2 >>> 0;
			var buffer3 = memory0.buffer;
			if (ptr3 + len3 * 1 > buffer3.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result3 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "removeDirectoryAt",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet4 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.removeDirectoryAt(result3);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet4 == "object" && hostRet4 && (hostRet4.tag === "ok" || hostRet4.tag === "err") ? hostRet4 : {
					tag: "ok",
					val: hostRet4
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant8 = ret;
			switch (variant8.tag) {
				case "ok":
					variant8.val;
					break;
				case "err":
					var variant7 = variant8.val;
					switch (variant7.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant6 = variant7.val;
							if (variant6 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant6, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline54.fnName = "wasi:filesystem/types@0.3.0#removeDirectoryAt";
		let _trampoline55 = async function(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var ptr3 = arg1 >>> 0 >>> 0;
			var len3 = arg2 >>> 0;
			var buffer3 = memory0.buffer;
			if (ptr3 + len3 * 1 > buffer3.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result3 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
			var handle5 = arg3;
			var rep6 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle5).rep;
			var rsc4 = captureTable2.get(rep6);
			if (!rsc4) {
				rsc4 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc4, symbolRscHandle, {
					writable: !0,
					value: handle5
				});
				Object.defineProperty(rsc4, symbolRscRep, {
					writable: !0,
					value: rep6
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc4);
			var ptr7 = arg4 >>> 0 >>> 0;
			var len7 = arg5 >>> 0;
			var buffer7 = memory0.buffer;
			if (ptr7 + len7 * 1 > buffer7.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result7 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer7, ptr7, len7));
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "renameAt",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet8 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.renameAt(result3, rsc4, result7);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet8 == "object" && hostRet8 && (hostRet8.tag === "ok" || hostRet8.tag === "err") ? hostRet8 : {
					tag: "ok",
					val: hostRet8
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant12 = ret;
			switch (variant12.tag) {
				case "ok":
					variant12.val;
					break;
				case "err":
					var variant11 = variant12.val;
					switch (variant11.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant10 = variant11.val;
							if (variant10 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant10, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant11.tag)}\` (received \`${variant11}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline55.fnName = "wasi:filesystem/types@0.3.0#renameAt";
		let _trampoline56 = async function(arg0, arg1, arg2, arg3, arg4, arg5) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var ptr3 = arg1 >>> 0 >>> 0;
			var len3 = arg2 >>> 0;
			var buffer3 = memory0.buffer;
			if (ptr3 + len3 * 1 > buffer3.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result3 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
			var ptr4 = arg3 >>> 0 >>> 0;
			var len4 = arg4 >>> 0;
			var buffer4 = memory0.buffer;
			if (ptr4 + len4 * 1 > buffer4.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result4 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer4, ptr4, len4));
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "symlinkAt",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet5 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.symlinkAt(result3, result4);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet5 == "object" && hostRet5 && (hostRet5.tag === "ok" || hostRet5.tag === "err") ? hostRet5 : {
					tag: "ok",
					val: hostRet5
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant9 = ret;
			switch (variant9.tag) {
				case "ok":
					variant9.val;
					break;
				case "err":
					var variant8 = variant9.val;
					switch (variant8.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant7 = variant8.val;
							if (variant7 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant7, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant8.tag)}\` (received \`${variant8}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline56.fnName = "wasi:filesystem/types@0.3.0#symlinkAt";
		let _trampoline57 = async function(arg0, arg1, arg2, arg3) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var ptr3 = arg1 >>> 0 >>> 0;
			var len3 = arg2 >>> 0;
			var buffer3 = memory0.buffer;
			if (ptr3 + len3 * 1 > buffer3.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result3 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer3, ptr3, len3));
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "unlinkFileAt",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet4 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.unlinkFileAt(result3);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet4 == "object" && hostRet4 && (hostRet4.tag === "ok" || hostRet4.tag === "err") ? hostRet4 : {
					tag: "ok",
					val: hostRet4
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant8 = ret;
			switch (variant8.tag) {
				case "ok":
					variant8.val;
					break;
				case "err":
					var variant7 = variant8.val;
					switch (variant7.tag) {
						case "access": break;
						case "already": break;
						case "bad-descriptor": break;
						case "busy": break;
						case "deadlock": break;
						case "quota": break;
						case "exist": break;
						case "file-too-large": break;
						case "illegal-byte-sequence": break;
						case "in-progress": break;
						case "interrupted": break;
						case "invalid": break;
						case "io": break;
						case "is-directory": break;
						case "loop": break;
						case "too-many-links": break;
						case "message-size": break;
						case "name-too-long": break;
						case "no-device": break;
						case "no-entry": break;
						case "no-lock": break;
						case "insufficient-memory": break;
						case "insufficient-space": break;
						case "not-directory": break;
						case "not-empty": break;
						case "not-recoverable": break;
						case "unsupported": break;
						case "no-tty": break;
						case "no-such-device": break;
						case "overflow": break;
						case "not-permitted": break;
						case "pipe": break;
						case "read-only": break;
						case "invalid-seek": break;
						case "text-file-busy": break;
						case "cross-device": break;
						case "other":
							var variant6 = variant7.val;
							if (variant6 != null) {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant6, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
							}
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`ErrorCode\``);
					}
					break;
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline57.fnName = "wasi:filesystem/types@0.3.0#unlinkFileAt";
		let _trampoline58 = async function(arg0, arg1) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "metadataHash",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet3 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.metadataHash();
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet3 == "object" && hostRet3 && (hostRet3.tag === "ok" || hostRet3.tag === "err") ? hostRet3 : {
					tag: "ok",
					val: hostRet3
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant8 = ret;
			switch (variant8.tag) {
				case "ok":
					var { lower: v4_0, upper: v4_1 } = variant8.val;
					toUint64(_jcoStrictNumericContext, v4_0);
					toUint64(_jcoStrictNumericContext, v4_1);
					break;
				case "err": {
					var variant7 = variant8.val;
					let variant7_0;
					let variant7_1;
					switch (variant7.tag) {
						case "access":
							variant7_0 = 0;
							variant7_1 = 0;
							break;
						case "already":
							variant7_0 = 1;
							variant7_1 = 0;
							break;
						case "bad-descriptor":
							variant7_0 = 2;
							variant7_1 = 0;
							break;
						case "busy":
							variant7_0 = 3;
							variant7_1 = 0;
							break;
						case "deadlock":
							variant7_0 = 4;
							variant7_1 = 0;
							break;
						case "quota":
							variant7_0 = 5;
							variant7_1 = 0;
							break;
						case "exist":
							variant7_0 = 6;
							variant7_1 = 0;
							break;
						case "file-too-large":
							variant7_0 = 7;
							variant7_1 = 0;
							break;
						case "illegal-byte-sequence":
							variant7_0 = 8;
							variant7_1 = 0;
							break;
						case "in-progress":
							variant7_0 = 9;
							variant7_1 = 0;
							break;
						case "interrupted":
							variant7_0 = 10;
							variant7_1 = 0;
							break;
						case "invalid":
							variant7_0 = 11;
							variant7_1 = 0;
							break;
						case "io":
							variant7_0 = 12;
							variant7_1 = 0;
							break;
						case "is-directory":
							variant7_0 = 13;
							variant7_1 = 0;
							break;
						case "loop":
							variant7_0 = 14;
							variant7_1 = 0;
							break;
						case "too-many-links":
							variant7_0 = 15;
							variant7_1 = 0;
							break;
						case "message-size":
							variant7_0 = 16;
							variant7_1 = 0;
							break;
						case "name-too-long":
							variant7_0 = 17;
							variant7_1 = 0;
							break;
						case "no-device":
							variant7_0 = 18;
							variant7_1 = 0;
							break;
						case "no-entry":
							variant7_0 = 19;
							variant7_1 = 0;
							break;
						case "no-lock":
							variant7_0 = 20;
							variant7_1 = 0;
							break;
						case "insufficient-memory":
							variant7_0 = 21;
							variant7_1 = 0;
							break;
						case "insufficient-space":
							variant7_0 = 22;
							variant7_1 = 0;
							break;
						case "not-directory":
							variant7_0 = 23;
							variant7_1 = 0;
							break;
						case "not-empty":
							variant7_0 = 24;
							variant7_1 = 0;
							break;
						case "not-recoverable":
							variant7_0 = 25;
							variant7_1 = 0;
							break;
						case "unsupported":
							variant7_0 = 26;
							variant7_1 = 0;
							break;
						case "no-tty":
							variant7_0 = 27;
							variant7_1 = 0;
							break;
						case "no-such-device":
							variant7_0 = 28;
							variant7_1 = 0;
							break;
						case "overflow":
							variant7_0 = 29;
							variant7_1 = 0;
							break;
						case "not-permitted":
							variant7_0 = 30;
							variant7_1 = 0;
							break;
						case "pipe":
							variant7_0 = 31;
							variant7_1 = 0;
							break;
						case "read-only":
							variant7_0 = 32;
							variant7_1 = 0;
							break;
						case "invalid-seek":
							variant7_0 = 33;
							variant7_1 = 0;
							break;
						case "text-file-busy":
							variant7_0 = 34;
							variant7_1 = 0;
							break;
						case "cross-device":
							variant7_0 = 35;
							variant7_1 = 0;
							break;
						case "other": {
							var variant6 = variant7.val;
							let variant6_0;
							if (variant6 == null) variant6_0 = 0;
							else {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant6, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
								variant6_0 = 1;
							}
							variant7_0 = 36;
							variant7_1 = variant6_0;
							break;
						}
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant7.tag)}\` (received \`${variant7}\`) specified for \`ErrorCode\``);
					}
					BigInt(variant7_0);
					BigInt(variant7_1);
					break;
				}
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline58.fnName = "wasi:filesystem/types@0.3.0#metadataHash";
		let _trampoline59 = async function(arg0, arg1, arg2, arg3, arg4) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable2, handle1).rep;
			var rsc0 = captureTable2.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(Descriptor.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var flags3 = { symlinkFollow: !!(arg1 & 1) };
			var ptr4 = arg2 >>> 0 >>> 0;
			var len4 = arg3 >>> 0;
			var buffer4 = memory0.buffer;
			if (ptr4 + len4 * 1 > buffer4.byteLength) throw new WebAssemblyRuntimeError("string pointer/length out of bounds of memory");
			var result4 = _decodeUtf8(WebAssemblyRuntimeError, TEXT_DECODER_UTF8, new Uint8Array(buffer4, ptr4, len4));
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !0,
					entryFnName: "metadataHashAt",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			if (!await task.enter({ isHost: !0 })) throw task.isErrored() ?? Error("failed to enter task");
			let ret;
			try {
				let hostRet5 = await _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => {
						let hostRet = rsc0.metadataHashAt(flags3, result4);
						subtask?.setHostPendingResult(hostRet);
						return hostRet;
					}, 0)
				});
				ret = typeof hostRet5 == "object" && hostRet5 && (hostRet5.tag === "ok" || hostRet5.tag === "err") ? hostRet5 : {
					tag: "ok",
					val: hostRet5
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant10 = ret;
			switch (variant10.tag) {
				case "ok":
					var { lower: v6_0, upper: v6_1 } = variant10.val;
					toUint64(_jcoStrictNumericContext, v6_0);
					toUint64(_jcoStrictNumericContext, v6_1);
					break;
				case "err": {
					var variant9 = variant10.val;
					let variant9_0;
					let variant9_1;
					switch (variant9.tag) {
						case "access":
							variant9_0 = 0;
							variant9_1 = 0;
							break;
						case "already":
							variant9_0 = 1;
							variant9_1 = 0;
							break;
						case "bad-descriptor":
							variant9_0 = 2;
							variant9_1 = 0;
							break;
						case "busy":
							variant9_0 = 3;
							variant9_1 = 0;
							break;
						case "deadlock":
							variant9_0 = 4;
							variant9_1 = 0;
							break;
						case "quota":
							variant9_0 = 5;
							variant9_1 = 0;
							break;
						case "exist":
							variant9_0 = 6;
							variant9_1 = 0;
							break;
						case "file-too-large":
							variant9_0 = 7;
							variant9_1 = 0;
							break;
						case "illegal-byte-sequence":
							variant9_0 = 8;
							variant9_1 = 0;
							break;
						case "in-progress":
							variant9_0 = 9;
							variant9_1 = 0;
							break;
						case "interrupted":
							variant9_0 = 10;
							variant9_1 = 0;
							break;
						case "invalid":
							variant9_0 = 11;
							variant9_1 = 0;
							break;
						case "io":
							variant9_0 = 12;
							variant9_1 = 0;
							break;
						case "is-directory":
							variant9_0 = 13;
							variant9_1 = 0;
							break;
						case "loop":
							variant9_0 = 14;
							variant9_1 = 0;
							break;
						case "too-many-links":
							variant9_0 = 15;
							variant9_1 = 0;
							break;
						case "message-size":
							variant9_0 = 16;
							variant9_1 = 0;
							break;
						case "name-too-long":
							variant9_0 = 17;
							variant9_1 = 0;
							break;
						case "no-device":
							variant9_0 = 18;
							variant9_1 = 0;
							break;
						case "no-entry":
							variant9_0 = 19;
							variant9_1 = 0;
							break;
						case "no-lock":
							variant9_0 = 20;
							variant9_1 = 0;
							break;
						case "insufficient-memory":
							variant9_0 = 21;
							variant9_1 = 0;
							break;
						case "insufficient-space":
							variant9_0 = 22;
							variant9_1 = 0;
							break;
						case "not-directory":
							variant9_0 = 23;
							variant9_1 = 0;
							break;
						case "not-empty":
							variant9_0 = 24;
							variant9_1 = 0;
							break;
						case "not-recoverable":
							variant9_0 = 25;
							variant9_1 = 0;
							break;
						case "unsupported":
							variant9_0 = 26;
							variant9_1 = 0;
							break;
						case "no-tty":
							variant9_0 = 27;
							variant9_1 = 0;
							break;
						case "no-such-device":
							variant9_0 = 28;
							variant9_1 = 0;
							break;
						case "overflow":
							variant9_0 = 29;
							variant9_1 = 0;
							break;
						case "not-permitted":
							variant9_0 = 30;
							variant9_1 = 0;
							break;
						case "pipe":
							variant9_0 = 31;
							variant9_1 = 0;
							break;
						case "read-only":
							variant9_0 = 32;
							variant9_1 = 0;
							break;
						case "invalid-seek":
							variant9_0 = 33;
							variant9_1 = 0;
							break;
						case "text-file-busy":
							variant9_0 = 34;
							variant9_1 = 0;
							break;
						case "cross-device":
							variant9_0 = 35;
							variant9_1 = 0;
							break;
						case "other": {
							var variant8 = variant9.val;
							let variant8_0;
							if (variant8 == null) variant8_0 = 0;
							else {
								var encodeRes = await _utf8AllocateAndEncodeAsync(TEXT_ENCODER_UTF8, variant8, realloc0Async, memory0);
								encodeRes.ptr;
								encodeRes.len;
								variant8_0 = 1;
							}
							variant9_0 = 36;
							variant9_1 = variant8_0;
							break;
						}
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant9.tag)}\` (received \`${variant9}\`) specified for \`ErrorCode\``);
					}
					BigInt(variant9_0);
					BigInt(variant9_1);
					break;
				}
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
			return ret;
		};
		_trampoline59.fnName = "wasi:filesystem/types@0.3.0#metadataHashAt";
		let handleTable0 = [T_FLAG, 0];
		handleTable0._createdReps = new Set();
		handleTable0._componentIdx = 0;
		handleTable0._resourceKind = "host-defined resource";
		handleTable0._resourcePeers = handleTable2._resourcePeers ??= [handleTable2];
		handleTable0._resourcePeers.push(handleTable0);
		let captureTable0 = new Map();
		let captureCnt0 = 0;
		STORE_TRAP.resourceTables.push({
			handles: handleTable0,
			captures: captureTable0
		});
		HANDLE_TABLES[0] = handleTable0;
		let _trampoline62 = function(arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getTerminalStdin",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getTerminalStdin(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			var variant1 = ret;
			if (variant1 == null) dataView(_jcoDataViewCacheContext, memory0).setInt8((arg0 >>> 0) + 0, 0, !0);
			else {
				let e = variant1;
				dataView(_jcoDataViewCacheContext, memory0).setInt8((arg0 >>> 0) + 0, 1, !0);
				if (!(e instanceof TerminalInput)) throw TypeError("Resource error: Not a valid \"TerminalInput\" resource.");
				var handle0 = e[symbolRscHandle];
				if (!handle0) {
					let rep = (e[symbolRscRep] ?? ++captureCnt0) >>> 0;
					captureTable0.set(rep, e);
					handle0 = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable0, rep);
				}
				dataView(_jcoDataViewCacheContext, memory0).setInt32((arg0 >>> 0) + 4, handle0, !0);
			}
			task.resolve([ret]);
			task.exit();
		};
		_trampoline62.fnName = "wasi:cli/terminal-stdin@0.3.0#getTerminalStdin";
		let handleTable1 = [T_FLAG, 0];
		handleTable1._createdReps = new Set();
		handleTable1._componentIdx = 0;
		handleTable1._resourceKind = "host-defined resource";
		handleTable1._resourcePeers = handleTable0._resourcePeers ??= [handleTable0];
		handleTable1._resourcePeers.push(handleTable1);
		let captureTable1 = new Map();
		let captureCnt1 = 0;
		STORE_TRAP.resourceTables.push({
			handles: handleTable1,
			captures: captureTable1
		});
		HANDLE_TABLES[1] = handleTable1;
		let _trampoline63 = function(arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getTerminalStdout",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getTerminalStdout(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			var variant1 = ret;
			if (variant1 == null) dataView(_jcoDataViewCacheContext, memory0).setInt8((arg0 >>> 0) + 0, 0, !0);
			else {
				let e = variant1;
				dataView(_jcoDataViewCacheContext, memory0).setInt8((arg0 >>> 0) + 0, 1, !0);
				if (!(e instanceof TerminalOutput)) throw TypeError("Resource error: Not a valid \"TerminalOutput\" resource.");
				var handle0 = e[symbolRscHandle];
				if (!handle0) {
					let rep = (e[symbolRscRep] ?? ++captureCnt1) >>> 0;
					captureTable1.set(rep, e);
					handle0 = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable1, rep);
				}
				dataView(_jcoDataViewCacheContext, memory0).setInt32((arg0 >>> 0) + 4, handle0, !0);
			}
			task.resolve([ret]);
			task.exit();
		};
		_trampoline63.fnName = "wasi:cli/terminal-stdout@0.3.0#getTerminalStdout";
		let _trampoline64 = function(arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getTerminalStderr",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getTerminalStderr(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			var variant1 = ret;
			if (variant1 == null) dataView(_jcoDataViewCacheContext, memory0).setInt8((arg0 >>> 0) + 0, 0, !0);
			else {
				let e = variant1;
				dataView(_jcoDataViewCacheContext, memory0).setInt8((arg0 >>> 0) + 0, 1, !0);
				if (!(e instanceof TerminalOutput)) throw TypeError("Resource error: Not a valid \"TerminalOutput\" resource.");
				var handle0 = e[symbolRscHandle];
				if (!handle0) {
					let rep = (e[symbolRscRep] ?? ++captureCnt1) >>> 0;
					captureTable1.set(rep, e);
					handle0 = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable1, rep);
				}
				dataView(_jcoDataViewCacheContext, memory0).setInt32((arg0 >>> 0) + 4, handle0, !0);
			}
			task.resolve([ret]);
			task.exit();
		};
		_trampoline64.fnName = "wasi:cli/terminal-stderr@0.3.0#getTerminalStderr";
		let _trampoline65 = function(arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "now$1",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => now$1(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			var { seconds: v0_0, nanoseconds: v0_1 } = ret;
			dataView(_jcoDataViewCacheContext, memory0).setBigInt64((arg0 >>> 0) + 0, toInt64(_jcoStrictNumericContext, v0_0), !0);
			dataView(_jcoDataViewCacheContext, memory0).setInt32((arg0 >>> 0) + 8, toUint32(_jcoStrictNumericContext, v0_1), !0);
			task.resolve([ret]);
			task.exit();
		};
		_trampoline65.fnName = "wasi:clocks/system-clock@0.3.0#now$1";
		let _trampoline66 = function(arg0) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getDirectories",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getDirectories(), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			var vec3 = ret;
			var len3 = vec3.length;
			var result3 = realloc0(0, 0, 4, len3 * 12);
			result3 >>>= 0;
			if (result3 % 4 != 0) throw new WebAssemblyRuntimeError("realloc return: result not aligned");
			{
				let remaining = memory0.buffer.byteLength - result3;
				if (remaining < 0 || len3 > Math.floor(remaining / 12)) throw new WebAssemblyRuntimeError("realloc return: beyond end of memory");
			}
			if (result3 < 0 || len3 < 0 || len3 > 22369621 || result3 > memory0.buffer.byteLength || len3 > Math.floor((memory0.buffer.byteLength - result3) / 12)) throw new WebAssemblyRuntimeError("wasm trap: out of bounds memory access");
			for (let i = 0; i < len3; i++) {
				let e = vec3[i];
				let base = result3 + i * 12;
				var [tuple0_0, tuple0_1] = e;
				if (!(tuple0_0 instanceof Descriptor)) throw TypeError("Resource error: Not a valid \"Descriptor\" resource.");
				var handle1 = tuple0_0[symbolRscHandle];
				if (!handle1) {
					let rep = (tuple0_0[symbolRscRep] ?? ++captureCnt2) >>> 0;
					captureTable2.set(rep, tuple0_0);
					handle1 = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable2, rep);
				}
				dataView(_jcoDataViewCacheContext, memory0).setInt32(base + 0, handle1, !0);
				var encodeRes = _utf8AllocateAndEncode(TEXT_ENCODER_UTF8, tuple0_1, realloc0, memory0);
				var ptr2 = encodeRes.ptr;
				var len2 = encodeRes.len;
				dataView(_jcoDataViewCacheContext, memory0).setUint32(base + 8, len2, !0);
				dataView(_jcoDataViewCacheContext, memory0).setUint32(base + 4, ptr2, !0);
			}
			dataView(_jcoDataViewCacheContext, memory0).setUint32((arg0 >>> 0) + 4, len3, !0);
			dataView(_jcoDataViewCacheContext, memory0).setUint32((arg0 >>> 0) + 0, result3, !0);
			task.resolve([ret]);
			task.exit();
		};
		_trampoline66.fnName = "wasi:filesystem/preopens@0.3.0#getDirectories";
		let handleTable3 = [T_FLAG, 0];
		handleTable3._createdReps = new Set();
		handleTable3._componentIdx = 0;
		handleTable3._resourceKind = "host-defined resource";
		handleTable3._resourcePeers = handleTable0._resourcePeers ??= [handleTable0];
		handleTable3._resourcePeers.push(handleTable3);
		let captureTable3 = new Map();
		let captureCnt3 = 0;
		STORE_TRAP.resourceTables.push({
			handles: handleTable3,
			captures: captureTable3
		});
		HANDLE_TABLES[3] = handleTable3;
		let _trampoline67 = function(arg0, arg1, arg2, arg3) {
			var handle1 = arg0;
			var rep2 = rscTableGet(_jcoResourceTableGetContext, handleTable4, handle1).rep;
			var rsc0 = captureTable4.get(rep2);
			if (!rsc0) {
				rsc0 = Object.create(OutputStream.prototype);
				Object.defineProperty(rsc0, symbolRscHandle, {
					writable: !0,
					value: handle1
				});
				Object.defineProperty(rsc0, symbolRscRep, {
					writable: !0,
					value: rep2
				});
			}
			_jcoCurrentBorrowContext.borrows.push(rsc0);
			var ptr3 = arg1 >>> 0 >>> 0;
			var len3 = arg2;
			if (ptr3 < 0 || len3 < 0 || len3 > 268435455 || ptr3 > memory0.buffer.byteLength || len3 > Math.floor((memory0.buffer.byteLength - ptr3) / 1)) throw new WebAssemblyRuntimeError("wasm trap: out of bounds memory access");
			if (ptr3 % 1 != 0) throw TypeError(`list pointer [${ptr3}] is not aligned to 1`);
			var result3 = new Uint8Array(memory0.buffer, ptr3, len3).slice();
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "blockingWriteAndFlush",
					callbackFnName: null,
					errHandling: "result-catch-handler",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				let hostRet4 = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => rsc0.blockingWriteAndFlush(result3), 0)
				});
				ret = typeof hostRet4 == "object" && hostRet4 && (hostRet4.tag === "ok" || hostRet4.tag === "err") ? hostRet4 : {
					tag: "ok",
					val: hostRet4
				};
			} catch (e) {
				if (getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(e)) throw e;
				ret = {
					tag: "err",
					val: getErrorPayload(hasOwnProperty, e)
				};
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			for (let entry of _jcoCurrentBorrowContext.borrows) {
				let rsc = entry.rsc ?? entry;
				entry.drop && rsc[symbolRscHandle] && entry.drop(rsc[symbolRscHandle]);
				rsc[symbolRscHandle] = void 0;
			}
			_jcoCurrentBorrowContext.borrows = [];
			var variant7 = ret;
			switch (variant7.tag) {
				case "ok":
					variant7.val;
					dataView(_jcoDataViewCacheContext, memory0).setInt8((arg3 >>> 0) + 0, 0, !0);
					break;
				case "err": {
					let e = variant7.val;
					dataView(_jcoDataViewCacheContext, memory0).setInt8((arg3 >>> 0) + 0, 1, !0);
					var variant6 = e;
					switch (variant6.tag) {
						case "last-operation-failed": {
							let e = variant6.val;
							dataView(_jcoDataViewCacheContext, memory0).setInt8((arg3 >>> 0) + 4, 0, !0);
							if (!(e instanceof Error$1)) throw TypeError("Resource error: Not a valid \"Error\" resource.");
							var handle5 = e[symbolRscHandle];
							if (!handle5) {
								let rep = (e[symbolRscRep] ?? ++captureCnt3) >>> 0;
								captureTable3.set(rep, e);
								handle5 = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable3, rep);
							}
							dataView(_jcoDataViewCacheContext, memory0).setInt32((arg3 >>> 0) + 8, handle5, !0);
							break;
						}
						case "closed":
							dataView(_jcoDataViewCacheContext, memory0).setInt8((arg3 >>> 0) + 4, 1, !0);
							break;
						default: throw TypeError(`invalid variant tag value \`${JSON.stringify(variant6.tag)}\` (received \`${variant6}\`) specified for \`StreamError\``);
					}
					break;
				}
				default: throw TypeError("invalid variant specified for result");
			}
			task.resolve([ret]);
			task.exit();
		};
		_trampoline67.fnName = "wasi:io/streams@0.2.12#blockingWriteAndFlush";
		let _trampoline68 = function(arg0, arg1) {
			let parentTask;
			let task;
			let threadID;
			let subtask;
			let createTask = () => {
				({task, threadID} = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: -1,
					isAsync: !1,
					entryFnName: "getRandomBytes",
					callbackFnName: null,
					errHandling: "none",
					callingWasmExport: !1
				}));
			};
			taskCreation: {
				parentTask = getCurrentTask(_jcoTaskLookupContext, 0, _getGlobalCurrentThreadMeta(CURRENT_TASK_META, 0)?.taskID)?.task;
				if (!parentTask) {
					createTask();
					break taskCreation;
				}
				createTask();
				subtask = parentTask.getLatestSubtask();
				if (!subtask) throw Error(`Missing subtask (in parent task [${parentTask.id()}]) for host import, has the import been lowered? (ensure asyncImports are set properly)`);
				task.setParentSubtask(subtask);
			}
			task.enterSync();
			let ret;
			try {
				ret = _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: task.componentIdx(),
					taskID: task.id(),
					threadID,
					fn: () => _trackHostOperation(_jcoComponentHostOperationContext, () => getRandomBytes(BigInt.asUintN(64, BigInt(arg0))), 0)
				});
			} catch (err) {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
				task.setErrored(err);
				task.reject(err);
				task.exit();
				throw err;
			}
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			var val0 = ret;
			var len0 = Array.isArray(val0) ? val0.length : val0.byteLength;
			var ptr0 = realloc1(0, 0, 1, len0 * 1);
			ptr0 >>>= 0;
			{
				let remaining = memory0.buffer.byteLength - ptr0;
				if (remaining < 0 || len0 > remaining) throw new WebAssemblyRuntimeError("realloc return: beyond end of memory");
			}
			let valData0;
			let valLenBytes0 = len0 * 1;
			if (Array.isArray(val0)) {
				let offset = 0;
				let dv0 = new DataView(memory0.buffer);
				for (let v of val0) {
					_requireValidNumericPrimitive("u8", v);
					dv0.setUint8(ptr0 + offset, v, !0);
					offset += 1;
				}
			} else {
				valData0 = new Uint8Array(val0.buffer || val0, val0.byteOffset, valLenBytes0);
				new Uint8Array(memory0.buffer, ptr0, valLenBytes0).set(valData0);
			}
			dataView(_jcoDataViewCacheContext, memory0).setUint32((arg1 >>> 0) + 4, len0, !0);
			dataView(_jcoDataViewCacheContext, memory0).setUint32((arg1 >>> 0) + 0, ptr0, !0);
			task.resolve([ret]);
			task.exit();
		};
		_trampoline68.fnName = "wasi:random/random@0.2.12#getRandomBytes";
		let exports3;
		let exports3Hook0;
		async function run() {
			getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfTrapped();
			let { task } = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
				componentIdx: 0,
				isAsync: !0,
				isManualAsync: !0,
				preserveFutureResult: !1,
				entryFnName: "exports3Hook0",
				callbackFnName: null,
				errHandling: "throw-result-err",
				callingWasmExport: !0,
				stringEncoding: "utf8",
				indexOnEntry: !0
			});
			task.setCalleeIsAsync(!1);
			task.setFuncTypeIsAsync(!0);
			task.setReturnResultTypeIdx(4);
			if (!await task.enter()) throw task.isErrored() ?? Error("failed to enter task");
			try {
				getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).throwIfInterrupted();
			} catch (err) {
				task.setErrored(err);
				task.reject(err);
				task.exit({ skipExclusiveLockCheck: !0 });
				throw err;
			}
			let threadID = task.defaultThread().id();
			CURRENT_TASK_MAY_BLOCK.value = +!!task.mayBlock();
			task.setLiftMemory(null);
			let finishCompletion = async () => {
				let taskRes = await task.completionPromise();
				if (task.getErrHandling() === "throw-result-err") {
					if (typeof taskRes != "object") return taskRes;
					if (taskRes.tag === "err") throw new ComponentError(taskRes.val);
					taskRes.tag === "ok" && (taskRes = taskRes.val);
				}
				return taskRes;
			};
			let body = _withGlobalCurrentThreadMetaAsync(CURRENT_TASK_META, {
				taskID: task.id(),
				threadID,
				componentIdx: task.componentIdx(),
				fn: async () => {
					try {
						let ret;
						try {
							ret = await _withGlobalCurrentThreadMeta(CURRENT_TASK_META, {
								taskID: task.id(),
								threadID,
								componentIdx: task.componentIdx(),
								fn: () => exports3Hook0()
							});
						} catch (err) {
							typeof WebAssembly.Exception == "function" && err instanceof WebAssembly.Exception && (err = new WebAssemblyRuntimeError("wasm trap: uncaught exception propagated out of component", { cause: err }));
							getOrCreateAsyncState(_jcoComponentStateLookupContext, 0).markTrapped(err);
							task.setErrored(err);
							task.reject(err);
							task.exit();
							return task.completionPromise();
						}
						task.endInitialInvocation();
						let variant0;
						switch (ret) {
							case 0:
								variant0 = {
									tag: "ok",
									val: void 0
								};
								break;
							case 1:
								variant0 = {
									tag: "err",
									val: void 0
								};
								break;
							default: throw TypeError("invalid variant discriminant for expected");
						}
						let retCopy = variant0;
						task.resolve([retCopy]);
						task.exit();
						if (typeof retCopy == "object" && retCopy.tag === "err") throw new ComponentError(retCopy.val);
						return retCopy.val;
					} catch (err) {
						if (!task.isResolvedState()) {
							task.setErrored(err);
							task.reject(err);
						}
						task.isExited() || task.exit({ skipExclusiveLockCheck: !0 });
						throw err;
					}
				}
			});
			body.catch(() => {});
			return await Promise.race([body, finishCompletion()]);
		}
		let trampoline0 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 0,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline0.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatU64.bind(void 0, _jcoStrictNumericContext)],
			hasResultPointer: !1,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline0
		});
		let trampoline1 = streamNew.bind(null, _jcoStreamNewContext, {
			streamTableIdx: 0,
			callerComponentIdx: 0,
			elemMeta: {
				liftFn: _liftFlatU8,
				lowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
				payloadTypeName: "U8",
				isNone: !1,
				isNumeric: !0,
				isBorrowed: !1,
				isAsyncValue: !1,
				typedArray: Uint8Array,
				flatCount: 1,
				align32: 1,
				size32: 1
			}
		});
		let trampoline2 = streamDropReadable.bind(null, _jcoStreamDropReadContext, {
			streamTableIdx: 0,
			componentIdx: 0
		});
		let trampoline3 = futureDropReadable.bind(null, _jcoFutureDropReadContext, {
			futureTableIdx: 0,
			componentIdx: 0
		});
		function trampoline4(handle) {
			let handleEntry = rscTableRemove(_jcoResourceRemoveContext, handleTable0, handle);
			if (handleEntry.own) {
				let rsc = captureTable0.get(handleEntry.rep);
				if (rsc) {
					captureTable0.delete(handleEntry.rep);
					STORE_TRAP.disposed.add(rsc);
					rsc[symbolDispose] && rsc[symbolDispose]();
				} else TerminalInput[symbolCabiDispose] && TerminalInput[symbolCabiDispose](handleEntry.rep);
			}
		}
		function trampoline5(handle) {
			let handleEntry = rscTableRemove(_jcoResourceRemoveContext, handleTable1, handle);
			if (handleEntry.own) {
				let rsc = captureTable1.get(handleEntry.rep);
				if (rsc) {
					captureTable1.delete(handleEntry.rep);
					STORE_TRAP.disposed.add(rsc);
					rsc[symbolDispose] && rsc[symbolDispose]();
				} else TerminalOutput[symbolCabiDispose] && TerminalOutput[symbolCabiDispose](handleEntry.rep);
			}
		}
		function trampoline6(handle) {
			let handleEntry = rscTableRemove(_jcoResourceRemoveContext, handleTable2, handle);
			if (handleEntry.own) {
				let rsc = captureTable2.get(handleEntry.rep);
				if (rsc) {
					captureTable2.delete(handleEntry.rep);
					STORE_TRAP.disposed.add(rsc);
					rsc[symbolDispose] && rsc[symbolDispose]();
				} else Descriptor[symbolCabiDispose] && Descriptor[symbolCabiDispose](handleEntry.rep);
			}
		}
		let trampoline7 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, streamCancelRead.bind(null, _jcoStreamCancelReadContext, {
			streamTableIdx: 0,
			isAsync: !1,
			componentIdx: 0
		})));
		let trampoline8 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, streamCancelWrite.bind(null, _jcoStreamCancelWriteContext, {
			streamTableIdx: 0,
			isAsync: !1,
			componentIdx: 0
		})));
		let trampoline9 = streamDropWritable.bind(null, _jcoStreamDropWriteContext, {
			streamTableIdx: 0,
			componentIdx: 0
		});
		let trampoline10 = futureDropReadable.bind(null, _jcoFutureDropReadContext, {
			futureTableIdx: 1,
			componentIdx: 0
		});
		let trampoline11 = streamDropReadable.bind(null, _jcoStreamDropReadContext, {
			streamTableIdx: 1,
			componentIdx: 0
		});
		let trampoline12Cancel = subtaskCancel.bind(null, _jcoSubtaskCancelContext, 0, !1);
		let trampoline12 = _conditionalSuspending1I32ToI32(_jcoConditionalSuspendingContext, _guardTrap(_jcoComponentRecordTrapContext, 0, trampoline12Cancel, !0), _suspendingImport(_jcoSuspendingImportContext, 0, (subtaskRep) => trampoline12Cancel(subtaskRep, !0)));
		let trampoline13 = subtaskDrop.bind(null, _jcoSubtaskDropContext, 0);
		let trampoline14 = waitableSetNew.bind(null, _jcoWaitableSetNewContext, 0);
		let trampoline15 = waitableJoin.bind(null, _jcoWaitableJoinContext, 0);
		let trampoline16 = waitableSetDrop.bind(null, _jcoWaitableSetDropContext, 0);
		let trampoline17 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 17,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline17.manuallyAsync,
			paramLiftFns: [_liftFlatResult(_jcoLiftVariantContext, {
				caseMetas: [[
					"ok",
					null,
					0,
					0,
					0,
					[]
				], [
					"err",
					null,
					0,
					0,
					0,
					[]
				]],
				variantSize32: 1,
				variantAlign32: 1,
				variantPayloadOffset32: 1,
				variantFlatCount: 1,
				variantPayloadFlatTypes: []
			})],
			resultLowerFns: [],
			hasResultPointer: !1,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline17
		});
		let trampoline18 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 18,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline18.manuallyAsync,
			paramLiftFns: [_liftFlatU8],
			resultLowerFns: [],
			hasResultPointer: !1,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline18
		});
		let trampoline19 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 19,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline19.manuallyAsync,
			paramLiftFns: [_liftFlatStream(_jcoLiftStreamContext, {
				streamTableIdx: 0,
				componentIdx: 0
			})],
			resultLowerFns: [_lowerFlatFuture(_jcoLowerFutureContext, {
				futureTableIdx: 0,
				futureNestingLevel: 0,
				componentIdx: 0,
				elemMeta: {
					liftFn: _liftFlatResult(_jcoLiftVariantContext, {
						caseMetas: [[
							"ok",
							null,
							0,
							0,
							0,
							[]
						], [
							"err",
							_liftFlatEnum(_jcoLiftVariantContext, {
								caseMetas: [
									[
										"io",
										null,
										1,
										1,
										1
									],
									[
										"illegal-byte-sequence",
										null,
										1,
										1,
										1
									],
									[
										"pipe",
										null,
										1,
										1,
										1
									]
								],
								variantSize32: 1,
								variantAlign32: 1,
								variantPayloadOffset32: 1,
								variantFlatCount: 1
							}),
							1,
							1,
							1,
							["i32"]
						]],
						variantSize32: 2,
						variantAlign32: 1,
						variantPayloadOffset32: 1,
						variantFlatCount: 2,
						variantPayloadFlatTypes: ["i32"]
					}),
					lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
						caseMetas: [[
							"ok",
							null,
							2,
							1,
							1
						], [
							"err",
							_lowerFlatEnum(_jcoStrictNumericContext, {
								caseMetas: [
									[
										"io",
										null,
										1,
										1,
										1
									],
									[
										"illegal-byte-sequence",
										null,
										1,
										1,
										1
									],
									[
										"pipe",
										null,
										1,
										1,
										1
									]
								],
								variantSize32: 1,
								variantAlign32: 1,
								variantPayloadOffset32: 1,
								variantFlatCount: 1
							}),
							2,
							1,
							1
						]],
						variantSize32: 2,
						variantAlign32: 1,
						variantPayloadOffset32: 1,
						variantFlatCount: 2
					}),
					payloadTypeName: "Result(TypeResultIndex(1))",
					isNone: !1,
					isNumeric: !1,
					isBorrowed: !1,
					isAsyncValue: !1,
					flatCount: 2,
					align32: 1,
					size32: 2
				}
			})],
			hasResultPointer: !1,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline19
		});
		let trampoline20 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 20,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline20.manuallyAsync,
			paramLiftFns: [_liftFlatStream(_jcoLiftStreamContext, {
				streamTableIdx: 0,
				componentIdx: 0
			})],
			resultLowerFns: [_lowerFlatFuture(_jcoLowerFutureContext, {
				futureTableIdx: 0,
				futureNestingLevel: 0,
				componentIdx: 0,
				elemMeta: {
					liftFn: _liftFlatResult(_jcoLiftVariantContext, {
						caseMetas: [[
							"ok",
							null,
							0,
							0,
							0,
							[]
						], [
							"err",
							_liftFlatEnum(_jcoLiftVariantContext, {
								caseMetas: [
									[
										"io",
										null,
										1,
										1,
										1
									],
									[
										"illegal-byte-sequence",
										null,
										1,
										1,
										1
									],
									[
										"pipe",
										null,
										1,
										1,
										1
									]
								],
								variantSize32: 1,
								variantAlign32: 1,
								variantPayloadOffset32: 1,
								variantFlatCount: 1
							}),
							1,
							1,
							1,
							["i32"]
						]],
						variantSize32: 2,
						variantAlign32: 1,
						variantPayloadOffset32: 1,
						variantFlatCount: 2,
						variantPayloadFlatTypes: ["i32"]
					}),
					lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
						caseMetas: [[
							"ok",
							null,
							2,
							1,
							1
						], [
							"err",
							_lowerFlatEnum(_jcoStrictNumericContext, {
								caseMetas: [
									[
										"io",
										null,
										1,
										1,
										1
									],
									[
										"illegal-byte-sequence",
										null,
										1,
										1,
										1
									],
									[
										"pipe",
										null,
										1,
										1,
										1
									]
								],
								variantSize32: 1,
								variantAlign32: 1,
								variantPayloadOffset32: 1,
								variantFlatCount: 1
							}),
							2,
							1,
							1
						]],
						variantSize32: 2,
						variantAlign32: 1,
						variantPayloadOffset32: 1,
						variantFlatCount: 2
					}),
					payloadTypeName: "Result(TypeResultIndex(1))",
					isNone: !1,
					isNumeric: !1,
					isBorrowed: !1,
					isAsyncValue: !1,
					flatCount: 2,
					align32: 1,
					size32: 2
				}
			})],
			hasResultPointer: !1,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline20
		});
		let trampoline21 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 21,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline21.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatU64.bind(void 0, _jcoStrictNumericContext)],
			hasResultPointer: !1,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline21
		});
		let trampoline22 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 22,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline22.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatU64.bind(void 0, _jcoStrictNumericContext)],
			hasResultPointer: !1,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline22
		});
		let trampoline23 = _suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 23,
			componentIdx: 0,
			isAsync: !0,
			isManualAsync: _trampoline23.manuallyAsync,
			paramLiftFns: [_liftFlatU64],
			resultLowerFns: [],
			hasResultPointer: !1,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline23
		}), !0, !1, !1);
		let trampoline24 = _suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 24,
			componentIdx: 0,
			isAsync: !0,
			isManualAsync: _trampoline24.manuallyAsync,
			paramLiftFns: [_liftFlatU64],
			resultLowerFns: [],
			hasResultPointer: !1,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline24
		}), !0, !1, !1);
		let trampoline25 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 25,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline25.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatU64.bind(void 0, _jcoStrictNumericContext)],
			hasResultPointer: !1,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline25
		});
		let trampoline26 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 26,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline26.manuallyAsync,
			paramLiftFns: [
				_liftFlatBorrow.bind(null, 2),
				_liftFlatStream(_jcoLiftStreamContext, {
					streamTableIdx: 0,
					componentIdx: 0
				}),
				_liftFlatU64
			],
			resultLowerFns: [_lowerFlatFuture(_jcoLowerFutureContext, {
				futureTableIdx: 1,
				futureNestingLevel: 0,
				componentIdx: 0,
				elemMeta: {
					liftFn: _liftFlatResult(_jcoLiftVariantContext, {
						caseMetas: [[
							"ok",
							null,
							0,
							0,
							0,
							[]
						], [
							"err",
							_liftFlatVariant(_jcoLiftVariantContext, {
								caseMetas: [
									[
										"access",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"already",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"bad-descriptor",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"busy",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"deadlock",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"quota",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"exist",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"file-too-large",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"illegal-byte-sequence",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"in-progress",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"interrupted",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"invalid",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"io",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"is-directory",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"loop",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"too-many-links",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"message-size",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"name-too-long",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"no-device",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"no-entry",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"no-lock",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"insufficient-memory",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"insufficient-space",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"not-directory",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"not-empty",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"not-recoverable",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"unsupported",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"no-tty",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"no-such-device",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"overflow",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"not-permitted",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"pipe",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"read-only",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"invalid-seek",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"text-file-busy",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"cross-device",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"other",
										_liftFlatOption(_jcoLiftVariantContext, {
											caseMetas: [[
												"none",
												null,
												0,
												0,
												0,
												[]
											], [
												"some",
												_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
												8,
												4,
												2,
												["i32", "i32"]
											]],
											variantSize32: 12,
											variantAlign32: 4,
											variantPayloadOffset32: 4,
											variantFlatCount: 3,
											variantPayloadFlatTypes: ["i32", "i32"],
											payloadMaybeNull: !1
										}),
										12,
										4,
										3,
										[
											"i32",
											"i32",
											"i32"
										]
									]
								],
								variantSize32: 16,
								variantAlign32: 4,
								variantPayloadOffset32: 4,
								variantFlatCount: 4,
								variantPayloadFlatTypes: [
									"i32",
									"i32",
									"i32"
								]
							}),
							16,
							4,
							4,
							[
								"i32",
								"i32",
								"i32",
								"i32"
							]
						]],
						variantSize32: 20,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 5,
						variantPayloadFlatTypes: [
							"i32",
							"i32",
							"i32",
							"i32"
						]
					}),
					lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
						caseMetas: [[
							"ok",
							null,
							20,
							4,
							4
						], [
							"err",
							_lowerFlatVariant(_jcoStrictNumericContext, {
								caseMetas: [
									[
										"access",
										null,
										0,
										0,
										0
									],
									[
										"already",
										null,
										0,
										0,
										0
									],
									[
										"bad-descriptor",
										null,
										0,
										0,
										0
									],
									[
										"busy",
										null,
										0,
										0,
										0
									],
									[
										"deadlock",
										null,
										0,
										0,
										0
									],
									[
										"quota",
										null,
										0,
										0,
										0
									],
									[
										"exist",
										null,
										0,
										0,
										0
									],
									[
										"file-too-large",
										null,
										0,
										0,
										0
									],
									[
										"illegal-byte-sequence",
										null,
										0,
										0,
										0
									],
									[
										"in-progress",
										null,
										0,
										0,
										0
									],
									[
										"interrupted",
										null,
										0,
										0,
										0
									],
									[
										"invalid",
										null,
										0,
										0,
										0
									],
									[
										"io",
										null,
										0,
										0,
										0
									],
									[
										"is-directory",
										null,
										0,
										0,
										0
									],
									[
										"loop",
										null,
										0,
										0,
										0
									],
									[
										"too-many-links",
										null,
										0,
										0,
										0
									],
									[
										"message-size",
										null,
										0,
										0,
										0
									],
									[
										"name-too-long",
										null,
										0,
										0,
										0
									],
									[
										"no-device",
										null,
										0,
										0,
										0
									],
									[
										"no-entry",
										null,
										0,
										0,
										0
									],
									[
										"no-lock",
										null,
										0,
										0,
										0
									],
									[
										"insufficient-memory",
										null,
										0,
										0,
										0
									],
									[
										"insufficient-space",
										null,
										0,
										0,
										0
									],
									[
										"not-directory",
										null,
										0,
										0,
										0
									],
									[
										"not-empty",
										null,
										0,
										0,
										0
									],
									[
										"not-recoverable",
										null,
										0,
										0,
										0
									],
									[
										"unsupported",
										null,
										0,
										0,
										0
									],
									[
										"no-tty",
										null,
										0,
										0,
										0
									],
									[
										"no-such-device",
										null,
										0,
										0,
										0
									],
									[
										"overflow",
										null,
										0,
										0,
										0
									],
									[
										"not-permitted",
										null,
										0,
										0,
										0
									],
									[
										"pipe",
										null,
										0,
										0,
										0
									],
									[
										"read-only",
										null,
										0,
										0,
										0
									],
									[
										"invalid-seek",
										null,
										0,
										0,
										0
									],
									[
										"text-file-busy",
										null,
										0,
										0,
										0
									],
									[
										"cross-device",
										null,
										0,
										0,
										0
									],
									[
										"other",
										_lowerFlatOption(_jcoStrictNumericContext, {
											caseMetas: [[
												"none",
												null,
												0,
												0,
												0
											], [
												"some",
												_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
												8,
												4,
												2
											]],
											variantSize32: 12,
											variantAlign32: 4,
											variantPayloadOffset32: 4,
											variantFlatCount: 3,
											payloadMaybeNull: !1
										}),
										12,
										4,
										3
									]
								],
								variantSize32: 16,
								variantAlign32: 4,
								variantPayloadOffset32: 4,
								variantFlatCount: 4
							}),
							20,
							4,
							4
						]],
						variantSize32: 20,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 5
					}),
					payloadTypeName: "Result(TypeResultIndex(2))",
					isNone: !1,
					isNumeric: !1,
					isBorrowed: !1,
					isAsyncValue: !1,
					flatCount: 5,
					align32: 4,
					size32: 20
				}
			})],
			hasResultPointer: !1,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline26
		});
		let trampoline27 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 27,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline27.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2), _liftFlatStream(_jcoLiftStreamContext, {
				streamTableIdx: 0,
				componentIdx: 0
			})],
			resultLowerFns: [_lowerFlatFuture(_jcoLowerFutureContext, {
				futureTableIdx: 1,
				futureNestingLevel: 0,
				componentIdx: 0,
				elemMeta: {
					liftFn: _liftFlatResult(_jcoLiftVariantContext, {
						caseMetas: [[
							"ok",
							null,
							0,
							0,
							0,
							[]
						], [
							"err",
							_liftFlatVariant(_jcoLiftVariantContext, {
								caseMetas: [
									[
										"access",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"already",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"bad-descriptor",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"busy",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"deadlock",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"quota",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"exist",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"file-too-large",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"illegal-byte-sequence",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"in-progress",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"interrupted",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"invalid",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"io",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"is-directory",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"loop",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"too-many-links",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"message-size",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"name-too-long",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"no-device",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"no-entry",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"no-lock",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"insufficient-memory",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"insufficient-space",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"not-directory",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"not-empty",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"not-recoverable",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"unsupported",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"no-tty",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"no-such-device",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"overflow",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"not-permitted",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"pipe",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"read-only",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"invalid-seek",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"text-file-busy",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"cross-device",
										null,
										0,
										0,
										0,
										[]
									],
									[
										"other",
										_liftFlatOption(_jcoLiftVariantContext, {
											caseMetas: [[
												"none",
												null,
												0,
												0,
												0,
												[]
											], [
												"some",
												_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
												8,
												4,
												2,
												["i32", "i32"]
											]],
											variantSize32: 12,
											variantAlign32: 4,
											variantPayloadOffset32: 4,
											variantFlatCount: 3,
											variantPayloadFlatTypes: ["i32", "i32"],
											payloadMaybeNull: !1
										}),
										12,
										4,
										3,
										[
											"i32",
											"i32",
											"i32"
										]
									]
								],
								variantSize32: 16,
								variantAlign32: 4,
								variantPayloadOffset32: 4,
								variantFlatCount: 4,
								variantPayloadFlatTypes: [
									"i32",
									"i32",
									"i32"
								]
							}),
							16,
							4,
							4,
							[
								"i32",
								"i32",
								"i32",
								"i32"
							]
						]],
						variantSize32: 20,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 5,
						variantPayloadFlatTypes: [
							"i32",
							"i32",
							"i32",
							"i32"
						]
					}),
					lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
						caseMetas: [[
							"ok",
							null,
							20,
							4,
							4
						], [
							"err",
							_lowerFlatVariant(_jcoStrictNumericContext, {
								caseMetas: [
									[
										"access",
										null,
										0,
										0,
										0
									],
									[
										"already",
										null,
										0,
										0,
										0
									],
									[
										"bad-descriptor",
										null,
										0,
										0,
										0
									],
									[
										"busy",
										null,
										0,
										0,
										0
									],
									[
										"deadlock",
										null,
										0,
										0,
										0
									],
									[
										"quota",
										null,
										0,
										0,
										0
									],
									[
										"exist",
										null,
										0,
										0,
										0
									],
									[
										"file-too-large",
										null,
										0,
										0,
										0
									],
									[
										"illegal-byte-sequence",
										null,
										0,
										0,
										0
									],
									[
										"in-progress",
										null,
										0,
										0,
										0
									],
									[
										"interrupted",
										null,
										0,
										0,
										0
									],
									[
										"invalid",
										null,
										0,
										0,
										0
									],
									[
										"io",
										null,
										0,
										0,
										0
									],
									[
										"is-directory",
										null,
										0,
										0,
										0
									],
									[
										"loop",
										null,
										0,
										0,
										0
									],
									[
										"too-many-links",
										null,
										0,
										0,
										0
									],
									[
										"message-size",
										null,
										0,
										0,
										0
									],
									[
										"name-too-long",
										null,
										0,
										0,
										0
									],
									[
										"no-device",
										null,
										0,
										0,
										0
									],
									[
										"no-entry",
										null,
										0,
										0,
										0
									],
									[
										"no-lock",
										null,
										0,
										0,
										0
									],
									[
										"insufficient-memory",
										null,
										0,
										0,
										0
									],
									[
										"insufficient-space",
										null,
										0,
										0,
										0
									],
									[
										"not-directory",
										null,
										0,
										0,
										0
									],
									[
										"not-empty",
										null,
										0,
										0,
										0
									],
									[
										"not-recoverable",
										null,
										0,
										0,
										0
									],
									[
										"unsupported",
										null,
										0,
										0,
										0
									],
									[
										"no-tty",
										null,
										0,
										0,
										0
									],
									[
										"no-such-device",
										null,
										0,
										0,
										0
									],
									[
										"overflow",
										null,
										0,
										0,
										0
									],
									[
										"not-permitted",
										null,
										0,
										0,
										0
									],
									[
										"pipe",
										null,
										0,
										0,
										0
									],
									[
										"read-only",
										null,
										0,
										0,
										0
									],
									[
										"invalid-seek",
										null,
										0,
										0,
										0
									],
									[
										"text-file-busy",
										null,
										0,
										0,
										0
									],
									[
										"cross-device",
										null,
										0,
										0,
										0
									],
									[
										"other",
										_lowerFlatOption(_jcoStrictNumericContext, {
											caseMetas: [[
												"none",
												null,
												0,
												0,
												0
											], [
												"some",
												_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
												8,
												4,
												2
											]],
											variantSize32: 12,
											variantAlign32: 4,
											variantPayloadOffset32: 4,
											variantFlatCount: 3,
											payloadMaybeNull: !1
										}),
										12,
										4,
										3
									]
								],
								variantSize32: 16,
								variantAlign32: 4,
								variantPayloadOffset32: 4,
								variantFlatCount: 4
							}),
							20,
							4,
							4
						]],
						variantSize32: 20,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 5
					}),
					payloadTypeName: "Result(TypeResultIndex(2))",
					isNone: !1,
					isNumeric: !1,
					isBorrowed: !1,
					isAsyncValue: !1,
					flatCount: 5,
					align32: 4,
					size32: 20
				}
			})],
			hasResultPointer: !1,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline27
		});
		function trampoline28(handle) {
			let handleEntry = rscTableRemove(_jcoResourceRemoveContext, handleTable3, handle);
			if (handleEntry.own) {
				let rsc = captureTable3.get(handleEntry.rep);
				if (rsc) {
					captureTable3.delete(handleEntry.rep);
					STORE_TRAP.disposed.add(rsc);
					rsc[symbolDispose] && rsc[symbolDispose]();
				} else Error$1[symbolCabiDispose] && Error$1[symbolCabiDispose](handleEntry.rep);
			}
		}
		function trampoline29(handle) {
			let handleEntry = rscTableRemove(_jcoResourceRemoveContext, handleTable4, handle);
			if (handleEntry.own) {
				let rsc = captureTable4.get(handleEntry.rep);
				if (rsc) {
					captureTable4.delete(handleEntry.rep);
					STORE_TRAP.disposed.add(rsc);
					rsc[symbolDispose] && rsc[symbolDispose]();
				} else OutputStream[symbolCabiDispose] && OutputStream[symbolCabiDispose](handleEntry.rep);
			}
		}
		let trampoline30 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 30,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline30.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatOwn(_jcoStrictNumericContext, {
				componentIdx: 0,
				tableIdx: 4,
				lowerFn: function lowerImportedOwnedHost_OutputStream(obj) {
					if (!(obj instanceof OutputStream)) throw TypeError("Resource error: Not a valid \"OutputStream\" resource.");
					let handle = obj[symbolRscHandle];
					if (!handle) {
						let rep = (obj[symbolRscRep] ?? ++captureCnt4) >>> 0;
						captureTable4.set(rep, obj);
						handle = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable4, rep);
					}
					return handle;
				}
			})],
			hasResultPointer: !1,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: null,
			stringEncoding: "utf8",
			getMemoryFn: () => null,
			getReallocFn: void 0,
			importFn: _trampoline30
		});
		let trampoline31 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 31,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline31.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatTuple({
				elemLowerMetas: [[
					_lowerFlatU64.bind(void 0, _jcoStrictNumericContext),
					8,
					8
				], [
					_lowerFlatU64.bind(void 0, _jcoStrictNumericContext),
					8,
					8
				]],
				size32: 16,
				align32: 8
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: void 0,
			importFn: _trampoline31
		});
		let trampoline32 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 32,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline32.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatList(_jcoLowerListContext, {
				elemLowerFn: _lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
				elemSize32: 8,
				elemAlign32: 4,
				typedArray: void 0
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline32
		});
		let trampoline33 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 33,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline33.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatList(_jcoLowerListContext, {
				elemLowerFn: _lowerFlatTuple({
					elemLowerMetas: [[
						_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
						8,
						4
					], [
						_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
						8,
						4
					]],
					size32: 16,
					align32: 4
				}),
				elemSize32: 16,
				elemAlign32: 4,
				typedArray: void 0
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline33
		});
		let trampoline34 = futureRead.bind(null, _jcoFutureReadContext, {
			componentIdx: 0,
			memoryIdx: 0,
			getMemoryFn: () => memory0,
			reallocIdx: void 0,
			getReallocFn: void 0,
			stringEncoding: "utf8",
			futureTableIdx: 0,
			elemMeta: {
				liftFn: _liftFlatResult(_jcoLiftVariantContext, {
					caseMetas: [[
						"ok",
						null,
						0,
						0,
						0,
						[]
					], [
						"err",
						_liftFlatEnum(_jcoLiftVariantContext, {
							caseMetas: [
								[
									"io",
									null,
									1,
									1,
									1
								],
								[
									"illegal-byte-sequence",
									null,
									1,
									1,
									1
								],
								[
									"pipe",
									null,
									1,
									1,
									1
								]
							],
							variantSize32: 1,
							variantAlign32: 1,
							variantPayloadOffset32: 1,
							variantFlatCount: 1
						}),
						1,
						1,
						1,
						["i32"]
					]],
					variantSize32: 2,
					variantAlign32: 1,
					variantPayloadOffset32: 1,
					variantFlatCount: 2,
					variantPayloadFlatTypes: ["i32"]
				}),
				lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
					caseMetas: [[
						"ok",
						null,
						2,
						1,
						1
					], [
						"err",
						_lowerFlatEnum(_jcoStrictNumericContext, {
							caseMetas: [
								[
									"io",
									null,
									1,
									1,
									1
								],
								[
									"illegal-byte-sequence",
									null,
									1,
									1,
									1
								],
								[
									"pipe",
									null,
									1,
									1,
									1
								]
							],
							variantSize32: 1,
							variantAlign32: 1,
							variantPayloadOffset32: 1,
							variantFlatCount: 1
						}),
						2,
						1,
						1
					]],
					variantSize32: 2,
					variantAlign32: 1,
					variantPayloadOffset32: 1,
					variantFlatCount: 2
				}),
				payloadTypeName: "Result(TypeResultIndex(1))",
				isNone: !1,
				isNumeric: !1,
				isBorrowed: !1,
				isAsyncValue: !1,
				typedArray: void 0,
				flatCount: 2,
				align32: 1,
				size32: 2
			},
			isAsync: !0
		});
		let trampoline35 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 35,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline35.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatTuple({
				elemLowerMetas: [[
					_lowerFlatStream(_jcoLowerStreamContext, {
						streamTableIdx: 0,
						componentIdx: 0,
						elemMeta: {
							liftFn: _liftFlatU8,
							lowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
							payloadTypeName: "U8",
							isNone: !1,
							isNumeric: !0,
							isBorrowed: !1,
							isAsyncValue: !1,
							typedArray: Uint8Array,
							flatCount: 1,
							align32: 1,
							size32: 1
						}
					}),
					4,
					4
				], [
					_lowerFlatFuture(_jcoLowerFutureContext, {
						futureTableIdx: 0,
						futureNestingLevel: 0,
						componentIdx: 0,
						elemMeta: {
							liftFn: _liftFlatResult(_jcoLiftVariantContext, {
								caseMetas: [[
									"ok",
									null,
									0,
									0,
									0,
									[]
								], [
									"err",
									_liftFlatEnum(_jcoLiftVariantContext, {
										caseMetas: [
											[
												"io",
												null,
												1,
												1,
												1
											],
											[
												"illegal-byte-sequence",
												null,
												1,
												1,
												1
											],
											[
												"pipe",
												null,
												1,
												1,
												1
											]
										],
										variantSize32: 1,
										variantAlign32: 1,
										variantPayloadOffset32: 1,
										variantFlatCount: 1
									}),
									1,
									1,
									1,
									["i32"]
								]],
								variantSize32: 2,
								variantAlign32: 1,
								variantPayloadOffset32: 1,
								variantFlatCount: 2,
								variantPayloadFlatTypes: ["i32"]
							}),
							lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
								caseMetas: [[
									"ok",
									null,
									2,
									1,
									1
								], [
									"err",
									_lowerFlatEnum(_jcoStrictNumericContext, {
										caseMetas: [
											[
												"io",
												null,
												1,
												1,
												1
											],
											[
												"illegal-byte-sequence",
												null,
												1,
												1,
												1
											],
											[
												"pipe",
												null,
												1,
												1,
												1
											]
										],
										variantSize32: 1,
										variantAlign32: 1,
										variantPayloadOffset32: 1,
										variantFlatCount: 1
									}),
									2,
									1,
									1
								]],
								variantSize32: 2,
								variantAlign32: 1,
								variantPayloadOffset32: 1,
								variantFlatCount: 2
							}),
							payloadTypeName: "Result(TypeResultIndex(1))",
							isNone: !1,
							isNumeric: !1,
							isBorrowed: !1,
							isAsyncValue: !1,
							flatCount: 2,
							align32: 1,
							size32: 2
						}
					}),
					4,
					4
				]],
				size32: 8,
				align32: 4
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: void 0,
			importFn: _trampoline35
		});
		let trampoline36 = streamRead.bind(null, _jcoStreamReadContext, {
			componentIdx: 0,
			memoryIdx: 0,
			getMemoryFn: () => memory0,
			reallocIdx: void 0,
			getReallocFn: void 0,
			stringEncoding: "utf8",
			isAsync: !0,
			streamTableIdx: 0,
			elemMeta: {
				liftFn: _liftFlatU8,
				lowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
				payloadTypeName: "U8",
				isNone: !1,
				isNumeric: !0,
				isBorrowed: !1,
				isAsyncValue: !1,
				typedArray: Uint8Array,
				flatCount: 1,
				align32: 1,
				size32: 1
			}
		});
		let trampoline37 = streamWrite.bind(null, _jcoStreamWriteContext, {
			componentIdx: 0,
			memoryIdx: 0,
			getMemoryFn: () => memory0,
			reallocIdx: void 0,
			getReallocFn: void 0,
			stringEncoding: "utf8",
			isAsync: !0,
			streamTableIdx: 0,
			elemMeta: {
				liftFn: _liftFlatU8,
				lowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
				payloadTypeName: "U8",
				isNone: !1,
				isNumeric: !0,
				isBorrowed: !1,
				isAsyncValue: !1,
				typedArray: Uint8Array,
				flatCount: 1,
				align32: 1,
				size32: 1
			}
		});
		let trampoline38 = futureRead.bind(null, _jcoFutureReadContext, {
			componentIdx: 0,
			memoryIdx: 0,
			getMemoryFn: () => memory0,
			reallocIdx: 0,
			getReallocFn: () => realloc0,
			stringEncoding: "utf8",
			futureTableIdx: 1,
			elemMeta: {
				liftFn: _liftFlatResult(_jcoLiftVariantContext, {
					caseMetas: [[
						"ok",
						null,
						0,
						0,
						0,
						[]
					], [
						"err",
						_liftFlatVariant(_jcoLiftVariantContext, {
							caseMetas: [
								[
									"access",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"already",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"bad-descriptor",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"busy",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"deadlock",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"quota",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"exist",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"file-too-large",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"illegal-byte-sequence",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"in-progress",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"interrupted",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"invalid",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"io",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"is-directory",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"loop",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"too-many-links",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"message-size",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"name-too-long",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"no-device",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"no-entry",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"no-lock",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"insufficient-memory",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"insufficient-space",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"not-directory",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"not-empty",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"not-recoverable",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"unsupported",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"no-tty",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"no-such-device",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"overflow",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"not-permitted",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"pipe",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"read-only",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"invalid-seek",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"text-file-busy",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"cross-device",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"other",
									_liftFlatOption(_jcoLiftVariantContext, {
										caseMetas: [[
											"none",
											null,
											0,
											0,
											0,
											[]
										], [
											"some",
											_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
											8,
											4,
											2,
											["i32", "i32"]
										]],
										variantSize32: 12,
										variantAlign32: 4,
										variantPayloadOffset32: 4,
										variantFlatCount: 3,
										variantPayloadFlatTypes: ["i32", "i32"],
										payloadMaybeNull: !1
									}),
									12,
									4,
									3,
									[
										"i32",
										"i32",
										"i32"
									]
								]
							],
							variantSize32: 16,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 4,
							variantPayloadFlatTypes: [
								"i32",
								"i32",
								"i32"
							]
						}),
						16,
						4,
						4,
						[
							"i32",
							"i32",
							"i32",
							"i32"
						]
					]],
					variantSize32: 20,
					variantAlign32: 4,
					variantPayloadOffset32: 4,
					variantFlatCount: 5,
					variantPayloadFlatTypes: [
						"i32",
						"i32",
						"i32",
						"i32"
					]
				}),
				lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
					caseMetas: [[
						"ok",
						null,
						20,
						4,
						4
					], [
						"err",
						_lowerFlatVariant(_jcoStrictNumericContext, {
							caseMetas: [
								[
									"access",
									null,
									0,
									0,
									0
								],
								[
									"already",
									null,
									0,
									0,
									0
								],
								[
									"bad-descriptor",
									null,
									0,
									0,
									0
								],
								[
									"busy",
									null,
									0,
									0,
									0
								],
								[
									"deadlock",
									null,
									0,
									0,
									0
								],
								[
									"quota",
									null,
									0,
									0,
									0
								],
								[
									"exist",
									null,
									0,
									0,
									0
								],
								[
									"file-too-large",
									null,
									0,
									0,
									0
								],
								[
									"illegal-byte-sequence",
									null,
									0,
									0,
									0
								],
								[
									"in-progress",
									null,
									0,
									0,
									0
								],
								[
									"interrupted",
									null,
									0,
									0,
									0
								],
								[
									"invalid",
									null,
									0,
									0,
									0
								],
								[
									"io",
									null,
									0,
									0,
									0
								],
								[
									"is-directory",
									null,
									0,
									0,
									0
								],
								[
									"loop",
									null,
									0,
									0,
									0
								],
								[
									"too-many-links",
									null,
									0,
									0,
									0
								],
								[
									"message-size",
									null,
									0,
									0,
									0
								],
								[
									"name-too-long",
									null,
									0,
									0,
									0
								],
								[
									"no-device",
									null,
									0,
									0,
									0
								],
								[
									"no-entry",
									null,
									0,
									0,
									0
								],
								[
									"no-lock",
									null,
									0,
									0,
									0
								],
								[
									"insufficient-memory",
									null,
									0,
									0,
									0
								],
								[
									"insufficient-space",
									null,
									0,
									0,
									0
								],
								[
									"not-directory",
									null,
									0,
									0,
									0
								],
								[
									"not-empty",
									null,
									0,
									0,
									0
								],
								[
									"not-recoverable",
									null,
									0,
									0,
									0
								],
								[
									"unsupported",
									null,
									0,
									0,
									0
								],
								[
									"no-tty",
									null,
									0,
									0,
									0
								],
								[
									"no-such-device",
									null,
									0,
									0,
									0
								],
								[
									"overflow",
									null,
									0,
									0,
									0
								],
								[
									"not-permitted",
									null,
									0,
									0,
									0
								],
								[
									"pipe",
									null,
									0,
									0,
									0
								],
								[
									"read-only",
									null,
									0,
									0,
									0
								],
								[
									"invalid-seek",
									null,
									0,
									0,
									0
								],
								[
									"text-file-busy",
									null,
									0,
									0,
									0
								],
								[
									"cross-device",
									null,
									0,
									0,
									0
								],
								[
									"other",
									_lowerFlatOption(_jcoStrictNumericContext, {
										caseMetas: [[
											"none",
											null,
											0,
											0,
											0
										], [
											"some",
											_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
											8,
											4,
											2
										]],
										variantSize32: 12,
										variantAlign32: 4,
										variantPayloadOffset32: 4,
										variantFlatCount: 3,
										payloadMaybeNull: !1
									}),
									12,
									4,
									3
								]
							],
							variantSize32: 16,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 4
						}),
						20,
						4,
						4
					]],
					variantSize32: 20,
					variantAlign32: 4,
					variantPayloadOffset32: 4,
					variantFlatCount: 5
				}),
				payloadTypeName: "Result(TypeResultIndex(2))",
				isNone: !1,
				isNumeric: !1,
				isBorrowed: !1,
				isAsyncValue: !1,
				typedArray: void 0,
				flatCount: 5,
				align32: 4,
				size32: 20
			},
			isAsync: !0
		});
		let trampoline39 = streamRead.bind(null, _jcoStreamReadContext, {
			componentIdx: 0,
			memoryIdx: 0,
			getMemoryFn: () => memory0,
			reallocIdx: 0,
			getReallocFn: () => realloc0,
			stringEncoding: "utf8",
			isAsync: !0,
			streamTableIdx: 1,
			elemMeta: {
				liftFn: _liftFlatRecord({
					fieldMetas: [[
						"type",
						_liftFlatVariant(_jcoLiftVariantContext, {
							caseMetas: [
								[
									"block-device",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"character-device",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"directory",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"fifo",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"symbolic-link",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"regular-file",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"socket",
									null,
									0,
									0,
									0,
									[]
								],
								[
									"other",
									_liftFlatOption(_jcoLiftVariantContext, {
										caseMetas: [[
											"none",
											null,
											0,
											0,
											0,
											[]
										], [
											"some",
											_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
											8,
											4,
											2,
											["i32", "i32"]
										]],
										variantSize32: 12,
										variantAlign32: 4,
										variantPayloadOffset32: 4,
										variantFlatCount: 3,
										variantPayloadFlatTypes: ["i32", "i32"],
										payloadMaybeNull: !1
									}),
									12,
									4,
									3,
									[
										"i32",
										"i32",
										"i32"
									]
								]
							],
							variantSize32: 16,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 4,
							variantPayloadFlatTypes: [
								"i32",
								"i32",
								"i32"
							]
						}),
						16,
						4
					], [
						"name",
						_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
						8,
						4
					]],
					size32: 24,
					align32: 4
				}),
				lowerFn: _lowerFlatRecord({
					fieldMetas: [[
						"type",
						_lowerFlatVariant(_jcoStrictNumericContext, {
							caseMetas: [
								[
									"block-device",
									null,
									0,
									0,
									0
								],
								[
									"character-device",
									null,
									0,
									0,
									0
								],
								[
									"directory",
									null,
									0,
									0,
									0
								],
								[
									"fifo",
									null,
									0,
									0,
									0
								],
								[
									"symbolic-link",
									null,
									0,
									0,
									0
								],
								[
									"regular-file",
									null,
									0,
									0,
									0
								],
								[
									"socket",
									null,
									0,
									0,
									0
								],
								[
									"other",
									_lowerFlatOption(_jcoStrictNumericContext, {
										caseMetas: [[
											"none",
											null,
											0,
											0,
											0
										], [
											"some",
											_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
											8,
											4,
											2
										]],
										variantSize32: 12,
										variantAlign32: 4,
										variantPayloadOffset32: 4,
										variantFlatCount: 3,
										payloadMaybeNull: !1
									}),
									12,
									4,
									3
								]
							],
							variantSize32: 16,
							variantAlign32: 4,
							variantPayloadOffset32: 4,
							variantFlatCount: 4
						}),
						16,
						4
					], [
						"name",
						_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
						8,
						4
					]],
					size32: 24,
					align32: 4
				}),
				payloadTypeName: "Record(TypeRecordIndex(1))",
				isNone: !1,
				isNumeric: !1,
				isBorrowed: !1,
				isAsyncValue: !1,
				typedArray: void 0,
				flatCount: 6,
				align32: 4,
				size32: 24
			}
		});
		let trampoline40 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 40,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline40.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2), _liftFlatU64],
			resultLowerFns: [_lowerFlatTuple({
				elemLowerMetas: [[
					_lowerFlatStream(_jcoLowerStreamContext, {
						streamTableIdx: 0,
						componentIdx: 0,
						elemMeta: {
							liftFn: _liftFlatU8,
							lowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
							payloadTypeName: "U8",
							isNone: !1,
							isNumeric: !0,
							isBorrowed: !1,
							isAsyncValue: !1,
							typedArray: Uint8Array,
							flatCount: 1,
							align32: 1,
							size32: 1
						}
					}),
					4,
					4
				], [
					_lowerFlatFuture(_jcoLowerFutureContext, {
						futureTableIdx: 1,
						futureNestingLevel: 0,
						componentIdx: 0,
						elemMeta: {
							liftFn: _liftFlatResult(_jcoLiftVariantContext, {
								caseMetas: [[
									"ok",
									null,
									0,
									0,
									0,
									[]
								], [
									"err",
									_liftFlatVariant(_jcoLiftVariantContext, {
										caseMetas: [
											[
												"access",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"already",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"bad-descriptor",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"busy",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"deadlock",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"quota",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"exist",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"file-too-large",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"illegal-byte-sequence",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"in-progress",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"interrupted",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"invalid",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"io",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"is-directory",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"loop",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"too-many-links",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"message-size",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"name-too-long",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"no-device",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"no-entry",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"no-lock",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"insufficient-memory",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"insufficient-space",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"not-directory",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"not-empty",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"not-recoverable",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"unsupported",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"no-tty",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"no-such-device",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"overflow",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"not-permitted",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"pipe",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"read-only",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"invalid-seek",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"text-file-busy",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"cross-device",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"other",
												_liftFlatOption(_jcoLiftVariantContext, {
													caseMetas: [[
														"none",
														null,
														0,
														0,
														0,
														[]
													], [
														"some",
														_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
														8,
														4,
														2,
														["i32", "i32"]
													]],
													variantSize32: 12,
													variantAlign32: 4,
													variantPayloadOffset32: 4,
													variantFlatCount: 3,
													variantPayloadFlatTypes: ["i32", "i32"],
													payloadMaybeNull: !1
												}),
												12,
												4,
												3,
												[
													"i32",
													"i32",
													"i32"
												]
											]
										],
										variantSize32: 16,
										variantAlign32: 4,
										variantPayloadOffset32: 4,
										variantFlatCount: 4,
										variantPayloadFlatTypes: [
											"i32",
											"i32",
											"i32"
										]
									}),
									16,
									4,
									4,
									[
										"i32",
										"i32",
										"i32",
										"i32"
									]
								]],
								variantSize32: 20,
								variantAlign32: 4,
								variantPayloadOffset32: 4,
								variantFlatCount: 5,
								variantPayloadFlatTypes: [
									"i32",
									"i32",
									"i32",
									"i32"
								]
							}),
							lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
								caseMetas: [[
									"ok",
									null,
									20,
									4,
									4
								], [
									"err",
									_lowerFlatVariant(_jcoStrictNumericContext, {
										caseMetas: [
											[
												"access",
												null,
												0,
												0,
												0
											],
											[
												"already",
												null,
												0,
												0,
												0
											],
											[
												"bad-descriptor",
												null,
												0,
												0,
												0
											],
											[
												"busy",
												null,
												0,
												0,
												0
											],
											[
												"deadlock",
												null,
												0,
												0,
												0
											],
											[
												"quota",
												null,
												0,
												0,
												0
											],
											[
												"exist",
												null,
												0,
												0,
												0
											],
											[
												"file-too-large",
												null,
												0,
												0,
												0
											],
											[
												"illegal-byte-sequence",
												null,
												0,
												0,
												0
											],
											[
												"in-progress",
												null,
												0,
												0,
												0
											],
											[
												"interrupted",
												null,
												0,
												0,
												0
											],
											[
												"invalid",
												null,
												0,
												0,
												0
											],
											[
												"io",
												null,
												0,
												0,
												0
											],
											[
												"is-directory",
												null,
												0,
												0,
												0
											],
											[
												"loop",
												null,
												0,
												0,
												0
											],
											[
												"too-many-links",
												null,
												0,
												0,
												0
											],
											[
												"message-size",
												null,
												0,
												0,
												0
											],
											[
												"name-too-long",
												null,
												0,
												0,
												0
											],
											[
												"no-device",
												null,
												0,
												0,
												0
											],
											[
												"no-entry",
												null,
												0,
												0,
												0
											],
											[
												"no-lock",
												null,
												0,
												0,
												0
											],
											[
												"insufficient-memory",
												null,
												0,
												0,
												0
											],
											[
												"insufficient-space",
												null,
												0,
												0,
												0
											],
											[
												"not-directory",
												null,
												0,
												0,
												0
											],
											[
												"not-empty",
												null,
												0,
												0,
												0
											],
											[
												"not-recoverable",
												null,
												0,
												0,
												0
											],
											[
												"unsupported",
												null,
												0,
												0,
												0
											],
											[
												"no-tty",
												null,
												0,
												0,
												0
											],
											[
												"no-such-device",
												null,
												0,
												0,
												0
											],
											[
												"overflow",
												null,
												0,
												0,
												0
											],
											[
												"not-permitted",
												null,
												0,
												0,
												0
											],
											[
												"pipe",
												null,
												0,
												0,
												0
											],
											[
												"read-only",
												null,
												0,
												0,
												0
											],
											[
												"invalid-seek",
												null,
												0,
												0,
												0
											],
											[
												"text-file-busy",
												null,
												0,
												0,
												0
											],
											[
												"cross-device",
												null,
												0,
												0,
												0
											],
											[
												"other",
												_lowerFlatOption(_jcoStrictNumericContext, {
													caseMetas: [[
														"none",
														null,
														0,
														0,
														0
													], [
														"some",
														_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
														8,
														4,
														2
													]],
													variantSize32: 12,
													variantAlign32: 4,
													variantPayloadOffset32: 4,
													variantFlatCount: 3,
													payloadMaybeNull: !1
												}),
												12,
												4,
												3
											]
										],
										variantSize32: 16,
										variantAlign32: 4,
										variantPayloadOffset32: 4,
										variantFlatCount: 4
									}),
									20,
									4,
									4
								]],
								variantSize32: 20,
								variantAlign32: 4,
								variantPayloadOffset32: 4,
								variantFlatCount: 5
							}),
							payloadTypeName: "Result(TypeResultIndex(2))",
							isNone: !1,
							isNumeric: !1,
							isBorrowed: !1,
							isAsyncValue: !1,
							flatCount: 5,
							align32: 4,
							size32: 20
						}
					}),
					4,
					4
				]],
				size32: 8,
				align32: 4
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: void 0,
			importFn: _trampoline40
		});
		let trampoline41 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 41,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline41.manuallyAsync,
			paramLiftFns: [
				_liftFlatBorrow.bind(null, 2),
				_liftFlatU64,
				_liftFlatU64,
				_liftFlatEnum(_jcoLiftVariantContext, {
					caseMetas: [
						[
							"normal",
							null,
							1,
							1,
							1
						],
						[
							"sequential",
							null,
							1,
							1,
							1
						],
						[
							"random",
							null,
							1,
							1,
							1
						],
						[
							"will-need",
							null,
							1,
							1,
							1
						],
						[
							"dont-need",
							null,
							1,
							1,
							1
						],
						[
							"no-reuse",
							null,
							1,
							1,
							1
						]
					],
					variantSize32: 1,
					variantAlign32: 1,
					variantPayloadOffset32: 1,
					variantFlatCount: 1
				})
			],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline41
		}), !1, !1, !1));
		let trampoline42 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 42,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline42.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2)],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					_lowerFlatFlags(_jcoLiftFlagsContext, {
						names: [
							"read",
							"write",
							"fileIntegritySync",
							"dataIntegritySync",
							"requestedWriteSync",
							"mutateDirectory"
						],
						size32: 1,
						align32: 1,
						intSizeBytes: 1
					}),
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline42
		}), !1, !1, !1));
		let trampoline43 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 43,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline43.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2), _liftFlatU64],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline43
		}), !1, !1, !1));
		let trampoline44 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 44,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline44.manuallyAsync,
			paramLiftFns: [
				_liftFlatBorrow.bind(null, 2),
				_liftFlatVariant(_jcoLiftVariantContext, {
					caseMetas: [
						[
							"no-change",
							null,
							0,
							0,
							0,
							[]
						],
						[
							"now",
							null,
							0,
							0,
							0,
							[]
						],
						[
							"timestamp",
							_liftFlatRecord({
								fieldMetas: [[
									"seconds",
									_liftFlatS64,
									8,
									8
								], [
									"nanoseconds",
									_liftFlatU32,
									4,
									4
								]],
								size32: 16,
								align32: 8
							}),
							16,
							8,
							2,
							["i64", "i32"]
						]
					],
					variantSize32: 24,
					variantAlign32: 8,
					variantPayloadOffset32: 8,
					variantFlatCount: 3,
					variantPayloadFlatTypes: ["i64", "i32"]
				}),
				_liftFlatVariant(_jcoLiftVariantContext, {
					caseMetas: [
						[
							"no-change",
							null,
							0,
							0,
							0,
							[]
						],
						[
							"now",
							null,
							0,
							0,
							0,
							[]
						],
						[
							"timestamp",
							_liftFlatRecord({
								fieldMetas: [[
									"seconds",
									_liftFlatS64,
									8,
									8
								], [
									"nanoseconds",
									_liftFlatU32,
									4,
									4
								]],
								size32: 16,
								align32: 8
							}),
							16,
							8,
							2,
							["i64", "i32"]
						]
					],
					variantSize32: 24,
					variantAlign32: 8,
					variantPayloadOffset32: 8,
					variantFlatCount: 3,
					variantPayloadFlatTypes: ["i64", "i32"]
				})
			],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline44
		}), !1, !1, !1));
		let trampoline45 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 45,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline45.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2)],
			resultLowerFns: [_lowerFlatTuple({
				elemLowerMetas: [[
					_lowerFlatStream(_jcoLowerStreamContext, {
						streamTableIdx: 1,
						componentIdx: 0,
						elemMeta: {
							liftFn: _liftFlatRecord({
								fieldMetas: [[
									"type",
									_liftFlatVariant(_jcoLiftVariantContext, {
										caseMetas: [
											[
												"block-device",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"character-device",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"directory",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"fifo",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"symbolic-link",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"regular-file",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"socket",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"other",
												_liftFlatOption(_jcoLiftVariantContext, {
													caseMetas: [[
														"none",
														null,
														0,
														0,
														0,
														[]
													], [
														"some",
														_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
														8,
														4,
														2,
														["i32", "i32"]
													]],
													variantSize32: 12,
													variantAlign32: 4,
													variantPayloadOffset32: 4,
													variantFlatCount: 3,
													variantPayloadFlatTypes: ["i32", "i32"],
													payloadMaybeNull: !1
												}),
												12,
												4,
												3,
												[
													"i32",
													"i32",
													"i32"
												]
											]
										],
										variantSize32: 16,
										variantAlign32: 4,
										variantPayloadOffset32: 4,
										variantFlatCount: 4,
										variantPayloadFlatTypes: [
											"i32",
											"i32",
											"i32"
										]
									}),
									16,
									4
								], [
									"name",
									_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
									8,
									4
								]],
								size32: 24,
								align32: 4
							}),
							lowerFn: _lowerFlatRecord({
								fieldMetas: [[
									"type",
									_lowerFlatVariant(_jcoStrictNumericContext, {
										caseMetas: [
											[
												"block-device",
												null,
												0,
												0,
												0
											],
											[
												"character-device",
												null,
												0,
												0,
												0
											],
											[
												"directory",
												null,
												0,
												0,
												0
											],
											[
												"fifo",
												null,
												0,
												0,
												0
											],
											[
												"symbolic-link",
												null,
												0,
												0,
												0
											],
											[
												"regular-file",
												null,
												0,
												0,
												0
											],
											[
												"socket",
												null,
												0,
												0,
												0
											],
											[
												"other",
												_lowerFlatOption(_jcoStrictNumericContext, {
													caseMetas: [[
														"none",
														null,
														0,
														0,
														0
													], [
														"some",
														_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
														8,
														4,
														2
													]],
													variantSize32: 12,
													variantAlign32: 4,
													variantPayloadOffset32: 4,
													variantFlatCount: 3,
													payloadMaybeNull: !1
												}),
												12,
												4,
												3
											]
										],
										variantSize32: 16,
										variantAlign32: 4,
										variantPayloadOffset32: 4,
										variantFlatCount: 4
									}),
									16,
									4
								], [
									"name",
									_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
									8,
									4
								]],
								size32: 24,
								align32: 4
							}),
							payloadTypeName: "Record(TypeRecordIndex(1))",
							isNone: !1,
							isNumeric: !1,
							isBorrowed: !1,
							isAsyncValue: !1,
							typedArray: void 0,
							flatCount: 6,
							align32: 4,
							size32: 24
						}
					}),
					4,
					4
				], [
					_lowerFlatFuture(_jcoLowerFutureContext, {
						futureTableIdx: 1,
						futureNestingLevel: 0,
						componentIdx: 0,
						elemMeta: {
							liftFn: _liftFlatResult(_jcoLiftVariantContext, {
								caseMetas: [[
									"ok",
									null,
									0,
									0,
									0,
									[]
								], [
									"err",
									_liftFlatVariant(_jcoLiftVariantContext, {
										caseMetas: [
											[
												"access",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"already",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"bad-descriptor",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"busy",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"deadlock",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"quota",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"exist",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"file-too-large",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"illegal-byte-sequence",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"in-progress",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"interrupted",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"invalid",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"io",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"is-directory",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"loop",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"too-many-links",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"message-size",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"name-too-long",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"no-device",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"no-entry",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"no-lock",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"insufficient-memory",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"insufficient-space",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"not-directory",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"not-empty",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"not-recoverable",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"unsupported",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"no-tty",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"no-such-device",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"overflow",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"not-permitted",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"pipe",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"read-only",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"invalid-seek",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"text-file-busy",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"cross-device",
												null,
												0,
												0,
												0,
												[]
											],
											[
												"other",
												_liftFlatOption(_jcoLiftVariantContext, {
													caseMetas: [[
														"none",
														null,
														0,
														0,
														0,
														[]
													], [
														"some",
														_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
														8,
														4,
														2,
														["i32", "i32"]
													]],
													variantSize32: 12,
													variantAlign32: 4,
													variantPayloadOffset32: 4,
													variantFlatCount: 3,
													variantPayloadFlatTypes: ["i32", "i32"],
													payloadMaybeNull: !1
												}),
												12,
												4,
												3,
												[
													"i32",
													"i32",
													"i32"
												]
											]
										],
										variantSize32: 16,
										variantAlign32: 4,
										variantPayloadOffset32: 4,
										variantFlatCount: 4,
										variantPayloadFlatTypes: [
											"i32",
											"i32",
											"i32"
										]
									}),
									16,
									4,
									4,
									[
										"i32",
										"i32",
										"i32",
										"i32"
									]
								]],
								variantSize32: 20,
								variantAlign32: 4,
								variantPayloadOffset32: 4,
								variantFlatCount: 5,
								variantPayloadFlatTypes: [
									"i32",
									"i32",
									"i32",
									"i32"
								]
							}),
							lowerFn: _lowerFlatResult(_jcoStrictNumericContext, {
								caseMetas: [[
									"ok",
									null,
									20,
									4,
									4
								], [
									"err",
									_lowerFlatVariant(_jcoStrictNumericContext, {
										caseMetas: [
											[
												"access",
												null,
												0,
												0,
												0
											],
											[
												"already",
												null,
												0,
												0,
												0
											],
											[
												"bad-descriptor",
												null,
												0,
												0,
												0
											],
											[
												"busy",
												null,
												0,
												0,
												0
											],
											[
												"deadlock",
												null,
												0,
												0,
												0
											],
											[
												"quota",
												null,
												0,
												0,
												0
											],
											[
												"exist",
												null,
												0,
												0,
												0
											],
											[
												"file-too-large",
												null,
												0,
												0,
												0
											],
											[
												"illegal-byte-sequence",
												null,
												0,
												0,
												0
											],
											[
												"in-progress",
												null,
												0,
												0,
												0
											],
											[
												"interrupted",
												null,
												0,
												0,
												0
											],
											[
												"invalid",
												null,
												0,
												0,
												0
											],
											[
												"io",
												null,
												0,
												0,
												0
											],
											[
												"is-directory",
												null,
												0,
												0,
												0
											],
											[
												"loop",
												null,
												0,
												0,
												0
											],
											[
												"too-many-links",
												null,
												0,
												0,
												0
											],
											[
												"message-size",
												null,
												0,
												0,
												0
											],
											[
												"name-too-long",
												null,
												0,
												0,
												0
											],
											[
												"no-device",
												null,
												0,
												0,
												0
											],
											[
												"no-entry",
												null,
												0,
												0,
												0
											],
											[
												"no-lock",
												null,
												0,
												0,
												0
											],
											[
												"insufficient-memory",
												null,
												0,
												0,
												0
											],
											[
												"insufficient-space",
												null,
												0,
												0,
												0
											],
											[
												"not-directory",
												null,
												0,
												0,
												0
											],
											[
												"not-empty",
												null,
												0,
												0,
												0
											],
											[
												"not-recoverable",
												null,
												0,
												0,
												0
											],
											[
												"unsupported",
												null,
												0,
												0,
												0
											],
											[
												"no-tty",
												null,
												0,
												0,
												0
											],
											[
												"no-such-device",
												null,
												0,
												0,
												0
											],
											[
												"overflow",
												null,
												0,
												0,
												0
											],
											[
												"not-permitted",
												null,
												0,
												0,
												0
											],
											[
												"pipe",
												null,
												0,
												0,
												0
											],
											[
												"read-only",
												null,
												0,
												0,
												0
											],
											[
												"invalid-seek",
												null,
												0,
												0,
												0
											],
											[
												"text-file-busy",
												null,
												0,
												0,
												0
											],
											[
												"cross-device",
												null,
												0,
												0,
												0
											],
											[
												"other",
												_lowerFlatOption(_jcoStrictNumericContext, {
													caseMetas: [[
														"none",
														null,
														0,
														0,
														0
													], [
														"some",
														_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
														8,
														4,
														2
													]],
													variantSize32: 12,
													variantAlign32: 4,
													variantPayloadOffset32: 4,
													variantFlatCount: 3,
													payloadMaybeNull: !1
												}),
												12,
												4,
												3
											]
										],
										variantSize32: 16,
										variantAlign32: 4,
										variantPayloadOffset32: 4,
										variantFlatCount: 4
									}),
									20,
									4,
									4
								]],
								variantSize32: 20,
								variantAlign32: 4,
								variantPayloadOffset32: 4,
								variantFlatCount: 5
							}),
							payloadTypeName: "Result(TypeResultIndex(2))",
							isNone: !1,
							isNumeric: !1,
							isBorrowed: !1,
							isAsyncValue: !1,
							flatCount: 5,
							align32: 4,
							size32: 20
						}
					}),
					4,
					4
				]],
				size32: 8,
				align32: 4
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: void 0,
			importFn: _trampoline45
		});
		let trampoline46 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 46,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline46.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2)],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline46
		}), !1, !1, !1));
		let trampoline47 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 47,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline47.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2), _liftFlatStringAny.bind(void 0, _jcoLiftStringContext)],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline47
		}), !1, !1, !1));
		let trampoline48 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 48,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline48.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2)],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					_lowerFlatRecord({
						fieldMetas: [
							[
								"type",
								_lowerFlatVariant(_jcoStrictNumericContext, {
									caseMetas: [
										[
											"block-device",
											null,
											0,
											0,
											0
										],
										[
											"character-device",
											null,
											0,
											0,
											0
										],
										[
											"directory",
											null,
											0,
											0,
											0
										],
										[
											"fifo",
											null,
											0,
											0,
											0
										],
										[
											"symbolic-link",
											null,
											0,
											0,
											0
										],
										[
											"regular-file",
											null,
											0,
											0,
											0
										],
										[
											"socket",
											null,
											0,
											0,
											0
										],
										[
											"other",
											_lowerFlatOption(_jcoStrictNumericContext, {
												caseMetas: [[
													"none",
													null,
													0,
													0,
													0
												], [
													"some",
													_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
													8,
													4,
													2
												]],
												variantSize32: 12,
												variantAlign32: 4,
												variantPayloadOffset32: 4,
												variantFlatCount: 3,
												payloadMaybeNull: !1
											}),
											12,
											4,
											3
										]
									],
									variantSize32: 16,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 4
								}),
								16,
								4
							],
							[
								"linkCount",
								_lowerFlatU64.bind(void 0, _jcoStrictNumericContext),
								8,
								8
							],
							[
								"size",
								_lowerFlatU64.bind(void 0, _jcoStrictNumericContext),
								8,
								8
							],
							[
								"dataAccessTimestamp",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatRecord({
											fieldMetas: [[
												"seconds",
												_lowerFlatS64.bind(void 0, _jcoStrictNumericContext),
												8,
												8
											], [
												"nanoseconds",
												_lowerFlatU32.bind(void 0, _jcoStrictNumericContext),
												4,
												4
											]],
											size32: 16,
											align32: 8
										}),
										16,
										8,
										2
									]],
									variantSize32: 24,
									variantAlign32: 8,
									variantPayloadOffset32: 8,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								24,
								8
							],
							[
								"dataModificationTimestamp",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatRecord({
											fieldMetas: [[
												"seconds",
												_lowerFlatS64.bind(void 0, _jcoStrictNumericContext),
												8,
												8
											], [
												"nanoseconds",
												_lowerFlatU32.bind(void 0, _jcoStrictNumericContext),
												4,
												4
											]],
											size32: 16,
											align32: 8
										}),
										16,
										8,
										2
									]],
									variantSize32: 24,
									variantAlign32: 8,
									variantPayloadOffset32: 8,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								24,
								8
							],
							[
								"statusChangeTimestamp",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatRecord({
											fieldMetas: [[
												"seconds",
												_lowerFlatS64.bind(void 0, _jcoStrictNumericContext),
												8,
												8
											], [
												"nanoseconds",
												_lowerFlatU32.bind(void 0, _jcoStrictNumericContext),
												4,
												4
											]],
											size32: 16,
											align32: 8
										}),
										16,
										8,
										2
									]],
									variantSize32: 24,
									variantAlign32: 8,
									variantPayloadOffset32: 8,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								24,
								8
							]
						],
						size32: 104,
						align32: 8
					}),
					112,
					8,
					8
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					112,
					8,
					8
				]],
				variantSize32: 112,
				variantAlign32: 8,
				variantPayloadOffset32: 8,
				variantFlatCount: 16
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline48
		}), !1, !1, !1));
		let trampoline49 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 49,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline49.manuallyAsync,
			paramLiftFns: [
				_liftFlatBorrow.bind(null, 2),
				_liftFlatFlags(_jcoLiftFlagsContext, {
					names: ["symlinkFollow"],
					size32: 1,
					align32: 1,
					intSizeBytes: 1
				}),
				_liftFlatStringAny.bind(void 0, _jcoLiftStringContext)
			],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					_lowerFlatRecord({
						fieldMetas: [
							[
								"type",
								_lowerFlatVariant(_jcoStrictNumericContext, {
									caseMetas: [
										[
											"block-device",
											null,
											0,
											0,
											0
										],
										[
											"character-device",
											null,
											0,
											0,
											0
										],
										[
											"directory",
											null,
											0,
											0,
											0
										],
										[
											"fifo",
											null,
											0,
											0,
											0
										],
										[
											"symbolic-link",
											null,
											0,
											0,
											0
										],
										[
											"regular-file",
											null,
											0,
											0,
											0
										],
										[
											"socket",
											null,
											0,
											0,
											0
										],
										[
											"other",
											_lowerFlatOption(_jcoStrictNumericContext, {
												caseMetas: [[
													"none",
													null,
													0,
													0,
													0
												], [
													"some",
													_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
													8,
													4,
													2
												]],
												variantSize32: 12,
												variantAlign32: 4,
												variantPayloadOffset32: 4,
												variantFlatCount: 3,
												payloadMaybeNull: !1
											}),
											12,
											4,
											3
										]
									],
									variantSize32: 16,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 4
								}),
								16,
								4
							],
							[
								"linkCount",
								_lowerFlatU64.bind(void 0, _jcoStrictNumericContext),
								8,
								8
							],
							[
								"size",
								_lowerFlatU64.bind(void 0, _jcoStrictNumericContext),
								8,
								8
							],
							[
								"dataAccessTimestamp",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatRecord({
											fieldMetas: [[
												"seconds",
												_lowerFlatS64.bind(void 0, _jcoStrictNumericContext),
												8,
												8
											], [
												"nanoseconds",
												_lowerFlatU32.bind(void 0, _jcoStrictNumericContext),
												4,
												4
											]],
											size32: 16,
											align32: 8
										}),
										16,
										8,
										2
									]],
									variantSize32: 24,
									variantAlign32: 8,
									variantPayloadOffset32: 8,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								24,
								8
							],
							[
								"dataModificationTimestamp",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatRecord({
											fieldMetas: [[
												"seconds",
												_lowerFlatS64.bind(void 0, _jcoStrictNumericContext),
												8,
												8
											], [
												"nanoseconds",
												_lowerFlatU32.bind(void 0, _jcoStrictNumericContext),
												4,
												4
											]],
											size32: 16,
											align32: 8
										}),
										16,
										8,
										2
									]],
									variantSize32: 24,
									variantAlign32: 8,
									variantPayloadOffset32: 8,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								24,
								8
							],
							[
								"statusChangeTimestamp",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatRecord({
											fieldMetas: [[
												"seconds",
												_lowerFlatS64.bind(void 0, _jcoStrictNumericContext),
												8,
												8
											], [
												"nanoseconds",
												_lowerFlatU32.bind(void 0, _jcoStrictNumericContext),
												4,
												4
											]],
											size32: 16,
											align32: 8
										}),
										16,
										8,
										2
									]],
									variantSize32: 24,
									variantAlign32: 8,
									variantPayloadOffset32: 8,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								24,
								8
							]
						],
						size32: 104,
						align32: 8
					}),
					112,
					8,
					8
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					112,
					8,
					8
				]],
				variantSize32: 112,
				variantAlign32: 8,
				variantPayloadOffset32: 8,
				variantFlatCount: 16
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline49
		}), !1, !1, !1));
		let trampoline50 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 50,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline50.manuallyAsync,
			paramLiftFns: [
				_liftFlatBorrow.bind(null, 2),
				_liftFlatFlags(_jcoLiftFlagsContext, {
					names: ["symlinkFollow"],
					size32: 1,
					align32: 1,
					intSizeBytes: 1
				}),
				_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
				_liftFlatVariant(_jcoLiftVariantContext, {
					caseMetas: [
						[
							"no-change",
							null,
							0,
							0,
							0,
							[]
						],
						[
							"now",
							null,
							0,
							0,
							0,
							[]
						],
						[
							"timestamp",
							_liftFlatRecord({
								fieldMetas: [[
									"seconds",
									_liftFlatS64,
									8,
									8
								], [
									"nanoseconds",
									_liftFlatU32,
									4,
									4
								]],
								size32: 16,
								align32: 8
							}),
							16,
							8,
							2,
							["i64", "i32"]
						]
					],
					variantSize32: 24,
					variantAlign32: 8,
					variantPayloadOffset32: 8,
					variantFlatCount: 3,
					variantPayloadFlatTypes: ["i64", "i32"]
				}),
				_liftFlatVariant(_jcoLiftVariantContext, {
					caseMetas: [
						[
							"no-change",
							null,
							0,
							0,
							0,
							[]
						],
						[
							"now",
							null,
							0,
							0,
							0,
							[]
						],
						[
							"timestamp",
							_liftFlatRecord({
								fieldMetas: [[
									"seconds",
									_liftFlatS64,
									8,
									8
								], [
									"nanoseconds",
									_liftFlatU32,
									4,
									4
								]],
								size32: 16,
								align32: 8
							}),
							16,
							8,
							2,
							["i64", "i32"]
						]
					],
					variantSize32: 24,
					variantAlign32: 8,
					variantPayloadOffset32: 8,
					variantFlatCount: 3,
					variantPayloadFlatTypes: ["i64", "i32"]
				})
			],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline50
		}), !1, !1, !1));
		let trampoline51 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 51,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline51.manuallyAsync,
			paramLiftFns: [
				_liftFlatBorrow.bind(null, 2),
				_liftFlatFlags(_jcoLiftFlagsContext, {
					names: ["symlinkFollow"],
					size32: 1,
					align32: 1,
					intSizeBytes: 1
				}),
				_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
				_liftFlatBorrow.bind(null, 2),
				_liftFlatStringAny.bind(void 0, _jcoLiftStringContext)
			],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline51
		}), !1, !1, !1));
		let trampoline52 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 52,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline52.manuallyAsync,
			paramLiftFns: [
				_liftFlatBorrow.bind(null, 2),
				_liftFlatFlags(_jcoLiftFlagsContext, {
					names: ["symlinkFollow"],
					size32: 1,
					align32: 1,
					intSizeBytes: 1
				}),
				_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
				_liftFlatFlags(_jcoLiftFlagsContext, {
					names: [
						"create",
						"directory",
						"exclusive",
						"truncate"
					],
					size32: 1,
					align32: 1,
					intSizeBytes: 1
				}),
				_liftFlatFlags(_jcoLiftFlagsContext, {
					names: [
						"read",
						"write",
						"fileIntegritySync",
						"dataIntegritySync",
						"requestedWriteSync",
						"mutateDirectory"
					],
					size32: 1,
					align32: 1,
					intSizeBytes: 1
				})
			],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					_lowerFlatOwn(_jcoStrictNumericContext, {
						componentIdx: 0,
						tableIdx: 2,
						lowerFn: function lowerImportedOwnedHost_Descriptor(obj) {
							if (!(obj instanceof Descriptor)) throw TypeError("Resource error: Not a valid \"Descriptor\" resource.");
							let handle = obj[symbolRscHandle];
							if (!handle) {
								let rep = (obj[symbolRscRep] ?? ++captureCnt2) >>> 0;
								captureTable2.set(rep, obj);
								handle = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable2, rep);
							}
							return handle;
						}
					}),
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline52
		}), !1, !1, !1));
		let trampoline53 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 53,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline53.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2), _liftFlatStringAny.bind(void 0, _jcoLiftStringContext)],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline53
		}), !1, !1, !1));
		let trampoline54 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 54,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline54.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2), _liftFlatStringAny.bind(void 0, _jcoLiftStringContext)],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline54
		}), !1, !1, !1));
		let trampoline55 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 55,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline55.manuallyAsync,
			paramLiftFns: [
				_liftFlatBorrow.bind(null, 2),
				_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
				_liftFlatBorrow.bind(null, 2),
				_liftFlatStringAny.bind(void 0, _jcoLiftStringContext)
			],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline55
		}), !1, !1, !1));
		let trampoline56 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 56,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline56.manuallyAsync,
			paramLiftFns: [
				_liftFlatBorrow.bind(null, 2),
				_liftFlatStringAny.bind(void 0, _jcoLiftStringContext),
				_liftFlatStringAny.bind(void 0, _jcoLiftStringContext)
			],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline56
		}), !1, !1, !1));
		let trampoline57 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 57,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline57.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2), _liftFlatStringAny.bind(void 0, _jcoLiftStringContext)],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					20,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					20,
					4,
					4
				]],
				variantSize32: 20,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline57
		}), !1, !1, !1));
		let trampoline58 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 58,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline58.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 2)],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					_lowerFlatRecord({
						fieldMetas: [[
							"lower",
							_lowerFlatU64.bind(void 0, _jcoStrictNumericContext),
							8,
							8
						], [
							"upper",
							_lowerFlatU64.bind(void 0, _jcoStrictNumericContext),
							8,
							8
						]],
						size32: 16,
						align32: 8
					}),
					24,
					8,
					8
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					24,
					8,
					8
				]],
				variantSize32: 24,
				variantAlign32: 8,
				variantPayloadOffset32: 8,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline58
		}), !1, !1, !1));
		let trampoline59 = new WebAssembly.Suspending(_suspendingImport(_jcoSuspendingImportContext, 0, _lowerImport.bind(null, _jcoTaskLowerImportContext, {
			trampolineIdx: 59,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline59.manuallyAsync,
			paramLiftFns: [
				_liftFlatBorrow.bind(null, 2),
				_liftFlatFlags(_jcoLiftFlagsContext, {
					names: ["symlinkFollow"],
					size32: 1,
					align32: 1,
					intSizeBytes: 1
				}),
				_liftFlatStringAny.bind(void 0, _jcoLiftStringContext)
			],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					_lowerFlatRecord({
						fieldMetas: [[
							"lower",
							_lowerFlatU64.bind(void 0, _jcoStrictNumericContext),
							8,
							8
						], [
							"upper",
							_lowerFlatU64.bind(void 0, _jcoStrictNumericContext),
							8,
							8
						]],
						size32: 16,
						align32: 8
					}),
					24,
					8,
					8
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [
							[
								"access",
								null,
								0,
								0,
								0
							],
							[
								"already",
								null,
								0,
								0,
								0
							],
							[
								"bad-descriptor",
								null,
								0,
								0,
								0
							],
							[
								"busy",
								null,
								0,
								0,
								0
							],
							[
								"deadlock",
								null,
								0,
								0,
								0
							],
							[
								"quota",
								null,
								0,
								0,
								0
							],
							[
								"exist",
								null,
								0,
								0,
								0
							],
							[
								"file-too-large",
								null,
								0,
								0,
								0
							],
							[
								"illegal-byte-sequence",
								null,
								0,
								0,
								0
							],
							[
								"in-progress",
								null,
								0,
								0,
								0
							],
							[
								"interrupted",
								null,
								0,
								0,
								0
							],
							[
								"invalid",
								null,
								0,
								0,
								0
							],
							[
								"io",
								null,
								0,
								0,
								0
							],
							[
								"is-directory",
								null,
								0,
								0,
								0
							],
							[
								"loop",
								null,
								0,
								0,
								0
							],
							[
								"too-many-links",
								null,
								0,
								0,
								0
							],
							[
								"message-size",
								null,
								0,
								0,
								0
							],
							[
								"name-too-long",
								null,
								0,
								0,
								0
							],
							[
								"no-device",
								null,
								0,
								0,
								0
							],
							[
								"no-entry",
								null,
								0,
								0,
								0
							],
							[
								"no-lock",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-memory",
								null,
								0,
								0,
								0
							],
							[
								"insufficient-space",
								null,
								0,
								0,
								0
							],
							[
								"not-directory",
								null,
								0,
								0,
								0
							],
							[
								"not-empty",
								null,
								0,
								0,
								0
							],
							[
								"not-recoverable",
								null,
								0,
								0,
								0
							],
							[
								"unsupported",
								null,
								0,
								0,
								0
							],
							[
								"no-tty",
								null,
								0,
								0,
								0
							],
							[
								"no-such-device",
								null,
								0,
								0,
								0
							],
							[
								"overflow",
								null,
								0,
								0,
								0
							],
							[
								"not-permitted",
								null,
								0,
								0,
								0
							],
							[
								"pipe",
								null,
								0,
								0,
								0
							],
							[
								"read-only",
								null,
								0,
								0,
								0
							],
							[
								"invalid-seek",
								null,
								0,
								0,
								0
							],
							[
								"text-file-busy",
								null,
								0,
								0,
								0
							],
							[
								"cross-device",
								null,
								0,
								0,
								0
							],
							[
								"other",
								_lowerFlatOption(_jcoStrictNumericContext, {
									caseMetas: [[
										"none",
										null,
										0,
										0,
										0
									], [
										"some",
										_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
										8,
										4,
										2
									]],
									variantSize32: 12,
									variantAlign32: 4,
									variantPayloadOffset32: 4,
									variantFlatCount: 3,
									payloadMaybeNull: !1
								}),
								12,
								4,
								3
							]
						],
						variantSize32: 16,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 4
					}),
					24,
					8,
					8
				]],
				variantSize32: 24,
				variantAlign32: 8,
				variantPayloadOffset32: 8,
				variantFlatCount: 5
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !0,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline59
		}), !1, !1, !1));
		let trampoline60Wait = waitableSetWait.bind(null, _jcoWaitableSetWaitContext, {
			componentIdx: 0,
			isAsync: !1,
			isCancellable: !1,
			memoryIdx: 0,
			getMemoryFn: () => memory0
		});
		let trampoline60 = _conditionalSuspending2I32ToI32(_jcoConditionalSuspendingContext, _suspendingImport(_jcoSuspendingImportContext, 0, (waitableSetRep, resultPtr) => trampoline60Wait(waitableSetRep, resultPtr, !0), !0), _suspendingImport(_jcoSuspendingImportContext, 0, trampoline60Wait));
		let trampoline61 = waitableSetPoll.bind(null, _jcoWaitableSetPollContext, {
			componentIdx: 0,
			isAsync: !1,
			isCancellable: !1,
			memoryIdx: 0,
			getMemoryFn: () => memory0
		});
		let trampoline62 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 62,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline62.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatOption(_jcoStrictNumericContext, {
				caseMetas: [[
					"none",
					null,
					0,
					0,
					0
				], [
					"some",
					_lowerFlatOwn(_jcoStrictNumericContext, {
						componentIdx: 0,
						tableIdx: 0,
						lowerFn: function lowerImportedOwnedHost_TerminalInput(obj) {
							if (!(obj instanceof TerminalInput)) throw TypeError("Resource error: Not a valid \"TerminalInput\" resource.");
							let handle = obj[symbolRscHandle];
							if (!handle) {
								let rep = (obj[symbolRscRep] ?? ++captureCnt0) >>> 0;
								captureTable0.set(rep, obj);
								handle = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable0, rep);
							}
							return handle;
						}
					}),
					4,
					4,
					1
				]],
				variantSize32: 8,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 2,
				payloadMaybeNull: !1
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: void 0,
			importFn: _trampoline62
		});
		let trampoline63 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 63,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline63.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatOption(_jcoStrictNumericContext, {
				caseMetas: [[
					"none",
					null,
					0,
					0,
					0
				], [
					"some",
					_lowerFlatOwn(_jcoStrictNumericContext, {
						componentIdx: 0,
						tableIdx: 1,
						lowerFn: function lowerImportedOwnedHost_TerminalOutput(obj) {
							if (!(obj instanceof TerminalOutput)) throw TypeError("Resource error: Not a valid \"TerminalOutput\" resource.");
							let handle = obj[symbolRscHandle];
							if (!handle) {
								let rep = (obj[symbolRscRep] ?? ++captureCnt1) >>> 0;
								captureTable1.set(rep, obj);
								handle = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable1, rep);
							}
							return handle;
						}
					}),
					4,
					4,
					1
				]],
				variantSize32: 8,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 2,
				payloadMaybeNull: !1
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: void 0,
			importFn: _trampoline63
		});
		let trampoline64 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 64,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline64.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatOption(_jcoStrictNumericContext, {
				caseMetas: [[
					"none",
					null,
					0,
					0,
					0
				], [
					"some",
					_lowerFlatOwn(_jcoStrictNumericContext, {
						componentIdx: 0,
						tableIdx: 1,
						lowerFn: function lowerImportedOwnedHost_TerminalOutput(obj) {
							if (!(obj instanceof TerminalOutput)) throw TypeError("Resource error: Not a valid \"TerminalOutput\" resource.");
							let handle = obj[symbolRscHandle];
							if (!handle) {
								let rep = (obj[symbolRscRep] ?? ++captureCnt1) >>> 0;
								captureTable1.set(rep, obj);
								handle = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable1, rep);
							}
							return handle;
						}
					}),
					4,
					4,
					1
				]],
				variantSize32: 8,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 2,
				payloadMaybeNull: !1
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: void 0,
			importFn: _trampoline64
		});
		let trampoline65 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 65,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline65.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatRecord({
				fieldMetas: [[
					"seconds",
					_lowerFlatS64.bind(void 0, _jcoStrictNumericContext),
					8,
					8
				], [
					"nanoseconds",
					_lowerFlatU32.bind(void 0, _jcoStrictNumericContext),
					4,
					4
				]],
				size32: 16,
				align32: 8
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: void 0,
			importFn: _trampoline65
		});
		let trampoline66 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 66,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline66.manuallyAsync,
			paramLiftFns: [],
			resultLowerFns: [_lowerFlatList(_jcoLowerListContext, {
				elemLowerFn: _lowerFlatTuple({
					elemLowerMetas: [[
						_lowerFlatOwn(_jcoStrictNumericContext, {
							componentIdx: 0,
							tableIdx: 2,
							lowerFn: function lowerImportedOwnedHost_Descriptor(obj) {
								if (!(obj instanceof Descriptor)) throw TypeError("Resource error: Not a valid \"Descriptor\" resource.");
								let handle = obj[symbolRscHandle];
								if (!handle) {
									let rep = (obj[symbolRscRep] ?? ++captureCnt2) >>> 0;
									captureTable2.set(rep, obj);
									handle = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable2, rep);
								}
								return handle;
							}
						}),
						4,
						4
					], [
						_lowerFlatStringAny.bind(void 0, _jcoLowerStringContext),
						8,
						4
					]],
					size32: 12,
					align32: 4
				}),
				elemSize32: 12,
				elemAlign32: 4,
				typedArray: void 0
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc0,
			importFn: _trampoline66
		});
		let trampoline67 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 67,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline67.manuallyAsync,
			paramLiftFns: [_liftFlatBorrow.bind(null, 4), _liftFlatList(_jcoLiftListContext, {
				elemLiftFn: _liftFlatU8,
				elemAlign32: 1,
				elemSize32: 1,
				typedArray: Uint8Array
			})],
			resultLowerFns: [_lowerFlatResult(_jcoStrictNumericContext, {
				caseMetas: [[
					"ok",
					null,
					12,
					4,
					4
				], [
					"err",
					_lowerFlatVariant(_jcoStrictNumericContext, {
						caseMetas: [[
							"last-operation-failed",
							_lowerFlatOwn(_jcoStrictNumericContext, {
								componentIdx: 0,
								tableIdx: 3,
								lowerFn: function lowerImportedOwnedHost_Error$1(obj) {
									if (!(obj instanceof Error$1)) throw TypeError("Resource error: Not a valid \"Error$1\" resource.");
									let handle = obj[symbolRscHandle];
									if (!handle) {
										let rep = (obj[symbolRscRep] ?? ++captureCnt3) >>> 0;
										captureTable3.set(rep, obj);
										handle = rscTableCreateOwn(HANDLE_INDEX_SPACES, handleTable3, rep);
									}
									return handle;
								}
							}),
							4,
							4,
							1
						], [
							"closed",
							null,
							0,
							0,
							0
						]],
						variantSize32: 8,
						variantAlign32: 4,
						variantPayloadOffset32: 4,
						variantFlatCount: 2
					}),
					12,
					4,
					4
				]],
				variantSize32: 12,
				variantAlign32: 4,
				variantPayloadOffset32: 4,
				variantFlatCount: 3
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: void 0,
			importFn: _trampoline67
		});
		let trampoline68 = _lowerImportBackwardsCompat.bind(null, _jcoTaskCompatImportContext, {
			trampolineIdx: 68,
			componentIdx: 0,
			isAsync: !1,
			isManualAsync: _trampoline68.manuallyAsync,
			paramLiftFns: [_liftFlatU64],
			resultLowerFns: [_lowerFlatList(_jcoLowerListContext, {
				elemLowerFn: _lowerFlatU8.bind(void 0, _jcoStrictNumericContext),
				elemSize32: 1,
				elemAlign32: 1,
				typedArray: Uint8Array
			})],
			hasResultPointer: !0,
			funcTypeIsAsync: !1,
			getCallbackFn: () => null,
			getPostReturnFn: () => null,
			isCancellable: !1,
			memoryIdx: 0,
			stringEncoding: "utf8",
			getMemoryFn: () => memory0,
			getReallocFn: () => realloc1,
			importFn: _trampoline68
		});
		let _initTask0;
		let _initTaskID0;
		let _initThreadID0;
		try {
			{
				let { task, taskID, threadID } = createNewCurrentImplicitThread(_jcoTaskCreateContext, {
					componentIdx: 0,
					isAsync: !1,
					callingWasmExport: !0,
					entryFnName: "<initialize>"
				});
				_initTask0 = task;
				_initTaskID0 = taskID;
				_initThreadID0 = threadID;
				_setGlobalCurrentThreadMeta(CURRENT_TASK_META, {
					componentIdx: 0,
					taskID,
					threadID
				});
			}
			({exports: exports0} = yield instantiateCore(yield module2));
			({exports: exports1} = yield instantiateCore(yield module0, (_setGlobalCurrentThreadMeta(CURRENT_TASK_META, {
				componentIdx: 0,
				taskID: _initTaskID0,
				threadID: _initThreadID0
			}), {
				__proto__: null,
				$root: {
					__proto__: null,
					"[subtask-cancel]": trampoline12,
					"[subtask-drop]": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline13), !0), { _jcoMaySuspend: !1 }),
					"[waitable-join]": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline15), !0), { _jcoMaySuspend: !1 }),
					"[waitable-set-drop]": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline16), !0), { _jcoMaySuspend: !1 }),
					"[waitable-set-new]": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline14), !0), { _jcoMaySuspend: !1 }),
					"[waitable-set-poll]": exports0[33],
					"[waitable-set-wait]": exports0[32]
				},
				env: {
					__proto__: null,
					__wasm_get_stack_pointer: contextSlotAccessor(_jcoThreadLookupContext, {
						componentIdx: 0,
						slot: 0
					}, "get"),
					__wasm_get_tls_base: Object.assign(exports0["$get-tls-base"], { _jcoMaySuspend: !1 }),
					__wasm_set_stack_pointer: contextSlotAccessor(_jcoThreadLookupContext, {
						componentIdx: 0,
						slot: 0
					}, "set"),
					__wasm_set_tls_base: Object.assign(exports0["$set-tls-base"], { _jcoMaySuspend: !1 })
				},
				"wasi:cli/environment@0.3.0": {
					__proto__: null,
					"get-arguments": exports0[2],
					"get-environment": exports0[4]
				},
				"wasi:cli/exit@0.3.0": {
					__proto__: null,
					exit: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline17, !1), { _jcoMaySuspend: !1 }),
					"exit-with-code": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline18, !1), { _jcoMaySuspend: !1 })
				},
				"wasi:cli/stderr@0.3.0": {
					__proto__: null,
					"write-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline20, !1), { _jcoMaySuspend: !1 })
				},
				"wasi:cli/stdin@0.3.0": {
					__proto__: null,
					"[async-lower][future-read-1]read-via-stream": exports0[5],
					"[future-drop-readable-1]read-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline3, !0), { _jcoMaySuspend: !1 }),
					"[stream-drop-readable-0]read-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline2), !0), { _jcoMaySuspend: !1 }),
					"[stream-new-0]read-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline1), !0), { _jcoMaySuspend: !1 }),
					"read-via-stream": exports0[6]
				},
				"wasi:cli/stdout@0.3.0": {
					__proto__: null,
					"[async-lower][future-read-1]write-via-stream": exports0[7],
					"[future-drop-readable-1]write-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline3, !0), { _jcoMaySuspend: !1 }),
					"write-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline19, !1), { _jcoMaySuspend: !1 })
				},
				"wasi:cli/terminal-input@0.3.0": {
					__proto__: null,
					"[resource-drop]terminal-input": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline4), !0), { _jcoMaySuspend: !1 })
				},
				"wasi:cli/terminal-output@0.3.0": {
					__proto__: null,
					"[resource-drop]terminal-output": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline5), !0), { _jcoMaySuspend: !1 })
				},
				"wasi:cli/terminal-stderr@0.3.0": {
					__proto__: null,
					"get-terminal-stderr": exports0[36]
				},
				"wasi:cli/terminal-stdin@0.3.0": {
					__proto__: null,
					"get-terminal-stdin": exports0[34]
				},
				"wasi:cli/terminal-stdout@0.3.0": {
					__proto__: null,
					"get-terminal-stdout": exports0[35]
				},
				"wasi:clocks/monotonic-clock@0.3.0": {
					__proto__: null,
					"[async-lower]wait-for": trampoline24,
					"[async-lower]wait-until": trampoline23,
					"get-resolution": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline22, !1), { _jcoMaySuspend: !1 }),
					now: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline21, !1), { _jcoMaySuspend: !1 })
				},
				"wasi:clocks/system-clock@0.3.0": {
					__proto__: null,
					"get-resolution": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline25, !1), { _jcoMaySuspend: !1 }),
					now: exports0[37]
				},
				"wasi:filesystem/preopens@0.3.0": {
					__proto__: null,
					"get-directories": exports0[38]
				},
				"wasi:filesystem/types@0.3.0": {
					__proto__: null,
					"[async-lower][future-read-1][method]descriptor.read-via-stream": exports0[10],
					"[async-lower][stream-read-0][method]descriptor.read-directory": exports0[11],
					"[async-lower][stream-read-0][method]descriptor.read-via-stream": exports0[8],
					"[async-lower][stream-write-0][method]descriptor.read-via-stream": exports0[9],
					"[future-drop-readable-1][method]descriptor.read-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline10, !0), { _jcoMaySuspend: !1 }),
					"[method]descriptor.advise": exports0[13],
					"[method]descriptor.append-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline27, !1), { _jcoMaySuspend: !1 }),
					"[method]descriptor.create-directory-at": exports0[19],
					"[method]descriptor.get-flags": exports0[14],
					"[method]descriptor.link-at": exports0[23],
					"[method]descriptor.metadata-hash": exports0[30],
					"[method]descriptor.metadata-hash-at": exports0[31],
					"[method]descriptor.open-at": exports0[24],
					"[method]descriptor.read-directory": exports0[17],
					"[method]descriptor.read-via-stream": exports0[12],
					"[method]descriptor.readlink-at": exports0[25],
					"[method]descriptor.remove-directory-at": exports0[26],
					"[method]descriptor.rename-at": exports0[27],
					"[method]descriptor.set-size": exports0[15],
					"[method]descriptor.set-times": exports0[16],
					"[method]descriptor.set-times-at": exports0[22],
					"[method]descriptor.stat": exports0[20],
					"[method]descriptor.stat-at": exports0[21],
					"[method]descriptor.symlink-at": exports0[28],
					"[method]descriptor.sync": exports0[18],
					"[method]descriptor.unlink-file-at": exports0[29],
					"[method]descriptor.write-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline26, !1), { _jcoMaySuspend: !1 }),
					"[resource-drop]descriptor": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline6), !0), { _jcoMaySuspend: !1 }),
					"[stream-cancel-read-0][method]descriptor.read-via-stream": trampoline7,
					"[stream-cancel-write-0][method]descriptor.read-via-stream": trampoline8,
					"[stream-drop-readable-0][method]descriptor.read-directory": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline11), !0), { _jcoMaySuspend: !1 }),
					"[stream-drop-readable-0][method]descriptor.read-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline2), !0), { _jcoMaySuspend: !1 }),
					"[stream-drop-writable-0][method]descriptor.read-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline9), !0), { _jcoMaySuspend: !1 }),
					"[stream-new-0][method]descriptor.read-via-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline1), !0), { _jcoMaySuspend: !1 })
				},
				"wasi:random/insecure-seed@0.3.0": {
					__proto__: null,
					"get-insecure-seed": exports0[0]
				},
				"wasi:random/random@0.3.0": {
					__proto__: null,
					"get-random-u64": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline0, !1), { _jcoMaySuspend: !1 })
				},
				wasi_snapshot_preview1: {
					__proto__: null,
					random_get: exports0[1]
				}
			})));
			({exports: exports2} = yield instantiateCore(yield module1, (_setGlobalCurrentThreadMeta(CURRENT_TASK_META, {
				componentIdx: 0,
				taskID: _initTaskID0,
				threadID: _initThreadID0
			}), {
				__proto__: null,
				__main_module__: {
					__proto__: null,
					cabi_realloc: Object.assign(exports1.cabi_realloc, { _jcoMaySuspend: !1 })
				},
				env: {
					__proto__: null,
					memory: exports1.memory
				},
				"wasi:cli/stderr@0.2.12": {
					__proto__: null,
					"get-stderr": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline30, !1), { _jcoMaySuspend: !1 })
				},
				"wasi:io/error@0.2.12": {
					__proto__: null,
					"[resource-drop]error": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline28), !0), { _jcoMaySuspend: !1 })
				},
				"wasi:io/streams@0.2.12": {
					__proto__: null,
					"[method]output-stream.blocking-write-and-flush": exports0[39],
					"[resource-drop]output-stream": Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline29), !0), { _jcoMaySuspend: !1 })
				},
				"wasi:random/random@0.2.12": {
					__proto__: null,
					"get-random-bytes": exports0[40]
				}
			})));
			memory0 = exports1.memory;
			realloc0 = guardCannotLeave(_jcoThreadLookupContext, 0, (oldPtr, oldSize, align, newSize) => exports0[3](oldPtr, oldSize, align, newSize) >>> 0, !0);
			try {
				let realloc0Promising = guardCannotLeave(_jcoThreadLookupContext, 0, WebAssembly.promising(exports0[3]), !0);
				realloc0Async = async (oldPtr, oldSize, align, newSize) => await realloc0Promising(oldPtr, oldSize, align, newSize) >>> 0;
			} catch {
				realloc0Async = realloc0;
			}
			realloc1 = guardCannotLeave(_jcoThreadLookupContext, 0, (oldPtr, oldSize, align, newSize) => exports0[41](oldPtr, oldSize, align, newSize) >>> 0, !0);
			try {
				guardCannotLeave(_jcoThreadLookupContext, 0, WebAssembly.promising(exports0[41]), !0);
			} catch {}
			({exports: exports3} = yield instantiateCore(yield module3, (_setGlobalCurrentThreadMeta(CURRENT_TASK_META, {
				componentIdx: 0,
				taskID: _initTaskID0,
				threadID: _initThreadID0
			}), {
				__proto__: null,
				actual: {
					__proto__: null,
					0: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline31, !1), { _jcoMaySuspend: !1 }),
					1: exports2.random_get,
					10: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline38, !0), { _jcoMaySuspend: !1 }),
					11: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline39, !0), { _jcoMaySuspend: !1 }),
					12: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline40, !1), { _jcoMaySuspend: !1 }),
					13: trampoline41,
					14: trampoline42,
					15: trampoline43,
					16: trampoline44,
					17: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline45, !1), { _jcoMaySuspend: !1 }),
					18: trampoline46,
					19: trampoline47,
					2: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline32, !1), { _jcoMaySuspend: !1 }),
					20: trampoline48,
					21: trampoline49,
					22: trampoline50,
					23: trampoline51,
					24: trampoline52,
					25: trampoline53,
					26: trampoline54,
					27: trampoline55,
					28: trampoline56,
					29: trampoline57,
					3: Object.assign(exports1.cabi_realloc, { _jcoMaySuspend: !1 }),
					30: trampoline58,
					31: trampoline59,
					32: trampoline60,
					33: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, _guardMayLeave(_jcoComponentMayLeaveContext, 0, trampoline61), !0), { _jcoMaySuspend: !1 }),
					34: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline62, !1), { _jcoMaySuspend: !1 }),
					35: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline63, !1), { _jcoMaySuspend: !1 }),
					36: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline64, !1), { _jcoMaySuspend: !1 }),
					37: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline65, !1), { _jcoMaySuspend: !1 }),
					38: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline66, !1), { _jcoMaySuspend: !1 }),
					39: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline67, !1), { _jcoMaySuspend: !1 }),
					4: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline33, !1), { _jcoMaySuspend: !1 }),
					40: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline68, !1), { _jcoMaySuspend: !1 }),
					41: exports2.cabi_import_realloc,
					5: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline34, !0), { _jcoMaySuspend: !1 }),
					6: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline35, !1), { _jcoMaySuspend: !1 }),
					7: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline34, !0), { _jcoMaySuspend: !1 }),
					8: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline36, !0), { _jcoMaySuspend: !1 }),
					9: Object.assign(_guardTrap(_jcoComponentRecordTrapContext, 0, trampoline37, !0), { _jcoMaySuspend: !1 })
				},
				main: {
					__proto__: null,
					__wasm_task_hook: exports1.__wasm_task_hook,
					cabi_realloc: Object.assign(exports1.cabi_realloc, { _jcoMaySuspend: !1 }),
					"wasi:cli/run@0.3.0#run": exports1["wasi:cli/run@0.3.0#run"]
				},
				shim: {
					__proto__: null,
					$imports: exports0.$imports
				},
				wasi_snapshot_preview1: {
					__proto__: null,
					cabi_import_realloc: exports2.cabi_import_realloc
				}
			})));
			registerGlobalMemoryForComponent(GLOBAL_COMPONENT_MEMORY_MAP, {
				componentIdx: 0,
				memoryIdx: 0,
				memory: memory0
			});
			registerGlobalMemoryForComponent(GLOBAL_COMPONENT_MEMORY_MAP, {
				componentIdx: 0,
				memoryIdx: 0,
				memory: memory0
			});
			registerGlobalMemoryForComponent(GLOBAL_COMPONENT_MEMORY_MAP, {
				componentIdx: 0,
				memoryIdx: 0,
				memory: memory0
			});
		} finally {
			_clearCurrentTask(CURRENT_TASK_META, {
				componentIdx: 0,
				taskID: _initTaskID0,
				threadID: _initThreadID0
			});
			if (_initTask0) {
				_initTask0.resolve([]);
				_initTask0.exit({ skipExclusiveLockCheck: !0 });
			}
		}
		exports3Hook0 = WebAssembly.promising(exports3.hook0);
		let run030 = { run };
		return {
			_util: {
				stop: _stopInstance.bind(void 0, _jcoComponentStopContext),
				whenIdle: _whenIdle.bind(void 0, _jcoComponentIdleContext),
				isComponentError: (value) => value instanceof ComponentError
			},
			run: run030,
			"wasi:cli/run@0.3.0": run030
		};
	})();
	let promise, resolve, reject;
	function normalizeInstantiationError(e) {
		if (WebAssembly !== void 0 && typeof WebAssembly.SuspendError == "function" && e instanceof WebAssembly.SuspendError) return new WebAssembly.RuntimeError("cannot block a synchronous task before returning");
		return e;
	}
	function runNext(value) {
		try {
			let done;
			do
				({value, done} = gen.next(value));
			while (!(value instanceof Promise) && !done);
			if (done) return resolve ? resolve(value) : value;
			promise ||= new Promise((_resolve, _reject) => (resolve = _resolve, reject = _reject));
			value.then(runNext, (e) => reject(normalizeInstantiationError(e)));
		} catch (e) {
			e = normalizeInstantiationError(e);
			if (reject) reject(e);
			else throw e;
		}
	}
	let maybeSyncReturn = runNext(null);
	return promise || maybeSyncReturn;
}
export const _util = {};
