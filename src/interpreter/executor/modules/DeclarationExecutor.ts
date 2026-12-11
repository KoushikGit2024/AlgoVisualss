import { resolveTemplateBlueprint } from "../../utils/templateUtils";
import { createBitset } from "../../engine/modules/stdlib/StdBitset";
import {
  createStringStream,
  createOptional,
  createMultiset,
  isOptional,
} from "../../engine/modules/stdlib/StdTupleStream";
import type {
  IRVariableDeclaration,
  IRExpression,
  IRStructDeclaration,
  IREnumDeclaration,
} from "../../ir/IRNode";
import { ScopeManager } from "../../runtime/ScopeManager";
import { EventEmitter } from "../../events/EventEmitter";
import { EventType } from "../../types";
import type { CppValue, CppType, StaticStorageKey } from "../../types";
import { ExpressionEvaluator } from "../../evaluator/ExpressionEvaluator";
import { TypeConversion } from "../../evaluator/modules/TypeConversion";
import { cloneRuntimeValue, logStepToConsole } from "../../utils/helpers";
import { createMockContainer } from "./helpers/MockContainerBuilder";

export class DeclarationExecutor {
  constructor(
    private scopeManager: ScopeManager,
    private evaluator: ExpressionEvaluator,
    private eventEmitter: EventEmitter,
    private classBlueprints?: Map<string, IRStructDeclaration>,
    private enumBlueprints?: Map<string, IREnumDeclaration>,
    private typeAliases?: Map<string, string>,
    private staticStorage?: Map<StaticStorageKey, { type: CppType; value: CppValue }>,
    private currentFunction?: string,
    private instantiateCallback?: (typeName: string, args: IRExpression[]) => CppValue,
  ) {}

  private padArray(arr: any[], dimensions: number[], depth: number = 0): any[] {
    if (depth >= dimensions.length) return arr;
    const size = dimensions[depth];
    if (size >= 0) {
      const isLastDim = depth === dimensions.length - 1;
      while (arr.length < size) {
        arr.push(isLastDim ? 0 : []);
      }
    }
    for (let i = 0; i < arr.length; i++) {
      if (Array.isArray(arr[i])) {
        arr[i] = this.padArray(arr[i], dimensions, depth + 1);
      }
    }
    return arr;
  }

