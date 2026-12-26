"use strict";
/**
 * Runs inside a dedicated Web Worker, hosting exactly ONE emulator
 * service's wasm component instance - started lazily by
 * `external-dispatch-bridge.ts`'s `workerClientFor()` for authorities
 * listed in `WORKER_OFFLOADED_AUTHORITIES`, to move that service's own
 * wasm/JSPI activity off the extension-host's single "LocalWebWorker"
 * JS thread, which otherwise runs tofu + the aws-provider component +
 * every emulator service a deploy touches, all in one event loop.
 *
 * Protocol: the main worker posts `{ id, method, url, headers,
 * bodyBuffer }` (bodyBuffer is `null` or an ArrayBuffer, transferred);
 * this worker replies `{ id, status, statusText, headers, bodyBuffer }`
 * (bodyBuffer transferred back). `AUTHORITY_MODULE_PATH`/`authority` are
 * fixed per worker instance, set by the first `init` message.
 */
let clientPromise;
// Both paths must be absolute: this script runs via `importScripts()` as a
// cross-origin classic script, so dynamic `import()`'s base URL is
// `about:blank` here - even a same-directory relative specifier would fail.
function clientFor(modulePath, p3HttpModulePath) {
    if (!clientPromise) {
        clientPromise = Promise.all([
            import(/* @vite-ignore */ p3HttpModulePath),
            import(/* @vite-ignore */ modulePath),
        ]).then(([{ P3InMemoryHttpClient }, { handler }]) => new P3InMemoryHttpClient(handler));
    }
    return clientPromise;
}
// Outbound `fetch` calls a component makes (CloudFormation reading a Lambda zip from S3
// through `127.0.0.1:<port>`, for one) must reach the dispatch bridge's patched
// `globalThis.fetch`, which only exists on the main thread. Without this relay they would
// leave through this worker's own unpatched `fetch` and hit the real network.
const outboundPending = new Map();
let nextOutboundId = 1;
globalThis.fetch = async (input, init) => {
    const request = input instanceof Request ? input : new Request(input, init);
    const bodyBuffer = request.body ? await request.clone().arrayBuffer() : null;
    const id = nextOutboundId++;
    return new Promise((resolve, reject) => {
        outboundPending.set(id, { resolve, reject });
        self.postMessage({
            type: 'outbound-fetch',
            id,
            method: request.method,
            url: request.url,
            headers: [...request.headers.entries()],
            bodyBuffer,
        }, bodyBuffer ? [bodyBuffer] : []);
    });
};
let modulePath;
let p3HttpModulePath;
self.addEventListener('message', (event) => {
    const message = event.data;
    if (message.type === 'init') {
        modulePath = message.modulePath;
        p3HttpModulePath = message.p3HttpModulePath;
        clientFor(modulePath, p3HttpModulePath);
        return;
    }
    if (message.type === 'outbound-response') {
        const waiter = outboundPending.get(message.id);
        if (!waiter) {
            return;
        }
        outboundPending.delete(message.id);
        if (message.error !== undefined) {
            waiter.reject(new Error(message.error));
            return;
        }
        const status = message.status ?? 500;
        const isNullBodyStatus = status === 204 || status === 205 || status === 304;
        waiter.resolve(new Response(isNullBodyStatus ? null : message.bodyBuffer, {
            status,
            statusText: message.statusText,
            headers: message.headers,
        }));
        return;
    }
    if (message.type === 'fetch') {
        const { id, method, url, headers, bodyBuffer } = message;
        void (async () => {
            try {
                if (!modulePath || !p3HttpModulePath) {
                    throw new Error('emulator-offload-worker: fetch received before init');
                }
                const client = await clientFor(modulePath, p3HttpModulePath);
                const hasBody = bodyBuffer !== null && method !== 'GET' && method !== 'HEAD';
                const request = new Request(url, {
                    method,
                    headers,
                    body: hasBody ? bodyBuffer : undefined,
                });
                const response = await client.fetch(request);
                const responseBody = await response.arrayBuffer();
                self.postMessage({
                    id,
                    status: response.status,
                    statusText: response.statusText,
                    headers: [...response.headers.entries()],
                    bodyBuffer: responseBody,
                }, { transfer: responseBody.byteLength > 0 ? [responseBody] : [] });
            }
            catch (error) {
                self.postMessage({
                    id,
                    error: error instanceof Error ? error.message : String(error),
                });
            }
        })();
    }
});
//# sourceMappingURL=emulator-offload-worker.js.map