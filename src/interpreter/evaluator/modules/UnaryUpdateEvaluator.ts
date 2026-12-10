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
        return argRes; // Dereference — no-op in duck-typed JS
      case "&":
        if (expr.argument.kind === "Identifier") {
          const varName = (expr.argument as any).name;
          const sym = this.scopeManager.getVariable(varName);
          return { type: `${sym.type}*`, value: sym.value };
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
      targetObject = this.evaluator.evaluate((node.argument as any).object);
      targetKey = this.evaluator.evaluate((node.argument as any).index) as string | number;

      if (!targetObject || targetKey === null || targetKey === undefined) {
        throw new Error(
          `Memory Access Violation at line ${node.line}: ` + `Invalid subscript update target.`,
        );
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
}
