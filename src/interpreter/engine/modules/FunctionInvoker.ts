import {
  resolveTemplateBlueprint,
  buildTemplateBindings,
  parseCppTypeName,
  splitTopLevelTemplateArgs,
  normalizeTypeArg,
} from "../../utils/templateUtils";
import { handleArrayMethod } from "./stdlib/ContainerMethods";
import { convertInitListToStructInstance, allocateStructInstance } from "./ConstructorInvoker";
import { dispatchBuiltinContainerMethod, emitStlMutationIfNeeded } from "./MethodInvoker";
import { isStringStream, stringStreamGetline } from "./stdlib/StdTupleStream";
import { createElemRef, bindLambdaCaptures } from "./ReferenceResolver";
import { isIterator, derefIterator } from "./IteratorFactory";
import {
  resolveFunctionOverload,
  findStructOperator,
} from "../../evaluator/modules/OperatorDispatcher";
import type {
  IRFunctionCall,
  IRMethodCall,
  IRNewExpression,
  IRLambdaExpression,
  IRExpression,
  IRFunctionDeclaration,
} from "../../ir/IRNode";
import { ExpressionEvaluator } from "../../evaluator/ExpressionEvaluator";
import { StatementExecutor } from "../../executor/StatementExecutor";
import { IRWalker } from "../../walker/IRWalker";
import { EventType } from "../../types";
import type { CppValue, CppType, StaticStorageKey, EvalResult } from "../../types";
import {
  ReturnSignal,
  BreakpointSignal,
  cloneRuntimeValue,
  makeMockContainer,
} from "../../utils/helpers";
import { handleMathFunction } from "./stdlib/MathFunctions";
import { handleStdChar } from "./stdlib/StdChar";
import { handleStdStringFuncs } from "./stdlib/StdStringFuncs";
import { handleStdMathExtra } from "./stdlib/StdMathExtra";
import { handleStdIo } from "./stdlib/StdIo";
import type { EngineContext } from "./EngineContext";
import type { NativeFunctionHandler } from "./NativeFunctionHandler";

export class FunctionInvoker {
  constructor(
    private ctx: EngineContext,
    private nativeHandler: NativeFunctionHandler,
  ) {}

