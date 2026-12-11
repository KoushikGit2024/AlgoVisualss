import { isElemRef, readElemRef, writeElemRef } from "../../engine/modules/ReferenceResolver";
import { isIterator } from "../../engine/modules/IteratorFactory";
import type {
  IRAssignment,
  IRIdentifier,
  IRSubscriptExpression,
  IRMemberExpression,
  IRUnaryExpression,
  IRExpression,
} from "../../ir/IRNode";
import { EventEmitter } from "../../events/EventEmitter";
import { EventType } from "../../types";
import { ScopeManager } from "../../runtime/ScopeManager";
import type { CppValue, CppType, EvalResult } from "../../types";
import { ExpressionEvaluator } from "../../evaluator/ExpressionEvaluator";
import { TypeConversion } from "../../evaluator/modules/TypeConversion";
import { StreamFormatter } from "../../evaluator/modules/StreamFormatter";
import { cloneRuntimeValue } from "../../utils/helpers";

export class AssignmentExecutor {
  constructor(
    private scopeManager: ScopeManager,
    private evaluator: ExpressionEvaluator,
    private eventEmitter: EventEmitter,
  ) {}

  public executeAssignment(stmt: IRAssignment): void {
    let newEvalRes = this.evaluator.evaluateWithType(stmt.value);
    let newValue = cloneRuntimeValue(newEvalRes.value);
    newEvalRes.value = newValue;

    if (stmt.target.kind === "Identifier") {
      const varName = (stmt.target as IRIdentifier).name;

      let targetVarName = varName;
      let targetScopeManager = this.scopeManager;

      try {
        let symbol = this.scopeManager.getVariable(targetVarName);
        const seen = new Set<any>();
        while (
          symbol.value &&
          typeof symbol.value === "object" &&
          "__ref" in (symbol.value as any)
        ) {
          if (seen.has(symbol.value)) break;
          seen.add(symbol.value);

          targetVarName = (symbol.value as any).__ref;
          targetScopeManager = (symbol.value as any).__callerScope;
          symbol = targetScopeManager.getVariable(targetVarName);
        }
      } catch {}

      let resolvedValue: CppValue;
      try {
        const symbol = targetScopeManager.getVariable(targetVarName);
        if (isElemRef(symbol.value)) {
          const elemRef = symbol.value;
          const existingElem = readElemRef(elemRef);
          const nextVal =
            stmt.operator === "="
              ? newValue
              : this.computeCompoundValue(stmt.operator, existingElem, newEvalRes, symbol.type);
          writeElemRef(elemRef, nextVal);
          this.eventEmitter.emit(stmt.line, EventType.ASSIGNMENT, {
            variable: `${elemRef.__varName}[${elemRef.__index}]`,
            value: nextVal,
          });
          return;
        }
        const existing = symbol.value;
        resolvedValue =
          stmt.operator === "="
            ? newValue
            : this.computeCompoundValue(stmt.operator, existing, newEvalRes, symbol.type);

        resolvedValue = TypeConversion.convert(
          { type: newEvalRes.type, value: resolvedValue },
          symbol.type as CppType,
        ).value;

        targetScopeManager.assignVariable(targetVarName, resolvedValue);
      } catch (e: any) {
        if (e?.constructor?.name === "ConstAssignmentError") throw e;
        resolvedValue = newValue;
        targetScopeManager.defineVariable(targetVarName, "auto", resolvedValue);
      }

      this.eventEmitter.emit(stmt.line, EventType.ASSIGNMENT, {
        variable: varName,
        value: resolvedValue,
      });
    } else if (stmt.target.kind === "SubscriptExpression") {
      const targetNode = stmt.target as IRSubscriptExpression;
      const index = this.evaluator.evaluate(targetNode.index) as string | number;

      const indexVariables: string[] = [];
      let currIndexNode = targetNode.index;
      if (currIndexNode.kind === "Identifier") {
        indexVariables.push((currIndexNode as any).name);
      }

      let currObjNode = targetNode.object;
      while (currObjNode.kind === "SubscriptExpression") {
        const innerSub = currObjNode as IRSubscriptExpression;
        if (innerSub.index.kind === "Identifier") {
          indexVariables.push((innerSub.index as any).name);
        }
        currObjNode = innerSub.object;
      }

      let targetObj: any = null;
      let arrayName =
        currObjNode.kind === "Identifier" ? (currObjNode as IRIdentifier).name : "container";

      if (targetNode.object.kind === "Identifier") {
        try {
          targetObj = this.evaluator.evaluate(targetNode.object);
        } catch {
          targetObj = new Map();
          this.scopeManager.defineVariable(arrayName, "auto", targetObj);
        }
      } else {
        targetObj = this.evaluator.evaluate(targetNode.object);
      }

      if (!targetObj) {
        throw new Error(
          `Memory Access Violation at line ${stmt.line}: ` +
            `Cannot assign to subscript of undefined reference '${arrayName}'.`,
        );
      }

      let existingValue: any = undefined;
      if (stmt.operator !== "=") {
        existingValue = this.readSubscript(targetObj, index);
      }

      let finalValue: CppValue;
      if (typeof targetObj === "string") {
        const i = typeof index === "string" ? parseInt(index) : (index as number);
        let charStr: string;
        if (stmt.operator === "=") {
          charStr = typeof newValue === "number" ? String.fromCharCode(newValue) : String(newValue);
        } else {
          const lhsCode =
            typeof existingValue === "string" && existingValue.length > 0
              ? existingValue.charCodeAt(0)
              : Number(existingValue ?? 0);
          const rhsCode =
            typeof newEvalRes.value === "string" && newEvalRes.value.length === 1
              ? newEvalRes.value.charCodeAt(0)
              : Number(newEvalRes.value);
          const nextCode = Number(
            this.computeCompoundValue(stmt.operator, lhsCode, { type: "int", value: rhsCode }),
          );
          charStr = String.fromCharCode(nextCode);
        }
        finalValue = charStr;
        const newStr = targetObj.substring(0, i) + charStr + targetObj.substring(i + 1);
        this.writeBackString(targetNode.object, newStr, stmt.line);
      } else {
        finalValue =
          stmt.operator === "="
            ? newValue
            : this.computeCompoundValue(stmt.operator, existingValue ?? 0, newEvalRes);
        this.writeSubscript(targetObj, index, finalValue);
      }

      this.eventEmitter.emit(stmt.line, EventType.ASSIGNMENT, {
        variable: `${arrayName}[${index}]`,
        value: finalValue,
        indexVariables: indexVariables.length > 0 ? indexVariables : undefined,
      });
    } else if (stmt.target.kind === "MemberExpression") {
      const targetNode = stmt.target as IRMemberExpression;
      const targetObj = this.evaluator.evaluate(targetNode.object) as any;
      let property: string | number = targetNode.property;

      if (Array.isArray(targetObj)) {
        const fieldMap: Record<string, number> = {
          id: 0,
          value: 1,
          left: 2,
          right: 3,
          x: 0,
          y: 1,
          val: 0,
          next: 1,
          first: 0,
          second: 1,
        };
        if (property in fieldMap) property = fieldMap[property as string];
      }

      if (!targetObj) {
        throw new Error(
          `Memory Access Violation at line ${stmt.line}: ` +
            `Cannot assign property '${property}' on a null or undefined reference.`,
        );
      }

      const existingValue = stmt.operator !== "=" ? targetObj[property] : undefined;
      let finalValue =
        stmt.operator === "="
          ? newValue
          : this.computeCompoundValue(stmt.operator, existingValue ?? 0, newEvalRes);

      const bitWidth = targetObj.__bitWidths?.[property];
      if (typeof bitWidth === "number" && bitWidth > 0 && typeof finalValue === "number") {
        finalValue = finalValue & ((1 << bitWidth) - 1);
      }

      targetObj[property] = finalValue;

      this.eventEmitter.emit(stmt.line, EventType.ASSIGNMENT, {
        variable: String(property),
        value: finalValue,
      });
    } else if (
      stmt.target.kind === "UnaryExpression" &&
      (stmt.target as IRUnaryExpression).operator === "*"
    ) {
      const ptrTarget = this.evaluator.evaluate((stmt.target as IRUnaryExpression).argument) as any;
      if (ptrTarget && typeof ptrTarget === "object" && ptrTarget.__ptr) {
        if (ptrTarget.__varName && ptrTarget.__scope) {
          const targetScope = ptrTarget.__scope as ScopeManager;
          const targetVar = ptrTarget.__varName as string;
          const sym = targetScope.getVariable(targetVar);
          if (isElemRef(sym.value)) {
            const elemRef = sym.value;
            const existingElem = readElemRef(elemRef);
            const nextVal =
              stmt.operator === "="
                ? newValue
                : this.computeCompoundValue(stmt.operator, existingElem, newEvalRes, sym.type);
            writeElemRef(elemRef, nextVal);
            this.eventEmitter.emit(stmt.line, EventType.ASSIGNMENT, {
              variable: `${elemRef.__varName}[${elemRef.__index}]`,
              value: nextVal,
            });
            return;
          }
          let resolved =
            stmt.operator === "="
              ? newValue
              : this.computeCompoundValue(stmt.operator, sym.value, newEvalRes, sym.type);
          resolved = TypeConversion.convert(
            { type: newEvalRes.type, value: resolved },
            sym.type as CppType,
          ).value;
          targetScope.assignVariable(targetVar, resolved);
          this.eventEmitter.emit(stmt.line, EventType.ASSIGNMENT, {
            variable: targetVar,
            value: resolved,
          });
          return;
        }
        if (ptrTarget.__container !== undefined) {
          const existingElem =
            stmt.operator !== "="
              ? this.readSubscript(ptrTarget.__container, ptrTarget.__index)
              : undefined;
          const nextVal =
            stmt.operator === "="
              ? newValue
              : this.computeCompoundValue(stmt.operator, existingElem ?? 0, newEvalRes);
          this.writeSubscript(ptrTarget.__container, ptrTarget.__index, nextVal);
          this.eventEmitter.emit(stmt.line, EventType.ASSIGNMENT, {
            variable: `[${ptrTarget.__index}]`,
            value: nextVal,
          });
          return;
        }
      } else if (
        isIterator(ptrTarget) &&
        ptrTarget.__iterKind === "array" &&
        ptrTarget.__targetArr
      ) {
        const arr = ptrTarget.__targetArr;
        const realIdx = ptrTarget.__reverse
          ? arr.length - 1 - ptrTarget.__iterIndex
          : ptrTarget.__iterIndex;
        const existingElem = stmt.operator !== "=" ? arr[realIdx] : undefined;
        const nextVal =
          stmt.operator === "="
            ? newValue
            : this.computeCompoundValue(stmt.operator, existingElem ?? 0, newEvalRes);
        arr[realIdx] = nextVal;
        this.eventEmitter.emit(stmt.line, EventType.ASSIGNMENT, {
          variable: `${ptrTarget.__containerName ?? "iter"}[${realIdx}]`,
          value: nextVal,
        });
        return;
      }
      throw new Error(
        `Memory Access Violation at line ${stmt.line}: ` +
          `Cannot assign through dereferenced null or invalid pointer.`,
      );
    } else {
      throw new Error(
        `Syntax Error at line ${stmt.line}: ` +
          `Unsupported assignment target kind '${(stmt.target as any).kind}'.`,
      );
    }
  }

