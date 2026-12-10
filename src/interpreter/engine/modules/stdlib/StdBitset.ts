/**
 * StdBitset: Factory and bitwise/extended operations for std::bitset<N>.
 * Integrates with BitsetMethods.ts and BinaryEvaluator.ts.
 */

export interface CppBitset {
  __type: "bitset";
  data: string;
}

export function isBitset(val: unknown): val is CppBitset {
  return Boolean(
    val &&
    typeof val === "object" &&
    (val as any).__type === "bitset" &&
    typeof (val as any).data === "string",
  );
}

export function createBitset(width: number, init?: number | string): CppBitset {
  const n = Math.max(1, Math.min(256, Math.floor(width || 8)));
  let bits = "0".repeat(n);
  if (typeof init === "number") {
    const bin = (init >>> 0).toString(2);
    bits = bin.length >= n ? bin.slice(bin.length - n) : bin.padStart(n, "0");
  } else if (typeof init === "string") {
    const clean = init.replace(/[^01]/g, "");
    bits = clean.length >= n ? clean.slice(clean.length - n) : clean.padStart(n, "0");
  }
  return { __type: "bitset", data: bits };
}

export function bitsetGetBit(bs: CppBitset, index: number): number {
  const rev = bs.data.length - 1 - index;
  if (rev < 0 || rev >= bs.data.length) return 0;
  return bs.data[rev] === "1" ? 1 : 0;
}

export function evaluateBitsetBinaryOp(
  left: CppBitset,
  right: CppBitset | number,
  operator: string,
): CppBitset | boolean | null {
  const n = left.data.length;
  if (isBitset(right)) {
    const a = left.data.padStart(n, "0");
    const b = right.data.padStart(n, "0").slice(-n);
    if (operator === "==") return a === b;
    if (operator === "!=") return a !== b;
    if (operator === "&" || operator === "|" || operator === "^") {
      let out = "";
      for (let i = 0; i < n; i++) {
        const ba = a[i] === "1" ? 1 : 0;
        const bb = b[i] === "1" ? 1 : 0;
        const r = operator === "&" ? ba & bb : operator === "|" ? ba | bb : ba ^ bb;
        out += r ? "1" : "0";
      }
      return { __type: "bitset", data: out };
    }
  } else if (typeof right === "number") {
    const shift = Math.max(0, Math.floor(right));
    if (operator === "<<") {
      const shifted = shift >= n ? "0".repeat(n) : left.data.slice(shift) + "0".repeat(shift);
      return { __type: "bitset", data: shifted };
    }
    if (operator === ">>") {
      const shifted =
        shift >= n ? "0".repeat(n) : "0".repeat(shift) + left.data.slice(0, n - shift);
      return { __type: "bitset", data: shifted };
    }
  }
  return null;
}
