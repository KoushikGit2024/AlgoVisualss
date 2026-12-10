import type { IRStructDeclaration } from "../ir/IRNode";

/**
 * Splits a comma-separated template argument list while respecting nested `<...>` and `(...)`.
 */
export function splitTopLevelTemplateArgs(argsStr: string): string[] {
  const result: string[] = [];
  let depthAngle = 0;
  let depthParen = 0;
  let current = "";
  for (let i = 0; i < argsStr.length; i++) {
    const ch = argsStr[i];
    if (ch === "<") depthAngle++;
    else if (ch === ">") depthAngle = Math.max(0, depthAngle - 1);
    else if (ch === "(") depthParen++;
    else if (ch === ")") depthParen = Math.max(0, depthParen - 1);
    else if (ch === "," && depthAngle === 0 && depthParen === 0) {
      const trimmed = current.trim();
      if (trimmed) result.push(trimmed);
      current = "";
      continue;
    }
    current += ch;
  }
  const last = current.trim();
  if (last) result.push(last);
  return result;
}

/**
 * Normalizes a single C++ type argument for specialization comparison.
 */
export function normalizeTypeArg(arg: string): string {
  return arg
    .replace(/\bconst\b/g, "")
    .replace(/\bvolatile\b/g, "")
    .replace(/\bstd::/g, "")
    .replace(/\s*\*\s*/g, "*")
    .replace(/\s*&\s*/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Parses a potentially namespace-qualified, templated C++ type string
 * (e.g., `"Utilities::Matrix<int, 3, 3>"`, `"Utilities::Box<int*>"`)
 * into its bare base name and top-level template arguments.
 */
export function parseCppTypeName(rawType: string): {
  baseName: string;
  templateArgs: string[];
} {
  let cleaned = rawType
    .replace(/\bconst\b/g, "")
    .replace(/\bvolatile\b/g, "")
    .replace(/\btypename\b/g, "")
    .replace(/&+$/g, "")
    .trim();

  // Extract trailing top-level <...>
  let templateArgs: string[] = [];
  if (cleaned.endsWith(">")) {
    let depth = 0;
    let openIdx = -1;
    for (let i = cleaned.length - 1; i >= 0; i--) {
      if (cleaned[i] === ">") depth++;
      else if (cleaned[i] === "<") {
        depth--;
        if (depth === 0) {
          openIdx = i;
          break;
        }
      }
    }
    if (openIdx !== -1) {
      const inner = cleaned.slice(openIdx + 1, -1);
      templateArgs = splitTopLevelTemplateArgs(inner);
      cleaned = cleaned.slice(0, openIdx).trim();
    }
  }

  // Strip namespace qualification on the base name (e.g., Utilities::DynamicArray -> DynamicArray)
  const parts = cleaned.split("::");
  const baseName = parts[parts.length - 1].trim();
  return { baseName, templateArgs };
}

/**
 * Resolves the best matching struct/class blueprint (exact specialization -> partial specialization -> primary template).
 */
export function resolveTemplateBlueprint(
  classBlueprints: Map<string, IRStructDeclaration> | undefined,
  rawType: string,
): {
  blueprintName: string;
  blueprint: IRStructDeclaration;
  templateArgs: string[];
} | null {
  if (!classBlueprints) return null;

  // Direct hit first (e.g., already resolved key like "Box<string>")
  if (classBlueprints.has(rawType)) {
    const { templateArgs } = parseCppTypeName(rawType);
    return {
      blueprintName: rawType,
      blueprint: classBlueprints.get(rawType)!,
      templateArgs,
    };
  }

  const { baseName, templateArgs } = parseCppTypeName(rawType);
  if (!baseName) return null;

  if (templateArgs.length > 0) {
    const normArgs = templateArgs.map(normalizeTypeArg);
    const exactKey = `${baseName}<${normArgs.join(",")}>`;
    if (classBlueprints.has(exactKey)) {
      return {
        blueprintName: exactKey,
        blueprint: classBlueprints.get(exactKey)!,
        templateArgs,
      };
    }

    // Check partial specializations (e.g., Box<T*> matching Box<int*>)
    for (const [key, bp] of classBlueprints.entries()) {
      if (!bp.specializationArgs || bp.specializationArgs.length !== templateArgs.length) continue;
      const bpBase = key.split("<")[0].trim();
      if (bpBase !== baseName) continue;

      let matched = true;
      for (let i = 0; i < bp.specializationArgs.length; i++) {
        const spec = normalizeTypeArg(bp.specializationArgs[i]);
        const actual = normArgs[i];
        if (spec === actual) continue;
        if (spec.endsWith("*") && actual.endsWith("*")) continue;
        if (bp.templateParams?.includes(spec)) continue;
        matched = false;
        break;
      }
      if (matched) {
        return {
          blueprintName: key,
          blueprint: bp,
          templateArgs,
        };
      }
    }
  }

  if (classBlueprints.has(baseName)) {
    return {
      blueprintName: baseName,
      blueprint: classBlueprints.get(baseName)!,
      templateArgs,
    };
  }

  return null;
}

/**
 * Builds runtime template parameter bindings (both type/template-template names and numeric non-type values).
 */
export function buildTemplateBindings(
  blueprint: IRStructDeclaration,
  templateArgs: string[],
): Record<string, string | number> {
  const bindings: Record<string, string | number> = {};
  const params = blueprint.templateParams ?? [];

  if (blueprint.specializationArgs && blueprint.specializationArgs.length === templateArgs.length) {
    for (let i = 0; i < blueprint.specializationArgs.length; i++) {
      const spec = normalizeTypeArg(blueprint.specializationArgs[i]);
      const actual = normalizeTypeArg(templateArgs[i]);
      if (spec.endsWith("*") && actual.endsWith("*")) {
        const paramName = spec.slice(0, -1).trim();
        if (params.includes(paramName)) {
          bindings[paramName] = actual.slice(0, -1).trim();
        }
      } else if (params.includes(spec)) {
        bindings[spec] = /^-?\d+$/.test(actual)
          ? parseInt(actual, 10)
          : actual.split("::").pop()!.trim();
      }
    }
    return bindings;
  }

  for (let i = 0; i < params.length && i < templateArgs.length; i++) {
    const paramName = params[i];
    const rawArg = templateArgs[i].trim();
    if (/^-?\d+$/.test(rawArg)) {
      bindings[paramName] = parseInt(rawArg, 10);
    } else {
      // Strip namespace prefix from template-template args like Utilities::Greater -> Greater
      const stripped = rawArg.includes("<") ? rawArg : rawArg.split("::").pop()!.trim();
      bindings[paramName] = stripped;
    }
  }

  return bindings;
}
