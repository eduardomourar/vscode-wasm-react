# dummy-extension

Minimal VS Code web extension for the Web Shell: registers one command,
`dummy`, which echoes its arguments back to the terminal. Used by
`dev-server-demo` and `static-demo` as a stand-in for a real tool extension.

## Usage

```sh
pnpm --filter dummy-extension build  # compiles src/extension.ts to dist/extension.js
```
