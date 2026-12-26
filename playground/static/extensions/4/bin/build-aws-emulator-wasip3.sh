#!/usr/bin/env bash
# Transpiles every already-built `wasm32-wasip3` `embedded-*` component from
# aws-emulator into this package's `wasm/emulator-<name>/`, via `tools/transpile`
# (a thin wrapper around the published `js-component-bindgen` crate, shared
# across every wasip3 component's build script in this repo — see
# opentofu-wasip3's build script for why that's used here instead of
# `npx jco transpile`).
#
# None of the components are built here: build them in aws-emulator first
# with `make build-wasi` (needs `WASI_SDK_DIR`; see that repo's AGENTS.md).
#   (cd ../../../../aws-emulator && WASI_SDK_DIR=/opt/wasi-sdk make build-wasi)
set -euo pipefail

AWS_EMULATOR_WASM_DIR="${AWS_EMULATOR_WASM_DIR:-../../../../aws-emulator/target/wasm32-wasip3/release}"
# Set TRACE_WASI_CALLS=1 to log every lifted/lowered WASI call (name,
# arguments, return value) to the browser console - same as jco CLI's own
# `--tracing` flag, and the same env var aws-emulator's own (now removed)
# build.rs used for this.
TRACE_WASI_CALLS="${TRACE_WASI_CALLS:-}"

if ! command -v cargo >/dev/null; then
	echo "error: cargo not found on PATH - needed to build the native transpile step below" >&2
	exit 1
fi
if [ ! -d "$AWS_EMULATOR_WASM_DIR" ]; then
	echo "error: $AWS_EMULATOR_WASM_DIR not found - build it with (cd aws-emulator && make build-wasi), or set AWS_EMULATOR_WASM_DIR" >&2
	exit 1
fi

script_dir="$(cd "$(dirname "$0")" && pwd)"
repo_root="$(cd "$script_dir/../../../.." && pwd)"
TRANSPILE_DIR="${TRANSPILE_DIR:-$repo_root/tools/transpile}"

cd "$script_dir/.."

transpile_flags=(
	--async-mode jspi
	# These components link against WASI 0.3.2 (`wasi:cli/stdout@0.3.2`,
	# `wasi:filesystem/types@0.3.2`, etc.). `js-component-bindgen` 2.21.1's
	# `cli-imports.tsv` only lists an exact `@0.3.0` entry per namespace, but since its
	# semver-compatible matching (`transpile_bindgen.rs`'s `semver_compat_key`) treats
	# every `0.3.x` as the same compatibility track, `@0.3.2` already resolves against
	# that `@0.3.0` entry with no override needed for the preview3-shim redirect itself.
	#
	# The overrides below exist for a different reason: by default that `@0.3.0` entry
	# points at the bare npm specifier `@bytecodealliance/preview3-shim/<mod>`, which the
	# browser can't resolve without a bundler - and the published package doesn't help
	# here either, since ITS OWN browser build imports several submodules back from
	# `@bytecodealliance/preview2-shim` via the same kind of bare specifier (an internal
	# dependency of the package, not something this script's `--map` can reach).
	# `bin/esbuild.js emulator` bundles each needed shim submodule into one
	# self-contained file under `wasm/shim/` instead, so every generated component ends
	# up a plain ES module the browser can `import()` directly, unbundled.
	#
	# A few components also mix in a genuinely unversioned (WASI 0.2) import alongside
	# their 0.3.2 ones - `cli/stderr` and `random/random`, confirmed by grepping every
	# generated component for which `wasm/shim/*` path it actually imports - which falls
	# through to the preset's OWN unversioned entry instead, the same bare-specifier
	# problem just pointed at `preview2-shim`. `sockets` isn't imported by any component
	# at all (0.3.2 or 0.2), so it has no override - add one if a future component needs
	# it. `wasi:io/*` has only the unversioned form: WASI 0.3 has no `wasi:io/streams` of
	# its own (futures/streams are built into the component model directly), so
	# preview2-shim's `io` module is the only one that exists for either version.
	--map "wasi:cli/*" "../shim/preview2-shim/cli.js#*"
	--map "wasi:cli/*@0.3.0" "../shim/preview3-shim/cli.js#*"
	--map "wasi:clocks/*@0.3.0" "../shim/preview3-shim/clocks.js#*"
	--map "wasi:filesystem/*@0.3.0" "../shim/preview3-shim/filesystem.js#*"
	--map "wasi:http/*@0.3.0" "../shim/preview3-shim/http.js#*"
	--map "wasi:random/*" "../shim/preview2-shim/random.js#*"
	--map "wasi:random/*@0.3.0" "../shim/preview3-shim/random.js#*"
	--map "wasi:io/*" "../shim/preview2-shim/io.js#*"
	--map wasi:keyvalue/store ../keyvalue-host.js#store
	--no-component-error-wrapping
)
if [ -n "$TRACE_WASI_CALLS" ]; then
	transpile_flags+=(--tracing)
fi

echo "building tools/transpile..."
(cd "$TRANSPILE_DIR" && cargo build --release)

shopt -s nullglob
wasm_files=("$AWS_EMULATOR_WASM_DIR"/aws_emulator_embedded_*.wasm)
if [ ${#wasm_files[@]} -eq 0 ]; then
	echo "error: no aws_emulator_embedded_*.wasm files found in $AWS_EMULATOR_WASM_DIR" >&2
	exit 1
fi

rm -rf wasm/emulator-*
for wasm_file in "${wasm_files[@]}"; do
	base="$(basename "$wasm_file" .wasm)"
	# e.g. aws_emulator_embedded_dynamodb -> dynamodb - the same 1:1 mapping
	# aws-emulator's own (now removed) build.rs's COMPONENTS table encoded.
	short_name="${base#aws_emulator_embedded_}"
	echo "transpiling $short_name..."
	"$TRANSPILE_DIR/target/release/transpile" \
		"$wasm_file" "wasm/emulator-$short_name" \
		--name "$base" \
		"${transpile_flags[@]}"
done

echo "transpiled ${#wasm_files[@]} components to wasm/emulator-*"
