import { isIterator } from "./IteratorFactory";
import type { IRFunctionCall } from "../../ir/IRNode";
import { ExpressionEvaluator } from "../../evaluator/ExpressionEvaluator";
import { CallStack } from "../../runtime/CallStack";
import { EventEmitter } from "../../events/EventEmitter";
import { EventType } from "../../types";
import type { CppValue } from "../../types";

export class NativeFunctionHandler {
  constructor(
    private callStack: CallStack,
    private eventEmitter: EventEmitter,
  ) {}

  public getContainerObject(
    callNode: IRFunctionCall,
    currentEvaluator: ExpressionEvaluator,
    argIndex: number = 0,
  ): any {
    const arg = callNode.arguments[argIndex];
    if (!arg || arg.kind !== "MethodCall") return null;
    return currentEvaluator.evaluate((arg as any).object);
  }

  public updateStringInScope(
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
    newVal: string,
    argIndex: number = 0,
  ): void {
    const arg = callNode.arguments[argIndex];
    if (arg && arg.kind === "MethodCall") {
      const targetObj = (arg as any).object;
      if (targetObj && targetObj.kind === "Identifier") {
        try {
          this.callStack.peek().scopeManager.assignVariable(targetObj.name, newVal);
          this.eventEmitter.emit(callNode.line, EventType.ASSIGNMENT, {
            variable: targetObj.name,
            value: newVal,
          });
        } catch {}
      } else if (targetObj && targetObj.kind === "SubscriptExpression") {
        const arrObj = ev.evaluate((targetObj as any).object);
        const idx = ev.evaluate((targetObj as any).index) as number;
        const targetArr = Array.isArray(arrObj) ? arrObj : (arrObj as any)?.data;
        if (targetArr) {
          targetArr[idx] = newVal;
          const name = (targetObj as any).object?.name || "array";
          this.eventEmitter.emit(callNode.line, EventType.ASSIGNMENT, {
            variable: `${name}[${idx}]`,
            value: newVal,
          });
        }
      }
    }
  }

  public resolveIteratorRange(
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
  ): { arr: any[]; start: number; end: number; isStr: boolean; varName?: string } | null {
    const arg0 = callNode.arguments[0];
    const arg1 = callNode.arguments[1];
    if (!arg0) return null;

    // Extract container variable name if reachable from arg0
    const extractVarName = (expr: any): string | undefined => {
      if (!expr) return undefined;
      if (expr.kind === "MethodCall" && expr.object?.kind === "Identifier") return expr.object.name;
      if (expr.kind === "BinaryExpression")
        return extractVarName(expr.left) ?? extractVarName(expr.right);
      if (expr.kind === "Identifier") return expr.name;
      return undefined;
    };
    const varName = extractVarName(arg0);

    const v0 = ev.evaluate(arg0);
    if (isIterator(v0)) {
      const v1 = arg1 ? ev.evaluate(arg1) : null;
      if (v0.__iterKind === "string" && typeof v0.__targetStr === "string") {
        const arr = v0.__targetStr.split("");
        const start = Math.max(0, Math.min(arr.length, v0.__iterIndex));
        const end = isIterator(v1)
          ? Math.max(start, Math.min(arr.length, v1.__iterIndex))
          : arr.length;
        return { arr, start, end, isStr: true, varName };
      }
      if (v0.__targetArr) {
        const arr = v0.__targetArr;
        const start = Math.max(0, Math.min(arr.length, v0.__iterIndex));
        const end = isIterator(v1)
          ? Math.max(start, Math.min(arr.length, v1.__iterIndex))
          : arr.length;
        return { arr, start, end, isStr: false, varName };
      }
    }

    const obj = this.getContainerObject(callNode, ev, 0);
    if (typeof obj === "string") {
      const arr = obj.split("");
      return { arr, start: 0, end: arr.length, isStr: true, varName };
    }
    const arr = Array.isArray(obj) ? obj : ((obj as any)?.data ?? null);
    if (!arr) return null;
    return { arr, start: 0, end: arr.length, isStr: false, varName };
  }

