import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

import pinned from './pinned-build.json' with { type: 'json' };

const require = createRequire(import.meta.url);

export interface VscodeBuildRef {
	quality?: string;
	commit?: string;
}

const DEFAULT_CACHE_DIR = path.join(os.homedir(), '.cache', 'vscode-wasm-react');

/**
 * Fetches (or reuses an already-cached) VS Code web build, pinned by default
 * to the commit this package is built against (see pinned-build.json - the
 * same commit `aws-cdk`'s `serve.mjs` prototype and `terraconstructs-website`'s
 * current vendored snapshot already happen to agree on, so day-one output
 * matches the known-good build both sites run today).
 *
 * Wraps @vscode/test-web's own downloadAndUnzipVSCode - the same function
 * aws-cdk's serve.mjs already uses - rather than reimplementing fetching or
 * caching.
 */
export async function pinnedVscodeBuild(cacheDir = DEFAULT_CACHE_DIR, override: VscodeBuildRef = {}) {
	const download = require('@vscode/test-web/out/server/download.js');
	const quality = override.quality ?? pinned.quality;
	const commit = override.commit ?? pinned.commit;
	return download.downloadAndUnzipVSCode(cacheDir, quality, commit);
}
