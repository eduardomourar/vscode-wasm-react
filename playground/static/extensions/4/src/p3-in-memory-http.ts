// A fetch-like bridge for invoking a `wasi:http/handler@0.3.0` component export
// directly from JS, mirroring `@bytecodealliance/preview2-shim/in-memory-http`'s
// `InMemoryHttpClient` but built against `preview3-shim`'s `Request`/`Response`/
// `Fields` classes (plain JS classes, not preview2-shim's resource-handle types),
// since a wasip3 component's `handle` export takes/returns those directly.
// Compiled (via `bin/esbuild.js`'s `bundle: false` pass) straight into `wasm/`, loaded by
// the browser as a plain ES module with no bundler in the loop - so unlike a normal TS
// import, this has to be the real relative path to the bundled, self-contained copy
// `bin/esbuild.js emulator` writes to `wasm/shim/` (see that script for why: the
// package's own bare specifier isn't enough, since its browser build has an internal
// bare-specifier dependency on `@bytecodealliance/preview2-shim` that only bundling
// resolves).
import { types } from './shim/preview3-shim/http.js';
import type { Method, Scheme } from '@bytecodealliance/preview3-shim/interfaces/wasi-http-types';

const { Fields, Request, Response } = types;

type WitRequest = InstanceType<typeof Request>;
type WitResponse = InstanceType<typeof Response>;
type HandlerFn = (request: WitRequest) => WitResponse | Promise<WitResponse>;
export type Handler = HandlerFn | { handle: HandlerFn };

const KNOWN_METHODS = ['get', 'head', 'post', 'put', 'delete', 'connect', 'options', 'trace', 'patch'] as const;

function headersToFieldEntries(headers: Headers): Array<[string, Uint8Array]> {
	const entries: Array<[string, Uint8Array]> = [];
	for (const [name, value] of headers.entries()) {
		entries.push([name, new TextEncoder().encode(value)]);
	}
	return entries;
}

function methodToWit(method: string): Method {
	const tag = method.toLowerCase();
	return (KNOWN_METHODS as readonly string[]).includes(tag) ? ({ tag } as Method) : { tag: 'other', val: method };
}

function schemeToWit(protocol: string): Scheme {
	if (protocol === 'https:') return { tag: 'HTTPS' };
	if (protocol === 'http:') return { tag: 'HTTP' };
	return { tag: 'other', val: protocol.replace(/:$/, '') };
}

// jco lifts a wasip3 `stream<u8>` into its own async-iterable `Stream` class, not a native
// `ReadableStream` — passing that straight to the `Response` constructor isn't a body type it
// understands, so it silently stringifies the object instead of streaming bytes. Pump the
// async iterator into a real `ReadableStream` so callers (the AWS SDK's body parser, here) see
// real bytes.
function toNativeReadableStream(contents: AsyncIterable<number | Uint8Array>): ReadableStream<Uint8Array> {
	const iterator = contents[Symbol.asyncIterator]();
	return new ReadableStream<Uint8Array>({
		async pull(controller) {
			const { done, value } = await iterator.next();
			if (done) {
				controller.close();
				return;
			}
			controller.enqueue(value instanceof Uint8Array ? value : new Uint8Array(value));
		},
		async cancel(reason) {
			await iterator.return?.(reason);
		},
	});
}

export class P3InMemoryHttpClient {
	#handler: HandlerFn;

	constructor(handler: Handler) {
		this.#handler = typeof handler === 'function' ? handler : handler.handle.bind(handler);
	}

	async fetch(fetchRequest: Request): Promise<Response> {
		const url = new URL(fetchRequest.url);
		const headers = Fields.fromList(headersToFieldEntries(fetchRequest.headers));
		const contents = fetchRequest.body ?? undefined;
		const [witRequest] = Request.new(headers, contents, Promise.resolve({ tag: 'ok', val: undefined }), undefined);
		witRequest.setMethod(methodToWit(fetchRequest.method));
		witRequest.setScheme(schemeToWit(url.protocol));
		witRequest.setAuthority(url.host);
		witRequest.setPathWithQuery(url.pathname + (url.search || ''));

		const witResponse = await this.#handler(witRequest);

		const [bodyStream] = Response.consumeBody(witResponse, Promise.resolve({ tag: 'ok', val: undefined }));
		const responseHeaders = new globalThis.Headers();
		for (const [name, value] of witResponse.getHeaders().copyAll()) {
			responseHeaders.append(name, new TextDecoder().decode(value));
		}
		const status = witResponse.getStatusCode();
		// A null-body status (204/205/304) throws if `Response` is given a body at all,
		// even a stream that yields zero bytes: the constructor checks for `null`/`undefined`,
		// not length.
		const isNullBodyStatus = status === 204 || status === 205 || status === 304;
		return new globalThis.Response(isNullBodyStatus ? null : toNativeReadableStream(bodyStream), {
			status,
			headers: responseHeaders,
		});
	}
}
