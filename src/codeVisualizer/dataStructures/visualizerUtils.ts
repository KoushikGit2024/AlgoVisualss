/**
 * Shared utilities for AlgoVisualss data-structure visualizers.
 * - safeStringify: circular-reference-safe serializer (prevents TypeError crashes on self-referential structs)
 * - getPointerRanges: unified two-pointer range detection across 1D arrays, sort bars, and strings
 */

const LINK_KEYS = new Set(["left", "right", "next", "prev", "parent", "children"]);
const PRIMARY_ID_KEYS = ["id", "rollNo", "roll", "key", "code"];
const PRIMARY_NAME_KEYS = ["name", "title", "label", "val", "value", "data"];

/**
 * Produces a concise, human-readable label for a primitive, struct, or node pointer
 * without ever dumping nested JSON or recursive subtrees.
 */
export function formatCompactLabel(val: unknown, maxLen: number = 22): string {
  if (val === null || val === undefined) return "Φ";
  if (typeof val !== "object") {
    const s = String(val);
    return s.length > maxLen ? `${s.slice(0, maxLen - 1)}…` : s;
  }
  if (Array.isArray(val)) {
    const preview = val
      .slice(0, 3)
      .map((v) => formatCompactLabel(v, 8))
      .join(", ");
    const s = `[${preview}${val.length > 3 ? ", …" : ""}]`;
    return s.length > maxLen ? `${s.slice(0, maxLen - 1)}…` : s;
  }

  let obj = val as Record<string, any>;
  // Unwrap TreeNode / ListNode wrapper objects to their payload value
  const keys = Object.keys(obj).filter((k) => !k.startsWith("__"));
  const hasLinks = keys.some((k) => LINK_KEYS.has(k));
  if (hasLinks) {
    const payloadKey = ["value", "val", "data"].find((k) => k in obj && obj[k] !== undefined);
    if (payloadKey !== undefined) {
      return formatCompactLabel(obj[payloadKey], maxLen);
    }
  }

  const nonLinkKeys = keys.filter((k) => !LINK_KEYS.has(k));
  const idKey = PRIMARY_ID_KEYS.find((k) => nonLinkKeys.includes(k) && typeof obj[k] !== "object");
  const nameKey = PRIMARY_NAME_KEYS.find(
    (k) => nonLinkKeys.includes(k) && k !== idKey && typeof obj[k] !== "object",
  );

  let label = "";
  if (idKey && nameKey) {
    label = `${obj[idKey]} · ${obj[nameKey]}`;
  } else if (nameKey) {
    label = String(obj[nameKey]);
  } else if (idKey) {
    label = String(obj[idKey]);
  } else {
    const prims = nonLinkKeys
      .filter((k) => obj[k] !== null && typeof obj[k] !== "object")
      .slice(0, 2)
      .map((k) => String(obj[k]));
    label = prims.length > 0 ? prims.join(" · ") : obj.__type ? String(obj.__type) : "{…}";
  }

  return label.length > maxLen ? `${label.slice(0, maxLen - 1)}…` : label;
}

/**
 * Produces a 1-level readable tooltip string for struct/node objects (no recursive dumps).
 */
export function formatShallowTooltip(val: unknown): string {
  if (val === null || val === undefined) return "null";
  if (typeof val !== "object") return String(val);
  let obj = val as Record<string, any>;
  const keys = Object.keys(obj).filter((k) => !k.startsWith("__"));
  if (keys.some((k) => LINK_KEYS.has(k))) {
    const payloadKey = ["value", "val", "data"].find((k) => k in obj && obj[k] !== undefined);
    if (
      payloadKey !== undefined &&
      typeof obj[payloadKey] === "object" &&
      obj[payloadKey] !== null
    ) {
      obj = obj[payloadKey];
    }
  }
  const fields = Object.keys(obj)
    .filter((k) => !k.startsWith("__") && !LINK_KEYS.has(k))
    .map((k) => {
      const v = obj[k];
      if (v && typeof v === "object") return `${k}: ${formatCompactLabel(v, 24)}`;
      return `${k}: ${String(v)}`;
    });
  return fields.join(" | ");
}

export function safeStringify(val: unknown): string {
  if (val === null) return "null";
  if (val === undefined) return "undefined";
  if (typeof val !== "object") return String(val);

  const seen = new WeakSet<object>();
  try {
    return JSON.stringify(val, (_key, value) => {
      if (typeof value === "object" && value !== null) {
        if (seen.has(value)) return "[Circular]";
        seen.add(value);
      }
      return value;
    });
  } catch {
    return String(val);
  }
}

export const RANGE_POINTER_PAIRS: readonly [string, string][] = [
  ["left", "right"],
  ["l", "r"],
  ["start", "end"],
  ["low", "high"],
  ["first", "last"],
];

export function getPointerRanges(
  pointers: { name: string; index: number }[] = [],
  existingRanges: [number, number][] = [],
): [number, number][] {
  const effectiveRanges: [number, number][] = [...existingRanges];

  if (!pointers || pointers.length === 0) return effectiveRanges;

  for (const [startName, endName] of RANGE_POINTER_PAIRS) {
    const startPtrs = pointers.filter((p) => {
      const lower = p.name.toLowerCase();
      return lower === startName || lower.endsWith(`_${startName}`);
    });
    const endPtrs = pointers.filter((p) => {
      const lower = p.name.toLowerCase();
      return lower === endName || lower.endsWith(`_${endName}`);
    });

    for (const start of startPtrs) {
      for (const end of endPtrs) {
        if (start.index <= end.index) {
          effectiveRanges.push([start.index, end.index]);
        }
      }
    }
  }

  return effectiveRanges;
}