  public invokeFunctionCall(
    callNode: IRFunctionCall,
    currentEvaluator: ExpressionEvaluator,
  ): CppValue {
    let fn = callNode.callee;

    if (!this.ctx.callStack.isEmpty()) {
      const activeScope = this.ctx.callStack.peek().scopeManager;
      try {
        const thisObj = activeScope.getVariable("this")?.value;
        if (thisObj && typeof thisObj === "object" && (thisObj as any).__type) {
          const structDef = this.ctx.classBlueprints.get((thisObj as any).__type);
          if (structDef && structDef.methods && structDef.methods.some((m: any) => m.name === fn)) {
            return this.invokeMethodCall(
              {
                kind: "MethodCall",
                line: callNode.line,
                object: { kind: "Identifier", name: "this", line: callNode.line } as any,
                method: fn,
                arrow: true,
                arguments: callNode.arguments,
              },
              currentEvaluator,
            );
          }
        }
      } catch {}
    }

    if (fn === "swap" && callNode.arguments.length === 2) {
      return this.nativeHandler.nativeSwap(callNode, currentEvaluator);
    }

    if (fn === "__init_field") {
      try {
        const fieldName = String(currentEvaluator.evaluate(callNode.arguments[0]) ?? "").replace(
          /^"|"$/g,
          "",
        );
        const thisObj = !this.ctx.callStack.isEmpty()
          ? this.ctx.callStack.peek().scopeManager.getVariable("this")?.value
          : null;
        if (thisObj && typeof thisObj === "object") {
          const baseName = fieldName.split("<")[0].trim();
          if (this.ctx.classBlueprints.has(baseName)) {
            const blueprint = this.ctx.classBlueprints.get(baseName)!;
            if (blueprint.constructors && blueprint.constructors.length > 0) {
              const ctorArgs = callNode.arguments.slice(1);
              const evaluatedArgs = ctorArgs.map((arg: any) => currentEvaluator.evaluate(arg));
              const ctor =
                blueprint.constructors.find(
                  (c: any) => c.parameters.length === evaluatedArgs.length,
                ) || blueprint.constructors[0];
              this.invokeStructMethod(thisObj, baseName, ctor, evaluatedArgs);
            }
          } else {
            if (callNode.arguments.length > 1) {
              (thisObj as any)[fieldName] = currentEvaluator.evaluate(callNode.arguments[1]);
            } else if (!(fieldName in thisObj)) {
              (thisObj as any)[fieldName] = 0;
            }
          }
        }
      } catch (e) {
        // ignore init errors
      }
      return undefined;
    }

    if (fn === "__sizeof_pack") {
      if (callNode.arguments.length === 0) return 0;
      const val = currentEvaluator.evaluate(callNode.arguments[0]) as any;
      if (val && typeof val === "object" && val.__pack && Array.isArray(val.items)) {
        return val.items.length;
      }
      return Array.isArray(val) ? val.length : 0;
    }

    if (fn === "noexcept") {
      return true;
    }

    if (fn === "typeid") {
      const arg = callNode.arguments[0];
      let resolvedName = "unknown";
      if (arg) {
        if (arg.kind === "Identifier") {
          const idName = (arg as any).name as string;
          const primitives = new Set([
            "int",
            "double",
            "float",
            "char",
            "bool",
            "long",
            "short",
            "string",
            "void",
          ]);
          if (primitives.has(idName) || this.ctx.classBlueprints.has(idName)) {
            resolvedName = idName;
          } else {
            try {
              const res = currentEvaluator.evaluateWithType(arg);
              if (res.value && typeof res.value === "object" && (res.value as any).__type) {
                resolvedName = String((res.value as any).__type);
              } else {
                resolvedName = String(res.type || typeof res.value);
              }
            } catch {
              resolvedName = idName;
            }
          }
        } else {
          const res = currentEvaluator.evaluateWithType(arg);
          if (res.value && typeof res.value === "object" && (res.value as any).__type) {
            resolvedName = String((res.value as any).__type);
          } else {
            resolvedName = String(res.type || typeof res.value);
          }
        }
      }
      return { __typeInfo: true, __typeName: resolvedName } as any;
    }

    if (fn === "__delete") {
      if (callNode.arguments.length > 0) {
        try {
          const target = currentEvaluator.evaluate(callNode.arguments[0]);
          if (
            target &&
            typeof target === "object" &&
            (target as any).__type &&
            !(target as any).__destroyed
          ) {
            this.invokeDestructor(target as Record<string, any>);
          }
        } catch {}
      }
      return undefined;
    }

    let localFuncRef: any = undefined;
    try {
      if (!this.ctx.callStack.isEmpty()) {
        const activeScope = this.ctx.callStack.peek().scopeManager;

        try {
          const thisObj = activeScope.getVariable("this")?.value;
          if (thisObj && typeof thisObj === "object" && (thisObj as any).__type) {
            const blueprint = this.ctx.classBlueprints.get((thisObj as any).__type);
            if (blueprint && blueprint.methods) {
              const method = blueprint.methods.find((m: any) => m.name === fn);
              if (method) {
                const evaluatedArgs = callNode.arguments.map((arg: any) =>
                  currentEvaluator.evaluate(arg),
                );
                return this.invokeStructMethod(
                  thisObj as any,
                  (thisObj as any).__type,
                  method,
                  evaluatedArgs,
                );
              }
            }
          }
        } catch {}

        let candidate = activeScope.getVariable(fn)?.value;
        const refSeen = new Set<any>();
        while (candidate && typeof candidate === "object" && "__ref" in (candidate as any)) {
          if (refSeen.has(candidate)) break;
          refSeen.add(candidate);
          candidate = (candidate as any).__callerScope.getVariable((candidate as any).__ref)?.value;
        }
        if (
          typeof candidate === "function" ||
          typeof candidate === "string" ||
          (candidate &&
            typeof candidate === "object" &&
            "kind" in candidate &&
            (candidate as any).kind === "LambdaExpression")
        ) {
          localFuncRef = candidate;
        }
      }
    } catch {}

    // Resolve template type parameter default construction (e.g. T()) and template-template params (e.g. Comparator<T>())
    if (!this.ctx.callStack.isEmpty()) {
      try {
        const thisObj = this.ctx.callStack.peek().scopeManager.getVariable("this")?.value as any;
        const tBindings: Record<string, string | number> | undefined = thisObj?.__templateBindings;
        if (tBindings) {
          if (fn in tBindings && typeof tBindings[fn] === "string") {
            const boundType = String(tBindings[fn]);
            const resolvedBound = resolveTemplateBlueprint(this.ctx.classBlueprints, boundType);
            if (resolvedBound) {
              const inst = this.instantiateStructAndExecuteConstructor(
                boundType,
                callNode.arguments,
                currentEvaluator,
              );
              const opCall = resolvedBound.blueprint.methods?.find(
                (m: any) => m.name === "operator()",
              );
              if (opCall) {
                const functorFn = ((...fArgs: any[]) =>
                  this.invokeStructMethod(inst, resolvedBound.blueprintName, opCall, fArgs)) as any;
                Object.assign(functorFn, inst);
                return functorFn;
              }
              return inst;
            }
            const btLower = boundType.toLowerCase();
            if (btLower === "string" || btLower === "std::string") return "";
            if (btLower.endsWith("*")) return null;
            if (btLower === "bool") return false;
            return 0;
          }
          const parsedFn = parseCppTypeName(fn);
          if (parsedFn.baseName in tBindings && typeof tBindings[parsedFn.baseName] === "string") {
            const mappedBase = String(tBindings[parsedFn.baseName]);
            const mappedArgs = parsedFn.templateArgs.map((a) =>
              a in tBindings ? String(tBindings[a]) : a,
            );
            fn = mappedArgs.length > 0 ? `${mappedBase}<${mappedArgs.join(",")}>` : mappedBase;
          }
        }
      } catch {}
    }

    // Handle qualified class static/base method calls (e.g. Employee::display(), Utilities::Statistics<int>::sum(v))
    if (fn.includes("::")) {
      const parts = fn.split("::");
      if (parts.length >= 2) {
        const methodName = parts[parts.length - 1];
        const classCandidate = parts[parts.length - 2];
        const resolvedCls = resolveTemplateBlueprint(this.ctx.classBlueprints, classCandidate);
        if (resolvedCls) {
          const { blueprintName, blueprint, templateArgs } = resolvedCls;
          const method = blueprint.methods?.find((m: any) => m.name === methodName);
          if (method) {
            const evaluatedArgs = callNode.arguments.map((arg: any) =>
              currentEvaluator.evaluate(arg),
            );
            let receiver: Record<string, any> | null = null;
            try {
              const thisObj = !this.ctx.callStack.isEmpty()
                ? (this.ctx.callStack.peek().scopeManager.getVariable("this")?.value as any)
                : null;
              if (thisObj && typeof thisObj === "object" && thisObj.__type) {
                const isSub = (cls: string, target: string, seen = new Set<string>()): boolean => {
                  if (cls === target) return true;
                  if (seen.has(cls)) return false;
                  seen.add(cls);
                  const bp = this.ctx.classBlueprints.get(cls);
                  return bp?.baseClasses?.some((b) => isSub(b, target, seen)) ?? false;
                };
                if (isSub(thisObj.__type, blueprintName)) {
                  receiver = thisObj;
                }
              }
            } catch {}
            if (!receiver) {
              const bindings = buildTemplateBindings(blueprint, templateArgs);
              receiver = {
                __type: blueprintName,
                ...(Object.keys(bindings).length > 0 ? { __templateBindings: bindings } : {}),
              };
            }
            return this.invokeStructMethod(receiver, blueprintName, method, evaluatedArgs);
          }
        }
      }
    }

    if (fn.includes("::") && !this.ctx.functions.has(fn) && !localFuncRef) {
      const bareFn = fn.split("::").pop()!;
      const bareNoTpl = bareFn.split("<")[0].trim();
      if (this.ctx.functions.has(bareFn)) fn = bareFn;
      else if (this.ctx.functions.has(bareNoTpl)) fn = bareNoTpl;
    } else if (fn.includes("<") && !this.ctx.functions.has(fn) && !localFuncRef) {
      const bareNoTpl = fn.split("<")[0].trim();
      if (this.ctx.functions.has(bareNoTpl)) fn = bareNoTpl;
    }

    if (localFuncRef || this.ctx.functions.has(fn)) {
      const args = callNode.arguments.map((arg: any) => currentEvaluator.evaluate(arg));
      if (localFuncRef) {
        if (typeof localFuncRef === "function") return localFuncRef(...args);
        if (typeof localFuncRef === "string")
          return this.invokeFunction(localFuncRef, args, callNode.arguments, currentEvaluator);
        if (localFuncRef.kind === "LambdaExpression")
          return this.invokeFunction(localFuncRef, args, callNode.arguments, currentEvaluator);
      }
      return this.invokeFunction(fn, args, callNode.arguments, currentEvaluator);
    }

    if (fn === "setw" || fn === "setprecision" || fn === "setfill") {
      const argVal = callNode.arguments[0]
        ? currentEvaluator.evaluate(callNode.arguments[0])
        : undefined;
      return { __streamManip: fn, __streamArg: argVal } as any;
    }

    const stdStringRes = handleStdStringFuncs(fn, callNode, currentEvaluator);
    if (stdStringRes !== undefined) return stdStringRes;

    if (
      fn.startsWith("vector") ||
      fn.startsWith("list") ||
      fn.startsWith("deque") ||
      fn.startsWith("array")
    ) {
      const args = callNode.arguments.map((arg: any) => currentEvaluator.evaluate(arg));
      let size = -1;
      let fill = 0;
      if (args.length >= 1 && typeof args[0] === "number") size = args[0];
      if (args.length >= 2) fill = args[1] as any;
      if (size >= 0) {
        const clonedItems = Array.from({ length: size }, () => cloneRuntimeValue(fill));
        const container = makeMockContainer(clonedItems);
        container.__type = fn;
        container.__isContainer = true;
        return container;
      } else {
        const container = makeMockContainer([]);
        container.__type = fn;
        container.__isContainer = true;
        return container;
      }
    }

    if (fn.startsWith("make_shared<")) {
      const typeStr = fn.substring(12, fn.length - 1);
      if (this.ctx.classBlueprints.has(typeStr)) {
        return this.instantiateStructAndExecuteConstructor(
          typeStr,
          callNode.arguments,
          currentEvaluator,
        );
      }
    }

    if (fn.startsWith("dynamic_cast<")) {
      // const typeStr = fn.substring(13, fn.length - 2); // e.g., Engineer* -> Engineer
      const evaluatedArgs = callNode.arguments.map((arg: any) => currentEvaluator.evaluate(arg));
      if (evaluatedArgs.length > 0) {
        const obj = evaluatedArgs[0];
        if (obj && typeof obj === "object" && (obj as any).__type) {
          return obj;
        }
      }
      return 0; // NULL
    }

    if (["reverse", "max_element", "min_element", "accumulate"].includes(fn)) {
      return this.nativeHandler.nativeContainerAlgorithm(fn, callNode, currentEvaluator);
    }
    if (fn === "sort" || fn === "stable_sort")
      return this.nativeHandler.nativeSort(fn, callNode, currentEvaluator);
    if (fn === "fill" || fn === "fill_n")
      return this.nativeHandler.nativeFill(fn, callNode, currentEvaluator);
    if (fn === "memset" || fn === "std::memset")
      return this.nativeHandler.nativeMemset(callNode, currentEvaluator);
    if (fn === "count" || fn === "count_if")
      return this.nativeHandler.nativeCount(fn, callNode, currentEvaluator);
    if (fn === "find") return this.nativeHandler.nativeFind(false, callNode, currentEvaluator);
    if (fn === "find_if") return this.nativeHandler.nativeFind(true, callNode, currentEvaluator);
    if (fn === "all_of")
      return this.nativeHandler.nativeQuantifier("all", callNode, currentEvaluator);
    if (fn === "any_of")
      return this.nativeHandler.nativeQuantifier("any", callNode, currentEvaluator);
    if (fn === "none_of")
      return this.nativeHandler.nativeQuantifier("none", callNode, currentEvaluator);
    if (fn === "for_each") return this.nativeHandler.nativeForEach(callNode, currentEvaluator);
    if (fn === "transform") return this.nativeHandler.nativeTransform(callNode, currentEvaluator);
    if (fn === "remove_if") return this.nativeHandler.nativeRemoveIf(callNode, currentEvaluator);
    if (fn === "iota") return this.nativeHandler.nativeIota(callNode, currentEvaluator);
    if (fn === "rotate") return this.nativeHandler.nativeRotate(callNode, currentEvaluator);
    if (fn === "copy") return this.nativeHandler.nativeCopy(callNode, currentEvaluator);
    if (fn === "partition") return this.nativeHandler.nativePartition(callNode, currentEvaluator);
    if (fn === "unique") return this.nativeHandler.nativeUnique(callNode, currentEvaluator);
    if (fn === "next_permutation" || fn === "prev_permutation")
      return this.nativeHandler.nativePermutation(fn, callNode, currentEvaluator);
    if (fn === "lower_bound" || fn === "upper_bound")
      return this.nativeHandler.nativeBinaryBound(fn, callNode, currentEvaluator);
    if (fn === "binary_search")
      return this.nativeHandler.nativeBinarySearch(callNode, currentEvaluator);
    if (fn === "next" || fn === "std::next")
      return this.nativeHandler.nativeIterStep(1, callNode, currentEvaluator);
    if (fn === "prev" || fn === "std::prev")
      return this.nativeHandler.nativeIterStep(-1, callNode, currentEvaluator);
    if (fn === "advance" || fn === "std::advance")
      return this.nativeHandler.nativeAdvance(callNode, currentEvaluator);
    if (fn === "distance" || fn === "std::distance")
      return this.nativeHandler.nativeDistance(callNode, currentEvaluator);
    if (fn === "remove" || fn === "std::remove")
      return this.nativeHandler.nativeRemove(callNode, currentEvaluator);
    if (fn === "is_sorted" || fn === "std::is_sorted")
      return this.nativeHandler.nativeIsSorted(callNode, currentEvaluator);
    if (
      fn === "nth_element" ||
      fn === "std::nth_element" ||
      fn === "partial_sort" ||
      fn === "std::partial_sort"
    )
      return this.nativeHandler.nativePartialOrNthSort(callNode, currentEvaluator);
    if (fn === "replace" || fn === "std::replace")
      return this.nativeHandler.nativeReplace(callNode, currentEvaluator);
    if (fn === "equal" || fn === "std::equal")
      return this.nativeHandler.nativeEqual(callNode, currentEvaluator);
    if (fn === "partial_sum" || fn === "std::partial_sum")
      return this.nativeHandler.nativePartialSum(callNode, currentEvaluator);
    if (fn === "memcpy" || fn === "std::memcpy")
      return this.nativeHandler.nativeMemcpy(callNode, currentEvaluator);

    const mathExtraRes = handleStdMathExtra(fn, callNode, currentEvaluator);
    if (mathExtraRes !== undefined) return mathExtraRes;

    const stdCharRes = handleStdChar(fn, callNode, currentEvaluator);
    if (stdCharRes !== undefined) return stdCharRes;

    const stdIoRes = handleStdIo(fn, callNode, currentEvaluator, this.ctx);
    if (stdIoRes !== undefined) return stdIoRes;

    const args = callNode.arguments.map((arg: any) => currentEvaluator.evaluate(arg));
    const mathRes = handleMathFunction(fn, args as number[], callNode.line, this.ctx);
    if (mathRes !== undefined) return mathRes;

    if (fn === "make_pair" || fn === "pair") {
      return [args[0], args.length > 1 ? args[1] : 0];
    }
    const getMatch = fn.match(/^(?:std::)?get<\s*(\d+)\s*>$/);
    if (getMatch && args.length >= 1 && Array.isArray(args[0])) {
      return args[0][parseInt(getMatch[1], 10)];
    }
    if (fn === "getline" && callNode.arguments.length >= 2) {
      const streamObj = args[0];
      const delim = args.length >= 3 ? String(args[2]) : "\n";
      let lineStr: string | null = null;
      if (isStringStream(streamObj)) {
        lineStr = stringStreamGetline(streamObj, delim);
      } else if (streamObj && typeof streamObj === "object" && (streamObj as any).__isCin) {
        const targetArg = callNode.arguments[1];
        const targetVar = targetArg?.kind === "Identifier" ? (targetArg as any).name : "line";
        const rawIn = this.ctx.provideInput
          ? this.ctx.provideInput({ variable: targetVar, varType: "string", line: callNode.line })
          : null;
        lineStr = rawIn !== null && rawIn !== undefined ? String(rawIn) : null;
      }
      if (lineStr === null || lineStr === undefined) return false;
      const targetExpr = callNode.arguments[1];
      if (targetExpr.kind === "Identifier") {
        const vName = (targetExpr as any).name;
        this.ctx.callStack.peek().scopeManager.assignVariable(vName, lineStr);
        this.ctx.eventEmitter.emit(callNode.line, EventType.ASSIGNMENT, {
          variable: vName,
          value: lineStr,
        });
      }
      return true;
    }
    if (fn === "make_tuple") {
      return args;
    }
    if (fn === "assert") {
      if (!args[0])
        throw new Error(`Assertion Failed at line ${callNode.line}: assert() evaluated to false.`);
      return undefined;
    }

    // Temporary struct/class construction (e.g., Employee(501, "David"), Utilities::Greater<int>())
    const resolvedCtorBp = resolveTemplateBlueprint(this.ctx.classBlueprints, fn);
    if (resolvedCtorBp && !this.ctx.functions.has(fn)) {
      const inst = this.instantiateStructAndExecuteConstructor(
        fn,
        callNode.arguments,
        currentEvaluator,
      );
      const opCall = resolvedCtorBp.blueprint.methods?.find((m: any) => m.name === "operator()");
      if (opCall) {
        const functorFn = ((...fArgs: any[]) =>
          this.invokeStructMethod(inst, resolvedCtorBp.blueprintName, opCall, fArgs)) as any;
        Object.assign(functorFn, inst);
        return functorFn;
      }
      return inst;
    }

    return this.invokeFunction(fn, args, callNode.arguments, currentEvaluator);
  }

