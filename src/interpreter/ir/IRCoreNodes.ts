import type { IRBlock, IRExpression } from "./IRNode";

// ─── 1. Operator Type Aliases ─────────────────────────────────────────────────

/**
 * Every binary operator the ExpressionEvaluator can evaluate.
 *
 * Arithmetic:   +  -  *  /  %
 * Comparison:   <  >  <=  >=  ==  !=
 * Logical:      &&  ||          (short-circuit evaluated)
 * Bitwise:      &  |  ^  <<  >>
 *
 * Note: `<<` and `>>` serve dual roles — bitwise shift in arithmetic context,
 * stream insertion/extraction for cout/cin. The IRBuilder emits them as
 * BinaryExpression; ExpressionEvaluator and StatementExecutor detect the
 * cout/cin proxy object and route to the stream path.
 */
export type BinaryOperator =
  | "+"
  | "-"
  | "*"
  | "/"
  | "%"
  | "<"
  | ">"
  | "<="
  | ">="
  | "=="
  | "!="
  | "&&"
  | "||"
  | "&"
  | "|"
  | "^"
  | "<<"
  | ">>"
  | "<=>";

/**
 * Every unary operator the ExpressionEvaluator can evaluate.
 *
 * Arithmetic:   -  +
 * Logical:      !
 * Bitwise:      ~
 * Pointer:      *  &   (both are no-ops in the duck-typed JS runtime —
 *                       all C++ objects are already direct JS references)
 */
export type UnaryOperator = "!" | "-" | "+" | "~" | "*" | "&";

/** Pre-increment / post-increment and pre-decrement / post-decrement. */
export type UpdateOperator = "++" | "--";

/**
 * Simple and compound assignment operators.
 * Compound variants (+=, -=, …) are handled by StatementExecutor.computeCompoundValue().
 */
export type AssignmentOperator =
  "=" | "+=" | "-=" | "*=" | "/=" | "%=" | "&=" | "|=" | "^=" | "<<=" | ">>=";

// ─── 3. Base Interface ────────────────────────────────────────────────────────

/**
 * The foundational interface implemented by every IR node.
 *
 * `kind`  — A string literal discriminant used by switch statements throughout
 *            the engine to route nodes to the correct handler. Must be unique
 *            across all IR node types.
 *
 * `line`  — The 1-based C++ source line number where this construct begins.
 *            Threaded through every IR node so the EventEmitter can include the
 *            source line in every event, enabling the React UI to highlight the
 *            currently executing line.
 */
export interface IRBaseNode {
  kind: string;
  line: number;
}

// ─── 7. Expression Nodes (v1) ─────────────────────────────────────────────────

/** A compile-time constant: number, boolean, string, char, or null. */
export interface IRLiteral extends IRBaseNode {
  kind: "Literal";
  valueType: string;
  value: number | boolean | string | null;
}

/**
 * A variable reference or C++ keyword used in expression position.
 *
 * Special names intercepted at evaluation time (ExpressionEvaluator case "Identifier"):
 *   `cout`    → `{ __isCout: true }` stream proxy
 *   `cin`     → `{ __isCin: true }` stream proxy
 *   `nullptr` → `null`
 *   `NULL`    → `null`
 *   `endl`    → `"\n"`
 *   `true`    → `true`
 *   `false`   → `false`
 *   INT_MAX, M_PI, etc. → numeric constants from GLOBAL_CONSTANTS table
 */
export interface IRIdentifier extends IRBaseNode {
  kind: "Identifier";
  name: string;
}

/** A unary operation: `!x`, `-n`, `~bits`, `*ptr`, `&x`. */
export interface IRUnaryExpression extends IRBaseNode {
  kind: "UnaryExpression";
  operator: UnaryOperator;
  argument: IRExpression;
}

/**
 * A binary operation: arithmetic, comparison, logical, or bitwise.
 *
 * Short-circuit evaluation for `&&` and `||` is implemented in
 * ExpressionEvaluator.evaluateBinary() by evaluating the right operand only
 * when necessary.
 */
export interface IRBinaryExpression extends IRBaseNode {
  kind: "BinaryExpression";
  operator: BinaryOperator;
  left: IRExpression;
  right: IRExpression;
}

/**
 * A function call expression. Intercepted by ExecutionEngine before reaching
 * ExpressionEvaluator, which checks for native polyfills, lambda/function-pointer
 * resolution, and finally calls invokeFunction() for user-defined functions.
 */
export interface IRFunctionCall extends IRBaseNode {
  kind: "FunctionCall";
  callee: string;
  arguments: IRExpression[];
}

/**
 * An in-place increment or decrement.
 *
 * `prefix` — true for `++i` (returns new value); false for `i++` (returns old value).
 * Evaluated by ExpressionEvaluator.evaluateUpdate(), which reads the current
 * value, computes the new value, writes back, and returns the appropriate one.
 */
export interface IRUpdateExpression extends IRBaseNode {
  kind: "UpdateExpression";
  operator: UpdateOperator;
  argument: IRExpression;
  prefix: boolean;
}

