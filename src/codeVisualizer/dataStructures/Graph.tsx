import { useEffect, useId, useMemo, useRef, useState } from "react";
import { getPointerStyle } from "./visualizerUtils";
import { ZoomableSvg } from "./ZoomableSvg";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { cn } from "../../lib/utils";

import { DynamicPrimitive } from "./DynamicPrimitive";
import { runForceLayout, NODE_R, type Vec } from "./GraphLayoutUtils";

export interface GraphNode {
  id: string;
  label?: any;
  x: number;
  y: number;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  weight?: string | number;
  isDirected?: boolean;
}

export interface GraphProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  pointers?: { name: string; nodeId: string }[];
  highLightNodes?: string[];
  readNodes?: string[];
  writeNodes?: string[];
  compareNodes?: string[];
  deleteNodes?: string[];
  highLightEdges?: string[];
  readEdges?: string[];
}

const Graph = ({
  nodes = [],
  edges = [],
  pointers = [],
  highLightNodes = [],
  readNodes = [],
  writeNodes = [],
  compareNodes = [],
  deleteNodes = [],
  highLightEdges = [],
  readEdges = [],
}: GraphProps) => {
  const markerPrefix = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 380, h: 340 });
  const [positions, setPositions] = useState<Record<string, Vec>>({});

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      if (width <= 10 || height <= 10) return;
      const nextW = Math.min(Math.round(width), 1400);
      const nextH = Math.min(Math.round(height), 900);
      setSize((prev) =>
        Math.abs(nextW - prev.w) > 4 || Math.abs(nextH - prev.h) > 4
          ? { w: nextW, h: nextH }
          : prev,
      );
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const hasObj = useMemo(
    () => nodes.some((n) => typeof n.label === "object" && n.label !== null),
    [nodes],
  );
  const vWidth = Math.max(size.w, hasObj ? nodes.length * 280 : size.w);
  const vHeight = Math.max(size.h, hasObj ? nodes.length * 200 : size.h);

  const nodeKey = nodes.map((n) => n.id).join(",");
  const edgeKey = edges.map((e) => `${e.source}-${e.target}`).join(",");
  useEffect(() => {
    if (nodes.length === 0) {
      setPositions({});
      return;
    }
    const result = runForceLayout(nodes, edges, vWidth, vHeight);
    setPositions(result);
  }, [nodeKey, edgeKey, vWidth, vHeight]);

  const defs = (
    <defs>
      {[
        { id: `${markerPrefix}-arr-default`, cls: "fill-border-2" },
        { id: `${markerPrefix}-arr-highlight`, cls: "fill-accent-2" },
        { id: `${markerPrefix}-arr-read`, cls: "fill-accent" },
        { id: `${markerPrefix}-arr-write`, cls: "fill-success" },
      ].map(({ id, cls }) => (
        <marker
          key={id}
          id={id}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" className={cls} />
        </marker>
      ))}
    </defs>
  );

  const nodeVariants: Variants = {
    hidden: { opacity: 0, scale: 0.5 },
    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 280, damping: 22 } },
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-w-[320px] min-h-75 overflow-hidden"
    >
      <div className="absolute inset-0">
        <ZoomableSvg label="Graph visualization">
          <div
            className="relative rounded-2xl overflow-visible shrink-0"
            style={{ width: vWidth, height: vHeight, minWidth: vWidth, minHeight: vHeight }}
          >
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">{defs}</svg>

            <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none z-1">
              <AnimatePresence>
                {[...edges]
                  .sort((a, b) => {
                    const aRead = readEdges.includes(a.id) ? 1 : 0;
                    const aHighlight = highLightEdges.includes(a.id) ? 1 : 0;
                    const bRead = readEdges.includes(b.id) ? 1 : 0;
                    const bHighlight = highLightEdges.includes(b.id) ? 1 : 0;
                    return aRead * 2 + aHighlight - (bRead * 2 + bHighlight);
                  })
                  .map((edge) => {
                    const src = positions[edge.source];
                    const tgt = positions[edge.target];
                    if (!src || !tgt) return null;

                    const isRead = readEdges.includes(edge.id);
                    const isHighlight = highLightEdges.includes(edge.id);
                    const isActive = isRead || isHighlight;

                    let strokeCls = "stroke-border-2 opacity-50";
                    let strokeW = 1.5;
                    let markerId = `${markerPrefix}-arr-default`;

                    if (isRead) {
                      strokeCls = "stroke-accent opacity-100";
                      strokeW = 2.5;
                      markerId = `${markerPrefix}-arr-read`;
                    } else if (isHighlight) {
                      strokeCls = "stroke-accent-2 opacity-100";
                      strokeW = 2;
                      markerId = `${markerPrefix}-arr-highlight`;
                    }

                    // Increased GAP slightly so the arrowhead doesn't clip into the node border
                    const dx = tgt.x - src.x;
                    const dy = tgt.y - src.y;
                    const dist = Math.sqrt(dx * dx + dy * dy) || 1;
                    const isObjTgt =
                      typeof nodes.find((n) => n.id === edge.target)?.label === "object";
                    const GAP = (isObjTgt ? 80 : NODE_R) + 6.5;

                    const x1 = src.x + (dx / dist) * GAP;
                    const y1 = src.y + (dy / dist) * GAP;
                    const x2 = tgt.x - (dx / dist) * GAP;
                    const y2 = tgt.y - (dy / dist) * GAP;

                    const isBidirectional =
                      edge.isDirected &&
                      edges.some((e) => e.source === edge.target && e.target === edge.source);

                    let midX = (src.x + tgt.x) / 2;
                    let midY = (src.y + tgt.y) / 2;
                    let pathD = `M ${x1} ${y1} L ${x2} ${y2}`;

                    if (isBidirectional) {
                      const nx = -dy / dist;
                      const ny = dx / dist;
                      const curveOffset = Math.min(28, Math.max(14, dist * 0.18));
                      const ctrlX = midX + nx * curveOffset;
                      const ctrlY = midY + ny * curveOffset;

                      pathD = `M ${x1} ${y1} Q ${ctrlX} ${ctrlY} ${x2} ${y2}`;
                      midX = (midX + ctrlX) / 2;
                      midY = (midY + ctrlY) / 2;
                    }

                    return (
                      <g key={edge.id}>
                        <motion.path
                          initial={{ opacity: 0, pathLength: 0 }}
                          animate={{
                            opacity: 1,
                            pathLength: 1,
                            strokeDashoffset: isActive ? [0, -20] : 0,
                          }}
                          exit={{ opacity: 0 }}
                          transition={{
                            opacity: { duration: 0.4 },
                            pathLength: { duration: 0.5, ease: "easeOut" },
                            strokeDashoffset: { repeat: Infinity, duration: 1.2, ease: "linear" },
                          }}
                          d={pathD}
                          className={cn(
                            "fill-transparent transition-[stroke] duration-300",
                            strokeCls,
                          )}
                          strokeWidth={strokeW}
                          strokeLinecap="round"
                          strokeDasharray={isActive ? "4 4" : "0"}
                          markerEnd={edge.isDirected ? `url(#${markerId})` : undefined}
                        />
                        {edge.weight != null && (
                          <motion.g
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transform={`translate(${midX}, ${midY})`}
                          >
                            <rect
                              x={-12}
                              y={-9}
                              width={24}
                              height={18}
                              rx={6}
                              className="fill-surface/90 backdrop-blur-sm stroke-border-2"
                              strokeWidth={0.5}
                            />
                            <text
                              textAnchor="middle"
                              dy="3.5"
                              className="fill-muted font-mono text-[10px] font-semibold tracking-wide"
                            >
                              {edge.weight}
                            </text>
                          </motion.g>
                        )}
                      </g>
                    );
                  })}
              </AnimatePresence>
            </svg>

            <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
              <AnimatePresence mode="popLayout">
                {nodes.map((node) => {
                  const pos = positions[node.id];
                  if (!pos) return null;

                  const isDelete = deleteNodes.includes(node.id);
                  const isWrite = writeNodes.includes(node.id);
                  const isCompare = compareNodes.includes(node.id);
                  const isRead = readNodes.includes(node.id);
                  const isHighlight = highLightNodes.includes(node.id);
                  const isActive = isDelete || isWrite || isCompare || isRead || isHighlight;

                  const cellPointers = pointers.filter((p) => p.nodeId === node.id);

                  // Using backdrop-blur-sm (4px) instead of [2px] for a cleaner frosted glass effect
                  let bgCls = "bg-surface/70 backdrop-blur-sm";
                  let borderCls = "border-border";
                  let textCls = "text-text";
                  let ringCls = "";
                  let scale = 1;
                  let zIdx = 1;

                  if (isDelete) {
                    bgCls = "bg-failure/20 backdrop-blur-sm";
                    borderCls = "border-failure";
                    textCls = "text-failure";
                    ringCls = "ring-4 ring-failure/15";
                    scale = 0.94;
                    zIdx = 10;
                  } else if (isWrite) {
                    bgCls = "bg-success/25 backdrop-blur-sm";
                    borderCls = "border-success";
                    textCls = "text-success";
                    ringCls = "ring-4 ring-success/20";
                    scale = 1.06;
                    zIdx = 20;
                  } else if (isCompare) {
                    bgCls = "bg-accent-2/25 backdrop-blur-sm";
                    borderCls = "border-accent-2";
                    textCls = "text-accent-2";
                    ringCls = "ring-4 ring-accent-2/15";
                    scale = 1.04;
                    zIdx = 15;
                  } else if (isRead) {
                    bgCls = "bg-accent/25 backdrop-blur-sm";
                    borderCls = "border-accent";
                    textCls = "text-accent";
                    ringCls = "ring-4 ring-accent/15";
                    scale = 1.04;
                    zIdx = 10;
                  } else if (isHighlight) {
                    bgCls = "bg-accent-2/30 backdrop-blur-sm";
                    borderCls = "border-accent-2";
                    textCls = "text-accent-2";
                    ringCls = "ring-4 ring-accent-2/15";
                    zIdx = 5;
                  }

                  return (
                    <motion.div
                      key={`node-${node.id}`}
                      variants={nodeVariants}
                      initial="hidden"
                      animate={{ ...(nodeVariants.show as object), x: pos.x, y: pos.y }}
                      exit="hidden"
                      className="absolute flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                      style={{ left: 0, top: 0 }}
                      transition={{ type: "spring", stiffness: 220, damping: 26 }}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        layout
                        initial={false}
                        animate={{ scale, zIndex: zIdx }}
                        transition={{ type: "spring", stiffness: 340, damping: 22 }}
                        className={cn(
                          "flex items-center justify-center font-mono text-[13px] font-semibold tracking-wide",
                          "border-[1.5px] shrink-0 transition-colors duration-200 cursor-default",
                          typeof node.label === "object"
                            ? "p-2 min-w-15 rounded-xl text-left"
                            : "w-11 h-11 rounded-full",
                          bgCls,
                          borderCls,
                          textCls,
                          ringCls,
                        )}
                      >
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`val-${node.id}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="w-max max-w-87.5"
                          >
                            {typeof node.label === "object" ? (
                              <DynamicPrimitive value={node.label} />
                            ) : (
                              (node.label ?? node.id)
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </motion.div>

                      {/* Pulse Ring — Smoothed out the expansion */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            key={`pulse-${node.id}-${isWrite ? "w" : isDelete ? "d" : isCompare ? "c" : isRead ? "r" : "h"}`}
                            initial={{ opacity: 0.5, scale: 0.85 }}
                            animate={{ opacity: 0, scale: 1.8 }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className={cn(
                              "absolute inset-0 rounded-full border-2 pointer-events-none",
                              borderCls,
                            )}
                          />
                        )}
                      </AnimatePresence>

                      {/* Pointer badges - Centered cleanly above node */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 flex flex-row items-center justify-center gap-0.5 z-30 pointer-events-none">
                        <AnimatePresence>
                          {cellPointers.map((ptr) => {
                            const ps = getPointerStyle(ptr.name);
                            return (
                              <motion.div
                                key={ptr.name}
                                layoutId={`pointer-graph-${ptr.name}`}
                                title={ptr.name}
                                initial={{ opacity: 0, scale: 0.6, y: -3 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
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
                                className="flex items-center border shadow-xs rounded-[3px] px-1 py-[1.5px]"
                              >
                                <span className="text-[8.5px] font-mono font-semibold leading-none whitespace-nowrap max-w-[52px] truncate">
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
              </AnimatePresence>
            </div>
          </div>
        </ZoomableSvg>
      </div>
    </div>
  );
};

export default Graph;
