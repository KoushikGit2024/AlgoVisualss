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

export interface PointerStyle {
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  arrowColor: string;
}

const POINTER_PALETTE: readonly PointerStyle[] = [
  // Indigo (8.5:1 text contrast)
  { badgeBg: "#4338ca", badgeText: "#ffffff", badgeBorder: "#818cf8", arrowColor: "#6366f1" },
  // Rose (6.5:1 text contrast)
  { badgeBg: "#be123c", badgeText: "#ffffff", badgeBorder: "#fb7185", arrowColor: "#f43f5e" },
  // Emerald (5.5:1 text contrast)
  { badgeBg: "#047857", badgeText: "#ffffff", badgeBorder: "#34d399", arrowColor: "#10b981" },
  // Violet (7.6:1 text contrast)
  { badgeBg: "#6d28d9", badgeText: "#ffffff", badgeBorder: "#a78bfa", arrowColor: "#8b5cf6" },
  // Sky (5.9:1 text contrast)
  { badgeBg: "#0369a1", badgeText: "#ffffff", badgeBorder: "#38bdf8", arrowColor: "#0ea5e9" },
  // Amber (5.0:1 text contrast)
  { badgeBg: "#b45309", badgeText: "#ffffff", badgeBorder: "#fbbf24", arrowColor: "#f59e0b" },
];

const SEMANTIC_POINTER_SLOT: Record<string, number> = {
  left: 0,
  l: 0,
  start: 0,
  low: 0,
  head: 0,
  root: 0,
  i: 0,
  right: 1,
  r: 1,
  end: 1,
  high: 1,
  tail: 1,
  j: 1,
  mid: 2,
  m: 2,
  curr: 2,
  cur: 2,
  current: 2,
  k: 2,
  slow: 3,
  prev: 3,
  parent: 3,
  p: 3,
  u: 3,
  fast: 4,
  next: 4,
  node: 4,
  v: 4,
  top: 4,
  front: 4,
  pivot: 5,
  rear: 5,
  back: 5,
  target: 5,
  min: 5,
  max: 5,
};

/**
 * Returns a deterministic, WCAG-AA/AAA high-contrast color scheme for a pointer badge
 * that remains crisp and distinguishable across all light and dark themes.
 */
export function getPointerStyle(name: string): PointerStyle {
  const clean = name.trim().toLowerCase();
  if (clean in SEMANTIC_POINTER_SLOT) {
    return POINTER_PALETTE[SEMANTIC_POINTER_SLOT[clean]];
  }
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) >>> 0;
  }
  return POINTER_PALETTE[hash % POINTER_PALETTE.length];
}
