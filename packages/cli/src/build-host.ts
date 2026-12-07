import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import path from 'node:path';

import { resolveExtension, type ExtensionSpec } from './resolve-extension.js';
import { pinnedVscodeBuild, type VscodeBuildRef } from './fetch-vscode-web.js';

const require = createRequire(import.meta.url);

export interface BuildHostOptions {
	/** Output directory - produced self-contained, publishable independent of the VS Code build cache's lifetime. */
	out: string;
	/** Consumer-supplied extension(s), in addition to the generic ones this package always includes (wasm-wasi-core, webshell, ext-bootstrap, ext-memfs-bridge). */
	extensions?: ExtensionSpec[];
	cacheDir?: string;
	build?: VscodeBuildRef;
}

async function copyDir(src: string, dest: string): Promise<void> {
	await fs.cp(src, dest, { recursive: true });
}

function hostAssetsDir(): string {
	const manifestPath = require.resolve('vscode-wasm-react-host-assets/package.json');
	return path.dirname(manifestPath);
}

function extensionManifestEntries(count: number): string {
	const entries = Array.from({ length: count }, (_, index) => ({
		scheme: '__PG_SCHEME__',
		authority: '__PG_HOST__',
		path: `__PG_PATH_BASE__/static/extensions/${index}`
	}));
	// The surrounding data-settings attribute is itself HTML-entity-escaped
	// (uses &quot; for every "), so this substitution has to match that
	// escaping - the browser unescapes the whole attribute once, as one
	// string, before JSON.parse ever sees it.
	return JSON.stringify(entries).replace(/"/g, '&quot;');
}

/**
 * Builds a self-contained, deployable static bundle: an index.html generated
 * from vscode-wasm-react-host-assets' template, coi-serviceworker.js, the
 * resolved extension list copied into static/extensions/0..N, and the pinned
 * VS Code web build copied (not symlinked) into static/build.
 */
export async function buildHost(options: BuildHostOptions): Promise<void> {
	const assetsDir = hostAssetsDir();
	const vendorDir = path.join(assetsDir, 'vendor');

	const extensionDirs = [
		path.join(vendorDir, 'wasm-wasi-core'),
		path.join(vendorDir, 'webshell'),
		...(await Promise.all((options.extensions ?? []).map(resolveExtension))),
		path.dirname(require.resolve('ext-bootstrap/package.json')),
		path.dirname(require.resolve('ext-memfs-bridge/package.json'))
	];

	await fs.mkdir(options.out, { recursive: true });

	const staticDir = path.join(options.out, 'static');
	const extensionsDir = path.join(staticDir, 'extensions');
	await fs.mkdir(extensionsDir, { recursive: true });
	await Promise.all(extensionDirs.map((dir, index) => copyDir(dir, path.join(extensionsDir, String(index)))));

	const build = await pinnedVscodeBuild(options.cacheDir, options.build);
	await copyDir(build.location, path.join(staticDir, 'build'));

	await fs.copyFile(path.join(assetsDir, 'coi-serviceworker.js'), path.join(options.out, 'coi-serviceworker.js'));

	const template = await fs.readFile(path.join(assetsDir, 'templates', 'index.html'), 'utf8');
	// Matches only the real data-settings occurrence, not the token's own
	// name in the explanatory comment above it - a plain string .replace()
	// would hit that first and never reach the one that matters.
	const html = template.replace(
		'&quot;additionalBuiltinExtensions&quot;:__PG_EXTENSIONS__',
		`&quot;additionalBuiltinExtensions&quot;:${extensionManifestEntries(extensionDirs.length)}`
	);
	await fs.writeFile(path.join(options.out, 'index.html'), html, 'utf8');
}