  public executeVariableDeclaration(node: IRVariableDeclaration): void {
    const isConst = node.isConst ?? false;
    const isStatic = node.isStatic ?? false;

    let resolvedType = node.variableType;
    if (this.typeAliases) {
      let expanded = this.typeAliases.get(resolvedType);
      const visited = new Set<string>();
      while (expanded && !visited.has(resolvedType)) {
        visited.add(resolvedType);
        resolvedType = expanded;
        expanded = this.typeAliases.get(resolvedType);
      }
    }
    const typeLower = resolvedType.toLowerCase();

    if (isStatic && this.staticStorage && this.currentFunction) {
      const storageKey = `${this.currentFunction}::${node.name}` as StaticStorageKey;
      if (this.staticStorage.has(storageKey)) {
        const persistedRecord = this.staticStorage.get(storageKey)!;
        const persistedValue = persistedRecord.value;
        let alreadyInjected = false;
        try {
          this.scopeManager.getVariable(node.name);
          alreadyInjected = true;
        } catch {}
        if (!alreadyInjected) {
          this.scopeManager.defineStatic(node.name, resolvedType, persistedValue);
        }
        this.eventEmitter.emit(node.line, EventType.DECLARE, {
          variable: node.name,
          type: resolvedType,
          value: persistedValue,
          isStatic: true,
        });
        return;
      }
    }

    let value: CppValue | undefined;

    if (node.initializer) {
      try {
        const evalRes = this.evaluator.evaluateWithType(node.initializer);
        if (typeLower.includes("optional")) {
          value = isOptional(evalRes.value)
            ? evalRes.value
            : createOptional(evalRes.value !== null && evalRes.value !== undefined, evalRes.value);
        } else {
          value = TypeConversion.convert(evalRes, typeLower as CppType).value;
        }
        if (Array.isArray(value)) {
          if (typeLower.includes("multiset")) {
            value = createMultiset(value);
          } else if (typeLower.includes("unordered_set") || typeLower.includes("set")) {
            const s: any = new Set(value);
            if (!typeLower.includes("unordered_set")) s.__ordered = true;
            value = s;
          } else if (typeLower.includes("unordered_map") || typeLower.includes("map")) {
            const m: any = new Map(value as any);
            if (!typeLower.includes("unordered_map")) m.__ordered = true;
            value = m;
          } else {
            const parts = resolvedType.split("::");
            const baseStruct = parts[parts.length - 1].split("<")[0].trim();
            const convertNested = (
              structName: string,
              arr: any[],
              fNames?: (string | undefined)[],
            ): Record<string, any> => {
              const targetBp = this.classBlueprints?.get(structName);
              const obj = this.instantiateStruct(structName, []) as Record<string, any>;
              if (!targetBp) return obj;
              arr.forEach((el, idx) => {
                const fieldDef = fNames?.[idx]
                  ? targetBp.fields.find((f) => f.name === fNames[idx])
                  : targetBp.fields[idx];
                const fname = fNames?.[idx] ?? fieldDef?.name;
                if (!fname) return;
                const baseFieldType = String(fieldDef?.type ?? "")
                  .replace(/^const\s+/, "")
                  .split("::")
                  .pop()!
                  .split("<")[0]
                  .replace(/[*&]/g, "")
                  .trim();
                if (Array.isArray(el) && this.classBlueprints?.has(baseFieldType)) {
                  obj[fname] = convertNested(baseFieldType, el);
                } else {
                  obj[fname] = el;
                }
              });
              return obj;
            };
            const bp = this.classBlueprints?.get(baseStruct);
            if (bp && Array.isArray(value)) {
              const inst = this.instantiateStruct(baseStruct, []) as Record<string, any>;
              const fieldNames =
                node.initializer?.kind === "InitializerList"
                  ? (node.initializer as any).fieldNames
                  : undefined;
              Object.assign(inst, convertNested(baseStruct, value as any[], fieldNames));
              value = inst;
            } else if (this.isContainerType(typeLower) && Array.isArray(value)) {
              const innerMatch = resolvedType.match(/<\s*([^,>]+)/);
              const rawInner = innerMatch ? innerMatch[1].trim() : "";
              const elemStruct = rawInner.split("::").pop()!.replace(/[*&]/g, "").trim();
              if (elemStruct && this.classBlueprints?.has(elemStruct)) {
                value = (value as any[]).map((el) =>
                  Array.isArray(el) ? convertNested(elemStruct, el) : el,
                );
              }
            }
          }
        }
      } catch (e) {
        logStepToConsole(
          `[StatementExecutor] Failed to evaluate initializer for '${node.name}': ` +
            `${(e as Error).message}`,
        );
      }
    }

    if (value === undefined && node.constructorArgs && node.constructorArgs.length > 0) {
      try {
        const arg0 = this.evaluator.evaluate(node.constructorArgs[0]);
        const arg1 =
          node.constructorArgs.length > 1
            ? this.evaluator.evaluate(node.constructorArgs[1])
            : undefined;
        const size = typeof arg0 === "number" && arg0 >= 0 && arg0 < 1_000_000 ? arg0 : -1;

        const isBareStringType =
          typeLower === "string" ||
          typeLower === "std::string" ||
          typeLower === "wstring" ||
          typeLower === "std::wstring";
        if (typeLower.includes("bitset")) {
          const m = resolvedType.match(/<\s*(\d+)\s*>/);
          value = createBitset(m ? parseInt(m[1], 10) : 8, arg0 as any);
        } else if (typeLower.includes("stringstream")) {
          value = createStringStream(arg0 !== undefined ? String(arg0) : "");
        } else if (typeLower.includes("optional")) {
          value = createOptional(arg0 !== undefined && arg0 !== null, arg0);
        } else if (typeLower.includes("multiset")) {
          value = createMultiset(Array.isArray(arg0) ? arg0 : []);
        } else if (isBareStringType && size >= 0 && arg1 !== undefined) {
          value = String(arg1).repeat(size);
        } else if (this.isContainerType(typeLower)) {
          const arg0Node = node.constructorArgs[0] as any;
          const isRange =
            node.constructorArgs.length >= 2 &&
            (arg0Node?.method === "begin" || arg0Node?.function?.property === "begin");

          if (isRange) {
            let elements: any[] = [];
            const targetNode = arg0Node.object || arg0Node.function?.object;
            if (targetNode) {
              try {
                const container = this.evaluator.evaluate(targetNode);
                if (container && Array.isArray(container)) elements = container;
                else if (
                  container &&
                  (container as any).data &&
                  Array.isArray((container as any).data)
                )
                  elements = (container as any).data;
              } catch (e) {}
            }
            value = this.createMockContainer([...elements], typeLower);
          } else if (typeLower.endsWith("[]") && node.constructorArgs.length >= 2) {
            const dims = node.constructorArgs.map((argNode) => {
              const d = Number(this.evaluator.evaluate(argNode));
              return Number.isFinite(d) && d >= 0 && d < 1_000_000 ? Math.trunc(d) : 0;
            });
            const baseElemType = typeLower.replace(/(\[\])+$/, "").trim();
            const leafDefault = this.defaultValueForType(baseElemType, baseElemType, []);
            const buildDim = (depth: number): any => {
              if (depth >= dims.length) return leafDefault;
              return Array.from({ length: dims[depth] }, () => buildDim(depth + 1));
            };
            value = this.createMockContainer(buildDim(0), typeLower);
          } else if (size >= 0) {
            let fillVal = arg1;
            if (fillVal === undefined) {
              const innerMatch = typeLower.match(/<(.*)>/);
              if (innerMatch) {
                fillVal = this.defaultValueForType(innerMatch[1], innerMatch[1].toLowerCase(), []);
              } else {
                fillVal = 0;
              }
            }
            value = this.createMockContainer(
              Array.from({ length: size }, () =>
                Array.isArray(fillVal)
                  ? [...fillVal]
                  : fillVal && typeof fillVal === "object" && Array.isArray((fillVal as any).data)
                    ? { ...(fillVal as any), data: [...(fillVal as any).data] }
                    : fillVal,
              ),
              typeLower,
            );
          } else {
            value = this.createMockContainer([], typeLower);
          }
        } else if (typeLower.includes("multiset")) {
          value = createMultiset(value);
        } else if (typeLower.includes("unordered_set") || typeLower.includes("set")) {
          let elements: any[] = [];
          if (node.constructorArgs && node.constructorArgs.length >= 2) {
            const arg0Node = node.constructorArgs[0] as any;
            if (arg0Node?.method === "begin" || arg0Node?.function?.property === "begin") {
              const targetNode = arg0Node.object || arg0Node.function?.object;
              if (targetNode) {
                try {
                  const container = this.evaluator.evaluate(targetNode);
                  if (container && Array.isArray(container)) elements = container;
                  else if (
                    container &&
                    (container as any).data &&
                    Array.isArray((container as any).data)
                  )
                    elements = (container as any).data;
                } catch (e) {}
              }
            }
          }
          const s: any = new Set(elements);
          if (!typeLower.includes("unordered_set")) s.__ordered = true;
          value = s;
        } else if (typeLower.includes("unordered_map") || typeLower.includes("map")) {
          let elements: any[] = [];
          if (node.constructorArgs && node.constructorArgs.length >= 2) {
            const arg0Node = node.constructorArgs[0] as any;
            if (arg0Node?.method === "begin" || arg0Node?.function?.property === "begin") {
              const targetNode = arg0Node.object || arg0Node.function?.object;
              if (targetNode) {
                try {
                  const container = this.evaluator.evaluate(targetNode);
                  if (container && Array.isArray(container)) elements = container;
                  else if (
                    container &&
                    (container as any).data &&
                    Array.isArray((container as any).data)
                  )
                    elements = (container as any).data;
                } catch (e) {}
              }
            }
          }
          const m: any = new Map(elements);
          if (!typeLower.includes("unordered_map")) m.__ordered = true;
          value = m;
        } else if (
          typeLower.startsWith("unique_ptr<") ||
          typeLower.startsWith("std::unique_ptr<") ||
          typeLower.startsWith("shared_ptr<") ||
          typeLower.startsWith("std::shared_ptr<")
        ) {
          value = arg0;
        } else if (typeLower.includes("pair")) {
          value = [arg0, arg1 !== undefined ? arg1 : 0];
        } else {
          const resolvedBp = resolveTemplateBlueprint(this.classBlueprints, resolvedType);
          if (resolvedBp) {
            value = this.instantiateStruct(resolvedType, node.constructorArgs);
          } else {
            value = arg0;
          }
        }
      } catch (e) {
        logStepToConsole(
          `[StatementExecutor] Failed to evaluate constructor args for '${node.name}': ` +
            `${(e as Error).message}`,
        );
      }
    }

    if (value !== undefined && Array.isArray(value) && this.isContainerType(typeLower)) {
      if (node.constructorArgs && node.constructorArgs.length > 0) {
        try {
          const dims = node.constructorArgs.map((arg) => {
            const val = this.evaluator.evaluate(arg);
            return typeof val === "number" ? val : -1;
          });
          value = this.padArray(value as any[], dims);
        } catch (e) {}
      }

      const extractInnerType = (type: string): string => {
        const match = type.match(/^(?:vector|list|deque|stack|queue|array|priority_queue)<(.+)>$/);
        return match ? match[1].trim() : "";
      };
      const innerType = extractInnerType(typeLower);

      if (this.isContainerType(innerType)) {
        const wrapContainer = (arr: any[]): Record<string, any> => {
          for (let i = 0; i < arr.length; i++) {
            if (Array.isArray(arr[i])) arr[i] = wrapContainer(arr[i]);
          }
          return this.createMockContainer(arr, typeLower);
        };
        value = wrapContainer(value as any[]);
      } else {
        value = this.createMockContainer(value as any[], typeLower);
      }
    }

    if (value === undefined) {
      value = this.defaultValueForType(resolvedType, typeLower, node.constructorArgs ?? []);
    }

    if (value !== undefined) {
      value = cloneRuntimeValue(value);
    }

    if ((resolvedType === "char" || resolvedType === "const char") && typeof value === "number") {
      value = String.fromCharCode(value);
    }

    if (node.name.startsWith("[") && node.name.endsWith("]")) {
      this.defineStructuredBinding(node, resolvedType, value, isConst);
      return;
    }

    if (isStatic) {
      this.scopeManager.defineStatic(node.name, resolvedType, value);
      if (this.staticStorage && this.currentFunction) {
        this.staticStorage.set(`${this.currentFunction}::${node.name}` as StaticStorageKey, {
          type: resolvedType,
          value,
        });
      }
    } else {
      this.scopeManager.defineVariable(node.name, resolvedType, value, isConst, false);
    }

    this.eventEmitter.emit(node.line, EventType.DECLARE, {
      variable: node.name,
      type: resolvedType,
      value,
      isConst,
      isStatic,
    });
  }

