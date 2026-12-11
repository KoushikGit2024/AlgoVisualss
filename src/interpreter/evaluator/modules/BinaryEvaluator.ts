import { isBitset, evaluateBitsetBinaryOp } from "../../engine/modules/stdlib/StdBitset";
import {
  isStringStream,
  stringStreamWrite,
  stringStreamReadToken,
} from "../../engine/modules/stdlib/StdTupleStream";
import {
  isIterator,
  advanceIterator,
  compareIterators,
} from "../../engine/modules/IteratorFactory";
import type { IRBinaryExpression } from "../../ir/IRNode";
import { EventEmitter } from "../../events/EventEmitter";
import { EventType } from "../../types";
import { logStepToConsole } from "../../utils/helpers";
import type { CppValue, CppType, EvalResult } from "../../types";
import type { ExpressionEvaluator } from "../ExpressionEvaluator";
import { StreamFormatter } from "./StreamFormatter";
import { TypeConversion } from "./TypeConversion";
import type { CinInputEvaluator } from "./CinInputEvaluator";

export class BinaryEvaluator {
  constructor(
    private evaluator: ExpressionEvaluator,
    private eventEmitter: EventEmitter,
    private cinInput: CinInputEvaluator,
  ) {}

  /**
   * Describes a data-structure operand in a relational comparison (e.g. arr[2], grid[1][2],
   * curr.val, stk.top, q.front) without re-evaluating side effects. Returns null for plain
   * loop counters like `i < n` so we don't spam COMPARE events.
   */
  private describeDataStructureOperand(node: any): string | null {
    if (!node || typeof node !== "object") return null;

    if (node.kind === "SubscriptExpression") {
      const obj = node.object;
      try {
        if (obj?.kind === "SubscriptExpression" && obj.object?.kind === "Identifier") {
          const r = this.evaluator.evaluate(obj.index);
          const c = this.evaluator.evaluate(node.index);
          if (typeof r === "number" && typeof c === "number") {
            return `${obj.object.name}[${r}][${c}]`;
          }
        }
        if (obj?.kind === "Identifier") {
          const idx = this.evaluator.evaluate(node.index);
          if (typeof idx === "number") {
            return `${obj.name}[${idx}]`;
          }
        }
        if (obj?.kind === "MemberExpression" && obj.object?.kind === "Identifier") {
          const idx = this.evaluator.evaluate(node.index);
          if (typeof idx === "number") {
            return `${obj.object.name}.${obj.property}[${idx}]`;
          }
        }
      } catch {
        return null;
      }
      return null;
    }

    if (node.kind === "MemberExpression" && node.object?.kind === "Identifier") {
      const prop = String(node.property || "");
      if (prop && prop !== "size" && prop !== "length" && prop !== "empty") {
        return `${node.object.name}.${prop}`;
      }
      return null;
    }

    if (node.kind === "MethodCall" && node.object?.kind === "Identifier") {
      const method = String(node.method || "");
      if (method === "top" || method === "front" || method === "back" || method === "at") {
        if (method === "at" && Array.isArray(node.arguments) && node.arguments.length === 1) {
          try {
            const idx = this.evaluator.evaluate(node.arguments[0]);
            if (typeof idx === "number") return `${node.object.name}[${idx}]`;
          } catch {
            return null;
          }
        }
        return `${node.object.name}.${method}`;
      }
      return null;
    }

    return null;
  }

  private maybeEmitCompare(expr: IRBinaryExpression, result: boolean): void {
    const leftTarget = this.describeDataStructureOperand(expr.left);
    const rightTarget = this.describeDataStructureOperand(expr.right);
    if (!leftTarget && !rightTarget) return;

    const targets: string[] = [];
    if (leftTarget) targets.push(leftTarget);
    if (rightTarget) targets.push(rightTarget);

    this.eventEmitter.emit(expr.line, EventType.COMPARE, {
      operator: expr.operator,
      targets,
      variable: targets.join(` ${expr.operator} `),
      value: result,
    });
  }

  public evaluateBinary(expr: IRBinaryExpression): CppValue {
    return this.evaluateBinaryTyped(expr).value;
  }

