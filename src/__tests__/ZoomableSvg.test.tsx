import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ZoomableSvg } from "../codeVisualizer/dataStructures/ZoomableSvg";

describe("ZoomableSvg", () => {
  it("renders children inside data-zoom-content and marks bottom-right controls data-export-ignore", () => {
    const { container } = render(
      <ZoomableSvg label="Binary Tree">
        <div style={{ width: 200, height: 120 }}>RootNode</div>
      </ZoomableSvg>,
    );

    expect(screen.getByRole("img", { name: "Binary Tree" })).toBeInTheDocument();
    expect(screen.getByText("RootNode")).toBeInTheDocument();

    const zoomContent = container.querySelector('[data-zoom-content="true"]');
    expect(zoomContent).not.toBeNull();
    expect(zoomContent?.textContent).toContain("RootNode");

    const zoomInBtn = screen.getByLabelText("Zoom in");
    const controls = zoomInBtn.closest('[data-export-ignore="true"]');
    expect(controls).not.toBeNull();
    expect(controls?.className).toContain("bottom-1.5");
    expect(controls?.className).toContain("right-1.5");
  });

  it("zooms in and out within [20%, 400%] bounds and disables buttons at limits", () => {
    render(
      <ZoomableSvg label="Graph">
        <div style={{ width: 100, height: 100 }}>GraphCanvas</div>
      </ZoomableSvg>,
    );

    const zoomIn = screen.getByLabelText("Zoom in");
    const zoomOut = screen.getByLabelText("Zoom out");
    const fitBtn = screen.getByLabelText("Fit diagram to view");

    expect(fitBtn.textContent).toBe("100%");

    fireEvent.click(zoomIn);
    expect(fitBtn.textContent).toBe("120%");

    // Repeatedly zoom in to hit MAX_SCALE (400%)
    for (let i = 0; i < 15; i++) {
      fireEvent.click(zoomIn);
    }
    expect(fitBtn.textContent).toBe("400%");
    expect(zoomIn).toBeDisabled();
    expect(zoomOut).not.toBeDisabled();

    // Reset via clicking percentage readout
    fireEvent.click(fitBtn);
    expect(fitBtn.textContent).toBe("100%");
    expect(zoomIn).not.toBeDisabled();

    // Repeatedly zoom out to hit MIN_SCALE (20%)
    for (let i = 0; i < 15; i++) {
      fireEvent.click(zoomOut);
    }
    expect(fitBtn.textContent).toBe("20%");
    expect(zoomOut).toBeDisabled();

    // Reset via dedicated Reset button
    fireEvent.click(screen.getByLabelText("Reset zoom and pan"));
    expect(fitBtn.textContent).toBe("100%");
  });

  it("resets zoom on canvas double-click", () => {
    render(
      <ZoomableSvg label="Trie">
        <div style={{ width: 120, height: 120 }}>TrieCanvas</div>
      </ZoomableSvg>,
    );

    const canvas = screen.getByRole("img", { name: "Trie" });
    const fitBtn = screen.getByLabelText("Fit diagram to view");

    fireEvent.click(screen.getByLabelText("Zoom in"));
    expect(fitBtn.textContent).toBe("120%");

    fireEvent.doubleClick(canvas);
    expect(fitBtn.textContent).toBe("100%");
  });
});
