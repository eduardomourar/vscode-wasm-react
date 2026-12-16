# wasi-versions-demo
Three small Web Shell extensions, one per WASI version. They use the same
extension paths as the real tools in `packages/tools`.

| Extension | WASI version | Command | Uses |
| --- | --- | --- | --- |
| `../wasip1-cli` | Preview 1 | `wordcount <file>` | `@vscode/wasm-wasi/v1` `createProcess` |
| `../wasip2-filesystem` | Preview 2 | `report` | `wasi:filesystem` through `Wasm2` `runPreview2Component` |
| `../wasip3-http` | Preview 3 | `message [path...]` | async `wasi:http/client` through `Wasm2` `runCommand` |

## Dependency paths
- Each extension depends on `ms-vscode.webshell` and registers its command with `WebShell.load()`.
- `wasip1-cli` and `wasip3-http` export an API from `activate()`.
- `wasip2-filesystem` lists both in `extensionDependencies`. It reads their exports with `getExtension(id).exports`.
- `report` runs the Preview 2 component, which writes `report.txt`. Then it calls the wasip1 `run()` on that file. Then it calls the wasip3 `run()`.
- `wasip3-http` owns a mock endpoint (`https://message.local.invalid`) that answers inside the extension host. It plays the role of the AWS emulator in the real tools.

## Usage
Needs Rust with the `wasm32-wasip1`, `wasm32-wasip2` and `wasm32-wasip3` targets.

```sh
pnpm install
for d in wasip1-cli wasip2-filesystem wasip3-http; do
  pnpm --filter "./examples/$d" run build:wasm
  pnpm --filter "./examples/$d" run build
done
pnpm --filter wasi-versions-demo dev   # http://localhost:3000
```

In the Web Shell, run:

```sh
wordcount hello.txt
message
report
```
