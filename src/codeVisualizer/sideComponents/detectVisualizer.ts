import { type CanvasState, type VarMap, deepUnwrap } from "./detectors/coreUtils";
import { detectGenericGraph, tryDetectAdjacencyGraph } from "./detectors/graphDetector";
import { detectTrees } from "./detectors/treeDetector";
import { detectLinearStructures } from "./detectors/linearDetector";
import { detectArraysAndMaps } from "./detectors/arrayDetector";

// Re-export core types for backward compatibility
export type { CanvasState, VisualizerType } from "./detectors/coreUtils";
export { deepUnwrap } from "./detectors/coreUtils";

const PREFERRED_ROOT_NAMES = new Set([
  "head",
  "root",
  "tree",
  "trie",
  "list",
  "graph",
  "adj",
  "arr",
  "nums",
  "dp",
]);

function getBaseName(id: string): string {
  const dot = id.lastIndexOf(".");
  return (dot >= 0 ? id.slice(dot + 1) : id).toLowerCase();
}

function getStateRefIds(state: CanvasState): Set<string> {
  const ids = new Set<string>();
  const nodes = state.props?.nodes;
  if (Array.isArray(nodes)) {
    for (const n of nodes) {
      const refId = n?.__raw?.__original_ref_id;
      if (typeof refId === "string" && refId.length > 0) {
        ids.add(refId);
      }
    }
  }
  return ids;
}

function getStateIdentityScore(state: CanvasState): number {
  let score = 0;
  const nodes = state.props?.nodes;
  if (Array.isArray(nodes)) score += nodes.length * 100;
  // Prefer non-this. names over raw this.* aliases when sizes are equal
  if (!state.id.startsWith("this.")) score += 20;
  // Prefer canonical owner names (head, root, trie, etc.) over traversal cursors (curr, temp)
  if (PREFERRED_ROOT_NAMES.has(getBaseName(state.id))) score += 10;
  return score;
}

function mergePointers(target: CanvasState, dropped: CanvasState): void {
  const targetPtrs: any[] = Array.isArray(target.props?.pointers) ? target.props.pointers : [];
  const droppedPtrs: any[] = Array.isArray(dropped.props?.pointers) ? dropped.props.pointers : [];
  if (droppedPtrs.length === 0) return;

  const refToTargetNodeId = new Map<string, string>();
  if (Array.isArray(target.props?.nodes)) {
    for (const n of target.props.nodes) {
      if (n?.__raw?.__original_ref_id) {
        refToTargetNodeId.set(n.__raw.__original_ref_id, String(n.id));
      }
    }
  }

  const droppedNodeIdToRef = new Map<string, string>();
  if (Array.isArray(dropped.props?.nodes)) {
    for (const n of dropped.props.nodes) {
      if (n?.__raw?.__original_ref_id) {
        droppedNodeIdToRef.set(String(n.id), n.__raw.__original_ref_id);
      }
    }
  }

  const existingNames = new Set(targetPtrs.map((p: any) => p.name));
  const merged = [...targetPtrs];

  for (const ptr of droppedPtrs) {
    if (!ptr?.name || existingNames.has(ptr.name)) continue;
    // Skip redundant raw `this.field` pointer label if base field is already shown
    if (ptr.name.startsWith("this.") && existingNames.has(ptr.name.slice(5))) continue;
    const ref = droppedNodeIdToRef.get(String(ptr.nodeId));
    const mappedNodeId = ref ? refToTargetNodeId.get(ref) : undefined;
    if (mappedNodeId !== undefined) {
      merged.push({ ...ptr, nodeId: mappedNodeId });
      existingNames.add(ptr.name);
    }
  }

  target.props = { ...target.props, pointers: merged };
}

/**
 * Deduplicates visualizers across Pass 1 (top-level variables) and Pass 2 (struct/class
 * members such as `this.head` / `obj.root`) when two visualizers of the same type point
 * into overlapping object graphs (`__original_ref_id`) or identical container references.
 */
