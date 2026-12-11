import { ZoomableSvg } from "./ZoomableSvg";
import { formatCompactLabel, formatShallowTooltip, getPointerStyle } from "./visualizerUtils";
import { useMemo, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { cn } from "../../lib/utils";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface TreeNode {
  id: string;
  value: string | number;
  left?: string | null;
  right?: string | null;
  __raw?: any;
}

export interface TreeProps {
  nodes: TreeNode[];
  rootId?: string;
  pointers?: { name: string; nodeId: string }[];
  highLightNodes?: string[];
  readNodes?: string[];
  writeNodes?: string[];
  compareNodes?: string[];
  swapNodes?: string[];
  deleteNodes?: string[];
  insertNodes?: string[];
  foundNodes?: string[];
}

// ─── Auto-detect tree kind from __raw metadata ───────────────────────────────

type TreeKind = "segment" | "avl" | "redblack" | "generic";

function detectTreeKind(nodes: TreeNode[]): TreeKind {
  const sample = nodes.find((n) => n.__raw)?.__raw;
  if (!sample) return "generic";
  if ("start" in sample && "end" in sample) return "segment";
  if ("l" in sample && "r" in sample) return "segment";
  if ("height" in sample) return "avl";
  if ("color" in sample || "colour" in sample) return "redblack";
  return "generic";
}

interface NodeMeta {
  rangeLabel?: string;
  subLabel?: string;
  colorTag?: "red" | "black";
}

function extractMeta(raw: any, kind: TreeKind): NodeMeta {
  if (!raw) return {};
  const meta: NodeMeta = {};

  if (kind === "segment") {
    if ("start" in raw && "end" in raw) meta.rangeLabel = `[${raw.start}, ${raw.end}]`;
    else if ("l" in raw && "r" in raw) meta.rangeLabel = `[${raw.l}, ${raw.r}]`;
  }

  if (kind === "avl") {
    const h = raw.height ?? raw.h;
    const bf = raw.balance ?? raw.balanceFactor ?? raw.bf;
    const parts: string[] = [];
    if (h !== undefined) parts.push(`h:${h}`);
    if (bf !== undefined) parts.push(`bf:${bf}`);
    if (parts.length) meta.subLabel = parts.join("  ");
  }

  if (kind === "redblack") {
    const c = raw.color ?? raw.colour;
    if (c === "red" || c === 1 || c === "RED") meta.colorTag = "red";
    else if (c === "black" || c === 0 || c === "BLACK") meta.colorTag = "black";
  }

  return meta;
}

// ─── Layout Engine ───────────────────────────────────────────────────────────

function buildLayout(nodes: TreeNode[], rootId?: string) {
  const nodeMap = new Map<string, TreeNode>();
  const childSet = new Set<string>();

  nodes.forEach((n) => {
    nodeMap.set(n.id, n);
    if (n.left) childSet.add(n.left);
    if (n.right) childSet.add(n.right);
  });

  let actualRootId = rootId;
  if (!actualRootId && nodes.length > 0) {
    const rootNode = nodes.find((n) => !childSet.has(n.id));
    actualRootId = rootNode ? rootNode.id : nodes[0].id;
  }

  const layout = new Map<string, { x: number; y: number }>();
  let xRank = 0;
  let maxDepth = 0;

  const traverse = (id: string | null | undefined, depth: number) => {
    if (!id) return;
    const node = nodeMap.get(id);
    if (!node) return;
    if (depth > maxDepth) maxDepth = depth;
    traverse(node.left, depth + 1);
    layout.set(id, { x: xRank++, y: depth });
    traverse(node.right, depth + 1);
  };
  traverse(actualRootId, 0);

  // Responsive spacing based on actual rendered node label width
  let maxLabelLen = 2;
  nodes.forEach((n) => {
    const lbl = formatCompactLabel(n.value, 20);
    if (lbl.length > maxLabelLen) maxLabelLen = lbl.length;
  });
  const estNodeWidth = Math.max(48, Math.min(168, maxLabelLen * 8 + 26));
  const xStep = Math.max(48, Math.ceil(estNodeWidth * 0.72) + 18);
  const yStep = estNodeWidth > 68 ? 78 : 60;

  const paddingX = Math.max(90, Math.ceil(estNodeWidth / 2) + 32);
  const totalW = Math.max((xRank > 1 ? xRank - 1 : 0) * xStep + paddingX * 2, 600);
  const startX = totalW / 2;

  const startY = 64;
  const paddingY = 84;
  const totalH = Math.max(startY + maxDepth * yStep + paddingY, 400);

  const finalLayout = new Map<string, { x: number; y: number }>();
  layout.forEach((pos, id) => {
    finalLayout.set(id, {
      x: xRank === 1 ? startX : startX + (pos.x - (xRank - 1) / 2) * xStep,
      y: startY + pos.y * yStep,
    });
  });

  return { finalLayout, nodeMap, canvasW: totalW, canvasH: totalH };
}

// ─── Component ───────────────────────────────────────────────────────────────

const Tree = ({
  nodes = [],
  rootId,
  pointers = [],
  highLightNodes = [],
  readNodes = [],
  writeNodes = [],
  compareNodes = [],
  swapNodes = [],
  deleteNodes = [],
  insertNodes = [],
  foundNodes = [],
}: TreeProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const treeKind = useMemo(() => detectTreeKind(nodes), [nodes]);

  const { finalLayout, canvasW, canvasH } = useMemo(
    () => buildLayout(nodes, rootId),
    [nodes, rootId],
  );

  const getPos = (id: string) => finalLayout.get(id) ?? { x: canvasW / 2, y: 60 };

  const kindLabel: Record<TreeKind, string> = {
    segment: "Segment Tree",
    avl: "AVL Tree",
    redblack: "Red-Black Tree",
    generic: "",
  };

  const nodeVariants: Variants = {
    hidden: { opacity: 0, scale: 0.4, y: -15 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 320, damping: 24 },
    },
    exit: { opacity: 0, scale: 0.4, transition: { duration: 0.15 } },
  };

  if (!nodes || nodes.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center p-4">
        <span className="text-muted text-[10px] font-mono border border-dashed border-border rounded p-2">
          Awaiting valid Tree initialization...
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-bg/40 flex items-center justify-center"
    >
      {treeKind !== "generic" && (
        <div className="absolute top-1.5 left-1.5 z-40 pointer-events-none">
          <span className="text-[9px] font-mono uppercase tracking-widest text-muted/70 border border-border/40 rounded px-1.5 py-0.5 bg-bg/80 backdrop-blur-sm">
            {kindLabel[treeKind]}
          </span>
        </div>
      )}
      <ZoomableSvg label="Tree visualization">
        <motion.div
          className="relative shrink-0"
          style={{
            width: canvasW,
            height: canvasH,
          }}
        >
          {/* SVG Edge Layer */}
          <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none z-0">
            <AnimatePresence>
              {nodes.map((node) => {
                const src = getPos(node.id);
                const edges: React.ReactNode[] = [];
                const isSegTree = treeKind === "segment";

                for (const [childId, label] of [
                  [node.left, "L"],
                  [node.right, "R"],
                ] as [string | null | undefined, string][]) {
                  if (!childId || !finalLayout.has(childId)) continue;
                  const tgt = getPos(childId);
                  edges.push(
                    <g key={`${node.id}-${childId}`}>
                      <motion.line
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        x1={`${src.x}px`}
                        y1={`${src.y}px`}
                        x2={`${tgt.x}px`}
                        y2={`${tgt.y}px`}
                        className="stroke-border transition-colors duration-300"
                        strokeWidth={isSegTree ? 1.5 : 2}
                        strokeDasharray={isSegTree ? "4 2" : undefined}
                      />
                      {isSegTree && (
                        <text
                          x={`${(src.x + tgt.x) / 2}px`}
                          y={`${(src.y + tgt.y) / 2}px`}
                          className="fill-muted"
                          fontSize="8"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          opacity={0.5}
                        >
                          {label}
                        </text>
                      )}
                    </g>,
                  );
                }
                return edges;
              })}
            </AnimatePresence>
          </svg>

          {/* HTML Node Layer */}
          <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
            <AnimatePresence mode="popLayout">
              {nodes.map((node) => {
                const meta = extractMeta(node.__raw, treeKind);

                const isDelete = deleteNodes?.includes(node.id);
                const isSwap = swapNodes?.includes(node.id);
                const isWrite = writeNodes?.includes(node.id);
                const isInsert = insertNodes?.includes(node.id);
                const isFound = foundNodes?.includes(node.id);
                const isCompare = compareNodes?.includes(node.id);
                const isRead = readNodes?.includes(node.id);
                const isHighlight = highLightNodes?.includes(node.id);

                let bg =
                  meta.colorTag === "red"
                    ? "bg-red-500/15"
                    : meta.colorTag === "black"
                      ? "bg-zinc-800/40"
                      : "bg-surface";
                let border =
                  meta.colorTag === "red"
                    ? "border-red-500"
                    : meta.colorTag === "black"
                      ? "border-zinc-500"
                      : "border-border";
                let text = "text-text";
                let shadow = "shadow-sm";
                let scale = 1;
                let zIdx = 1;

                if (isFound) {
                  bg = "bg-ds-read/20";
                  border = "border-ds-read";
                  text = "text-ds-read";
                  shadow = "shadow-none";
                  scale = 1.12;
                  zIdx = 30;
                } else if (isDelete) {
                  bg = "bg-failure/20";
                  border = "border-failure";
                  text = "text-failure";
                  shadow = "shadow-none";
                  scale = 0.95;
                  zIdx = 10;
                } else if (isSwap) {
                  bg = "bg-accent-3/20";
                  border = "border-accent-3";
                  text = "text-accent-3";
                  shadow = "shadow-none";
                  scale = 1.06;
                  zIdx = 20;
                } else if (isInsert) {
                  bg = "bg-ds-write/20";
                  border = "border-ds-write";
                  text = "text-ds-write";
                  shadow = "shadow-none";
                  scale = 1.1;
                  zIdx = 25;
                } else if (isWrite) {
                  bg = "bg-success/20";
                  border = "border-success";
                  text = "text-success";
                  shadow = "shadow-none";
                  scale = 1.06;
                  zIdx = 20;
                } else if (isCompare) {
                  bg = "bg-accent-2/15";
                  border = "border-accent-2";
                  text = "text-accent-2";
                  shadow = "shadow-none";
                  scale = 1.03;
                  zIdx = 15;
                } else if (isRead) {
                  bg = "bg-accent/20";
                  border = "border-accent";
                  text = "text-accent";
                  shadow = "shadow-none";
                  scale = 1.03;
                  zIdx = 10;
                } else if (isHighlight) {
                  border = "border-accent-2";
                  text = "text-accent-2";
                  zIdx = 5;
                }

                const pos = getPos(node.id);
                const isComplex = typeof node.value === "object" && node.value !== null;
                const dispVal = formatCompactLabel(node.value, 20);
                const tooltipVal = formatShallowTooltip(node.value);
                const isWideLabel = isComplex || dispVal.length > 4;
                const cellPtrs = pointers.filter((p) => p.nodeId === node.id);
                const nodeSize =
                  treeKind === "segment"
                    ? "min-w-[2.5rem] min-h-[2.5rem] text-[calc(11rem/16)]"
                    : "min-w-[3rem] min-h-[3rem] text-[calc(13rem/16)]";

                const shapeClass = isWideLabel
                  ? "min-w-[3.5rem] max-w-[10.5rem] min-h-[2.5rem] rounded-full px-3 py-1 text-[12px] whitespace-nowrap"
                  : `${nodeSize} rounded-full`;

                return (
                  <motion.div
                    key={`node-${node.id}`}
                    variants={nodeVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${pos.x}px`, top: `${pos.y}px`, zIndex: zIdx }}
                  >
                    {/* Range label above node (Segment Tree) */}
                    {meta.rangeLabel && (
                      <div className="mb-0.5 pointer-events-none">
                        <span className="text-[8px] font-mono font-semibold text-accent/70 whitespace-nowrap bg-accent/5 border border-accent/20 px-1 rounded">
                          {meta.rangeLabel}
                        </span>
                      </div>
                    )}

                    {/* Main node circle */}
                    <motion.div
                      layout
                      title={tooltipVal}
                      animate={{ scale, zIndex: zIdx }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className={cn(`
                      ${shapeClass}
                      flex items-center justify-center font-mono font-bold
                      border-[1.5px] transition-colors duration-200
                      backdrop-blur-sm shrink-0
                      ${bg} ${border} ${text} ${shadow}
                    `)}
                    >
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`v-${dispVal}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.08 }}
                        >
                          {dispVal}
                        </motion.span>
                      </AnimatePresence>
                    </motion.div>

                    {/* Sub-label below node (AVL height, balance factor) */}
                    {meta.subLabel && (
                      <div className="mt-0.5 pointer-events-none">
                        <span className="text-[8px] font-mono text-muted/70 whitespace-nowrap">
                          {meta.subLabel}
                        </span>
                      </div>
                    )}

                    {/* Top-centered pointer badges */}
                    {cellPtrs.length > 0 && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 flex flex-row items-center justify-center gap-0.5 z-30 pointer-events-none">
                        <AnimatePresence>
                          {cellPtrs.map((ptr) => {
                            const ps = getPointerStyle(ptr.name);
                            return (
                              <motion.div
                                key={ptr.name}
                                layoutId={`ptr-tree-${ptr.name}`}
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
                                className="shadow-xs border rounded-[3px] px-1 py-[1.5px] flex items-center justify-center"
                              >
                                <span className="text-[8.5px] font-mono font-semibold leading-none whitespace-nowrap max-w-[52px] truncate">
                                  {ptr.name}
                                </span>
                              </motion.div>
                            );
                          })}
                        </AnimatePresence>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </motion.div>
      </ZoomableSvg>
    </div>
  );
};

export default Tree;