  public isContainerType(typeLower: string): boolean {
    const baseType = typeLower.split("<")[0].replace("std::", "").trim();
    return (
      baseType === "vector" ||
      baseType === "list" ||
      baseType === "array" ||
      baseType === "deque" ||
      baseType === "stack" ||
      baseType === "queue" ||
      baseType === "priority_queue" ||
      typeLower.endsWith("[]")
    );
  }

  public defaultValueForType(
    resolvedType: string,
    typeLower: string,
    constructorArgs: IRExpression[],
  ): CppValue {
    if (typeLower.includes("bitset")) {
      const m = resolvedType.match(/<\s*(\d+)\s*>/);
      return createBitset(m ? parseInt(m[1], 10) : 8) as any;
    }
    if (typeLower.includes("stringstream")) {
      return createStringStream("") as any;
    }
    if (typeLower.includes("optional")) {
      return createOptional(false) as any;
    }
    if (typeLower.includes("multiset")) {
      return createMultiset([]) as any;
    }
    if (
      typeLower.startsWith("unique_ptr<") ||
      typeLower.startsWith("std::unique_ptr<") ||
      typeLower.startsWith("shared_ptr<") ||
      typeLower.startsWith("std::shared_ptr<")
    ) {
      return null;
    }
    if (resolveTemplateBlueprint(this.classBlueprints, resolvedType)) {
      return this.instantiateStruct(resolvedType, constructorArgs);
    }
    if (this.enumBlueprints?.has(resolvedType)) {
      return 0;
    }
    if (this.isContainerType(typeLower)) {
      return this.createMockContainer([], typeLower);
    }
    if (typeLower.includes("multiset")) {
      return createMultiset([]) as any;
    } else if (typeLower.includes("unordered_set") || typeLower.includes("set")) {
      const s: any = new Set();
      if (!typeLower.includes("unordered_set")) s.__ordered = true;
      return s;
    }
    if (typeLower.includes("unordered_map") || typeLower.includes("map")) {
      const m: any = new Map();
      if (!typeLower.includes("unordered_map")) m.__ordered = true;
      return m;
    }
    if (
      typeLower === "string" ||
      typeLower === "std::string" ||
      typeLower === "wstring" ||
      typeLower === "std::wstring"
    )
      return "";
    if (typeLower.includes("bitset")) {
      const match = typeLower.match(/<(\d+)>/);
      const size = match ? parseInt(match[1]) : 0;
      return { __type: "bitset", data: "0".repeat(size) };
    }
    if (typeLower.includes("bool")) return false;
    if (
      typeLower.includes("int") ||
      typeLower.includes("long") ||
      typeLower.includes("short") ||
      typeLower.includes("double") ||
      typeLower.includes("float") ||
      typeLower.includes("char") ||
      typeLower === "auto"
    )
      return 0;
    if (typeLower.includes("*") || typeLower.includes("nullptr")) return null;
    return 0;
  }

