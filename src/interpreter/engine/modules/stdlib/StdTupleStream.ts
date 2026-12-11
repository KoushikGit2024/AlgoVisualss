import { cppCompare, cppStructEquals } from "../../../utils/helpers";
import { createArrayIterator, isIterator } from "../IteratorFactory";

export interface CppStringStream {
  __type: "stringstream";
  __buffer: string;
  __pos: number;
}

export interface CppOptional {
  __type: "optional";
  __hasValue: boolean;
  __value: any;
}

export interface CppMultiset {
  __type: "multiset";
  data: any[];
}

export function isStringStream(val: unknown): val is CppStringStream {
  return Boolean(val && typeof val === "object" && (val as any).__type === "stringstream");
}

export function createStringStream(initial = ""): CppStringStream {
  return { __type: "stringstream", __buffer: String(initial), __pos: 0 };
}

export function stringStreamWrite(ss: CppStringStream, text: string): CppStringStream {
  ss.__buffer += text;
  return ss;
}

export function stringStreamReadToken(ss: CppStringStream): string | null {
  const rest = ss.__buffer.slice(ss.__pos);
  const match = rest.match(/^\s*(\S+)/);
  if (!match) {
    ss.__pos = ss.__buffer.length;
    return null;
  }
  ss.__pos += match[0].length;
  return match[1];
}

export function stringStreamGetline(ss: CppStringStream, delim = "\n"): string | null {
  if (ss.__pos >= ss.__buffer.length) return null;
  const idx = ss.__buffer.indexOf(delim, ss.__pos);
  if (idx === -1) {
    const out = ss.__buffer.slice(ss.__pos);
    ss.__pos = ss.__buffer.length;
    return out;
  }
  const out = ss.__buffer.slice(ss.__pos, idx);
  ss.__pos = idx + delim.length;
  return out;
}

export function handleStringStreamMethod(
  method: string,
  args: any[],
  ss: CppStringStream,
): { handled: boolean; result?: any } {
  switch (method) {
    case "str":
      if (args.length > 0) {
        ss.__buffer = String(args[0]);
        ss.__pos = 0;
        return { handled: true, result: ss.__buffer };
      }
      return { handled: true, result: ss.__buffer };
    case "clear":
      ss.__pos = 0;
      return { handled: true, result: undefined };
    case "eof":
      return { handled: true, result: ss.__pos >= ss.__buffer.length };
    case "good":
      return { handled: true, result: ss.__pos < ss.__buffer.length };
    default:
      return { handled: false };
  }
}

export function isOptional(val: unknown): val is CppOptional {
  return Boolean(val && typeof val === "object" && (val as any).__type === "optional");
}

export function createOptional(hasValue = false, value: any = undefined): CppOptional {
  return { __type: "optional", __hasValue: hasValue, __value: value };
}

export function handleOptionalMethod(
  method: string,
  args: any[],
  opt: CppOptional,
): { handled: boolean; result?: any } {
  switch (method) {
    case "has_value":
      return { handled: true, result: opt.__hasValue };
    case "value":
      if (!opt.__hasValue) throw new Error("Runtime Exception: std::bad_optional_access");
      return { handled: true, result: opt.__value };
    case "value_or":
      return { handled: true, result: opt.__hasValue ? opt.__value : args[0] };
    case "reset":
      opt.__hasValue = false;
      opt.__value = undefined;
      return { handled: true, result: undefined };
    case "emplace":
      opt.__hasValue = true;
      opt.__value = args[0];
      return { handled: true, result: opt.__value };
    default:
      return { handled: false };
  }
}

export function isMultiset(val: unknown): val is CppMultiset {
  return Boolean(val && typeof val === "object" && (val as any).__type === "multiset");
}

export function createMultiset(initial: any[] = []): CppMultiset {
  const sorted = [...initial].sort((a, b) => cppCompare(a, b));
  return { __type: "multiset", data: sorted };
}

export function handleMultisetMethod(
  method: string,
  args: any[],
  ms: CppMultiset,
): { handled: boolean; result?: any } {
  switch (method) {
    case "insert":
    case "emplace": {
      ms.data.push(args[0]);
      ms.data.sort((a, b) => cppCompare(a, b));
      return { handled: true, result: args[0] };
    }
    case "erase": {
      if (args.length >= 2 && isIterator(args[0]) && isIterator(args[1])) {
        const start = Math.max(0, Math.min(ms.data.length, args[0].__iterIndex));
        const end = Math.max(start, Math.min(ms.data.length, args[1].__iterIndex));
        ms.data.splice(start, end - start);
        return { handled: true, result: createArrayIterator(ms.data, start) };
      }
      if (isIterator(args[0])) {
        const idx = args[0].__reverse
          ? ms.data.length - 1 - args[0].__iterIndex
          : args[0].__iterIndex;
        if (idx >= 0 && idx < ms.data.length) ms.data.splice(idx, 1);
        return {
          handled: true,
          result: createArrayIterator(ms.data, Math.max(0, Math.min(ms.data.length, idx))),
        };
      }
      const before = ms.data.length;
      ms.data = ms.data.filter((v) => !cppStructEquals(v, args[0]));
      return { handled: true, result: before - ms.data.length };
    }
    case "count":
      return { handled: true, result: ms.data.filter((v) => cppStructEquals(v, args[0])).length };
    case "find": {
      const idx = ms.data.findIndex((v) => cppStructEquals(v, args[0]));
      return {
        handled: true,
        result: createArrayIterator(ms.data, idx === -1 ? ms.data.length : idx),
      };
    }
    case "size":
      return { handled: true, result: ms.data.length };
    case "empty":
      return { handled: true, result: ms.data.length === 0 };
    case "clear":
      ms.data.length = 0;
      return { handled: true, result: undefined };
    case "begin":
    case "cbegin":
      return { handled: true, result: createArrayIterator(ms.data, 0) };
    case "end":
    case "cend":
      return { handled: true, result: createArrayIterator(ms.data, ms.data.length) };
    case "rbegin":
    case "crbegin":
      return { handled: true, result: createArrayIterator(ms.data, 0, true) };
    case "rend":
    case "crend":
      return { handled: true, result: createArrayIterator(ms.data, ms.data.length, true) };
    case "lower_bound": {
      const key = args[0];
      const idx = ms.data.findIndex((v) => cppCompare(v, key) >= 0);
      return {
        handled: true,
        result: createArrayIterator(ms.data, idx === -1 ? ms.data.length : idx),
      };
    }
    case "upper_bound": {
      const key = args[0];
      const idx = ms.data.findIndex((v) => cppCompare(v, key) > 0);
      return {
        handled: true,
        result: createArrayIterator(ms.data, idx === -1 ? ms.data.length : idx),
      };
    }
    default:
      return { handled: false };
  }
}
