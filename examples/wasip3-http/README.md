# wasip3-http
Web Shell extension that runs a WASI Preview 3 component (`component/`, Rust) as `message`.
The component sends concurrent async `wasi:http/client` requests to a mock endpoint that the extension answers in the browser.
The extension exports the endpoint and `run()` for other extensions.

See `../wasi-versions-demo` for build and run steps.
