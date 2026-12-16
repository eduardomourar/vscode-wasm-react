export const MESSAGE_ENDPOINT = 'https://message.local.invalid';

const ROUTES: Record<string, () => unknown> = {
	'/message': () => ({ message: 'Hello from the in-browser mock API' }),
	'/time': () => ({ time: new Date().toISOString() })
};

let installed = false;

/**
 * Answers requests to `MESSAGE_ENDPOINT` inside the extension host.
 *
 * The component's `wasi:http/client` import uses the host `fetch`, so no network is involved.
 */
export function installMockApi(): void {
	if (installed) {
		return;
	}
	installed = true;
	const hostFetch = globalThis.fetch.bind(globalThis);
	globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
		const url = new URL(input instanceof Request ? input.url : String(input));
		if (url.origin !== MESSAGE_ENDPOINT) {
			return hostFetch(input, init);
		}
		const route = ROUTES[url.pathname];
		if (route === undefined) {
			return new Response(JSON.stringify({ error: 'not found' }), { status: 404, headers: { 'content-type': 'application/json' } });
		}
		await new Promise((resolve) => setTimeout(resolve, 50));
		return new Response(JSON.stringify(route()), { status: 200, headers: { 'content-type': 'application/json' } });
	};
}
