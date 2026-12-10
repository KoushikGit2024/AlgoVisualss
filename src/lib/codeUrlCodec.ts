import LZString from "lz-string";

/**
 * Multi-stage URL codec for C++ source code:
 *   Stage 1: Lossless C++ boilerplate & indentation dictionary folding
 *   Stage 2: Native browser `deflate-raw` (LZ77 + Huffman, zero header overhead)
 *   Stage 3: Chat-safe unpadded Base64url (`A-Za-z0-9-_`)
 *   Stage 4: Shortest-wins selector with version tags (`2.`, `1.`, or legacy LZString)
 *   Stage 5: Hash-fragment (`#code=...`) transport to bypass HTTP 414 query limits,
 *            with full read fallback for legacy `?code=...` links.
 */

const ESC_CODE = 0x1b;
const EXT_CODE = 0x1f;

// 1-byte safe control slots (excludes \t=0x09, \n=0x0A, \r=0x0D, ESC=0x1B, EXT=0x1F)
const SINGLE_BYTE_SLOTS: number[] = [
  0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x0b, 0x0c, 0x0e, 0x0f, 0x10, 0x11, 0x12, 0x13,
  0x14, 0x15, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x1c, 0x1d, 0x1e, 0x7f,
];

// High-frequency C++ tokens ordered longest-first for greedy replacement.
// First 27 entries get 1-byte codes; remaining entries get 2-byte (`0x1F` + ASCII) codes.
const CPP_DICTIONARY: readonly string[] = [
  "#include <bits/stdc++.h>",
  "using namespace std;",
  "#include <unordered_map>",
  "#include <unordered_set>",
  "#include <algorithm>",
  "#include <iostream>",
  "#include <vector>",
  "#include <string>",
  "#include <queue>",
  "#include <stack>",
  "priority_queue<",
  "unordered_map<",
  "unordered_set<",
  "vector<vector<",
  "for (int i = 0; i < ",
  "for (int j = 0; j < ",
  "vector<int>",
  "vector<string>",
  "std::cout << ",
  "std::cin >> ",
  "std::endl",
  "int main() {",
  "push_back(",
  "emplace_back(",
  "pop_back()",
  "return 0;",
  "        ", // 8 spaces
  // Extended 2-byte dictionary entries
  "    ", // 4 spaces
  "  ", // 2 spaces
  "cout << ",
  "cin >> ",
  "long long ",
  "const auto& ",
  "const int ",
  "nullptr",
  ".size()",
  ".empty()",
  ".begin(), ",
  ".end()",
  ".front()",
  ".top()",
  ".push(",
  ".pop()",
  "INT_MAX",
  "INT_MIN",
  "return ",
  "struct ",
  "class ",
  "public:",
  "private:",
  "while (",
  "else if (",
  "void ",
  "bool ",
  "true",
  "false",
  "pair<int, int>",
  "map<int, int>",
  "set<int>",
  "queue<int>",
  "stack<int>",
];

const RESERVED_CONTROL_SET = new Set<number>([ESC_CODE, EXT_CODE, ...SINGLE_BYTE_SLOTS]);

interface DictEntry {
  token: string;
  marker: string;
}

const ENCODE_ENTRIES: DictEntry[] = CPP_DICTIONARY.map((token, idx) => {
  if (idx < SINGLE_BYTE_SLOTS.length) {
    return { token, marker: String.fromCharCode(SINGLE_BYTE_SLOTS[idx]) };
  }
  const extIdx = idx - SINGLE_BYTE_SLOTS.length;
  return {
    token,
    marker: String.fromCharCode(EXT_CODE, 0x21 + extIdx),
  };
});

const SINGLE_DECODE_MAP = new Map<number, string>();
const EXT_DECODE_MAP = new Map<number, string>();