  private emitContainerMutation(line: number, varName: string | undefined, arr: any[]): void {
    if (!varName) return;
    let val: any = arr;
    try {
      val = this.callStack.peek().scopeManager.getVariable(varName).value;
    } catch {}
    this.eventEmitter.emit(line, EventType.ASSIGNMENT, {
      variable: varName,
      value: val,
    });
  }

  public resolveContainerArray(
    callNode: IRFunctionCall,
    currentEvaluator: ExpressionEvaluator,
    argIndex: number = 0,
  ): any[] | null {
    const range = argIndex === 0 ? this.resolveIteratorRange(callNode, currentEvaluator) : null;
    if (range) return range.arr;
    const obj = this.getContainerObject(callNode, currentEvaluator, argIndex);
    if (typeof obj === "string") return obj.split("");
    return Array.isArray(obj) ? obj : ((obj as any)?.data ?? null);
  }

  private resolveSubscriptTarget(
    expr: any,
    ev: ExpressionEvaluator,
  ): {
    container: any;
    index: number;
    label: string;
    stringVarName?: string;
  } {
    const objExpr = expr.object;
    // 2D subscript: grid[r][c]
    if (objExpr?.kind === "SubscriptExpression") {
      const outerObj = objExpr.object;
      const outerVal = ev.evaluate(outerObj);
      const r = Number(ev.evaluate(objExpr.index));
      const c = Number(ev.evaluate(expr.index));
      const outerArr = Array.isArray(outerVal) ? outerVal : (outerVal as any)?.data;
      const rowVal = outerArr ? outerArr[r] : undefined;
      const rowArr = Array.isArray(rowVal) ? rowVal : (rowVal as any)?.data;
      const baseName = outerObj?.kind === "Identifier" ? outerObj.name : "matrix";
      return {
        container: rowArr ?? rowVal,
        index: c,
        label: `${baseName}[${r}][${c}]`,
      };
    }

    const arrVal = ev.evaluate(objExpr);
    const idx = Number(ev.evaluate(expr.index));
    const baseName =
      objExpr?.kind === "Identifier"
        ? objExpr.name
        : objExpr?.kind === "MemberExpression" && objExpr.object?.kind === "Identifier"
          ? `${objExpr.object.name}.${objExpr.property}`
          : "array";

    if (typeof arrVal === "string") {
      return {
        container: arrVal,
        index: idx,
        label: `${baseName}[${idx}]`,
        stringVarName: objExpr?.kind === "Identifier" ? objExpr.name : undefined,
      };
    }

    const targetArr = Array.isArray(arrVal) ? arrVal : (arrVal as any)?.data;
    return {
      container: targetArr,
      index: idx,
      label: `${baseName}[${idx}]`,
    };
  }