  public invokeMethodCall(
    methodNode: IRMethodCall,
    currentEvaluator: ExpressionEvaluator,
  ): CppValue {
    let objInstance: CppValue;
    try {
      objInstance = currentEvaluator.evaluate(methodNode.object);
    } catch {
      objInstance = undefined as any;
    }

    if (objInstance === undefined || objInstance === null) {
      if (methodNode.object.kind === "Identifier") {
        const varName = (methodNode.object as any).name;
        objInstance = [];
        const scope = this.ctx.callStack.peek().scopeManager;
        try {
          scope.assignVariable(varName, objInstance);
        } catch {
          scope.defineVariable(varName, "auto", objInstance);
        }
      } else if (methodNode.object.kind === "SubscriptExpression") {
        const subExpr = methodNode.object as any;
        const parentObj = currentEvaluator.evaluate(subExpr.object);
        const index = currentEvaluator.evaluate(subExpr.index) as string | number;
        if (parentObj) {
          objInstance = [];
          if (parentObj instanceof Map) (parentObj as Map<any, any>).set(index, objInstance);
          else if (Array.isArray(parentObj)) (parentObj as any[])[index as number] = objInstance;
          else if ((parentObj as any)?.data) (parentObj as any).data[index as number] = objInstance;
          else (parentObj as any)[index] = objInstance;
        }
      } else if (methodNode.object.kind === "MemberExpression") {
        const memExpr = methodNode.object as any;
        try {
          const parentObj = currentEvaluator.evaluate(memExpr.object);
          if (parentObj && typeof parentObj === "object") {
            objInstance = [];
            (parentObj as any)[memExpr.property] = objInstance;
          }
        } catch {}
      }
    }

    if (objInstance === undefined || objInstance === null) {
      throw new Error(
        `Memory Access Violation at line ${methodNode.line}: Attempted to call method '${methodNode.method}' on a null reference.`,
      );
    }

    const args = methodNode.arguments.map((arg: any) => currentEvaluator.evaluate(arg));
    if (typeof objInstance === "string" && methodNode.object.kind === "Identifier") {
      try {
        const refreshed = currentEvaluator.evaluate(methodNode.object);
        if (typeof refreshed === "string") objInstance = refreshed;
      } catch {}
    }
    const method = methodNode.method;
    const isSet = objInstance instanceof Set;
    const isMap = objInstance instanceof Map;
    const isString = typeof objInstance === "string";
    const isMock =
      !isSet &&
      !isMap &&
      !isString &&
      typeof objInstance === "object" &&
      (objInstance as any).__type !== "multiset" &&
      "data" in (objInstance as any) &&
      Array.isArray((objInstance as any).data);
    const isArr = Array.isArray(objInstance);
    const targetArr = isArr ? (objInstance as any[]) : isMock ? (objInstance as any).data : null;

    this.ctx.eventEmitter.emit(methodNode.line, EventType.FUNCTION_CALL, {
      function: method,
      args,
    });
    let result: any = undefined;
    let handled = false;

    if (
      (method === "push_back" || method === "push" || method === "insert") &&
      args.length > 0 &&
      Array.isArray(args[0]) &&
      objInstance &&
      (objInstance as any).__elementType
    ) {
      const elementType = (objInstance as any).__elementType;
      const blueprintKey = Array.from(this.ctx.classBlueprints.keys()).find(
        (k) => k.toLowerCase() === elementType,
      );
      if (blueprintKey) {
        args[0] = convertInitListToStructInstance(this.ctx, blueprintKey, args[0]);
      }
    }

    if (method === "clear" && targetArr && targetArr.length > 0) {
      for (const el of targetArr) {
        if (el && typeof el === "object" && (el as any).__type && !(el as any).__destroyed) {
          this.invokeDestructor(el as Record<string, any>);
        }
      }
    }

    if (!isMock) {
      const builtinRes = dispatchBuiltinContainerMethod(
        this.ctx,
        method,
        args,
        objInstance,
        methodNode.object,
      );
      handled = builtinRes.handled;
      result = builtinRes.result;
    } else if (typeof (objInstance as any)[method] === "function") {
      result = (objInstance as any)[method](...args);
      handled = true;
    }

    if (
      !handled &&
      objInstance &&
      typeof objInstance === "object" &&
      (objInstance as Record<string, any>).__type
    ) {
      const typeName = (objInstance as Record<string, any>).__type;
      const blueprint = this.ctx.classBlueprints.get(typeName);
      if (blueprint && blueprint.methods) {
        const methodDecl =
          blueprint.methods.find(
            (m: any) => m.name === method && m.parameters.length === args.length,
          ) || blueprint.methods.find((m: any) => m.name === method);
        if (methodDecl) {
          result = this.invokeStructMethod(
            objInstance as Record<string, any>,
            typeName,
            methodDecl,
            args,
          );
          handled = true;
        }
      }
    }

    if (!handled && targetArr !== null) {
      const { handled: h, result: r } = handleArrayMethod(
        method,
        args,
        targetArr,
        objInstance,
        isArr,
      );
      handled = h;
      result = r;
    }

    if (!handled && !isSet && !isMap && !isString) {
      const methodFn = (objInstance as Record<string, any>)[method];
      if (typeof methodFn === "function") {
        result = methodFn.call(objInstance, ...args);
        handled = true;
      }
    }

    if (!handled && method === "get" && objInstance && (objInstance as any).__type) {
      result = objInstance;
      handled = true;
    }

    if (handled) {
      emitStlMutationIfNeeded(this.ctx, methodNode.line, method, methodNode.object, objInstance);
    }

    if (!handled) {
      const b =
        objInstance && (objInstance as any).__type
          ? this.ctx.classBlueprints.get((objInstance as any).__type)
          : null;
      if (typeof import.meta !== "undefined" && (import.meta as any).env?.DEV) {
        console.log(
          `[FunctionInvoker] Linker error for '${method}'. Object type: ${objInstance ? (objInstance as any).__type : "unknown"}, Blueprint methods: ${b?.methods ? b.methods.map((m: any) => m.name).join(", ") : "none"}`,
        );
      }
      throw new Error(
        `Linker Error at line ${methodNode.line}: Method '${method}' is not defined on this object type.`,
      );
    }

    this.ctx.eventEmitter.emit(methodNode.line, EventType.FUNCTION_RETURN, {
      function: method,
      returnValue: result,
    });
    return result;
  }

