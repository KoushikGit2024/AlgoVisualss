import { buildHeapComparator, compareHeapValues } from "./HeapComparator";
import { cloneRuntimeValue, makeMockContainer } from "../../../utils/helpers";

export function createMockContainer(
  initialData: any[],
  typeLower: string = "",
): Record<string, any> {
  const isPriorityQueue = typeLower.includes("priority_queue");
  const isQueue = typeLower === "queue" || (typeLower.includes("queue") && !isPriorityQueue);

  const container: Record<string, any> = {
    ...makeMockContainer(initialData),
    push_back(val: any) {
      this.data.push(cloneRuntimeValue(val));
      return val;
    },
    push(val: any) {
      this.data.push(cloneRuntimeValue(val));
      if (this.__isHeap) this.__siftUp(this.data.length - 1);
      return val;
    },
    push_front(val: any) {
      this.data.unshift(cloneRuntimeValue(val));
      return val;
    },
    insert(arg1: any, arg2?: any, arg3?: any) {
      if (arg3 !== undefined) {
        const pos =
          arg1 && typeof arg1 === "object" && (arg1 as any).__isListIter
            ? Number((arg1 as any).__iterIndex ?? 0)
            : typeof arg1 === "number"
              ? arg1
              : 0;
        const clamped = Math.max(0, Math.min(pos, this.data.length));
        const count = Math.max(0, Number(arg2) || 0);
        const items = Array.from({ length: count }, () => cloneRuntimeValue(arg3));
        this.data.splice(clamped, 0, ...items);
        return arg3;
      } else if (arg2 !== undefined) {
        const pos =
          arg1 && typeof arg1 === "object" && (arg1 as any).__isListIter
            ? Number((arg1 as any).__iterIndex ?? 0)
            : typeof arg1 === "number"
              ? arg1
              : 0;
        this.data.splice(Math.max(0, Math.min(pos, this.data.length)), 0, cloneRuntimeValue(arg2));
        return arg2;
      } else {
        this.data.push(cloneRuntimeValue(arg1));
        return arg1;
      }
    },
    pop_back() {
      return this.data.pop();
    },
    pop() {
      if (this.__isHeap && this.data.length > 0) {
        const top = this.data[0];
        const last = this.data.pop();
        if (this.data.length > 0 && last !== undefined) {
          this.data[0] = last;
          this.__siftDown(0);
        }
        return top;
      }
      if (this.__isQueue) {
        return this.data.shift();
      }
      return this.data.pop();
    },
    pop_front() {
      return this.data.shift();
    },
    remove(val: any) {
      const idx = this.data.indexOf(val);
      if (idx !== -1) {
        this.data.splice(idx, 1);
        return true;
      }
      return false;
    },
    erase(first: any, last?: any) {
      if (first && typeof first === "object" && first.__isListIter) {
        const startIdx =
          typeof first.__iterIndex === "number" &&
          first.__iterIndex >= 0 &&
          first.__iterIndex <= this.data.length
            ? first.__iterIndex
            : this.data.indexOf(first.__iterValue);
        if (startIdx >= 0 && startIdx < this.data.length) {
          if (last !== undefined && last && typeof last === "object" && last.__isListIter) {
            const endIdx =
              typeof last.__iterIndex === "number" ? last.__iterIndex : this.data.length;
            const count = Math.max(0, Math.min(endIdx, this.data.length) - startIdx);
            if (count > 0) this.data.splice(startIdx, count);
            return;
          }
          this.data.splice(startIdx, 1);
          return;
        }
        return;
      }
      const num = Number(first);
      if (!isNaN(num) && num >= 0 && num < this.data.length) {
        if (last !== undefined) {
          const endNum = Number(last);
          const count = !isNaN(endNum) ? Math.max(0, Math.min(endNum, this.data.length) - num) : 1;
          if (count > 0) this.data.splice(num, count);
        } else {
          this.data.splice(num, 1);
        }
      } else {
        const idx = this.data.indexOf(first);
        if (idx !== -1) this.data.splice(idx, 1);
      }
    },
    front() {
      return this.data.length > 0 ? this.data[0] : undefined;
    },
    back() {
      return this.data.length > 0 ? this.data[this.data.length - 1] : undefined;
    },
    top() {
      if (this.__isHeap) return this.data.length > 0 ? this.data[0] : undefined;
      return this.data.length > 0 ? this.data[this.data.length - 1] : undefined;
    },
    at(index: number) {
      if (index < 0 || index >= this.data.length) {
        throw new Error(
          `Memory Access Violation: Index ${index} is out of bounds (container size: ${this.data.length}).`,
        );
      }
      return this.data[index];
    },
    search(val: any) {
      return this.data.indexOf(val);
    },
    find(val: any) {
      return this.data.indexOf(val);
    },
    contains(val: any) {
      return this.data.includes(val);
    },
    size() {
      return this.data.length;
    },
    length() {
      return this.data.length;
    },
    capacity() {
      return this.data.length;
    },
    reserve(_n?: number) {},
    shrink_to_fit() {},
    empty() {
      return this.data.length === 0;
    },
    clear() {
      this.data = [];
    },
    print() {
      return `[${this.data.join(" -> ")}]`;
    },

    __isHeap: false,
    __isQueue: false,
    __cmp: null as ((a: any, b: any) => number) | null,
    __type: typeLower,
    __elementType: typeLower.match(/<(.*)>/)?.[1] || null,

    __siftUp(i: number) {
      const cmp = this.__cmp ?? ((a: any, b: any) => compareHeapValues(b, a));
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (cmp(this.data[i], this.data[parent]) < 0) {
          [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
          i = parent;
        } else break;
      }
    },
    __siftDown(i: number) {
      const n = this.data.length;
      const cmp = this.__cmp ?? ((a: any, b: any) => compareHeapValues(b, a));
      while (true) {
        let best = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < n && cmp(this.data[l], this.data[best]) < 0) best = l;
        if (r < n && cmp(this.data[r], this.data[best]) < 0) best = r;
        if (best === i) break;
        [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
        i = best;
      }
    },
    __heapify() {
      for (let i = Math.floor(this.data.length / 2) - 1; i >= 0; i--) {
        this.__siftDown(i);
      }
    },
  };

  if (isPriorityQueue) {
    container.__isHeap = true;
    container.__cmp = buildHeapComparator(typeLower);
    if (initialData.length > 0) container.__heapify();
  } else if (isQueue) {
    container.__isQueue = true;
  }

  return container;
}
