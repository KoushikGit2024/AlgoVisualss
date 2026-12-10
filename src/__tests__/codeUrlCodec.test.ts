import { describe, it, expect } from "vitest";
import LZString from "lz-string";
import {
  preEncodeCpp,
  postDecodeCpp,
  encodeCodeForUrl,
  decodeCodeFromUrl,
  extractSharedCodeParam,
  buildShareUrl,
  stripSharedCodeFromUrl,
} from "../lib/codeUrlCodec";

const SAMPLE_CPP = `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<vector<pair<int, int>>> adj(6);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    vector<int> dist(6, INT_MAX);
    dist[0] = 0;
    pq.push({0, 0});
    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (const auto& [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    for (int i = 0; i < 6; i++) {
        std::cout << dist[i] << " ";
    }
    return 0;
}
`;

describe("codeUrlCodec multi-stage URL encoding & compression", () => {
  it("losslessly round-trips C++ code and literal control characters through Stage 1", () => {
    const tricky = `${SAMPLE_CPP}\n// ctrl: \x01 \x07 \x1b \x1f \x7f \t \r\n // unicode: π 🚀`;
    const folded = preEncodeCpp(tricky);
    expect(folded.length).toBeLessThan(tricky.length);
    expect(postDecodeCpp(folded)).toBe(tricky);
  });

  it("round-trips medium and large C++ programs and beats legacy LZString on large inputs", async () => {
    const largeCpp = Array.from({ length: 18 }, (_, i) =>
      SAMPLE_CPP.replace("int main()", `void solve_${i}()`),
    ).join("\n");

    const encoded = await encodeCodeForUrl(largeCpp);
    const decoded = await decodeCodeFromUrl(encoded);
    expect(decoded).toBe(largeCpp);

    const legacy = LZString.compressToEncodedURIComponent(largeCpp);
    expect(encoded.length).toBeLessThanOrEqual(legacy.length);
  });

  it("remains 100% backward compatible with legacy LZString ?code=... links", async () => {
    const legacyEncoded = LZString.compressToEncodedURIComponent(SAMPLE_CPP);
    expect(await decodeCodeFromUrl(legacyEncoded)).toBe(SAMPLE_CPP);
  });

  it("uses #code= hash fragment on share and reads both #code= and legacy ?code=", () => {
    const shared = buildShareUrl(
      "https://example.com/editor?lang=c%2B%2B&code=old",
      "2.abc_123-XYZ",
    );
    expect(shared).toBe("https://example.com/editor?lang=c%2B%2B#code=2.abc_123-XYZ");

    const parsedUrl = new URL(shared);
    expect(extractSharedCodeParam({ hash: parsedUrl.hash, search: parsedUrl.search })).toEqual({
      raw: "2.abc_123-XYZ",
      source: "hash",
    });

    expect(
      extractSharedCodeParam({ hash: "", search: "?lang=c%2B%2B&code=legacyPayload" }),
    ).toEqual({
      raw: "legacyPayload",
      source: "search",
    });

    expect(stripSharedCodeFromUrl(shared)).toBe("https://example.com/editor?lang=c%2B%2B");
  });
});