  public invokeFunction(
    target: string | any,
    args: CppValue[],
    rawArgs?: IRExpression[],
    callerEvaluator?: ExpressionEvaluator,
  ): CppValue {
    const isLambda = typeof target === "object" && target?.kind === "LambdaExpression";
    const name = isLambda ? "<lambda>" : (target as string);
    const inferredArgTypes = args.map((v) =>
      typeof v === "boolean"
        ? "bool"
        : typeof v === "string"
          ? "string"
          : typeof v === "number"
            ? Number.isInteger(v)
              ? "int"
              : "double"
            : ((v as any)?.__type ?? "unknown"),
    );
    const func = isLambda
      ? target
      : resolveFunctionOverload(
          name,
          args.length,
          inferredArgTypes,
          this.ctx.functions,
          this.ctx.functionOverloads,
        );

    const looksLikeType = /^[A-Z]/.test(name);
    if (!func) {
      if (looksLikeType && args.length === 1 && typeof args[0] === "number")
        return new Array(args[0]).fill(0);
      if (looksLikeType && args.length === 2 && typeof args[0] === "number")
        return new Array(args[0]).fill(args[1]);
      throw new Error(`Linker Error: Undefined reference to function '${name}'.`);
    }

    const hasVariadicParam = func.parameters.some((p: any) => p.isVariadic);
    if (!hasVariadicParam && args.length > func.parameters.length) {
      throw new Error(
        `Parameter Mismatch: '${name}' expects ${func.parameters.length} argument(s) but received ${args.length}.`,
      );
    }

    const callerScope = this.ctx.callStack.isEmpty()
      ? null
      : this.ctx.callStack.peek().scopeManager;
    const onStaticAssign = (varName: string, value: CppValue) => {
      const sym = frame.scopeManager.getVariable(varName);
      this.ctx.staticStorage.set(`${name}::${varName}` as StaticStorageKey, {
        type: sym.type as CppType,
        value,
      });
    };
    const frame = this.ctx.callStack.push(
      name,
      0,
      this.ctx.globalScopeManager || undefined,
      onStaticAssign,
    );

    this.ctx.eventEmitter.emit(func.line, EventType.FUNCTION_CALL, { function: name, args });

    for (const [key, record] of this.ctx.staticStorage) {
      const [funcName, varName] = (key as string).split("::");
      if (funcName === name) {
        try {
          frame.scopeManager.injectIntoBase(varName, record.type, record.value, false, true);
        } catch {}
      }
    }

    const nameParts = name.split("::");
    const isClassMethod = nameParts.length === 2;
    const className = isClassMethod ? nameParts[0] : null;
    if (className) {
      const blueprint = this.ctx.classBlueprints.get(className);
      if (blueprint && blueprint.fields) {
        const staticScope = {
          getVariable: (varName: string) => {
            const globalKey = `${className}::${varName}`;
            try {
              const sym = this.ctx.globalScopeManager!.getVariable(globalKey);
              return { name: varName, type: sym.type, value: sym.value };
            } catch {
              throw new Error(`Static member ${varName} not found in ${className}`);
            }
          },
          assignVariable: (varName: string, value: any) => {
            const globalKey = `${className}::${varName}`;
            try {
              this.ctx.globalScopeManager!.assignVariable(globalKey, value);
            } catch {
              throw new Error(`Static member ${varName} not found in ${className}`);
            }
          },
        } as any;
        for (const field of blueprint.fields) {
          const globalKey = `${className}::${field.name}`;
          let exists = false;
          try {
            this.ctx.globalScopeManager!.getVariable(globalKey);
            exists = true;
          } catch {}

          if (exists) {
            try {
              frame.scopeManager.defineVariable(field.name, "auto", {
                __ref: field.name,
                __callerScope: staticScope,
              });
            } catch {}
          }
        }
      }
    }

    func.parameters.forEach((param: any, index: number) => {
      if (param.isVariadic) {
        const packItems = args.slice(index).map((v) => cloneRuntimeValue(v));
        frame.scopeManager.defineShadowing(param.name, "auto", {
          __pack: true,
          items: packItems,
        } as any);
        return;
      }
      let paramType = param.type as CppType;
      if (paramType.includes("[]") || paramType.includes("*")) paramType = "array" as any;
      let argValue = index < args.length ? args[index] : undefined;

      if (
        param.isReference &&
        rawArgs &&
        index < rawArgs.length &&
        rawArgs[index].kind === "Identifier"
      ) {
        argValue = { __ref: (rawArgs[index] as any).name, __callerScope: callerScope };
      } else if (
        param.isReference &&
        rawArgs &&
        index < rawArgs.length &&
        rawArgs[index].kind === "SubscriptExpression" &&
        callerEvaluator
      ) {
        const subExpr = rawArgs[index] as any;
        const container = callerEvaluator.evaluate(subExpr.object);
        const idx = callerEvaluator.evaluate(subExpr.index) as number | string;
        const vName = subExpr.object?.kind === "Identifier" ? subExpr.object.name : "array";
        argValue = createElemRef(container, idx, vName) as any;
      } else if (argValue === undefined && param.defaultValue && callerEvaluator) {
        argValue = callerEvaluator.evaluate(param.defaultValue);
      }

      if (!param.isReference && argValue !== undefined) {
        argValue = cloneRuntimeValue(argValue);
      }

      frame.scopeManager.defineShadowing(param.name, paramType, argValue);
    });

    this.attachScopeDestructorHook(frame.scopeManager);
    const evaluator = new ExpressionEvaluator(frame.scopeManager, this.ctx.eventEmitter);
    evaluator.setInputProvider(this.ctx.provideInput);
    this.attachEvaluationInterceptor(evaluator);

    const executor = new StatementExecutor(
      frame.scopeManager,
      evaluator,
      this.ctx.eventEmitter,
      this.ctx.classBlueprints,
      this.ctx.enumBlueprints,
      this.ctx.typeAliases,
      this.ctx.staticStorage,
      name,
      (typeName: string, args: any[]) =>
        this.instantiateStructAndExecuteConstructor(typeName, args, evaluator),
    );

    const walker = new IRWalker(frame.scopeManager, evaluator, executor, this.ctx.eventEmitter);
    walker.setBreakpoints(this.ctx.breakpoints);

    let returnValue: CppValue = undefined;
    let unwoundByBreakpoint = false;
    try {
      walker.walkBlock(func.body);
    } catch (e: any) {
      if (e instanceof ReturnSignal || e?.name === "ReturnSignal") {
        returnValue = e.value;
      } else if (
        e instanceof BreakpointSignal ||
        e?.name === "BreakpointSignal" ||
        e?.name === "InputNeededSignal"
      ) {
        unwoundByBreakpoint = true;
        throw e;
      } else {
        throw e;
      }
    } finally {
      if (!unwoundByBreakpoint) {
        if (name !== "<lambda>" && name !== "__global_init__") {
          const statics = frame.scopeManager.getStaticSymbols();
          for (const [varName, record] of Object.entries(statics)) {
            const key = `${name}::${varName}` as StaticStorageKey;
            this.ctx.staticStorage.set(key, record as any);
          }
        }
        this.ctx.eventEmitter.emit(func.line, EventType.FUNCTION_RETURN, {
          function: name,
          returnValue,
        });
        this.ctx.callStack.pop();
      }
    }

    return returnValue;
  }

