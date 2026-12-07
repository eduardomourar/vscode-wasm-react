import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const MIME_TYPES: Record<string, string> = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.mjs': 'text/javascript; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
	'.map': 'application/json; charset=utf-8',
	'.wasm': 'application/wasm',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.ico': 'image/x-icon',
	'.woff': 'font/woff',
	'.woff2': 'font/woff2',
	'.ttf': 'font/ttf'
};

export interface StaticServerHandle {
	close(): Promise<void>;
}

/**
 * Serves a build-host output directory with the Cross-Origin-Opener-Policy/
 * Cross-Origin-Embedder-Policy headers it needs for SharedArrayBuffer - the
 * same headers coi-serviceworker.js fakes for static hosts that can't set
 * response headers themselves. A real HTTP server can just set them.
 */
export async function serveStatic(rootDir: string, port: number): Promise<StaticServerHandle> {
	const server = http.createServer((req, res) => {
		const requestPath = decodeURIComponent((req.url ?? '/').split('?')[0]);
		const resolved = path.normalize(path.join(rootDir, requestPath === '/' ? 'index.html' : requestPath));
		if (!resolved.startsWith(rootDir)) {
			res.writeHead(403).end();
			return;
		}
		fs.readFile(resolved, (error, data) => {
			if (error) {
				res.writeHead(404).end();
				return;
			}
			res.writeHead(200, {
				'Content-Type': MIME_TYPES[path.extname(resolved)] ?? 'application/octet-stream',
				'Cross-Origin-Opener-Policy': 'same-origin',
				'Cross-Origin-Embedder-Policy': 'require-corp'
			});
			res.end(data);
		});
	});
	await new Promise<void>((resolve) => server.listen(port, resolve));
	return {
		close: () => new Promise<void>((resolve) => server.close(() => resolve()))
	};
}
