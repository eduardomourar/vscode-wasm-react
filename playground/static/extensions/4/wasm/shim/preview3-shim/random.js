// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/common.js
var MAX_U64 = (1n << 64n) - 1n;
function checkedU64(value, name) {
  if (typeof value !== "bigint" || value < 0n || value > MAX_U64) {
    throw new TypeError(`${name} must be a valid u64`);
  }
  return value;
}
function checkedU64AsNumber(value, name) {
  checkedU64(value, name);
  if (value > BigInt(Number.MAX_SAFE_INTEGER)) {
    throw new RangeError(`${name} exceeds JavaScript's safe integer range`);
  }
  return Number(value);
}

// ../../../node_modules/.pnpm/@bytecodealliance+preview2-shim@0.32.3/node_modules/@bytecodealliance/preview2-shim/dist/browser/random.js
var MAX_BYTES = 65536;
var insecureRandomValue1;
var insecureRandomValue2;
var insecure = {
  getInsecureRandomBytes(len) {
    return random.getRandomBytes(len);
  },
  getInsecureRandomU64() {
    return random.getRandomU64();
  }
};
var insecureSeedValue1;
var insecureSeedValue2;
var insecureSeed = {
  insecureSeed() {
    if (insecureSeedValue1 === void 0 || insecureSeedValue2 === void 0) {
      insecureSeedValue1 = random.getRandomU64();
      insecureSeedValue2 = random.getRandomU64();
    }
    return [insecureSeedValue1, insecureSeedValue2];
  }
};
var random = {
  getRandomBytes(len) {
    const byteLength = checkedU64AsNumber(len, "random byte length");
    const bytes = new Uint8Array(byteLength);
    if (byteLength > MAX_BYTES) {
      for (let generated = 0; generated < byteLength; generated += MAX_BYTES) {
        crypto.getRandomValues(bytes.subarray(generated, generated + MAX_BYTES));
      }
    } else {
      crypto.getRandomValues(bytes);
    }
    return bytes;
  },
  getRandomU64() {
    return crypto.getRandomValues(new BigUint64Array(1))[0];
  },
  // @ts-expect-error Not defined in WIT
  insecureRandom() {
    if (insecureRandomValue1 === void 0 || insecureRandomValue2 === void 0) {
      insecureRandomValue1 = random.getRandomU64();
      insecureRandomValue2 = random.getRandomU64();
    }
    return [insecureRandomValue1, insecureRandomValue2];
  }
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/random/random.js
function getRandomBytes(maxLen) {
  return random.getRandomBytes(maxLen);
}
function getRandomU64() {
  return random.getRandomU64();
}
var random_default = {
  getRandomBytes,
  getRandomU64
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/random/insecure.js
function getInsecureRandomBytes(maxLen) {
  return insecure.getInsecureRandomBytes(maxLen);
}
function getInsecureRandomU64() {
  return insecure.getInsecureRandomU64();
}
var insecure_default = {
  getInsecureRandomBytes,
  getInsecureRandomU64
};

// ../../../node_modules/.pnpm/@bytecodealliance+preview3-shim@0.15.1/node_modules/@bytecodealliance/preview3-shim/dist/browser/random/insecure-seed.js
function getInsecureSeed() {
  return insecureSeed.insecureSeed();
}
var insecure_seed_default = {
  getInsecureSeed
};
export {
  insecure_default as insecure,
  insecure_seed_default as insecureSeed,
  random_default as random
};
