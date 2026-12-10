import React from "react";
import { Play, Pause, SkipBack, SkipForward, RotateCcw, RefreshCw } from "lucide-react";
import { cn } from "../../../lib/utils";
import { StdinInputPanel } from "./StdinInputPanel";
import type { LiveInputPrompt } from "../hooks/useEngineWorker";
import type { TimelineEventKind, TimelineEventMarker } from "../utils/timelineMarkers";

export type { TimelineEventKind, TimelineEventMarker };

const MARKER_ORDER: TimelineEventKind[] = ["output", "input", "call", "swap", "mutation"];

const MARKER_META: Record<TimelineEventKind, { title: string; tickClass: string }> = {
  output: { title: "Output", tickClass: "bg-accent-3" },
  input: { title: "Input", tickClass: "bg-sky-400" },
  call: { title: "Call", tickClass: "bg-accent" },
  swap: { title: "Swap", tickClass: "bg-amber-400" },
  mutation: { title: "State", tickClass: "bg-success" },
};

interface VisualGroundToolbarProps {
  snapshotsLength: number;
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  speed: number;
  setSpeed: React.Dispatch<React.SetStateAction<number>>;
  isCompiling: boolean;
  handleSimulate: () => void;
  eventMarkers?: TimelineEventMarker[];
  stepsByKind?: Partial<Record<TimelineEventKind, number[]>>;
  stdin?: string;
  setStdin?: (value: string) => void;
  needsInput?: boolean;
  isStdinOpen?: boolean;
  setIsStdinOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  livePrompt?: LiveInputPrompt | null;
  onSubmitLiveInput?: (value: string) => void;
  onSkipLiveInput?: () => void;
  onCancelLiveInput?: () => void;
  onRunWithInput?: () => void;
}

