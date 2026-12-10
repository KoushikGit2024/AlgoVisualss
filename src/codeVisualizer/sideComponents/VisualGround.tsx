import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  InfoIcon,
  Activity,
  AlertCircle,
  Play,
  RefreshCw,
  PanelRightOpen,
  GitBranch,
  LayoutGrid,
  Layers,
  Terminal,
  ListTree,
} from "lucide-react";
import { detectVisualizer, type CanvasState } from "./detectVisualizer";
import { usePointerHistory } from "./hooks/usePointerHistory";
import { cn } from "../../lib/utils";

import { useEngineWorker } from "./hooks/useEngineWorker";
import { usePlayback } from "./hooks/usePlayback";
import { useVariableParser } from "./hooks/useVariableParser";
import { useWindowLayout } from "./hooks/useWindowLayout";

import { VisualizerWindows } from "./ui/VisualizerWindows";
import { VisualGroundToolbar } from "./ui/VisualGroundToolbar";
import { buildTimelineMarkers } from "./utils/timelineMarkers";
import { VisualGroundRightPanel, type MobileInspectorSection } from "./ui/VisualGroundRightPanel";

const VisualGround = ({
  code,
  lang,
  setHighlightLine,
}: {
  code: string;
  lang: string;
  setHighlightLine: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const [stdin, setStdin] = useState<string>("");
  const [isStdinOpen, setIsStdinOpen] = useState<boolean>(false);
  const [showRecursionTree, setShowRecursionTree] = useState<boolean>(false);
  const needsInput = useMemo(() => {
    const stripped = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    return /\b(?:std::)?cin\s*(?:>>|\.)|\bscanf\s*\(|\bgetline\s*\(\s*(?:std::)?cin\b|\bgetchar\s*\(/.test(
      stripped,
    );
  }, [code]);

  const {
    snapshots,
    isCompiling,
    error,
    inputPrompt,
    handleSimulate,
    submitInteractiveInput,
    skipInteractiveInput,
    cancelInteractiveInput,
    handleResetError,
  } = useEngineWorker({
    code,
    lang,
    stdin,
    onStdinChange: setStdin,
    onSimulationStart: () => {
      resetWindowStates();
    },
  });

  const triggerSimulate = () => {
    setIsStdinOpen(false);
    handleSimulate(stdin, true);
  };

  const { currentStep, setCurrentStep, isPlaying, setIsPlaying, speed, setSpeed } = usePlayback({
    snapshotsLength: snapshots.length,
    code,
    onResimulate: triggerSimulate,
  });

  // UI state
  const [hSplit, setHSplit] = useState<number>(65);
  const [vSplit, setVSplit] = useState<number>(30);
  const [cSplit, setCSplit] = useState<number>(65);
  const [draggingDiv, setDraggingDiv] = useState<"v" | "h" | "c" | null>(null);

  const [isCallStackCollapsed, setIsCallStackCollapsed] = useState(false);
  const [isVariablesCollapsed, setIsVariablesCollapsed] = useState(false);
  const [isConsoleCollapsed, setIsConsoleCollapsed] = useState(false);
  const [expandedVars, setExpandedVars] = useState<Set<string>>(new Set());
  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
    return window.matchMedia("(max-width: 767px)").matches;
  });
  const [mobileTab, setMobileTab] = useState<"canvas" | MobileInspectorSection>("canvas");

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e: MediaQueryListEvent) => setIsCompactViewport(e.matches);
    setIsCompactViewport(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const toggleVarExpand = (id: string) => {
    const newSet = new Set(expandedVars);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setExpandedVars(newSet);
  };

  const isRightPanelCollapsed = isCallStackCollapsed && isVariablesCollapsed && isConsoleCollapsed;

  const mainContainerRef = useRef<HTMLDivElement>(null!);
  const rightPanelRef = useRef<HTMLDivElement>(null!);
  const varsConsoleRef = useRef<HTMLDivElement>(null!);
  const outputRef = useRef<HTMLDivElement>(null!);
  const layoutAreaRef = useRef<HTMLDivElement>(null!);

  // Sync highlight line (also highlights the failing line when an error occurs)
  useEffect(() => {
    if (error) {
      const m = error.match(/Line\s+(\d+)/i);
      if (m) {
        setHighlightLine(parseInt(m[1], 10));
        return;
      }
    }
    if (snapshots.length > 0 && snapshots[currentStep]) {
      setHighlightLine(snapshots[currentStep].line || 0);
    }
  }, [currentStep, snapshots, error, setHighlightLine]);

  // Variables parsing
  const currentSnapshot = snapshots[currentStep] || null;
  const { vars, overviewVars, currentEvent, activeFunction } = useVariableParser(currentSnapshot);

  // Spatially bucketed, priority-ranked timeline milestones (Output, Input, Call, Swap, State)
  const { markers: eventMarkers, stepsByKind } = useMemo(
    () => buildTimelineMarkers(snapshots),
    [snapshots],
  );

  // Cumulative sorting/array operation counters up to currentStep
  const sortStats = useMemo(() => {
    let comparisons = 0;
    let swaps = 0;
    let writes = 0;
    const limit = Math.min(currentStep, snapshots.length - 1);
    for (let i = 0; i <= limit; i++) {
      const evType = snapshots[i]?.event?.type;
      if (evType === "COMPARE") comparisons++;
      else if (evType === "SWAP") swaps++;
      else if (evType === "WRITE" || evType === "ASSIGN" || evType === "ASSIGNMENT") writes++;
    }
    return { comparisons, swaps, writes };
  }, [snapshots, currentStep]);

  const hasNestedCalls = useMemo(
    () =>
      snapshots.some(
        (snap) => Array.isArray(snap?.state?.callStack) && snap.state.callStack.length >= 2,
      ),
    [snapshots],
  );

  // Plain-English 1-line step narration
  const stepNarration = useMemo(() => {
    if (!currentSnapshot) return "Click Simulate (or press R) to trace C++ execution step by step.";
    const linePrefix = currentSnapshot.line
      ? `Line ${currentSnapshot.line}`
      : `Step ${currentStep + 1}`;
    const ev = currentEvent;
    if (ev.payload?.output) return `${linePrefix} · Output: ${String(ev.payload.output).trim()}`;
    if (ev.payload?.variable) {
      const valPart = ev.payload?.value !== undefined ? ` = ${String(ev.payload.value)}` : "";
      return `${linePrefix} · ${ev.type} ${ev.payload.variable}${valPart}`;
    }
    if (ev.payload?.function) return `${linePrefix} · ${ev.type} ${ev.payload.function}()`;
    return `${linePrefix} · ${ev.type}`;
  }, [currentSnapshot, currentStep, currentEvent]);

  // Console output
  const consoleOutput = useMemo(() => {
    for (let i = currentStep; i >= 0; i--) {
      const snap = snapshots[i];
      if (snap?.state?.output !== undefined) return snap.state.output as string;
    }
    let out = "";
    for (let i = 0; i <= currentStep; i++) {
      if (snapshots[i]?.event?.type === "WRITE" && snapshots[i].event.payload?.output) {
        out += snapshots[i].event.payload.output;
      }
    }
    return out;
  }, [snapshots, currentStep]);

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [consoleOutput]);

  // Visualizer detection
  const pointerHistory = usePointerHistory(snapshots);
  const currentPointerContext = pointerHistory[currentStep] || {};
  const canvasStates: CanvasState[] = useMemo(
    () => detectVisualizer(vars, currentEvent, currentPointerContext),
    [vars, currentEvent, currentPointerContext],
  );

  const groupedStates = useMemo(() => {
    const groups: Record<string, CanvasState[]> = {};
    canvasStates.forEach((state) => {
      if (state.type === "none") return;

      const dotIndex = state.id.indexOf(".");
      let groupKey: string = state.type;

      if (dotIndex > 0) {
        const owner = state.id.substring(0, dotIndex);
        if (owner === "this") {
          const thisType = String(vars["this"]?.type ?? "").replace(/[*&\s]+/g, "");
          const isNamedClass =
            thisType.length > 0 &&
            thisType !== "object" &&
            thisType !== "auto" &&
            thisType !== "this" &&
            thisType !== "Solution";
          groupKey = isNamedClass ? `struct:${thisType}` : state.type;
        } else {
          groupKey = `struct:${owner}`;
        }
      }

      if (!groups[groupKey]) groups[groupKey] = [];
      groups[groupKey].push(state);
    });
    return groups;
  }, [canvasStates]);

  // Window layout
  const {
    windowStates,
    updateWindow,
    bringToFront,
    resetWindowStates,
    tileAllWindows,
    activeWindowId,
  } = useWindowLayout(groupedStates, showRecursionTree ? ["recursion-tree"] : []);

  // Drag resizing
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!draggingDiv) return;
      const isDesktop = window.innerWidth >= 768;
      const minMargin = isDesktop ? 20 : 10;
      const maxMargin = isDesktop ? 80 : 90;
      const collapseMin = isDesktop ? 10 : 5;
      const collapseMax = isDesktop ? 90 : 95;

      if (draggingDiv === "h" && mainContainerRef.current) {
        const rect = mainContainerRef.current.getBoundingClientRect();
        const raw = isDesktop
          ? ((e.clientX - rect.left) / rect.width) * 100
          : ((e.clientY - rect.top) / rect.height) * 100;

        if (raw > collapseMax) {
          setIsCallStackCollapsed(true);
          setIsVariablesCollapsed(true);
          setIsConsoleCollapsed(true);
          setDraggingDiv(null);
        } else {
          setHSplit(Math.max(minMargin, Math.min(raw, maxMargin)));
        }
      } else if (draggingDiv === "v" && rightPanelRef.current) {
        const rect = rightPanelRef.current.getBoundingClientRect();
        const raw = ((e.clientY - rect.top) / rect.height) * 100;

        if (raw < collapseMin) {
          setIsCallStackCollapsed(true);
          setDraggingDiv(null);
        } else if (raw > collapseMax) {
          setIsVariablesCollapsed(true);
          setIsConsoleCollapsed(true);
          setDraggingDiv(null);
        } else {
          setVSplit(Math.max(minMargin, Math.min(raw, maxMargin)));
        }
      } else if (draggingDiv === "c" && varsConsoleRef.current) {
        const rect = varsConsoleRef.current.getBoundingClientRect();
        const raw = ((e.clientY - rect.top) / rect.height) * 100;

        if (raw < collapseMin) {
          setIsVariablesCollapsed(true);
          setDraggingDiv(null);
        } else if (raw > collapseMax) {
          setIsConsoleCollapsed(true);
          setDraggingDiv(null);
        } else {
          setCSplit(Math.max(minMargin, Math.min(raw, maxMargin)));
        }
      }
    };
    const handleMouseUp = () => setDraggingDiv(null);
    if (draggingDiv) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.body.style.userSelect = "none";
    } else {
      document.body.style.userSelect = "";
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [draggingDiv]);

  // Early returns
  if (lang !== "c++") {
    return (
      <div className="w-full">
        <div className="flex items-start gap-2 rounded-sm border border-cyan-500/25 bg-cyan-500/8 px-2.5 py-2 shadow-sm">
          <InfoIcon size={16} className="text-cyan-400 shrink-0 mt-px" strokeWidth={2.2} />
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-cyan-300 leading-tight">
              Visualization unavailable
            </p>
            <p className="text-[10px] text-muted leading-tight mt-0.5">
              Currently supported only for C++.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    const lineMatch = error.match(/Line\s+(\d+)/i);
    const errorLine = lineMatch ? lineMatch[1] : null;
    const errorTitle = /syntax error/i.test(error)
      ? "Syntax Error"
      : /linker error/i.test(error)
        ? "Linker Error"
        : /timed out/i.test(error)
          ? "Execution Timeout"
          : "Runtime Error";

    return (
      <div className="flex flex-col items-center justify-center h-full w-full p-4 bg-bg">
        <div
          role="alert"
          className="bg-surface border border-border border-l-[3px] border-l-failure rounded-sm max-w-lg w-full shadow-md overflow-hidden flex flex-col"
        >
          <div className="bg-surface-2 border-b border-border px-3 py-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <AlertCircle size={14} className="text-failure shrink-0" />
              <h3 className="text-text font-bold text-xs tracking-wide truncate">{errorTitle}</h3>
            </div>
            {errorLine && (
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-sm bg-failure/15 text-failure border border-failure/30 shrink-0">
                Line {errorLine}
              </span>
            )}
          </div>

          <div className="p-3 flex flex-col gap-3">
            <div className="bg-bg border border-border rounded-sm p-2.5 overflow-auto styled-scrollbar max-h-40">
              <pre className="text-[11px] text-text font-mono leading-relaxed whitespace-pre-wrap break-words m-0">
                {error}
              </pre>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleResetError}
                className="h-7 px-2.5 inline-flex items-center justify-center gap-1.5 bg-surface border border-border hover:bg-surface-2 text-muted hover:text-text text-[11px] font-medium rounded-sm transition-colors cursor-pointer"
              >
                <RefreshCw size={11} />
                <span>Dismiss</span>
              </button>
              <button
                type="button"
                onClick={triggerSimulate}
                className="h-7 px-3 inline-flex items-center justify-center gap-1.5 bg-accent hover:bg-accent-2 text-white text-[11px] font-bold rounded-sm shadow-sm transition-colors cursor-pointer"
              >
                <Play size={11} fill="currentColor" />
                <span>Re-Simulate</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full text-text font-display gap-0 overflow-hidden pb-1">
      {/* ─── LIVE HEADER & STEP NARRATION ─── */}
      <div
        role="status"
        aria-live="polite"
        className="w-full flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 bg-surface-2 border border-border rounded-sm px-2 sm:px-2.5 py-1 sm:py-1.5 shadow-sm shrink-0"
      >
        <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] min-w-0 flex-1">
          <code className="bg-bg px-1.5 py-0.5 rounded-sm border border-border text-accent-3 font-bold shrink-0">
            {activeFunction || "Idle()"}
          </code>
          <span className="font-mono text-text/90 truncate" title={stepNarration}>
            {stepNarration}
          </span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] shrink-0">
          {hasNestedCalls && (
            <button
              type="button"
              onClick={() => {
                setShowRecursionTree((v) => {
                  const next = !v;
                  if (next && isCompactViewport) {
                    setMobileTab("canvas");
                    bringToFront("recursion-tree");
                  }
                  return next;
                });
              }}
              aria-pressed={showRecursionTree}
              className={cn(
                "flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-sm font-mono text-[10px] border transition-colors cursor-pointer",
                showRecursionTree
                  ? "bg-accent/15 border-accent text-accent font-semibold"
                  : "bg-bg border-border text-muted hover:text-text hover:border-accent/50",
              )}
            >
              <GitBranch size={11} />
              <span className="hidden xs:inline sm:inline">Call Tree</span>
            </button>
          )}
          <span className="hidden sm:flex font-mono text-muted uppercase tracking-wider items-center gap-1">
            <Activity size={10} className="text-accent" /> Event
          </span>
          <code className="bg-bg px-1.5 py-0.5 rounded-sm border border-border text-text font-bold max-w-[120px] sm:max-w-none truncate">
            {currentEvent.type}{" "}
            {currentEvent.payload?.variable
              ? `'${currentEvent.payload.variable}'`
              : currentEvent.payload?.function
                ? `${currentEvent.payload.function}()`
                : ""}
          </code>
        </div>
      </div>

      {/* ─── MOBILE PANE SWITCHER (< 768px) ─── */}
      {isCompactViewport && (
        <div
          role="tablist"
          aria-label="Visualizer views"
          className="grid grid-cols-4 gap-1 bg-surface-2 border border-border rounded-sm p-1 my-1 shrink-0"
        >
          {(
            [
              {
                id: "canvas",
                label: "Canvas",
                icon: Layers,
                badge: Object.keys(groupedStates).length || null,
              },
              {
                id: "vars",
                label: "Vars",
                icon: Activity,
                badge: overviewVars.length || null,
              },
              {
                id: "stack",
                label: "Stack",
                icon: ListTree,
                badge: currentSnapshot?.state?.callStack?.length || null,
              },
              {
                id: "console",
                label: "Console",
                icon: Terminal,
                dot: consoleOutput.trim().length > 0,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileTab(tab.id)}
                className={cn(
                  "flex items-center justify-center gap-1 py-1.5 px-1 rounded-sm text-[10px] font-bold transition-colors cursor-pointer",
                  active
                    ? "bg-accent text-white shadow-sm"
                    : "bg-bg/70 text-muted hover:text-text border border-border/60",
                )}
              >
                <Icon size={11} className="shrink-0" />
                <span className="truncate">{tab.label}</span>
                {"badge" in tab && tab.badge ? (
                  <span
                    className={cn(
                      "text-[9px] font-mono px-1 rounded-full leading-tight",
                      active ? "bg-white/20 text-white" : "bg-surface-2 text-muted",
                    )}
                  >
                    {tab.badge}
                  </span>
                ) : null}
                {"dot" in tab && tab.dot ? (
                  <span
                    className={cn(
                      "w-1.5 h-1.5 rounded-full shrink-0",
                      active ? "bg-white" : "bg-accent-3",
                    )}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      )}

      {/* ─── MAIN IDE LAYOUT ─── */}
      <div
        ref={mainContainerRef}
        className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0 gap-0"
      >
        {/* LEFT PANE: Visual Canvas */}
        <div
          style={{ flex: isCompactViewport ? "1 1 0%" : `${hSplit} 1 0%` }}
          className={cn(
            "shrink-0 flex flex-col rounded-sm border border-border bg-bg/90 overflow-hidden relative",
            isCompactViewport && mobileTab !== "canvas" && "hidden",
          )}
        >
          <div
            ref={layoutAreaRef}
            className="flex-1 overflow-hidden relative p-0 windows-no-scrollbar"
            style={{ perspective: "1000px" }}
          >
            <VisualizerWindows
              groupedStates={groupedStates}
              windowStates={windowStates}
              updateWindow={updateWindow}
              bringToFront={bringToFront}
              layoutAreaRef={layoutAreaRef}
              sortStats={sortStats}
              showRecursionTree={showRecursionTree}
              snapshots={snapshots}
              currentStep={currentStep}
              isMobile={isCompactViewport}
              activeWindowId={activeWindowId}
            />
          </div>

          {/* ─── TASKBAR ─── */}
          <div className="w-full bg-surface-2 border-t border-border px-2 py-1.5 flex items-center gap-1.5 overflow-x-auto windows-no-scrollbar shrink-0 shadow-inner z-50 min-h-9">
            {Object.keys(groupedStates).map((type) => {
              const ws = windowStates[type] || { isMinimized: false, zIndex: 20 };
              const isActive = type === activeWindowId;

              return (
                <button
                  key={type}
                  onClick={() => {
                    if (isCompactViewport) {
                      updateWindow(type, { isMinimized: false });
                      bringToFront(type);
                    } else if (!ws.isMinimized && isActive) {
                      updateWindow(type, { isMinimized: true });
                    } else {
                      updateWindow(type, { isMinimized: false });
                      bringToFront(type);
                    }
                  }}
                  className={cn(`px-3 py-1 border rounded-sm text-[10px] font-bold transition-all flex items-center gap-1.5 min-w-16 sm:min-w-20 max-w-37.5 truncate justify-center hover:-translate-y-px active:translate-y-0 shrink-0
                    ${
                      isActive
                        ? "bg-surface-3 border-accent/50 text-accent shadow-sm"
                        : ws.isMinimized
                          ? "bg-bg border-border text-muted hover:bg-surface opacity-70"
                          : "bg-surface border-border text-text hover:bg-surface-2"
                    }`)}
                >
                  {type.startsWith("struct:")
                    ? type.slice(7)
                    : type === "matrix"
                      ? "matrices"
                      : `${type}s`}
                </button>
              );
            })}
            {showRecursionTree && (
              <button
                type="button"
                onClick={() => {
                  const ws = windowStates["recursion-tree"];
                  if (isCompactViewport) {
                    updateWindow("recursion-tree", { isMinimized: false });
                    bringToFront("recursion-tree");
                  } else if (ws && !ws.isMinimized && activeWindowId === "recursion-tree") {
                    updateWindow("recursion-tree", { isMinimized: true });
                  } else {
                    updateWindow("recursion-tree", { isMinimized: false });
                    bringToFront("recursion-tree");
                  }
                }}
                className={cn(
                  "px-3 py-1 border rounded-sm text-[10px] font-bold transition-all flex items-center gap-1 shrink-0 cursor-pointer",
                  activeWindowId === "recursion-tree"
                    ? "bg-surface-3 border-accent/50 text-accent shadow-sm"
                    : windowStates["recursion-tree"]?.isMinimized
                      ? "bg-bg border-border text-muted hover:bg-surface opacity-70"
                      : "bg-surface border-border text-text hover:bg-surface-2",
                )}
              >
                <GitBranch size={10} />
                Call Tree
              </button>
            )}
            {Object.keys(groupedStates).length === 0 && !showRecursionTree && (
              <span className="text-[10px] text-muted opacity-50 font-mono italic">
                No windows open
              </span>
            )}
            {!isCompactViewport &&
              Object.keys(groupedStates).length + (showRecursionTree ? 1 : 0) >= 2 && (
                <button
                  type="button"
                  onClick={tileAllWindows}
                  title="Auto-tile all windows"
                  aria-label="Auto-tile all windows"
                  className="ml-auto shrink-0 px-2 py-1 border border-border bg-surface hover:bg-surface-3 hover:text-accent text-muted rounded-sm text-[10px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <LayoutGrid size={11} />
                  Tile
                </button>
              )}
          </div>
        </div>

        {/* H-Divider (desktop only) */}
        {!isCompactViewport && !isRightPanelCollapsed && (
          <div
            onMouseDown={() => setDraggingDiv("h")}
            className="flex items-center justify-center p-px md:p-0 md:w-1 shrink-0 cursor-row-resize md:cursor-col-resize hover:bg-surface-2 transition-colors z-10"
          >
            <div className="w-12 h-1 md:w-px md:h-12 rounded-full bg-border" />
          </div>
        )}

        {/* RIGHT PANE: Inspectors */}
        {isCompactViewport ? (
          mobileTab !== "canvas" && (
            <VisualGroundRightPanel
              currentSnapshot={currentSnapshot}
              overviewVars={overviewVars}
              consoleOutput={consoleOutput}
              isCallStackCollapsed={false}
              setIsCallStackCollapsed={setIsCallStackCollapsed}
              isVariablesCollapsed={false}
              setIsVariablesCollapsed={setIsVariablesCollapsed}
              isConsoleCollapsed={false}
              setIsConsoleCollapsed={setIsConsoleCollapsed}
              expandedVars={expandedVars}
              toggleVarExpand={toggleVarExpand}
              vSplit={vSplit}
              cSplit={cSplit}
              setDraggingDiv={setDraggingDiv}
              rightPanelRef={rightPanelRef}
              varsConsoleRef={varsConsoleRef}
              outputRef={outputRef}
              hSplit={hSplit}
              mobileSection={mobileTab}
            />
          )
        ) : isRightPanelCollapsed ? (
          <div
            className="flex flex-row md:flex-col items-center justify-center py-2 md:py-1 px-4 md:px-1 bg-surface-2 border-t md:border-t-0 md:border-l border-border shrink-0 cursor-pointer hover:bg-surface-3 transition-colors z-10"
            onClick={() => {
              setIsCallStackCollapsed(false);
              setIsVariablesCollapsed(false);
              setIsConsoleCollapsed(false);
            }}
            title="Expand Inspectors"
          >
            <PanelRightOpen size={14} className="text-muted mr-3 md:mr-0 md:mb-4 shrink-0" />
            <span className="text-[9px] font-semibold text-muted uppercase tracking-widest md:hidden">
              Inspectors
            </span>
            <span
              className="hidden md:block text-[9px] font-semibold text-muted uppercase tracking-widest"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              Inspectors
            </span>
          </div>
        ) : (
          <VisualGroundRightPanel
            currentSnapshot={currentSnapshot}
            overviewVars={overviewVars}
            consoleOutput={consoleOutput}
            isCallStackCollapsed={isCallStackCollapsed}
            setIsCallStackCollapsed={setIsCallStackCollapsed}
            isVariablesCollapsed={isVariablesCollapsed}
            setIsVariablesCollapsed={setIsVariablesCollapsed}
            isConsoleCollapsed={isConsoleCollapsed}
            setIsConsoleCollapsed={setIsConsoleCollapsed}
            expandedVars={expandedVars}
            toggleVarExpand={toggleVarExpand}
            vSplit={vSplit}
            cSplit={cSplit}
            setDraggingDiv={setDraggingDiv}
            rightPanelRef={rightPanelRef}
            varsConsoleRef={varsConsoleRef}
            outputRef={outputRef}
            hSplit={hSplit}
          />
        )}
      </div>

      <VisualGroundToolbar
        snapshotsLength={snapshots.length}
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        speed={speed}
        setSpeed={setSpeed}
        isCompiling={isCompiling}
        handleSimulate={triggerSimulate}
        eventMarkers={eventMarkers}
        stepsByKind={stepsByKind}
        stdin={stdin}
        setStdin={setStdin}
        needsInput={needsInput}
        isStdinOpen={isStdinOpen}
        setIsStdinOpen={setIsStdinOpen}
        livePrompt={inputPrompt}
        onSubmitLiveInput={submitInteractiveInput}
        onSkipLiveInput={skipInteractiveInput}
        onCancelLiveInput={cancelInteractiveInput}
        onRunWithInput={() => {
          setIsStdinOpen(false);
          handleSimulate(stdin, true);
        }}
      />
    </div>
  );
};

export default React.memo(VisualGround);
