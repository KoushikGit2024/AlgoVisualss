import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "../../lib/utils";

export interface BitsetProps {
  value: number | boolean[] | number[];
}

const Bitset = ({ value }: BitsetProps) => {
  const prefersReducedMotion = useReducedMotion();
  let bits: number[] = [];
  let numericValue: number | null = null;

  if (typeof value === "number") {
    // Unsigned 32-bit safe extraction (fixes signed >>= 1 truncation on values >= 2^31)
    const unsignedVal = value >>> 0;
    numericValue = value;
    let temp = unsignedVal;
    let highestBit = 0;
    while (temp > 0) {
      highestBit++;
      temp >>>= 1;
    }
    const bitCount = Math.max(8, Math.min(32, highestBit > 0 ? Math.ceil(highestBit / 4) * 4 : 8));
    for (let i = 0; i < bitCount; i++) {
      bits.push((unsignedVal >>> i) & 1);
    }
  } else if (Array.isArray(value)) {
    bits = value.map((v) => (v ? 1 : 0));
    if (bits.length <= 32) {
      numericValue = bits.reduce((acc, b, i) => acc + (b ? 2 ** i : 0), 0);
    }
  }

  // Track previous bits to highlight bits that flipped on this step
  const prevBitsRef = useRef<number[]>([]);
  const flippedSet = new Set<number>();
  bits.forEach((b, i) => {
    if (prevBitsRef.current[i] !== undefined && prevBitsRef.current[i] !== b) {
      flippedSet.add(i);
    }
  });
  useEffect(() => {
    prevBitsRef.current = bits;
  });

  const popcount = bits.reduce((s, b) => s + b, 0);
  const displayBits = bits.map((b, i) => ({ bit: b, index: i })).reverse();

  return (
    <div
      role="img"
      aria-label={`Bitset with ${bits.length} bits, ${popcount} set bits${
        numericValue !== null ? `, decimal ${numericValue}` : ""
      }`}
      className="w-max min-w-full relative flex flex-col items-center justify-center p-1 gap-1"
    >
      {/* Metadata Header: Decimal, Hex, Popcount */}
      <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] text-muted">
        {numericValue !== null && (
          <>
            <span className="px-2 py-0.5 rounded bg-surface-2 border border-border">
              dec: <strong className="text-text">{numericValue}</strong>
            </span>
            <span className="px-2 py-0.5 rounded bg-surface-2 border border-border">
              hex:{" "}
              <strong className="text-accent">
                0x{(numericValue >>> 0).toString(16).toUpperCase()}
              </strong>
            </span>
          </>
        )}
        <span className="px-2 py-0.5 rounded bg-surface-2 border border-border">
          set: <strong className="text-success">{popcount}</strong>/{bits.length}
        </span>
      </div>

      {/* Bits grouped in 4-bit nibbles (MSB → LSB) */}
      <div className="flex items-center justify-center gap-1 relative w-max px-2 py-1">
        <AnimatePresence mode="popLayout">
          {displayBits.map(({ bit, index }) => {
            const isActive = bit === 1;
            const isFlipped = flippedSet.has(index);
            const nibbleBreak = index > 0 && index % 4 === 0;

            const bgClass = isFlipped
              ? "bg-success/25"
              : isActive
                ? "bg-ds-bitset/20"
                : "bg-surface-2";
            const borderClass = isFlipped
              ? "border-success ring-1 ring-success/50"
              : isActive
                ? "border-ds-bitset"
                : "border-border/60";
            const textClass = isFlipped
              ? "text-success text-[15px]"
              : isActive
                ? "text-ds-bitset text-[15px]"
                : "text-muted/50 text-[13px]";

            return (
              <motion.div
                key={`bit-${index}`}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("flex flex-col items-center gap-1", nibbleBreak && "mr-2.5")}
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: isFlipped ? 1.15 : isActive ? 1.05 : 1 }
                  }
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={cn(
                    `w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center font-mono font-bold rounded border transition-colors duration-200 ${bgClass} ${borderClass} ${textClass}`,
                  )}
                >
                  {bit}
                </motion.div>
                <span className="text-[10px] text-muted/70 font-mono">{index}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Bitset;
