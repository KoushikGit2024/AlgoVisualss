import type {
  IRExpression,
  IRSizeofExpression,
  IRCommaExpression,
  UnaryOperator,
  BinaryOperator,
  UpdateOperator,
  IRAssignment,
  IRSubscriptExpression,
  IRTernaryExpression,
  IRFunctionCall,
  IRCastExpression,
} from "../../ir/IRNode";
import { logStepToConsole } from "../../utils/helpers";
import type { SyntaxNode, IRBuilder } from "../IRBuilder";
import { getDeclaratorName } from "./DeclarationBuilder";

export function buildExpression(node: SyntaxNode, builder: IRBuilder): IRExpression {
  switch (node.type) {
    case "number_literal": {
      const raw = node.text.replace(/'/g, "");
      const isHex = /^0[xX]/.test(raw);
      const isBin = /^0[bB]/.test(raw);
      let clean: string;
      let isFloatLiteral = false;
      if (isHex) {
        isFloatLiteral = /[pP.]/.test(raw);
        clean = isFloatLiteral ? raw.replace(/[fFlL]+$/, "") : raw.replace(/[uUlL]+$/, "");
      } else if (isBin) {
        clean = raw.replace(/[uUlL]+$/, "");
      } else {
        isFloatLiteral = /[.eE]/.test(raw) || /[fF]$/.test(raw);
        clean = raw.replace(/[fFuUlL]+$/, "");
      }
      const numVal =
        !isFloatLiteral && !isHex && !isBin && /^0[0-7]+$/.test(clean)
          ? parseInt(clean, 8)
          : Number(clean);
      return {
        kind: "Literal",
        line: node.startPosition.row + 1,
        valueType: isFloatLiteral ? "double" : "int",
        value: numVal,
      };
    }
    case "true":
      return { kind: "Literal", line: node.startPosition.row + 1, valueType: "bool", value: true };
    case "false":
      return { kind: "Literal", line: node.startPosition.row + 1, valueType: "bool", value: false };
    case "string_literal":
    case "raw_string_literal":
    case "concatenated_string": {
      const unescaped = node.text
        .slice(1, -1)
        .replace(/\\n/g, "\n")
        .replace(/\\t/g, "\t")
        .replace(/\\"/g, '"')
        .replace(/\\r/g, "\r")
        .replace(/\\\\/g, "\\");
      return {
        kind: "Literal",
        line: node.startPosition.row + 1,
        valueType: "string",
        value: unescaped,
      };
    }
    case "char_literal": {
      const unescaped = node.text
        .slice(1, -1)
        .replace(/\\n/g, "\n")
        .replace(/\\t/g, "\t")
        .replace(/\\'/g, "'")
        .replace(/\\\\/g, "\\");
      return {
        kind: "Literal",
        line: node.startPosition.row + 1,
        valueType: "char",
        value: unescaped,
      };
    }
    case "null":
    case "nullptr":
      return {
        kind: "Literal",
        line: node.startPosition.row + 1,
        valueType: "nullptr",
        value: null,
      };
    case "identifier":
    case "qualified_identifier":
    case "type_identifier":
    case "primitive_type":
    case "sized_type_specifier":
    case "scoped_identifier":
    case "scoped_type_identifier":
    case "scoped_namespace_identifier":
    case "field_identifier":
      return { kind: "Identifier", line: node.startPosition.row + 1, name: node.text };
    case "this":
    case "this_expression":
      return { kind: "Identifier", line: node.startPosition.row + 1, name: "this" };
    case "sizeof_expression": {
      if (node.text.replace(/\s+/g, "").startsWith("sizeof...")) {
        const innerPack = node.namedChildren[0];
        return {
          kind: "FunctionCall",
          line: node.startPosition.row + 1,
          callee: "__sizeof_pack",
          arguments: innerPack ? [builder.buildExpression(innerPack)] : [],
        } as IRFunctionCall;
      }
      const operandNode = node.namedChildren[0];
      if (!operandNode)
        return { kind: "Literal", line: node.startPosition.row + 1, valueType: "int", value: 4 };
      const isTypeName = [
        "type_descriptor",
        "primitive_type",
        "type_identifier",
        "sized_type_specifier",
      ].includes(operandNode.type);
      if (isTypeName)
        return {
          kind: "SizeofExpression",
          line: node.startPosition.row + 1,
          operandType: operandNode.text,
        } as IRSizeofExpression;
      return {
        kind: "SizeofExpression",
        line: node.startPosition.row + 1,
        operandExpr: builder.buildExpression(operandNode),
      } as IRSizeofExpression;
    }
    case "comma_expression": {
      const left = node.namedChildren[0],
        right = node.namedChildren[node.namedChildren.length - 1];
      return {
        kind: "CommaExpression",
        line: node.startPosition.row + 1,
        left: builder.buildExpression(left),
        right: builder.buildExpression(right),
      } as IRCommaExpression;
    }
    case "unary_expression":
    case "pointer_expression":
      return {
        kind: "UnaryExpression",
        line: node.startPosition.row + 1,
        operator: node.child(0)?.text as UnaryOperator,
        argument: builder.buildExpression(node.child(1) as SyntaxNode),
      };
    case "shift_expression":
    case "binary_expression":
      return {
        kind: "BinaryExpression",
        line: node.startPosition.row + 1,
        left: builder.buildExpression(node.child(0) as SyntaxNode),
        operator: node.child(1)?.text as BinaryOperator,
        right: builder.buildExpression(node.child(2) as SyntaxNode),
      };
    case "update_expression": {
      const isPrefix = node.child(0)?.text === "++" || node.child(0)?.text === "--";
      return {
        kind: "UpdateExpression",
        line: node.startPosition.row + 1,
        operator: (isPrefix ? node.child(0)?.text : node.child(1)?.text) as UpdateOperator,
        argument: builder.buildExpression(node.child(isPrefix ? 1 : 0) as SyntaxNode),
        prefix: isPrefix,
      };
    }
    case "assignment_expression":
      return {
        kind: "Assignment",
        line: node.startPosition.row + 1,
        target: builder.buildExpression(node.child(0) as SyntaxNode),
        operator: (node.child(1)?.text ?? "=") as IRAssignment["operator"],
        value: builder.buildExpression(node.child(2) as SyntaxNode),
      };
    case "subscript_expression":
      return buildSubscriptExpression(node, builder);
    case "initializer_pair": {
      const valNode = node.namedChildren[node.namedChildren.length - 1];
      return valNode
        ? builder.buildExpression(valNode)
        : { kind: "Literal", line: node.startPosition.row + 1, valueType: "int", value: 0 };
    }
    case "conditional_expression":
      return buildTernaryExpression(node, builder);
    case "initializer_list":
    case "parameter_pack_expansion":
    case "designated_initializer_list": {
      const items = node.namedChildren.filter((c) => c.type !== "comment");
      const hasDesignated = items.some((c) => c.type === "initializer_pair");
      return {
        kind: "InitializerList",
        line: node.startPosition.row + 1,
        elements: items.map((c) => builder.buildExpression(c)),
        ...(hasDesignated
          ? {
              fieldNames: items.map((c) => {
                if (c.type !== "initializer_pair") return undefined;
                const fd = c.namedChildren.find((ch) => ch.type === "field_designator");
                return fd ? fd.text.replace(/^\./, "").trim() : undefined;
              }),
            }
          : {}),
      };
    }
    case "field_expression": {
      const opText = node.child(1)?.text ?? ".";
      return {
        kind: "MemberExpression",
        line: node.startPosition.row + 1,
        object: builder.buildExpression(node.child(0) as SyntaxNode),
        property: node.child(2)?.text ?? "unknown",
        arrow: opText === "->" || opText === "->*",
        isMemberPtr: opText === ".*" || opText === "->*",
      };
    }
    case "cast_expression": {
      const castValueNode = node.namedChildren.find(
        (c) => c.type !== "type_descriptor" && c.type !== "abstract_type",
      );
      let innerExpr: IRExpression;
      if (castValueNode) innerExpr = builder.buildExpression(castValueNode);
      else {
        const last = node.namedChildren[node.namedChildren.length - 1];
        innerExpr = last
          ? builder.buildExpression(last)
          : { kind: "Literal", line: node.startPosition.row + 1, valueType: "int", value: 0 };
      }
      const stripped = node.text.replace(/\s+/g, "");
      let typeTarget = "unknown";
      if (stripped.startsWith("(int)")) typeTarget = "int";
      else if (stripped.startsWith("(long)")) typeTarget = "long";
      else if (stripped.startsWith("(double)")) typeTarget = "double";
      else if (stripped.startsWith("(float)")) typeTarget = "float";
      else if (stripped.startsWith("(char)")) typeTarget = "char";
      else if (stripped.startsWith("(bool)")) typeTarget = "bool";

      return {
        kind: "CastExpression",
        line: node.startPosition.row + 1,
        targetType: typeTarget,
        argument: innerExpr,
      } as IRCastExpression;
    }
    case "call_expression": {
      const calleeNode = node.child(0),
        argListNode = node.namedChildren.find((c) => c.type === "argument_list");
      const args = argListNode
        ? argListNode.namedChildren.map((c) => builder.buildExpression(c))
        : [];
      if (calleeNode?.type === "field_expression")
        return {
          kind: "MethodCall",
          line: node.startPosition.row + 1,
          object: builder.buildExpression(calleeNode.child(0) as SyntaxNode),
          method: calleeNode.child(2)?.text ?? "unknown",
          arguments: args,
          arrow: calleeNode.child(1)?.text === "->",
        };
      let calleeName = calleeNode?.text ?? "unknown";
      if (calleeNode?.type === "template_function") {
        const baseFn = calleeNode.child(0)?.text ?? "";
        if (
          baseFn === "static_cast" ||
          baseFn === "dynamic_cast" ||
          baseFn === "const_cast" ||
          baseFn === "reinterpret_cast"
        ) {
          const tplArgs = calleeNode.namedChildren.find((c) => c.type === "template_argument_list");
          const targetType = tplArgs ? tplArgs.text.slice(1, -1).trim() : "unknown";
          return {
            kind: "CastExpression",
            line: node.startPosition.row + 1,
            targetType,
            ...(baseFn === "dynamic_cast" ? { isDynamicCast: true } : {}),
            argument: args[0] || {
              kind: "Literal",
              line: node.startPosition.row + 1,
              valueType: "int",
              value: 0,
            },
          } as IRCastExpression;
        }
        if (baseFn === "make_shared" || baseFn === "get" || baseFn === "std::get") {
          calleeName = calleeNode.text;
        } else {
          calleeName = baseFn || calleeName;
        }
      }
      if (calleeName.startsWith("std::")) calleeName = calleeName.slice(5);

      const castTypes = [
        "int",
        "long",
        "long long",
        "short",
        "float",
        "double",
        "char",
        "bool",
        "string",
      ];
      if (castTypes.includes(calleeName)) {
        return {
          kind: "CastExpression",
          line: node.startPosition.row + 1,
          targetType: calleeName,
          argument: args[0] || {
            kind: "Literal",
            line: node.startPosition.row + 1,
            valueType: "int",
            value: 0,
          },
        } as IRCastExpression;
      }

      return {
        kind: "FunctionCall",
        line: node.startPosition.row + 1,
        callee: calleeName,
        arguments: args,
      };
    }
    case "parenthesized_expression":
      return builder.buildExpression(node.namedChildren[0]);
    case "new_expression": {
      const typeNode = node.namedChildren[0],
        argListNode = node.namedChildren.find((c) => c.type === "argument_list");
      const args = argListNode
        ? argListNode.namedChildren.map((c) => builder.buildExpression(c))
        : [];
      return {
        kind: "NewExpression",
        line: node.startPosition.row + 1,
        typeName: typeNode?.text ?? "unknown",
        arguments: args,
      };
    }
    case "lambda_expression": {
      const lambdaBodyNode = node.namedChildren.find((c) => c.type === "compound_statement");
      const captureNode = node.namedChildren.find((c) => c.type === "lambda_capture_specifier");
      const captures = captureNode
        ? captureNode.text
            .replace(/^\[|\]$/g, "")
            .split(",")
            .map((c) => c.trim())
            .filter(Boolean)
        : [];
      const parameters: { name: string; type: string }[] = [];
      const extractParams = (n: SyntaxNode) => {
        if (n.type === "parameter_declaration") {
          const pType =
            (n as any).childForFieldName?.("type")?.text ?? n.child(0)?.text ?? "unknown";
          let pDeclNode: SyntaxNode | undefined = (n as any).childForFieldName?.("declarator");
          if (!pDeclNode) {
            for (const c of n.namedChildren) {
              if (
                [
                  "identifier",
                  "pointer_declarator",
                  "reference_declarator",
                  "array_declarator",
                  "function_declarator",
                ].includes(c.type)
              ) {
                pDeclNode = c;
                break;
              }
            }
          }
          parameters.push({
            type: pType,
            name: pDeclNode ? getDeclaratorName(pDeclNode) : "unknown",
          });
        } else if (n.type !== "compound_statement" && n.type !== "trailing_return_type") {
          n.namedChildren.forEach(extractParams);
        }
      };
      node.namedChildren.forEach(extractParams);
      return {
        kind: "LambdaExpression",
        line: node.startPosition.row + 1,
        captures,
        parameters,
        body: lambdaBodyNode
          ? builder.buildBlock(lambdaBodyNode)
          : { kind: "Block", line: node.startPosition.row + 1, statements: [] },
      };
    }
    case "ERROR":
      throw new Error(
        `Compilation Error at line ${node.startPosition.row + 1}: Tree-sitter could not parse this expression.`,
      );
    case "delete_expression":
      return {
        kind: "FunctionCall",
        line: node.startPosition.row + 1,
        callee: "__delete",
        arguments: node.namedChildren[0]
          ? [builder.buildExpression(node.namedChildren[0])]
          : node.child(1)
            ? [builder.buildExpression(node.child(1)!)]
            : [],
      } as IRFunctionCall;
    case "alignof_expression": {
      const operandNode = node.namedChildren[0];
      if (!operandNode)
        return { kind: "Literal", line: node.startPosition.row + 1, valueType: "int", value: 4 };
      const isTypeName = [
        "type_descriptor",
        "primitive_type",
        "type_identifier",
        "sized_type_specifier",
      ].includes(operandNode.type);
      if (isTypeName) {
        return {
          kind: "SizeofExpression",
          line: node.startPosition.row + 1,
          operandType: operandNode.text,
          isAlignof: true,
        } as any;
      }
      return {
        kind: "SizeofExpression",
        line: node.startPosition.row + 1,
        operandExpr: builder.buildExpression(operandNode),
        isAlignof: true,
      } as any;
    }
    case "user_defined_literal": {
      const litNode = node.namedChildren.find((c) => c.type !== "literal_suffix");
      const suffixNode = node.namedChildren.find((c) => c.type === "literal_suffix");
      if (litNode && suffixNode) {
        return {
          kind: "FunctionCall",
          line: node.startPosition.row + 1,
          callee: `operator""${suffixNode.text.trim()}`,
          arguments: [builder.buildExpression(litNode)],
        } as IRFunctionCall;
      }
      return { kind: "Literal", line: node.startPosition.row + 1, valueType: "int", value: 0 };
    }
    case "fold_expression": {
      const ops = new Set(["+", "-", "*", "/", "%", "&&", "||", "&", "|", "^", "<<", ">>", ","]);
      const opTokens = node.children.filter((c) => ops.has(c.text));
      const operator = (opTokens[0]?.text ?? "+") as any;
      const dotsIdx = node.children.findIndex((c) => c.text === "...");
      const named = node.namedChildren;
      if (named.length === 1) {
        const packIdx = node.children.indexOf(named[0]);
        const direction = dotsIdx !== -1 && dotsIdx < packIdx ? "left" : "right";
        return {
          kind: "FoldExpression",
          line: node.startPosition.row + 1,
          operator,
          pack: builder.buildExpression(named[0]),
          direction,
        } as any;
      }
      if (named.length >= 2) {
        const firstIdx = node.children.indexOf(named[0]);
        const isBinaryLeft = dotsIdx !== -1 && firstIdx < dotsIdx;
        return {
          kind: "FoldExpression",
          line: node.startPosition.row + 1,
          operator,
          init: builder.buildExpression(isBinaryLeft ? named[0] : named[1]),
          pack: builder.buildExpression(isBinaryLeft ? named[1] : named[0]),
          direction: isBinaryLeft ? "left" : "right",
        } as any;
      }
      return { kind: "Literal", line: node.startPosition.row + 1, valueType: "int", value: 0 };
    }
    case "offsetof_expression":
    case "gnu_asm_expression":
      return { kind: "Literal", line: node.startPosition.row + 1, valueType: "int", value: 0 };
    case "requires_expression":
      return { kind: "Literal", line: node.startPosition.row + 1, valueType: "bool", value: true };
    case "typeid_expression": {
      const operandNode = node.namedChildren[0];
      return {
        kind: "FunctionCall",
        line: node.startPosition.row + 1,
        callee: "typeid",
        arguments: operandNode ? [builder.buildExpression(operandNode)] : [],
      } as IRFunctionCall;
    }
    case "sizeof_pack_expression": {
      const innerPack = node.namedChildren[0];
      return {
        kind: "FunctionCall",
        line: node.startPosition.row + 1,
        callee: "__sizeof_pack",
        arguments: innerPack ? [builder.buildExpression(innerPack)] : [],
      } as IRFunctionCall;
    }
    case "co_await_expression":
    case "compound_literal_expression":
    case "generic_expression":
    case "pack_expansion_expression":
    case "dependent_type":
    case "dependent_identifier":
    case "type_trait":
    case "reflect_expression":
    case "splice_expression":
    case "_alignof_expression":
    case "designated_initializer_clause":
    case "designator":
    case "dynamic_exception_specification":
    case "type_parameter_pack_expansion":
    case "new_declarator":
    case "type_descriptor":
      const inner = node.namedChildren[0] ?? node.child(0);
      if (!inner || inner === node) {
        return {
          kind: "Literal",
          line: node.startPosition.row + 1,
          valueType: "nullptr_t",
          value: null,
        };
      }
      return builder.buildExpression(inner);
    case "condition_declaration": {
      const target = node.namedChildren.find(
        (c) => c.type !== "primitive_type" && c.type !== "type_identifier",
      );
      if (!target || target === node) {
        return {
          kind: "Literal",
          line: node.startPosition.row + 1,
          valueType: "bool",
          value: false,
        };
      }
      return builder.buildExpression(target);
    }
    default:
      logStepToConsole(
        `[IRBuilder.buildExpression] ❌ Unsupported expression type '${node.type}' at line ${node.startPosition.row + 1}. Substituting null. TEXT: '${node.text}'`,
      );
      return {
        kind: "Literal",
        line: node.startPosition.row + 1,
        valueType: "nullptr",
        value: null,
      };
  }
}

function buildSubscriptExpression(node: SyntaxNode, builder: IRBuilder): IRSubscriptExpression {
  const objectNode = node.namedChildren[0],
    indexNode = node.namedChildren[1];
  if (!objectNode || !indexNode)
    throw new Error(
      `Compilation Error at line ${node.startPosition.row + 1}: Malformed subscript expression — missing object or index.`,
    );
  const actualIndex =
    indexNode.type === "subscript_argument_list" ? indexNode.namedChildren[0] : indexNode;
  return {
    kind: "SubscriptExpression",
    line: node.startPosition.row + 1,
    object: builder.buildExpression(objectNode),
    index: builder.buildExpression(actualIndex),
  };
}

function buildTernaryExpression(node: SyntaxNode, builder: IRBuilder): IRTernaryExpression {
  return {
    kind: "TernaryExpression",
    line: node.startPosition.row + 1,
    condition: builder.buildExpression(node.namedChildren[0]),
    consequent: builder.buildExpression(node.namedChildren[1]),
    alternate: builder.buildExpression(node.namedChildren[2]),
  };
}