function deduplicateVisualizers(visualizers: CanvasState[], allVars: VarMap): CanvasState[] {
  const dropped = new Set<number>();

  // 1. Node-graph superset deduplication (linkedlist, tree, trie)
  const refSets = visualizers.map((v) => getStateRefIds(v));
  for (let i = 0; i < visualizers.length; i++) {
    if (dropped.has(i)) continue;
    const refA = refSets[i];
    if (refA.size === 0) continue;

    for (let j = i + 1; j < visualizers.length; j++) {
      if (dropped.has(j)) continue;
      if (visualizers[i].type !== visualizers[j].type) continue;
      const refB = refSets[j];
      if (refB.size === 0) continue;

      const aSubsetOfB = Array.from(refA).every((id) => refB.has(id));
      const bSubsetOfA = Array.from(refB).every((id) => refA.has(id));
      if (!aSubsetOfB && !bSubsetOfA) continue;

      let keepIdx: number;
      let dropIdx: number;
      if (aSubsetOfB && !bSubsetOfA) {
        keepIdx = j;
        dropIdx = i;
      } else if (bSubsetOfA && !aSubsetOfB) {
        keepIdx = i;
        dropIdx = j;
      } else {
        // Equal node sets — keep higher-priority canonical owner
        if (getStateIdentityScore(visualizers[i]) >= getStateIdentityScore(visualizers[j])) {
          keepIdx = i;
          dropIdx = j;
        } else {
          keepIdx = j;
          dropIdx = i;
        }
      }

      mergePointers(visualizers[keepIdx], visualizers[dropIdx]);
      dropped.add(dropIdx);
      if (dropIdx === i) break;
    }
  }

  // 2. Direct reference-identity deduplication (e.g., `this.arr` aliasing top-level `arr`)
  const seenObjectByType = new Map<string, Map<object, number>>();
  for (let i = 0; i < visualizers.length; i++) {
    if (dropped.has(i)) continue;
    const state = visualizers[i];
    const rawVal = allVars[state.id]?.value;
    if (!rawVal || typeof rawVal !== "object") continue;

    let typeMap = seenObjectByType.get(state.type);
    if (!typeMap) {
      typeMap = new Map<object, number>();
      seenObjectByType.set(state.type, typeMap);
    }

    const prevIdx = typeMap.get(rawVal);
    if (prevIdx !== undefined && !dropped.has(prevIdx)) {
      if (getStateIdentityScore(visualizers[i]) > getStateIdentityScore(visualizers[prevIdx])) {
        dropped.add(prevIdx);
        typeMap.set(rawVal, i);
      } else {
        dropped.add(i);
      }
    } else {
      typeMap.set(rawVal, i);
    }
  }

  return visualizers.filter((_, idx) => !dropped.has(idx));
}

/**
 * detectVisualizer
 * Orchestrator function that routes the detection logic to specialized detectors.
 */
export function detectVisualizer(
  vars: VarMap,
  currentEvent?: any,
  pointerContext: Record<string, string[]> = {},
): CanvasState[] {
  const visualizers: CanvasState[] = [];
  const consumedKeys = new Set<string>();
  const keys = Object.keys(vars);

  const runPass = (passKeys: string[], passVars: VarMap) => {
    // ── 0. Adjacency-list graph ─────────────────────────────────────────────
    for (const name of passKeys) {
      if (consumedKeys.has(name)) continue;
      const type = passVars[name]?.type ?? "";
      const val = deepUnwrap(passVars[name]?.value);

      if (type.includes("vector") && (name.includes("adj") || name.includes("graph"))) {
        const graphState = tryDetectAdjacencyGraph(
          name,
          val,
          type,
          currentEvent,
          passVars,
          passKeys,
          consumedKeys,
          pointerContext,
        );
        if (graphState) {
          graphState.usedKeys.forEach((k) => consumedKeys.add(k));
          visualizers.push(graphState);
        }
      }
    }

    // ── 1. Generic graph ────────────────────────────────────────────────────
    detectGenericGraph(passKeys, passVars, currentEvent, consumedKeys, pointerContext, visualizers);

    // ── 2 & 3. Tries and Trees ──────────────────────────────────────────────
    detectTrees(passKeys, passVars, currentEvent, consumedKeys, pointerContext, visualizers);

    // ── 5, 6 & 7. Linked Lists, Stacks, Queues ──────────────────────────────
    detectLinearStructures(
      passKeys,
      passVars,
      currentEvent,
      consumedKeys,
      pointerContext,
      visualizers,
    );

    // ── 4, 8-13. Matrices, Arrays, Strings, Bitsets, Fallbacks ─────
    detectArraysAndMaps(
      passKeys,
      passVars,
      currentEvent,
      consumedKeys,
      pointerContext,
      visualizers,
    );
  };

  // Run first pass on top-level variables
  runPass(keys, vars);

  // ── 14. Second Pass for Class/Struct Fields ─────────────────────────────
  // If a top-level object wasn't consumed (like an LRUCache instance or `this`),
  // extract its fields as virtual variables while preserving rawType & container type.
  const secondPassVars: VarMap = { ...vars };
  const secondPassKeys: string[] = [];

  for (const name of keys) {
    if (consumedKeys.has(name)) continue;
    const val = deepUnwrap(vars[name]?.value);

    if (
      val &&
      typeof val === "object" &&
      !Array.isArray(val) &&
      val.__type !== "map" &&
      val.__type !== "set"
    ) {
      for (const [key, propValue] of Object.entries(val)) {
        if (key.startsWith("__")) continue;
        const virtualName = `${name}.${key}`;
        const rawType =
          propValue && typeof propValue === "object" ? (propValue as any).__type : undefined;
        const inferredType =
          typeof rawType === "string" && rawType.length > 0
            ? rawType
            : typeof propValue === "object"
              ? "object"
              : typeof propValue;
        secondPassVars[virtualName] = {
          type: inferredType,
          rawType,
          value: propValue,
          name: virtualName,
        } as any;
        secondPassKeys.push(virtualName);
      }
    }
  }

  if (secondPassKeys.length > 0) {
    runPass(secondPassKeys, secondPassVars);
  }

  return deduplicateVisualizers(visualizers, secondPassVars);
}