  private readSubscript(targetObj: any, index: string | number): any {
    if (targetObj instanceof Map) return targetObj.get(index);
    if (Array.isArray(targetObj)) return targetObj[index as number];
    if (typeof targetObj === "object" && "data" in targetObj && Array.isArray(targetObj.data))
      return targetObj.data[index as number];
    return targetObj[index];
  }

  private writeBackString(targetExpr: IRExpression, newStr: string, line: number): void {
    if (targetExpr.kind === "Identifier") {
      const varName = (targetExpr as IRIdentifier).name;
      try {
        this.scopeManager.assignVariable(varName, newStr);
      } catch {
        this.scopeManager.defineVariable(varName, "string", newStr);
      }
      this.eventEmitter.emit(line, EventType.ASSIGNMENT, { variable: varName, value: newStr });
    } else if (targetExpr.kind === "SubscriptExpression") {
      const subExpr = targetExpr as IRSubscriptExpression;
      const parentObj = this.evaluator.evaluate(subExpr.object) as any;
      const parentIndex = this.evaluator.evaluate(subExpr.index) as string | number;
      if (typeof parentObj === "string") {
        const pIndex =
          typeof parentIndex === "string" ? parseInt(parentIndex) : (parentIndex as number);
        const newParentStr =
          parentObj.substring(0, pIndex) + newStr + parentObj.substring(pIndex + 1);
        this.writeBackString(subExpr.object, newParentStr, line);
      } else if (parentObj !== null && parentObj !== undefined) {
        this.writeSubscript(parentObj, parentIndex, newStr);
        const parentName =
          subExpr.object.kind === "Identifier"
            ? (subExpr.object as IRIdentifier).name
            : "container";
        this.eventEmitter.emit(line, EventType.ASSIGNMENT, {
          variable: `${parentName}[${parentIndex}]`,
          value: newStr,
        });
      }
    }
  }

