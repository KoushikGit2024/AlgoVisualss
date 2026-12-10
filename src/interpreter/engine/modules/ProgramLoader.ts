import type {
  IRProgram,
  IRFunctionDeclaration,
  IRStructDeclaration,
  IREnumDeclaration,
  IRExpression,
  IRVariableDeclaration,
} from "../../ir/IRNode";
import type { CppType, CppValue } from "../../types";
import { logStepToConsole } from "../../utils/helpers";
import type { ScopeManager } from "../../runtime/ScopeManager";

export class ProgramLoader {
  constructor(
    private functions: Map<string, IRFunctionDeclaration>,
    private classBlueprints: Map<string, IRStructDeclaration>,
    private enumBlueprints: Map<string, IREnumDeclaration>,
    private resolvedEnumValues: Map<string, number>,
    private typeAliases: Map<string, string>,
    private engineState: {
      globalDeclarations: IRVariableDeclaration[];
      globalVariables: Map<string, { type: CppType; value: CppValue }>;
      globalScopeManager: ScopeManager | null;
    },
    private functionOverloads?: Map<string, IRFunctionDeclaration[]>,
  ) {}

  public loadProgram(program: IRProgram): void {
    this.functions.clear();
    this.functionOverloads?.clear();
    for (const func of program.functions) {
      this.functions.set(func.name, func);
      if (this.functionOverloads) {
        const list = this.functionOverloads.get(func.name) ?? [];
        list.push(func);
        this.functionOverloads.set(func.name, list);
      }
    }

    this.classBlueprints.clear();
    for (const struct of program.structs ?? []) {
      const existing = this.classBlueprints.get(struct.name);
      if (existing) {
        const existingFields = new Set(existing.fields.map((f: any) => f.name));
        for (const field of struct.fields) {
          if (!existingFields.has(field.name)) existing.fields.push(field);
        }
        if (struct.methods) {
          if (!existing.methods) existing.methods = [];
          const existingMethods = new Set(existing.methods.map((m: any) => m.name));
          for (const method of struct.methods) {
            if (!existingMethods.has(method.name)) existing.methods.push(method);
          }
        }
        if (struct.constructors) {
          if (!existing.constructors) existing.constructors = [];
          const existingCtorSig = new Set(
            existing.constructors.map((c: any) => c.parameters.length),
          );
          for (const ctor of struct.constructors) {
            if (!existingCtorSig.has(ctor.parameters.length)) existing.constructors.push(ctor);
          }
        }
      } else {
        this.classBlueprints.set(struct.name, struct);
      }
    }

    const flattenStruct = (structName: string, visited: Set<string> = new Set()) => {
      if (visited.has(structName)) return;
      visited.add(structName);
      const struct = this.classBlueprints.get(structName);
      if (!struct) return;

      if (struct.baseClasses) {
        for (const baseName of struct.baseClasses) {
          flattenStruct(baseName, visited);
          const baseStruct = this.classBlueprints.get(baseName);
          if (baseStruct) {
            const existingFields = new Set(struct.fields.map((f: any) => f.name));
            for (const bf of baseStruct.fields) {
              if (!existingFields.has(bf.name)) {
                struct.fields.push(bf);
              }
            }
            const existingMethods = new Set(struct.methods?.map((m: any) => m.name) ?? []);
            if (baseStruct.methods) {
              if (!struct.methods) struct.methods = [];
              for (const bm of baseStruct.methods) {
                if (!existingMethods.has(bm.name)) {
                  struct.methods.push(bm);
                }
              }
            }
          }
        }
      }
    };

    for (const structName of this.classBlueprints.keys()) {
      flattenStruct(structName);
    }

    for (const struct of this.classBlueprints.values()) {
      if (struct.methods) {
        for (const method of struct.methods) {
          this.functions.set(`${struct.name}::${method.name}`, method);
        }
      }
    }

    this.enumBlueprints.clear();
    this.resolvedEnumValues.clear();

    for (const enumDecl of program.enums ?? []) {
      this.enumBlueprints.set(enumDecl.name, enumDecl);

      let nextValue = 0;
      for (const member of enumDecl.members) {
        let memberValue = nextValue;

        if (member.value) {
          try {
            memberValue = this.evaluateEnumConstant(member.value);
          } catch {
            logStepToConsole(
              `[ExecutionEngine.loadProgram] Could not resolve enum member ` +
                `'${enumDecl.name}::${member.name}' — using auto-increment value ${nextValue}.`,
            );
            memberValue = nextValue;
          }
        }

        nextValue = memberValue + 1;

        this.resolvedEnumValues.set(member.name, memberValue);
        this.resolvedEnumValues.set(`${enumDecl.name}::${member.name}`, memberValue);
      }
    }

    this.typeAliases.clear();
    for (const alias of program.aliases ?? []) {
      this.typeAliases.set(alias.alias, alias.target);
    }

    this.engineState.globalDeclarations = program.globals ?? [];
    this.engineState.globalVariables.clear();
    this.engineState.globalScopeManager = null;
  }

  private evaluateEnumConstant(expr: IRExpression): number {
    if (expr.kind === "Literal" && typeof (expr as any).value === "number") {
      return (expr as any).value as number;
    }
    if (expr.kind === "UnaryExpression" && (expr as any).operator === "-") {
      return -this.evaluateEnumConstant((expr as any).argument);
    }
    if (expr.kind === "BinaryExpression") {
      const l = this.evaluateEnumConstant((expr as any).left);
      const r = this.evaluateEnumConstant((expr as any).right);
      switch ((expr as any).operator) {
        case "+":
          return l + r;
        case "-":
          return l - r;
        case "*":
          return l * r;
        case "/":
          return Math.trunc(l / r);
        case "<<":
          return l << r;
        case ">>":
          return l >> r;
        case "|":
          return l | r;
        case "&":
          return l & r;
      }
    }
    throw new Error("Non-literal enum constant — cannot resolve at load time.");
  }
}
