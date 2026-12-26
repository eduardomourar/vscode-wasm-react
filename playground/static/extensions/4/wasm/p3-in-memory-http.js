import { types } from "./shim/preview3-shim/http.js";
const { Fields, Request, Response } = types;
const KNOWN_METHODS = ["get", "head", "post", "put", "delete", "connect", "options", "trace", "patch"];
function headersToFieldEntries(headers) {
  const entries = [];
  for (const [name, value] of headers.entries()) {
    entries.push([name, new TextEncoder().encode(value)]);
  }
  return entries;
}
function methodToWit(method) {
  const tag = method.toLowerCase();
  return KNOWN_METHODS.includes(tag) ? { tag } : { tag: "other", val: method };
}
function schemeToWit(protocol) {
  if (protocol === "https:") return { tag: "HTTPS" };
  if (protocol === "http:") return { tag: "HTTP" };
  return { tag: "other", val: protocol.replace(/:$/, "") };
}
function toNativeReadableStream(contents) {
  const iterator = contents[Symbol.asyncIterator]();
  return new ReadableStream({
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
    }
  });
}
class P3InMemoryHttpClient {
  #handler;
  constructor(handler) {
    this.#handler = typeof handler === "function" ? handler : handler.handle.bind(handler);
  }
  async fetch(fetchRequest) {
    const url = new URL(fetchRequest.url);
    const headers = Fields.fromList(headersToFieldEntries(fetchRequest.headers));
    const contents = fetchRequest.body ?? void 0;
    const [witRequest] = Request.new(headers, contents, Promise.resolve({ tag: "ok", val: void 0 }), void 0);
    witRequest.setMethod(methodToWit(fetchRequest.method));
    witRequest.setScheme(schemeToWit(url.protocol));
    witRequest.setAuthority(url.host);
    witRequest.setPathWithQuery(url.pathname + (url.search || ""));
    const witResponse = await this.#handler(witRequest);
    const [bodyStream] = Response.consumeBody(witResponse, Promise.resolve({ tag: "ok", val: void 0 }));
    const responseHeaders = new globalThis.Headers();
    for (const [name, value] of witResponse.getHeaders().copyAll()) {
      responseHeaders.append(name, new TextDecoder().decode(value));
    }
    const status = witResponse.getStatusCode();
    const isNullBodyStatus = status === 204 || status === 205 || status === 304;
    return new globalThis.Response(isNullBodyStatus ? null : toNativeReadableStream(bodyStream), {
      status,
      headers: responseHeaders
    });
  }
}
export {
  P3InMemoryHttpClient
};