  public nativeSwap(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const [arg1, arg2] = callNode.arguments;

    if (arg1.kind === "SubscriptExpression" && arg2.kind === "SubscriptExpression") {
      const s1 = this.resolveSubscriptTarget(arg1, ev);
      const s2 = this.resolveSubscriptTarget(arg2, ev);

      // Handle in-place character swap on C++ std::string (e.g., swap(s[l], s[r]))
      if (typeof s1.container === "string" && typeof s2.container === "string") {
        if (s1.stringVarName && s1.stringVarName === s2.stringVarName) {
          const chars = s1.container.split("");
          const tmp = chars[s1.index];
          chars[s1.index] = chars[s2.index];
          chars[s2.index] = tmp;
          const updated = chars.join("");
          try {
            this.callStack.peek().scopeManager.assignVariable(s1.stringVarName, updated);
          } catch {}
        } else {
          if (s1.stringVarName) {
            const c1 = s1.container.split("");
            c1[s1.index] = s2.container[s2.index] ?? "";
            try {
              this.callStack.peek().scopeManager.assignVariable(s1.stringVarName, c1.join(""));
            } catch {}
          }
          if (s2.stringVarName) {
            const c2 = s2.container.split("");
            c2[s2.index] = s1.container[s1.index] ?? "";
            try {
              this.callStack.peek().scopeManager.assignVariable(s2.stringVarName, c2.join(""));
            } catch {}
          }
        }
        this.eventEmitter.emit(callNode.line, EventType.SWAP, {
          variable: `${s1.label}, ${s2.label}`,
          targets: [s1.label, s2.label],
        });
        return undefined;
      }

      if (s1.container && s2.container) {
        const tmp = s1.container[s1.index];
        s1.container[s1.index] = s2.container[s2.index];
        s2.container[s2.index] = tmp;

        this.eventEmitter.emit(callNode.line, EventType.SWAP, {
          variable: `${s1.label}, ${s2.label}`,
          targets: [s1.label, s2.label],
          values: [s1.container[s1.index], s2.container[s2.index]],
        });
      }
    } else if (arg1.kind === "Identifier" && arg2.kind === "Identifier") {
      const v1 = ev.evaluate(arg1);
      const v2 = ev.evaluate(arg2);
      const scope = this.callStack.peek().scopeManager;
      const name1 = (arg1 as any).name;
      const name2 = (arg2 as any).name;
      try {
        scope.assignVariable(name1, v2);
      } catch {
        scope.defineVariable(name1, "auto", v2);
      }
      try {
        scope.assignVariable(name2, v1);
      } catch {
        scope.defineVariable(name2, "auto", v1);
      }

      this.eventEmitter.emit(callNode.line, EventType.SWAP, {
        variable: `${name1}, ${name2}`,
        targets: [name1, name2],
        values: [v2, v1],
      });
    } else if (arg1.kind === "MemberExpression" && arg2.kind === "MemberExpression") {
      const obj1 = ev.evaluate((arg1 as any).object) as any;
      const obj2 = ev.evaluate((arg2 as any).object) as any;
      const prop1 = (arg1 as any).property as string;
      const prop2 = (arg2 as any).property as string;
      const objName1 = (arg1 as any).object?.kind === "Identifier" ? (arg1 as any).object.name : "";
      const objName2 = (arg2 as any).object?.kind === "Identifier" ? (arg2 as any).object.name : "";
      const label1 = objName1 ? `${objName1}.${prop1}` : prop1;
      const label2 = objName2 ? `${objName2}.${prop2}` : prop2;
      if (obj1 && obj2) {
        const tmp = obj1[prop1];
        obj1[prop1] = obj2[prop2];
        obj2[prop2] = tmp;
        this.eventEmitter.emit(callNode.line, EventType.SWAP, {
          variable: `${label1}, ${label2}`,
          targets: [label1, label2],
          values: [obj1[prop1], obj2[prop2]],
        });
      }
    }
    return undefined;
  }

