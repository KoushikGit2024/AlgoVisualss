import { useState, useEffect } from "react";

interface UsePlaybackOptions {
  snapshotsLength: number;
  code: string;
  onResimulate?: () => void;
}

export function usePlayback({ snapshotsLength, code, onResimulate }: UsePlaybackOptions) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(100);

  // Reset on code change
  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [code]);

  // Keyboard controls (Space, ArrowLeft, ArrowRight, Home, End, R)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      if (
        activeEl?.tagName === "INPUT" ||
        activeEl?.tagName === "TEXTAREA" ||
        activeEl?.isContentEditable ||
        activeEl?.closest(".monaco-editor") ||
        activeEl?.closest(".monaco-mouse-cursor-text")
      ) {
        return;
      }

      if (e.key.toLowerCase() === "r" && !e.metaKey && !e.ctrlKey && !e.altKey && onResimulate) {
        e.preventDefault();
        setIsPlaying(false);
        onResimulate();
        return;
      }

      if (snapshotsLength === 0) return;

      switch (e.code) {
        case "Space":
          e.preventDefault();
          setIsPlaying((prev) => !prev);
          break;
        case "ArrowRight":
          e.preventDefault();
          setIsPlaying(false);
          setCurrentStep((s) => Math.min(snapshotsLength - 1, s + 1));
          break;
        case "ArrowLeft":
          e.preventDefault();
          setIsPlaying(false);
          setCurrentStep((s) => Math.max(0, s - 1));
          break;
        case "Home":
          e.preventDefault();
          setIsPlaying(false);
          setCurrentStep(0);
          break;
        case "End":
          e.preventDefault();
          setIsPlaying(false);
          setCurrentStep(snapshotsLength - 1);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [snapshotsLength, onResimulate]);

  // Interval playback (stable interval without re-creating on every step)
  useEffect(() => {
    if (!isPlaying || snapshotsLength <= 1) return;
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= snapshotsLength - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speed);
    return () => clearInterval(interval);
  }, [isPlaying, snapshotsLength, speed]);

  return {
    currentStep,
    setCurrentStep,
    isPlaying,
    setIsPlaying,
    speed,
    setSpeed,
  };
}
