import { describe, it, expect } from "vitest";
import { renderHook, render, screen } from "@testing-library/react";
import { useVariableParser } from "../codeVisualizer/sideComponents/hooks/useVariableParser";
import { DynamicPrimitive } from "../codeVisualizer/dataStructures/DynamicPrimitive";
import MapView from "../codeVisualizer/dataStructures/Map";

describe("useVariableParser", () => {
  it("lists variables in reverse declaration order (most recently declared first)", () => {
    const snapshot = {
      event: { type: "DECLARE", payload: { variable: "third" } },
      state: {
        callStack: ["main"],
        variables: {
          first: { type: "int", value: 1 },
          second: { type: "string", value: "hello" },
          third: { type: "double", value: 3.5 },
        },
      },
    };

    const { result } = renderHook(() => useVariableParser(snapshot));

    expect(result.current.overviewVars.map((v) => v.name)).toEqual(["third", "second", "first"]);
    expect(result.current.overviewVars[0].opStyle).toContain("text-success");
    expect(result.current.overviewVars[1].opStyle).toBe("text-text");
  });

  it("applies distinct highlight styles for READ, COMPARE, and SWAP events", () => {
    const makeSnap = (type: string) => ({
      event: { type, payload: { variable: "x" } },
      state: {
        callStack: ["solve"],
        variables: { x: { type: "int", value: 10 } },
      },
    });

    const readHook = renderHook(() => useVariableParser(makeSnap("READ")));
    expect(readHook.result.current.overviewVars[0].opStyle).toContain("text-accent");

    const cmpHook = renderHook(() => useVariableParser(makeSnap("COMPARE")));
    expect(cmpHook.result.current.overviewVars[0].opStyle).toContain("text-amber-400");

    const swapHook = renderHook(() => useVariableParser(makeSnap("SWAP")));
    expect(swapHook.result.current.overviewVars[0].opStyle).toContain("text-accent-3");
  });
});

describe("DynamicPrimitive & Map recursive layout", () => {
  it("renders nested recursive objects without overflow-hidden clipping and guards max depth", () => {
    const nestedNode = {
      key: 101,
      value: "Alice",
      prev: {
        key: 102,
        value: "Bob",
        prev: {
          key: 103,
          value: "Charlie",
          prev: {
            key: 104,
            value: "Dave",
            prev: {
              key: 105,
              value: "Eve",
              prev: {
                key: 106,
                value: "Frank",
              },
            },
          },
        },
      },
    };

    const { container } = render(<DynamicPrimitive value={nestedNode} />);

    expect(screen.getByText('"Alice"')).toBeInTheDocument();
    expect(screen.getByText('"Bob"')).toBeInTheDocument();
    expect(screen.getAllByText("[Max Depth Reached]").length).toBeGreaterThan(0);
    expect(container.querySelector(".overflow-hidden")).toBeNull();
  });

  it("renders Map with recursive object values without a 340px width cap", () => {
    const { container } = render(
      <MapView
        entries={[[101, { key: 101, value: "Alice", prev: { key: 100, value: "Root" } }]]}
      />,
    );

    const mapRoot = container.querySelector('[role="img"]') as HTMLElement;
    expect(mapRoot.className).not.toContain("max-w-[340px]");
    expect(mapRoot.className).toContain("w-max");
    expect(screen.getByText('"Alice"')).toBeInTheDocument();
    expect(screen.getByText('"Root"')).toBeInTheDocument();
  });
});