ENCODE_ENTRIES.forEach((entry, idx) => {
  if (idx < SINGLE_BYTE_SLOTS.length) {
    SINGLE_DECODE_MAP.set(SINGLE_BYTE_SLOTS[idx], entry.token);
  } else {
    EXT_DECODE_MAP.set(0x21 + (idx - SINGLE_BYTE_SLOTS.length), entry.token);
  }
});

/**
 * Stage 1 (Encode): Escapes any literal reserved control bytes, then folds
 * frequent C++ boilerplate & indentation into compact 1- or 2-byte markers.
 * 100% lossless for any valid JS string.
 */
export function preEncodeCpp(source: string): string {
  // First escape any literal reserved control characters so decoding is strictly lossless
  let escaped = "";
  let needsEscape = false;
  for (let i = 0; i < source.length; i++) {
    const code = source.charCodeAt(i);
    if (RESERVED_CONTROL_SET.has(code)) {
      needsEscape = true;
      break;
    }
  }
  if (needsEscape) {
    for (let i = 0; i < source.length; i++) {
      const code = source.charCodeAt(i);
      if (RESERVED_CONTROL_SET.has(code)) {
        escaped += String.fromCharCode(ESC_CODE, code === 0x7f ? 0x7e : code + 0x40);
      } else {
        escaped += source[i];
      }
    }
  } else {
    escaped = source;
  }

  let out = escaped;
  for (const { token, marker } of ENCODE_ENTRIES) {
    if (out.includes(token)) {
      out = out.split(token).join(marker);
    }
  }
  return out;
}

/**
 * Stage 1 (Decode): Exact inverse of `preEncodeCpp`.
 */
export function postDecodeCpp(encoded: string): string {
  let out = "";
  for (let i = 0; i < encoded.length; i++) {
    const code = encoded.charCodeAt(i);
    if (code === ESC_CODE && i + 1 < encoded.length) {
      const next = encoded.charCodeAt(++i);
      out += String.fromCharCode(next === 0x7e ? 0x7f : next - 0x40);
    } else if (code === EXT_CODE && i + 1 < encoded.length) {
      const next = encoded.charCodeAt(++i);
      out += EXT_DECODE_MAP.get(next) ?? "";
    } else if (SINGLE_DECODE_MAP.has(code)) {
      out += SINGLE_DECODE_MAP.get(code)!;
    } else {
      out += encoded[i];
    }
  }
  return out;
}

/**
 * Stage 3: Chunk-safe unpadded Base64url encoding/decoding (`A-Za-z0-9-_`).
 */
