import {
  createArrayIterator,
  createSetIterator,
  createMapIterator,
  isIterator,
  getOrderedSetValues,
  getOrderedMapEntries,
} from "../IteratorFactory";
import { cloneRuntimeValue, cppCompare, cppStructEquals } from "../../../utils/helpers";

export function handleSetMethod(
  method: string,
  args: any[],
  s: Set<any>,
): { handled: boolean; result?: any } {
  let result: any = undefined;
  switch (method) {
    case "insert":
      s.add(args[0]);
      result = args[0];
      break;
    case "erase":
    case "remove":
      if (args.length >= 2 && isIterator(args[0]) && isIterator(args[1])) {
        const vals = getOrderedSetValues(s);
        const start = Math.max(0, Math.min(vals.length, args[0].__iterIndex));
        const end = Math.max(start, Math.min(vals.length, args[1].__iterIndex));
        for (let i = start; i < end; i++) s.delete(vals[i]);
        result = createSetIterator(s, start);
      } else if (isIterator(args[0])) {
        const vals = getOrderedSetValues(s);
        const idx = args[0].__reverse ? vals.length - 1 - args[0].__iterIndex : args[0].__iterIndex;
        if (idx >= 0 && idx < vals.length) s.delete(vals[idx]);
        result = createSetIterator(s, Math.max(0, Math.min(s.size, idx)));
      } else {
        result = s.delete(args[0]);
        if (!result) {
          for (const v of Array.from(s)) {
            if (cppStructEquals(v, args[0])) {
              s.delete(v);
              result = true;
              break;
            }
          }
        }
      }
      break;
    case "count":
    case "contains": {
      let found = s.has(args[0]);
      if (!found) {
        for (const v of s) {
          if (cppStructEquals(v, args[0])) {
            found = true;
            break;
          }
        }
      }
      result = found ? 1 : 0;
      break;
    }
    case "find": {
      const vals = getOrderedSetValues(s);
      const idx = vals.findIndex((v) => cppStructEquals(v, args[0]));
      result = createSetIterator(s, idx === -1 ? vals.length : idx);
      break;
    }
    case "lower_bound": {
      const vals = getOrderedSetValues(s);
      const key = args[0];
      const idx = vals.findIndex((v) => cppCompare(v, key) >= 0);
      result = createSetIterator(s, idx === -1 ? vals.length : idx);
      break;
    }
    case "upper_bound": {
      const vals = getOrderedSetValues(s);
      const key = args[0];
      const idx = vals.findIndex((v) => cppCompare(v, key) > 0);
      result = createSetIterator(s, idx === -1 ? vals.length : idx);
      break;
    }
    case "size":
    case "length":
    case "capacity":
      result = s.size;
      break;
    case "reserve":
    case "shrink_to_fit":
      break;
    case "empty":
      result = s.size === 0;
      break;
    case "clear":
      s.clear();
      break;
    case "begin":
    case "cbegin":
      result = createSetIterator(s, 0);
      break;
    case "end":
    case "cend":
      result = createSetIterator(s, s.size);
      break;
    case "rbegin":
      result = createSetIterator(s, 0, true);
      break;
    case "rend":
      result = createSetIterator(s, s.size, true);
      break;
    default:
      return { handled: false };
  }
  return { handled: true, result };
}

