import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronRight, Copy, Check } from "lucide-react";
import { cn } from "../../../lib/utils";
import { VariableInspector } from "./VariableInspector";

export type MobileInspectorSection = "vars" | "stack" | "console";

interface VisualGroundRightPanelProps {
  currentSnapshot: any;
  overviewVars: any[];
  consoleOutput: string;
  isCallStackCollapsed: boolean;
  setIsCallStackCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  isVariablesCollapsed: boolean;
  setIsVariablesCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  isConsoleCollapsed: boolean;
  setIsConsoleCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  expandedVars: Set<string>;
  toggleVarExpand: (id: string) => void;
  vSplit: number;
  cSplit: number;
  setDraggingDiv: React.Dispatch<React.SetStateAction<"v" | "h" | "c" | null>>;
  rightPanelRef: React.RefObject<HTMLDivElement>;
  varsConsoleRef: React.RefObject<HTMLDivElement>;
  outputRef: React.RefObject<HTMLDivElement>;
  hSplit: number;
  /** When set (on small phone viewports), renders only that single inspector full-height. */
  mobileSection?: MobileInspectorSection | null;
}

export function VisualGroundRightPanel({
  currentSnapshot,
  overviewVars,
  consoleOutput,
  isCallStackCollapsed,
  setIsCallStackCollapsed,
  isVariablesCollapsed,
  setIsVariablesCollapsed,
  isConsoleCollapsed,
  setIsConsoleCollapsed,
  expandedVars: _expandedVars,
  toggleVarExpand,
  vSplit,
  cSplit,
  setDraggingDiv,
  rightPanelRef,
  varsConsoleRef,
  outputRef,
  hSplit,
  mobileSection = null,
}: VisualGroundRightPanelProps) {
  const [inspectedVarId, setInspectedVarId] = useState<string | null>(null);
  const [copiedConsole, setCopiedConsole] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyConsole = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!consoleOutput) return;
    try {
      await navigator.clipboard.writeText(consoleOutput);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = consoleOutput;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedConsole(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedConsole(false), 1500);
  };

  const inspectedVar = inspectedVarId
    ? (overviewVars.find((v) => v.id === inspectedVarId) ?? null)
    : null;
  const renderCallStackBody = () => (
    <div className="flex-1 overflow-y-auto styled-scrollbar pr-1 flex flex-col gap-1 p-1.5">
      {(!currentSnapshot?.state?.callStack || currentSnapshot.state.callStack.length === 0) && (
        <span className="text-[10px] text-muted font-mono p-1 opacity-60 italic">
          Call stack is empty.
        </span>
      )}
      {currentSnapshot?.state?.callStack
        ?.slice()
        .reverse()
        .map((frame: string, idx: number) => {
          const isTop = idx === 0;
          return (
            <div
              key={idx}
              className={cn(`px-2 py-1.5 sm:py-1 rounded-sm border shadow-sm text-[10px] sm:text-[9px] font-mono flex items-center justify-between
            ${
              isTop
                ? "border-accent-3 bg-accent-3/10 text-accent-3 font-bold"
                : "border-border bg-surface text-muted opacity-70"
            }`)}
            >
              <span className="truncate">{frame}()</span>
              {isTop && (
                <span className="text-[8px] bg-bg px-1 border border-border rounded shrink-0 ml-2">
                  Active
                </span>
              )}
            </div>
          );
        })}
    </div>
  );

  const renderVariablesBody = () => (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
      <div className="flex-1 overflow-y-auto styled-scrollbar p-1">
        <div className="flex flex-col gap-px">
          {overviewVars.length === 0 && (
            <span className="text-[10px] sm:text-[9px] text-muted font-mono p-1.5 opacity-60 italic">
              No locals.
            </span>
          )}
          {overviewVars.map((v) => {
            const isSelected = inspectedVar?.id === v.id;
            const canInspect = Boolean(v.isInspectable);

            return (
              <div
                key={v.id}
                onClick={() => {
                  if (canInspect) {
                    setInspectedVarId(isSelected ? null : v.id);
                  } else {
                    toggleVarExpand(v.id);
                  }
                }}
                title={canInspect ? `Click to inspect ${v.name} fields` : `${v.name} = ${v.value}`}
                className={cn(
                  "flex items-center justify-between gap-1 px-1.5 py-1.5 sm:py-1 text-[11px] sm:text-[10px] font-mono rounded-sm border transition-colors",
                  canInspect ? "cursor-pointer hover:bg-surface-3" : "cursor-default",
                  isSelected ? "bg-accent/15 border-accent/50 text-text" : "border-transparent",
                  !isSelected && v.opStyle,
                )}
              >
                <div className="flex items-center gap-1.5 overflow-hidden min-w-0">
                  <span className="text-muted shrink-0 w-2.5 flex items-center justify-center">
                    {canInspect ? (
                      isSelected ? (
                        <ChevronDown size={10} className="text-accent" />
                      ) : (
                        <ChevronRight size={10} />
                      )
                    ) : (
                      <span className="w-1 h-1 rounded-full bg-border" />
                    )}
                  </span>
                  <span className="text-accent-2 opacity-80 text-[8px] uppercase shrink-0 max-w-[70px] truncate">
                    {v.type}
                  </span>
                  <span className="font-bold shrink-0">{v.name}</span>
                  <span className="opacity-50 shrink-0">=</span>
                  <span
                    className={cn(
                      "font-bold truncate",
                      canInspect ? "text-accent" : "text-accent-3",
                    )}
                  >
                    {v.value}
                  </span>
                </div>
                <span className="text-[8px] text-muted opacity-50 shrink-0 ml-1">{v.func}()</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive 1-level Breadcrumb Inspector (replaces raw JSON subtree dump) */}
      {inspectedVar && inspectedVar.isInspectable && (
        <VariableInspector
          rootName={inspectedVar.name}
          rootType={inspectedVar.type}
          rootValue={inspectedVar.rawValue}
          onClose={() => setInspectedVarId(null)}
        />
      )}
    </div>
  );

  const renderConsoleBody = () => (
    <div
      ref={outputRef}
      className="flex-1 overflow-y-auto styled-scrollbar p-2 font-mono text-[11px] sm:text-[10px] text-text whitespace-pre-wrap break-words"
    >
      {consoleOutput || <span className="text-muted opacity-50 italic">No output...</span>}
    </div>
  );

  // Mobile single-section full-height view
  if (mobileSection) {
    return (
      <div
        ref={rightPanelRef}
        className="flex-1 flex flex-col overflow-hidden min-h-0 rounded-sm border border-border bg-bg/90"
      >
        {mobileSection === "stack" && renderCallStackBody()}
        {mobileSection === "vars" && renderVariablesBody()}
        {mobileSection === "console" && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <div className="bg-surface-2/50 border-b border-border px-2 py-1 shrink-0 flex items-center justify-between">
              <h4 className="text-[9px] uppercase tracking-widest text-muted font-semibold">
                Console Output
              </h4>
              <button
                type="button"
                onClick={handleCopyConsole}
                disabled={!consoleOutput}
                title={copiedConsole ? "Copied!" : "Copy console output"}
                aria-label="Copy console output"
                className={cn(
                  "flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-mono transition-colors",
                  consoleOutput
                    ? copiedConsole
                      ? "text-success bg-success/10 cursor-pointer"
                      : "text-muted hover:text-text hover:bg-surface cursor-pointer"
                    : "text-muted/40 cursor-not-allowed",
                )}
              >
                {copiedConsole ? <Check size={10} /> : <Copy size={10} />}
                <span>{copiedConsole ? "Copied" : "Copy"}</span>
              </button>
            </div>
            {renderConsoleBody()}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={rightPanelRef}
      style={{ flex: `${100 - hSplit} 1 0%` }}
      className="flex flex-col overflow-hidden min-h-0 shrink-0 gap-1"
    >
      {/* Call Stack */}
      <div
        style={
          isCallStackCollapsed
            ? { flex: "0 0 auto" }
            : { flex: isVariablesCollapsed ? "1 1 0%" : `${vSplit} 1 0%` }
        }
        className={cn(
          `w-full flex flex-col rounded-sm border border-border bg-bg/90 overflow-hidden ${isCallStackCollapsed ? "min-h-0" : "min-h-20"}`,
        )}
      >
        <div
          className="bg-surface-2/50 border-b border-border px-2 py-1 shrink-0 flex items-center justify-between cursor-pointer hover:bg-surface-3"
          onClick={() => setIsCallStackCollapsed(!isCallStackCollapsed)}
        >
          <h4 className="text-[9px] uppercase tracking-widest text-muted font-semibold flex items-center gap-1">
            {isCallStackCollapsed ? <ChevronRight size={10} /> : <ChevronDown size={10} />} Call
            Stack
          </h4>
        </div>
        {!isCallStackCollapsed && renderCallStackBody()}
      </div>

      {/* V-Divider */}
      {!isCallStackCollapsed && !isVariablesCollapsed && (
        <div
          onMouseDown={() => setDraggingDiv("v")}
          className="flex items-center justify-center h-1 cursor-row-resize z-10 shrink-0 hover:bg-surface-2 transition-colors -my-0.5"
        >
          <div className="h-px w-12 rounded-full bg-border" />
        </div>
      )}

      {/* Variables + Console */}
      <div
        ref={varsConsoleRef}
        style={
          isVariablesCollapsed && isConsoleCollapsed
            ? { flex: "0 0 auto" }
            : { flex: isCallStackCollapsed ? "1 1 0%" : `${100 - vSplit} 1 0%` }
        }
        className={cn(
          `w-full flex flex-col overflow-hidden ${isVariablesCollapsed && isConsoleCollapsed ? "min-h-0" : "min-h-30"}`,
        )}
      >
        {/* Variables */}
        <div
          style={
            isVariablesCollapsed
              ? { flex: "0 0 auto" }
              : { flex: isConsoleCollapsed ? "1 1 0%" : `${cSplit} 1 0%` }
          }
          className="flex flex-col min-h-0 rounded-sm border border-border bg-bg/90 overflow-hidden"
        >
          <div
            className="bg-surface-2/50 border-b border-border px-2 py-1 shrink-0 flex items-center justify-between cursor-pointer hover:bg-surface-3"
            onClick={() => setIsVariablesCollapsed(!isVariablesCollapsed)}
          >
            <h4 className="text-[9px] uppercase tracking-widest text-muted font-semibold flex items-center gap-1">
              {isVariablesCollapsed ? <ChevronRight size={10} /> : <ChevronDown size={10} />}{" "}
              Variables
            </h4>
          </div>
          {!isVariablesCollapsed && renderVariablesBody()}
        </div>

        {/* V-Divider for Console */}
        {!isVariablesCollapsed && !isConsoleCollapsed && (
          <div
            onMouseDown={() => setDraggingDiv("c")}
            className="flex items-center justify-center h-1 cursor-row-resize z-10 shrink-0 hover:bg-surface-2 transition-colors my-0.5"
          >
            <div className="h-px w-12 rounded-full bg-border" />
          </div>
        )}

        {/* Console Output */}
        <div
          style={
            isConsoleCollapsed
              ? { flex: "0 0 auto" }
              : { flex: isVariablesCollapsed ? "1 1 0%" : `${100 - cSplit} 1 0%` }
          }
          className={cn(
            `flex flex-col min-h-0 rounded-sm border border-border bg-bg/90 overflow-hidden`,
          )}
        >
          <div
            className="bg-surface-2/50 border-b border-border px-2 py-1 shrink-0 flex items-center justify-between cursor-pointer hover:bg-surface-3"
            onClick={() => setIsConsoleCollapsed(!isConsoleCollapsed)}
          >
            <div className="flex items-center gap-1">
              <h4 className="text-[9px] uppercase tracking-widest text-muted font-semibold flex items-center gap-1">
                {isConsoleCollapsed ? <ChevronRight size={10} /> : <ChevronDown size={10} />}{" "}
                Console Output
              </h4>
            </div>
            <button
              type="button"
              onClick={handleCopyConsole}
              disabled={!consoleOutput}
              title={copiedConsole ? "Copied!" : "Copy console output"}
              aria-label="Copy console output"
              className={cn(
                "flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-mono transition-colors",
                consoleOutput
                  ? copiedConsole
                    ? "text-success bg-success/10 cursor-pointer"
                    : "text-muted hover:text-text hover:bg-surface cursor-pointer"
                  : "text-muted/40 cursor-not-allowed",
              )}
            >
              {copiedConsole ? <Check size={10} /> : <Copy size={10} />}
              <span>{copiedConsole ? "Copied" : "Copy"}</span>
            </button>
          </div>
          {!isConsoleCollapsed && renderConsoleBody()}
        </div>
      </div>
    </div>
  );
}
