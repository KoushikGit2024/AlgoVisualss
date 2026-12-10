import type { EngineContext } from "./EngineContext";
import { cloneRuntimeValue } from "../../utils/helpers";

/**
 * Converts a positional initializer list (e.g., `{1, 2}`) into a typed struct
 * instance matching the registered class blueprint fields.
 */
export function convertInitListToStructInstance(
  ctx: EngineContext,
  structName: string,
  initArray: any[],
): Record<string, any> {
  const blueprint = ctx.classBlueprints.get(structName);
  const instance: Record<string, any> = { __type: structName };
  if (!blueprint) return instance;

  blueprint.fields.forEach((field: any, idx: number) => {
    if (idx < initArray.length) {
      const rawVal = initArray[idx];
      const baseFieldType = String(field.type ?? "")
        .replace(/^const\s+/, "")
        .split("::")
        .pop()!
        .split("<")[0]
        .replace(/[*&]/g, "")
        .trim();
      if (Array.isArray(rawVal) && ctx.classBlueprints.has(baseFieldType)) {
        instance[field.name] = convertInitListToStructInstance(ctx, baseFieldType, rawVal);
      } else {
        instance[field.name] = cloneRuntimeValue(rawVal);
      }
    } else {
      instance[field.name] = field.defaultValue ?? 0;
    }
  });
  return instance;
}

/**
 * Allocates a struct/class instance with default field values (including
 * inherited base class fields) prior to constructor body execution.
 */
export function allocateStructInstance(
  ctx: EngineContext,
  structName: string,
): Record<string, any> {
  const instance: Record<string, any> = { __type: structName };
  const visited = new Set<string>();

  const populateFields = (name: string) => {
    if (visited.has(name)) return;
    visited.add(name);
    const bp = ctx.classBlueprints.get(name);
    if (!bp) return;
    for (const base of bp.baseClasses ?? []) {
      populateFields(base);
    }
    for (const field of bp.fields ?? []) {
      if (!(field.name in instance)) {
        instance[field.name] = 0;
      }
    }
  };

  populateFields(structName);
  return instance;
}
