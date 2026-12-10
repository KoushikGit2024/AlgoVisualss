import type { EngineContext } from "./EngineContext";
import { EventType } from "../../types";
import { handleSetMethod, handleMapMethod, handleArrayMethod } from "./stdlib/ContainerMethods";
import { handleStringMethod } from "./stdlib/StringMethods";
import { handleBitsetMethod } from "./stdlib/BitsetMethods";
import {
  isStringStream,
  handleStringStreamMethod,
  isOptional,
  handleOptionalMethod,
  isMultiset,
  handleMultisetMethod,
} from "./stdlib/StdTupleStream";

export const MUTATING_STL_METHODS = new Set([
  "push_back",
  "push",
  "push_front",
  "pop_back",
  "pop",
  "pop_front",
  "insert",
  "erase",
  "remove",
  "clear",
  "resize",
  "assign",
  "swap",
  "emplace",
  "emplace_back",
  "set",
  "reset",
  "flip",
  "append",
  "replace",
  "reverse",
  "sort",
]);

/**
 * Dispatches built-in STL container, string, bitset, stringstream, optional,
 * and multiset method calls.
 */
export function dispatchBuiltinContainerMethod(
  ctx: EngineContext,
  method: string,
  args: any[],
  objInstance: any,
  objectExpr: any,
): { handled: boolean; result?: any } {
  if (objInstance instanceof Set) {
    return handleSetMethod(method, args, objInstance);
  }
  if (objInstance instanceof Map) {
    return handleMapMethod(method, args, objInstance);
  }
  if (isStringStream(objInstance)) {
    return handleStringStreamMethod(method, args, objInstance);
  }
  if (isOptional(objInstance)) {
    return handleOptionalMethod(method, args, objInstance);
  }
  if (isMultiset(objInstance)) {
    return handleMultisetMethod(method, args, objInstance);
  }
  if (
    typeof objInstance === "object" &&
    objInstance !== null &&
    (objInstance as any).__type === "bitset"
  ) {
    return handleBitsetMethod(method, args, objInstance);
  }
  if (typeof objInstance === "string") {
    const { handled, result, newStr } = handleStringMethod(method, args, objInstance, ctx);
    if (newStr !== undefined) {
      if (objectExpr?.kind === "Identifier") {
        try {
          ctx.callStack.peek().scopeManager.assignVariable(objectExpr.name, newStr);
        } catch {}
      }
      return { handled, result: newStr };
    }
    return { handled, result };
  }
  const isArr = Array.isArray(objInstance);
  if (isArr) {
    return handleArrayMethod(method, args, objInstance, objInstance, true);
  }
  return { handled: false };
}

export function emitStlMutationIfNeeded(
  ctx: EngineContext,
  line: number,
  method: string,
  objectExpr: any,
  objInstance: any,
): void {
  if (!MUTATING_STL_METHODS.has(method) || objectExpr?.kind !== "Identifier") return;
  const varName = objectExpr.name as string;
  let emitVal: any = objInstance;
  try {
    emitVal = ctx.callStack.peek().scopeManager.getVariable(varName).value;
  } catch {}
  ctx.eventEmitter.emit(line, EventType.ASSIGNMENT, {
    variable: varName,
    value: emitVal,
  });
}
