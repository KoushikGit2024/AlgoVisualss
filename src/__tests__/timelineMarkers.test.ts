import { describe, it, expect } from "vitest";
import { buildTimelineMarkers } from "../codeVisualizer/sideComponents/utils/timelineMarkers";

describe("buildTimelineMarkers", () => {
  it("classifies Output, Input, Call, Swap, and State (DECLARE/ASSIGNMENT) events accurately", () => {
    const snapshots = [
      { event: { type: "DECLARE", payload: { variable: "arr" } } },
      { event: { type: "INPUT", payload: { variable: "n" } } },
      { event: { type: "CALL", payload: { function: "sort" } } },
      { event: { type: "ASSIGNMENT", payload: { variable: "i" } } },
      { event: { type: "SWAP", payload: { variable: "arr" } } },
      { event: { type: "WRITE", payload: { output: "done\n" } } },
    ];

    const { markers, stepsByKind } = buildTimelineMarkers(snapshots);

    expect(stepsByKind.mutation).toEqual([0, 3]);
    expect(stepsByKind.input).toEqual([1]);
    expect(stepsByKind.call).toEqual([2]);
    expect(stepsByKind.swap).toEqual([4]);
    expect(stepsByKind.output).toEqual([5]);
    expect(markers.map((m) => m.kind)).toEqual([
      "mutation",
      "input",
      "call",
      "mutation",
      "swap",
      "output",
    ]);
  });

  it("buckets dense timelines to prevent overlapping ticks while keeping full per-kind step indices", () => {
    const snapshots = Array.from({ length: 200 }, (_, i) => {
      if (i % 50 === 0) return { event: { type: "WRITE", payload: { output: `row ${i}` } } };
      if (i % 10 === 0) return { event: { type: "CALL", payload: { function: "step" } } };
      return { event: { type: "ASSIGNMENT", payload: { variable: "x" } } };
    });

    const { markers, stepsByKind } = buildTimelineMarkers(snapshots);

    expect(markers.length).toBeLessThanOrEqual(44);
    expect(stepsByKind.output.length).toBe(4);
    expect(stepsByKind.call.length).toBe(16);
    expect(stepsByKind.mutation.length).toBe(180);
    // Higher-priority output/call events win their bucket and report extra grouped events in label
    expect(markers.some((m) => m.kind === "output" && m.label.includes("more)"))).toBe(true);
    expect(markers.some((m) => m.kind === "mutation")).toBe(true);
  });

  it("returns empty results for 0 or 1 snapshots", () => {
    expect(buildTimelineMarkers([]).markers).toEqual([]);
    expect(buildTimelineMarkers([{ event: { type: "DECLARE" } }]).markers).toEqual([]);
  });
});
