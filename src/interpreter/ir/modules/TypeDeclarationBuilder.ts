import { normalizeTypeArg, splitTopLevelTemplateArgs } from "../../utils/templateUtils";
import type {
  IRStructDeclaration,
  IREnumDeclaration,
  IREnumMember,
  IRTypeAlias,
  IRFunctionDeclaration,
  IRExpression,
  IRNode,
} from "../IRNode";
import { logStepToConsole } from "../../utils/helpers";
import type { SyntaxNode, IRBuilder } from "../IRBuilder";

export function buildFunctionDeclaration(
  node: SyntaxNode,
  builder: IRBuilder,
): IRFunctionDeclaration {
  let declaratorNode = node.children.find(
    (c: any) =>
      c.type === "function_declarator" ||
      c.type === "operator_cast" ||
      c.type === "pointer_declarator" ||
      c.type === "reference_declarator",
  );
  const FN_QUALIFIERS = new Set([
    "const",
    "static",
    "inline",
    "virtual",
    "explicit",
    "constexpr",
    "extern",
    "friend",
  ]);
  let typeNode: any =
    node.children.find(
      (c: any) =>
        c.type !== "storage_class_specifier" &&
        c.type !== "type_qualifier" &&
        c.type !== "virtual_function_specifier" &&
        !FN_QUALIFIERS.has(c.text),
    ) ?? node.child(0);
  if (
    typeNode &&
    declaratorNode &&
    ((typeof typeNode.equals === "function"
      ? typeNode.equals(declaratorNode)
      : (typeNode as any).id === (declaratorNode as any).id) ||
      typeNode.type === declaratorNode.type)
  ) {
    typeNode = null;
  }
  const bodyNode = node.namedChildren.find((c: any) => c.type === "compound_statement");
  const initializerList = node.namedChildren.find((c: any) => c.type === "field_initializer_list");
  const initializerStatements: IRNode[] = [];
  if (initializerList) {
    for (const initNode of initializerList.namedChildren) {
      if (initNode.type === "field_initializer") {
        const fieldName = initNode.child(0)?.text;
        const argList = initNode.namedChildren.find((c: any) => c.type === "argument_list");
        if (fieldName && argList) {
          const args: IRExpression[] = [
            {
              kind: "Literal",
              type: "string",
              value: `"${fieldName}"`,
              line: initNode.startPosition.row + 1,
            } as any,
          ];
          for (const argNode of argList.namedChildren) {
            if (argNode.type === "(" || argNode.type === ")" || argNode.type === ",") continue;
            args.push(builder.buildExpression(argNode));
          }
          initializerStatements.push({
            kind: "ExpressionStatement",
            line: initNode.startPosition.row + 1,
            expression: {
              kind: "FunctionCall",
              line: initNode.startPosition.row + 1,
              callee: "__init_field",
              arguments: args,
            },
          });
        }
      }
    }
  }

  if (!declaratorNode || !bodyNode)
    throw new Error(
      `Compilation Error at line ${node.startPosition.row + 1}: Malformed function definition.`,
    );

  while (
    declaratorNode &&
    (declaratorNode.type === "pointer_declarator" || declaratorNode.type === "reference_declarator")
  ) {
    declaratorNode = declaratorNode.child(1) as SyntaxNode;
  }

  let functionName = declaratorNode?.child(0)?.text ?? "unknown";
  let parametersNode = declaratorNode?.child(1);
  let operatorCastTargetType: string | null = null;
  if (declaratorNode?.type === "operator_cast") {
    const castTypeNode = declaratorNode.namedChildren.find(
      (c: any) => c.type !== "abstract_function_declarator" && c.type !== "parameter_list",
    );
    operatorCastTargetType = castTypeNode?.text?.trim() || "bool";
    functionName = `operator ${operatorCastTargetType}`;
    const absFn = declaratorNode.namedChildren.find(
      (c: any) => c.type === "abstract_function_declarator",
    );
    parametersNode = absFn?.namedChildren.find((c: any) => c.type === "parameter_list") ?? null;
  }
  if (functionName.startsWith('operator""')) {
    functionName = functionName.replace(/^operator""\s+/, 'operator""');
  }
  const parameters: IRFunctionDeclaration["parameters"] = [];

  if (parametersNode?.type === "parameter_list") {
    for (const param of parametersNode.namedChildren) {
      if (
        param.type !== "parameter_declaration" &&
        param.type !== "optional_parameter_declaration" &&
        param.type !== "variadic_parameter_declaration"
      )
        continue;
      const isVariadic = param.type === "variadic_parameter_declaration";
      let paramTypeParts: string[] = [];
      let paramDeclNode: SyntaxNode | undefined;
      for (const c of param.namedChildren) {
        if (
          [
            "identifier",
            "pointer_declarator",
            "reference_declarator",
            "array_declarator",
            "function_declarator",
            "parenthesized_declarator",
            "variadic_declarator",
            "variadic_reference_declarator",
          ].includes(c.type)
        ) {
          paramDeclNode = c;
          break;
        }
        paramTypeParts.push(c.text);
      }
      let paramType = paramTypeParts.join(" ") || "unknown",
        paramName = "unknown",
        isReference = false,
        defaultValue: IRExpression | undefined;
      if (param.type === "optional_parameter_declaration") {
        const lastChild = param.namedChildren[param.namedChildren.length - 1];
        if (lastChild && lastChild !== paramDeclNode) {
          try {
            defaultValue = builder.buildExpression(lastChild);
          } catch {}
        }
      }
      while (
        paramDeclNode &&
        [
          "array_declarator",
          "pointer_declarator",
          "reference_declarator",
          "parenthesized_declarator",
          "function_declarator",
          "variadic_declarator",
          "variadic_reference_declarator",
        ].includes(paramDeclNode.type)
      ) {
        if (
          paramDeclNode.type === "reference_declarator" ||
          paramDeclNode.type === "variadic_reference_declarator"
        ) {
          isReference = true;
          paramDeclNode = paramDeclNode.namedChildren[0] ?? paramDeclNode.child(1) ?? undefined;
        } else if (paramDeclNode.type === "variadic_declarator") {
          paramDeclNode = paramDeclNode.namedChildren[0] ?? paramDeclNode.child(1) ?? undefined;
        } else if (paramDeclNode.type === "array_declarator") {
          paramType += "[]";
          paramDeclNode = paramDeclNode.child(0) ?? undefined;
        } else if (paramDeclNode.type === "parenthesized_declarator") {
          paramDeclNode = paramDeclNode.namedChildren[0] ?? paramDeclNode.child(1) ?? undefined;
        } else if (paramDeclNode.type === "function_declarator") {
          paramDeclNode = paramDeclNode.namedChildren[0] ?? paramDeclNode.child(0) ?? undefined;
        } else paramDeclNode = paramDeclNode.child(1) ?? undefined;
      }
      if (paramDeclNode) paramName = paramDeclNode.text;
      parameters.push({
        type: paramType,
        name: paramName,
        isReference,
        ...(isVariadic ? { isVariadic: true } : {}),
        defaultValue,
      });
    }
  }

  const bodyBlock = builder.buildBlock(bodyNode);
  if (initializerStatements.length > 0) bodyBlock.statements.unshift(...initializerStatements);

  const trailingRetNode = declaratorNode?.namedChildren.find(
    (c: any) => c.type === "trailing_return_type",
  );
  const resolvedReturnType = operatorCastTargetType
    ? operatorCastTargetType
    : trailingRetNode
      ? trailingRetNode.text.replace(/^->\s*/, "").trim()
      : (typeNode?.text ?? "void");

  return {
    kind: "FunctionDeclaration",
    line: node.startPosition.row + 1,
    returnType: resolvedReturnType,
    name: functionName,
    parameters,
    body: bodyBlock,
  };
}

