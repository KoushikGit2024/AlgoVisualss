import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { VisualGroundToolbar } from "../codeVisualizer/sideComponents/ui/VisualGroundToolbar";

describe("VisualGroundToolbar", () => {
  const baseProps = () => ({
    snapshotsLength: 10,
    currentStep: 2,
    setCurrentStep: vi.fn(),
    isPlaying: false,
    setIsPlaying: vi.fn(),
    speed: 100,
    setSpeed: vi.fn(),
    isCompiling: false,
    handleSimulate: vi.fn(),
    stdin: "",
    setStdin: vi.fn(),
    needsInput: false,
    isStdinOpen: false,
    setIsStdinOpen: vi.fn(),
  });

  it("renders the 1-1000ms speed slider and editable numeric ms input (no multiplier presets)", () => {
    const props = baseProps();
    render(<VisualGroundToolbar {...props} />);

    // Confirm no multiplier preset buttons exist
    expect(screen.queryByText("0.25×")).not.toBeInTheDocument();
    expect(screen.queryByText("1×")).not.toBeInTheDocument();
    expect(screen.queryByText("4×")).not.toBeInTheDocument();
    // Confirm no extra layout-reset clutter button exists
    expect(screen.queryByLabelText("Reset window layout")).not.toBeInTheDocument();

    const sliders = screen.getAllByLabelText("Animation speed in milliseconds");
    const rangeInput = sliders.find(
      (el) => (el as HTMLInputElement).type === "range",
    ) as HTMLInputElement;
    const numberInput = sliders.find(
      (el) => (el as HTMLInputElement).type === "number",
    ) as HTMLInputElement;

    expect(rangeInput).toBeDefined();
    expect(numberInput).toBeDefined();
    expect(rangeInput.min).toBe("1");
    expect(rangeInput.max).toBe("1000");
    expect(rangeInput.value).toBe("100");

    fireEvent.change(rangeInput, { target: { value: "275" } });
    expect(props.setSpeed).toHaveBeenCalledWith(275);

    fireEvent.change(numberInput, { target: { value: "2500" } });
    expect(props.setSpeed).toHaveBeenCalledWith(1000);

    fireEvent.change(numberInput, { target: { value: "0" } });
    expect(props.setSpeed).toHaveBeenCalledWith(1);
  });

  it("displays step counter and triggers Simulate, Restart, Prev, Play, Next", () => {
    const props = baseProps();
    render(<VisualGroundToolbar {...props} />);

    expect(screen.getByText("3 / 10")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Simulate"));
    expect(props.handleSimulate).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByLabelText("Play execution"));
    expect(props.setIsPlaying).toHaveBeenCalledWith(true);

    fireEvent.click(screen.getByLabelText("Restart Visualization"));
    expect(props.setCurrentStep).toHaveBeenCalledWith(0);

    fireEvent.click(screen.getByLabelText("Next step"));
    expect(props.setCurrentStep).toHaveBeenCalled();

    fireEvent.click(screen.getByLabelText("Previous step"));
    expect(props.setCurrentStep).toHaveBeenCalled();
  });

  it("shows Input button only when needsInput is true and jumps on vertical timeline ticks", () => {
    const propsNoInput = baseProps();
    const { rerender } = render(
      <VisualGroundToolbar
        {...propsNoInput}
        needsInput={false}
        eventMarkers={[
          { step: 4, kind: "output", label: "Step 5 · Output: 42" },
          { step: 7, kind: "call", label: "Step 8 · Call: foo()" },
        ]}
      />,
    );

    expect(screen.queryByText("Input")).not.toBeInTheDocument();

    const markerBtn = screen.getByLabelText("Step 5 · Output: 42");
    fireEvent.click(markerBtn);
    expect(propsNoInput.setCurrentStep).toHaveBeenCalledWith(4);

    rerender(<VisualGroundToolbar {...propsNoInput} needsInput={true} />);
    expect(screen.getByText("Input")).toBeInTheDocument();
  });
});
