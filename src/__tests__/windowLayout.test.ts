import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import {
  computeTiledLayout,
  useWindowLayout,
} from "../codeVisualizer/sideComponents/hooks/useWindowLayout";
import {
  computeResizedRect,
  detectSnapTarget,
  MIN_WINDOW_WIDTH,
  MIN_WINDOW_HEIGHT,
} from "../codeVisualizer/sideComponents/DraggableWindow";
import type { CanvasState } from "../codeVisualizer/sideComponents/detectVisualizer";

const makeState = (id: string, type: CanvasState["type"]): CanvasState => ({
  id,
  type,
  usedKeys: [id],
  props: {},
});

describe("computeTiledLayout", () => {
  it("maximizes a single window", () => {
    const layout = computeTiledLayout(["array"]);
    expect(layout.array.isMaximized).toBe(true);
    expect(layout.array.snap).toBe("none");
  });

  it("splits 2 windows into left and right halves", () => {
    const layout = computeTiledLayout(["array", "stack"]);
    expect(layout.array.snap).toBe("left");
    expect(layout.stack.snap).toBe("right");
  });

  it("tiles 3 windows into left + top-right + bottom-right", () => {
    const layout = computeTiledLayout(["array", "stack", "queue"]);
    expect(layout.array.snap).toBe("left");
    expect(layout.stack.snap).toBe("top-right");
    expect(layout.queue.snap).toBe("bottom-right");
  });

  it("tiles 4 windows into a clean 2x2 quadrant grid", () => {
    const layout = computeTiledLayout(["array", "stack", "queue", "map"]);
    expect(layout.array.snap).toBe("top-left");
    expect(layout.stack.snap).toBe("top-right");
    expect(layout.queue.snap).toBe("bottom-left");
    expect(layout.map.snap).toBe("bottom-right");
  });
});

describe("computeResizedRect & detectSnapTarget", () => {
  it("clamps corner resizing inside parent bounds and respects minimum size", () => {
    const bounds = { width: 800, height: 500 };
    const start = { x: 100, y: 80, width: 300, height: 200 };

    expect(computeResizedRect(start, "se", 600, 400, bounds)).toEqual({
      x: 100,
      y: 80,
      width: 700,
      height: 420,
    });

    const shrunk = computeResizedRect(start, "se", -500, -500, bounds);
    expect(shrunk.width).toBe(MIN_WINDOW_WIDTH);
    expect(shrunk.height).toBe(MIN_WINDOW_HEIGHT);

    expect(computeResizedRect(start, "nw", -200, -200, bounds)).toEqual({
      x: 0,
      y: 0,
      width: 400,
      height: 280,
    });
  });

  it("never triggers maximize on minor side slides near the top edge", () => {
    const parentRect = { left: 100, top: 100, right: 900, bottom: 600, width: 800, height: 500 };

    expect(detectSnapTarget(450, 104, 40, -2, parentRect)).toBeNull();
    expect(detectSnapTarget(450, 106, -35, -3, parentRect)).toBeNull();
    expect(detectSnapTarget(450, 105, 12, -10, parentRect)).toBeNull();

    expect(detectSnapTarget(500, 104, 4, -35, parentRect)).toBe("maximize");
    expect(detectSnapTarget(105, 300, -40, 2, parentRect)).toBe("left");
    expect(detectSnapTarget(895, 300, 40, -3, parentRect)).toBe("right");
    expect(detectSnapTarget(108, 108, -40, -30, parentRect)).toBe("top-left");
    expect(detectSnapTarget(892, 592, 40, 30, parentRect)).toBe("bottom-right");
  });
});

describe("useWindowLayout", () => {
  it("auto-tiles when a second window appears mid-simulation and supports tileAllWindows()", () => {
    const { result, rerender } = renderHook(({ grouped }) => useWindowLayout(grouped), {
      initialProps: {
        grouped: { array: [makeState("arr", "array")] } as Record<string, CanvasState[]>,
      },
    });

    expect(result.current.windowStates.array?.isMaximized).toBe(true);

    // Second structure appears mid-run -> auto-splits left/right
    rerender({
      grouped: {
        array: [makeState("arr", "array")],
        stack: [makeState("stk", "stack")],
      },
    });

    expect(result.current.windowStates.array?.snap).toBe("left");
    expect(result.current.windowStates.stack?.snap).toBe("right");

    // User manually minimizes one, then clicks Tile -> restores clean split
    act(() => {
      result.current.updateWindow("stack", { isMinimized: true, userMoved: true });
    });
    expect(result.current.windowStates.stack?.isMinimized).toBe(true);

    act(() => {
      result.current.tileAllWindows();
    });
    expect(result.current.windowStates.stack?.isMinimized).toBe(false);
    expect(result.current.windowStates.array?.snap).toBe("left");
    expect(result.current.windowStates.stack?.snap).toBe("right");
  });
});
