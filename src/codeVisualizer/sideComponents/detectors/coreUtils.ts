export type VisualizerType =
  | "graph"
  | "matrix"
  | "array"
  | "linkedlist"
  | "queue"
  | "stack"
  | "tree"
  | "trie"
  | "map"
  | "set"
  | "string"
  | "bitset"
  | "none"
  | "sortbars";

export interface CanvasState {
  id: string;
  type: VisualizerType;
  props: Record<string, any>;
  usedKeys: string[];
}

export interface VarEntry {
  name: string;
  rawType?: string;
  type: string;
  value: any;
}

export type VarMap = Record<string, VarEntry>;

// ─── DEEP UNWRAP ────────────────────────────────────────────────────────────
export function deepUnwrap(val: any): any {
  if (val === null || val === undefined) return val;

  if (typeof val === "object" && !Array.isArray(val) && "__ref" in val && "__resolved" in val) {
    return deepUnwrap(val.__resolved);
  }

  // Unwrap MockContainer → its .data array
  if (typeof val === "object" && !Array.isArray(val) && "data" in val && Array.isArray(val.data)) {
    return deepUnwrap(val.data);
  }

  // Recursively unwrap array elements
  if (Array.isArray(val)) {
    return val.map(deepUnwrap);
  }

  return val;
}

// ─── SHAPE VALIDATORS ───────────────────────────────────────────────────────
export function isFlatArray(val: any): val is (number | string | boolean)[] {
  if (!Array.isArray(val) || val.length === 0) return false;
  return val.every((v) => typeof v === "number" || typeof v === "string" || typeof v === "boolean");
}

export function is2DArray(val: any): val is any[][] {
  if (!Array.isArray(val) || val.length === 0) return false;
  return val.some((row) => Array.isArray(row) || typeof row === "string");
}

export function matchesPrefix(name: string, prefixes: string[]): boolean {
  const lower = name.toLowerCase();
  return prefixes.some((p) => lower.startsWith(p));
}

export const extractEventIndices = (
  currentEvent: any,
  targetName: string,
  is2D = false,
  containerLength = 0,
) => {
  const reads: any[] = [];
  const writes: any[] = [];
  const compares: any[] = [];
  const swaps: any[] = [];

  const evType = currentEvent?.type;
  if (!evType) return { reads, writes, compares, swaps };

  // Collect candidate target strings from payload.targets (COMPARE / SWAP) or payload.variable (READ / ASSIGNMENT)
  const rawTargets: string[] = [];
  if (Array.isArray(currentEvent?.payload?.targets)) {
    for (const t of currentEvent.payload.targets) {
      if (typeof t === "string" && t.length > 0) rawTargets.push(t);
    }
  } else if (currentEvent?.payload?.variable) {
    rawTargets.push(String(currentEvent.payload.variable));
  }

  // Match either the full targetName (e.g. "this.arr" or "arr") or its stripped base name
  const candidates = new Set<string>([targetName]);
  if (targetName.startsWith("this.")) candidates.add(targetName.slice(5));
  const escapedAlternation = Array.from(candidates)
    .map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");

  const re1D = new RegExp(`^(?:${escapedAlternation})\\[(\\d+)\\]$`);
  const re2D = new RegExp(`^(?:${escapedAlternation})\\[(\\d+)\\]\\[(\\d+)\\]$`);
  const reMember = new RegExp(`^(?:${escapedAlternation})\\.(top|front|back)$`);

  const pushUnique = (list: any[], item: any) => {
    if (typeof item === "number") {
      if (!list.includes(item)) list.push(item);
    } else if (!list.some((x) => x.row === item.row && x.col === item.col)) {
      list.push(item);
    }
  };

  for (const raw of rawTargets) {
    if (!is2D) {
      const m1 = raw.match(re1D);
      if (m1) {
        const idx = parseInt(m1[1], 10);
        if (evType === "READ") pushUnique(reads, idx);
        else if (evType === "ASSIGNMENT" || evType === "ASSIGN") pushUnique(writes, idx);
        else if (evType === "COMPARE") pushUnique(compares, idx);
        else if (evType === "SWAP") pushUnique(swaps, idx);
        continue;
      }
      const mMem = raw.match(reMember);
      if (mMem && containerLength > 0) {
        const idx = mMem[1] === "front" ? 0 : containerLength - 1;
        if (evType === "COMPARE") pushUnique(compares, idx);
        else if (evType === "SWAP") pushUnique(swaps, idx);
        else if (evType === "READ") pushUnique(reads, idx);
      }
    } else {
      const m2 = raw.match(re2D);
      if (m2) {
        const coord = { row: parseInt(m2[1], 10), col: parseInt(m2[2], 10) };
        if (evType === "READ") pushUnique(reads, coord);
        else if (evType === "ASSIGNMENT" || evType === "ASSIGN") pushUnique(writes, coord);
        else if (evType === "COMPARE") pushUnique(compares, coord);
        else if (evType === "SWAP") pushUnique(swaps, coord);
      }
    }
  }

  return { reads, writes, compares, swaps };
};

/**
 * Extracts node IDs involved in COMPARE or SWAP events (e.g., `curr->val < target` or
 * `swap(a->val, b->val)`) by matching operand object names against active node pointers.
 */
export const extractEventNodeIds = (
  currentEvent: any,
  pointers: { name: string; nodeId: string }[],
): { compareNodes: string[]; swapNodes: string[] } => {
  const compareNodes: string[] = [];
  const swapNodes: string[] = [];

  const evType = currentEvent?.type;
  if (evType !== "COMPARE" && evType !== "SWAP") return { compareNodes, swapNodes };
  if (!Array.isArray(currentEvent?.payload?.targets) || pointers.length === 0) {
    return { compareNodes, swapNodes };
  }

  const ptrMap = new Map<string, string>();
  for (const p of pointers) {
    if (!p?.name || p.nodeId === undefined) continue;
    ptrMap.set(p.name, String(p.nodeId));
    if (p.name.startsWith("this.")) ptrMap.set(p.name.slice(5), String(p.nodeId));
  }

  const targetBucket = evType === "COMPARE" ? compareNodes : swapNodes;

  for (const raw of currentEvent.payload.targets) {
    if (typeof raw !== "string") continue;
    // Match `curr.val` -> `curr`, `u` -> `u`, or `dist[u]` -> `u`
    const dotIdx = raw.indexOf(".");
    const base = dotIdx > 0 ? raw.slice(0, dotIdx) : raw;
    const nodeId = ptrMap.get(base);
    if (nodeId !== undefined && !targetBucket.includes(nodeId)) {
      targetBucket.push(nodeId);
    }
  }

  return { compareNodes, swapNodes };
};
