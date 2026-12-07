#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = fileURLToPath(new URL('..', import.meta.url));
const VENDOR_DIR = path.join(REPO_ROOT, 'packages', 'host-assets', 'vendor');
const PIN_FILE = path.join(VENDOR_DIR, 'pinned-commit.json');
const DEFAULT_REPO = 'https://github.com/microsoft/vscode-wasm.git';
const EXTENSIONS = ['wasm-wasi-core', 'webshell'];

function printUsage() {
	console.log(`Usage: node tools/vendor-vscode-wasm.mjs [options]

Refreshes packages/host-assets/vendor/{wasm-wasi-core,webshell} from a
vscode-wasm checkout - either a local one already on disk, or a fresh
clone of a pinned commit from GitHub.

  --source <local|github>  Where to read vscode-wasm from (default: github)
  --path <dir>              Local vscode-wasm checkout (required for --source local)
  --repo <url>               Git remote to clone (default: ${DEFAULT_REPO})
  --commit <sha>             Commit to vendor (default: commit in pinned-commit.json)
  --build                    Rebuild dist/web before copying (default: on for github, off for local)
  --no-build                 Skip the build step; copy whatever dist/web already has
  --no-install                Skip "npm install" before building
  --keep-tmp                  Keep the temporary clone instead of deleting it
`);
}

function parseArgs(argv) {
	const options = { source: 'github', install: true, keepTmp: false };
	for (let i = 0; i < argv.length; i++) {
		const arg = argv[i];
		if (arg === '--help' || arg === '-h') {
			printUsage();
			process.exit(0);
		} else if (arg === '--source') options.source = argv[++i];
		else if (arg === '--path') options.path = argv[++i];
		else if (arg === '--repo') options.repo = argv[++i];
		else if (arg === '--commit') options.commit = argv[++i];
		else if (arg === '--build') options.build = true;
		else if (arg === '--no-build') options.build = false;
		else if (arg === '--no-install') options.install = false;
		else if (arg === '--keep-tmp') options.keepTmp = true;
		else {
			console.error(`vendor-vscode-wasm: unrecognized argument ${arg}`);
			process.exit(1);
		}
	}
	if (options.source !== 'local' && options.source !== 'github') {
		console.error(`vendor-vscode-wasm: --source must be "local" or "github", got "${options.source}"`);
		process.exit(1);
	}
	if (options.source === 'local' && !options.path) {
		console.error('vendor-vscode-wasm: --path <dir> is required with --source local');
		process.exit(1);
	}
	return options;
}

function readPin() {
	if (!fs.existsSync(PIN_FILE)) return undefined;
	return JSON.parse(fs.readFileSync(PIN_FILE, 'utf8'));
}

function run(command, args, cwd) {
	console.log(`$ ${command} ${args.join(' ')}${cwd ? ` (in ${cwd})` : ''}`);
	execFileSync(command, args, { cwd, stdio: 'inherit' });
}

function git(args, cwd) {
	return execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
}

function resolveLocalSource(options) {
	const dir = path.resolve(options.path);
	for (const ext of EXTENSIONS) {
		if (!fs.existsSync(path.join(dir, ext, 'package.json'))) {
			throw new Error(`vendor-vscode-wasm: ${dir} does not look like a vscode-wasm checkout (missing ${ext}/package.json)`);
		}
	}
	let commit;
	let repo;
	try {
		commit = git(['rev-parse', 'HEAD'], dir);
		repo = git(['remote', 'get-url', 'origin'], dir);
		const dirty = git(['status', '--porcelain', '--', ...EXTENSIONS], dir);
		if (dirty) {
			console.warn(`vendor-vscode-wasm: warning - ${dir} has uncommitted changes under ${EXTENSIONS.join(', ')}; vendoring unreviewed source`);
		}
	} catch {
		// Not a git checkout, or no "origin" remote - commit/repo stay unrecorded.
	}
	return { dir, commit, repo: options.repo ?? repo, cleanup: () => {} };
}