export function VisualGroundToolbar({
  snapshotsLength,
  currentStep,
  setCurrentStep,
  isPlaying,
  setIsPlaying,
  speed,
  setSpeed,
  isCompiling,
  handleSimulate,
  eventMarkers = [],
  stepsByKind,
  stdin = "",
  setStdin,
  needsInput = false,
  isStdinOpen = false,
  setIsStdinOpen,
  livePrompt = null,
  onSubmitLiveInput,
  onSkipLiveInput,
  onCancelLiveInput,
  onRunWithInput,
}: VisualGroundToolbarProps) {
  const maxStep = Math.max(1, snapshotsLength - 1);

  const presentKinds = MARKER_ORDER.filter((kind) => {
    const fullSteps = stepsByKind?.[kind];
    if (fullSteps && fullSteps.length > 0) return true;
    return eventMarkers.some((m) => m.kind === kind);
  });

  const jumpToStep = (step: number) => {
    setIsPlaying(false);
    setCurrentStep(Math.max(0, Math.min(snapshotsLength - 1, step)));
  };

  const jumpToNextKind = (kind: TimelineEventKind) => {
    const fullSteps = stepsByKind?.[kind];
    if (fullSteps && fullSteps.length > 0) {
      const next = fullSteps.find((s) => s > currentStep) ?? fullSteps[0];
      jumpToStep(next);
      return;
    }
    const matching = eventMarkers.filter((m) => m.kind === kind);
    if (matching.length === 0) return;
    const next = matching.find((m) => m.step > currentStep) ?? matching[0];
    jumpToStep(next.step);
  };

  return (
    <div className="w-full bg-surface-2 border border-border rounded-sm p-1.5 flex flex-col gap-1.5 shrink-0 mt-auto shadow-sm">
      {/* Progress track with spatially bucketed vertical tick markers & responsive wrap-safe legend */}
      <div className="flex flex-wrap items-end gap-x-2 gap-y-1 w-full px-0.5 sm:px-1">
        <div className="flex items-end gap-2 flex-1 min-w-[180px]">
          <span className="text-[10px] font-mono text-muted whitespace-nowrap tabular-nums shrink-0 leading-none pb-[2px]">
            {snapshotsLength > 0 ? currentStep + 1 : 0} / {snapshotsLength}
          </span>
          <div className="relative flex-1 min-w-0 flex flex-col justify-end">
            {snapshotsLength > 1 && eventMarkers.length > 0 && (
              <div className="relative w-full h-2.5 mb-0.5 overflow-hidden">
                {eventMarkers.map((m) => {
                  const isCurrent = m.step === currentStep;
                  return (
                    <button
                      key={`${m.kind}-${m.step}`}
                      type="button"
                      onClick={() => jumpToStep(m.step)}
                      style={{ left: `${(m.step / maxStep) * 100}%` }}
                      title={m.label || `Step ${m.step + 1} · ${MARKER_META[m.kind].title}`}
                      aria-label={m.label || `Jump to step ${m.step + 1}`}
                      className="group absolute bottom-0 -translate-x-1/2 h-2.5 px-[3px] flex items-end justify-center cursor-pointer focus:outline-none"
                    >
                      <span
                        className={cn(
                          "block rounded-[1px] transition-all",
                          MARKER_META[m.kind].tickClass,
                          isCurrent
                            ? "w-[3px] h-2.5 opacity-100 ring-1 ring-text/70 z-10"
                            : "w-[2px] h-1.5 opacity-75 group-hover:opacity-100 group-hover:h-2.5 group-focus-visible:ring-1 group-focus-visible:ring-accent",
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            )}
            <input
              type="range"
              min={0}
              max={Math.max(0, snapshotsLength - 1)}
              value={currentStep}
              onChange={(e) => {
                setIsPlaying(false);
                setCurrentStep(parseInt(e.target.value, 10));
              }}
              disabled={snapshotsLength === 0}
              title="Simulation progress (ArrowLeft / ArrowRight / Home / End)"
              aria-label="Simulation progress"
              className="w-full h-1.5 sm:h-1 bg-bg rounded-sm border border-border accent-accent cursor-pointer disabled:opacity-50"
            />
          </div>
        </div>

        {/* Compact wrap-safe milestone legend (stays inline when wide, wraps cleanly when narrow) */}
        {presentKinds.length > 0 && (
          <div className="flex flex-wrap items-center gap-1 shrink-0 max-w-full">
            {presentKinds.map((kind) => {
              const count = stepsByKind?.[kind]?.length;
              return (
                <button
                  key={kind}
                  type="button"
                  onClick={() => jumpToNextKind(kind)}
                  title={`Jump to next ${MARKER_META[kind].title.toLowerCase()} event${
                    count ? ` (${count} total)` : ""
                  }`}
                  className="inline-flex items-center gap-1 px-1.5 py-[1px] rounded-[2px] border border-border/60 bg-surface/70 hover:bg-surface text-[9px] font-mono text-muted hover:text-text whitespace-nowrap leading-tight transition-colors cursor-pointer"
                >
                  <span
                    className={cn(
                      "w-2 h-[3px] rounded-[1px] shrink-0",
                      MARKER_META[kind].tickClass,
                    )}
                  />
                  <span>{MARKER_META[kind].title}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Unified-height (h-7) toolbar controls */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 px-0.5 sm:px-1">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setCurrentStep(0);
            }}
            disabled={snapshotsLength === 0}
            title="Restart Visualization (Home)"
            aria-label="Restart Visualization"
            className="h-7 w-7 inline-flex items-center justify-center bg-surface border border-border hover:bg-surface-3 hover:text-accent disabled:opacity-50 rounded-sm text-text transition-all cursor-pointer"
          >
            <RotateCcw size={12} />
          </button>
          <button
            type="button"
            onClick={handleSimulate}
            disabled={isCompiling}
            title="Compile & Simulate (R)"
            className={cn(
              "h-7 px-2.5 text-white border border-transparent rounded-sm text-[10px] font-bold transition-all shadow-sm inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer",
              isCompiling ? "bg-accent/50 cursor-not-allowed" : "bg-accent hover:bg-accent-2",
            )}
          >
            {isCompiling ? (
              <RefreshCw size={11} className="animate-spin" />
            ) : (
              <Play size={11} fill="currentColor" />
            )}
            <span>{isCompiling ? "Compiling" : "Simulate"}</span>
          </button>
          {setStdin && setIsStdinOpen && (needsInput || Boolean(livePrompt)) && (
            <StdinInputPanel
              stdin={stdin}
              onChange={setStdin}
              needsInput={needsInput}
              showButton={needsInput}
              isOpen={isStdinOpen}
              setIsOpen={setIsStdinOpen}
              livePrompt={livePrompt}
              onSubmitLiveInput={onSubmitLiveInput}
              onSkipLiveInput={onSkipLiveInput}
              onCancelLiveInput={onCancelLiveInput}
              onRunWithInput={onRunWithInput}
            />
          )}
        </div>

        {/* Transport controls — uniform h-7 height */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={currentStep === 0 || snapshotsLength === 0}
            onClick={() => {
              setIsPlaying(false);
              setCurrentStep((s) => Math.max(0, s - 1));
            }}
            title="Previous step (ArrowLeft)"
            aria-label="Previous step"
            className="h-7 w-7 inline-flex items-center justify-center bg-surface border border-border hover:bg-surface-3 hover:text-accent rounded-sm disabled:opacity-50 transition-colors cursor-pointer"
          >
            <SkipBack size={12} fill="currentColor" />
          </button>
          <button
            type="button"
            disabled={snapshotsLength === 0}
            onClick={() => setIsPlaying(!isPlaying)}
            title={isPlaying ? "Pause (Space)" : "Play (Space)"}
            aria-label={isPlaying ? "Pause execution" : "Play execution"}
            className={cn(
              "h-7 w-8 inline-flex items-center justify-center rounded-sm text-white transition-all shadow-sm disabled:opacity-50 cursor-pointer",
              isPlaying ? "bg-orange-500 hover:bg-orange-600" : "bg-success hover:bg-emerald-500",
            )}
          >
            {isPlaying ? (
              <Pause size={12} fill="currentColor" />
            ) : (
              <Play size={12} fill="currentColor" />
            )}
          </button>
          <button
            type="button"
            disabled={currentStep >= snapshotsLength - 1 || snapshotsLength === 0}
            onClick={() => {
              setIsPlaying(false);
              setCurrentStep((s) => Math.min(snapshotsLength - 1, s + 1));
            }}
            title="Next step (ArrowRight)"
            aria-label="Next step"
            className="h-7 w-7 inline-flex items-center justify-center bg-surface border border-border hover:bg-surface-3 hover:text-accent rounded-sm disabled:opacity-50 transition-colors cursor-pointer"
          >
            <SkipForward size={12} fill="currentColor" />
          </button>
        </div>

        {/* Full-autonomy millisecond speed slider + numeric input */}
        <div className="flex items-center gap-1 flex-1 sm:flex-none justify-end min-w-[130px] h-7">
          <input
            type="range"
            title="Animation speed (ms per step)"
            aria-label="Animation speed in milliseconds"
            className="flex-1 sm:flex-none sm:w-20 max-w-[140px] accent-accent h-1.5 sm:h-1 bg-border rounded cursor-pointer"
            onChange={(e) => setSpeed(parseInt(e.target.value, 10))}
            min={1}
            max={1000}
            value={speed}
            step={1}
          />
          <div className="flex items-center shrink-0 h-7">
            <input
              type="number"
              title="Animation speed in milliseconds"
              aria-label="Animation speed in milliseconds"
              className="w-11 h-7 bg-transparent hover:bg-surface focus:bg-surface border border-transparent hover:border-border focus:border-accent text-[10px] text-accent font-mono rounded-sm px-1 text-right outline-none transition-all"
              style={{ WebkitAppearance: "none", MozAppearance: "textfield" }}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                if (!isNaN(val)) setSpeed(Math.min(1000, Math.max(1, val)));
              }}
              min={1}
              max={1000}
              value={speed}
            />
            <span className="text-[10px] text-accent font-mono pr-1">ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