  private defineStructuredBinding(
    node: IRVariableDeclaration,
    resolvedType: string,
    value: CppValue,
    isConst: boolean,
  ): void {
    const parts = node.name
      .slice(1, -1)
      .split(",")
      .map((s) => s.trim());

    if (Array.isArray(value)) {
      parts.forEach((p, idx) => {
        if (p) this.scopeManager.defineVariable(p, resolvedType, (value as any[])[idx], isConst);
      });
    } else if (
      value &&
      typeof value === "object" &&
      Array.isArray((value as any).data) &&
      ((value as any).__isContainer || (value as any).__isTuple || (value as any).__tuple)
    ) {
      const arr = (value as any).data as any[];
      parts.forEach((p, idx) => {
        if (p) this.scopeManager.defineVariable(p, resolvedType, arr[idx], isConst);
      });
    } else if (
      value &&
      typeof value === "object" &&
      !(value instanceof Map) &&
      !(value instanceof Set)
    ) {
      const keys = Object.keys(value as Record<string, any>).filter((k) => !k.startsWith("__"));
      parts.forEach((p, idx) => {
        if (p)
          this.scopeManager.defineVariable(p, resolvedType, (value as any)[keys[idx]], isConst);
      });
    } else {
      parts.forEach((p) => {
        if (p) this.scopeManager.defineVariable(p, resolvedType, value, isConst);
      });
    }

    this.eventEmitter.emit(node.line, EventType.DECLARE, {
      variable: node.name,
      type: resolvedType,
      value,
    });
  }