  public defaultForFieldType(type: string, callerEvaluator?: ExpressionEvaluator): CppValue {
    const t = type.toLowerCase();
    if (t.includes("unordered_map") || t.includes("map")) return new Map();
    if (t.includes("unordered_set") || t.includes("set")) return new Set();
    if (
      t.includes("vector") ||
      t.includes("list") ||
      t.includes("deque") ||
      t.includes("stack") ||
      t.includes("queue") ||
      t.includes("priority_queue") ||
      t.includes("array") ||
      t.includes("[]")
    ) {
      return { ...makeMockContainer([]), __type: t.split("<")[0].trim() };
    }
    if (t === "string" || t === "std::string" || t === "wstring") return "";
    if (t.includes("bitset")) {
      const match = t.match(/<(\d+)>/);
      const size = match ? parseInt(match[1]) : 0;
      return { __type: "bitset", data: "0".repeat(size) };
    }
    if (t.includes("bool")) return false;
    if (t.includes("*") || t.includes("nullptr")) return null;

    const baseType = type.split("<")[0].trim();
    if (this.ctx.classBlueprints.has(baseType) && !type.includes("*") && callerEvaluator) {
      return this.instantiateStructAndExecuteConstructor(baseType, [], callerEvaluator);
    }

    return 0;
  }

  public instantiateStructAndExecuteConstructor(
    typeName: string,
    args: IRExpression[],
    callerEvaluator: ExpressionEvaluator,
  ): Record<string, any> {
    const resolved = resolveTemplateBlueprint(this.ctx.classBlueprints, typeName);
    const resolvedName = resolved ? resolved.blueprintName : typeName;
    const blueprint = resolved ? resolved.blueprint : this.ctx.classBlueprints.get(typeName)!;
    const templateArgs = resolved ? resolved.templateArgs : [];
    const bindings = buildTemplateBindings(blueprint, templateArgs);
    const instance = allocateStructInstance(this.ctx, resolvedName);
    if (Object.keys(bindings).length > 0) {
      instance.__templateBindings = bindings;
    }

    const makeMultiDimArray = (dims: number[], fillFactory: () => CppValue): any[] => {
      if (dims.length === 0) return [];
      const [first, ...rest] = dims;
      const len = Number.isFinite(first) && first > 0 && first < 10000 ? first : 0;
      if (rest.length === 0) {
        return Array.from({ length: len }, () => fillFactory());
      }
      return Array.from({ length: len }, () => makeMultiDimArray(rest, fillFactory));
    };

    const bitWidths: Record<string, number> = {};
    for (const field of blueprint.fields) {
      let val: CppValue;
      if (field.arrayDims && field.arrayDims.length > 0) {
        const resolvedDims = field.arrayDims.map((d) => {
          if (d in bindings && typeof bindings[d] === "number") return bindings[d] as number;
          const n = parseInt(d, 10);
          return Number.isNaN(n) ? 0 : n;
        });
        const elemBaseType = field.type.replace(/\[\]/g, "").trim();
        const mappedElemType =
          elemBaseType in bindings && typeof bindings[elemBaseType] === "string"
            ? String(bindings[elemBaseType])
            : elemBaseType;
        val = makeMultiDimArray(resolvedDims, () =>
          this.defaultForFieldType(mappedElemType, callerEvaluator),
        );
      } else if (field.defaultValue) {
        val = callerEvaluator.evaluate(field.defaultValue);
      } else {
        const mappedFieldType =
          field.type in bindings && typeof bindings[field.type] === "string"
            ? String(bindings[field.type])
            : field.type;
        val = this.defaultForFieldType(mappedFieldType, callerEvaluator);
      }
      if (field.bitWidth && field.bitWidth > 0) {
        bitWidths[field.name] = field.bitWidth;
        if (typeof val === "number") val = val & ((1 << field.bitWidth) - 1);
      }
      instance[field.name] = val;
    }
    if (Object.keys(bitWidths).length > 0) {
      instance.__bitWidths = bitWidths;
    }

    const evaluatedArgs = args.map((arg) => callerEvaluator.evaluate(arg));

    if (
      blueprint.deletedMethods?.includes(`${resolvedName}/${evaluatedArgs.length}`) &&
      !blueprint.constructors?.some((c: any) => c.parameters.length === evaluatedArgs.length)
    ) {
      throw new Error(
        `Compilation Error: Call to deleted constructor '${resolvedName}' with ${evaluatedArgs.length} argument(s).`,
      );
    }

    if (blueprint.constructors && blueprint.constructors.length > 0) {
      const ctor =
        blueprint.constructors.find((c: any) => c.parameters.length === evaluatedArgs.length) ||
        blueprint.constructors.find(
          (c: any) =>
            evaluatedArgs.length <= c.parameters.length &&
            c.parameters
              .slice(evaluatedArgs.length)
              .every((p: any) => p.defaultValue !== undefined),
        ) ||
        blueprint.constructors[0];
      this.invokeStructMethod(instance, resolvedName, ctor, evaluatedArgs);
    } else {
      evaluatedArgs.forEach((v, i) => {
        if (i < blueprint.fields.length) instance[blueprint.fields[i].name] = v;
      });
    }

    return instance;
  }