function resolveGithubSource(options) {
	const repo = options.repo ?? readPin()?.repo ?? DEFAULT_REPO;
	const commit = options.commit ?? readPin()?.commit;
	if (!commit) {
		throw new Error('vendor-vscode-wasm: --commit <sha> is required with --source github (no pinned commit found in pinned-commit.json)');
	}
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vendor-vscode-wasm-'));
	run('git', ['init', '-q', dir]);
	run('git', ['-C', dir, 'remote', 'add', 'origin', repo]);
	run('git', ['-C', dir, 'fetch', '--depth', '1', 'origin', commit]);
	run('git', ['-C', dir, 'checkout', '-q', 'FETCH_HEAD']);
	const resolvedCommit = git(['rev-parse', 'HEAD'], dir);
	return {
		dir,
		commit: resolvedCommit,
		repo,
		cleanup: () => {
			if (options.keepTmp) {
				console.log(`vendor-vscode-wasm: kept clone at ${dir}`);
				return;
			}
			fs.rmSync(dir, { recursive: true, force: true });
		}
	};
}

function buildExtension(repoDir, ext) {
	run('node', ['bin/esbuild.js'], path.join(repoDir, ext));
}

function copyDistWeb(repoDir, ext) {
	const srcWebDir = path.join(repoDir, ext, 'dist', 'web');
	const destWebDir = path.join(VENDOR_DIR, ext, 'dist', 'web');
	if (!fs.existsSync(srcWebDir)) {
		throw new Error(`vendor-vscode-wasm: ${srcWebDir} does not exist - pass --build to compile it first`);
	}
	fs.rmSync(destWebDir, { recursive: true, force: true });
	fs.mkdirSync(destWebDir, { recursive: true });
	for (const entry of fs.readdirSync(srcWebDir, { withFileTypes: true })) {
		// Skips dist/web/test: the extension's own test fixtures, not part of the runtime bundle.
		if (!entry.isFile()) continue;
		fs.copyFileSync(path.join(srcWebDir, entry.name), path.join(destWebDir, entry.name));
	}
	fs.copyFileSync(path.join(repoDir, ext, 'package.json'), path.join(VENDOR_DIR, ext, 'package.json'));
}

function extensionVersion(ext) {
	const pkg = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, ext, 'package.json'), 'utf8'));
	return pkg.version;
}

async function main() {
	const options = parseArgs(process.argv.slice(2));
	const source = options.source === 'local' ? resolveLocalSource(options) : resolveGithubSource(options);
	const shouldBuild = options.build ?? options.source === 'github';

	try {
		if (shouldBuild) {
			if (options.install) {
				run('npm', ['install', '--no-audit', '--no-fund'], source.dir);
				// vscode-wasm cross-links its own sibling packages (e.g. @vscode/wasm-wasi) by
				// symlinking over whatever "npm install" resolved from the registry - run it
				// explicitly rather than relying on it happening as a side effect of install order.
				run('npm', ['run', 'symlink'], source.dir);
			}
			// esbuild bundles each extension against those sibling packages through their lib/
			// output, which symlinking only exposes the path to - tsc -b across the whole
			// solution still has to produce it.
			run('npm', ['run', 'compile'], source.dir);
			for (const ext of EXTENSIONS) buildExtension(source.dir, ext);
		}
		for (const ext of EXTENSIONS) copyDistWeb(source.dir, ext);

		const pin = {
			repo: source.repo ?? DEFAULT_REPO,
			commit: source.commit ?? null,
			extensions: Object.fromEntries(EXTENSIONS.map((ext) => [ext, extensionVersion(ext)])),
			vendoredAt: new Date().toISOString()
		};
		fs.writeFileSync(PIN_FILE, `${JSON.stringify(pin, null, '\t')}\n`);
		console.log(`vendor-vscode-wasm: updated ${EXTENSIONS.join(', ')} (${path.relative(REPO_ROOT, PIN_FILE)})`);
	} finally {
		source.cleanup();
	}
}

main().catch((error) => {
	console.error(error.message ?? error);
	process.exitCode = 1;
});
