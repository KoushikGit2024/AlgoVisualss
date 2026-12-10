import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { DynamicPrimitive } from "./DynamicPrimitive";
import { safeStringify } from "./visualizerUtils";
import { cn } from "../../lib/utils";

interface MapProps {
  entries: [unknown, unknown][];
}

export default function Map({ entries = [] }: MapProps) {
  const prefersReducedMotion = useReducedMotion();
  const prevEntriesRef = useRef<globalThis.Map<string, string>>(new globalThis.Map());

  const currentMap = new globalThis.Map<string, string>();
  const rowStates = entries.map(([k, v], i) => {
    const kStr = safeStringify(k);
    const vStr = safeStringify(v);
    currentMap.set(kStr, vStr);
    const prevVal = prevEntriesRef.current.get(kStr);
    const status: "new" | "updated" | "unchanged" =
      prevVal === undefined ? "new" : prevVal !== vStr ? "updated" : "unchanged";
    return { k, v, keyId: `${kStr}::${i}`, status };
  });

  useEffect(() => {
    prevEntriesRef.current = currentMap;
  });

  if (!entries || entries.length === 0) {
    return (
      <div
        role="img"
        aria-label="Empty Map"
        className="flex items-center justify-center p-2 text-muted text-[12px] font-mono opacity-70"
      >
        Empty Map {"{}"}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Map with ${entries.length} entries`}
      className="flex flex-col gap-1 w-max min-w-[200px] p-1"
    >
      <div className="flex items-center justify-between gap-4 px-1 font-mono text-[11px] text-muted">
        <span>key → value</span>
        <span className="px-1.5 py-0.5 rounded bg-surface-2 border border-border text-text shrink-0">
          size: {entries.length}
        </span>
      </div>

      <div className="flex flex-col gap-1 w-max min-w-full">
        <AnimatePresence mode="popLayout">
          {rowStates.map(({ k, v, keyId, status }) => (
            <motion.div
              key={keyId}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: 8 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "flex items-start gap-1.5 p-1 bg-surface rounded border shadow-sm transition-colors w-max min-w-full",
                status === "new"
                  ? "border-success bg-success/10"
                  : status === "updated"
                    ? "border-accent bg-accent/10"
                    : "border-border",
              )}
            >
              {/* Key Node */}
              <div className="shrink-0 flex justify-end pt-0.5">
                <span className="px-2 py-0.5 bg-accent/15 text-accent font-bold font-mono text-[12px] rounded shrink-0 border border-accent/30 inline-flex items-center whitespace-nowrap">
                  <DynamicPrimitive value={k} />
                </span>
              </div>

              {/* Arrow */}
              <div className="shrink-0 flex items-center justify-center pt-1.5">
                <ArrowRight size={13} className="text-muted opacity-60" />
              </div>

              {/* Value Node */}
              <div className="flex-1 min-w-max flex justify-start">
                <span className="px-2 py-0.5 bg-success/15 text-success font-bold font-mono text-[12px] rounded shrink-0 border border-success/30 inline-flex items-center w-max">
                  <DynamicPrimitive value={v} />
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
