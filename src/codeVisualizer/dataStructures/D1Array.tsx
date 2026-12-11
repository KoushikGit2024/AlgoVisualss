import { motion, AnimatePresence, type Variants } from "framer-motion";
import { cn } from "../../lib/utils";
import { DynamicPrimitive } from "./DynamicPrimitive";
import { getPointerRanges, safeStringify, getPointerStyle } from "./visualizerUtils";

export interface D1ArrayProps {
  value: (number | string)[];
  pointers?: { name: string; index: number }[];
  highLightIndices?: number[];
  readIndices?: number[];
  writeIndices?: number[];
  compareIndices?: number[];
  swapIndices?: number[];
  deleteIndices?: number[];
  insertIndices?: number[];
  foundIndices?: number[];
  highLightRange?: [number, number][];
}

const D1Array = ({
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
}: D1ArrayProps) => {
  // 1. Bulletproof validation
  const safeValue = Array.isArray(value) ? value : [];

  const effectiveRanges = getPointerRanges(pointers, highLightRange);

  const isInRange = (idx: number) => {
    if (effectiveRanges.length === 0) return false;
    return effectiveRanges.some(([start, end]) => idx >= start && idx <= end);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const cellVariants: Variants = {
    hidden: { opacity: 0, y: 10, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
  };

  if (safeValue.length === 0) {
    return (
      <div className="w-full flex items-center justify-center p-2">
        <span className="text-muted text-[10px] font-mono border border-dashed border-border rounded p-2">
          Awaiting valid 1D Array initialization...
        </span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="1D Array visualization"
      className="w-max min-w-full relative grid"
      style={{ placeItems: "safe center" }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className={`flex items-center justify-center gap-0.75 relative w-max pt-2 ${pointers.length > 0 ? "px-6" : "px-3"}`}
        style={{
          paddingBottom:
            pointers.length > 0
              ? 18 +
                Math.max(
                  1,
                  ...Array.from(
                    pointers
                      .reduce(
                        (m, p) => m.set(p.index, (m.get(p.index) ?? 0) + 1),
                        new Map<number, number>(),
                      )
                      .values(),
                  ),
                ) *
                  24
              : 8,
        }}
      >
        <AnimatePresence mode="popLayout">
          {/* CRITICAL: Mapping over safeValue, never value */}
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
              activeScale = 1.02;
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

            const isComplex = typeof val === "object" && val !== null;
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
                key={`cell-container-${idx}`}
                layout
                variants={cellVariants}
                className="flex flex-col items-center relative min-w-12 shrink-0"
              >
                <motion.span layout className="text-[10px] text-muted font-mono mb-1">
                  {idx}
                </motion.span>

                <motion.div
                  layout
                  initial={false}
                  animate={{ scale: activeScale, zIndex: activeZIndex }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={cn(`
                    min-w-full min-h-12 px-1.5 py-1.5 flex items-center justify-center font-mono font-medium 
                    rounded-sm border transition-colors duration-200 shrink-0
                    ${bgClass} ${borderClass} ${textClass} ${shadowClass}
                  `)}
                >
                  {isComplex ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <DynamicPrimitive value={val} />
                    </div>
                  ) : (
                    <span
                      className={cn("break-all leading-tight text-center w-full", fontSizeClass)}
                      style={{ wordBreak: "break-word" }}
                    >
                      {safeValToDisplay}
                    </span>
                  )}
                </motion.div>

                {/* Bottom Pointers */}
                <div className="absolute top-full mt-0.5 left-1/2 -translate-x-1/2 flex flex-col items-center z-30 pointer-events-none">
                  <AnimatePresence>
                    {cellPointers.length > 0 && (
                      <motion.div
                        key={`ptr-group-${idx}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="flex flex-col items-center"
                        style={{ color: getPointerStyle(cellPointers[0].name).arrowColor }}
                      >
                        <svg
                          width="9"
                          height="9"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="mb-0.5 shrink-0"
                        >
                          <path d="M12 19V5M5 12l7-7 7 7" />
                        </svg>
                        <div className="flex flex-col items-center gap-0.5">
                          {cellPointers.map((ptr) => {
                            const ps = getPointerStyle(ptr.name);
                            return (
                              <motion.span
                                key={ptr.name}
                                layoutId={`pointer-${ptr.name}`}
                                title={ptr.name}
                                transition={{
                                  type: "spring",
                                  stiffness: 350,
                                  damping: 25,
                                  mass: 0.8,
                                }}
                                style={{
                                  backgroundColor: ps.badgeBg,
                                  color: ps.badgeText,
                                  borderColor: ps.badgeBorder,
                                }}
                                className="text-[8.5px] font-mono font-semibold leading-none px-1 py-[1.5px] rounded-[3px] border shadow-xs whitespace-nowrap max-w-[56px] truncate"
                              >
                                {ptr.name}
                              </motion.span>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default D1Array;
