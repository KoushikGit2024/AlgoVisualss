import { isElemRef, readElemRef, writeElemRef } from "../../engine/modules/ReferenceResolver";
import { isIterator, derefIterator, advanceIterator } from "../../engine/modules/IteratorFactory";
import type { IRUnaryExpression, IRUpdateExpression } from "../../ir/IRNode";
import { EventEmitter } from "../../events/EventEmitter";
import { EventType } from "../../types";
import { ScopeManager } from "../../runtime/ScopeManager";
import type { CppValue, EvalResult, CppType } from "../../types";
import type { ExpressionEvaluator } from "../ExpressionEvaluator";
import { TypeConversion } from "./TypeConversion";

export class UnaryUpdateEvaluator {
  constructor(
    private evaluator: ExpressionEvaluator,
    private scopeManager: ScopeManager,
    private eventEmitter: EventEmitter,
  ) {}

  public evaluateUnary(expr: IRUnaryExpression): CppValue {
    return this.evaluateUnaryTyped(expr).value;
  }

  public evaluateUnaryTyped(expr: IRUnaryExpression): EvalResult {
    if (
      expr.operator === "&" &&
      expr.argument.kind === "Identifier" &&
      (expr.argument as any).name.includes("::")
    ) {
      const full = (expr.argument as any).name as string;
      const idx = full.lastIndexOf("::");
      const className = full.slice(0, idx).trim();
      const memberName = full.slice(idx + 2).trim();
      return {
        type: "auto",
        value: { __memberPtr: true, className, memberName } as any,
      };
    }
    const argRes = this.evaluator.evaluateWithType(expr.argument);
    const argValue = argRes.value;

    switch (expr.operator) {
      case "-":
        return { type: argRes.type, value: -(argValue as number) };
      case "+":
        return { type: argRes.type, value: +(argValue as number) };
      case "!":
        return { type: "bool", value: !argValue };
      case "~":
        return { type: argRes.type, value: ~(argValue as number) }; // Bitwise NOT
      case "*":
        if (isIterator(argValue)) {
          return { type: "unknown", value: derefIterator(argValue) };
        }
        if (argValue && typeof argValue === "object" && (argValue as any).__ptr) {
          const ptr = argValue as any;
          if (ptr.__varName && ptr.__scope) {
            const sym = ptr.__scope.getVariable(ptr.__varName);
            if (isElemRef(sym.value)) {
              return { type: sym.type as CppType, value: readElemRef(sym.value) };
            }
            return { type: sym.type as CppType, value: sym.value };
          }
          if (ptr.__container !== undefined) {
            const c = ptr.__container;
            const elem = Array.isArray(c)
              ? c[ptr.__index]
              : Array.isArray(c?.data)
                ? c.data[ptr.__index]
                : c?.[ptr.__index];
            return { type: "unknown", value: elem };
          }
        }
        return argRes; // Dereference — no-op in duck-typed JS for object pointers
      case "&":
        if (expr.argument.kind === "Identifier") {
          let varName = (expr.argument as any).name as string;
          let targetScope = this.scopeManager;
          let sym = targetScope.getVariable(varName);
          const seen = new Set<any>();
          while (sym.value && typeof sym.value === "object" && "__ref" in (sym.value as any)) {
            if (seen.has(sym.value)) break;
            seen.add(sym.value);
            varName = (sym.value as any).__ref;
            targetScope = (sym.value as any).__callerScope;
            sym = targetScope.getVariable(varName);
          }
          if (sym.value !== null && typeof sym.value === "object" && !isElemRef(sym.value)) {
            return { type: `${sym.type}*`, value: sym.value };
          }
          return {
            type: `${sym.type}*`,
            value: {
              __ptr: true,
              __varName: varName,
              __scope: targetScope,
              valueOf() {
                const s = this.__scope.getVariable(this.__varName);
                return isElemRef(s.value) ? readElemRef(s.value) : s.value;
              },
            } as any,
          };
        }
        if (expr.argument.kind === "SubscriptExpression") {
          const sub = expr.argument as any;
          const container = this.evaluator.evaluate(sub.object);
          const idx = this.evaluator.evaluate(sub.index) as number | string;
          return {
            type: "auto*",
            value: {
              __ptr: true,
              __container: container,
              __index: idx,
              valueOf() {
                const c = this.__container;
                return Array.isArray(c)
                  ? c[this.__index]
                  : Array.isArray(c?.data)
                    ? c.data[this.__index]
                    : c?.[this.__index];
              },
            } as any,
          };
        }
        return argRes;
      default:
        throw new Error(`Runtime Exception: Unsupported unary operator '${expr.operator}'.`);
    }
  }

  public evaluateUpdate(node: IRUpdateExpression): CppValue {
    return this.evaluateUpdateTyped(node).value;
  }

