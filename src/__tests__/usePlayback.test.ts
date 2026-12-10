import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { usePlayback } from "../codeVisualizer/sideComponents/hooks/usePlayback";

describe("usePlayback", () => {
  it("defaults to 100ms speed and supports keyboard navigation (Space, Arrows, Home, End, R)", () => {
    const onResimulate = vi.fn();
    const { result } = renderHook(() =>
      usePlayback({ snapshotsLength: 5, code: "int main(){}", onResimulate }),
    );

    expect(result.current.speed).toBe(100);
    expect(result.current.currentStep).toBe(0);
    expect(result.current.isPlaying).toBe(false);

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { code: "ArrowRight" }));
    });
    expect(result.current.currentStep).toBe(1);

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { code: "End" }));
    });
    expect(result.current.currentStep).toBe(4);

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { code: "Home" }));
    });
    expect(result.current.currentStep).toBe(0);

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { code: "Space" }));
    });
    expect(result.current.isPlaying).toBe(true);

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "r" }));
    });
    expect(onResimulate).toHaveBeenCalledTimes(1);
    expect(result.current.isPlaying).toBe(false);
  });

  it("ignores shortcuts while typing inside an input element", () => {
    const onResimulate = vi.fn();
    renderHook(() => usePlayback({ snapshotsLength: 5, code: "int main(){}", onResimulate }));

    const input = document.createElement("input");
    document.body.appendChild(input);
    input.focus();

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "r" }));
    });

    expect(onResimulate).not.toHaveBeenCalled();
    document.body.removeChild(input);
  });

  it("advances steps on interval according to speed and auto-stops at the end", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => usePlayback({ snapshotsLength: 3, code: "int main(){}" }));

    act(() => {
      result.current.setSpeed(50);
      result.current.setIsPlaying(true);
    });

    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(result.current.currentStep).toBe(1);

    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(result.current.currentStep).toBe(2);

    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(result.current.currentStep).toBe(2);
    expect(result.current.isPlaying).toBe(false);

    vi.useRealTimers();
  });
});
