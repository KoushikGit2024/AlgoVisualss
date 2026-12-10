import React, { useState, useEffect } from "react";
import { ChevronRight, X, ArrowUpLeft } from "lucide-react";
import { cn } from "../../../lib/utils";
import { deepUnwrap } from "../detectors/coreUtils";

interface InspectorFrame {
  label: string;
  value: any;
}

/**
 * Produces a concise, 1-level-only summary for any runtime value.
 * Never dumps nested subtrees or internal `__*` engine fields.
 */
export function formatShallowSummary(raw: any): string {
  const v = deepUnwrap(raw);
  if (v === null) return "null";
  if (v === undefined) return "undefined";
  if (typeof v === "boolean" || typeof v === "number") return String(v);
  if (typeof v === "string") return v.length > 28 ? `"${v.slice(0, 27)}…"` : `"${v}"`;

  if (Array.isArray(v)) {
    if (v.length === 0) return "[]";
    const previewItems = v.slice(0, 4).map((item) => {
      const u = deepUnwrap(item);
      if (u === null) return "null";
      if (typeof u === "object") {
        const t = u.__type || (Array.isArray(u) ? `[${u.length}]` : "obj");
        const primary = u.val ?? u.value ?? u.data ?? u.name ?? u.id;
        return primary !== undefined && typeof primary !== "object"
          ? `${t}(${String(primary)})`
          : t;
      }
      return String(u);
    });
    const suffix = v.length > 4 ? `, …` : "";
    return `[${v.length}] ${previewItems.join(", ")}${suffix}`;
  }

  if (typeof v === "object") {
    if (v.__type === "map" && Array.isArray(v.entries)) {
      const preview = v.entries
        .slice(0, 3)
        .map(
          ([k, val]: [any, any]) => `${String(k)}→${typeof val === "object" ? "…" : String(val)}`,
        )
        .join(", ");
      return `Map(${v.entries.length})${preview ? ` { ${preview}${v.entries.length > 3 ? ", …" : ""} }` : ""}`;
    }
    if (v.__type === "set" && Array.isArray(v.values)) {
      const preview = v.values.slice(0, 4).map(String).join(", ");
      return `Set(${v.values.length})${preview ? ` { ${preview}${v.values.length > 4 ? ", …" : ""} }` : ""}`;
    }

    const typeName = v.__type && v.__type !== "object" ? String(v.__type) : "";
    const entries = Object.entries(v).filter(([k]) => !k.startsWith("__"));

    // Tree / LinkedList node compact format: `TreeNode(10) · left→5, right→15`
    const primaryKey = ["val", "value", "data"].find((k) => k in v && typeof v[k] !== "object");
    const hasLinkField = "left" in v || "right" in v || "next" in v;
    if (primaryKey && hasLinkField) {
      const links: string[] = [];
      for (const lk of ["left", "right", "next", "prev"]) {
        if (!(lk in v)) continue;
        const target = deepUnwrap(v[lk]);
        if (target === null || target === undefined) continue;
        if (typeof target === "object") {
          const tv = target.val ?? target.value ?? target.data;
          links.push(`${lk}→${tv !== undefined && typeof tv !== "object" ? String(tv) : "node"}`);
        }
      }
      const head = `${typeName || "Node"}(${String(v[primaryKey])})`;
      return links.length > 0 ? `${head} · ${links.join(", ")}` : head;
    }

    // General struct/class shallow preview (max 3 scalar fields)
    const parts: string[] = [];
    for (const [k, fv] of entries) {
      if (parts.length >= 3) break;
      const u = deepUnwrap(fv);
      if (u === null) parts.push(`${k}: null`);
      else if (typeof u === "string")
        parts.push(`${k}: "${u.length > 12 ? u.slice(0, 11) + "…" : u}"`);
      else if (typeof u === "number" || typeof u === "boolean") parts.push(`${k}: ${u}`);
      else if (Array.isArray(u)) parts.push(`${k}: [${u.length}]`);
      else if (typeof u === "object") parts.push(`${k}: →${u.__type || "obj"}`);
    }
    const more = entries.length > parts.length ? ", …" : "";
    const body = parts.length > 0 ? `{ ${parts.join(", ")}${more} }` : "{}";
    return typeName ? `${typeName} ${body}` : body;
  }

  return String(v);
}

function getInspectableEntries(raw: any): { key: string; value: any; isExpandable: boolean }[] {
  const v = deepUnwrap(raw);
  if (v === null || v === undefined || typeof v !== "object") return [];

  if (Array.isArray(v)) {
    return v.map((item, idx) => {
      const u = deepUnwrap(item);
      return {
        key: `[${idx}]`,
        value: u,
        isExpandable: u !== null && typeof u === "object",
      };
    });
  }

  if (v.__type === "map" && Array.isArray(v.entries)) {
    return v.entries.map(([k, val]: [any, any]) => {
      const u = deepUnwrap(val);
      return {
        key: String(k),
        value: u,
        isExpandable: u !== null && typeof u === "object",
      };
    });
  }

  if (v.__type === "set" && Array.isArray(v.values)) {
    return v.values.map((val: any, idx: number) => {
      const u = deepUnwrap(val);
      return {
        key: `#${idx}`,
        value: u,
        isExpandable: u !== null && typeof u === "object",
      };
    });
  }

  return Object.entries(v)
    .filter(([k]) => !k.startsWith("__"))
    .map(([k, val]) => {
      const u = deepUnwrap(val);
      return {
        key: k,
        value: u,
        isExpandable: u !== null && typeof u === "object",
      };
    });
}

