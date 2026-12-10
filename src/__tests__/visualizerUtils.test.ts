import { describe, it, expect } from "vitest";
import { safeStringify, getPointerRanges } from "../codeVisualizer/dataStructures/visualizerUtils";

describe("safeStringify", () => {
  it("handles primitives, null, and undefined", () => {
    expect(safeStringify(null)).toBe("null");
    expect(safeStringify(undefined)).toBe("undefined");
    expect(safeStringify(42)).toBe("42");
    expect(safeStringify("hello")).toBe("hello");
    expect(safeStringify(true)).toBe("true");
  });

  it("serializes plain objects and arrays", () => {
    expect(safeStringify([1, 2, 3])).toBe("[1,2,3]");
    expect(safeStringify({ a: 1, b: "x" })).toBe('{"a":1,"b":"x"}');
  });

  it("replaces circular references safely without throwing", () => {
    const node: Record<string, unknown> = { val: 10 };
    node.next = node;
    expect(() => safeStringify(node)).not.toThrow();
    expect(safeStringify(node)).toBe('{"val":10,"next":"[Circular]"}');
  });
});

describe("getPointerRanges", () => {
  it("returns existing ranges when no pointers are provided", () => {
    expect(getPointerRanges([], [[1, 4]])).toEqual([[1, 4]]);
  });

  it("detects standard two-pointer pairs (left/right, l/r, low/high, start/end)", () => {
    const ranges = getPointerRanges([
      { name: "left", index: 1 },
      { name: "right", index: 5 },
      { name: "low", index: 2 },
      { name: "high", index: 4 },
    ]);
    expect(ranges).toContainEqual([1, 5]);
    expect(ranges).toContainEqual([2, 4]);
  });

  it("supports suffixed pointer names like window_start / window_end", () => {
    const ranges = getPointerRanges([
      { name: "window_start", index: 0 },
      { name: "window_end", index: 3 },
    ]);
    expect(ranges).toEqual([[0, 3]]);
  });

  it("ignores inverted pairs where start > end", () => {
    const ranges = getPointerRanges([
      { name: "l", index: 6 },
      { name: "r", index: 2 },
    ]);
    expect(ranges).toEqual([]);
  });
});
