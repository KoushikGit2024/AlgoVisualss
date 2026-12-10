export { preprocessCppSource } from "./modules/Preprocessor";
import type {
  IRProgram,
  IRFunctionDeclaration,
  IRStructDeclaration,
  IREnumDeclaration,
  IRTypeAlias,
  IRVariableDeclaration,
} from "./IRNode";

import { logStepToConsole } from "../utils/helpers";
import {
  buildStructDeclaration,
  buildEnumDeclaration,
  buildTypeAlias,
  buildVariableDeclaration,
  buildFunctionDeclaration,
  getDeclaratorName,
} from "./modules/DeclarationBuilder";
import { buildBlock, buildStatement } from "./modules/StatementBuilder";
import { buildExpression } from "./modules/ExpressionBuilder";

export interface SyntaxNode {
  type: string;
  text: string;
  startPosition: { row: number; column: number };
  child(index: number): SyntaxNode | null;
  childCount: number;
  children: SyntaxNode[];
  namedChildren: SyntaxNode[];
  isNamed: boolean;
}

export class IRBuilder {
  public build(rootNode: SyntaxNode): IRProgram {
    if (rootNode.type !== "translation_unit") {
      throw new Error(
        `Compilation Error: IRBuilder.build() expects a translation_unit root node. Received: '${rootNode.type}'.`,
      );
    }

    const functions: IRFunctionDeclaration[] = [];
    const structs: IRStructDeclaration[] = [];
    const enums: IREnumDeclaration[] = [];
    const aliases: IRTypeAlias[] = [];
    const globals: IRVariableDeclaration[] = [];

    const extractTemplateParams = (tplList: SyntaxNode | undefined): string[] => {
      if (!tplList) return [];
      const params: string[] = [];
      for (const pNode of tplList.namedChildren) {
        if (
          pNode.type === "type_parameter_declaration" ||
          pNode.type === "optional_type_parameter_declaration"
        ) {
          const id = pNode.namedChildren.find(
            (x) => x.type === "type_identifier" || x.type === "identifier",
          );
          if (id) params.push(id.text.trim());
        } else if (
          pNode.type === "parameter_declaration" ||
          pNode.type === "optional_parameter_declaration"
        ) {
          const id = pNode.namedChildren.find((x) => x.type === "identifier");
          if (id) params.push(id.text.trim());
        } else if (pNode.type === "template_template_parameter_declaration") {
          const innerTypeParam = pNode.namedChildren.find(
            (x) =>
              x.type === "type_parameter_declaration" ||
              x.type === "optional_type_parameter_declaration",
          );
          const id =
            innerTypeParam?.namedChildren.find(
              (x) => x.type === "type_identifier" || x.type === "identifier",
            ) ??
            pNode.namedChildren.find(
              (x) => x.type === "type_identifier" || x.type === "identifier",
            );
          if (id) params.push(id.text.trim());
        } else if (pNode.type === "variadic_type_parameter_declaration") {
          const id = pNode.namedChildren.find(
            (x) => x.type === "type_identifier" || x.type === "identifier",
          );
          if (id) params.push(id.text.trim());
        }
      }
      return params;
    };

    const processNode = (child: SyntaxNode, templateParams?: string[]) => {
      try {
        switch (child.type) {
          case "template_declaration": {
            const tplList = child.namedChildren.find((c) => c.type === "template_parameter_list");
            const tParams = extractTemplateParams(tplList);
            for (const c of child.namedChildren) {
              if (
                c.type !== "template_parameter_list" &&
                c.type !== "requires_clause" &&
                c.type !== "concept_definition"
              ) {
                processNode(c, tParams);
              }
            }
            break;
          }
          case "concept_definition":
          case "template_instantiation":
            break;
          case "namespace_definition": {
            const body = child.namedChildren.find((c) => c.type === "declaration_list");
            if (body) {
              for (const c of body.namedChildren) {
                processNode(c);
              }
            }
            break;
          }
          case "function_definition":
            functions.push(this.buildFunctionDeclaration(child));
            break;
          case "struct_specifier":
          case "class_specifier":
            structs.push(this.buildStructDeclaration(child, templateParams));
            break;
          case "enum_specifier":
          case "scoped_enum_specifier":
            enums.push(this.buildEnumDeclaration(child));
            break;
          case "type_alias_declaration":
          case "alias_declaration":
          case "typedef_declaration":
          case "type_definition":
            aliases.push(this.buildTypeAlias(child));
            break;
          case "declaration": {
            const structSpec = child.namedChildren.find(
              (c) => c.type === "struct_specifier" || c.type === "class_specifier",
            );
            const enumSpec = child.namedChildren.find((c) => c.type === "enum_specifier");
            if (structSpec) structs.push(this.buildStructDeclaration(structSpec, templateParams));
            else if (enumSpec) enums.push(this.buildEnumDeclaration(enumSpec));
            else {
              try {
                globals.push(...this.buildVariableDeclaration(child));
              } catch {
                /* skip */
              }
            }
            break;
          }
          default:
            break;
        }
      } catch (e) {
        logStepToConsole(
          `[IRBuilder.build] Skipping node '${child.type}' at line ${child.startPosition.row + 1} due to parse error: ${(e as Error).message}`,
        );
      }
    };

    for (const child of rootNode.namedChildren) {
      processNode(child);
    }

    return { kind: "Program", line: 1, functions, structs, enums, aliases, globals };
  }

  // --- Delegate Methods for Modules ---
  public buildFunctionDeclaration(node: SyntaxNode) {
    return buildFunctionDeclaration(node, this);
  }
  public buildStructDeclaration(node: SyntaxNode, templateParams?: string[]) {
    return buildStructDeclaration(node, this, templateParams);
  }
  public buildEnumDeclaration(node: SyntaxNode) {
    return buildEnumDeclaration(node, this);
  }
  public buildTypeAlias(node: SyntaxNode) {
    return buildTypeAlias(node);
  }
  public buildVariableDeclaration(node: SyntaxNode) {
    return buildVariableDeclaration(node, this);
  }
  public buildBlock(node: SyntaxNode) {
    return buildBlock(node, this);
  }
  public buildStatement(node: SyntaxNode) {
    return buildStatement(node, this);
  }
  public buildExpression(node: SyntaxNode) {
    return buildExpression(node, this);
  }
  public getDeclaratorName(node: SyntaxNode) {
    return getDeclaratorName(node);
  }
}
