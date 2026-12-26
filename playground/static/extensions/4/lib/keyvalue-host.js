// The JS half of the host implementation for `wasi:keyvalue/store`
// (`aws-emulator/core/keyvalue-client/wit`) — see that crate's own module doc for why this
// exists: sharing Amazon S3 bucket/object state across SEPARATE wasm component instances
// (e.g. `embedded-cloudformation`'s and `embedded-s3`'s own, otherwise independent engines)
// that a single page loads. `bin/build-aws-emulator-wasip3.sh`'s transpile step maps the
// `wasi:keyvalue/store` import to this file for every `embedded-*` component, so every
// one of them resolves this SAME ES module — and since ES modules are singletons within
// one page's module graph, they all end up sharing the ONE `buckets` map below with no
// further wiring needed.
const buckets = new Map();
class Bucket {
    name;
    constructor(name) {
        this.name = name;
    }
    get(key) {
        return buckets.get(this.name)?.get(key) ?? null;
    }
    set(key, value) {
        let bucket = buckets.get(this.name);
        if (bucket === undefined) {
            bucket = new Map();
            buckets.set(this.name, bucket);
        }
        bucket.set(key, value);
    }
    delete(key) {
        buckets.get(this.name)?.delete(key);
    }
    exists(key) {
        return buckets.get(this.name)?.has(key) ?? false;
    }
    listKeys(_cursor) {
        const bucket = buckets.get(this.name);
        return { keys: bucket ? [...bucket.keys()] : [], cursor: undefined };
    }
}
// jco's generated glue destructures BOTH `Bucket` (the class itself, used as a
// constructor AND for its own `instanceof`/prototype checks) and `open` directly off
// this export — confirmed by transpiling a real built component and reading the
// generated `const { Bucket, open } = store;` line, not guessed.
export const store = {
    Bucket,
    open(identifier) {
        return new Bucket(identifier);
    },
};
//# sourceMappingURL=keyvalue-host.js.map