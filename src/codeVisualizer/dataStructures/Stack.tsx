import { safeStringify, getPointerStyle } from "./visualizerUtils";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { cn } from "../../lib/utils";

export interface StackProps {
  value: (number | string)[];
  pointers?: { name: string; index: number }[];

  // Highlighting Operations
  highLightIndices?: number[];
  readIndices?: number[]; // e.g., peek() or top()
  writeIndices?: number[];
  compareIndices?: number[];
  swapIndices?: number[];
  deleteIndices?: number[]; // e.g., pop()
  insertIndices?: number[]; // e.g., push()
  foundIndices?: number[];
}

const Stack = ({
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
}: StackProps) => {
  // 1. Bulletproof validation
  const safeValue = Array.isArray(value) ? value : [];

  // ─── Directional LIFO Animations (Vertical) ───
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  // Push slides in from top (-y), Pop slides out to top (-y)
  const cellVariants: Variants = {
    hidden: { opacity: 0, y: -30, scale: 0.9 }, // Enter from Top
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 350, damping: 25 },
    },
    exit: { opacity: 0, y: -40, scale: 0.8, transition: { duration: 0.2, ease: "easeIn" } }, // Exit to Top
  };

  if (safeValue.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center p-2">
        {/* Empty Stack Bucket */}
        <div className="w-24 h-32 border-x-2 border-b-2 border-dashed border-border/50 bg-surface-2/10 rounded-b-md flex items-end justify-center pb-4 relative">
          <span className="absolute -top-6 text-[10px] font-mono text-muted uppercase tracking-widest flex flex-col items-center">
            <span>Top</span>
            <span>&darr;</span>
          </span>
          <span className="text-muted text-[10px] font-mono opacity-50">Empty</span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="Stack visualization"
      className="w-max min-w-full relative grid"
      style={{ placeItems: "safe center" }}
    >
      <div className={`pl-8 pt-9 pb-4 w-max h-max ${pointers.length > 0 ? "pr-24" : "pr-8"}`}>
        {/* ─── Stack Bucket Container ─── */}
        <div className="relative flex flex-col items-center min-h-20">
          {/* The Open-Top Bucket Visual */}
          <div className="absolute -inset-y-3 -inset-x-4 border-x-2 border-b-2 border-dashed border-border/50 bg-surface-2/10 rounded-b-md pointer-events-none" />

          {/* Structural Indicator */}
          <div className="absolute -top-8 w-full flex items-center justify-center text-[10px] font-bold font-mono text-muted uppercase tracking-widest gap-1">
            <span>Top</span>
          </div>

          {/* Using flex-col-reverse ensures index 0 stays locked at the bottom, 
          and new elements push the stack upwards natively.
        */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col-reverse gap-1.5 relative z-10 w-18"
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

                const cellPointers = pointers?.filter((p) => p.index === idx) || [];

                // Dynamic Styling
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
                }

                const safeValToDisplay = safeStringify(val);

                return (
                  <motion.div
                    key={`stack-cell-${idx}`}
                    layout
                    variants={cellVariants}
                    className="flex items-center justify-center relative w-full h-10"
                  >
                    {/* Left Side: Array Index */}
                    <div className="absolute right-full mr-2 text-[10px] text-muted font-mono opacity-60">
                      {idx}
                    </div>

                    {/* Right Side: Pointers (e.g., 'top') */}
                    <div className="absolute left-full ml-1.5 flex items-center gap-0.5 z-30 pointer-events-none">
                      <AnimatePresence>
                        {cellPointers.length > 0 && (
                          <motion.div
                            key={`stack-ptr-group-${idx}`}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 6 }}
                            className="flex items-center gap-0.5"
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
                              className="shrink-0 -rotate-90"
                            >
                              <path d="M12 19V5M5 12l7-7 7 7" />
                            </svg>
                            <div className="flex items-center gap-0.5">
                              {cellPointers.map((ptr) => {
                                const ps = getPointerStyle(ptr.name);
                                return (
                                  <motion.span
                                    key={ptr.name}
                                    layoutId={`pointer-stack-${ptr.name}`}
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

                    {/* Main Data Cell */}
                    <motion.div
                      layout
                      initial={false}
                      animate={{ scale: activeScale, zIndex: activeZIndex }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className={cn(`
                      w-full h-full px-1 flex items-center justify-center font-mono text-[14px] font-bold 
                      rounded-sm border transition-colors duration-200 shrink-0
                      ${bgClass} ${borderClass} ${textClass} ${shadowClass}
                    `)}
                    >
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`val-${safeValToDisplay}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.15 }}
                          className="truncate max-w-full"
                        >
                          {safeValToDisplay}
                        </motion.span>
                      </AnimatePresence>
                    </motion.div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Stack;
