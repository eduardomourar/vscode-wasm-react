// Node-only - exported under the "vscode-wasm-react/dev-server" subpath so a
// browser bundle consuming the main "vscode-wasm-react" entry point never
// pulls in @vscode/test-web or Node's fs/path/module machinery.
//
// Wraps @vscode/test-web's own runServer the same way the aws-cdk prototype's
// serve.mjs already does (confirmed against that script directly), so local
// dev and the generated static bundle share one extension-resolution shape.
// Unlike serve.mjs, every extension here goes through extensionPaths - none
// of them is "the thing being developed" in the way serve.mjs singled
// webshell out via extensionDevelopmentPath, so there's no reason to give
// one extension different (and less predictable) dev-mode treatment here.
import { createRequire } from 'node:module';
import path from 'node:path';

import { resolveExtension, pinnedVscodeBuild, type ExtensionSpec, type VscodeBuildRef } from 'vscode-wasm-react-cli';

const require = createRequire(import.meta.url);

export interface RunDevServerOptions {
	/** Consumer-supplied extension(s) - a filesystem path, or an npm package name resolvable via require.resolve. */
	extensions: ExtensionSpec[];
	/** Workspace seed files, written to a temp folder and mounted via folderMountPath - a real dev server has no host page to relay a runtime seed message to, unlike the static bundle. */
	seedFiles?: ReadonlyArray<readonly [path: string, content: string]>;
	host?: string;
	port?: number;
	/** Defaults to a project-local cache dir; see fetch-vscode-web.ts. */
	cacheDir?: string;
	build?: VscodeBuildRef;
}

async function writeSeedFolder(seedFiles: ReadonlyArray<readonly [path: string, content: string]>): Promise<string> {
	const fs = await import('node:fs/promises');
	const os = await import('node:os');
	const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'vscode-wasm-react-seed-'));
	for (const [relPath, content] of seedFiles) {
		const target = path.join(dir, relPath);
		await fs.mkdir(path.dirname(target), { recursive: true });
		await fs.writeFile(target, content, 'utf8');
	}
	return dir;
}

export interface DevServerHandle {
	close(): void;
	/** Absolute path of the mounted workspace, when seedFiles was given - lets a caller edit files in place during a live session. */
	workspacePath?: string;
}

export async function runDevServer(options: RunDevServerOptions): Promise<DevServerHandle> {
	const testWeb = require('@vscode/test-web/out/server/main.js');
	const hostAssets = require.resolve('vscode-wasm-react-host-assets/package.json');
	const vendorDir = path.join(path.dirname(hostAssets), 'vendor');

	const extensionPaths = [
		path.join(vendorDir, 'wasm-wasi-core'),
		path.join(vendorDir, 'webshell'),
		...(await Promise.all(options.extensions.map(resolveExtension))),
		require.resolve('ext-bootstrap/package.json').replace(/\/package\.json$/, ''),
		require.resolve('ext-memfs-bridge/package.json').replace(/\/package\.json$/, '')
	];

	const folderMountPath = options.seedFiles !== undefined ? await writeSeedFolder(options.seedFiles) : undefined;
	const build = await pinnedVscodeBuild(options.cacheDir, options.build);

	const host = options.host ?? 'localhost';
	const port = options.port ?? 3000;
	// @vscode/test-web only auto-detects ESM for build.type 'sources' - for
	// 'static' (our case, a pinned downloaded build) it trusts `esm` as-is,
	// defaulting to the old AMD workbench that recent VS Code builds no
	// longer ship.
	const server: DevServerHandle = await testWeb.runServer(host, port, {
		extensionPaths,
		folderMountPath,
		coi: true,
		esm: true,
		build
	});
	// eslint-disable-next-line no-console
	console.log(`vscode-wasm-react dev server: http://${host}:${port}`);
	server.workspacePath = folderMountPath;
	return server;
}