  public evaluateBinaryTyped(expr: IRBinaryExpression): EvalResult {
    // ── cout << stream operator ───────────────────────────────────────────
    if (expr.operator === "<<") {
      const left = this.evaluator.evaluateWithType(expr.left);
      const right = this.evaluator.evaluateWithType(expr.right);

      if (isStringStream(left.value)) {
        stringStreamWrite(left.value, StreamFormatter.format(right));
        return { type: "stringstream" as CppType, value: left.value as any };
      }
      if (isBitset(left.value)) {
        const res = evaluateBitsetBinaryOp(left.value, Number(right.value), "<<");
        if (res !== null) return { type: "bitset" as CppType, value: res as any };
      }
      if (left.value && typeof left.value === "object" && (left.value as any).__isCout) {
        if (right.value && typeof right.value === "object" && (right.value as any).__type) {
          if (this.evaluator.tryStreamObject(right.value)) {
            return { type: "unknown", value: { __isCout: true } as unknown as CppValue };
          }
        }
        const outStr = StreamFormatter.format(right);
        if (outStr === "\n") {
          logStepToConsole("");
        } else {
          logStepToConsole(`[C++]: ${outStr}`);
        }
        this.eventEmitter.emit(expr.line, EventType.WRITE, { output: outStr });
        // Return proxy so chaining works: `cout << a << b`.
        return { type: "unknown", value: { __isCout: true } as unknown as CppValue };
      }

      // Standard bitwise left shift.
      const lv = Number(left.value);
      const rv = Number(right.value);
      if (rv >= 31 || Math.abs(lv) > 0x7fffffff || left.type.includes("long")) {
        return {
          type: "long long",
          value: Number(BigInt(Math.trunc(lv)) << BigInt(Math.trunc(rv))),
        };
      }
      return { type: "int", value: lv << rv };
    }

    // ── cin >> stream operator (v2) ───────────────────────────────────────
    if (expr.operator === ">>") {
      const left = this.evaluator.evaluateWithType(expr.left);

      if (isStringStream(left.value)) {
        const tok = stringStreamReadToken(left.value);
        if (tok === null) return { type: "bool", value: false };
        if (expr.right.kind === "Identifier") {
          const vName = (expr.right as any).name;
          let targetType = "string";
          try {
            targetType = (this.cinInput as any).scopeManager.getVariable(vName).type;
          } catch {}
          const parsedVal =
            targetType.includes("int") || targetType.includes("long")
              ? parseInt(tok, 10)
              : targetType.includes("double") || targetType.includes("float")
                ? parseFloat(tok)
                : tok;
          (this.cinInput as any).scopeManager.assignVariable(vName, parsedVal as any);
          this.eventEmitter.emit(expr.line, EventType.ASSIGNMENT, {
            variable: vName,
            value: parsedVal as any,
          });
        }
        return { type: "stringstream" as CppType, value: left.value as any };
      }
      if (isBitset(left.value)) {
        const rVal = this.evaluator.evaluateWithType(expr.right);
        const res = evaluateBitsetBinaryOp(left.value, Number(rVal.value), ">>");
        if (res !== null) return { type: "bitset" as CppType, value: res as any };
      }
      if (left.value && typeof left.value === "object" && (left.value as any).__isCin) {
        // The right operand must be an l-value (Identifier or subscript)
        // so we can assign the input value to it.
        this.cinInput.assignCinInput(expr.right, expr.line);
        // Return proxy so chaining works: `cin >> a >> b`.
        return { type: "unknown", value: { __isCin: true } as unknown as CppValue };
      }

      // Standard bitwise right shift (reuse already-evaluated `left`).
      const rightVal = this.evaluator.evaluateWithType(expr.right);
      const lv = Number(left.value);
      const rv = Number(rightVal.value);
      if (rv >= 31 || Math.abs(lv) > 0x7fffffff || left.type.includes("long")) {
        return {
          type: "long long",
          value: Number(BigInt(Math.trunc(lv)) >> BigInt(Math.trunc(rv))),
        };
      }
      return { type: "int", value: lv >> rv };
    }

    // ── Logical short-circuit ─────────────────────────────────────────────
    if (expr.operator === "&&") {
      const leftVal = this.evaluator.evaluateWithType(expr.left);
      if (!leftVal.value) return { type: "bool", value: false }; // Short-circuit: skip right.
      return { type: "bool", value: !!this.evaluator.evaluateWithType(expr.right).value };
    }

    if (expr.operator === "||") {
      const leftVal = this.evaluator.evaluateWithType(expr.left);
      if (leftVal.value) return { type: "bool", value: true }; // Short-circuit: skip right.
      return { type: "bool", value: !!this.evaluator.evaluateWithType(expr.right).value };
    }

    // ── Standard arithmetic, comparison, bitwise ──────────────────────────
    const leftRes = this.evaluator.evaluateWithType(expr.left);
    const rightRes = this.evaluator.evaluateWithType(expr.right);

    if (
      isBitset(leftRes.value) &&
      (isBitset(rightRes.value) || typeof rightRes.value === "number")
    ) {
      const bsRes = evaluateBitsetBinaryOp(leftRes.value, rightRes.value as any, expr.operator);
      if (bsRes !== null) {
        return {
          type: typeof bsRes === "boolean" ? "bool" : ("bitset" as CppType),
          value: bsRes as any,
        };
      }
    }

    if (isIterator(leftRes.value) || isIterator(rightRes.value)) {
      const lv = leftRes.value;
      const rv = rightRes.value;
      if (isIterator(lv) && isIterator(rv)) {
        const cmp = compareIterators(lv, rv, expr.operator);
        if (cmp !== null) {
          return { type: typeof cmp === "boolean" ? "bool" : "int", value: cmp };
        }
      } else if (isIterator(lv) && typeof rv === "number") {
        if (expr.operator === "+") return { type: "unknown", value: advanceIterator(lv, rv) };
        if (expr.operator === "-") return { type: "unknown", value: advanceIterator(lv, -rv) };
      } else if (typeof lv === "number" && isIterator(rv) && expr.operator === "+") {
        return { type: "unknown", value: advanceIterator(rv, lv) };
      }
    }

    const leftStr = leftRes.type === "string" || leftRes.type === "std::string";
    const rightStr = rightRes.type === "string" || rightRes.type === "std::string";

    if (expr.operator === "+") {
      if (leftStr || rightStr) {
        const lStr = StreamFormatter.format(leftRes);
        const rStr = StreamFormatter.format(rightRes);
        return { type: "string", value: lStr + rStr };
      }
    }

    if (
      (expr.operator === "<" ||
        expr.operator === ">" ||
        expr.operator === "<=" ||
        expr.operator === ">=") &&
      (leftStr ||
        rightStr ||
        (typeof leftRes.value === "string" && typeof rightRes.value === "string"))
    ) {
      const lStr = String(leftRes.value ?? "");
      const rStr = String(rightRes.value ?? "");
      if (expr.operator === "<") return { type: "bool", value: lStr < rStr };
      if (expr.operator === ">") return { type: "bool", value: lStr > rStr };
      if (expr.operator === "<=") return { type: "bool", value: lStr <= rStr };
      return { type: "bool", value: lStr >= rStr };
    }

    if (
      (expr.operator === "<" ||
        expr.operator === ">" ||
        expr.operator === "<=" ||
        expr.operator === ">=") &&
      Array.isArray(leftRes.value) &&
      Array.isArray(rightRes.value)
    ) {
      const la = leftRes.value;
      const ra = rightRes.value;
      let cmp = 0;
      for (let i = 0; i < Math.min(la.length, ra.length); i++) {
        if (la[i] < ra[i]) {
          cmp = -1;
          break;
        }
        if (la[i] > ra[i]) {
          cmp = 1;
          break;
        }
      }
      if (cmp === 0) cmp = la.length - ra.length;
      if (expr.operator === "<") return { type: "bool", value: cmp < 0 };
      if (expr.operator === ">") return { type: "bool", value: cmp > 0 };
      if (expr.operator === "<=") return { type: "bool", value: cmp <= 0 };
      return { type: "bool", value: cmp >= 0 };
    }

    const { resultType, leftVal, rightVal } = TypeConversion.promote(leftRes, rightRes);

    switch (expr.operator) {
      case "+":
        return { type: resultType, value: leftVal + rightVal };
      case "-":
        return { type: resultType, value: leftVal - rightVal };
      case "*":
        return { type: resultType, value: leftVal * rightVal };
      case "/":
        if (rightVal === 0) {
          throw new Error("Math Exception: Division by zero is undefined.");
        }
        if (
          resultType === "int" ||
          resultType === "long" ||
          resultType === "long long" ||
          resultType === "short" ||
          resultType === "char"
        ) {
          return { type: resultType, value: Math.trunc(leftVal / rightVal) };
        }
        return { type: resultType, value: leftVal / rightVal };
      case "%":
        return { type: resultType, value: leftVal % rightVal };
      case "<=>": {
        const res = leftVal < rightVal ? -1 : leftVal > rightVal ? 1 : 0;
        this.maybeEmitCompare(expr, res !== 0);
        return { type: "int", value: res };
      }
      case "<": {
        const res = leftVal < rightVal;
        this.maybeEmitCompare(expr, res);
        return { type: "bool", value: res };
      }
      case ">": {
        const res = leftVal > rightVal;
        this.maybeEmitCompare(expr, res);
        return { type: "bool", value: res };
      }
      case "<=": {
        const res = leftVal <= rightVal;
        this.maybeEmitCompare(expr, res);
        return { type: "bool", value: res };
      }
      case ">=": {
        const res = leftVal >= rightVal;
        this.maybeEmitCompare(expr, res);
        return { type: "bool", value: res };
      }
      case "==": {
        const left = leftRes.value;
        const right = rightRes.value;
        const isLeftObj = left === null || typeof left === "object";
        const isRightObj = right === null || typeof right === "object";
        if (
          isLeftObj &&
          isRightObj &&
          left &&
          right &&
          (left as any).__isListIter &&
          (right as any).__isListIter
        ) {
          return {
            type: "bool",
            value:
              (left as any).__iterIndex === (right as any).__iterIndex &&
              (left as any).__targetArr === (right as any).__targetArr,
          };
        }
        if (left === 0 && isRightObj) return { type: "bool", value: right === null };
        if (right === 0 && isLeftObj) return { type: "bool", value: left === null };
        if (left === undefined && right === null) return { type: "bool", value: true };
        if (left === null && right === undefined) return { type: "bool", value: true };
        const res = this.structuralEquals(left, right);
        this.maybeEmitCompare(expr, res);
        return { type: "bool", value: res };
      }
      case "!=": {
        const left = leftRes.value;
        const right = rightRes.value;
        const isLeftObj = left === null || typeof left === "object";
        const isRightObj = right === null || typeof right === "object";
        if (
          isLeftObj &&
          isRightObj &&
          left &&
          right &&
          (left as any).__isListIter &&
          (right as any).__isListIter
        ) {
          return {
            type: "bool",
            value:
              (left as any).__iterIndex !== (right as any).__iterIndex ||
              (left as any).__targetArr !== (right as any).__targetArr,
          };
        }
        if (left === 0 && isRightObj) return { type: "bool", value: right !== null };
        if (right === 0 && isLeftObj) return { type: "bool", value: left !== null };
        if (left === undefined && right === null) return { type: "bool", value: false };
        if (left === null && right === undefined) return { type: "bool", value: false };
        const res = !this.structuralEquals(left, right);
        this.maybeEmitCompare(expr, res);
        return { type: "bool", value: res };
      }

      // Bitwise operators — JavaScript's bitwise ops work on Int32.
      case "&":
        return { type: "int", value: leftVal & rightVal };
      case "|":
        return { type: "int", value: leftVal | rightVal };
      case "^":
        return { type: "int", value: leftVal ^ rightVal };

      default:
        throw new Error(`Runtime Exception: Unsupported binary operator '${expr.operator}'.`);
    }
  }

  private structuralEquals(a: any, b: any): boolean {
    if (a === b) return true;
    if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (!this.structuralEquals(a[i], b[i])) return false;
      }
      return true;
    }
    if (Array.isArray(a.data) && Array.isArray(b.data)) {
      return this.structuralEquals(a.data, b.data);
    }
    if ("first" in a && "second" in a && "first" in b && "second" in b) {
      return this.structuralEquals(a.first, b.first) && this.structuralEquals(a.second, b.second);
    }
    if (a instanceof Set && b instanceof Set) {
      if (a.size !== b.size) return false;
      for (const v of a) if (!b.has(v)) return false;
      return true;
    }
    if (a instanceof Map && b instanceof Map) {
      if (a.size !== b.size) return false;
      for (const [k, v] of a) {
        if (!b.has(k) || !this.structuralEquals(v, b.get(k))) return false;
      }
      return true;
    }
    return false;
  }
}
