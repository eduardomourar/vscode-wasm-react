# wasip2-filesystem
Web Shell extension that runs a WASI Preview 2 component (`component/`, Rust, `wasi:filesystem`) as `report`.
The component writes `report.txt` in the shell working directory.
The extension then calls `playground.example-wasip1` and `playground.example-wasip3` through their exported APIs.

See `../wasi-versions-demo` for build and run steps.