  public convertInitListToStruct(typeName: string, elements: any[]): Record<string, any> {
    const blueprint = this.ctx.classBlueprints.get(typeName);
    if (!blueprint) return elements;

    const instance: Record<string, any> = { __type: typeName };

    for (const field of blueprint.fields) {
      if (field.defaultValue) {
        // Can't easily evaluate default value without evaluator context, but typically
        // initializer lists provide the values or primitive zeros suffice as fallbacks.
        const t = field.type.toLowerCase();
        if (t === "string" || t === "std::string") instance[field.name] = "";
        else if (t.includes("bool")) instance[field.name] = false;
        else instance[field.name] = 0;
      } else {
        instance[field.name] = this.defaultForFieldType(field.type);
      }
    }

    elements.forEach((v, i) => {
      if (i < blueprint.fields.length) {
        const fieldType = blueprint.fields[i].type;
        if (Array.isArray(v) && this.ctx.classBlueprints.has(fieldType)) {
          instance[blueprint.fields[i].name] = this.convertInitListToStruct(fieldType, v);
        } else {
          instance[blueprint.fields[i].name] = cloneRuntimeValue(v);
        }
      }
    });

    return instance;
  }

  public invokeStructMethod(
    instance: Record<string, any>,
    typeName: string,
    methodDecl: IRFunctionDeclaration,
    args: CppValue[],
  ): CppValue {
    const staticKeyPrefix = `${typeName}::${methodDecl.name}`;
    const onStaticAssign = (varName: string, value: CppValue) => {
      const sym = frame.scopeManager.getVariable(varName);
      this.ctx.staticStorage.set(`${staticKeyPrefix}::${varName}` as StaticStorageKey, {
        type: sym.type as CppType,
        value,
      });
    };
    const frame = this.ctx.callStack.push(
      `${typeName}::${methodDecl.name}`,
      0,
      this.ctx.globalScopeManager || undefined,
      onStaticAssign,
    );

    frame.scopeManager.defineVariable("this", typeName, instance);

    for (const [key, record] of this.ctx.staticStorage) {
      const keyStr = key as string;
      const prefix = keyStr.split("::").slice(0, -1).join("::");
      const varName = keyStr.split("::").slice(-1)[0];
      if (prefix === staticKeyPrefix) {
        try {
          frame.scopeManager.injectIntoBase(varName, record.type, record.value, false, true);
        } catch {}
      }
    }

    const structScope = {
      getVariable: (name: string) => {
        if (name in instance) return { name, type: "auto", value: instance[name] };
        const globalKey = `${typeName}::${name}`;
        try {
          const sym = this.ctx.globalScopeManager!.getVariable(globalKey);
          return { name, type: sym.type, value: sym.value };
        } catch {}
        throw new Error(`Member ${name} not found in ${typeName}`);
      },
      assignVariable: (name: string, value: any) => {
        if (name in instance) {
          instance[name] = value;
          return;
        }
        const globalKey = `${typeName}::${name}`;
        try {
          this.ctx.globalScopeManager!.assignVariable(globalKey, value);
          return;
        } catch {}
        throw new Error(`Member ${name} not found in ${typeName}`);
      },
    } as any;

    const paramNames = new Set(methodDecl.parameters.map((p: any) => p.name));
    const blueprint = this.ctx.classBlueprints.get(typeName);

    if (blueprint && blueprint.fields) {
      for (const field of blueprint.fields) {
        if (!paramNames.has(field.name)) {
          const globalKey = `${typeName}::${field.name}`;
          let isStatic = false;
          try {
            this.ctx.globalScopeManager!.getVariable(globalKey);
            isStatic = true;
          } catch {}

          if (isStatic) {
            try {
              frame.scopeManager.defineVariable(field.name, "auto", {
                __ref: field.name,
                __callerScope: structScope,
              });
            } catch {}
          }
        }
      }
    }

    const tplBindings = instance.__templateBindings as Record<string, string | number> | undefined;
    if (tplBindings) {
      for (const [bKey, bVal] of Object.entries(tplBindings)) {
        if (!paramNames.has(bKey)) {
          try {
            frame.scopeManager.defineVariable(
              bKey,
              typeof bVal === "number" ? "int" : "auto",
              bVal,
              true,
            );
          } catch {}
        }
      }
    }

    for (const key of Object.keys(instance)) {
      if (!key.startsWith("__") && !paramNames.has(key)) {
        try {
          frame.scopeManager.defineVariable(key, "auto", {
            __ref: key,
            __callerScope: structScope,
          });
        } catch {}
      }
    }

    const evaluator = new ExpressionEvaluator(frame.scopeManager, this.ctx.eventEmitter);
    evaluator.setInputProvider(this.ctx.provideInput);
    this.attachEvaluationInterceptor(evaluator);

    methodDecl.parameters.forEach((param: any, index: number) => {
      let paramType = param.type as CppType;
      if (paramType.includes("[]") || paramType.includes("*")) paramType = "array" as any;
      let argValue = index < args.length ? args[index] : undefined;
      if (argValue === undefined && param.defaultValue) {
        try {
          argValue = evaluator.evaluate(param.defaultValue);
        } catch {}
      }
      if (argValue !== undefined) argValue = cloneRuntimeValue(argValue);
      frame.scopeManager.defineVariable(param.name, paramType, argValue);
    });

    const executor = new StatementExecutor(
      frame.scopeManager,
      evaluator,
      this.ctx.eventEmitter,
      this.ctx.classBlueprints,
      this.ctx.enumBlueprints,
      this.ctx.typeAliases,
      this.ctx.staticStorage,
      staticKeyPrefix,
      (tName: string, tArgs: any[]) =>
        this.instantiateStructAndExecuteConstructor(tName, tArgs, evaluator),
    );

    const walker = new IRWalker(frame.scopeManager, evaluator, executor, this.ctx.eventEmitter);
    walker.setBreakpoints(this.ctx.breakpoints);

    let returnValue: CppValue = undefined;
    try {
      walker.walkBlock(methodDecl.body);
    } catch (e: any) {
      if (e instanceof ReturnSignal || e?.name === "ReturnSignal") returnValue = e.value;
      else if (
        e instanceof BreakpointSignal ||
        e?.name === "BreakpointSignal" ||
        e?.name === "InputNeededSignal"
      )
        throw e;
      else throw e;
    } finally {
      const statics = frame.scopeManager.getStaticSymbols();
      for (const [varName, value] of Object.entries(statics)) {
        this.ctx.staticStorage.set(
          `${staticKeyPrefix}::${varName}` as StaticStorageKey,
          value as any,
        );
      }
      this.ctx.callStack.pop();
    }
    return returnValue;
  }

  public invokeDestructor(instance: Record<string, any>): void {
    if (!instance || typeof instance !== "object" || instance.__destroyed || !instance.__type)
      return;
    instance.__destroyed = true;
    const visited = new Set<string>();
    const runHierarchy = (className: string) => {
      if (visited.has(className)) return;
      visited.add(className);
      const bp = this.ctx.classBlueprints.get(className);
      if (!bp) return;
      if (bp.destructor) {
        this.invokeStructMethod(instance, className, bp.destructor, []);
      }
      for (const base of bp.baseClasses ?? []) {
        runHierarchy(base);
      }
    };
    runHierarchy(instance.__type);
  }

  private attachScopeDestructorHook(scopeManager: any): void {
    if (typeof scopeManager?.setOnScopeExit !== "function") return;
    scopeManager.setOnScopeExit((poppedSymbols: any[]) => {
      for (const sym of poppedSymbols) {
        if (!sym || sym.isStatic || sym.name === "this") continue;
        const t = String(sym.type ?? "");
        if (t.includes("*") || t.includes("&")) continue;
        const val = sym.value;
        if (
          val &&
          typeof val === "object" &&
          (val as any).__type &&
          !(val as any).__ref &&
          !(val as any).__destroyed
        ) {
          this.invokeDestructor(val as Record<string, any>);
        }
      }
    });
  }