interface VariableInspectorProps {
  rootName: string;
  rootType: string;
  rootValue: any;
  onClose: () => void;
}

export function VariableInspector({
  rootName,
  rootType,
  rootValue,
  onClose,
}: VariableInspectorProps) {
  const [path, setPath] = useState<InspectorFrame[]>([{ label: rootName, value: rootValue }]);

  // Reset or refresh root when switching variables or stepping simulation
  useEffect(() => {
    setPath([{ label: rootName, value: rootValue }]);
  }, [rootName, rootValue]);

  const current = path[path.length - 1];
  const entries = getInspectableEntries(current?.value);
  const currentType =
    current?.value && typeof current.value === "object" && current.value.__type
      ? String(current.value.__type)
      : path.length === 1
        ? rootType
        : Array.isArray(current?.value)
          ? `array[${current.value.length}]`
          : "object";

  return (
    <div
      role="region"
      aria-label={`Inspector for ${rootName}`}
      className="flex flex-col border-t border-accent/40 bg-surface/95 shadow-inner shrink-0 max-h-[55%] min-h-[110px] overflow-hidden"
    >
      {/* Breadcrumb Bar */}
      <div className="flex items-center justify-between gap-1 px-2 py-1 bg-surface-2 border-b border-border shrink-0">
        <div className="flex items-center gap-0.5 overflow-x-auto styled-scrollbar min-w-0 text-[10px] font-mono">
          {path.length > 1 && (
            <button
              type="button"
              onClick={() => setPath((prev) => prev.slice(0, -1))}
              title="Go up one level"
              aria-label="Go up one level"
              className="p-0.5 mr-0.5 rounded hover:bg-surface-3 text-muted hover:text-text cursor-pointer shrink-0"
            >
              <ArrowUpLeft size={11} />
            </button>
          )}
          {path.map((frame, idx) => {
            const isLast = idx === path.length - 1;
            return (
              <React.Fragment key={`${frame.label}-${idx}`}>
                {idx > 0 && <ChevronRight size={10} className="text-muted/60 shrink-0" />}
                <button
                  type="button"
                  onClick={() => setPath((prev) => prev.slice(0, idx + 1))}
                  className={cn(
                    "px-1 py-0.5 rounded truncate max-w-[110px] cursor-pointer transition-colors",
                    isLast
                      ? "bg-accent/15 text-accent font-bold"
                      : "text-muted hover:text-text hover:bg-surface-3",
                  )}
                >
                  {frame.label}
                </button>
              </React.Fragment>
            );
          })}
          <span className="ml-1.5 text-[8px] uppercase text-accent-2/80 shrink-0">
            {currentType}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          title="Close inspector"
          aria-label="Close inspector"
          className="p-0.5 rounded hover:bg-surface-3 text-muted hover:text-text transition-colors cursor-pointer shrink-0"
        >
          <X size={12} />
        </button>
      </div>

      {/* 1-Level Structured Field Table */}
      <div className="flex-1 overflow-y-auto styled-scrollbar p-1.5">
        {entries.length === 0 ? (
          <div className="text-[10px] font-mono text-muted italic px-1 py-2">
            Empty {currentType}
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-border/40">
            {entries.map((entry) => (
              <div
                key={entry.key}
                className="flex items-center justify-between gap-2 py-1 px-1 text-[10px] font-mono hover:bg-surface-2/60 rounded-sm"
              >
                <span className="text-muted font-semibold shrink-0">{entry.key}</span>
                {entry.isExpandable ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPath((prev) => [...prev, { label: entry.key, value: entry.value }])
                    }
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors cursor-pointer truncate max-w-[70%]"
                    title={`Inspect ${entry.key}`}
                  >
                    <span className="truncate">→ {formatShallowSummary(entry.value)}</span>
                    <ChevronRight size={10} className="shrink-0" />
                  </button>
                ) : (
                  <span
                    className={cn(
                      "truncate max-w-[70%] font-bold",
                      entry.value === null || entry.value === undefined
                        ? "text-muted italic font-normal"
                        : typeof entry.value === "string"
                          ? "text-emerald-400"
                          : typeof entry.value === "boolean"
                            ? "text-purple-400"
                            : "text-accent-3",
                    )}
                    title={String(entry.value)}
                  >
                    {typeof entry.value === "string"
                      ? `"${entry.value}"`
                      : entry.value === null
                        ? "null"
                        : entry.value === undefined
                          ? "undefined"
                          : String(entry.value)}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
