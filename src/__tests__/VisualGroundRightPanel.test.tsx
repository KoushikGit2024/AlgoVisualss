import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { VisualGroundRightPanel } from "../codeVisualizer/sideComponents/ui/VisualGroundRightPanel";

function makeProps(overrides: Partial<React.ComponentProps<typeof VisualGroundRightPanel>> = {}) {
  return {
    currentSnapshot: {
      state: {
        callStack: ["main", "dfs"],
      },
    },
    overviewVars: [
      {
        id: "newest",
        type: "int",
        name: "newest",
        value: "99",
        rawValue: 99,
        isInspectable: false,
        opStyle: "text-success",
        func: "dfs",
      },
      {
        id: "older",
        type: "int",
        name: "older",
        value: "1",
        rawValue: 1,
        isInspectable: false,
        opStyle: "text-text",
        func: "dfs",
      },
    ],
    consoleOutput: "Hello World\n42",
    isCallStackCollapsed: false,
    setIsCallStackCollapsed: vi.fn(),
    isVariablesCollapsed: false,
    setIsVariablesCollapsed: vi.fn(),
    isConsoleCollapsed: false,
    setIsConsoleCollapsed: vi.fn(),
    expandedVars: new Set<string>(),
    toggleVarExpand: vi.fn(),
    vSplit: 30,
    cSplit: 65,
    setDraggingDiv: vi.fn(),
    rightPanelRef: React.createRef<HTMLDivElement>() as React.RefObject<HTMLDivElement>,
    varsConsoleRef: React.createRef<HTMLDivElement>() as React.RefObject<HTMLDivElement>,
    outputRef: React.createRef<HTMLDivElement>() as React.RefObject<HTMLDivElement>,
    hSplit: 65,
    ...overrides,
  };
}

describe("VisualGroundRightPanel", () => {
  it("renders call stack with active top frame, variables, and console output", () => {
    render(<VisualGroundRightPanel {...makeProps()} />);

    expect(screen.getAllByText("dfs()").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("main()")).toBeInTheDocument();
    expect(screen.getByText("newest")).toBeInTheDocument();
    expect(screen.getByText("99")).toBeInTheDocument();
    expect(screen.getByText(/Hello World/)).toBeInTheDocument();
  });

  it("copies console output to clipboard and shows Copied feedback", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<VisualGroundRightPanel {...makeProps()} />);

    const copyBtn = screen.getByLabelText("Copy console output");
    expect(copyBtn).not.toBeDisabled();
    fireEvent.click(copyBtn);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("Hello World\n42");
      expect(screen.getByText("Copied")).toBeInTheDocument();
    });
  });

  it("disables the Copy button when console output is empty", () => {
    render(<VisualGroundRightPanel {...makeProps({ consoleOutput: "" })} />);

    const copyBtn = screen.getByLabelText("Copy console output");
    expect(copyBtn).toBeDisabled();
  });
});
