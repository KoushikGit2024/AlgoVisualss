import type { IRFunctionDeclaration, IRStructDeclaration } from "../../ir/IRNode";

/**
 * Resolves a C++ function overload by exact name, parameter arity (accounting
 * for default values), and argument type compatibility.
 */
export function resolveFunctionOverload(
  name: string,
  argCount: number,
  argTypes: string[],
  functions: Map<string, IRFunctionDeclaration>,
  overloads?: Map<string, IRFunctionDeclaration[]>,
): IRFunctionDeclaration | undefined {
  const candidates = overloads?.get(name);
  if (!candidates || candidates.length <= 1) {
    return functions.get(name);
  }

  // Filter candidates whose parameter count accepts argCount
  const arityMatches = candidates.filter((fn) => {
    const params = fn.parameters ?? [];
    const requiredCount = params.filter((p: any) => p.defaultValue === undefined).length;
    return argCount >= requiredCount && argCount <= params.length;
  });

  if (arityMatches.length === 1) return arityMatches[0];
  const pool = arityMatches.length > 0 ? arityMatches : candidates;

  // Score type compatibility
  const normalizeType = (t: string) =>
    t
      .replace(/\bconst\b/g, "")
      .replace(/[&*]/g, "")
      .replace(/^std::/, "")
      .trim()
      .toLowerCase();

  let bestFn = pool[0];
  let bestScore = -1;

  for (const fn of pool) {
    let score = 0;
    const params = fn.parameters ?? [];
    if (params.length === argCount) score += 2;
    for (let i = 0; i < Math.min(argCount, params.length); i++) {
      const pt = normalizeType(params[i].type ?? "");
      const at = normalizeType(argTypes[i] ?? "");
      if (!at || at === "unknown") continue;
      if (pt === at) {
        score += 10;
      } else if ((pt === "double" || pt === "float") && (at === "double" || at === "float")) {
        score += 7;
      } else if (
        (pt.includes("int") || pt.includes("long")) &&
        (at.includes("int") || at.includes("long"))
      ) {
        score += 6;
      } else if (
        (pt === "double" || pt === "float") &&
        (at.includes("int") || at.includes("long"))
      ) {
        score += 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestFn = fn;
    }
  }

  return bestFn;
}

/**
 * Finds an overloaded operator method (e.g., `operator+`, `operator<`, `operator==`)
 * on a struct/class instance's blueprint.
 */
export function findStructOperator(
  obj: unknown,
  operator: string,
  classBlueprints?: Map<string, IRStructDeclaration>,
): any | null {
  if (!obj || typeof obj !== "object" || !classBlueprints) return null;
  const typeName = (obj as Record<string, any>).__type;
  if (!typeName || typeof typeName !== "string") return null;
  const blueprint = classBlueprints.get(typeName);
  if (!blueprint?.methods) return null;

  const target1 = `operator${operator}`;
  const target2 = `operator ${operator}`;
  return blueprint.methods.find((m: any) => m.name === target1 || m.name === target2) ?? null;
}