  public evaluateUpdateTyped(node: IRUpdateExpression): EvalResult {
    let currentValue: number = 0;
    let targetObject: any = null;
    let targetKey: string | number | null = null;
    let identifierName: string | null = null;
    let targetScopeManager = this.scopeManager;

    const parseNumber = (rawVal: any): number => {
      if (rawVal && typeof rawVal === "object" && "value" in rawVal) rawVal = rawVal.value;
      if (typeof rawVal === "number") return rawVal;
      if (typeof rawVal === "string" && rawVal.length === 1) return rawVal.charCodeAt(0);
      if (rawVal === undefined || rawVal === null) return 0;
      const n = Number(rawVal);
      return isNaN(n) ? 0 : n;
    };

    if (node.argument.kind === "Identifier") {
      identifierName = (node.argument as any).name;
      try {
        let symbol = this.scopeManager.getVariable(identifierName!);

        const seen = new Set<any>();
        while (
          symbol.value &&
          typeof symbol.value === "object" &&
          "__ref" in (symbol.value as any)
        ) {
          if (seen.has(symbol.value)) break;
          seen.add(symbol.value);
          const refName = (symbol.value as any).__ref as string;
          identifierName = refName;
          targetScopeManager = (symbol.value as any).__callerScope;
          symbol = targetScopeManager.getVariable(identifierName!);
        }

        if (isElemRef(symbol.value)) {
          const elemRef = symbol.value;
          const prevNum = parseNumber(readElemRef(elemRef));
          const nextNum = node.operator === "++" ? prevNum + 1 : prevNum - 1;
          writeElemRef(elemRef, nextNum);
          this.eventEmitter.emit(node.line, EventType.ASSIGNMENT, {
            variable: `${elemRef.__varName}[${elemRef.__index}]`,
            value: nextNum,
          });
          return { type: symbol.type as CppType, value: node.prefix ? nextNum : prevNum };
        }
        if (isIterator(symbol.value)) {
          const delta = node.operator === "++" ? 1 : -1;
          const prevIter = symbol.value;
          const nextIter = advanceIterator(prevIter, delta);
          targetScopeManager.assignVariable(identifierName!, nextIter as any);
          this.eventEmitter.emit(node.line, EventType.ASSIGNMENT, {
            variable: identifierName!,
            value: nextIter as any,
          });
          return { type: "unknown", value: node.prefix ? nextIter : prevIter };
        }
        currentValue = parseNumber(symbol.value);
      } catch (originalError) {
        try {
          const thisSym = this.scopeManager.getVariable("this");
          if (
            thisSym &&
            thisSym.value &&
            typeof thisSym.value === "object" &&
            identifierName! in thisSym.value
          ) {
            targetObject = thisSym.value;
            targetKey = identifierName;
            identifierName = null;
            currentValue = parseNumber(targetObject[targetKey as string]);
          } else {
            throw originalError;
          }
        } catch {
          throw originalError;
        }
      }
    } else if (node.argument.kind === "SubscriptExpression") {
      const subNode = node.argument as any;
      targetObject = this.evaluator.evaluate(subNode.object);
      targetKey = this.evaluator.evaluate(subNode.index) as string | number;

      if (
        targetObject === null ||
        targetObject === undefined ||
        targetKey === null ||
        targetKey === undefined
      ) {
        throw new Error(
          `Memory Access Violation at line ${node.line}: ` + `Invalid subscript update target.`,
        );
      }

      if (typeof targetObject === "string") {
        const idx = typeof targetKey === "string" ? parseInt(targetKey) : (targetKey as number);
        const oldChar = targetObject[idx] ?? "\0";
        const oldCode = oldChar.charCodeAt(0);
        const newCode = node.operator === "++" ? oldCode + 1 : oldCode - 1;
        const newChar = String.fromCharCode(newCode);
        const newStr = targetObject.substring(0, idx) + newChar + targetObject.substring(idx + 1);
        this.writeBackString(subNode.object, newStr, node.line);
        return { type: "char", value: node.prefix ? newChar : oldChar };
      }

      let rawVal: unknown;
      if (targetObject instanceof Map) rawVal = targetObject.get(targetKey);
      else if (Array.isArray(targetObject)) rawVal = targetObject[targetKey as number];
      else if (Array.isArray(targetObject?.data)) rawVal = targetObject.data[targetKey as number];
      else rawVal = targetObject[targetKey as string | number];

      currentValue = parseNumber(rawVal);
    } else if (node.argument.kind === "MemberExpression") {
      targetObject = this.evaluator.evaluate((node.argument as any).object);
      targetKey = (node.argument as any).property as string;

      if (!targetObject) {
        throw new Error(
          `Memory Access Violation at line ${node.line}: ` +
            `Target object is null in update expression.`,
        );
      }
      currentValue = parseNumber(targetObject[targetKey]);
    } else if (
      node.argument.kind === "UnaryExpression" &&
      (node.argument as any).operator === "*"
    ) {
      const ptrVal = this.evaluator.evaluate((node.argument as any).argument) as any;
      if (ptrVal && typeof ptrVal === "object" && ptrVal.__ptr) {
        if (ptrVal.__varName && ptrVal.__scope) {
          identifierName = ptrVal.__varName;
          targetScopeManager = ptrVal.__scope;
          const sym = targetScopeManager.getVariable(identifierName!);
          if (isElemRef(sym.value)) {
            const elemRef = sym.value;
            const prevNum = parseNumber(readElemRef(elemRef));
            const nextNum = node.operator === "++" ? prevNum + 1 : prevNum - 1;
            writeElemRef(elemRef, nextNum);
            this.eventEmitter.emit(node.line, EventType.ASSIGNMENT, {
              variable: `${elemRef.__varName}[${elemRef.__index}]`,
              value: nextNum,
            });
            return { type: sym.type as CppType, value: node.prefix ? nextNum : prevNum };
          }
          currentValue = parseNumber(sym.value);
        } else if (ptrVal.__container !== undefined) {
          targetObject = ptrVal.__container;
          targetKey = ptrVal.__index;
          const rawVal = Array.isArray(targetObject)
            ? targetObject[targetKey as number]
            : Array.isArray(targetObject?.data)
              ? targetObject.data[targetKey as number]
              : targetObject?.[targetKey as string | number];
          currentValue = parseNumber(rawVal);
        }
      } else if (isIterator(ptrVal) && ptrVal.__iterKind === "array" && ptrVal.__targetArr) {
        const arr = ptrVal.__targetArr;
        const realIdx = ptrVal.__reverse ? arr.length - 1 - ptrVal.__iterIndex : ptrVal.__iterIndex;
        targetObject = arr;
        targetKey = realIdx;
        currentValue = parseNumber(arr[realIdx]);
      } else {
        throw new Error(
          `Memory Access Violation at line ${node.line}: ` +
            `Cannot dereference null or non-pointer target in update expression.`,
        );
      }
    } else {
      throw new Error(
        `Syntax Error at line ${node.line}: ` +
          `Update operators (++ / --) require an l-value operand.`,
      );
    }

    const oldValue = currentValue;
    let newValue = node.operator === "++" ? currentValue + 1 : currentValue - 1;
    let resultType: CppType = "unknown";

    if (identifierName) {
      try {
        const symbol = targetScopeManager.getVariable(identifierName);
        resultType = symbol.type;

        if (
          symbol &&
          symbol.value &&
          typeof symbol.value === "object" &&
          (symbol.value as any).__isListIter
        ) {
          const iter = symbol.value as any;
          iter.__iterIndex = newValue;
          iter.__iterValue = iter.__targetArr[iter.__iterIndex];

          this.eventEmitter.emit(node.line, EventType.ASSIGNMENT, {
            target: identifierName,
            value: iter.__iterIndex,
          });
          return {
            type: resultType,
            value: node.prefix ? iter : { ...iter, __iterIndex: currentValue },
          };
        }

        const converted = TypeConversion.convert({ type: "int", value: newValue }, symbol.type);
        newValue = converted.value as number;
      } catch {}
      targetScopeManager.assignVariable(identifierName, newValue);
    } else if (targetObject !== null && targetKey !== null) {
      if (targetObject instanceof Map) {
        targetObject.set(targetKey, newValue);
      } else if (Array.isArray(targetObject)) {
        targetObject[targetKey as number] = newValue;
      } else if (Array.isArray(targetObject?.data)) {
        targetObject.data[targetKey as number] = newValue;
      } else {
        targetObject[targetKey] = newValue;
      }
    }

    this.eventEmitter.emit(node.line, EventType.ASSIGNMENT, {
      target: identifierName ?? String(targetKey),
      value: newValue,
    });

    return { type: resultType, value: node.prefix ? newValue : oldValue };
  }

