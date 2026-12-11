import { useState } from "react";
import { safeStringify, getPointerStyle } from "./visualizerUtils";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { cn } from "../../lib/utils";

export interface GridCoordinate {
  row: number;
  col: number;
}
export interface GridRange {
  startRow: number;
  endRow: number;
  startCol: number;
  endCol: number;
}

export interface D2ArrayProps {
  value: ((number | string)[] | string)[];
  pointers?: { name: string; row: number; col: number }[];
  highLightIndices?: GridCoordinate[];
  readIndices?: GridCoordinate[];
  writeIndices?: GridCoordinate[];
  compareIndices?: GridCoordinate[];
  swapIndices?: GridCoordinate[];
  deleteIndices?: GridCoordinate[];
  insertIndices?: GridCoordinate[];
  foundIndices?: GridCoordinate[];
  highLightRange?: GridRange[];
}

const D2Array = ({
  value = [],
  pointers = [],
  highLightIndices = [],
  readIndices = [],
  writeIndices = [],
  compareIndices = [],
  swapIndices = [],
  deleteIndices = [],
  insertIndices = [],
  foundIndices = [],
  highLightRange = [],
}: D2ArrayProps) => {
  const isMatch = (arr: GridCoordinate[] | undefined, r: number, c: number) => {
    if (!arr) return false;
    return arr.some((coord) => coord.row === r && coord.col === c);
  };

  const rangePointerPairs = [
    ["left", "right"],
    ["l", "r"],
    ["start", "end"],
    ["low", "high"],
    ["first", "last"],
    ["topleft", "bottomright"],
    ["startrow", "endrow"],
    ["startcol", "endcol"],
  ];

  const effectiveRanges = [...highLightRange];

  if (pointers && pointers.length > 0) {
    rangePointerPairs.forEach(([startName, endName]) => {
      const startPtrs = pointers.filter(
        (p) => p.name.toLowerCase() === startName || p.name.toLowerCase().endsWith(`_${startName}`),
      );
      const endPtrs = pointers.filter(
        (p) => p.name.toLowerCase() === endName || p.name.toLowerCase().endsWith(`_${endName}`),
      );

      startPtrs.forEach((start) => {
        endPtrs.forEach((end) => {
          if (start.row <= end.row && start.col <= end.col) {
            effectiveRanges.push({
              startRow: start.row,
              endRow: end.row,
              startCol: start.col,
              endCol: end.col,
            });
          }
        });
      });
    });
  }

  const isInRange = (r: number, c: number) => {
    if (effectiveRanges.length === 0) return false;
    return effectiveRanges.some(
      (range) =>
        r >= range.startRow && r <= range.endRow && c >= range.startCol && c <= range.endCol,
    );
  };

  const gridVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };
  const rowVariants = {
    hidden: { opacity: 0, x: -5 },
    show: { opacity: 1, x: 0, transition: { staggerChildren: 0.02 } },
  };
  const cellVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 20 } },
  };

  const [heatmap, setHeatmap] = useState(false);
  const safeValue = Array.isArray(value) ? value : [];
  const flatNums = safeValue
    .flat()
    .map((v) => Number(v))
    .filter((n) => !Number.isNaN(n));
  const heatMin = flatNums.length > 0 ? Math.min(...flatNums) : 0;
  const heatMax = flatNums.length > 0 ? Math.max(...flatNums) : 1;
  const heatSpan = heatMax - heatMin || 1;
  let numCols = 0;
  for (const row of safeValue) {
    const len = Array.isArray(row) ? row.length : typeof row === "string" ? row.length : 0;
    if (len > numCols) {
      numCols = len;
    }
  }

  if (safeValue.length === 0 || numCols === 0) {
    return (
      <div className="w-full flex items-center justify-center p-4">
        <span className="text-muted text-[10px] font-mono border border-dashed border-border rounded p-2">
          Awaiting valid 2D Matrix initialization...
        </span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="2D Array / Matrix visualization"
      className="w-max min-w-full relative grid"
      style={{ placeItems: "safe center" }}
    >
      {flatNums.length > 0 && (
        <button
          type="button"
          onClick={() => setHeatmap((h) => !h)}
          aria-pressed={heatmap}
          className="absolute top-1 right-1 z-30 px-1.5 py-0.5 rounded font-mono text-[9px] border border-border bg-surface/90 text-muted hover:text-accent hover:border-accent transition-colors cursor-pointer"
        >
          {heatmap ? "Heatmap: ON" : "Heatmap: OFF"}
        </button>
      )}
      <motion.div
        variants={gridVariants}
        initial="hidden"
        animate="show"
        className={`flex flex-col gap-1 w-max relative pl-3 ${flatNums.length > 0 ? "pt-7" : "pt-2"} ${pointers.length > 0 ? "pr-10 pb-4" : "pr-3 pb-2"}`}
      >
        {/* Column Indices */}
        <div className="flex items-center gap-1.5 mb-0.5">
          <div className="w-6 h-6 shrink-0" />
          {Array.from({ length: numCols }).map((_, c) => (
            <div key={`col-idx-${c}`} className="w-12 flex justify-center shrink-0">
              <span className="text-[10px] text-muted font-mono">{c}</span>
            </div>
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          {safeValue.map((row, r) => {
            const safeRow = Array.isArray(row) ? row : typeof row === "string" ? row.split("") : [];

            return (
              <motion.div
                key={`row-${r}`}
                variants={rowVariants}
                layout
                className="flex items-center gap-1.5"
              >
                {/* Row Index */}
                <div className="w-6 flex justify-end pr-2 shrink-0">
                  <span className="text-[10px] text-muted font-mono">{r}</span>
                </div>

                {/* CRITICAL: Mapping exactly over safeRow for jagged arrays */}
                {safeRow.map((val: any, c: number) => {
                  const isDelete = isMatch(deleteIndices, r, c);
                  const isSwap = isMatch(swapIndices, r, c);
                  const isWrite = isMatch(writeIndices, r, c);
                  const isInsert = isMatch(insertIndices, r, c);
                  const isFound = isMatch(foundIndices, r, c);
                  const isCompare = isMatch(compareIndices, r, c);
                  const isRead = isMatch(readIndices, r, c);
                  const isHighlight = isMatch(highLightIndices, r, c);
                  const isRange = isInRange(r, c);

                  const cellPointers = pointers?.filter((p) => p.row === r && p.col === c) || [];

                  let bgClass = "bg-surface";
                  let borderClass = "border-border";
                  let textClass = "text-text";
                  let shadowClass = "shadow-sm";
                  let activeScale = 1;
                  let activeZIndex = 1;

                  if (isFound) {
                    bgClass = "bg-ds-read/20";
                    borderClass = "border-ds-read";
                    textClass = "text-ds-read";
                    shadowClass = "shadow-none";
                    activeScale = 1.1;
                    activeZIndex = 30;
                  } else if (isDelete) {
                    bgClass = "bg-failure/20";
                    borderClass = "border-failure";
                    textClass = "text-failure";
                    shadowClass = "shadow-none";
                    activeScale = 0.95;
                    activeZIndex = 10;
                  } else if (isSwap) {
                    bgClass = "bg-accent-3/20";
                    borderClass = "border-accent-3";
                    textClass = "text-accent-3";
                    shadowClass = "shadow-none";
                    activeScale = 1.05;
                    activeZIndex = 20;
                  } else if (isInsert) {
                    bgClass = "bg-ds-write/20";
                    borderClass = "border-ds-write";
                    textClass = "text-ds-write";
                    shadowClass = "shadow-none";
                    activeScale = 1.08;
                    activeZIndex = 25;
                  } else if (isWrite) {
                    bgClass = "bg-success/20";
                    borderClass = "border-success";
                    textClass = "text-success";
                    shadowClass = "shadow-none";
                    activeScale = 1.05;
                    activeZIndex = 20;
                  } else if (isCompare) {
                    bgClass = "bg-accent-2/20";
                    borderClass = "border-accent-2";
                    textClass = "text-accent-2";
                    shadowClass = "shadow-none";
                    activeScale = 1.05;
                    activeZIndex = 15;
                  } else if (isRead) {
                    bgClass = "bg-accent/20";
                    borderClass = "border-accent";
                    textClass = "text-accent";
                    shadowClass = "shadow-none";
                    activeScale = 1.02;
                    activeZIndex = 10;
                  } else if (isHighlight) {
                    bgClass = "bg-accent-2/20";
                    borderClass = "border-accent-2";
                    textClass = "text-accent-2";
                    activeZIndex = 5;
                  } else if (isRange) {
                    bgClass = "bg-surface-2";
                    borderClass = "border-border-2";
                  }

                  const safeValToDisplay = safeStringify(val);
                  const valLen = safeValToDisplay.length;
                  const fontSizeClass =
                    valLen > 4
                      ? valLen > 6
                        ? valLen > 8
                          ? "text-[calc(8rem/16)]"
                          : "text-[9.5px]"
                        : "text-[calc(11rem/16)]"
                      : "text-[calc(14rem/16)]";

                  return (
                    <motion.div
                      key={`cell-${r}-${c}`}
                      layout
                      variants={cellVariants}
                      className="relative flex flex-col items-center w-12 shrink-0"
                    >
                      <motion.div
                        layout
                        initial={false}
                        animate={{ scale: activeScale, zIndex: activeZIndex }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        style={
                          heatmap &&
                          !isWrite &&
                          !isRead &&
                          !isFound &&
                          !isSwap &&
                          !Number.isNaN(Number(val))
                            ? {
                                backgroundColor: `color-mix(in srgb, var(--accent) ${Math.round(
                                  10 + ((Number(val) - heatMin) / heatSpan) * 40,
                                )}%, var(--surface))`,
                              }
                            : undefined
                        }
                        className={cn(`
                          w-full aspect-square px-1 flex items-center justify-center font-mono font-medium 
                          rounded-sm border transition-colors duration-200 shrink-0
                          ${bgClass} ${borderClass} ${textClass} ${shadowClass}
                        `)}
                      >
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={`val-${safeValToDisplay}-${r}-${c}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.1 }}
                            className={cn(
                              "break-all leading-tight text-center w-full",
                              fontSizeClass,
                            )}
                            style={{ wordBreak: "break-word" }}
                          >
                            {safeValToDisplay}
                          </motion.span>
                        </AnimatePresence>
                      </motion.div>

                      {/* Top-Edge Anchored Pointers */}
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex flex-row items-center gap-0.5 z-30 pointer-events-none">
                        <AnimatePresence>
                          {cellPointers.map((ptr) => {
                            const ps = getPointerStyle(ptr.name);
                            return (
                              <motion.div
                                key={ptr.name}
                                layoutId={`pointer-2d-${ptr.name}`}
                                title={ptr.name}
                                initial={{ opacity: 0, scale: 0.6 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.6 }}
                                transition={{
                                  type: "spring",
                                  stiffness: 400,
                                  damping: 25,
                                  mass: 0.8,
                                }}
                                style={{
                                  backgroundColor: ps.badgeBg,
                                  color: ps.badgeText,
                                  borderColor: ps.badgeBorder,
                                }}
                                className="shadow-xs border rounded-[3px] px-1 py-[1px] flex items-center justify-center"
                              >
                                <span className="text-[8px] font-mono font-semibold leading-none whitespace-nowrap max-w-[44px] truncate">
                                  {ptr.name}
                                </span>
                              </motion.div>
                            );
                          })}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default D2Array;
