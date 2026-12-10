import { safeStringify } from "../../dataStructures/visualizerUtils";
import { type VarMap, deepUnwrap } from "./coreUtils";

export function collectGraphPointers(
  keys: string[],
  vars: VarMap,
  targetName: string,
  pointerContext: Record<string, string[]>,
): { pointers: { name: string; nodeId: string }[]; usedKeys: string[] } {
  const pointerPatterns = ["node", "curr", "u", "v"];
  const pointers: { name: string; nodeId: string }[] = [];
  const usedKeys: string[] = [];

  for (const key of keys) {
    const lower = key.toLowerCase();

    // Explicit naming convention override (e.g., graph_u)
    const isExplicitlyBound =
      lower.startsWith(`${targetName.toLowerCase()}_`) ||
      lower.endsWith(`_${targetName.toLowerCase()}`);

    // Contextual binding (via history tracker)
    const isContextuallyBound = pointerContext[key]?.includes(targetName);

    const isMatch =
      isExplicitlyBound ||
      isContextuallyBound ||
      pointerPatterns.some(
        (p) =>
          lower === p ||
          lower.startsWith(`ptr_${p}`) ||
          lower.startsWith(`${p}_`) ||
          lower.endsWith(`_${p}`),
      );

    // If it's contextually bound to another structure, DO NOT broadcast it here.
    const isBoundElsewhere =
      pointerContext[key] &&
      !pointerContext[key].includes(targetName) &&
      pointerContext[key].length > 0;

    if (isMatch && !isBoundElsewhere) {
      const val = vars[key]?.value;
      if (typeof val === "number" || typeof val === "string") {
        pointers.push({ name: key, nodeId: String(val) });
        usedKeys.push(key);
      }
    }
  }
  return { pointers, usedKeys };
}

export function collectIndexPointers(
  keys: string[],
  vars: VarMap,
  targetName: string,
  pointerContext: Record<string, string[]>,
  patterns: string[] = [],
  targetArray?: any[],
): { pointers: { name: string; index: number }[]; usedKeys: string[] } {
  const pointers: { name: string; index: number }[] = [];
  const usedKeys: string[] = [];

  // Build refId -> array index map so object pointers (e.g. `Employee *emp` pointing into
  // `vector<Employee*> employees`) attach cleanly as pointer badges on the matching cell.
  const refToIndex = new Map<string, number>();
  if (Array.isArray(targetArray)) {
    targetArray.forEach((elem, idx) => {
      const unwrapped = deepUnwrap(elem);
      if (unwrapped && typeof unwrapped === "object") {
        const rid = unwrapped.__original_ref_id ?? unwrapped.__circular_ref;
        if (rid !== undefined && !refToIndex.has(String(rid))) {
          refToIndex.set(String(rid), idx);
        }
      }
    });
  }

  for (const key of keys) {
    if (key === targetName) continue;
    const lower = key.toLowerCase();

    // 1. Direct object-reference match into vector<T*> / T*[] (e.g., `emp` -> `employees[0]`)
    if (refToIndex.size > 0) {
      const rawVal = deepUnwrap(vars[key]?.value);
      if (rawVal && typeof rawVal === "object" && !Array.isArray(rawVal)) {
        const ptrRefId = rawVal.__circular_ref ?? rawVal.__original_ref_id;
        if (ptrRefId !== undefined && refToIndex.has(String(ptrRefId))) {
          pointers.push({ name: key, index: refToIndex.get(String(ptrRefId))! });
          usedKeys.push(key);
          continue;
        }
      }
    }

    const isExplicitlyBound =
      lower.startsWith(`${targetName.toLowerCase()}_`) ||
      lower.endsWith(`_${targetName.toLowerCase()}`);
    const isContextuallyBound = pointerContext[key]?.includes(targetName);

    const isMatch =
      isExplicitlyBound ||
      isContextuallyBound ||
      patterns.some(
        (p) =>
          lower === p ||
          lower.startsWith(`ptr_${p}`) ||
          lower.startsWith(`${p}_`) ||
          lower.endsWith(`_${p}`),
      );

    const isBoundElsewhere =
      pointerContext[key] &&
      !pointerContext[key].includes(targetName) &&
      pointerContext[key].length > 0;

    if (isMatch && !isBoundElsewhere) {
      const val = vars[key]?.value;
      if (typeof val === "number") {
        pointers.push({ name: key, index: val });
        usedKeys.push(key);
      }
    }
  }
  return { pointers, usedKeys };
}

export function collectNodePointers(
  keys: string[],
  vars: VarMap,
  targetName: string,
  pointerContext: Record<string, string[]>,
  patterns: string[],
  nodeArray?: any[],
): { pointers: { name: string; nodeId: string }[]; usedKeys: string[] } {
  const pointers: { name: string; nodeId: string }[] = [];
  const usedKeys: string[] = [];

  for (const key of keys) {
    const lower = key.toLowerCase();
    const isExplicitlyBound =
      lower.startsWith(`${targetName.toLowerCase()}_`) ||
      lower.endsWith(`_${targetName.toLowerCase()}`);
    const isContextuallyBound = pointerContext[key]?.includes(targetName);

    const isNameMatch =
      isExplicitlyBound ||
      isContextuallyBound ||
      patterns.length === 0 ||
      patterns.some((p) => lower === p || lower.endsWith(`_${p}`) || lower.startsWith(`ptr_${p}`));

    const isBoundElsewhere =
      pointerContext[key] &&
      !pointerContext[key].includes(targetName) &&
      pointerContext[key].length > 0;

    let val = vars[key]?.value;
    if (val !== undefined && val !== null && !isBoundElsewhere) {
      val = deepUnwrap(val);

      if (typeof val === "object" && nodeArray) {
        const targetRefId =
          val.__circular_ref !== undefined ? val.__circular_ref : val.__original_ref_id;

        let match: any;
        if (targetRefId !== undefined) {
          match = nodeArray.find((n: any) => n.__raw && n.__raw.__original_ref_id === targetRefId);
        } else {
          match = nodeArray.find((n: any) => n.__raw === val);
          if (!match) {
            const valStr = safeStringify(val);
            const matches = nodeArray.filter((n: any) => safeStringify(n.__raw) === valStr);
            if (matches.length === 1) {
              match = matches[0];
            }
          }
        }

        if (match) {
          pointers.push({ name: key, nodeId: String(match.id) });
          usedKeys.push(key);
          continue;
        }
      }

      if (isNameMatch && (typeof val === "string" || typeof val === "number")) {
        pointers.push({ name: key, nodeId: String(val) });
        usedKeys.push(key);
      }
    }
  }
  return { pointers, usedKeys };
}
