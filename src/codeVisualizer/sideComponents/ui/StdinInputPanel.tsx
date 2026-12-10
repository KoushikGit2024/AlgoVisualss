import React, { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { Terminal, X, Play, CornerDownLeft } from "lucide-react";
import { cn } from "../../../lib/utils";
import type { LiveInputPrompt } from "../hooks/useEngineWorker";

interface StdinInputPanelProps {
  stdin: string;
  onChange: (value: string) => void;
  needsInput?: boolean;
  showButton?: boolean;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  livePrompt?: LiveInputPrompt | null;
  onSubmitLiveInput?: (value: string) => void;
  onSkipLiveInput?: () => void;
  onCancelLiveInput?: () => void;
  onRunWithInput?: () => void;
}

/**
 * Compact toolbar button + portaled modals for Standard Input (cin / getline):
 * 1. Live terminal-style prompt modal whenever the running C++ program hits `cin`
 *    with no buffered input left (showing exact `cout` output so far).
 * 2. Optional pre-fill stdin modal when the user clicks the toolbar Input button.
 */
export const StdinInputPanel: React.FC<StdinInputPanelProps> = ({
  stdin,
  onChange,
  needsInput = false,
  showButton = true,
  isOpen,
  setIsOpen,
  livePrompt = null,
  onSubmitLiveInput,
  onSkipLiveInput,
  onCancelLiveInput,
  onRunWithInput,
}) => {
  const [liveValue, setLiveValue] = useState("");
  const liveInputRef = useRef<HTMLInputElement>(null);

  const tokenCount = stdin.trim() ? stdin.trim().split(/\s+/).length : 0;

  // Reset & focus input every time a new cin prompt arrives
  useEffect(() => {
    if (livePrompt) {
      setLiveValue("");
      const id = requestAnimationFrame(() => liveInputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [livePrompt]);

  useEffect(() => {
    if (!isOpen && !livePrompt) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (livePrompt) onCancelLiveInput?.();
        else setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, livePrompt, setIsOpen, onCancelLiveInput]);

  const handleLiveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!liveValue.trim()) return;
    onSubmitLiveInput?.(liveValue);
    setLiveValue("");
  };

  return (
    <>
      {showButton && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          title={
            needsInput
              ? "Pre-fill Standard Input (or just click Simulate to be prompted interactively)"
              : "Standard Input (cin / getline)"
          }
          className={cn(
            "h-7 px-2 border rounded-sm text-[10px] font-bold transition-all inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer",
            tokenCount > 0
              ? "bg-accent/15 border-accent/40 text-accent hover:bg-accent/25"
              : "bg-surface border-border text-muted hover:text-text hover:bg-surface-3",
          )}
        >
          <Terminal size={11} />
          <span>{tokenCount > 0 ? `Input (${tokenCount})` : "Input"}</span>
        </button>
      )}

      {/* 1. LIVE TERMINAL-STYLE CIN POPUP (triggered automatically during empty/partial run) */}
      {livePrompt &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 backdrop-blur-[1px] p-4"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) onCancelLiveInput?.();
            }}
          >
            <form
              onSubmit={handleLiveSubmit}
              className="w-full max-w-md rounded-md border border-border bg-surface shadow-2xl overflow-hidden"
            >
              <div className="bg-surface-2 border-b border-border px-3 py-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Terminal size={13} className="text-accent shrink-0" />
                  <span className="text-[11px] font-mono font-bold text-text truncate">
                    cin &gt;&gt; {livePrompt.variable}
                  </span>
                  {livePrompt.varType && livePrompt.varType !== "auto" && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-accent/15 text-accent shrink-0">
                      {livePrompt.varType}
                    </span>
                  )}
                  {livePrompt.line > 0 && (
                    <span className="text-[10px] font-mono text-muted shrink-0">
                      Line {livePrompt.line}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onCancelLiveInput}
                  aria-label="Cancel execution"
                  className="text-muted hover:text-text p-0.5 rounded cursor-pointer"
                >
                  <X size={13} />
                </button>
              </div>

              <div className="p-3 bg-bg flex flex-col gap-2.5">
                {livePrompt.outputSoFar.length > 0 && (
                  <div className="rounded-sm border border-border bg-surface px-2.5 py-2 max-h-36 overflow-y-auto styled-scrollbar font-mono text-xs text-text whitespace-pre-wrap break-words">
                    {livePrompt.outputSoFar}
                    <span className="inline-block w-1.5 h-3.5 bg-accent align-middle ml-0.5 animate-pulse" />
                  </div>
                )}

                <div className="flex items-center gap-2 rounded-sm border border-accent/60 bg-surface px-2.5 py-1.5 focus-within:border-accent">
                  <span className="font-mono text-xs text-accent font-bold select-none">&gt;</span>
                  <input
                    ref={liveInputRef}
                    type="text"
                    value={liveValue}
                    onChange={(e) => setLiveValue(e.target.value)}
                    placeholder={`Enter value for ${livePrompt.variable} (or space-separated values)`}
                    autoFocus
                    className="flex-1 bg-transparent text-xs font-mono text-text placeholder:text-muted/60 focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="text-[10px] text-muted font-mono">Press Enter to send</span>
                  <div className="flex items-center gap-1.5">
                    {onSkipLiveInput && (
                      <button
                        type="button"
                        onClick={onSkipLiveInput}
                        className="px-2.5 py-1 rounded-sm border border-border bg-surface text-[10px] font-semibold text-muted hover:text-text hover:bg-surface-2 cursor-pointer"
                      >
                        Skip
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={!liveValue.trim()}
                      className="px-3 py-1 rounded-sm bg-accent hover:bg-accent-2 disabled:opacity-50 text-white text-[10px] font-bold flex items-center gap-1 shadow-sm cursor-pointer"
                    >
                      <CornerDownLeft size={10} />
                      Enter
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>,
          document.body,
        )}

      {/* 2. MANUAL PRE-FILL STDIN MODAL (when clicking the toolbar Input button) */}
      {isOpen &&
        !livePrompt &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-[1px] p-4"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
          >
            <div className="w-full max-w-sm rounded-md border border-border bg-surface shadow-2xl overflow-hidden">
              <div className="bg-surface-2 border-b border-border px-3 py-2 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-text font-bold flex items-center gap-1.5">
                  <Terminal size={12} className="text-accent" />
                  Standard Input (cin / getline)
                </span>
                <div className="flex items-center gap-2">
                  {tokenCount > 0 && (
                    <button
                      type="button"
                      onClick={() => onChange("")}
                      className="text-[10px] text-muted hover:text-text px-1 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close input dialog"
                    className="text-muted hover:text-text p-0.5 rounded cursor-pointer"
                  >
                    <X size={13} />
                  </button>
                </div>
              </div>

              <div className="p-3 bg-bg flex flex-col gap-2">
                <p className="text-[11px] text-muted leading-snug">
                  Pre-fill input tokens here, or leave empty and click Simulate to be prompted
                  interactively as each <code className="text-accent">cin</code> runs.
                </p>
                <textarea
                  value={stdin}
                  onChange={(e) => onChange(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && onRunWithInput) {
                      e.preventDefault();
                      onRunWithInput();
                    }
                  }}
                  placeholder="e.g. 3 10 20 30"
                  rows={4}
                  autoFocus
                  className="w-full h-24 resize-none overflow-y-auto styled-scrollbar rounded-sm border border-border bg-surface px-2.5 py-2 text-xs font-mono text-text placeholder:text-muted/60 focus:outline-none focus:border-accent"
                />
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-[10px] text-muted font-mono">
                    {tokenCount > 0 ? `${tokenCount} token(s) · ` : ""}Ctrl+Enter to run
                  </span>
                  {onRunWithInput && (
                    <button
                      type="button"
                      onClick={onRunWithInput}
                      className="px-3 py-1 rounded-sm bg-accent hover:bg-accent-2 text-white text-[10px] font-bold flex items-center gap-1 shadow-sm cursor-pointer"
                    >
                      <Play size={10} fill="currentColor" />
                      Run
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};
