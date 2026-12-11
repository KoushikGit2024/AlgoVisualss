import type {
  IRWhileStatement,
  IRDoWhileStatement,
  IRForStatement,
  IRForRangeStatement,
  IRCommaExpression,
} from "../../ir/IRNode";
import { BreakSignal, ContinueSignal } from "../../utils/helpers";
import { logStepToConsole } from "../../utils/helpers";
import { EventType } from "../../types";
import type { IRWalker } from "../IRWalker";
import { createElemRef } from "../../engine/modules/ReferenceResolver";

const MAX_LOOP_ITERATIONS = 100_000;

export function walkWhileStatement(stmt: IRWhileStatement, walker: IRWalker): void {
  walker.eventEmitter.emit(stmt.line, EventType.LOOP_ENTER, { loopType: "while" });
  let safetyCounter = 0;
  while (true) {
    if (++safetyCounter > MAX_LOOP_ITERATIONS) {
      throw new Error(
        `Runtime Exception at line ${stmt.line}: Infinite loop detected — while loop exceeded ${MAX_LOOP_ITERATIONS} iterations. Check your loop condition.`,
      );
    }
    const conditionValue = walker.evaluator.evaluateCondition(stmt.condition);
    walker.eventEmitter.emit(stmt.line, EventType.CONDITION, { result: conditionValue });
    if (!conditionValue) break;
    walker.eventEmitter.emit(stmt.line, EventType.LOOP_ITERATION, { iteration: safetyCounter });
    try {
      walker.walkBlock(stmt.body);
    } catch (e: any) {
      if (e instanceof BreakSignal || e?.name === "BreakSignal") break;
      if (e instanceof ContinueSignal || e?.name === "ContinueSignal") continue;
      throw e;
    }
  }
  walker.eventEmitter.emit(stmt.line, EventType.LOOP_EXIT, { loopType: "while" });
}

export function walkDoWhileStatement(stmt: IRDoWhileStatement, walker: IRWalker): void {
  walker.eventEmitter.emit(stmt.line, EventType.LOOP_ENTER, { loopType: "do-while" });
  let safetyCounter = 0;
  do {
    if (++safetyCounter > MAX_LOOP_ITERATIONS) {
      throw new Error(
        `Runtime Exception at line ${stmt.line}: Infinite loop detected — do-while loop exceeded ${MAX_LOOP_ITERATIONS} iterations.`,
      );
    }
    walker.eventEmitter.emit(stmt.line, EventType.LOOP_ITERATION, { iteration: safetyCounter });
    try {
      walker.walkBlock(stmt.body);
    } catch (e: any) {
      if (e instanceof BreakSignal || e?.name === "BreakSignal") {
        walker.eventEmitter.emit(stmt.line, EventType.LOOP_EXIT, { loopType: "do-while" });
        return;
      }
      if (e instanceof ContinueSignal || e?.name === "ContinueSignal") {
        // Fall through
      } else {
        throw e;
      }
    }
    const conditionValue = walker.evaluator.evaluateCondition(stmt.condition);
    walker.eventEmitter.emit(stmt.line, EventType.CONDITION, { result: conditionValue });
    if (!conditionValue) break;
  } while (true);
  walker.eventEmitter.emit(stmt.line, EventType.LOOP_EXIT, { loopType: "do-while" });
}

