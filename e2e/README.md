# e2e

Playwright smoke tests: does vscode-web actually boot, driven two ways -

- `tests/dev-server.spec.ts` via `runDevServer()` (`vscode-wasm-react/dev-server`)
- `tests/static-bundle.spec.ts` via `buildHost()` (`vscode-wasm-react-cli`), served from a
  plain static file server with the Cross-Origin-Opener-Policy/
  Cross-Origin-Embedder-Policy headers vscode-web's WASM runtime needs

Both import the built workspace packages (`lib/`), so build the workspace first:

```sh
pnpm build
pnpm --filter e2e exec playwright install chromium   # once
pnpm --filter e2e run e2e
```

Not part of `pnpm -r run build/lint/test` - run it explicitly.
