import type { ScopeManager } from "../../runtime/ScopeManager";
import type { CppType, CppValue } from "../../types";

export interface ElementReference {
  __elemRef: true;
  __container: any;
  __index: number | string;
  __varName: string;
}

export function isElemRef(val: unknown): val is ElementReference {
  return Boolean(val && typeof val === "object" && (val as any).__elemRef === true);
}

export function createElemRef(
  container: any,
  index: number | string,
  varName: string,
): ElementReference {
  return {
    __elemRef: true,
    __container: container,
    __index: index,
    __varName: varName,
  };
}

export function readElemRef(ref: ElementReference): CppValue {
  const c = ref.__container;
  if (c instanceof Map) return c.get(ref.__index);
  const arr = Array.isArray(c) ? c : c?.data;
  if (Array.isArray(arr)) return arr[ref.__index as number];
  return c?.[ref.__index];
}

export function writeElemRef(ref: ElementReference, value: CppValue): void {
  const c = ref.__container;
  if (c instanceof Map) {
    c.set(ref.__index, value);
    return;
  }
  const arr = Array.isArray(c) ? c : c?.data;
  if (Array.isArray(arr)) {
    arr[ref.__index as number] = value;
    return;
  }
  if (c && typeof c === "object") {
    c[ref.__index] = value;
  }
}

/**
 * Binds outer scope variables into a lambda's ScopeManager.
 * Supports live by-reference capture (`&`, `&x`) so mutations inside `[&]`
 * lambdas propagate immediately back to the enclosing frame.
 */
export function bindLambdaCaptures(
  captures: string[],
  callerScope: ScopeManager,
  lambdaScope: ScopeManager,
): void {
  const hasDefaultRef = captures.includes("&");
  const hasDefaultVal = captures.includes("=");
  const explicitRefNames = new Set(
    captures.filter((c) => c.startsWith("&") && c.length > 1).map((c) => c.slice(1).trim()),
  );
  const explicitValNames = new Set(
    captures.filter((c) => c !== "&" && c !== "=" && !c.startsWith("&")).map((c) => c.trim()),
  );

  const snapshot = callerScope.captureState() as Record<string, { type?: string; value: CppValue }>;
  for (const [varName, sym] of Object.entries(snapshot)) {
    if (varName.startsWith("__") || varName === "this") continue;
    const byRef =
      explicitRefNames.has(varName) || (hasDefaultRef && !explicitValNames.has(varName));
    const byVal =
      explicitValNames.has(varName) || (hasDefaultVal && !explicitRefNames.has(varName));

    if (!byRef && !byVal) continue;

    if (byRef) {
      lambdaScope.defineVariable(
        varName,
        sym.type as CppType,
        { __ref: varName, __callerScope: callerScope } as unknown as CppValue,
      );
    } else {
      lambdaScope.defineVariable(varName, sym.type as CppType, sym.value);
    }
  }
}
