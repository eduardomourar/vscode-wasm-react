#!/usr/bin/env bash
# Downloads the official wasip1 build of esbuild (`@esbuild/wasi-preview1`)
# and unpacks just the `esbuild.wasm` binary into wasm/esbuild-preview1,
# gitignored like the other vendored components.
#
# This is the same binary `cmd/esbuild`'s Go source builds for the native
# CLI - invoked with plain argv (`esbuild in.js --bundle --outfile=out.js`),
# it runs as a normal CLI over stdin/stdout, not the service-mode binary
# protocol the `esbuild-wasm` npm package's JS API uses for its
# programmatic interface. So, like `tsc.wasm` (see build-tsc-preview1.sh),
# @vscode/wasm-wasi/v1's plain `createProcess` is the right host - no
# custom imports, no service protocol to speak.
set -euo pipefail

VERSION="${ESBUILD_WASIP1_VERSION:-0.28.2}"

cd "$(dirname "$0")/.."
rm -rf wasm/esbuild-preview1
mkdir -p wasm/esbuild-preview1

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
npm pack "@esbuild/wasi-preview1@${VERSION}" --pack-destination "$tmp" --silent
tar -xzf "$tmp"/esbuild-wasi-preview1-*.tgz -C "$tmp"
cp "$tmp/package/esbuild.wasm" wasm/esbuild-preview1/esbuild.wasm