export function walkForStatement(node: IRForStatement, walker: IRWalker): void {
  walker.scopeManager.enterScope();
  walker.eventEmitter.emit(node.line, EventType.LOOP_ENTER, { loopType: "for" });
  let safetyCounter = 0;
  try {
    if (node.init) {
      if (Array.isArray(node.init)) {
        for (const initStmt of node.init) walker.walkStatement(initStmt);
      } else {
        walker.walkStatement(node.init);
      }
    }
    while (true) {
      if (++safetyCounter > MAX_LOOP_ITERATIONS) {
        throw new Error(
          `Runtime Exception at line ${node.line}: Infinite loop detected — for loop exceeded ${MAX_LOOP_ITERATIONS} iterations.`,
        );
      }
      if (node.condition) {
        const conditionResult = walker.evaluator.evaluateCondition(node.condition);
        walker.eventEmitter.emit(node.line, EventType.CONDITION, { result: conditionResult });
        if (!conditionResult) break;
      }
      walker.eventEmitter.emit(node.line, EventType.LOOP_ITERATION, { iteration: safetyCounter });
      try {
        walker.walkBlock(node.body);
      } catch (e: any) {
        if (e instanceof BreakSignal || e?.name === "BreakSignal") break;
        if (e instanceof ContinueSignal || e?.name === "ContinueSignal") {
          // Fall through
        } else {
          throw e;
        }
      }
      if (node.update) {
        if (node.update.kind === "Assignment") {
          walker.walkStatement(node.update);
        } else if (node.update.kind === "CommaExpression") {
          walker.evaluateCommaExpression(node.update as IRCommaExpression);
        } else {
          walker.evaluator.evaluate(node.update);
        }
      }
    }
  } finally {
    walker.eventEmitter.emit(node.line, EventType.LOOP_EXIT, { loopType: "for" });
    walker.scopeManager.exitScope();
  }
}

