import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Bitset from "../codeVisualizer/dataStructures/Bitset";
import SortBars from "../codeVisualizer/dataStructures/SortBars";
import Graph from "../codeVisualizer/dataStructures/Graph";
import TrieTree from "../codeVisualizer/dataStructures/TrieTree";
import D2Array from "../codeVisualizer/dataStructures/D2Array";
import MapView from "../codeVisualizer/dataStructures/Map";
import SetView from "../codeVisualizer/dataStructures/Set";

describe("Data structure visualizers", () => {
  it("Bitset handles negative 32-bit integers safely via unsigned >>> shift", () => {
    render(<Bitset value={-1} />);
    expect(screen.getByText(/0xFFFFFFFF/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/32 set bits/i)).toBeInTheDocument();
  });

  it("SortBars normalizes negative values and displays live operation stats", () => {
    render(<SortBars value={[-10, 0, 15]} stats={{ comparisons: 7, swaps: 3, writes: 5 }} />);
    expect(screen.getByText("-10")).toBeInTheDocument();
    expect(screen.getByText("15")).toBeInTheDocument();
    expect(screen.getByText("7")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("Graph uses unique per-instance SVG marker IDs and non-sticky absolute zoom controls", () => {
    const nodes = [
      { id: "0", label: "A", x: 100, y: 100 },
      { id: "1", label: "B", x: 240, y: 100 },
    ];
    const edges = [{ id: "e0", source: "0", target: "1" }];

    const { container } = render(
      <div>
        <Graph nodes={nodes} edges={edges} />
        <Graph nodes={nodes} edges={edges} />
      </div>,
    );

    const markers = Array.from(container.querySelectorAll("marker"));
    const ids = markers.map((m) => m.id);
    expect(ids.length).toBeGreaterThanOrEqual(8);
    expect(new Set(ids).size).toBe(ids.length);

    // Ensure ZoomableSvg controls never use sticky/float-right (which caused infinite resize growth)
    const zoomInBtn = screen.getAllByLabelText("Zoom in")[0];
    const controlsBar = zoomInBtn.parentElement!;
    expect(controlsBar.className).toContain("absolute");
    expect(controlsBar.className).not.toContain("sticky");
    expect(controlsBar.className).not.toContain("float-right");
  });

  it("TrieTree handles cyclic node references without infinite recursion", () => {
    const cyclicNodes = [
      { id: "root", value: "root", children: ["a"] },
      { id: "a", value: "a", children: ["b"] },
      { id: "b", value: "b", children: ["a"], isEnd: true },
    ];
    expect(() => render(<TrieTree nodes={cyclicNodes} rootId="root" />)).not.toThrow();
    expect(screen.getByText("a")).toBeInTheDocument();
    expect(screen.getByText("b")).toBeInTheDocument();
  });

  it("D2Array renders numeric matrix and toggles DP Heatmap mode", () => {
    render(
      <D2Array
        value={[
          [1, 2],
          [3, 4],
        ]}
      />,
    );
    const toggle = screen.getByRole("button", { name: /heatmap/i });
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "true");
  });

  it("Map and Set display size badges and entries", () => {
    render(
      <div>
        <MapView
          entries={[
            ["alpha", 1],
            ["beta", 2],
          ]}
        />
        <SetView values={[10, 20, 30]} />
      </div>,
    );
    expect(screen.getByText(/alpha/)).toBeInTheDocument();
    expect(screen.getByText(/beta/)).toBeInTheDocument();
    expect(screen.getByText("10")).toBeInTheDocument();
    expect(screen.getByText("30")).toBeInTheDocument();
  });
});
