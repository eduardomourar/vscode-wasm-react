const vscode = require('vscode');

function normalize(p) {
	if (!p.startsWith('/')) p = '/' + p;
	if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
	return p;
}

function parent(p) {
	if (p === '/') return null;
	const i = p.lastIndexOf('/');
	return i === 0 ? '/' : p.slice(0, i);
}

class MemFS {
	constructor() {
		this.files = new Map();
		this.emitter = new vscode.EventEmitter();
		this.onDidChangeFile = this.emitter.event;
		this.files.set('/', { type: vscode.FileType.Directory, ctime: Date.now(), mtime: Date.now(), size: 0, children: new Set() });
		this.files.set('/workspace', { type: vscode.FileType.Directory, ctime: Date.now(), mtime: Date.now(), size: 0, children: new Set() });
		this.files.get('/').children.add('workspace');
	}
	/** Creates `p`'s missing parent directories and registers it as a child of its parent - shared by seed()/seedManifest(), which only differ in what entry they then set at `p`. Returns `p`'s parent path. */
	ensurePath(p) {
		const par = parent(p);
		let dir = par;
		const toCreate = [];
		while (dir !== null && !this.files.has(dir)) {
			toCreate.unshift(dir);
			dir = parent(dir);
		}
		for (const d of toCreate) {
			this.files.set(d, { type: vscode.FileType.Directory, ctime: Date.now(), mtime: Date.now(), size: 0, children: new Set() });
		}
		for (const d of toCreate) {
			const dPar = parent(d);
			if (dPar !== null) {
				this.files.get(dPar).children.add(d.slice(dPar.length === 1 ? 1 : dPar.length + 1));
			}
		}
		return par;
	}
	/** Pre-populates the workspace from a (relativePath, textContent) list, creating parent directories as needed. */
	seed(entries) {
		const encoder = new TextEncoder();
		for (const [relPath, content] of entries) {
			const p = normalize('/workspace/' + relPath);
			const par = this.ensurePath(p);
			const bytes = encoder.encode(content);
			this.files.set(p, { type: vscode.FileType.File, ctime: Date.now(), mtime: Date.now(), size: bytes.byteLength, content: bytes });
			this.files.get(par).children.add(p.slice(par.length === 1 ? 1 : par.length + 1));
			this.emitter.fire([{ type: vscode.FileChangeType.Created, uri: vscode.Uri.parse('memfs:' + p) }]);
		}
	}
	/**
	 * Adds (relativePath, byteSize) entries to the tree without their
	 * content - e.g. a `node_modules` closure too large to inline, where
	 * most files are never read by a given run. `readFile()` fetches a
	 * given entry's real bytes from `${baseUrl}/${relPath}` lazily, the
	 * first time something actually reads it, and caches the result.
	 */
	seedManifest(entries, baseUrl) {
		const base = baseUrl.replace(/\/$/, '');
		for (const [relPath, size] of entries) {
			const p = normalize('/workspace/' + relPath);
			const par = this.ensurePath(p);
			const remoteUrl = base + '/' + relPath.split('/').map(encodeURIComponent).join('/');
			this.files.set(p, { type: vscode.FileType.File, ctime: Date.now(), mtime: Date.now(), size, remoteUrl });
			this.files.get(par).children.add(p.slice(par.length === 1 ? 1 : par.length + 1));
			this.emitter.fire([{ type: vscode.FileChangeType.Created, uri: vscode.Uri.parse('memfs:' + p) }]);
		}
	}
	/** Discards every file currently under /workspace, then seeds fresh from `entries` - the "replace" semantics a new seedFiles value gets (see vscode-wasm-react's VscodeWasmPlayground.seedFiles doc). */
	replaceSeed(entries) {
		for (const path of [...this.files.keys()]) {
			if (path !== '/' && path !== '/workspace') this.files.delete(path);
		}
		this.files.get('/workspace').children.clear();
		this.emitter.fire([{ type: vscode.FileChangeType.Changed, uri: vscode.Uri.parse('memfs:/workspace') }]);
		this.seed(entries);
	}
	watch() {
		return new vscode.Disposable(() => {});
	}
	stat(uri) {
		const p = normalize(uri.path);
		const entry = this.files.get(p);
		if (!entry) throw vscode.FileSystemError.FileNotFound(uri);
		return { type: entry.type, ctime: entry.ctime, mtime: entry.mtime, size: entry.size };
	}
	readDirectory(uri) {
		const p = normalize(uri.path);
		const entry = this.files.get(p);
		if (!entry || entry.type !== vscode.FileType.Directory) throw vscode.FileSystemError.FileNotADirectory(uri);
		return [...entry.children].map((name) => {
			const child = this.files.get(p === '/' ? `/${name}` : `${p}/${name}`);
			return [name, child.type];
		});
	}
	createDirectory(uri) {
		const p = normalize(uri.path);
		if (this.files.has(p)) return;
		this.files.set(p, { type: vscode.FileType.Directory, ctime: Date.now(), mtime: Date.now(), size: 0, children: new Set() });
		const par = parent(p);
		if (par !== null) {
			const parentEntry = this.files.get(par);
			parentEntry.children.add(p.slice(par.length === 1 ? 1 : par.length + 1));
		}
		this.emitter.fire([{ type: vscode.FileChangeType.Created, uri }]);
	}
	readFile(uri) {
		const p = normalize(uri.path);
		const entry = this.files.get(p);
		if (!entry || entry.type !== vscode.FileType.File) throw vscode.FileSystemError.FileNotFound(uri);
		if (entry.content !== undefined) return entry.content;
		return this.fetchContent(entry);
	}
	/** Lazily fetches and caches a seedManifest entry's bytes - concurrent reads of the same not-yet-loaded file share one in-flight fetch instead of issuing duplicate requests. */
	fetchContent(entry) {
		if (entry.pending === undefined) {
			entry.pending = fetch(entry.remoteUrl)
				.then((response) => {
					if (!response.ok) throw new Error(`ext-memfs-bridge: fetch ${entry.remoteUrl} failed: ${response.status}`);
					return response.arrayBuffer();
				})
				.then((buffer) => {
					entry.content = new Uint8Array(buffer);
					return entry.content;
				})
				.finally(() => {
					entry.pending = undefined;
				});
		}
		return entry.pending;
	}
	writeFile(uri, content, options) {
		const p = normalize(uri.path);
		let entry = this.files.get(p);
		if (!entry) {
			if (!options.create) throw vscode.FileSystemError.FileNotFound(uri);
			const par = parent(p);
			if (par !== null) {
				if (!this.files.has(par)) this.createDirectory(uri.with({ path: par }));
				this.files.get(par).children.add(p.slice(par.length === 1 ? 1 : par.length + 1));
			}
			entry = { type: vscode.FileType.File, ctime: Date.now(), mtime: Date.now(), size: 0, content: new Uint8Array() };
			this.files.set(p, entry);
			this.emitter.fire([{ type: vscode.FileChangeType.Created, uri }]);
		} else if (!options.overwrite) {
			throw vscode.FileSystemError.FileExists(uri);
		}
		entry.content = content;
		entry.size = content.byteLength;
		entry.mtime = Date.now();
		this.emitter.fire([{ type: vscode.FileChangeType.Changed, uri }]);
	}
	delete(uri) {
		const p = normalize(uri.path);
		this.files.delete(p);
		const par = parent(p);
		if (par !== null) {
			this.files.get(par)?.children.delete(p.slice(par.length === 1 ? 1 : par.length + 1));
		}
		this.emitter.fire([{ type: vscode.FileChangeType.Deleted, uri }]);
	}
	rename(oldUri, newUri) {
		const oldPath = normalize(oldUri.path);
		const newPath = normalize(newUri.path);
		const entry = this.files.get(oldPath);
		if (!entry) throw vscode.FileSystemError.FileNotFound(oldUri);
		this.delete(oldUri);
		this.files.set(newPath, entry);
		const par = parent(newPath);
		if (par !== null) {
			if (!this.files.has(par)) this.createDirectory(newUri.with({ path: par }));
			this.files.get(par).children.add(newPath.slice(par.length === 1 ? 1 : par.length + 1));
		}
		this.emitter.fire([{ type: vscode.FileChangeType.Created, uri: newUri }]);
	}
}

