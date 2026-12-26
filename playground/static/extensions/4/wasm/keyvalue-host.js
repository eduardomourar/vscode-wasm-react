const buckets = /* @__PURE__ */ new Map();
class Bucket {
  constructor(name) {
    this.name = name;
  }
  name;
  get(key) {
    return buckets.get(this.name)?.get(key) ?? null;
  }
  set(key, value) {
    let bucket = buckets.get(this.name);
    if (bucket === void 0) {
      bucket = /* @__PURE__ */ new Map();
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
    return { keys: bucket ? [...bucket.keys()] : [], cursor: void 0 };
  }
}
const store = {
  Bucket,
  open(identifier) {
    return new Bucket(identifier);
  }
};
export {
  store
};
