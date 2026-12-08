#!/usr/bin/env bash
# Downloads Microsoft's experimental wasip1 build of the TypeScript
# compiler (`@typescript/typescript-wasip1-wasm`) and unpacks just the
# `tsc.wasm` binary into wasm/typescript-preview1, gitignored like the
# CDK/AWS CLI components' build output: a vendored artifact, not source.
#
# Unlike `typescript-wasip1-wasm`'s own README, which pairs it with the
# exact same version of the main `typescript` npm package for its
# reactor/RPC language-service API, this only runs `tsc.wasm`'s standard
# `_start` CLI entry point through @vscode/wasm-wasi/v1 - so the `typescript`
# package (and its version-pairing requirement) isn't needed at all.
set -euo pipefail

URL="${TSC_WASIP1_URL:-https://github.com/microsoft/TypeScript/releases/download/v7.1-rc/typescript-wasip1-wasm.tgz}"

cd "$(dirname "$0")/.."
rm -rf wasm/typescript-preview1
mkdir -p wasm/typescript-preview1

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
curl -fL -o "$tmp/typescript-wasip1-wasm.tgz" "$URL"
tar -xzf "$tmp/typescript-wasip1-wasm.tgz" -C "$tmp"
cp "$tmp/package/lib/tsc.wasm" wasm/typescript-preview1/tsc.wasm
