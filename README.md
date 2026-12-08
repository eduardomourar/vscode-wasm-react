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
generated static bundle alongside this package's own generic extensions. See
[Example / playground extensions](#example--playground-extensions) below for
the real tool extensions this repo uses to exercise that contract.

## Packages

- `vscode-wasm-react` - the React component (`<VscodeWasmPlayground />`) and
  a `vscode-wasm-react/dev-server` subpath export for local development.
- `vscode-wasm-react-protocol` - the shared postMessage/BroadcastChannel
  message types used between the host page and the embedded extension host.
- `ext-bootstrap` - hides VS Code chrome and auto-opens a
  terminal on startup.
- `ext-memfs-bridge` - the virtual workspace filesystem
  provider, and the extension-host side of the seed/open-file/ready relay.
- `vscode-wasm-react-host-assets` - the static `index.html` template and
  `coi-serviceworker.js` every bundle is assembled from.
- `vscode-wasm-react-cli` - builds a static, deployable bundle
  (`vscode-wasm-react-build-host`) or runs a local dev server, given a list
  of consumer-supplied extensions - always alongside the `ms-vscode.webshell`
  and `ms-vscode.wasm-wasi-core` extensions every Web Shell command needs.

### The `ms-vscode.webshell`/`wasm-wasi-core` dependency

Neither extension has an official npm release yet - only the VS Code
Marketplace. `vscode-wasm-react-cli` depends on unofficial prerelease
rebuilds published from [a fork](https://github.com/eduardomourar/vscode-wasm)
of `microsoft/vscode-wasm`, aliased under the real package names
(`@vscode/webshell`, `@vscode/wasm-wasi-core`, `@vscode/wasm-wasi`) via npm's
`npm:` specifier - e.g. `"@vscode/webshell": "npm:@eduardomourar/vscode-webshell@0.13.0-pre.2"`.
Every import and `resolveExtension()` call in this repo is written against
the `@vscode/*` name, so switching to an official release later only means
changing that one version string per `package.json`, not any source import.

## Example / playground extensions

The generic hosting engine above never ships a domain-specific CLI tool of
its own - `examples/` and `packages/tools/` are scratch extensions used to
exercise it against real ones, not published packages:

- `examples/dummy-extension` - the smallest possible Web Shell command,
  used by `dev-server-demo` and `static-demo` to show the two ways to host
  a consumer extension.
- `packages/tools/*` - real WASI/WASM CLI tools wired up as Web Shell
  commands: `aws-cdk-wasip2`, `aws-cli-wasip2`, `aws-emulator-wasip3`,
  `esbuild-wasip1`, `opentofu-wasip3`, `terraconstructs-wasip2`,
  `typescript-wasip1` - the suffix names the WASI version each one runs.
- `e2e/` - Playwright smoke tests that boot `vscode-web` through both the
  dev server and the static bundle.

## Status

Early extraction in progress. Not yet published; consume via a git/workspace
dependency until the API settles.