export function handleMapMethod(
  method: string,
  args: any[],
  m: Map<any, any>,
): { handled: boolean; result?: any } {
  let result: any = undefined;
  switch (method) {
    case "insert":
      if (Array.isArray(args[0])) m.set(args[0][0], args[0][1]);
      else if (args.length >= 2) m.set(args[0], args[1]);
      break;
    case "emplace":
      m.set(args[0], args[1]);
      break;
    case "erase":
    case "remove":
      if (args.length >= 2 && isIterator(args[0]) && isIterator(args[1])) {
        const entries = getOrderedMapEntries(m);
        const start = Math.max(0, Math.min(entries.length, args[0].__iterIndex));
        const end = Math.max(start, Math.min(entries.length, args[1].__iterIndex));
        for (let i = start; i < end; i++) m.delete(entries[i][0]);
        result = createMapIterator(m, start);
      } else if (isIterator(args[0])) {
        const entries = getOrderedMapEntries(m);
        const idx = args[0].__reverse
          ? entries.length - 1 - args[0].__iterIndex
          : args[0].__iterIndex;
        if (idx >= 0 && idx < entries.length) m.delete(entries[idx][0]);
        result = createMapIterator(m, Math.max(0, Math.min(m.size, idx)));
      } else {
        result = m.delete(args[0]);
      }
      break;
    case "count":
    case "contains":
      result = m.has(args[0]) ? 1 : 0;
      break;
    case "find": {
      const keys = getOrderedMapEntries(m).map(([k]) => k);
      const idx = keys.findIndex((k) => cppStructEquals(k, args[0]));
      result = createMapIterator(m, idx === -1 ? keys.length : idx);
      break;
    }
    case "lower_bound": {
      const keys = getOrderedMapEntries(m).map(([k]) => k);
      const key = args[0];
      const idx = keys.findIndex((k) => cppCompare(k, key) >= 0);
      result = createMapIterator(m, idx === -1 ? keys.length : idx);
      break;
    }
    case "upper_bound": {
      const keys = getOrderedMapEntries(m).map(([k]) => k);
      const key = args[0];
      const idx = keys.findIndex((k) => cppCompare(k, key) > 0);
      result = createMapIterator(m, idx === -1 ? keys.length : idx);
      break;
    }
    case "at":
      result = m.get(args[0]);
      break;
    case "size":
    case "length":
    case "capacity":
      result = m.size;
      break;
    case "reserve":
    case "shrink_to_fit":
      break;
    case "empty":
      result = m.size === 0;
      break;
    case "clear":
      m.clear();
      break;
    case "begin":
    case "cbegin":
      result = createMapIterator(m, 0);
      break;
    case "end":
    case "cend":
      result = createMapIterator(m, m.size);
      break;
    case "rbegin":
      result = createMapIterator(m, 0, true);
      break;
    case "rend":
      result = createMapIterator(m, m.size, true);
      break;
    default:
      return { handled: false };
  }
  return { handled: true, result };
}