function activate(context) {
	const provider = new MemFS();
	context.subscriptions.push(vscode.workspace.registerFileSystemProvider('memfs', provider, { isCaseSensitive: true }));

	// Two-way relay with the embedding page (see vscode-wasm-react-host-assets'
	// index.html template): seed/open-file requests come in, ready/error
	// notifications go out. The extension host is a Web Worker with no
	// window/postMessage, so BroadcastChannel is what's available on both sides.
	//
	// "open-file" is handled by calling the real vscode.window.showTextDocument
	// API, not the embedder's own commands.executeCommand('vscode.open', ...),
	// which reproducibly fails for memfs: resources in this build - this
	// extension-side path is the same one a real Explorer click uses, and that
	// always works.
	try {
		const channel = new BroadcastChannel('playground');
		channel.onmessage = (event) => {
			const data = event.data;
			if (data?.type === 'open-file' && typeof data.path === 'string') {
				const uri = vscode.Uri.parse('memfs:/workspace/' + data.path);
				vscode.window.showTextDocument(uri).then(undefined, (e) => {
					console.error('ext-memfs-bridge: could not open', data.path, e);
				});
			} else if (data?.type === 'seed' && Array.isArray(data.files)) {
				provider.replaceSeed(data.files);
			} else if (data?.type === 'seed-manifest' && typeof data.baseUrl === 'string' && Array.isArray(data.files)) {
				provider.seedManifest(data.files, data.baseUrl);
			}
		};
		context.subscriptions.push({ dispose: () => channel.close() });
		channel.postMessage({ type: 'ready' });
	} catch (e) {
		console.error('ext-memfs-bridge: BroadcastChannel setup failed', e);
		try {
			new BroadcastChannel('playground').postMessage({ type: 'error', message: String(e) });
		} catch {
			// Nothing else to relay through if BroadcastChannel itself is unavailable.
		}
	}
}

module.exports = { activate };
