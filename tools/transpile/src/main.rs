//! Transpile a wasip2/wasip3 component to JS.
//!
//! A minimal, local stand-in for `npx jco transpile` / jco's own
//! `examples/transpile.rs`, built against the published
//! `js-component-bindgen` crate instead of a jco git checkout or the CLI's
//! own wasm32-unknown-unknown build (which traps on large components - see
//! the opentofu-wasip3 build script for why). Only supports the flags this
//! repo's various build-*-wasip{1,2,3}.sh scripts actually pass; every
//! other jco CLI flag is rejected rather than silently ignored.
//!
//! Always generates JS only, no `.d.ts`/`*.js.map`, since none of this
//! repo's extensions typecheck against the generated bindings - they only
//! `import()` the `.js` at runtime.
//!
//! Usage: transpile <component.wasm> <out-dir> [flags...]
//!   --name <name>                 override the component name (default:
//!                                  <component.wasm>'s basename up to the
//!                                  first `.`)
//!   --instantiation [async|sync]  custom instantiation API (bare flag
//!                                  implies async)
//!   --namespaced-exports          keep namespaced exports (off by default,
//!                                  same as jco CLI's examples/transpile.rs)
//!   --async-mode jspi             use JS Promise Integration
//!   --async-imports <names...>    imports to run async under JSPI
//!   --async-exports <names...>    exports to run async under JSPI ('*' for
//!                                  all)
//!   --bindgen-enable-wasm-exnref  target engines with Wasm exnref support
//!   --async-imports-may-return-sync, --quiet
//!                                 accepted and ignored: both only affect
//!                                 generated TypeScript types, which this
//!                                 tool never produces

use std::error::Error;
use std::fs;
use std::path::PathBuf;

use js_component_bindgen::{
    AsyncMode, InstantiationMode, TranspileConfig, TranspileOpts, transpile_with_config,
};

fn main() -> Result<(), Box<dyn Error>> {
    let mut args = std::env::args().skip(1).peekable();
    let component_path = PathBuf::from(args.next().ok_or("missing component path")?);
    let out_dir = PathBuf::from(args.next().ok_or("missing output directory")?);

    let name = component_path
        .file_name()
        .and_then(|name| name.to_str())
        .and_then(|name| name.split('.').next())
        .ok_or("component path has no file name")?
        .to_string();

    let mut opts = TranspileOpts {
        name,
        no_typescript: true,
        no_namespaced_exports: true,
        base64_cutoff: 0,
        ..Default::default()
    };
    let mut async_imports = Vec::new();
    let mut async_exports = Vec::new();
    let mut jspi = false;

    // Consumes args until the next one looks like a flag, for the
    // jco CLI's own variadic options (--async-imports, --async-exports).
    fn take_values(args: &mut std::iter::Peekable<impl Iterator<Item = String>>) -> Vec<String> {
        let mut values = Vec::new();
        while let Some(next) = args.peek() {
            if next.starts_with("--") {
                break;
            }
            values.push(args.next().unwrap());
        }
        values
    }

    while let Some(arg) = args.next() {
        match arg.as_str() {
            "--name" => opts.name = args.next().ok_or("--name needs a value")?,
            "--instantiation" => {
                opts.instantiation_mode = Some(match args.peek().map(String::as_str) {
                    Some("sync") => {
                        args.next();
                        InstantiationMode::Sync
                    }
                    Some("async") => {
                        args.next();
                        InstantiationMode::Async
                    }
                    _ => InstantiationMode::Async,
                })
            }
            "--namespaced-exports" => opts.no_namespaced_exports = false,
            "--async-mode" => match args.next().ok_or("--async-mode needs a value")?.as_str() {
                "jspi" => jspi = true,
                other => return Err(format!("unsupported --async-mode [{other}]").into()),
            },
            "--async-imports" => async_imports.extend(take_values(&mut args)),
            "--async-exports" => async_exports.extend(take_values(&mut args)),
            "--bindgen-enable-wasm-exnref" => opts.supports_wasm_exnref = true,
            "--async-imports-may-return-sync" | "--quiet" => {}
            other => return Err(format!("unknown argument [{other}]").into()),
        }
    }

    if jspi {
        opts.async_mode = Some(AsyncMode::JavaScriptPromiseIntegration {
            imports: async_imports,
            exports: async_exports,
        });
    }

    let component = fs::read(&component_path)
        .map_err(|e| format!("reading [{}]: {e}", component_path.display()))?;
    let config = TranspileConfig::builder().opts(opts).build();
    let transpiled = transpile_with_config(&component, config)?;

    for (path, contents) in transpiled.files {
        let path = out_dir.join(path);
        if let Some(parent) = path.parent() {
            fs::create_dir_all(parent)?;
        }
        fs::write(&path, contents).map_err(|e| format!("writing [{}]: {e}", path.display()))?;
    }
    Ok(())
}