export function handleArrayMethod(
  method: string,
  args: any[],
  targetArr: any[],
  objInstance: any,
  isArr: boolean,
): { handled: boolean; result?: any } {
  let result: any = undefined;
  switch (method) {
    case "size":
    case "length":
    case "capacity":
      result = targetArr.length;
      break;
    case "reserve":
    case "shrink_to_fit":
      break;
    case "empty":
      result = targetArr.length === 0;
      break;
    case "push_back":
    case "push":
      targetArr.push(cloneRuntimeValue(args[0]));
      result = args[0];
      break;
    case "emplace_back":
    case "emplace": {
      const item =
        args.length >= 2 ? args.map((a) => cloneRuntimeValue(a)) : cloneRuntimeValue(args[0]);
      targetArr.push(item);
      result = item;
      break;
    }
    case "push_front":
      targetArr.unshift(cloneRuntimeValue(args[0]));
      result = args[0];
      break;
    case "pop_back":
    case "pop":
      result = targetArr.pop();
      break;
    case "pop_front":
      result = targetArr.shift();
      break;
    case "front":
      result = targetArr[0];
      break;
    case "back":
    case "top":
      result = targetArr[targetArr.length - 1];
      break;
    case "at":
      result = targetArr[args[0] as number];
      break;
    case "find":
    case "search":
      result = targetArr.indexOf(args[0]);
      break;
    case "contains":
      result = targetArr.includes(args[0]);
      break;
    case "begin":
    case "cbegin":
      result = createArrayIterator(targetArr, 0);
      break;
    case "end":
    case "cend":
      result = createArrayIterator(targetArr, targetArr.length);
      break;
    case "rbegin":
      result = createArrayIterator(targetArr, 0, true);
      break;
    case "rend":
      result = createArrayIterator(targetArr, targetArr.length, true);
      break;
    case "insert":
      if (args.length === 1) targetArr.push(cloneRuntimeValue(args[0]));
      else if (
        typeof args[0] === "number" ||
        (args[0] && typeof args[0] === "object" && (args[0] as any).__isListIter)
      ) {
        const pos =
          args[0] && typeof args[0] === "object" && (args[0] as any).__isListIter
            ? Number((args[0] as any).__iterIndex ?? 0)
            : Number(args[0]);
        if (!isNaN(pos)) {
          const clamped = Math.max(0, Math.min(pos, targetArr.length));
          if (args.length >= 3) {
            const count = Math.max(0, Number(args[1]) || 0);
            const items = Array.from({ length: count }, () => cloneRuntimeValue(args[2]));
            targetArr.splice(clamped, 0, ...items);
          } else {
            targetArr.splice(clamped, 0, cloneRuntimeValue(args[1]));
          }
        }
      }
      break;
    case "erase": {
      if (args[0] && typeof args[0] === "object" && (args[0] as any).__isListIter) {
        const iterIdx = (args[0] as any).__iterIndex;
        const startIdx =
          typeof iterIdx === "number" && iterIdx >= 0 && iterIdx <= targetArr.length
            ? iterIdx
            : targetArr.indexOf((args[0] as any).__iterValue);
        if (startIdx >= 0 && startIdx < targetArr.length) {
          if (
            args.length >= 2 &&
            args[1] &&
            typeof args[1] === "object" &&
            (args[1] as any).__isListIter
          ) {
            const endIdx =
              typeof (args[1] as any).__iterIndex === "number"
                ? (args[1] as any).__iterIndex
                : targetArr.length;
            const count = Math.max(0, Math.min(endIdx, targetArr.length) - startIdx);
            if (count > 0) targetArr.splice(startIdx, count);
            result = createArrayIterator(targetArr, Math.min(startIdx, targetArr.length));
            break;
          }
          targetArr.splice(startIdx, 1);
          result = createArrayIterator(targetArr, Math.min(startIdx, targetArr.length));
          break;
        }
        result = createArrayIterator(targetArr, targetArr.length);
        break;
      }
      const num = Number(args[0]);
      if (!isNaN(num) && num >= 0 && num < targetArr.length) {
        if (args.length >= 2) {
          const endNum = Number(args[1]);
          const count = !isNaN(endNum) ? Math.max(0, Math.min(endNum, targetArr.length) - num) : 1;
          if (count > 0) targetArr.splice(num, count);
        } else {
          targetArr.splice(num, 1);
        }
        result = true;
      } else {
        const ri = targetArr.indexOf(args[0]);
        if (ri !== -1) {
          targetArr.splice(ri, 1);
          result = true;
        } else result = false;
      }
      break;
    }
    case "remove": {
      const ri = targetArr.indexOf(args[0]);
      if (ri !== -1) {
        targetArr.splice(ri, 1);
        result = true;
      } else result = false;
      break;
    }
    case "clear":
      if (isArr) (objInstance as any[]).length = 0;
      else (objInstance as any).data = [];
      break;
    case "resize": {
      const newSize = args[0] as number;
      const fill = args[1] ?? 0;
      while (targetArr.length < newSize) targetArr.push(fill);
      while (targetArr.length > newSize) targetArr.pop();
      break;
    }
    case "assign": {
      const count = Math.max(0, Number(args[0]) || 0);
      const fillVal = args[1] ?? 0;
      targetArr.length = 0;
      for (let i = 0; i < count; i++) targetArr.push(cloneRuntimeValue(fillVal));
      break;
    }
    case "swap": {
      const other = Array.isArray(args[0]) ? args[0] : (args[0] as any)?.data;
      if (other) {
        const tmp = [...targetArr];
        targetArr.splice(0, targetArr.length, ...other);
        other.splice(0, other.length, ...tmp);
      }
      break;
    }
    case "print":
      result = `[${targetArr.join(" -> ")}]`;
      break;
    default:
      return { handled: false };
  }
  return { handled: true, result };
}
