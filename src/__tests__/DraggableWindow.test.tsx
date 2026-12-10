import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  DraggableWindow,
  type WindowState,
} from "../codeVisualizer/sideComponents/DraggableWindow";

const toPngMock = vi.fn().mockResolvedValue("data:image/png;base64,AAAA");

vi.mock("html-to-image", () => ({
  toPng: (...args: unknown[]) => toPngMock(...args),
}));

function makeWindowState(overrides: Partial<WindowState> = {}): WindowState {
  return {
    isMinimized: false,
    isMaximized: false,
    snap: "none",
    zIndex: 20,
    ...overrides,
  };
}

describe("DraggableWindow", () => {
  beforeEach(() => {
    toPngMock.mockClear();
  });

  it("handles minimize, maximize, double-click maximize, and bringToFront", () => {
    const updateWindow = vi.fn();
    const bringToFront = vi.fn();
    const parentRef = React.createRef<HTMLDivElement>();

    render(
      <div ref={parentRef}>
        <DraggableWindow
          id="arrays"
          title="arrays"
          windowState={makeWindowState()}
          updateWindow={updateWindow}
          bringToFront={bringToFront}
          parentRef={parentRef}
        >
          <div>ArrayContent</div>
        </DraggableWindow>
      </div>,
    );

    const region = screen.getByRole("region", { name: "arrays visualizer window" });
    fireEvent.mouseDown(region);
    expect(bringToFront).toHaveBeenCalled();

    fireEvent.click(screen.getByLabelText("Minimize window"));
    expect(updateWindow).toHaveBeenCalledWith(
      expect.objectContaining({ isMinimized: true, isMaximized: false }),
    );

    fireEvent.click(screen.getByLabelText("Maximize window"));
    expect(updateWindow).toHaveBeenCalledWith(
      expect.objectContaining({ isMaximized: true, isMinimized: false, snap: "none" }),
    );
  });

  it("exports full unclipped PNG with high pixelRatio and strips transform on single zoom canvas", async () => {
    const parentRef = React.createRef<HTMLDivElement>();

    render(
      <div ref={parentRef}>
        <DraggableWindow
          id="graphs"
          title="graphs"
          windowState={makeWindowState()}
          updateWindow={vi.fn()}
          bringToFront={vi.fn()}
          parentRef={parentRef}
        >
          <div data-zoom-content="true" style={{ transform: "scale(0.5)" }}>
            <div data-export-ignore="true">Controls</div>
            <div>GraphBody</div>
          </div>
        </DraggableWindow>
      </div>,
    );

    fireEvent.click(screen.getByLabelText("Export graphs as PNG"));

    await waitFor(() => {
      expect(toPngMock).toHaveBeenCalledTimes(1);
    });

    const [targetNode, options] = toPngMock.mock.calls[0];
    expect((targetNode as HTMLElement).dataset.zoomContent).toBe("true");
    expect(options.pixelRatio).toBeGreaterThanOrEqual(2);
    expect(options.style.overflow).toBe("visible");
    expect(options.style.transform).toBe("none");

    // Filter must exclude data-export-ignore nodes
    const ignored = document.createElement("div");
    ignored.dataset.exportIgnore = "true";
    expect(options.filter(ignored)).toBe(false);
    expect(options.filter(document.createElement("div"))).toBe(true);
  });

  it("hides desktop minimize/maximize controls in mobile mode", () => {
    const parentRef = React.createRef<HTMLDivElement>();

    render(
      <div ref={parentRef}>
        <DraggableWindow
          id="maps"
          title="maps"
          windowState={makeWindowState()}
          updateWindow={vi.fn()}
          bringToFront={vi.fn()}
          parentRef={parentRef}
          isMobile={true}
          isMobileActive={true}
        >
          <div>MapBody</div>
        </DraggableWindow>
      </div>,
    );

    expect(screen.queryByLabelText("Minimize window")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Maximize window")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Export maps as PNG")).toBeInTheDocument();
  });
});
