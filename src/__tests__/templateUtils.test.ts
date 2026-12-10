import { describe, it, expect } from "vitest";
import {
  splitTopLevelTemplateArgs,
  normalizeTypeArg,
  parseCppTypeName,
  resolveTemplateBlueprint,
  buildTemplateBindings,
} from "../interpreter/utils/templateUtils";
import type { IRStructDeclaration } from "../interpreter/ir/IRNode";

function makeBlueprint(
  name: string,
  templateParams: string[] = [],
  specializationArgs?: string[],
): IRStructDeclaration {
  return {
    kind: "StructDeclaration",
    name,
    fields: [],
    methods: [],
    constructors: [],
    templateParams,
    specializationArgs,
    line: 1,
  };
}

describe("templateUtils", () => {
  it("splits top-level template arguments while preserving nested templates and parens", () => {
    expect(splitTopLevelTemplateArgs("int, 3, 4")).toEqual(["int", "3", "4"]);
    expect(splitTopLevelTemplateArgs("string, pair<int, vector<double>>")).toEqual([
      "string",
      "pair<int, vector<double>>",
    ]);
    expect(splitTopLevelTemplateArgs("int, Utilities::Greater")).toEqual([
      "int",
      "Utilities::Greater",
    ]);
    expect(splitTopLevelTemplateArgs("")).toEqual([]);
  });

  it("normalizes type arguments by stripping const/volatile/std:: and spacing around pointers/refs", () => {
    expect(normalizeTypeArg("const std::string &")).toBe("string&");
    expect(normalizeTypeArg("int *")).toBe("int*");
    expect(normalizeTypeArg("volatile const double")).toBe("double");
  });

  it("parses qualified templated C++ type names into bare base name and template args", () => {
    expect(parseCppTypeName("Utilities::Matrix<int, 3, 3>")).toEqual({
      baseName: "Matrix",
      templateArgs: ["int", "3", "3"],
    });
    expect(parseCppTypeName("const Utilities::Box<int*>&")).toEqual({
      baseName: "Box",
      templateArgs: ["int*"],
    });
    expect(parseCppTypeName("std::vector<pair<int, string>>")).toEqual({
      baseName: "vector",
      templateArgs: ["pair<int, string>"],
    });
    expect(parseCppTypeName("Employee")).toEqual({
      baseName: "Employee",
      templateArgs: [],
    });
  });

  it("resolves exact full specialization > partial pointer specialization > primary template", () => {
    const primary = makeBlueprint("Box", ["T"]);
    const fullStr = makeBlueprint("Box<string>", [], ["string"]);
    const partialPtr = makeBlueprint("Box<T*>", ["T"], ["T*"]);

    const blueprints = new Map<string, IRStructDeclaration>([
      ["Box", primary],
      ["Box<string>", fullStr],
      ["Box<T*>", partialPtr],
    ]);

    const strRes = resolveTemplateBlueprint(blueprints, "Utilities::Box<std::string>");
    expect(strRes?.blueprintName).toBe("Box<string>");
    expect(strRes?.blueprint).toBe(fullStr);

    const ptrRes = resolveTemplateBlueprint(blueprints, "Utilities::Box<int*>");
    expect(ptrRes?.blueprintName).toBe("Box<T*>");
    expect(ptrRes?.blueprint).toBe(partialPtr);

    const intRes = resolveTemplateBlueprint(blueprints, "Utilities::Box<int>");
    expect(intRes?.blueprintName).toBe("Box");
    expect(intRes?.blueprint).toBe(primary);

    expect(resolveTemplateBlueprint(blueprints, "Unknown<int>")).toBeNull();
    expect(resolveTemplateBlueprint(undefined, "Box<int>")).toBeNull();
  });

  it("builds template bindings for type, non-type, pointer partial specialization, and template-template params", () => {
    const matrixBp = makeBlueprint("Matrix", ["T", "Rows", "Cols"]);
    expect(buildTemplateBindings(matrixBp, ["int", "3", "4"])).toEqual({
      T: "int",
      Rows: 3,
      Cols: 4,
    });

    const partialPtrBp = makeBlueprint("Box<T*>", ["T"], ["T*"]);
    expect(buildTemplateBindings(partialPtrBp, ["double*"])).toEqual({
      T: "double",
    });

    const sortedBp = makeBlueprint("SortedCollection", ["T", "Comparator"]);
    expect(buildTemplateBindings(sortedBp, ["int", "Utilities::Greater"])).toEqual({
      T: "int",
      Comparator: "Greater",
    });
  });
});