export function buildStructDeclaration(
  node: SyntaxNode,
  builder: IRBuilder,
  templateParams?: string[],
): IRStructDeclaration {
  const nameNode = node.namedChildren.find(
    (c: any) =>
      c.type === "type_identifier" || c.type === "template_type" || c.type === "identifier",
  );
  const rawNameText = nameNode?.text ?? "anonymous_struct";
  const baseName = rawNameText.split("<")[0].trim();
  let specializationArgs: string[] | undefined;
  let name = baseName;
  if (rawNameText.includes("<") && rawNameText.endsWith(">")) {
    const inner = rawNameText.slice(rawNameText.indexOf("<") + 1, -1);
    const parsedArgs = splitTopLevelTemplateArgs(inner).map(normalizeTypeArg);
    if (parsedArgs.length > 0) {
      specializationArgs = parsedArgs;
      name = `${baseName}<${parsedArgs.join(",")}>`;
    }
  }
  const bodyNode = node.namedChildren.find((c: any) => c.type === "field_declaration_list");

  const baseClasses: string[] = [];
  const baseClassClause = node.namedChildren.find((c: any) => c.type === "base_class_clause");
  if (baseClassClause) {
    const findBaseClasses = (n: any) => {
      if (n.type === "type_identifier" || n.type === "template_type" || n.type === "identifier") {
        const name = n.text.split("<")[0].trim();
        if (name) baseClasses.push(name);
      } else if (n.type === "base_class") {
        for (const child of n.namedChildren) {
          if (
            child.type === "type_identifier" ||
            child.type === "template_type" ||
            child.type === "identifier"
          ) {
            const name = child.text.split("<")[0].trim();
            if (name) baseClasses.push(name);
          }
        }
      } else {
        for (const child of n.namedChildren) {
          findBaseClasses(child);
        }
      }
    };
    for (const child of baseClassClause.namedChildren) {
      findBaseClasses(child);
    }
  }

  const fields: IRStructDeclaration["fields"] = [];
  const constructors: IRFunctionDeclaration[] = [];
  let destructor: IRFunctionDeclaration | undefined;
  const methods: IRFunctionDeclaration[] = [];
  const deletedMethods: string[] = [];

  if (bodyNode) {
    const processStructMember = (field: any) => {
      if (
        field.type === "template_declaration" ||
        field.type === "ERROR" ||
        field.type === "access_specifier"
      ) {
        if (field.type === "ERROR") {
          // Fallback to recover methods flattened inside ERROR nodes
          const children = field.namedChildren;
          for (let i = 0; i < children.length; i++) {
            if (
              (children[i].type === "identifier" || children[i].type === "field_identifier") &&
              i + 1 < children.length &&
              children[i + 1].type === "parameter_list"
            ) {
              let j = i + 2;
              let foundSemicolon = false;
              while (j < children.length) {
                if (children[j].type === "compound_statement") break;
                if (children[j].type === ";") {
                  foundSemicolon = true;
                  break;
                }
                j++;
              }
              if (
                !foundSemicolon &&
                j < children.length &&
                children[j].type === "compound_statement"
              ) {
                const methodName = children[i].text;
                const paramsNode = children[i + 1];
                const bodyNode = children[j];

                const parameters: IRFunctionDeclaration["parameters"] = [];
                for (const param of paramsNode.namedChildren) {
                  if (
                    param.type !== "parameter_declaration" &&
                    param.type !== "optional_parameter_declaration"
                  )
                    continue;
                  let paramTypeParts: string[] = [];
                  let paramName = "unknown";
                  let isReference = false;

                  for (const c of param.namedChildren) {
                    if (
                      [
                        "identifier",
                        "pointer_declarator",
                        "reference_declarator",
                        "array_declarator",
                        "function_declarator",
                      ].includes(c.type)
                    ) {
                      let pNode: any = c;
                      while (
                        pNode &&
                        ["array_declarator", "pointer_declarator", "reference_declarator"].includes(
                          pNode.type,
                        )
                      ) {
                        if (pNode.type === "reference_declarator") {
                          isReference = true;
                          pNode = pNode.child(1) ?? undefined;
                        } else pNode = pNode.child(1) ?? undefined;
                      }
                      if (pNode) paramName = pNode.text;
                      break;
                    }
                    paramTypeParts.push(c.text);
                  }
                  parameters.push({
                    name: paramName,
                    type: paramTypeParts.join(" ") || "unknown",
                    isReference,
                  });
                }

                const funcDecl: IRFunctionDeclaration = {
                  kind: "FunctionDeclaration",
                  line: children[i].startPosition.row + 1,
                  name: methodName,
                  returnType: "unknown",
                  parameters,
                  body: builder.buildBlock(bodyNode),
                };
                if (methodName === baseName) constructors.push(funcDecl);
                else methods.push(funcDecl);
              }
            }
          }
        }
        for (const c of field.namedChildren) {
          processStructMember(c);
        }
        return;
      }

      if (field.type === "friend_declaration") {
        const friendFn = field.namedChildren.find(
          (c: any) =>
            c.type === "function_definition" &&
            c.namedChildren.some((ch: any) => ch.type === "compound_statement"),
        );
        if (friendFn) {
          try {
            const funcDecl = buildFunctionDeclaration(friendFn, builder);
            methods.push(funcDecl);
          } catch {}
        }
        return;
      }

      if (
        field.type === "function_definition" ||
        field.type === "template_function" ||
        field.type === "declaration"
      ) {
        const hasDefaultClause = field.namedChildren.some(
          (c: any) => c.type === "default_method_clause",
        );
        const hasDeleteClause = field.namedChildren.some(
          (c: any) => c.type === "delete_method_clause",
        );
        if (hasDefaultClause || hasDeleteClause) {
          const declNode = field.namedChildren.find(
            (c: any) => c.type === "function_declarator" || c.type === "operator_cast",
          );
          const fnName = declNode?.child(0)?.text ?? "";
          const paramList = declNode?.namedChildren?.find((c: any) => c.type === "parameter_list");
          const paramCount = paramList
            ? paramList.namedChildren.filter(
                (p: any) =>
                  p.type === "parameter_declaration" || p.type === "optional_parameter_declaration",
              ).length
            : 0;
          if (hasDeleteClause && fnName) {
            deletedMethods.push(`${fnName}/${paramCount}`);
          } else if (hasDefaultClause && fnName) {
            const synth: IRFunctionDeclaration = {
              kind: "FunctionDeclaration",
              line: field.startPosition.row + 1,
              returnType: "void",
              name: fnName,
              parameters: Array.from({ length: paramCount }, (_, i) => ({
                name: `__arg${i}`,
                type: "auto",
              })),
              body: { kind: "Block", line: field.startPosition.row + 1, statements: [] },
            };
            if (fnName === baseName) constructors.push(synth);
            else if (fnName.startsWith("~")) destructor = synth;
            else methods.push(synth);
          }
          return;
        }

        const hasBody = field.namedChildren.some((c: any) => c.type === "compound_statement");
        if (hasBody) {
          try {
            const funcDecl = buildFunctionDeclaration(field, builder);
            if (funcDecl.name === baseName) constructors.push(funcDecl);
            else if (funcDecl.name.startsWith("~")) destructor = funcDecl;
            else methods.push(funcDecl);
          } catch (e) {
            logStepToConsole(
              `[IRBuilder] Skipping struct method parse error: ${(e as Error).message}`,
            );
          }
          return;
        }
      }
      if (field.type !== "field_declaration" && field.type !== "declaration") return;
      let type = field.child(0)?.text ?? "unknown";
      let decls = field.namedChildren.filter((c: any) =>
        [
          "field_identifier",
          "identifier",
          "array_declarator",
          "pointer_declarator",
          "reference_declarator",
          "init_declarator",
        ].includes(c.type),
      );

      const bitfieldNode = field.namedChildren.find((c: any) => c.type === "bitfield_clause");
      const bitWidthMatch = bitfieldNode?.text?.match(/(\d+)/);
      const parsedBitWidth = bitWidthMatch ? parseInt(bitWidthMatch[1], 10) : undefined;

      for (const decl of decls) {
        let fieldType = type;
        let fieldName = "unknown";
        let currDecl = decl;
        let defaultValue: IRExpression | undefined;

        if (currDecl.type === "init_declarator") {
          const eqIndex = currDecl.children.findIndex((c: any) => c.text === "=");
          if (eqIndex !== -1 && eqIndex + 1 < currDecl.childCount) {
            const defaultNode = currDecl.child(eqIndex + 1);
            if (defaultNode?.isNamed) {
              try {
                defaultValue = builder.buildExpression(defaultNode);
              } catch {}
            }
          }
          currDecl = currDecl.child(0) as SyntaxNode;
        }

        while (
          currDecl &&
          (currDecl.type === "pointer_declarator" || currDecl.type === "reference_declarator")
        ) {
          if (currDecl.type === "pointer_declarator") fieldType += "*";
          if (currDecl.type === "reference_declarator") fieldType += "&";
          currDecl = currDecl.child(1) as SyntaxNode;
        }
        const arrayDims: string[] = [];
        while (currDecl && currDecl.type === "array_declarator") {
          fieldType += "[]";
          const dimNode = currDecl.namedChildren.length > 1 ? currDecl.namedChildren[1] : undefined;
          if (dimNode) arrayDims.unshift(dimNode.text.trim());
          currDecl = currDecl.child(0) as SyntaxNode;
        }
        fieldName = currDecl?.text ?? "unknown";

        // Fallback for tree-sitter field_declaration flat layout
        if (!defaultValue) {
          const eqIndex = field.children.findIndex((c: any) => c.text === "=");
          if (eqIndex !== -1 && eqIndex + 1 < field.childCount) {
            const defaultNode = field.child(eqIndex + 1);
            if (defaultNode?.isNamed) {
              try {
                defaultValue = builder.buildExpression(defaultNode);
              } catch {}
            }
          }
        }

        if (fieldName !== "unknown")
          fields.push({
            name: fieldName,
            type: fieldType,
            defaultValue,
            ...(parsedBitWidth ? { bitWidth: parsedBitWidth } : {}),
            ...(arrayDims.length > 0 ? { arrayDims } : {}),
          });
      }
    };

    for (const field of bodyNode.namedChildren) {
      processStructMember(field);
    }
  }

  return {
    kind: "StructDeclaration",
    line: node.startPosition.row + 1,
    name,
    fields,
    constructors,
    destructor,
    methods,
    deletedMethods: deletedMethods.length > 0 ? deletedMethods : undefined,
    baseClasses,
    ...(templateParams && templateParams.length > 0 ? { templateParams } : {}),
    ...(specializationArgs && specializationArgs.length > 0 ? { specializationArgs } : {}),
  };
}

