#!/usr/bin/env bash
# Builds component/ (a Rust `wasm32-wasip3` component using async
# `wasi:http/client`) and transpiles it to JS plus core modules in wasm/fetch.
# Needs: rustup target add wasm32-wasip3
set -euo pipefail
script_dir="$(cd "$(dirname "$0")" && pwd)"
repo_root="$(cd "$script_dir/../../.." && pwd)"
TRANSPILE_DIR="${TRANSPILE_DIR:-$repo_root/tools/transpile}"
cd "$script_dir/.."
(cd component && cargo build --release --target wasm32-wasip3)
(cd "$TRANSPILE_DIR" && cargo build --release)
rm -rf wasm/fetch
"$TRANSPILE_DIR/target/release/transpile" \
	component/target/wasm32-wasip3/release/fetch.wasm wasm/fetch \
	--name fetch \
	--instantiation --namespaced-exports
