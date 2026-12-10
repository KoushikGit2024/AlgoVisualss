import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ZoomableSvg } from "./ZoomableSvg";
import { safeStringify } from "./visualizerUtils";

interface RecursionNode {
  id: string;
  name: string;
  argsLabel: string;
  depth: number;
  parentId: string | null;
  children: string[];
  enterStep: number;
  exitStep: number | null;
  returnValue?: string;
}

export interface RecursionTreeProps {
  snapshots: any[];
  currentStep: number;
}

const NODE_W = 104;
const NODE_H = 42;
const H_GAP = 24;
const V_GAP = 78;
const PAD_X = 36;
const PAD_Y = 32;

function extractArgsLabel(snapshot: any): string {
  const vars = snapshot?.state?.variables;
  if (!vars || typeof vars !== "object") return "";
  const entries = Object.entries(vars)
    .filter(([, v]) => {
      const val = (v as any)?.value ?? v;
      return typeof val === "number" || typeof val === "string" || typeof val === "boolean";
    })
    .slice(0, 2)
    .map(([k, v]) => {
      const val = (v as any)?.value ?? v;
      const shortName = k.includes(".") ? k.split(".").pop() : k;
      return `${shortName}=${String(val)}`;
    });
  return entries.join(", ");
}

function buildRecursionTree(snapshots: any[], currentStep: number) {
  const nodes = new Map<string, RecursionNode>();
  const rootIds: string[] = [];
  const activeStack: string[] = [];
  let seq = 0;

  const limit = Math.min(currentStep, snapshots.length - 1);

  for (let s = 0; s <= limit; s++) {
    const snap = snapshots[s];
    const callStack: string[] = Array.isArray(snap?.state?.callStack) ? snap.state.callStack : [];
    const ev = snap?.event;

    // Pop returned frames
    while (activeStack.length > callStack.length) {
      const poppedId = activeStack.pop()!;
      const node = nodes.get(poppedId);
      if (node && node.exitStep === null) {
        node.exitStep = s;
        if (ev?.type === "RETURN" && ev.payload?.value !== undefined) {
          node.returnValue = safeStringify(ev.payload.value);
        }
      }
    }

    // Handle frame replacement at same depth (e.g., tail/sibling call in one snapshot jump)
    if (
      activeStack.length > 0 &&
      callStack.length === activeStack.length &&
      nodes.get(activeStack[activeStack.length - 1])?.name !== callStack[callStack.length - 1]
    ) {
      const poppedId = activeStack.pop()!;
      const prevNode = nodes.get(poppedId);
      if (prevNode && prevNode.exitStep === null) prevNode.exitStep = s;
    }

    // Push newly entered frames
    while (activeStack.length < callStack.length) {
      const depth = activeStack.length;
      const name = callStack[depth] || "fn";
      const parentId = depth > 0 ? activeStack[depth - 1] : null;
      const id = `rc-${seq++}`;
      const argsLabel = depth === callStack.length - 1 ? extractArgsLabel(snap) : "";

      const node: RecursionNode = {
        id,
        name,
        argsLabel,
        depth,
        parentId,
        children: [],
        enterStep: s,
        exitStep: null,
      };
      nodes.set(id, node);

      if (parentId) {
        nodes.get(parentId)?.children.push(id);
      } else {
        rootIds.push(id);
      }
      activeStack.push(id);
    }
  }

  // Layout tree via cycle-safe DFS leaf slots
  let leaf = 0;
  let maxDepth = 0;
  const xSlot = new Map<string, number>();
  const placed = new Set<string>();

  function place(id: string): number {
    if (placed.has(id)) return xSlot.get(id) ?? leaf;
    placed.add(id);
    const node = nodes.get(id);
    if (!node) return leaf;
    if (node.depth > maxDepth) maxDepth = node.depth;

    const kids = node.children.filter((c) => !placed.has(c));
    if (kids.length === 0) {
      const slot = leaf++;
      xSlot.set(id, slot);
      return slot;
    }
    const slots = kids.map(place);
    const mid = (Math.min(...slots) + Math.max(...slots)) / 2;
    xSlot.set(id, mid);
    return mid;
  }

  rootIds.forEach(place);

  const totalLeaves = Math.max(leaf, 1);
  const pitchX = NODE_W + H_GAP;
  const canvasW = Math.max(320, PAD_X * 2 + (totalLeaves - 1) * pitchX + NODE_W);
  const canvasH = Math.max(200, PAD_Y * 2 + maxDepth * V_GAP + NODE_H + 24);

  const positions = new Map<string, { x: number; y: number }>();
  nodes.forEach((node, id) => {
    const slot = xSlot.get(id) ?? 0;
    positions.set(id, {
      x: PAD_X + slot * pitchX + NODE_W / 2,
      y: PAD_Y + node.depth * V_GAP + NODE_H / 2,
    });
  });

  const activeSet = new Set(activeStack);
  const currentActiveId = activeStack.length > 0 ? activeStack[activeStack.length - 1] : null;

  return { nodes, positions, canvasW, canvasH, activeSet, currentActiveId };
}

