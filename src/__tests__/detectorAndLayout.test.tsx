import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import {
  detectVisualizer,
  type CanvasState,
} from "../codeVisualizer/sideComponents/detectVisualizer";
import { VisualizerWindows } from "../codeVisualizer/sideComponents/ui/VisualizerWindows";

describe("detectVisualizer deduplication and this. handling", () => {
  it("deduplicates overlapping linked lists across Pass 1 (curr) and Pass 2 (this.head) and merges pointers", () => {
    const node2 = { __original_ref_id: "ref_2", val: 20, next: null };
    const node1 = { __original_ref_id: "ref_1", val: 10, next: node2 };

    const vars: Record<string, any> = {
      curr: { type: "ListNode*", value: node2 },
      this: {
        type: "MyLinkedList",
        value: { head: node1 },
      },
    };

    const states = detectVisualizer(vars);
    const lists = states.filter((s) => s.type === "linkedlist");
    expect(lists).toHaveLength(1);
    expect(lists[0].id).toBe("this.head");
    expect(lists[0].props.nodes).toHaveLength(2);

    const ptrNames = (lists[0].props.pointers as { name: string }[]).map((p) => p.name);
    expect(ptrNames).toContain("curr");
  });

  it("preserves rawType for struct/this container fields (e.g., this.stk detected as stack, not array)", () => {
    const vars: Record<string, any> = {
      this: {
        type: "MinStack",
        value: {
          stk: { __type: "stack", data: [1, 2, 3] },
          q: { __type: "queue", data: [4, 5] },
        },
      },
    };

    const states = detectVisualizer(vars);
    const stk = states.find((s) => s.id === "this.stk");
    const q = states.find((s) => s.id === "this.q");

    expect(stk?.type).toBe("stack");
    expect(q?.type).toBe("queue");
  });

  it("deduplicates overlapping BST pointers (root and tree_sub) into a single tree", () => {
    const leftLeaf = { __original_ref_id: "t_left", val: 5, left: null, right: null };
    const rootNode = { __original_ref_id: "t_root", val: 10, left: leftLeaf, right: null };

    const vars: Record<string, any> = {
      root: { type: "TreeNode*", value: rootNode },
      tree_sub: { type: "TreeNode*", value: leftLeaf },
    };

    const states = detectVisualizer(vars);
    const trees = states.filter((s) => s.type === "tree");
    expect(trees).toHaveLength(1);
    expect(trees[0].id).toBe("root");
    expect(trees[0].props.nodes).toHaveLength(2);
  });
});

describe("VisualizerWindows responsive orientation-aware layout & PNG-only export", () => {
  const makeLayoutRef = () =>
    ({ current: document.createElement("div") }) as React.RefObject<HTMLDivElement>;

  it("stacks multiple horizontal arrays vertically with zero min-w-87.5 bloat and strips raw this. prefix", () => {
    const grouped: Record<string, CanvasState[]> = {
      array: [
        { id: "this.nums", type: "array", usedKeys: ["this.nums"], props: { value: [1, 2, 3] } },
        { id: "dp", type: "array", usedKeys: ["dp"], props: { value: [0, 1, 2] } },
      ],
    };

    const { container } = render(
      <VisualizerWindows
        groupedStates={grouped}
        windowStates={{}}
        updateWindow={vi.fn()}
        bringToFront={vi.fn()}
        layoutAreaRef={makeLayoutRef()}
      />,
    );

    expect(screen.getByText("nums")).toBeInTheDocument();
    expect(screen.queryByText("this.nums")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Export arrays as PNG")).toBeInTheDocument();
    expect(container.innerHTML).not.toContain("min-w-87.5");
    expect(container.querySelector(".flex-col.items-stretch")).not.toBeNull();
  });

  it("lays out multiple vertical stacks side-by-side in a compact wrap container", () => {
    const grouped: Record<string, CanvasState[]> = {
      stack: [
        { id: "s1", type: "stack", usedKeys: ["s1"], props: { value: [1, 2] } },
        { id: "s2", type: "stack", usedKeys: ["s2"], props: { value: [3, 4] } },
      ],
    };

    const { container } = render(
      <VisualizerWindows
        groupedStates={grouped}
        windowStates={{}}
        updateWindow={vi.fn()}
        bringToFront={vi.fn()}
        layoutAreaRef={makeLayoutRef()}
      />,
    );

    expect(container.querySelector(".flex-wrap.items-start")).not.toBeNull();
    expect(container.innerHTML).not.toContain("min-w-87.5");
  });
});