  public nativeContainerAlgorithm(
    fn: string,
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
  ): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return undefined;
    const { arr: fullArr, start, end, isStr, varName } = range;
    const arr = fullArr.slice(start, end);
    if (fn === "reverse") {
      arr.reverse();
      for (let i = 0; i < arr.length; i++) fullArr[start + i] = arr[i];
      if (isStr) {
        if (varName) {
          try {
            this.callStack.peek().scopeManager.assignVariable(varName, fullArr.join(""));
          } catch {}
        }
        this.updateStringInScope(callNode, ev, fullArr.join(""));
      }
      this.emitContainerMutation(callNode.line, varName, fullArr);
      return undefined;
    }
    if (fn === "max_element") return Math.max(...arr);
    if (fn === "min_element") return Math.min(...arr);
    if (fn === "accumulate") {
      const init = ev.evaluate(callNode.arguments[2]) as number;
      return arr.reduce((acc: number, val: number) => acc + val, init);
    }
    return undefined;
  }

  public nativeSort(fn: string, callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return undefined;
    const { arr: fullArr, start, end, isStr, varName } = range;
    const arr = fullArr.slice(start, end);
    if (callNode.arguments.length >= 3) {
      const cmp = ev.evaluate(callNode.arguments[2]);
      if (typeof cmp === "function") {
        arr.sort((a, b) => {
          const ab = (cmp as Function)(a, b);
          if (typeof ab === "boolean") {
            if (ab) return -1;
            const ba = (cmp as Function)(b, a);
            return ba ? 1 : 0;
          }
          return ab as number;
        });
      } else {
        arr.sort((a, b) => a - b);
      }
    } else {
      arr.sort((a, b) => {
        if (Array.isArray(a) && Array.isArray(b)) {
          for (let i = 0; i < Math.min(a.length, b.length); i++) {
            if (a[i] !== b[i]) return a[i] < b[i] ? -1 : a[i] > b[i] ? 1 : 0;
          }
          return a.length - b.length;
        }
        if (typeof a === "string" && typeof b === "string") {
          return a < b ? -1 : a > b ? 1 : 0;
        }
        return (a as any) - (b as any);
      });
    }
    for (let i = 0; i < arr.length; i++) fullArr[start + i] = arr[i];
    if (isStr) {
      if (varName) {
        try {
          this.callStack.peek().scopeManager.assignVariable(varName, fullArr.join(""));
        } catch {}
      }
      this.updateStringInScope(callNode, ev, fullArr.join(""));
    }
    this.emitContainerMutation(callNode.line, varName, fullArr);
    this.eventEmitter.emit(callNode.line, EventType.FUNCTION_CALL, { function: fn, args: [] });
    this.eventEmitter.emit(callNode.line, EventType.FUNCTION_RETURN, {
      function: fn,
      returnValue: undefined,
    });
    return undefined;
  }

  public nativeFill(fn: string, callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const arr = this.resolveContainerArray(callNode, ev);
    if (!arr) return undefined;
    const fillVal = ev.evaluate(callNode.arguments[2]);
    if (fn === "fill_n") {
      const n = ev.evaluate(callNode.arguments[1]) as number;
      for (let i = 0; i < n && i < arr.length; i++) arr[i] = fillVal;
    } else {
      arr.fill(fillVal);
    }
    return undefined;
  }

  public nativeCount(fn: string, callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const arr = this.resolveContainerArray(callNode, ev);
    if (!arr) return 0;
    if (fn === "count") {
      const val = ev.evaluate(callNode.arguments[2]);
      return arr.filter((x: any) => x === val).length;
    }
    const pred = ev.evaluate(callNode.arguments[2]);
    return typeof pred === "function" ? arr.filter((x: any) => (pred as Function)(x)).length : 0;
  }

  public nativeFind(
    byPredicate: boolean,
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
  ): CppValue {
    const arr = this.resolveContainerArray(callNode, ev);
    if (!arr) return -1;
    const needle = ev.evaluate(callNode.arguments[2]);
    if (byPredicate) {
      return typeof needle === "function" ? arr.findIndex((x: any) => (needle as Function)(x)) : -1;
    }
    return arr.indexOf(needle);
  }

  public nativeQuantifier(
    kind: "all" | "any" | "none",
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
  ): CppValue {
    const arr = this.resolveContainerArray(callNode, ev);
    if (!arr) return kind === "all" || kind === "none";
    const pred = ev.evaluate(callNode.arguments[2]);
    if (typeof pred !== "function") return false;
    const fn = pred as Function;
    if (kind === "all") return arr.every((x: any) => fn(x));
    if (kind === "any") return arr.some((x: any) => fn(x));
    return arr.every((x: any) => !fn(x));
  }

  public nativeForEach(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const arr = this.resolveContainerArray(callNode, ev);
    const func = ev.evaluate(callNode.arguments[2]);
    if (arr && typeof func === "function") arr.forEach((x: any) => (func as Function)(x));
    return undefined;
  }

  public nativeTransform(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const src = this.resolveContainerArray(callNode, ev, 0);
    const func = ev.evaluate(callNode.arguments[callNode.arguments.length - 1]);
    if (!src || typeof func !== "function") return undefined;
    const mapped = src.map((x: any) => (func as Function)(x));
    mapped.forEach((v: any, i: number) => {
      src[i] = v;
    });
    return undefined;
  }

  public nativeRemoveIf(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const arr = this.resolveContainerArray(callNode, ev);
    const pred = ev.evaluate(callNode.arguments[2]);
    if (!arr || typeof pred !== "function") return arr?.length ?? 0;
    const filtered = arr.filter((x: any) => !(pred as Function)(x));
    arr.splice(0, arr.length, ...filtered);
    return arr.length;
  }

  public nativeIota(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const arr = this.resolveContainerArray(callNode, ev);
    const init = ev.evaluate(callNode.arguments[2]) as number;
    if (arr)
      arr.forEach((_: any, i: number) => {
        arr[i] = init + i;
      });
    return undefined;
  }

  public nativeRotate(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const arr = this.resolveContainerArray(callNode, ev);
    const midVal = callNode.arguments[1];
    if (!arr || !midVal) return undefined;
    let mid: number;
    if (midVal.kind === "BinaryExpression") {
      mid = ev.evaluate(midVal) as number;
    } else {
      mid = ev.evaluate(midVal) as number;
    }
    if (mid > 0 && mid < arr.length) {
      arr.push(...arr.splice(0, mid));
    }
    return undefined;
  }

  public nativeCopy(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const src = this.resolveContainerArray(callNode, ev, 0);
    const dest = callNode.arguments[2];
    if (!src || !dest) return undefined;
    const destObj =
      dest.kind === "MethodCall" ? ev.evaluate((dest as any).object) : ev.evaluate(dest);
    const destArr = Array.isArray(destObj) ? destObj : (destObj as any)?.data;
    if (destArr)
      src.forEach((v: any, i: number) => {
        destArr[i] = v;
      });
    return undefined;
  }

  public nativePartition(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const arr = this.resolveContainerArray(callNode, ev);
    const pred = ev.evaluate(callNode.arguments[2]);
    if (!arr || typeof pred !== "function") return arr?.length ?? 0;
    const trueGroup = arr.filter((x: any) => (pred as Function)(x));
    const falseGroup = arr.filter((x: any) => !(pred as Function)(x));
    const pivot = trueGroup.length;
    arr.splice(0, arr.length, ...trueGroup, ...falseGroup);
    return pivot;
  }

  public nativeUnique(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const arr = this.resolveContainerArray(callNode, ev);
    if (!arr) return 0;
    const filtered = arr.filter((v: any, i: number) => i === 0 || v !== arr[i - 1]);
    arr.splice(0, arr.length, ...filtered);
    return arr.length;
  }

  public nativePermutation(
    fn: string,
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
  ): CppValue {
    const arr = this.resolveContainerArray(callNode, ev);
    if (!arr) return false;
    const n = arr.length;
    let i = n - 2;
    const isNext = fn === "next_permutation";
    while (i >= 0 && (isNext ? arr[i] >= arr[i + 1] : arr[i] <= arr[i + 1])) i--;
    if (i < 0) {
      arr.reverse();
      return false;
    }
    let j = n - 1;
    while (isNext ? arr[j] <= arr[i] : arr[j] >= arr[i]) j--;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    arr.splice(i + 1, n - i - 1, ...arr.slice(i + 1).reverse());
    return true;
  }

  public nativeBinaryBound(
    fn: string,
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
  ): CppValue {
    const arr = this.resolveContainerArray(callNode, ev) as number[];
    const val = ev.evaluate(callNode.arguments[2]) as number;
    if (!arr) return 0;
    let lo = 0,
      hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      (fn === "lower_bound" ? arr[mid] < val : arr[mid] <= val) ? (lo = mid + 1) : (hi = mid);
    }
    return lo;
  }

  public nativeBinarySearch(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const arr = this.resolveContainerArray(callNode, ev) as any[];
    const val = ev.evaluate(callNode.arguments[2])!;
    if (!arr) return false;
    let lo = 0,
      hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (arr[mid] < val) lo = mid + 1;
      else if (arr[mid] > val) hi = mid;
      else return true;
    }
    return false;
  }
}