export function buildEnumDeclaration(node: SyntaxNode, builder: IRBuilder): IREnumDeclaration {
  const isClass = node.children.some((c: any) => c.text === "class" || c.text === "struct");
  const nameNode = node.namedChildren.find((c: any) => c.type === "type_identifier");
  const name = nameNode?.text ?? "anonymous_enum";
  let underlyingType = "int";
  const colonIdx = node.children.findIndex((c: any) => c.text === ":");
  if (colonIdx !== -1 && colonIdx + 1 < node.childCount) {
    const typeNode = node.child(colonIdx + 1);
    if (typeNode?.isNamed) underlyingType = typeNode.text;
  }
  const listNode = node.namedChildren.find((c: any) => c.type === "enumerator_list");
  const members: IREnumMember[] = [];
  if (listNode) {
    for (const enumerator of listNode.namedChildren) {
      if (enumerator.type !== "enumerator") continue;
      const memberName = enumerator.namedChildren.find((c: any) => c.type === "identifier")?.text;
      if (!memberName) continue;
      let value: IRExpression | undefined;
      const memberEqIdx = enumerator.children.findIndex((c: any) => c.text === "=");
      if (memberEqIdx !== -1 && memberEqIdx + 1 < enumerator.childCount) {
        const valNode = enumerator.child(memberEqIdx + 1);
        if (valNode?.isNamed) {
          try {
            value = builder.buildExpression(valNode);
          } catch {}
        }
      }
      members.push({ name: memberName, value });
    }
  }
  return {
    kind: "EnumDeclaration",
    line: node.startPosition.row + 1,
    name,
    isClass,
    underlyingType,
    members,
  };
}

export function buildTypeAlias(node: SyntaxNode): IRTypeAlias {
  let alias = "unknown",
    target = "unknown";
  if (node.type === "type_alias_declaration" || node.type === "alias_declaration") {
    const nameNode = node.namedChildren.find((c: any) => c.type === "type_identifier");
    alias = nameNode?.text ?? "unknown";
    const eqIdx = node.children.findIndex((c: any) => c.text === "=");
    if (eqIdx !== -1 && eqIdx + 1 < node.childCount) {
      target = node.children
        .slice(eqIdx + 1)
        .filter((c: any) => c.type !== ";" && c.isNamed)
        .map((c: any) => c.text)
        .join(" ")
        .trim();
    }
  } else {
    const named = node.namedChildren,
      aliasNode = named[named.length - 1];
    alias = aliasNode?.text ?? "unknown";
    target = named
      .slice(0, -1)
      .map((c: any) => c.text)
      .join(" ")
      .trim();
  }
  return { kind: "TypeAlias", line: node.startPosition.row + 1, alias, target };
}
