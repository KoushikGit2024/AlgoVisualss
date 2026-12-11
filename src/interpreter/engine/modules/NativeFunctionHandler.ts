import {
  isIterator,
  createArrayIterator,
  createStringIterator,
  advanceIterator,
} from "./IteratorFactory";
import { cloneRuntimeValue, cppStructEquals, cppCompare } from "../../utils/helpers";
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
    if (fn === "max_element" || fn === "min_element") {
      if (start >= end) {
        return isStr
          ? createStringIterator(fullArr.join(""), end)
          : createArrayIterator(fullArr, end);
      }
      const cmp = callNode.arguments.length >= 3 ? ev.evaluate(callNode.arguments[2]) : null;
      let bestIdx = start;
      for (let i = start + 1; i < end; i++) {
        if (fn === "max_element") {
          if (this.cmpLess(cmp, fullArr[bestIdx], fullArr[i])) bestIdx = i;
        } else {
          if (this.cmpLess(cmp, fullArr[i], fullArr[bestIdx])) bestIdx = i;
        }
      }
      return isStr
        ? createStringIterator(fullArr.join(""), bestIdx)
        : createArrayIterator(fullArr, bestIdx);
    }
    if (fn === "accumulate") {
      let acc: any = ev.evaluate(callNode.arguments[2]);
      const binOp = callNode.arguments.length >= 4 ? ev.evaluate(callNode.arguments[3]) : null;
      for (let i = 0; i < arr.length; i++) {
        acc = typeof binOp === "function" ? (binOp as Function)(acc, arr[i]) : acc + arr[i];
      }
      return acc;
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
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return undefined;
    const { arr, start, end, isStr, varName } = range;
    const fillVal = ev.evaluate(callNode.arguments[2]);
    if (fn === "fill_n") {
      const n = Math.max(0, Number(ev.evaluate(callNode.arguments[1])) || 0);
      const limit = Math.min(arr.length, start + n);
      for (let i = start; i < limit; i++) arr[i] = cloneRuntimeValue(fillVal);
    } else {
      for (let i = start; i < end; i++) arr[i] = cloneRuntimeValue(fillVal);
    }
    this.writeBackIfString(isStr, callNode, ev, varName, arr);
    this.emitContainerMutation(callNode.line, varName, arr);
    return undefined;
  }

  public nativeMemset(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    if (callNode.arguments.length < 2) return undefined;
    const target = ev.evaluate(callNode.arguments[0]);
    const rawByte = Number(ev.evaluate(callNode.arguments[1])) & 0xff;
    // Standard C++ 4-byte int pattern: 0 -> 0, 0xff (-1) -> -1, 0x3f -> 0x3f3f3f3f (1061109567)
    const intFillVal = (rawByte << 24) | (rawByte << 16) | (rawByte << 8) | rawByte;
    const charFillVal = String.fromCharCode(rawByte);

    const fillRecursive = (node: any): void => {
      if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i++) {
          if (
            Array.isArray(node[i]) ||
            (node[i] && typeof node[i] === "object" && Array.isArray(node[i].data))
          ) {
            fillRecursive(node[i]);
          } else if (typeof node[i] === "string" && node[i].length <= 1) {
            node[i] = charFillVal;
          } else {
            node[i] = intFillVal;
          }
        }
      } else if (node && typeof node === "object" && Array.isArray(node.data)) {
        fillRecursive(node.data);
      }
    };

    fillRecursive(target);
    const arg0 = callNode.arguments[0];
    if (arg0?.kind === "Identifier") {
      this.eventEmitter.emit(callNode.line, EventType.ASSIGNMENT, {
        variable: (arg0 as any).name,
        value: target,
      });
    }
    return target;
  }

  private cmpLess(cmp: any, a: any, b: any): boolean {
    if (typeof cmp === "function") {
      const res = (cmp as Function)(a, b);
      return typeof res === "boolean" ? res : Number(res) < 0;
    }
    return cppCompare(a, b) < 0;
  }

  private writeBackIfString(
    isStr: boolean,
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
    varName: string | undefined,
    chars: any[],
  ): void {
    if (!isStr) return;
    const joined = chars.join("");
    if (varName) {
      try {
        this.callStack.peek().scopeManager.assignVariable(varName, joined);
      } catch {}
    }
    this.updateStringInScope(callNode, ev, joined);
  }

  public nativeCount(fn: string, callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return 0;
    const slice = range.arr.slice(range.start, range.end);
    if (fn === "count") {
      const val = ev.evaluate(callNode.arguments[2]);
      return slice.filter((x: any) => cppStructEquals(x, val)).length;
    }
    const pred = ev.evaluate(callNode.arguments[2]);
    return typeof pred === "function" ? slice.filter((x: any) => (pred as Function)(x)).length : 0;
  }

  public nativeFind(
    byPredicate: boolean,
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
  ): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return -1;
    const { arr, start, end } = range;
    const needle = ev.evaluate(callNode.arguments[2]);
    let foundIdx = end;
    for (let i = start; i < end; i++) {
      if (byPredicate) {
        if (typeof needle === "function" && (needle as Function)(arr[i])) {
          foundIdx = i;
          break;
        }
      } else if (cppStructEquals(arr[i], needle)) {
        foundIdx = i;
        break;
      }
    }
    return range.isStr
      ? createStringIterator(arr.join(""), foundIdx)
      : createArrayIterator(arr, foundIdx);
  }

  public nativeQuantifier(
    kind: "all" | "any" | "none",
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
  ): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return kind === "all" || kind === "none";
    const pred = ev.evaluate(callNode.arguments[2]);
    if (typeof pred !== "function") return false;
    const slice = range.arr.slice(range.start, range.end);
    const fn = pred as Function;
    if (kind === "all") return slice.every((x: any) => fn(x));
    if (kind === "any") return slice.some((x: any) => fn(x));
    return slice.every((x: any) => !fn(x));
  }

  public nativeForEach(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    const func = ev.evaluate(callNode.arguments[2]);
    if (range && typeof func === "function") {
      for (let i = range.start; i < range.end; i++) {
        (func as Function)(range.arr[i]);
      }
    }
    return undefined;
  }

  public nativeTransform(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    const argc = callNode.arguments.length;
    if (!range || argc < 4) return undefined;
    const func = ev.evaluate(callNode.arguments[argc - 1]);
    if (typeof func !== "function") return undefined;
    const { arr: src1, start: s1, end: e1 } = range;
    const len = e1 - s1;

    let src2: any[] | null = null;
    let s2 = 0;
    const dstArgIdx = argc >= 5 ? 3 : 2;
    if (argc >= 5) {
      const it2 = ev.evaluate(callNode.arguments[2]);
      if (isIterator(it2)) {
        if (it2.__iterKind === "string" && typeof it2.__targetStr === "string") {
          src2 = it2.__targetStr.split("");
          s2 = it2.__iterIndex;
        } else if (it2.__targetArr) {
          src2 = it2.__targetArr;
          s2 = it2.__iterIndex;
        }
      }
    }

    const dstIt = ev.evaluate(callNode.arguments[dstArgIdx]);
    let dstArr: any[] | null = null;
    let dstStart = 0;
    let dstIsStr = false;
    let dstVarName: string | undefined = undefined;
    const dstArgNode: any = callNode.arguments[dstArgIdx];
    if (dstArgNode?.kind === "MethodCall" && dstArgNode.object?.kind === "Identifier") {
      dstVarName = dstArgNode.object.name;
    }
    if (isIterator(dstIt)) {
      if (dstIt.__containerName) dstVarName = dstIt.__containerName;
      if (dstIt.__iterKind === "string" && typeof dstIt.__targetStr === "string") {
        dstArr = dstIt.__targetStr.split("");
        dstStart = dstIt.__iterIndex;
        dstIsStr = true;
      } else if (dstIt.__targetArr) {
        dstArr = dstIt.__targetArr;
        dstStart = dstIt.__iterIndex;
      }
    }
    if (!dstArr) {
      dstArr = src1;
      dstStart = s1;
      dstIsStr = range.isStr;
      dstVarName = range.varName;
    }

    const results: any[] = [];
    for (let i = 0; i < len; i++) {
      results.push(
        src2 ? (func as Function)(src1[s1 + i], src2[s2 + i]) : (func as Function)(src1[s1 + i]),
      );
    }
    for (let i = 0; i < results.length; i++) {
      dstArr[dstStart + i] = results[i];
    }
    if (dstIsStr) {
      const joined = dstArr.join("");
      if (dstVarName) {
        try {
          this.callStack.peek().scopeManager.assignVariable(dstVarName, joined);
        } catch {}
      }
      this.updateStringInScope(callNode, ev, joined, dstArgIdx);
    }
    this.emitContainerMutation(callNode.line, dstVarName, dstArr);
    return dstIsStr
      ? createStringIterator(dstArr.join(""), dstStart + results.length)
      : createArrayIterator(dstArr, dstStart + results.length);
  }

  public nativeRemoveIf(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    const pred = ev.evaluate(callNode.arguments[2]);
    if (!range || typeof pred !== "function") {
      return range
        ? range.isStr
          ? createStringIterator(range.arr.join(""), range.end)
          : createArrayIterator(range.arr, range.end)
        : 0;
    }
    const { arr, start, end, isStr, varName } = range;
    let writeIdx = start;
    for (let i = start; i < end; i++) {
      if (!(pred as Function)(arr[i])) {
        arr[writeIdx++] = arr[i];
      }
    }
    this.writeBackIfString(isStr, callNode, ev, varName, arr);
    this.emitContainerMutation(callNode.line, varName, arr);
    return isStr
      ? createStringIterator(arr.join(""), writeIdx)
      : createArrayIterator(arr, writeIdx);
  }

  public nativeIota(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return undefined;
    const { arr, start, end, varName } = range;
    const init = Number(ev.evaluate(callNode.arguments[2])) || 0;
    for (let i = start; i < end; i++) {
      arr[i] = init + (i - start);
    }
    this.emitContainerMutation(callNode.line, varName, arr);
    return undefined;
  }

  public nativeRotate(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    if (callNode.arguments.length < 3) return undefined;
    const v0 = ev.evaluate(callNode.arguments[0]);
    const v1 = ev.evaluate(callNode.arguments[1]);
    const v2 = ev.evaluate(callNode.arguments[2]);
    if (!isIterator(v0)) return undefined;
    const isStr = v0.__iterKind === "string" && typeof v0.__targetStr === "string";
    const arr = isStr ? v0.__targetStr!.split("") : v0.__targetArr;
    if (!arr) return undefined;
    const start = Math.max(0, Math.min(arr.length, v0.__iterIndex));
    const mid = isIterator(v1)
      ? Math.max(start, Math.min(arr.length, v1.__iterIndex))
      : Math.max(start, Math.min(arr.length, Number(v1) || start));
    const end = isIterator(v2) ? Math.max(mid, Math.min(arr.length, v2.__iterIndex)) : arr.length;
    if (mid > start && mid < end) {
      const rotated = [...arr.slice(mid, end), ...arr.slice(start, mid)];
      for (let i = 0; i < rotated.length; i++) arr[start + i] = rotated[i];
    }
    const arg0: any = callNode.arguments[0];
    const varName =
      v0.__containerName ??
      (arg0?.kind === "MethodCall" && arg0.object?.kind === "Identifier"
        ? arg0.object.name
        : undefined);
    this.writeBackIfString(isStr, callNode, ev, varName, arr);
    this.emitContainerMutation(callNode.line, varName, arr);
    return isStr
      ? createStringIterator(arr.join(""), start + (end - mid))
      : createArrayIterator(arr, start + (end - mid));
  }

  public nativeCopy(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range || callNode.arguments.length < 3) return undefined;
    const { arr: src, start, end } = range;
    const dstIt = ev.evaluate(callNode.arguments[2]);
    let dstArr: any[] | null = null;
    let dstStart = 0;
    let dstIsStr = false;
    let dstVarName: string | undefined = undefined;
    const dstArgNode: any = callNode.arguments[2];
    if (dstArgNode?.kind === "MethodCall" && dstArgNode.object?.kind === "Identifier") {
      dstVarName = dstArgNode.object.name;
    }
    if (isIterator(dstIt)) {
      if (dstIt.__containerName) dstVarName = dstIt.__containerName;
      if (dstIt.__iterKind === "string" && typeof dstIt.__targetStr === "string") {
        dstArr = dstIt.__targetStr.split("");
        dstStart = dstIt.__iterIndex;
        dstIsStr = true;
      } else if (dstIt.__targetArr) {
        dstArr = dstIt.__targetArr;
        dstStart = dstIt.__iterIndex;
      }
    } else if (Array.isArray(dstIt)) {
      dstArr = dstIt;
    } else if (dstIt && typeof dstIt === "object" && Array.isArray((dstIt as any).data)) {
      dstArr = (dstIt as any).data;
    }
    if (!dstArr) return undefined;
    const len = end - start;
    const copied = src.slice(start, end).map((v) => cloneRuntimeValue(v));
    for (let i = 0; i < len; i++) {
      dstArr[dstStart + i] = copied[i];
    }
    if (dstIsStr) {
      const joined = dstArr.join("");
      if (dstVarName) {
        try {
          this.callStack.peek().scopeManager.assignVariable(dstVarName, joined);
        } catch {}
      }
      this.updateStringInScope(callNode, ev, joined, 2);
    }
    this.emitContainerMutation(callNode.line, dstVarName, dstArr);
    return dstIsStr
      ? createStringIterator(dstArr.join(""), dstStart + len)
      : createArrayIterator(dstArr, dstStart + len);
  }

  public nativePartition(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    const pred = ev.evaluate(callNode.arguments[2]);
    if (!range || typeof pred !== "function") {
      return range ? createArrayIterator(range.arr, range.end) : 0;
    }
    const { arr, start, end, isStr, varName } = range;
    const slice = arr.slice(start, end);
    const trueGroup = slice.filter((x: any) => (pred as Function)(x));
    const falseGroup = slice.filter((x: any) => !(pred as Function)(x));
    const combined = [...trueGroup, ...falseGroup];
    for (let i = 0; i < combined.length; i++) arr[start + i] = combined[i];
    this.writeBackIfString(isStr, callNode, ev, varName, arr);
    this.emitContainerMutation(callNode.line, varName, arr);
    const pivot = start + trueGroup.length;
    return isStr ? createStringIterator(arr.join(""), pivot) : createArrayIterator(arr, pivot);
  }

  public nativeUnique(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return 0;
    const { arr, start, end, isStr, varName } = range;
    if (start >= end) {
      return isStr ? createStringIterator(arr.join(""), end) : createArrayIterator(arr, end);
    }
    let writeIdx = start + 1;
    for (let i = start + 1; i < end; i++) {
      if (!cppStructEquals(arr[i], arr[writeIdx - 1])) {
        arr[writeIdx++] = arr[i];
      }
    }
    this.writeBackIfString(isStr, callNode, ev, varName, arr);
    this.emitContainerMutation(callNode.line, varName, arr);
    return isStr
      ? createStringIterator(arr.join(""), writeIdx)
      : createArrayIterator(arr, writeIdx);
  }

  public nativePermutation(
    fn: string,
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
  ): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return false;
    const { arr, start, end, isStr, varName } = range;
    const cmp = callNode.arguments.length >= 3 ? ev.evaluate(callNode.arguments[2]) : null;
    const len = end - start;
    if (len <= 1) return false;
    const isNext = fn === "next_permutation";
    const sub = arr.slice(start, end);
    let i = len - 2;
    while (
      i >= 0 &&
      (isNext ? !this.cmpLess(cmp, sub[i], sub[i + 1]) : !this.cmpLess(cmp, sub[i + 1], sub[i]))
    ) {
      i--;
    }
    if (i < 0) {
      sub.reverse();
      for (let k = 0; k < len; k++) arr[start + k] = sub[k];
      this.writeBackIfString(isStr, callNode, ev, varName, arr);
      this.emitContainerMutation(callNode.line, varName, arr);
      return false;
    }
    let j = len - 1;
    while (isNext ? !this.cmpLess(cmp, sub[i], sub[j]) : !this.cmpLess(cmp, sub[j], sub[i])) {
      j--;
    }
    [sub[i], sub[j]] = [sub[j], sub[i]];
    sub.splice(i + 1, len - i - 1, ...sub.slice(i + 1).reverse());
    for (let k = 0; k < len; k++) arr[start + k] = sub[k];
    this.writeBackIfString(isStr, callNode, ev, varName, arr);
    this.emitContainerMutation(callNode.line, varName, arr);
    return true;
  }

  public nativeBinaryBound(
    fn: string,
    callNode: IRFunctionCall,
    ev: ExpressionEvaluator,
  ): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return 0;
    const { arr, start, end, isStr } = range;
    const val = ev.evaluate(callNode.arguments[2]);
    const cmp = callNode.arguments.length >= 4 ? ev.evaluate(callNode.arguments[3]) : null;
    let lo = start;
    let hi = end;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      const moveRight =
        fn === "lower_bound" ? this.cmpLess(cmp, arr[mid], val) : !this.cmpLess(cmp, val, arr[mid]);
      if (moveRight) lo = mid + 1;
      else hi = mid;
    }
    return isStr ? createStringIterator(arr.join(""), lo) : createArrayIterator(arr, lo);
  }

  public nativeBinarySearch(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return false;
    const { arr, start, end } = range;
    const val = ev.evaluate(callNode.arguments[2]);
    const cmp = callNode.arguments.length >= 4 ? ev.evaluate(callNode.arguments[3]) : null;
    let lo = start;
    let hi = end;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (this.cmpLess(cmp, arr[mid], val)) lo = mid + 1;
      else hi = mid;
    }
    return lo < end && !this.cmpLess(cmp, val, arr[lo]);
  }

  // ── Phase 3: <iterator> helpers (next, prev, advance, distance) ──────────

  public nativeIterStep(dir: 1 | -1, callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const it = ev.evaluate(callNode.arguments[0]);
    const n = callNode.arguments.length >= 2 ? Number(ev.evaluate(callNode.arguments[1])) : 1;
    const delta = dir * (Number.isFinite(n) ? Math.trunc(n) : 1);
    if (isIterator(it)) {
      return advanceIterator(it, delta) as any;
    }
    return (Number(it) || 0) + delta;
  }

  public nativeAdvance(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    if (callNode.arguments.length < 2) return undefined;
    const arg0 = callNode.arguments[0];
    const it = ev.evaluate(arg0);
    const delta = Math.trunc(Number(ev.evaluate(callNode.arguments[1])) || 0);
    const nextVal = isIterator(it)
      ? (advanceIterator(it, delta) as any)
      : (Number(it) || 0) + delta;
    if (arg0.kind === "Identifier") {
      let varName = (arg0 as any).name as string;
      let targetScope = this.callStack.peek().scopeManager;
      try {
        let sym = targetScope.getVariable(varName);
        const seen = new Set<any>();
        while (sym.value && typeof sym.value === "object" && "__ref" in (sym.value as any)) {
          if (seen.has(sym.value)) break;
          seen.add(sym.value);
          varName = (sym.value as any).__ref;
          targetScope = (sym.value as any).__callerScope;
          sym = targetScope.getVariable(varName);
        }
        targetScope.assignVariable(varName, nextVal);
        this.eventEmitter.emit(callNode.line, EventType.ASSIGNMENT, {
          variable: varName,
          value: nextVal,
        });
      } catch {}
    }
    return undefined;
  }

  public nativeDistance(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    if (callNode.arguments.length < 2) return 0;
    const first = ev.evaluate(callNode.arguments[0]);
    const last = ev.evaluate(callNode.arguments[1]);
    if (isIterator(first) && isIterator(last)) {
      return last.__iterIndex - first.__iterIndex;
    }
    return (Number(last) || 0) - (Number(first) || 0);
  }

  // ── Phase 4: <algorithm>, <numeric>, <cstring> helpers ───────────────────

  public nativeRemove(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return 0;
    const { arr, start, end, isStr, varName } = range;
    const val = ev.evaluate(callNode.arguments[2]);
    let writeIdx = start;
    for (let i = start; i < end; i++) {
      if (!cppStructEquals(arr[i], val)) {
        arr[writeIdx++] = arr[i];
      }
    }
    this.writeBackIfString(isStr, callNode, ev, varName, arr);
    this.emitContainerMutation(callNode.line, varName, arr);
    return isStr
      ? createStringIterator(arr.join(""), writeIdx)
      : createArrayIterator(arr, writeIdx);
  }

  public nativeIsSorted(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range) return true;
    const { arr, start, end } = range;
    const cmp = callNode.arguments.length >= 3 ? ev.evaluate(callNode.arguments[2]) : null;
    for (let i = start + 1; i < end; i++) {
      if (this.cmpLess(cmp, arr[i], arr[i - 1])) return false;
    }
    return true;
  }

  public nativePartialOrNthSort(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    if (callNode.arguments.length < 3) return undefined;
    const v0 = ev.evaluate(callNode.arguments[0]);
    const v2 = ev.evaluate(callNode.arguments[2]);
    if (!isIterator(v0)) return undefined;
    const isStr = v0.__iterKind === "string" && typeof v0.__targetStr === "string";
    const arr = isStr ? v0.__targetStr!.split("") : v0.__targetArr;
    if (!arr) return undefined;
    const start = Math.max(0, Math.min(arr.length, v0.__iterIndex));
    const end = isIterator(v2) ? Math.max(start, Math.min(arr.length, v2.__iterIndex)) : arr.length;
    const cmp = callNode.arguments.length >= 4 ? ev.evaluate(callNode.arguments[3]) : null;
    const slice = arr.slice(start, end);
    slice.sort((a: any, b: any) =>
      this.cmpLess(cmp, a, b) ? -1 : this.cmpLess(cmp, b, a) ? 1 : 0,
    );
    for (let i = 0; i < slice.length; i++) arr[start + i] = slice[i];
    const arg0: any = callNode.arguments[0];
    const varName =
      v0.__containerName ??
      (arg0?.kind === "MethodCall" && arg0.object?.kind === "Identifier"
        ? arg0.object.name
        : undefined);
    this.writeBackIfString(isStr, callNode, ev, varName, arr);
    this.emitContainerMutation(callNode.line, varName, arr);
    return undefined;
  }

  public nativeReplace(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range || callNode.arguments.length < 4) return undefined;
    const { arr, start, end, isStr, varName } = range;
    const oldVal = ev.evaluate(callNode.arguments[2]);
    const newVal = ev.evaluate(callNode.arguments[3]);
    for (let i = start; i < end; i++) {
      if (cppStructEquals(arr[i], oldVal)) arr[i] = cloneRuntimeValue(newVal);
    }
    this.writeBackIfString(isStr, callNode, ev, varName, arr);
    this.emitContainerMutation(callNode.line, varName, arr);
    return undefined;
  }

  public nativeEqual(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range || callNode.arguments.length < 3) return false;
    const { arr: arr1, start: s1, end: e1 } = range;
    const v2 = ev.evaluate(callNode.arguments[2]);
    let arr2: any[] | null = null;
    let s2 = 0;
    if (isIterator(v2)) {
      if (v2.__iterKind === "string" && typeof v2.__targetStr === "string") {
        arr2 = v2.__targetStr.split("");
        s2 = v2.__iterIndex;
      } else if (v2.__targetArr) {
        arr2 = v2.__targetArr;
        s2 = v2.__iterIndex;
      }
    }
    if (!arr2) return false;
    const len = e1 - s1;
    let pred: Function | null = null;
    if (callNode.arguments.length >= 4) {
      const v3 = ev.evaluate(callNode.arguments[3]);
      if (isIterator(v3)) {
        const len2 = Math.max(0, v3.__iterIndex - s2);
        if (len2 !== len) return false;
        if (callNode.arguments.length >= 5) {
          const v4 = ev.evaluate(callNode.arguments[4]);
          if (typeof v4 === "function") pred = v4 as Function;
        }
      } else if (typeof v3 === "function") {
        pred = v3 as Function;
      }
    }
    if (s2 + len > arr2.length) return false;
    for (let i = 0; i < len; i++) {
      const a = arr1[s1 + i];
      const b = arr2[s2 + i];
      if (pred ? !pred(a, b) : !cppStructEquals(a, b)) return false;
    }
    return true;
  }

  public nativePartialSum(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    const range = this.resolveIteratorRange(callNode, ev);
    if (!range || callNode.arguments.length < 3) return undefined;
    const { arr, start, end } = range;
    const outIt = ev.evaluate(callNode.arguments[2]);
    const binOp = callNode.arguments.length >= 4 ? ev.evaluate(callNode.arguments[3]) : null;
    let outArr: any[] | null = null;
    let outStart = 0;
    if (isIterator(outIt) && outIt.__targetArr) {
      outArr = outIt.__targetArr;
      outStart = outIt.__iterIndex;
    }
    if (!outArr) return undefined;
    const sums: any[] = [];
    for (let i = start; i < end; i++) {
      if (i === start) {
        sums.push(arr[i]);
      } else if (typeof binOp === "function") {
        sums.push((binOp as Function)(sums[sums.length - 1], arr[i]));
      } else {
        sums.push((Number(sums[sums.length - 1]) || 0) + (Number(arr[i]) || 0));
      }
    }
    for (let i = 0; i < sums.length; i++) {
      outArr[outStart + i] = sums[i];
    }
    if (isIterator(outIt)) {
      this.emitContainerMutation(callNode.line, outIt.__containerName, outArr);
      return createArrayIterator(outArr, outStart + sums.length);
    }
    return undefined;
  }

  public nativeMemcpy(callNode: IRFunctionCall, ev: ExpressionEvaluator): CppValue {
    if (callNode.arguments.length < 2) return undefined;
    const dst = ev.evaluate(callNode.arguments[0]) as any;
    const src = ev.evaluate(callNode.arguments[1]) as any;
    const nBytes =
      callNode.arguments.length >= 3 ? Number(ev.evaluate(callNode.arguments[2])) : Infinity;
    const unwrap = (x: any): any[] | null =>
      Array.isArray(x) ? x : x && typeof x === "object" && Array.isArray(x.data) ? x.data : null;

    const inferElemBytes = (a: any[]): number => {
      for (const el of a) {
        const sub = unwrap(el);
        if (sub) return inferElemBytes(sub);
        if (typeof el === "string" && el.length <= 1) return 1;
        return 4;
      }
      return 4;
    };

    const dstArr = unwrap(dst);
    const srcArr = unwrap(src);
    if (dstArr && srcArr) {
      const elemBytes = inferElemBytes(srcArr);
      let remaining = Number.isFinite(nBytes)
        ? Math.max(0, Math.floor(nBytes / elemBytes))
        : Infinity;
      const copyRecursive = (d: any[], s: any[]): void => {
        const len = Math.min(d.length, s.length);
        for (let i = 0; i < len && remaining > 0; i++) {
          const dSub = unwrap(d[i]);
          const sSub = unwrap(s[i]);
          if (dSub && sSub) {
            copyRecursive(dSub, sSub);
          } else {
            d[i] = cloneRuntimeValue(s[i]);
            remaining--;
          }
        }
      };
      copyRecursive(dstArr, srcArr);
    }
    const arg0 = callNode.arguments[0];
    if (arg0?.kind === "Identifier") {
      this.eventEmitter.emit(callNode.line, EventType.ASSIGNMENT, {
        variable: (arg0 as any).name,
        value: dst,
      });
    }
    return dst;
  }
}
