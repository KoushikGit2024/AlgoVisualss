import { motion, AnimatePresence, type Variants } from "framer-motion";
import { cn } from "../../lib/utils";
import { type D1ArrayProps } from "./D1Array";
import { getPointerRanges, safeStringify, getPointerStyle } from "./visualizerUtils";

export interface SortBarStats {
  comparisons: number;
  swaps: number;
  writes: number;
}

const SortBars = ({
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
  stats,
}: D1ArrayProps & { stats?: SortBarStats }) => {
  const safeValue = Array.isArray(value) ? value : [];

  // Calculate min/max for relative bar heights (handles negative & mixed arrays cleanly)
  const numericValues = safeValue.map((v) => Number(v)).filter((v) => !isNaN(v));
  const minVal = numericValues.length > 0 ? Math.min(...numericValues) : 0;
  const maxVal = numericValues.length > 0 ? Math.max(...numericValues) : 100;
  const span = maxVal - minVal;
  const safeMax = maxVal === 0 ? 1 : maxVal;

  const effectiveRanges = getPointerRanges(pointers, highLightRange);

  const isInRange = (idx: number) => {
    if (effectiveRanges.length === 0) return false;
    return effectiveRanges.some(([start, end]) => idx >= start && idx <= end);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.02 } },
  };

  const barVariants: Variants = {
    hidden: { opacity: 0, height: 0 },
    show: { opacity: 1, transition: { type: "spring", stiffness: 300, damping: 20 } },
  };

  if (safeValue.length === 0) {
    return (
      <div className="w-full flex items-center justify-center p-4">
        <span className="text-muted text-[10px] font-mono border border-dashed border-border rounded p-2">
          Awaiting sort array initialization...
        </span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="Sorting bars visualization"
      className="w-max min-w-full relative flex flex-col items-center justify-center"
      style={{ placeItems: "safe center" }}
    >
      {stats && (
        <div className="flex flex-wrap items-center justify-center gap-2 px-3 pt-2 font-mono text-[11px] text-muted shrink-0">
          <span className="px-2 py-0.5 rounded bg-surface-2 border border-border">
            Comparisons: <strong className="text-accent-2">{stats.comparisons}</strong>
          </span>
          <span className="px-2 py-0.5 rounded bg-surface-2 border border-border">
            Swaps: <strong className="text-accent-3">{stats.swaps}</strong>
          </span>
          <span className="px-2 py-0.5 rounded bg-surface-2 border border-border">
            Writes: <strong className="text-success">{stats.writes}</strong>
          </span>
        </div>
      )}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex items-end justify-center gap-0.75 relative w-max h-48 px-12 py-16"
      >
        <AnimatePresence mode="popLayout">
          {safeValue.map((val, idx) => {
            const isDelete = deleteIndices?.includes(idx);
            const isSwap = swapIndices?.includes(idx);
            const isWrite = writeIndices?.includes(idx);
            const isInsert = insertIndices?.includes(idx);
            const isFound = foundIndices?.includes(idx);
            const isCompare = compareIndices?.includes(idx);
            const isRead = readIndices?.includes(idx);
            const isHighlight = highLightIndices?.includes(idx);
            const isRange = isInRange(idx);

            const cellPointers = pointers?.filter((p) => p.index === idx) || [];

            let bgClass = "bg-surface-3";
            let borderClass = "border-border";
            let textClass = "text-text text-muted-foreground";
            let activeZIndex = 1;

            if (isFound) {
              bgClass = "bg-ds-read";
              borderClass = "border-ds-read";
              textClass = "text-bg";
              activeZIndex = 30;
            } else if (isDelete) {
              bgClass = "bg-failure";
              borderClass = "border-failure";
              textClass = "text-bg";
              activeZIndex = 10;
            } else if (isSwap) {
              bgClass = "bg-accent-3";
              borderClass = "border-accent-3";
              textClass = "text-bg";
              activeZIndex = 20;
            } else if (isInsert) {
              bgClass = "bg-ds-write";
              borderClass = "border-ds-write";
              textClass = "text-bg";
              activeZIndex = 25;
            } else if (isWrite) {
              bgClass = "bg-success";
              borderClass = "border-success";
              textClass = "text-bg";
              activeZIndex = 20;
            } else if (isCompare) {
              bgClass = "bg-accent-2";
              borderClass = "border-accent-2";
              textClass = "text-bg";
            } else if (isRead) {
              bgClass = "bg-accent";
              borderClass = "border-accent";
              textClass = "text-bg";
              activeZIndex = 10;
            } else if (isHighlight) {
              bgClass = "bg-accent-2";
              borderClass = "border-accent-2";
              textClass = "text-bg";
              activeZIndex = 5;
            } else if (isRange) {
              bgClass = "bg-surface-2";
              borderClass = "border-border-2";
              textClass = "text-text";
            }

            const numVal = Number(val);
            let heightPercent = 10;
            if (!isNaN(numVal)) {
              if (minVal < 0) {
                heightPercent = span === 0 ? 50 : 12 + ((numVal - minVal) / span) * 88;
              } else {
                heightPercent = Math.max(8, (numVal / safeMax) * 100);
              }
            }

            const safeValToDisplay = safeStringify(val);
            const valLen = safeValToDisplay.length;
            const fontSizeClass = valLen > 4 ? "text-[10px]" : "text-[11px]";

            return (
              <div
                key={`bar-container-${idx}`}
                className="flex flex-col items-center justify-end h-full w-8 shrink-0 relative group"
              >
                <motion.div
                  layout
                  variants={barVariants}
                  animate={{ height: `${heightPercent}%` }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  style={{ zIndex: activeZIndex }}
                  className={cn(
                    "w-full rounded-t-md border flex flex-col justify-start items-center overflow-hidden transition-colors duration-200",
                    bgClass,
                    borderClass,
                  )}
                >
                  <span
                    className={cn(
                      "mt-1 font-mono font-bold transition-colors duration-200",
                      fontSizeClass,
                      textClass,
                    )}
                  >
                    {safeValToDisplay}
                  </span>
                </motion.div>

                {/* Index below the bar */}
                <motion.span
                  layout
                  className="text-[9px] text-muted font-mono mt-1 absolute top-full"
                >
                  {idx}
                </motion.span>

                {/* Pointers (if any) hovering above the bar */}
                <AnimatePresence>
                  {cellPointers.map((ptr, pIdx) => {
                    const ps = getPointerStyle(ptr.name);
                    return (
                      <motion.div
                        key={`ptr-${idx}-${ptr.name}`}
                        title={ptr.name}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        style={{
                          bottom: `calc(${heightPercent}% + ${pIdx * 14 + 14}px)`,
                          zIndex: 50,
                        }}
                        className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none"
                      >
                        <div
                          style={{
                            backgroundColor: ps.badgeBg,
                            color: ps.badgeText,
                            borderColor: ps.badgeBorder,
                          }}
                          className="text-[8.5px] font-mono font-semibold leading-none px-1 py-[1.5px] rounded-[3px] border whitespace-nowrap shadow-xs max-w-[52px] truncate"
                        >
                          {ptr.name}
                        </div>
                        {pIdx === 0 && (
                          <div
                            style={{ borderTopColor: ps.arrowColor }}
                            className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-t-[3px]"
                          />
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default SortBars;
