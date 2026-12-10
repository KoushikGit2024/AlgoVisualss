/**
 * Lexicographic & min/max-heap comparator helper for std::priority_queue.
 * Handles primitives, strings, pairs/tuples (represented as JS arrays),
 * and detects std::greater<...> template comparators.
 */

export function compareHeapValues(a: any, b: any): number {
  if (a === b) return 0;
  if (a === null || a === undefined) return -1;
  if (b === null || b === undefined) return 1;

  if (Array.isArray(a) && Array.isArray(b)) {
    const len = Math.min(a.length, b.length);
    for (let i = 0; i < len; i++) {
      const diff = compareHeapValues(a[i], b[i]);
      if (diff !== 0) return diff;
    }
    return a.length - b.length;
  }

  if (typeof a === "string" && typeof b === "string") {
    return a < b ? -1 : a > b ? 1 : 0;
  }

  if (typeof a === "number" && typeof b === "number") {
    return a - b;
  }

  if (typeof a === "boolean" && typeof b === "boolean") {
    return (a ? 1 : 0) - (b ? 1 : 0);
  }

  // Fallback for structs with first/second or numeric coercion
  if (typeof a === "object" && typeof b === "object") {
    if ("first" in a && "first" in b) {
      const f = compareHeapValues(a.first, b.first);
      if (f !== 0) return f;
      if ("second" in a && "second" in b) {
        return compareHeapValues(a.second, b.second);
      }
    }
  }

  const numA = Number(a);
  const numB = Number(b);
  if (!Number.isNaN(numA) && !Number.isNaN(numB)) {
    return numA - numB;
  }
  return String(a).localeCompare(String(b));
}

export function isMinHeapType(typeStr: string): boolean {
  const lower = typeStr.toLowerCase();
  return lower.includes("greater<") || lower.includes("greater <") || lower.includes("min_heap");
}

/**
 * Returns a comparator `(a, b) => number` where `< 0` means `a` has higher priority
 * (should sit closer to the root of the binary heap).
 */
export function buildHeapComparator(typeStr: string): (a: any, b: any) => number {
  const isMin = isMinHeapType(typeStr);
  return isMin
    ? (a: any, b: any) => compareHeapValues(a, b)
    : (a: any, b: any) => compareHeapValues(b, a);
}
