// The JS half of the host implementation for `wasi:keyvalue/store`
// (`aws-emulator/core/keyvalue-client/wit`) — see that crate's own module doc for why this
// exists: sharing Amazon S3 bucket/object state across SEPARATE wasm component instances
// (e.g. `embedded-cloudformation`'s and `embedded-s3`'s own, otherwise independent engines)
// that a single page loads. `bin/build-aws-emulator-wasip3.sh`'s transpile step maps the
// `wasi:keyvalue/store` import to this file for every `embedded-*` component, so every
// one of them resolves this SAME ES module — and since ES modules are singletons within
// one page's module graph, they all end up sharing the ONE `buckets` map below with no
// further wiring needed.

const buckets = new Map<string, Map<string, Uint8Array>>();

class Bucket {
	constructor(private readonly name: string) {}

	get(key: string): Uint8Array | null {
		return buckets.get(this.name)?.get(key) ?? null;
	}

	set(key: string, value: Uint8Array): void {
		let bucket = buckets.get(this.name);
		if (bucket === undefined) {
			bucket = new Map();
			buckets.set(this.name, bucket);
		}
		bucket.set(key, value);
	}

	delete(key: string): void {
		buckets.get(this.name)?.delete(key);
	}

	exists(key: string): boolean {
		return buckets.get(this.name)?.has(key) ?? false;
	}

	listKeys(_cursor: string | undefined): { keys: string[]; cursor: undefined } {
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
	open(identifier: string): Bucket {
		return new Bucket(identifier);
	},
};
