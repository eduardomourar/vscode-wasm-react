#!/usr/bin/env bash
# Composes three already-built WASI Preview 3 components - the real
# OpenTofu CLI (opentofu/dist/opentofu-wasip3.wasm), an AWS provider
# component (terraform-provider-aws/dist/aws-provider-wasip3.wasm), and
# a generic single-provider registry adapter
# (opentofu/components/registry-adapter) bridging the two - then
# transpiles the result to JS exactly the way webshell's own coreutils
# wasip3 component is transpiled (see
# vscode-wasm/webshell/bin/build-coreutils-preview3.sh), except via a
# native Rust binary built from tools/transpile (a thin wrapper around
# the published js-component-bindgen crate,
# https://crates.io/crates/js-component-bindgen, shared across every
# wasip3 component's build script) instead of `npx jco transpile` - see
# the transpile step below for why.
#
# None of the three are built here: this machine doesn't have the Go
# toolchain (let alone componentize-go's own patched one, needed for
# async support) available at all. Build each one in its own repo first:
#   (cd ../../../../opentofu && make build-wasip3)
#   (cd ../../../../terraform-provider-aws/wasip3 && ./build.sh)
#   (cd ../../../../opentofu/components/registry-adapter && \
#     componentize-go -d wit -w component build --go <patched-go> \
#     -o ../../dist/registry-adapter.wasm)
#
# `tofu`'s own WIT world imports the generic
# opentofu:provider/registry@0.1.0 (see opentofu/cmd/tofu/wit/world.wit
# and cmd/tofu/componentprovider/registrybinding.go, which calls it
# scoped by provider name) rather than one named import triple per
# provider - the shape an earlier version of this script, and
# cmd/tofu/componentprovider/README.md's now-stale recipe, documented.
# A provider component itself still only exports the plain, unscoped
# opentofu:provider interfaces, so registry-adapter is what
# answers tofu's registry lookups by name on that provider's behalf -
# see that component's own doc comment. Linking everything in still
# needs `wac compose` with an explicit script, not `wac plug`: `wac
# plug`'s auto-matching by interface and item name can't tell which
# plug satisfies which of tofu's imports once there's more than one
# candidate component exporting the same plain interface names.
set -euo pipefail

SOURCE_TOFU="${SOURCE_TOFU:-../../../../opentofu/dist/opentofu-wasip3.wasm}"
SOURCE_AWS="${SOURCE_AWS:-../../../../terraform-provider-aws/dist/aws-provider-wasip3.wasm}"
SOURCE_ADAPTER="${SOURCE_ADAPTER:-../../../../opentofu/dist/registry-adapter.wasm}"
# Set TRACE_WASI_CALLS=1 to log every lifted/lowered WASI call (name,
# arguments, return value) to the browser console - useful for pinning down
# exactly which call a hang/crash happens inside, at the cost of a lot of
# console noise and some overhead, so this isn't on by default.
TRACE_WASI_CALLS="${TRACE_WASI_CALLS:-}"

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
if [ ! -f "$SOURCE_ADAPTER" ]; then
	echo "error: $SOURCE_ADAPTER not found - build it from opentofu/components/registry-adapter (componentize-go -d wit -w component build), or set SOURCE_ADAPTER" >&2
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
cp "$SOURCE_TOFU" "$tmp/deps/opentofu/tofu.wasm"
cp "$SOURCE_AWS" "$tmp/deps/opentofu/aws-provider.wasm"
cp "$SOURCE_ADAPTER" "$tmp/deps/opentofu/registry-adapter.wasm"
# `tofu`'s world.wit no longer declares a named import triple per
# provider (see opentofu/cmd/tofu/wit/world.wit's own history) - it
# imports the generic opentofu:provider/registry@0.1.0 instead, scoped
# by provider name at the Go call site
# (cmd/tofu/componentprovider/registrybinding.go). A provider component
# still only exports the plain, unscoped opentofu:provider interfaces,
# so composing it straight into tofu's registry import would leave
# every other provider name unanswerable - registry-adapter
# bridges exactly that gap (see its own doc comment), the same role
# jco/the browser plays for a resource composed at runtime instead of
# build time. Adding a second provider means composing its own
# registry-adapter build (with that copy's ProviderName set to
# the new name) as a second `let adapter-<name> = ...` here, with
# tofu's own `registry`/`managed-resources`/`data-sources` imports each
# merged across every adapter instead of taking just one - not done
# here since this script only ever wires in one provider.
cat >"$tmp/compose.wac" <<'WAC'
package local:composed;

let aws = new opentofu:aws-provider { ... };
let adapter = new opentofu:registry-adapter {
  provider-config: aws.provider-config,
  managed-resources: aws.managed-resources,
  data-sources: aws.data-sources,
  ...
};
let tofu = new opentofu:tofu {
  registry: adapter.registry,
  managed-resources: adapter.managed-resources,
  data-sources: adapter.data-sources,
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
transpile_flags=(--instantiation --namespaced-exports)
if [ -n "$TRACE_WASI_CALLS" ]; then
	transpile_flags+=(--tracing)
fi
"$TRANSPILE_DIR/target/release/transpile" \
	"$tmp/tofu.wasm" wasm/opentofu-wasip3 \
	"${transpile_flags[@]}"