  private instantiateStruct(
    typeName: string,
    constructorArgs: IRExpression[],
  ): Record<string, any> {
    if (this.instantiateCallback) {
      return this.instantiateCallback(typeName, constructorArgs) as Record<string, any>;
    }
    const resolved = resolveTemplateBlueprint(this.classBlueprints, typeName);
    const blueprint = resolved ? resolved.blueprint : this.classBlueprints!.get(typeName)!;
    const instance: Record<string, any> = { __type: resolved ? resolved.blueprintName : typeName };

    for (const field of blueprint.fields) {
      if (field.defaultValue) {
        instance[field.name] = this.evaluator.evaluate(field.defaultValue);
      } else {
        const t = field.type.toLowerCase();
        if (t.includes("unordered_map") || t.includes("map")) {
          const m: any = new Map();
          if (!t.includes("unordered_map")) m.__ordered = true;
          instance[field.name] = m;
        } else if (t.includes("unordered_set") || t.includes("set")) {
          const s: any = new Set();
          if (!t.includes("unordered_set")) s.__ordered = true;
          instance[field.name] = s;
        } else if (
          t.includes("vector") ||
          t.includes("list") ||
          t.includes("deque") ||
          t.includes("queue") ||
          t.includes("stack")
        ) {
          instance[field.name] = this.createMockContainer([], t);
        } else if (t.includes("[]")) instance[field.name] = [];
        else if (t === "string" || t === "std::string" || t === "wstring")
          instance[field.name] = "";
        else if (t.includes("bool")) instance[field.name] = false;
        else if (t.includes("*") || t.includes("nullptr")) instance[field.name] = null;
        else instance[field.name] = 0;
      }
    }

    for (let i = 0; i < constructorArgs.length && i < blueprint.fields.length; i++) {
      instance[blueprint.fields[i].name] = this.evaluator.evaluate(constructorArgs[i]);
    }

    return instance;
  }

  public createMockContainer(initialData: any[], typeLower: string = ""): Record<string, any> {
    return createMockContainer(initialData, typeLower);
  }
}