  private findConversionOperator(
    typeName: string,
    targetType: string,
  ): IRFunctionDeclaration | null {
    const normTarget = targetType.replace(/\bconst\b/g, "").trim();
    const methodName = `operator ${normTarget}`;
    const visited = new Set<string>();
    const search = (cls: string): IRFunctionDeclaration | null => {
      if (visited.has(cls)) return null;
      visited.add(cls);
      const bp = this.ctx.classBlueprints.get(cls);
      if (!bp) return null;
      const found = bp.methods?.find((m) => m.name === methodName);
      if (found) return found;
      for (const base of bp.baseClasses ?? []) {
        const res = search(base);
        if (res) return res;
      }
      return null;
    };
    return search(typeName);
  }

  public attachEvaluationInterceptor(evaluator: ExpressionEvaluator): void {
    const originalEvaluateWithType = evaluator.evaluateWithType.bind(evaluator);

    evaluator.tryStreamObject = (obj: any): boolean => {
      if (!obj || typeof obj !== "object" || !obj.__type) return false;
      const findStreamOp = (
        cls: string,
        seen = new Set<string>(),
      ): IRFunctionDeclaration | null => {
        if (seen.has(cls)) return null;
        seen.add(cls);
        const bp = this.ctx.classBlueprints.get(cls);
        if (!bp) return null;
        const op = bp.methods?.find((m) => m.name === "operator<<");
        if (op) return op;
        for (const b of bp.baseClasses ?? []) {
          const res = findStreamOp(b, seen);
          if (res) return res;
        }
        return null;
      };
      const streamOp = findStreamOp(obj.__type);
      if (!streamOp) return false;
      this.invokeStructMethod(obj, obj.__type, streamOp, [{ __isCout: true } as any, obj]);
      return true;
    };

    evaluator.evaluateCondition = (condExpr: any): boolean => {
      const val = evaluator.evaluate(condExpr);
      if (val && typeof val === "object" && (val as any).__type) {
        const opBool = this.findConversionOperator((val as any).__type, "bool");
        if (opBool) {
          return Boolean(
            this.invokeStructMethod(val as Record<string, any>, (val as any).__type, opBool, []),
          );
        }
      }
      return Boolean(val);
    };

    evaluator.evaluateWithType = (expr: any): EvalResult => {
      if (expr.kind === "CastExpression") {
        const inner = evaluator.evaluateWithType(expr.argument);
        if (expr.isDynamicCast) {
          const targetClass = String(expr.targetType ?? "")
            .replace(/[*&]/g, "")
            .replace(/\bconst\b/g, "")
            .trim();
          const obj = inner.value as any;
          if (!obj || typeof obj !== "object" || !obj.__type) {
            return { type: expr.targetType as CppType, value: null };
          }
          const isSubtype = (cls: string, target: string, seen = new Set<string>()): boolean => {
            if (cls === target) return true;
            if (seen.has(cls)) return false;
            seen.add(cls);
            const bp = this.ctx.classBlueprints.get(cls);
            if (!bp?.baseClasses) return false;
            return bp.baseClasses.some((b) => isSubtype(b, target, seen));
          };
          return {
            type: expr.targetType as CppType,
            value: isSubtype(obj.__type, targetClass) ? obj : null,
          };
        }
        if (inner.value && typeof inner.value === "object" && (inner.value as any).__type) {
          const opCast = this.findConversionOperator((inner.value as any).__type, expr.targetType);
          if (opCast) {
            const converted = this.invokeStructMethod(
              inner.value as Record<string, any>,
              (inner.value as any).__type,
              opCast,
              [],
            );
            return { type: expr.targetType as CppType, value: converted };
          }
        }
        return originalEvaluateWithType({
          ...(expr as any),
          argument: {
            kind: "Literal",
            line: (expr as any).line,
            valueType: inner.type,
            value: inner.value,
          },
        } as any);
      }

      if (expr.kind === "UnaryExpression" && (expr as any).operator === "!") {
        const inner = evaluator.evaluate((expr as any).argument);
        if (inner && typeof inner === "object" && (inner as any).__type) {
          const opBool = this.findConversionOperator((inner as any).__type, "bool");
          if (opBool) {
            const res = this.invokeStructMethod(
              inner as Record<string, any>,
              (inner as any).__type,
              opBool,
              [],
            );
            return { type: "bool", value: !Boolean(res) };
          }
        }
        return { type: "bool", value: !inner };
      }
      if (expr.kind === "FunctionCall") {
        const val = this.invokeFunctionCall(expr as IRFunctionCall, evaluator);
        const returnType =
          this.ctx.functions.get((expr as IRFunctionCall).callee)?.returnType || "unknown";
        return { type: returnType as CppType, value: val };
      }
      if (expr.kind === "MethodCall") {
        const mc = expr as IRMethodCall;
        if (mc.method === "name" && mc.arguments.length === 0) {
          const target = evaluator.evaluate(mc.object);
          if (target && typeof target === "object" && (target as any).__typeInfo) {
            return { type: "string", value: (target as any).__typeName };
          }
        }
        const val = this.invokeMethodCall(mc, evaluator);
        return { type: "unknown", value: val };
      }
      if (expr.kind === "UnaryExpression" && (expr as any).operator === "*") {
        const inner = evaluator.evaluateWithType((expr as any).argument);
        if (isIterator(inner.value)) {
          return { type: "unknown", value: derefIterator(inner.value) };
        }
        if (inner.value && typeof inner.value === "object" && (inner.value as any).__ptr) {
          const ptr = inner.value as any;
          if (ptr.__varName && ptr.__scope) {
            const sym = ptr.__scope.getVariable(ptr.__varName);
            return { type: sym.type as CppType, value: sym.value };
          }
          if (ptr.__container !== undefined) {
            const c = ptr.__container;
            const elem = Array.isArray(c)
              ? c[ptr.__index]
              : Array.isArray(c?.data)
                ? c.data[ptr.__index]
                : c?.[ptr.__index];
            return { type: "unknown", value: elem };
          }
        }
        return inner;
      }

      if (expr.kind === "NewExpression") {
        const newExpr = expr as IRNewExpression;
        if (newExpr.typeName.includes("[")) {
          const evaluatedArgs = newExpr.arguments.map((arg: any) => evaluator.evaluate(arg));
          const size = evaluatedArgs[0] as number;
          const val = typeof size === "number" ? new Array(size).fill(0) : [];
          return { type: `${newExpr.typeName}*` as CppType, value: val };
        }
        const resolvedNewBp = resolveTemplateBlueprint(this.ctx.classBlueprints, newExpr.typeName);
        if (resolvedNewBp) {
          const val = this.instantiateStructAndExecuteConstructor(
            newExpr.typeName,
            newExpr.arguments,
            evaluator,
          );
          return { type: `${resolvedNewBp.blueprintName}*` as CppType, value: val };
        }
        const baseTypeName = newExpr.typeName.split("<")[0].trim();
        const evaluatedArgs = newExpr.arguments.map((arg: any) => evaluator.evaluate(arg));
        const newObj: Record<string, any> = {
          val: evaluatedArgs[0] ?? 0,
          value: evaluatedArgs[0] ?? 0,
          data: evaluatedArgs[0] ?? 0,
          next: evaluatedArgs[1] ?? null,
          left: evaluatedArgs[1] ?? null,
          right: evaluatedArgs[2] ?? null,
        };
        return { type: `${baseTypeName}*` as CppType, value: newObj };
      }

      if (expr.kind === "LambdaExpression") {
        const lambdaExpr = expr as IRLambdaExpression;
        if (!(lambdaExpr as any)._id) {
          this.ctx.lambdaCounter = (this.ctx.lambdaCounter || 0) + 1;
          (lambdaExpr as any)._id = `<lambda_${this.ctx.lambdaCounter}>`;
        }
        const lambdaName = (lambdaExpr as any)._id;
        const definitionScope = this.ctx.callStack.peek().scopeManager;
        const captured = definitionScope.captureState();

        const lambdaFn = ((...args: any[]) => {
          const lambdaFrame = this.ctx.callStack.push(lambdaName);
          if (Array.isArray(lambdaExpr.captures) && lambdaExpr.captures.length > 0) {
            bindLambdaCaptures(lambdaExpr.captures, definitionScope, lambdaFrame.scopeManager);
          } else {
            for (const [vName, vSym] of Object.entries(captured)) {
              lambdaFrame.scopeManager.defineVariable(
                vName,
                (vSym as any).type ?? "auto",
                (vSym as any).value,
              );
            }
          }
          lambdaExpr.parameters.forEach((param: any, i: number) => {
            lambdaFrame.scopeManager.defineShadowing(param.name, param.type as CppType, args[i]);
          });

          const localEval = new ExpressionEvaluator(
            lambdaFrame.scopeManager,
            this.ctx.eventEmitter,
          );
          localEval.setInputProvider(this.ctx.provideInput);
          this.attachEvaluationInterceptor(localEval);

          const localExec = new StatementExecutor(
            lambdaFrame.scopeManager,
            localEval,
            this.ctx.eventEmitter,
            this.ctx.classBlueprints,
            this.ctx.enumBlueprints,
            this.ctx.typeAliases,
            this.ctx.staticStorage,
            "<lambda>",
            (typeName: string, args: any[]) =>
              this.instantiateStructAndExecuteConstructor(typeName, args, localEval),
          );
          const localWalker = new IRWalker(
            lambdaFrame.scopeManager,
            localEval,
            localExec,
            this.ctx.eventEmitter,
          );
          localWalker.setBreakpoints(this.ctx.breakpoints);

          let retVal: any = undefined;
          try {
            localWalker.walkBlock(lambdaExpr.body);
          } catch (e: any) {
            if (e instanceof ReturnSignal || e?.name === "ReturnSignal") retVal = e.value;
            else throw e;
          } finally {
            this.ctx.callStack.pop();
          }
          return retVal;
        }) as any;

        return { type: "unknown", value: lambdaFn };
      }

      if (expr.kind === "BinaryExpression" && this.ctx.classBlueprints.size > 0) {
        const binExpr = expr as any;
        if (binExpr.operator !== "<<" && binExpr.operator !== ">>") {
          const leftRes = evaluator.evaluateWithType(binExpr.left);
          const opMethod = findStructOperator(
            leftRes.value,
            binExpr.operator,
            this.ctx.classBlueprints,
          );
          if (opMethod) {
            const rightVal = evaluator.evaluate(binExpr.right);
            const res = this.invokeStructMethod(
              leftRes.value as Record<string, any>,
              (leftRes.value as any).__type,
              opMethod,
              [rightVal],
            );
            const resType =
              typeof res === "boolean"
                ? "bool"
                : typeof res === "number"
                  ? Number.isInteger(res)
                    ? "int"
                    : "double"
                  : ((res as any)?.__type ?? "unknown");
            return { type: resType as CppType, value: res };
          }
          return originalEvaluateWithType({
            ...binExpr,
            left: {
              kind: "Literal",
              line: binExpr.line,
              valueType: leftRes.type,
              value: leftRes.value,
            },
          });
        }
      }

      if (expr.kind === "SubscriptExpression" && this.ctx.classBlueprints.size > 0) {
        const subExpr = expr as any;
        const targetRes = evaluator.evaluateWithType(subExpr.object);
        const targetObj = targetRes.value;
        if (
          targetObj &&
          typeof targetObj === "object" &&
          (targetObj as any).__type &&
          !(targetObj as any).__isContainer &&
          !Array.isArray(targetObj)
        ) {
          const bp = this.ctx.classBlueprints.get((targetObj as any).__type);
          const opSub = bp?.methods?.find((m: any) => m.name === "operator[]");
          if (opSub) {
            const idxVal = evaluator.evaluate(subExpr.index);
            const res = this.invokeStructMethod(
              targetObj as Record<string, any>,
              (targetObj as any).__type,
              opSub,
              [idxVal],
            );
            return { type: "unknown", value: res };
          }
        }
        if (subExpr.object?.kind !== "Identifier") {
          return originalEvaluateWithType({
            ...subExpr,
            object: {
              kind: "Literal",
              line: subExpr.line,
              valueType: targetRes.type,
              value: targetRes.value,
            },
          });
        }
      }

      if (expr.kind === "Identifier") {
        const traitMatch = String(expr.name).match(
          /^(?:std::)?(is_integral|is_floating_point|is_arithmetic|is_pointer|is_reference|is_const|is_class|is_same|is_void|is_signed|is_unsigned)(?:_v<(.+)>|<(.+)>::value)$/,
        );
        if (traitMatch) {
          const traitName = traitMatch[1];
          const rawTraitArgs = (traitMatch[2] ?? traitMatch[3] ?? "").trim();
          const tArgs = splitTopLevelTemplateArgs(rawTraitArgs).map(normalizeTypeArg);
          const t0 = tArgs[0] ?? "";
          const integralTypes = new Set([
            "bool",
            "char",
            "signed char",
            "unsigned char",
            "wchar_t",
            "char16_t",
            "char32_t",
            "short",
            "short int",
            "signed short",
            "unsigned short",
            "unsigned short int",
            "int",
            "signed",
            "signed int",
            "unsigned",
            "unsigned int",
            "long",
            "long int",
            "signed long",
            "unsigned long",
            "unsigned long int",
            "long long",
            "long long int",
            "signed long long",
            "unsigned long long",
            "unsigned long long int",
            "size_t",
            "ptrdiff_t",
            "int8_t",
            "int16_t",
            "int32_t",
            "int64_t",
            "uint8_t",
            "uint16_t",
            "uint32_t",
            "uint64_t",
          ]);
          const floatTypes = new Set(["float", "double", "long double"]);
          let traitVal = false;
          switch (traitName) {
            case "is_integral":
              traitVal = integralTypes.has(t0);
              break;
            case "is_floating_point":
              traitVal = floatTypes.has(t0);
              break;
            case "is_arithmetic":
              traitVal = integralTypes.has(t0) || floatTypes.has(t0);
              break;
            case "is_pointer":
              traitVal = t0.endsWith("*");
              break;
            case "is_reference":
              traitVal = t0.endsWith("&");
              break;
            case "is_const":
              traitVal = /const/.test(rawTraitArgs);
              break;
            case "is_void":
              traitVal = t0 === "void";
              break;
            case "is_signed":
              traitVal =
                (integralTypes.has(t0) &&
                  !t0.startsWith("unsigned") &&
                  t0 !== "bool" &&
                  t0 !== "size_t" &&
                  !t0.startsWith("uint")) ||
                floatTypes.has(t0);
              break;
            case "is_unsigned":
              traitVal =
                t0.startsWith("unsigned") ||
                t0 === "bool" ||
                t0 === "size_t" ||
                t0.startsWith("uint");
              break;
            case "is_same":
              traitVal = tArgs.length >= 2 && tArgs[0] === tArgs[1];
              break;
            case "is_class": {
              const baseT0 = parseCppTypeName(t0).baseName;
              const isPrim =
                integralTypes.has(t0) ||
                floatTypes.has(t0) ||
                t0 === "void" ||
                t0.endsWith("*") ||
                t0.endsWith("&");
              traitVal =
                !isPrim &&
                (this.ctx.classBlueprints.has(baseT0) ||
                  [
                    "string",
                    "vector",
                    "map",
                    "unordered_map",
                    "set",
                    "unordered_set",
                    "pair",
                    "tuple",
                    "optional",
                    "unique_ptr",
                    "shared_ptr",
                  ].includes(baseT0));
              break;
            }
          }
          return { type: "bool", value: traitVal };
        }
        try {
          return originalEvaluateWithType(expr);
        } catch (err) {
          const fnDef = this.ctx.functions.get(expr.name);
          if (fnDef) {
            const fnWrapper = ((...callArgs: any[]) => {
              const callNode: IRFunctionCall = {
                kind: "FunctionCall",
                callee: fnDef.name,
                arguments: callArgs.map((val) => ({
                  kind: "Literal",
                  value: val,
                  valueType:
                    typeof val === "boolean"
                      ? "bool"
                      : typeof val === "string"
                        ? "string"
                        : typeof val === "number"
                          ? Number.isInteger(val)
                            ? "int"
                            : "double"
                          : "unknown",
                  line: expr.line,
                })),
                line: expr.line,
              };
              return this.invokeFunctionCall(callNode, evaluator);
            }) as any;
            return { type: "unknown", value: fnWrapper };
          }
          throw err;
        }
      }

      return originalEvaluateWithType(expr);
    };
  }
}