export default function RecursionTree({ snapshots, currentStep }: RecursionTreeProps) {
  const prefersReducedMotion = useReducedMotion();

  const { nodes, positions, canvasW, canvasH, activeSet, currentActiveId } = useMemo(
    () => buildRecursionTree(snapshots, currentStep),
    [snapshots, currentStep],
  );

  const nodeList = Array.from(nodes.values());

  if (nodeList.length === 0) {
    return (
      <div
        role="img"
        aria-label="Empty Recursion Tree"
        className="w-full h-full flex items-center justify-center p-4 text-muted text-[12px] font-mono"
      >
        Run a recursive or multi-function algorithm to see the call tree.
      </div>
    );
  }

  return (
    <ZoomableSvg label={`Recursion tree with ${nodeList.length} function calls`}>
      <div className="relative shrink-0" style={{ width: canvasW, height: canvasH }}>
        <svg
          viewBox={`0 0 ${canvasW} ${canvasH}`}
          width={canvasW}
          height={canvasH}
          className="block overflow-visible"
        >
          {/* Curved parent -> child call edges */}
          {nodeList.map((node) => {
            if (!node.parentId) return null;
            const src = positions.get(node.parentId);
            const tgt = positions.get(node.id);
            if (!src || !tgt) return null;

            const isActiveEdge = activeSet.has(node.id) && activeSet.has(node.parentId);
            const x1 = src.x;
            const y1 = src.y + NODE_H / 2;
            const x2 = tgt.x;
            const y2 = tgt.y - NODE_H / 2;
            const midY = (y1 + y2) / 2;

            return (
              <path
                key={`edge-${node.parentId}-${node.id}`}
                d={`M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`}
                fill="none"
                stroke={isActiveEdge ? "var(--accent)" : "var(--border-2)"}
                strokeWidth={isActiveEdge ? 2.2 : 1.4}
                strokeOpacity={isActiveEdge ? 1 : 0.65}
              />
            );
          })}

          {/* Call nodes */}
          {nodeList.map((node) => {
            const pos = positions.get(node.id);
            if (!pos) return null;

            const isCurrent = node.id === currentActiveId;
            const isOnStack = activeSet.has(node.id);
            const isDone = node.exitStep !== null;

            const fill = isCurrent
              ? "color-mix(in srgb, var(--accent) 18%, var(--surface))"
              : isDone
                ? "color-mix(in srgb, var(--success) 10%, var(--surface))"
                : "var(--surface)";
            const stroke = isCurrent
              ? "var(--accent)"
              : isOnStack
                ? "var(--accent-2)"
                : isDone
                  ? "var(--success)"
                  : "var(--border-2)";

            const label = node.argsLabel ? `${node.name}(${node.argsLabel})` : `${node.name}()`;
            const truncated = label.length > 15 ? `${label.slice(0, 14)}…` : label;

            return (
              <motion.g
                key={node.id}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.14 }}
              >
                <title>
                  {label}
                  {node.returnValue ? ` → ${node.returnValue}` : isCurrent ? " (active)" : ""}
                </title>
                <rect
                  x={pos.x - NODE_W / 2}
                  y={pos.y - NODE_H / 2}
                  width={NODE_W}
                  height={NODE_H}
                  rx={8}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isCurrent ? 2 : 1.25}
                />
                <text
                  x={pos.x}
                  y={pos.y + (node.returnValue ? -2 : 4)}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight={isCurrent ? "700" : "600"}
                  fontFamily="var(--font-mono)"
                  fill={isCurrent ? "var(--accent)" : "var(--text)"}
                >
                  {truncated}
                </text>
                {node.returnValue && (
                  <text
                    x={pos.x}
                    y={pos.y + 13}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                    fill="var(--success)"
                  >
                    → {node.returnValue.slice(0, 12)}
                  </text>
                )}
              </motion.g>
            );
          })}
        </svg>
      </div>
    </ZoomableSvg>
  );
}
