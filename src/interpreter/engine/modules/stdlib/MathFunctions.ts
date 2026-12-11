import type { CppValue } from "../../../types";
import { EventType } from "../../../types";
import type { EngineContext } from "../EngineContext";

export const MATH_FUNCTIONS: Record<string, (...args: number[]) => number> = {
  sqrt: Math.sqrt,
  cbrt: Math.cbrt,
  pow: Math.pow,
  exp: Math.exp,
  log: Math.log,
  log2: Math.log2,
  log10: Math.log10,
  floor: Math.floor,
  ceil: Math.ceil,
  round: Math.round,
  trunc: Math.trunc,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  asin: Math.asin,
  acos: Math.acos,
  atan: Math.atan,
  atan2: Math.atan2,
  sinh: Math.sinh,
  cosh: Math.cosh,
  tanh: Math.tanh,
  fabs: Math.abs,
  fabsf: Math.abs,
  fmod: (a, b) => a % b,
  hypot: Math.hypot,
  ldexp: (x, e) => x * 2 ** e,
  max: (...vals: any[]) =>
    Math.max(...(vals.length === 1 && Array.isArray(vals[0]) ? vals[0] : vals)),
  min: (...vals: any[]) =>
    Math.min(...(vals.length === 1 && Array.isArray(vals[0]) ? vals[0] : vals)),
  abs: Math.abs,
  labs: Math.abs,
  llabs: Math.abs,
  clamp: (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi),
  __builtin_popcount: (x) => {
    let n = x >>> 0;
    let c = 0;
    while (n) {
      n &= n - 1;
      c++;
    }
    return c;
  },
  __builtin_popcountl: (x) => {
    let n = x >>> 0;
    let c = 0;
    while (n) {
      n &= n - 1;
      c++;
    }
    return c;
  },
  __builtin_popcountll: (x) => {
    let n = BigInt(Math.trunc(x)) & 0xffffffffffffffffn;
    let c = 0;
    while (n > 0n) {
      n &= n - 1n;
      c++;
    }
    return c;
  },
  __builtin_clz: (x) => Math.clz32(x >>> 0),
  __builtin_clzl: (x) => Math.clz32(x >>> 0),
  __builtin_clzll: (x) => {
    const n = BigInt(Math.trunc(x)) & 0xffffffffffffffffn;
    if (n === 0n) return 64;
    return 64 - n.toString(2).length;
  },
  __builtin_ctz: (x) => {
    let n = x >>> 0;
    if (n === 0) return 32;
    let c = 0;
    while ((n & 1) === 0) {
      n >>>= 1;
      c++;
    }
    return c;
  },
  __builtin_ctzl: (x) => {
    let n = x >>> 0;
    if (n === 0) return 32;
    let c = 0;
    while ((n & 1) === 0) {
      n >>>= 1;
      c++;
    }
    return c;
  },
  __builtin_ctzll: (x) => {
    let n = BigInt(Math.trunc(x)) & 0xffffffffffffffffn;
    if (n === 0n) return 64;
    let c = 0;
    while ((n & 1n) === 0n) {
      n >>= 1n;
      c++;
    }
    return c;
  },
  __builtin_parity: (x) => {
    let n = x >>> 0;
    let p = 0;
    while (n) {
      p ^= 1;
      n &= n - 1;
    }
    return p;
  },
  __builtin_parityll: (x) => {
    let n = BigInt(Math.trunc(x)) & 0xffffffffffffffffn;
    let p = 0;
    while (n > 0n) {
      p ^= 1;
      n &= n - 1n;
    }
    return p;
  },
};

export function handleMathFunction(
  fn: string,
  args: number[],
  line: number,
  ctx: EngineContext,
): CppValue | undefined {
  if (Object.prototype.hasOwnProperty.call(MATH_FUNCTIONS, fn)) {
    const result = MATH_FUNCTIONS[fn](...args);
    ctx.eventEmitter.emit(line, EventType.FUNCTION_CALL, { function: fn, args });
    ctx.eventEmitter.emit(line, EventType.FUNCTION_RETURN, {
      function: fn,
      returnValue: result,
    });
    return result;
  }
  return undefined;
}
