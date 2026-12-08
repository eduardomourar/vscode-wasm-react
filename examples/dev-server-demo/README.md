# dev-server-demo

Minimal example of `vscode-wasm-react/dev-server`: boots VS Code for Web
with one extension loaded (`../dummy-extension`), for manual testing in a
real browser. Stays running until killed.

## Usage

```sh
pnpm --filter dummy-extension build   # build the extension this demo loads
pnpm --filter dev-server-demo dev     # local dev server at :3000
```

Run `dummy hello world` in the Web Shell terminal that opens automatically.