/**
 * An array / map subscript: `arr[i]`, `matrix[r][c]`, `map["key"]`.
 * ExpressionEvaluator dispatches on the backing type (Array, Map, mock container).
 */
export interface IRSubscriptExpression extends IRBaseNode {
  kind: "SubscriptExpression";
  object: IRExpression;
  index: IRExpression;
}

/** A ternary / conditional expression: `cond ? consequent : alternate`. */
export interface IRTernaryExpression extends IRBaseNode {
  kind: "TernaryExpression";
  condition: IRExpression;
  consequent: IRExpression;
  alternate: IRExpression;
}

/**
 * A brace-enclosed initialiser list: `{1, 2, 3}` or `{{0,1},{1,0}}`.
 * Evaluates each element and returns a plain JS array `CppValue[]`.
 * StatementExecutor.executeVariableDeclaration() may deep-wrap the result in
 * mock containers if the target type is a vector/list/etc.
 */
export interface IRInitializerList extends IRBaseNode {
  kind: "InitializerList";
  elements: IRExpression[];
  fieldNames?: (string | undefined)[];
}

/**
 * A struct member or pointer-member access: `node.val`, `ptr->next`.
 * `arrow` is true for `->`, false for `.`.
 * ExpressionEvaluator looks up `targetObj[property]` with auto-recovery
 * for the struct-array field-map heuristic.
 */
export interface IRMemberExpression extends IRBaseNode {
  kind: "MemberExpression";
  object: IRExpression;
  property: string;
  arrow: boolean;
  isMemberPtr?: boolean;
}

/**
 * A method call on an object: `v.push_back(x)`, `s.substr(1, 3)`.
 * Intercepted by ExecutionEngine.invokeMethodCall(), which dispatches on the
 * backing JS type (Array, Set, Map, string, mock container).
 */
export interface IRMethodCall extends IRBaseNode {
  kind: "MethodCall";
  object: IRExpression;
  method: string;
  arguments: IRExpression[];
  arrow: boolean;
}

/**
 * A `new` expression: `new TreeNode(5)`, `new int[n]`.
 * Intercepted by the evaluator interceptor in ExecutionEngine:
 *   - Array type (`new int[n]`) → `new Array(n).fill(0)`
 *   - Known struct/class        → instantiated from classBlueprints
 *   - Unknown type              → generic node heuristic (val/next/left/right)
 */
export interface IRNewExpression extends IRBaseNode {
  kind: "NewExpression";
  typeName: string;
  arguments: IRExpression[];
}

/**
 * A lambda expression: `[](int x) { return x * 2; }`.
 *
 * Evaluating an IRLambdaExpression in the interceptor produces a JS closure
 * that captures the current scope state (capture-by-value semantics) and
 * executes the body in a new lambda frame when called.
 */
export interface IRLambdaExpression extends IRBaseNode {
  kind: "LambdaExpression";
  captures?: string[];
  parameters: { name: string; type: string }[];
  body: IRBlock;
}

// ─── 8. New Expression Nodes (v2) ────────────────────────────────────────────

/**
 * A sizeof expression: `sizeof(int)`, `sizeof(x)`, `sizeof x`. v2 addition.
 *
 * Produced from `sizeof_expression` Tree-sitter nodes.
 * ExpressionEvaluator resolves it using a static type-size table:
 *   char / bool          → 1
 *   short                → 2
 *   int / float / long   → 4
 *   long long / double   → 8
 *   pointer types        → 8  (64-bit model)
 *   unknown / auto       → 4  (safe default)
 *
 * `operandType` is set when sizeof is applied to a type name directly.
 * `operandExpr` is set when sizeof is applied to an expression.
 * Exactly one of the two will be defined.
 */
export interface IRSizeofExpression extends IRBaseNode {
  kind: "SizeofExpression";
  operandType?: string; // sizeof(int) → "int"
  operandExpr?: IRExpression; // sizeof(x)   → IRIdentifier("x")
}

/**
 * A comma expression: `expr1, expr2`. v2 addition.
 *
 * In C++, the comma operator evaluates both operands left-to-right and
 * returns the value of the right operand. The left operand is evaluated
 * purely for its side effects.
 *
 * Most commonly appears in for-loop update clauses:
 *   `for (int i=0, j=n-1; i<j; i++, j--)` → update: IRCommaExpression
 *
 * ExpressionEvaluator evaluates `left` (discarding the result), then
 * evaluates and returns `right`.
 */
export interface IRCommaExpression extends IRBaseNode {
  kind: "CommaExpression";
  left: IRExpression;
  right: IRExpression;
}

/**
 * An explicit type cast expression: `(int)x`, `int(x)`, `static_cast<int>(x)`.
 * ExpressionEvaluator evaluates the argument and delegates to TypeConversion
 * to coerce the resulting EvalResult to `targetType`.
 */
export interface IRFoldExpression extends IRBaseNode {
  kind: "FoldExpression";
  operator: BinaryOperator | ",";
  pack: IRExpression;
  init?: IRExpression;
  direction: "left" | "right";
}

export interface IRCastExpression extends IRBaseNode {
  kind: "CastExpression";
  targetType: string;
  argument: IRExpression;
}