export function walkForRangeStatement(node: IRForRangeStatement, walker: IRWalker): void {
  const container = walker.evaluator.evaluate(node.collection);
  let targetArray: any[] | null = null;
  if (Array.isArray(container)) {
    targetArray = container;
  } else if (
    container &&
    typeof container === "object" &&
    "data" in container &&
    Array.isArray((container as any).data)
  ) {
    targetArray = (container as any).data;
  } else if (container instanceof Map) {
    targetArray = Array.from(container.entries());
    if ((container as any).__ordered) {
      targetArray.sort((a, b) =>
        typeof a[0] === "number" && typeof b[0] === "number"
          ? a[0] - b[0]
          : String(a[0]).localeCompare(String(b[0])),
      );
    }
  } else if (container instanceof Set) {
    targetArray = Array.from(container);
    if ((container as any).__ordered) {
      targetArray.sort((a, b) =>
        typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b)),
      );
    }
  } else if (typeof container === "string") {
    targetArray = Array.from(container);
  } else if (container && typeof container === "object" && (container as any).__type) {
    try {
      const beginIt = walker.evaluator.evaluate({
        kind: "MethodCall",
        line: node.line,
        object: node.collection,
        method: "begin",
        arrow: false,
        arguments: [],
      } as any);
      if (beginIt && typeof beginIt === "object") {
        if (Array.isArray((beginIt as any).__targetArr)) {
          targetArray = (beginIt as any).__targetArr;
        } else if ((beginIt as any).__targetSet instanceof Set) {
          targetArray = Array.from((beginIt as any).__targetSet);
        } else if ((beginIt as any).__targetMap instanceof Map) {
          targetArray = Array.from((beginIt as any).__targetMap.entries());
        } else if (typeof (beginIt as any).__targetStr === "string") {
          targetArray = Array.from((beginIt as any).__targetStr);
        }
      }
    } catch {
      // fallback: check for an internal array/container field
      for (const k of Object.keys(container)) {
        if (k.startsWith("__")) continue;
        const fVal = (container as any)[k];
        if (Array.isArray(fVal)) {
          targetArray = fVal;
          break;
        }
        if (fVal && typeof fVal === "object" && Array.isArray(fVal.data)) {
          targetArray = fVal.data;
          break;
        }
      }
    }
  }
  if (!targetArray) {
    logStepToConsole(
      `[IRWalker.walkForRangeStatement] Collection at line ${node.line} could not be iterated — defaulting to empty. Type: ${typeof container}.`,
    );
    targetArray = [];
  }
  const varName = node.iteratorName;
  const varType = node.iteratorType || "auto";
  walker.eventEmitter.emit(node.line, EventType.LOOP_ENTER, {
    loopType: "for-range",
    collection: varName,
  });
  for (let i = 0; i < targetArray.length; i++) {
    walker.eventEmitter.emit(node.line, EventType.LOOP_ITERATION, { iteration: i + 1 });
    walker.scopeManager.enterScope();
    const val = targetArray[i];
    if (varName.startsWith("[") && varName.endsWith("]")) {
      const parts = varName
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim());
      if (Array.isArray(val)) {
        parts.forEach((p, idx) => {
          if (!p) return;
          if (node.isReference && !node.isConst && container instanceof Map && idx === 1) {
            const collName =
              node.collection.kind === "Identifier" ? (node.collection as any).name : "map";
            walker.scopeManager.defineVariable(
              p,
              varType,
              createElemRef(container, val[0], collName),
              false,
            );
          } else {
            walker.scopeManager.defineVariable(p, varType, val[idx], node.isConst);
          }
        });
      } else if (
        val &&
        typeof val === "object" &&
        Array.isArray((val as any).data) &&
        ((val as any).__isContainer || (val as any).__isTuple || (val as any).__tuple)
      ) {
        const arr = (val as any).data as any[];
        parts.forEach((p, idx) => {
          if (p) walker.scopeManager.defineVariable(p, varType, arr[idx], node.isConst);
        });
      } else if (val && typeof val === "object") {
        const keys = Object.keys(val).filter((k) => !k.startsWith("__"));
        parts.forEach((p, idx) => {
          if (p)
            walker.scopeManager.defineVariable(p, varType, (val as any)[keys[idx]], node.isConst);
        });
      } else {
        parts.forEach((p) => {
          if (p) walker.scopeManager.defineVariable(p, varType, val, node.isConst);
        });
      }
    } else {
      const isMutableStrRef = node.isReference && !node.isConst && typeof container === "string";
      const canRefArr =
        node.isReference &&
        !node.isConst &&
        (Array.isArray(container) ||
          isMutableStrRef ||
          (container &&
            typeof container === "object" &&
            "data" in container &&
            Array.isArray((container as any).data)));
      if (canRefArr) {
        const collName =
          node.collection.kind === "Identifier" ? (node.collection as any).name : "container";
        walker.scopeManager.defineVariable(
          varName,
          varType,
          createElemRef(targetArray, i, collName),
          false,
        );
      } else {
        walker.scopeManager.defineVariable(varName, varType, val, node.isConst);
      }
    }
    const syncStringIfRef = () => {
      if (
        node.isReference &&
        !node.isConst &&
        typeof container === "string" &&
        node.collection.kind === "Identifier"
      ) {
        const updated = targetArray!
          .map((ch) => (typeof ch === "number" ? String.fromCharCode(ch) : String(ch)))
          .join("");
        try {
          walker.scopeManager.assignVariable((node.collection as any).name, updated);
        } catch {}
      }
    };
    try {
      walker.walkBlock(node.body);
    } catch (e: any) {
      walker.scopeManager.exitScope();
      syncStringIfRef();
      if (e instanceof BreakSignal || e?.name === "BreakSignal") break;
      if (e instanceof ContinueSignal || e?.name === "ContinueSignal") continue;
      throw e;
    }
    walker.scopeManager.exitScope();
    syncStringIfRef();
  }
  walker.eventEmitter.emit(node.line, EventType.LOOP_EXIT, { loopType: "for-range" });
}

export function evaluateCommaExpression(expr: IRCommaExpression, walker: IRWalker): any {
  if (expr.left.kind === "CommaExpression") {
    evaluateCommaExpression(expr.left as IRCommaExpression, walker);
  } else if (expr.left.kind === "Assignment") {
    walker.walkStatement(expr.left);
  } else {
    walker.evaluator.evaluate(expr.left);
  }
  if (expr.right.kind === "Assignment") {
    walker.walkStatement(expr.right);
    return undefined;
  }
  return walker.evaluator.evaluate(expr.right);
}
