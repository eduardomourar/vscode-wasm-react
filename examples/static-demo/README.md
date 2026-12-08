# static-demo

Minimal example of `vscode-wasm-react-cli`'s `buildHost`: builds a
self-contained, deployable static bundle with one extension loaded
(`../dummy-extension`).

## Usage

```sh
pnpm --filter dummy-extension build  # build the extension this demo loads
pnpm --filter static-demo build      # static bundle at ./dist
```

Serve `./dist` from any static host.
