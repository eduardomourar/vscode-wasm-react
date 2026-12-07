# vscode-wasm-react

A configurable React component for embedding a browser-based VS Code
(`vscode-web`) session that runs WASI/WASM command-line tools in a terminal -
no server, no container, everything executes client-side.

This package owns the generic hosting engine only: booting `vscode-web`,
cross-origin-isolation handling for static hosts, a virtual in-memory
workspace with runtime-configurable seed files, and the React component that
embeds all of it. It does **not** own any domain-specific CLI tooling - a
consumer brings its own VS Code extension (a Web Shell command set, e.g. an
`aws`/`cdktn`/`tofu` terminal for a Terraform-CDK workshop, or a `cdk` terminal
for an AWS CDK one) and passes it to the build CLI, which bakes it into the
generated static bundle alongside this package's own generic extensions.

## Packages

- `vscode-wasm-react` - the React component (`<VscodeWasmPlayground />`) and
  a `vscode-wasm-react/dev-server` subpath export for local development.
- `vscode-wasm-react-protocol` - the shared postMessage/BroadcastChannel
  message types used between the host page and the embedded extension host.
- `ext-bootstrap` - hides VS Code chrome and auto-opens a
  terminal on startup.
- `ext-memfs-bridge` - the virtual workspace filesystem
  provider, and the extension-host side of the seed/open-file/ready relay.
- `vscode-wasm-react-host-assets` - the static `index.html` template,
  `coi-serviceworker.js`, and vendored `wasm-wasi-core`/`webshell` builds.
- `vscode-wasm-react-cli` - builds a static, deployable bundle
  (`vscode-wasm-react-build-host`) or runs a local dev server, given a list
  of consumer-supplied extensions.

## Status

Early extraction in progress. Not yet published; consume via a git/workspace
dependency until the API settles.