export function bytesToBase64Url(bytes: Uint8Array): string {
  const CHUNK_SIZE = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += CHUNK_SIZE) {
    const chunk = bytes.subarray(i, i + CHUNK_SIZE);
    binary += String.fromCharCode.apply(null, Array.from(chunk));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function base64UrlToBytes(str: string): Uint8Array {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = base64.length % 4;
  if (pad === 2) base64 += "==";
  else if (pad === 3) base64 += "=";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function supportsDeflateRaw(): boolean {
  return typeof CompressionStream === "function" && typeof DecompressionStream === "function";
}

async function streamTransform(
  bytes: Uint8Array,
  stream: CompressionStream | DecompressionStream,
): Promise<Uint8Array> {
  const writer = stream.writable.getWriter();
  const writePromise = writer.write(bytes as BufferSource).then(() => writer.close());

  const reader = stream.readable.getReader();
  const chunks: Uint8Array[] = [];
  let totalLen = 0;

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    if (value) {
      chunks.push(value);
      totalLen += value.byteLength;
    }
  }
  await writePromise;

  const merged = new Uint8Array(totalLen);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

async function deflateRaw(text: string): Promise<Uint8Array> {
  const input = new TextEncoder().encode(text);
  return streamTransform(input, new CompressionStream("deflate-raw"));
}

async function inflateRaw(bytes: Uint8Array): Promise<string> {
  const output = await streamTransform(bytes, new DecompressionStream("deflate-raw"));
  return new TextDecoder().decode(output);
}

/**
 * Stage 4: Encodes code using the shortest-wins multi-stage strategy:
 *   - `2.<b64url>` : C++ dictionary folding + deflate-raw + Base64url
 *   - `1.<b64url>` : deflate-raw + Base64url
 *   - `<lzstring>` : legacy LZString fallback (also wins on very tiny snippets)
 */
export async function encodeCodeForUrl(code: string): Promise<string> {
  const legacyCandidate = LZString.compressToEncodedURIComponent(code);

  if (!supportsDeflateRaw() || code.length < 32) {
    return legacyCandidate;
  }

  try {
    const [rawCompressed, dictCompressed] = await Promise.all([
      deflateRaw(code),
      deflateRaw(preEncodeCpp(code)),
    ]);

    const v1Candidate = `1.${bytesToBase64Url(rawCompressed)}`;
    const v2Candidate = `2.${bytesToBase64Url(dictCompressed)}`;

    let best = legacyCandidate;
    if (v1Candidate.length < best.length) best = v1Candidate;
    if (v2Candidate.length < best.length) best = v2Candidate;
    return best;
  } catch {
    return legacyCandidate;
  }
}

/**
 * Decodes any versioned (`2.`, `1.`) or legacy LZString URL payload.
 */
export async function decodeCodeFromUrl(encoded: string): Promise<string | null> {
  if (!encoded) return null;

  try {
    if (encoded.startsWith("2.")) {
      if (!supportsDeflateRaw()) return null;
      const inflated = await inflateRaw(base64UrlToBytes(encoded.slice(2)));
      return postDecodeCpp(inflated);
    }
    if (encoded.startsWith("1.")) {
      if (!supportsDeflateRaw()) return null;
      return await inflateRaw(base64UrlToBytes(encoded.slice(2)));
    }
    return LZString.decompressFromEncodedURIComponent(encoded);
  } catch {
    // Fallback attempt in case an unversioned string happened to start with "1." / "2."
    try {
      return LZString.decompressFromEncodedURIComponent(encoded);
    } catch {
      return null;
    }
  }
}

/**
 * Stage 5: Reads `#code=...` first (bypasses server HTTP 414 limits),
 * falling back to legacy `?code=...` query links.
 */
export function extractSharedCodeParam(loc: {
  hash: string;
  search: string;
}): { raw: string; source: "hash" | "search" } | null {
  if (loc.hash && loc.hash.length > 1) {
    const hashBody = loc.hash.startsWith("#") ? loc.hash.slice(1) : loc.hash;
    const hashParams = new URLSearchParams(hashBody);
    const hashCode = hashParams.get("code");
    if (hashCode !== null && hashCode.length > 0) {
      return { raw: hashCode, source: "hash" };
    }
  }

  if (loc.search && loc.search.length > 1) {
    const searchParams = new URLSearchParams(loc.search);
    const queryCode = searchParams.get("code");
    if (queryCode !== null && queryCode.length > 0) {
      return { raw: queryCode, source: "search" };
    }
  }

  return null;
}

/**
 * Builds a shareable URL storing the encoded payload in `#code=...`
 * (never sent to servers/CDNs) and stripping any stale `?code=...`.
 */
export function buildShareUrl(baseHref: string, encodedCode: string | null): string {
  const url = new URL(baseHref);
  url.searchParams.delete("code");

  const hashBody = url.hash.startsWith("#") ? url.hash.slice(1) : url.hash;
  const hashParams = new URLSearchParams(hashBody);
  if (encodedCode) {
    hashParams.set("code", encodedCode);
  } else {
    hashParams.delete("code");
  }

  const nextHash = hashParams.toString();
  url.hash = nextHash ? `#${nextHash}` : "";
  return url.toString();
}

/**
 * Removes `#code=...` and `?code=...` from the URL after loading a shared snippet.
 */
export function stripSharedCodeFromUrl(href: string): string {
  return buildShareUrl(href, null);
}
