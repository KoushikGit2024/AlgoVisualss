import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { DynamicPrimitive } from "./DynamicPrimitive";
import { safeStringify } from "./visualizerUtils";
import { cn } from "../../lib/utils";

interface SetProps {
  values: unknown[];
}

export default function Set({ values = [] }: SetProps) {
  const prefersReducedMotion = useReducedMotion();
  const prevSetRef = useRef<globalThis.Set<string>>(new globalThis.Set());

  const currentKeys = new globalThis.Set<string>();
  const items = values.map((v, i) => {
    const keyStr = safeStringify(v);
    currentKeys.add(keyStr);
    const isNew = prevSetRef.current.size > 0 && !prevSetRef.current.has(keyStr);
    return { v, keyId: `${keyStr}::${i}`, isNew };
  });

  useEffect(() => {
    prevSetRef.current = currentKeys;
  });

  if (!values || values.length === 0) {
    return (
      <div
        role="img"
        aria-label="Empty Set"
        className="w-full flex items-center justify-center p-2"
      >
        <span className="text-muted/70 text-[12px] font-mono border border-dashed border-border rounded px-4 py-2">
          Set {"{}"}
        </span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Set with ${values.length} elements`}
      className="w-max min-w-full relative flex flex-col items-center justify-center p-1 gap-1"
    >
      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-2 border border-border text-muted">
        size: <strong className="text-text">{values.length}</strong>
      </span>

      <div className="flex items-center justify-center relative w-max px-2 py-1.5">
        <span className="text-muted/50 text-3xl font-mono font-light mr-3 mt-0.5">{"{"}</span>

        <div className="flex items-center gap-2.5">
          <AnimatePresence mode="popLayout">
            {items.map(({ v, keyId, isNew }) => (
              <motion.div
                key={keyId}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85, y: 5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "flex items-center justify-center px-3.5 py-2 bg-surface rounded-md border shadow-sm transition-colors",
                  isNew
                    ? "border-success bg-success/15"
                    : "border-border hover:border-accent/50 hover:bg-accent/5",
                )}
              >
                <span className="text-text font-bold font-mono text-[12px] flex items-center shrink-0">
                  <DynamicPrimitive value={v} />
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <span className="text-muted/50 text-3xl font-mono font-light ml-3 mt-0.5">{"}"}</span>
      </div>
    </div>
  );
}
