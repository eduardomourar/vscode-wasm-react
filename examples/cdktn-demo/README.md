# cdktn-demo

A reproducible build of the in-browser playground for the CDKTN
AWS workshop (cdktn.dev) - replaces the one-off hand-built bundle
that site used to vendor in directly. Runs OpenTofu, the CDKTN
CDKTF component, the AWS CLI, and the AWS API emulator, all as WebAssembly
components in the browser.

Follows the same pattern as `aws-cdk`'s own `.agents/playground` dev
harness: a `package.json` depending on this workspace's `vscode-wasm-react`
and `vscode-wasm-react-cli` packages, a sample project (`workshop`,
copied from that harness) used as seed content for local testing, and
scripts to run or build the result.

## Usage

```sh
pnpm --filter cdktn-demo dev          # local dev server at :3000, workshop mounted
pnpm --filter cdktn-demo build        # static bundle at ./dist, no seed content baked in
```

`dev` is for manually exercising the tools against a real sample project
(`cdktn synth`, `tofu plan`, ...). `build` produces the deployable artifact:
the consuming site supplies its own workshop content at runtime through
`vscode-wasm-react`'s React component props, not at build time.
