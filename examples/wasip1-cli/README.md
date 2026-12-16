# wasip1-cli
TypeScript Web Shell extension that runs a WASI Preview 1 command (`component/`, Rust) as `wordcount`.
It mounts the shell working directory as the process root and exports `run()` for other extensions.

See `../wasi-versions-demo` for build and run steps.
