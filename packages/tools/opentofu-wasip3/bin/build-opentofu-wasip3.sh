#!/usr/bin/env bash
# Composes two already-built WASI Preview 3 components - the real
# OpenTofu CLI (opentofu/dist/opentofu-wasip3.wasm) and an AWS provider
# component (terraform-provider-aws/dist/aws-provider-wasip3.wasm) -
# then transpiles the result to JS exactly the way webshell's own
# coreutils wasip3 component is transpiled (see
# vscode-wasm/webshell/bin/build-coreutils-preview3.sh), except via a
# native Rust binary built from tools/transpile (a thin wrapper around
# the published js-component-bindgen crate,
# https://crates.io/crates/js-component-bindgen, shared across every
# wasip3 component's build script) instead of `npx jco transpile` - see
# the transpile step below for why.
#
# Neither component is built here: this machine doesn't have the Go
# toolchain (let alone componentize-go's own patched one, needed for
# async support) available at all. Build each one in its own repo
# first:
#   (cd ../../../../opentofu && ./scripts/build-wasip3.sh)
#   (cd ../../../../terraform-provider-aws/wasip3 && ./build.sh)
#
# `tofu`'s own WIT world declares one named triple of imports per
# provider it supports (see opentofu/cmd/tofu/wit/world.wit's own
# comment) - today, just aws-provider-config/aws-managed-resources/
# aws-data-sources. Linking a provider in needs `wac compose` with an
# explicit script, not `wac plug`: every provider component exports its
# triple under the same plain names, so `wac plug`'s auto-matching by
# name can't tell which plug satisfies which named slot once there's
# more than one (see
# opentofu/cmd/tofu/componentprovider/README.md for the same recipe in
# more detail, including why wasmtime itself needs
# -Wcomponent-model-implements to run anything wac composes - not
# relevant to this script, but to anyone trying to run the output
# outside a browser/JCO).
set -euo pipefail

SOURCE_TOFU="${SOURCE_TOFU:-../../../../opentofu/dist/opentofu-wasip3.wasm}"
SOURCE_AWS="${SOURCE_AWS:-../../../../terraform-provider-aws/dist/aws-provider-wasip3.wasm}"

if ! command -v wac >/dev/null; then
	echo "error: wac not found on PATH (cargo install wac-cli)" >&2
	exit 1
fi
if ! command -v cargo >/dev/null; then
	echo "error: cargo not found on PATH - needed to build the native transpile step below" >&2
	exit 1
fi
if [ ! -f "$SOURCE_TOFU" ]; then
	echo "error: $SOURCE_TOFU not found - build it with opentofu/scripts/build-wasip3.sh, or set SOURCE_TOFU" >&2
	exit 1
fi
if [ ! -f "$SOURCE_AWS" ]; then
	echo "error: $SOURCE_AWS not found - build it with terraform-provider-aws/wasip3/build.sh, or set SOURCE_AWS" >&2
	exit 1
fi

script_dir="$(cd "$(dirname "$0")" && pwd)"
repo_root="$(cd "$script_dir/../../../.." && pwd)"
TRANSPILE_DIR="${TRANSPILE_DIR:-$repo_root/tools/transpile}"

cd "$script_dir/.."

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

echo "composing..."
mkdir -p "$tmp/deps/opentofu"
cp "$SOURCE_TOFU" "$tmp/deps/opentofu/tofu-poc.wasm"
cp "$SOURCE_AWS" "$tmp/deps/opentofu/aws-provider.wasm"
cat >"$tmp/compose.wac" <<'WAC'
package local:composed;

let aws = new opentofu:aws-provider { ... };
let tofu = new opentofu:tofu-poc {
  aws-provider-config: aws.provider-config,
  aws-managed-resources: aws.managed-resources,
  aws-data-sources: aws.data-sources,
  ...
};
export tofu...;
WAC
wac compose --deps-dir "$tmp/deps" "$tmp/compose.wac" -o "$tmp/composed.wasm"

rm -rf wasm/opentofu-wasip3
mkdir -p wasm/opentofu-wasip3

# This has to be named tofu.wasm, not composed.wasm: the transpile step
# below (same as jco's own CLI) names its output files after the input
# file's basename, up to the first `.`, and tofuTool.ts loads this
# component by that exact name ('tofu.js').
cp "$tmp/composed.wasm" "$tmp/tofu.wasm"

# `npx jco transpile` can't handle a component built from the real
# terraform-provider-aws source (hundreds of MB) - js-component-bindgen's
# own wasm32-unknown-unknown build traps with "out of bounds memory
# access" partway through, confirmed to be specific to that target: the
# exact same transpile logic, run as native Rust instead (tools/transpile,
# a thin wrapper around the published js-component-bindgen crate, built
# below) on the exact same input, works and produces correct output.
# Until that's fixed upstream (likely a 32-bit arithmetic bug somewhere
# in there - usize is 32 bits on wasm32-unknown-unknown, not 64), use
# the native binary unconditionally here instead of npx jco, rather than
# keeping two code paths picked by input size.
#
# Trade-off: tools/transpile always passes no_typescript: true, so this
# produces tofu.js/tofu.core*.wasm but no tofu.d.ts/interfaces/ - fine
# for the extension at runtime (it only ever `import()`s the .js), but
# anyone typechecking against the generated bindings loses that.
# --namespaced-exports restores jco CLI's own default for that one flag
# (tools/transpile's hardcoded defaults disable it, unlike the CLI's).
(cd "$TRANSPILE_DIR" && cargo build --release)
"$TRANSPILE_DIR/target/release/transpile" \
	"$tmp/tofu.wasm" wasm/opentofu-wasip3 \
	--instantiation --namespaced-exports
