#!/usr/bin/env bash
# Builds component/ (a Rust `wasm32-wasip1` command) into wasm/wordcount.wasm.
# Needs: rustup target add wasm32-wasip1
set -euo pipefail
cd "$(dirname "$0")/.."
(cd component && cargo build --release --target wasm32-wasip1)
mkdir -p wasm
cp component/target/wasm32-wasip1/release/wordcount.wasm wasm/wordcount.wasm