  private writeSubscript(targetObj: any, index: string | number, value: any): void {
    if (targetObj instanceof Map) {
      targetObj.set(index, value);
    } else if (Array.isArray(targetObj)) {
      targetObj[index as number] = value;
    } else if (
      typeof targetObj === "object" &&
      "data" in targetObj &&
      Array.isArray(targetObj.data)
    ) {
      targetObj.data[index as number] = value;
    } else {
      targetObj[index] = value;
    }
  }

  private computeCompoundValue(
    operator: IRAssignment["operator"],
    existing: any,
    incoming: EvalResult,
    targetType?: string,
  ): CppValue {
    if (operator === "+=" && typeof existing === "string") {
      return existing + StreamFormatter.format(incoming);
    }

    const lhs = Number(existing);
    const rhs = Number(incoming.value);

    switch (operator) {
      case "+=":
        return lhs + rhs;
      case "-=":
        return lhs - rhs;
      case "*=":
        return lhs * rhs;
      case "/=": {
        if (rhs === 0) throw new Error("Math Exception: Division by zero in compound assignment.");
        const isFloat =
          targetType === "double" ||
          targetType === "float" ||
          targetType === "long double" ||
          incoming.type === "double" ||
          incoming.type === "float" ||
          incoming.type === "long double" ||
          !Number.isInteger(lhs) ||
          !Number.isInteger(rhs);
        return isFloat ? lhs / rhs : Math.trunc(lhs / rhs);
      }
      case "%=":
        return lhs % rhs;
      case "&=":
        return lhs & rhs;
      case "|=":
        return lhs | rhs;
      case "^=":
        return lhs ^ rhs;
      case "<<=":
        return lhs << rhs;
      case ">>=":
        return lhs >> rhs;
      default:
        return incoming.value;
    }
  }
}
