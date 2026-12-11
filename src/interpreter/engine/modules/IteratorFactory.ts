import { cppCompare } from "../../utils/helpers";
/**
 * IteratorFactory: Unified C++ iterator representation for vector, deque, array,
 * string, set, and map containers. Supports pointer arithmetic (it + n, it - n,
 * it1 - it2), dereference (*it), member access (it->first/second), increment/decrement
 * (++it, --it), and comparison (==, !=, <, <=, >, >=).
 */

export interface CppIterator {
  __isListIter: true;
  __iterKind: "array" | "set" | "map" | "string";
  __targetArr?: any[];
  __targetSet?: Set<any>;
  __targetMap?: Map<any, any>;
  __targetStr?: string;
  __containerName?: string;
  __iterIndex: number;
  __reverse?: boolean;
  __iterValue: any;
  valueOf(): number;
  toString(): string;
}

export function isIterator(val: unknown): val is CppIterator {
  return Boolean(val && typeof val === "object" && (val as any).__isListIter === true);
}

export function getOrderedSetValues(s: Set<any>): any[] {
  const vals = Array.from(s);
  if ((s as any).__ordered) {
    vals.sort((a, b) => cppCompare(a, b));
  }
  return vals;
}

export function getOrderedMapEntries(m: Map<any, any>): [any, any][] {
  const entries = Array.from(m.entries());
  if ((m as any).__ordered) {
    entries.sort((a, b) => cppCompare(a[0], b[0]));
  }
  return entries;
}

function readIterValue(iter: CppIterator): any {
  const idx = iter.__iterIndex;
  if (iter.__iterKind === "array" && iter.__targetArr) {
    const arr = iter.__targetArr;
    const realIdx = iter.__reverse ? arr.length - 1 - idx : idx;
    return realIdx >= 0 && realIdx < arr.length ? arr[realIdx] : undefined;
  }
  if (iter.__iterKind === "string" && typeof iter.__targetStr === "string") {
    const s = iter.__targetStr;
    const realIdx = iter.__reverse ? s.length - 1 - idx : idx;
    return realIdx >= 0 && realIdx < s.length ? s[realIdx] : undefined;
  }
  if (iter.__iterKind === "set" && iter.__targetSet) {
    const vals = getOrderedSetValues(iter.__targetSet);
    const realIdx = iter.__reverse ? vals.length - 1 - idx : idx;
    return realIdx >= 0 && realIdx < vals.length ? vals[realIdx] : undefined;
  }
  if (iter.__iterKind === "map" && iter.__targetMap) {
    const entries = getOrderedMapEntries(iter.__targetMap);
    const realIdx = iter.__reverse ? entries.length - 1 - idx : idx;
    if (realIdx >= 0 && realIdx < entries.length) {
      return { first: entries[realIdx][0], second: entries[realIdx][1] };
    }
    return undefined;
  }
  return undefined;
}

function makeIterator(
  base: Omit<CppIterator, "__iterValue" | "valueOf" | "toString">,
): CppIterator {
  const it: CppIterator = {
    ...base,
    __iterValue: undefined,
    valueOf() {
      return this.__iterIndex;
    },
    toString() {
      return String(this.__iterValue);
    },
  };
  it.__iterValue = readIterValue(it);
  return it;
}

export function createArrayIterator(
  targetArr: any[],
  index: number,
  reverse = false,
  containerName?: string,
): CppIterator {
  return makeIterator({
    __isListIter: true,
    __iterKind: "array",
    __targetArr: targetArr,
    __containerName: containerName,
    __iterIndex: index,
    __reverse: reverse,
  });
}

export function createStringIterator(
  targetStr: string,
  index: number,
  reverse = false,
  containerName?: string,
): CppIterator {
  return makeIterator({
    __isListIter: true,
    __iterKind: "string",
    __targetStr: targetStr,
    __containerName: containerName,
    __iterIndex: index,
    __reverse: reverse,
  });
}

export function createSetIterator(
  targetSet: Set<any>,
  index: number,
  reverse = false,
): CppIterator {
  return makeIterator({
    __isListIter: true,
    __iterKind: "set",
    __targetSet: targetSet,
    __iterIndex: index,
    __reverse: reverse,
  });
}

export function createMapIterator(
  targetMap: Map<any, any>,
  index: number,
  reverse = false,
): CppIterator {
  return makeIterator({
    __isListIter: true,
    __iterKind: "map",
    __targetMap: targetMap,
    __iterIndex: index,
    __reverse: reverse,
  });
}

export function advanceIterator(iter: CppIterator, delta: number): CppIterator {
  return makeIterator({
    __isListIter: true,
    __iterKind: iter.__iterKind,
    __targetArr: iter.__targetArr,
    __targetSet: iter.__targetSet,
    __targetMap: iter.__targetMap,
    __targetStr: iter.__targetStr,
    __containerName: iter.__containerName,
    __iterIndex: iter.__iterIndex + delta,
    __reverse: iter.__reverse,
  });
}

export function derefIterator(iter: CppIterator): any {
  const val = readIterValue(iter);
  iter.__iterValue = val;
  return val;
}

export function compareIterators(
  a: CppIterator,
  b: CppIterator,
  op: string,
): boolean | number | null {
  switch (op) {
    case "==":
      return a.__iterIndex === b.__iterIndex;
    case "!=":
      return a.__iterIndex !== b.__iterIndex;
    case "<":
      return a.__iterIndex < b.__iterIndex;
    case "<=":
      return a.__iterIndex <= b.__iterIndex;
    case ">":
      return a.__iterIndex > b.__iterIndex;
    case ">=":
      return a.__iterIndex >= b.__iterIndex;
    case "-":
      return a.__iterIndex - b.__iterIndex;
    default:
      return null;
  }
}
