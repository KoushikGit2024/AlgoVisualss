import { safeStringify, getPointerStyle } from "./visualizerUtils";
import React from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { cn } from "../../lib/utils";

export interface LLNode {
  id: string; // The memory address or unique identifier
  value: string | number;
}

export interface LinkedListProps {
  nodes: LLNode[];
  pointers?: { name: string; nodeId: string }[];
  cycleTo?: string;
  isDoublyLinked?: boolean;

  // Highlighting Operations
  highLightNodes?: string[];
  readNodes?: string[];
  writeNodes?: string[];
  compareNodes?: string[];
  swapNodes?: string[];
  deleteNodes?: string[];
  insertNodes?: string[];
  foundNodes?: string[];
}

const LinkedList = ({
  nodes = [],
  pointers = [],
  cycleTo,
  isDoublyLinked = false,
  highLightNodes = [],
  readNodes = [],
  writeNodes = [],
  compareNodes = [],
  swapNodes = [],
  deleteNodes = [],
  insertNodes = [],
  foundNodes = [],
}: LinkedListProps) => {
  // 1. Bulletproof validation
  const safeNodes = Array.isArray(nodes) ? nodes : [];

  const listContainerRef = React.useRef<HTMLDivElement>(null);
  const [cyclePath, setCyclePath] = React.useState("");

  React.useLayoutEffect(() => {
    if (!cycleTo || safeNodes.length === 0) {
      setCyclePath("");
      return;
    }

    const computeCycle = () => {
      const scope = listContainerRef.current;
      if (!scope) return;
      const targetNode = scope.querySelector<HTMLElement>(
        `[data-ll-node="${CSS.escape(String(cycleTo))}"]`,
      );
      const lastId = safeNodes[safeNodes.length - 1].id;
      const lastNode = scope.querySelector<HTMLElement>(
        `[data-ll-node="${CSS.escape(String(lastId))}"]`,
      );

      if (targetNode && lastNode) {
        const p1x = lastNode.offsetLeft + lastNode.offsetWidth / 2;
        const p1y = lastNode.offsetTop + lastNode.offsetHeight;

        const p2x = targetNode.offsetLeft + targetNode.offsetWidth / 2;
        const p2y = targetNode.offsetTop + targetNode.offsetHeight;

        const dx = Math.abs(p1x - p2x);
        const depth = Math.max(50, dx * 0.3);

        // Draw cubic bezier curve looping down
        const cp1x = p1x;
        const cp1y = p1y + depth;
        const cp2x = p2x;
        const cp2y = p2y + depth;

        setCyclePath(`M ${p1x} ${p1y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2x} ${p2y}`);
      }
    };

    const rafId = requestAnimationFrame(computeCycle);
    const ro = new ResizeObserver(computeCycle);
    if (listContainerRef.current) ro.observe(listContainerRef.current);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [cycleTo, safeNodes]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const cellVariants: Variants = {
    hidden: { opacity: 0, x: -20, scale: 0.9 },
    show: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
    exit: { opacity: 0, y: 20, scale: 0.8, transition: { duration: 0.2 } },
  };

  if (safeNodes.length === 0) {
    return (
      <div className="w-full flex items-center justify-center p-4">
        <span className="text-muted text-[10px] font-mono border border-dashed border-border rounded p-2">
          Awaiting valid Linked List initialization...
        </span>
      </div>
    );
  }

  return (
    <div
      ref={listContainerRef}
      role="img"
      aria-label="Linked List visualization"
      className="w-max min-w-full relative grid"
      style={{ placeItems: "safe center" }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className={`flex items-center justify-center relative w-max pb-6 ${pointers.length > 0 ? "px-8" : "px-4"}`}
        style={{
          paddingTop:
            pointers.length > 0
              ? 16 +
                Math.ceil(
                  Math.max(
                    1,
                    ...Array.from(
                      pointers
                        .reduce(
                          (m, p) => m.set(p.nodeId, (m.get(p.nodeId) ?? 0) + 1),
                          new Map<string, number>(),
                        )
                        .values(),
                    ),
                  ) / 2,
                ) *
                  44
              : 12,
        }}
      >
        <AnimatePresence mode="popLayout">
          {safeNodes.map((node, idx) => {
            const isDelete = deleteNodes?.includes(node.id);
            const isSwap = swapNodes?.includes(node.id);
            const isWrite = writeNodes?.includes(node.id);
            const isInsert = insertNodes?.includes(node.id);
            const isFound = foundNodes?.includes(node.id);
            const isCompare = compareNodes?.includes(node.id);
            const isRead = readNodes?.includes(node.id);
            const isHighlight = highLightNodes?.includes(node.id);

            const cellPointers = pointers?.filter((p) => p.nodeId === node.id) || [];
            const isLastNode = idx === safeNodes.length - 1;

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

            const safeValToDisplay = safeStringify(node.value);

            return (
              <motion.div
                key={node.id}
                layout
                variants={cellVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="flex items-center"
              >
                {/* ─── THE FRONT NULL TERMINATOR (If First Node & Doubly Linked) ─── */}
                {isDoublyLinked && idx === 0 && (
                  <>
                    <motion.div
                      layout
                      className="flex items-center justify-center shrink-0 opacity-60 mr-1"
                    >
                      <div className="flex items-center justify-center px-2 py-0.5 rounded bg-surface border-2 border-dashed border-border-2 shadow-sm">
                        <span className="text-[10px] font-mono font-bold text-muted">NULL</span>
                      </div>
                    </motion.div>

                    <motion.div
                      layout
                      className="flex items-center justify-center w-8 shrink-0 z-0 mx-1"
                    >
                      <motion.svg
                        width="32"
                        height="24"
                        viewBox="0 0 32 24"
                        fill="none"
                        className="overflow-visible"
                      >
                        <motion.path
                          d="M6 12 L26 12"
                          stroke="currentColor"
                          className="text-border-2 opacity-70"
                          strokeWidth="2"
                          markerStart="url(#reverseArrowhead)"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.svg>
                    </motion.div>
                  </>
                )}

                {/* ─── THE LIST NODE ─── */}
                <motion.div
                  data-ll-node={String(node.id)}
                  layout
                  className="relative flex flex-col items-center shrink-0"
                >
                  {/* Anchored Pointers (e.g. 'head', 'slow', 'fast') */}
                  <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 flex items-end justify-center gap-1 pointer-events-none z-30">
                    <AnimatePresence>
                      {cellPointers.map((ptr) => {
                        const ps = getPointerStyle(ptr.name);
                        return (
                          <motion.div
                            key={ptr.name}
                            layoutId={`pointer-ll-${ptr.name}`}
                            title={ptr.name}
                            initial={{ opacity: 0, y: -6, scale: 0.85 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.85 }}
                            transition={{ type: "spring", stiffness: 350, damping: 25, mass: 0.8 }}
                            className="flex flex-col items-center pointer-events-auto"
                          >
                            <span
                              style={{
                                backgroundColor: ps.badgeBg,
                                color: ps.badgeText,
                                borderColor: ps.badgeBorder,
                              }}
                              className="text-[8.5px] font-mono font-semibold leading-none px-1 py-[1.5px] rounded-[3px] shadow-xs border whitespace-nowrap max-w-[56px] truncate"
                            >
                              {ptr.name}
                            </span>
                            <div
                              style={{ backgroundColor: ps.arrowColor }}
                              className="w-0.5 h-2 rounded-full mt-0.5 opacity-85"
                            />
                            <div
                              style={{ backgroundColor: ps.arrowColor }}
                              className="w-1.5 h-1.5 rounded-full"
                            />
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  <motion.div
                    layout
                    initial={false}
                    animate={{ scale: activeScale, zIndex: activeZIndex }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className={cn(`
                      flex items-stretch font-mono text-[14px] font-medium 
                      rounded-md border-2 transition-colors duration-200 shadow-md
                      ${bgClass} ${borderClass} ${textClass} ${shadowClass}
                      overflow-hidden
                    `)}
                    style={{ height: "3.2rem", minWidth: "5rem" }}
                  >
                    {/* Prev Pointer Block (Doubly Linked) */}
                    {isDoublyLinked && (
                      <div
                        className={cn(
                          `w-8 border-r-2 flex flex-col items-center justify-center bg-surface/60 ${borderClass}`,
                        )}
                      >
                        <div
                          className={cn(
                            `w-2.5 h-2.5 rounded-full shadow-sm ${isRead || isWrite || isInsert ? "bg-current shadow-current" : "bg-muted/80 shadow-none"}`,
                          )}
                        />
                      </div>
                    )}

                    {/* Value Block */}
                    <div className="flex-1 flex items-center justify-center px-4 min-w-12 bg-bg/40 backdrop-blur-sm">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`val-${safeValToDisplay}`}
                          initial={{ opacity: 0, y: -2 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 2 }}
                          transition={{ duration: 0.1 }}
                          className="truncate max-w-20"
                        >
                          {safeValToDisplay}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    {/* Next Pointer Block */}
                    <div
                      className={cn(
                        `w-8 border-l-2 flex flex-col items-center justify-center bg-surface/60 ${borderClass}`,
                      )}
                    >
                      <div
                        className={cn(
                          `w-2.5 h-2.5 rounded-full shadow-sm ${isRead || isWrite || isInsert ? "bg-current shadow-current" : "bg-muted/80 shadow-none"}`,
                        )}
                      />
                    </div>
                  </motion.div>

                  {/* Node Address / ID Label */}
                  {/* <span className="absolute -bottom-6 text-[calc(9rem/16)] text-muted font-mono bg-bg/80 px-1 rounded border border-border/50">
                    {node.id}
                  </span> */}
                </motion.div>

                {/* ─── THE CONNECTING ARROW ─── */}
                <motion.div
                  layout
                  className="flex items-center justify-center w-10 shrink-0 z-0 mx-1"
                >
                  <motion.svg
                    width="40"
                    height="24"
                    viewBox="0 0 40 24"
                    fill="none"
                    className="overflow-visible"
                  >
                    <defs>
                      <marker
                        id="normalArrowhead"
                        markerWidth="6"
                        markerHeight="6"
                        refX="5"
                        refY="3"
                        orient="auto"
                        markerUnits="strokeWidth"
                      >
                        <path d="M0,0 L6,3 L0,6 Z" className="fill-border-2" />
                      </marker>
                      <marker
                        id="reverseArrowhead"
                        markerWidth="6"
                        markerHeight="6"
                        refX="1"
                        refY="3"
                        orient="auto"
                        markerUnits="strokeWidth"
                      >
                        <path d="M6,0 L0,3 L6,6 Z" className="fill-border-2" />
                      </marker>
                    </defs>
                    <motion.path
                      d="M6 12 L34 12"
                      stroke="currentColor"
                      className="text-border-2 opacity-70"
                      strokeWidth="2"
                      markerEnd="url(#normalArrowhead)"
                      markerStart={
                        isDoublyLinked && !isLastNode ? "url(#reverseArrowhead)" : undefined
                      }
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.svg>
                </motion.div>

                {/* ─── THE NULL TERMINATOR (If Last Node) ─── */}
                {isLastNode && (
                  <motion.div
                    layout
                    className="flex items-center justify-center shrink-0 opacity-60 ml-1"
                  >
                    <div className="flex items-center justify-center px-2 py-0.5 rounded bg-surface border-2 border-dashed border-border-2 shadow-sm">
                      <span className="text-[10px] font-mono font-bold text-muted">NULL</span>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* ─── CYCLE SVG OVERLAY ─── */}
        <AnimatePresence>
          {cyclePath && (
            <motion.svg
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{ opacity: 1, pathLength: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-visible"
            >
              <defs>
                <marker
                  id="cycleArrowhead"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                  markerUnits="strokeWidth"
                >
                  <path d="M0,0 L6,3 L0,6 Z" fill="var(--accent-3, #f43f5e)" />
                </marker>
              </defs>
              <motion.path
                d={cyclePath}
                fill="none"
                stroke="var(--accent-3, #f43f5e)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="6 6"
                markerEnd="url(#cycleArrowhead)"
                className="opacity-70 drop-shadow-sm"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default LinkedList;
