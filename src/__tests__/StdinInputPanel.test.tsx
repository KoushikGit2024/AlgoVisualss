import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { StdinInputPanel } from "../codeVisualizer/sideComponents/ui/StdinInputPanel";

describe("StdinInputPanel", () => {
  it("renders the live terminal-style cin popup portaled to document.body with cout output and submits on Enter", () => {
    const onSubmitLiveInput = vi.fn();
    const onSkipLiveInput = vi.fn();
    const onCancelLiveInput = vi.fn();

    render(
      <StdinInputPanel
        stdin=""
        onChange={vi.fn()}
        needsInput={true}
        isOpen={false}
        setIsOpen={vi.fn()}
        livePrompt={{
          variable: "n",
          varType: "int",
          line: 6,
          outputSoFar: "Enter n: ",
        }}
        onSubmitLiveInput={onSubmitLiveInput}
        onSkipLiveInput={onSkipLiveInput}
        onCancelLiveInput={onCancelLiveInput}
      />,
    );

    expect(screen.getByText(/cin >> n/)).toBeInTheDocument();
    expect(screen.getByText("int")).toBeInTheDocument();
    expect(screen.getByText("Line 6")).toBeInTheDocument();
    expect(screen.getByText(/Enter n:/)).toBeInTheDocument();

    const input = screen.getByPlaceholderText(/Enter value for n/i);
    fireEvent.change(input, { target: { value: "5" } });
    fireEvent.submit(input.closest("form")!);

    expect(onSubmitLiveInput).toHaveBeenCalledWith("5");
  });

  it("invokes Skip and Cancel callbacks from the live terminal popup", () => {
    const onSkipLiveInput = vi.fn();
    const onCancelLiveInput = vi.fn();

    render(
      <StdinInputPanel
        stdin=""
        onChange={vi.fn()}
        isOpen={false}
        setIsOpen={vi.fn()}
        livePrompt={{
          variable: "x",
          varType: "double",
          line: 9,
          outputSoFar: "",
        }}
        onSubmitLiveInput={vi.fn()}
        onSkipLiveInput={onSkipLiveInput}
        onCancelLiveInput={onCancelLiveInput}
      />,
    );

    fireEvent.click(screen.getByText("Skip"));
    expect(onSkipLiveInput).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onCancelLiveInput).toHaveBeenCalledTimes(1);
  });

  it("opens the manual pre-fill stdin dialog and clears input", () => {
    const onChange = vi.fn();
    const setIsOpen = vi.fn();

    render(
      <StdinInputPanel
        stdin="10 20 30"
        onChange={onChange}
        isOpen={true}
        setIsOpen={setIsOpen}
        livePrompt={null}
      />,
    );

    expect(screen.getByText("Input (3)")).toBeInTheDocument();
    expect(screen.getByText(/Standard Input \(cin \/ getline\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText("Clear"));
    expect(onChange).toHaveBeenCalledWith("");
  });
});