  private writeBackString(targetExpr: any, newStr: string, line: number): void {
    if (targetExpr.kind === "Identifier") {
      let varName = targetExpr.name as string;
      let targetScope = this.scopeManager;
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
        targetScope.assignVariable(varName, newStr);
      } catch {
        targetScope.defineVariable(varName, "string", newStr);
      }
      this.eventEmitter.emit(line, EventType.ASSIGNMENT, { variable: varName, value: newStr });
    } else if (targetExpr.kind === "SubscriptExpression") {
      const parentObj = this.evaluator.evaluate(targetExpr.object) as any;
      const parentIndex = this.evaluator.evaluate(targetExpr.index) as string | number;
      if (typeof parentObj === "string") {
        const pIndex =
          typeof parentIndex === "string" ? parseInt(parentIndex) : (parentIndex as number);
        const newParentStr =
          parentObj.substring(0, pIndex) + newStr + parentObj.substring(pIndex + 1);
        this.writeBackString(targetExpr.object, newParentStr, line);
      } else if (parentObj !== null && parentObj !== undefined) {
        if (parentObj instanceof Map) parentObj.set(parentIndex, newStr);
        else if (Array.isArray(parentObj)) parentObj[parentIndex as number] = newStr;
        else if (Array.isArray(parentObj.data)) parentObj.data[parentIndex as number] = newStr;
        else parentObj[parentIndex] = newStr;
        this.eventEmitter.emit(line, EventType.ASSIGNMENT, {
          variable: String(parentIndex),
          value: newStr,
        });
      }
    }
  }
}
