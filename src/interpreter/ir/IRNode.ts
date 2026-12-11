import type {
  AssignmentOperator,
  IRBaseNode,
  IRLiteral,
  IRIdentifier,
  IRUnaryExpression,
  IRBinaryExpression,
  IRFunctionCall,
  IRUpdateExpression,
  IRSubscriptExpression,
  IRTernaryExpression,
  IRInitializerList,
  IRMemberExpression,
  IRMethodCall,
  IRNewExpression,
  IRLambdaExpression,
  IRSizeofExpression,
  IRCommaExpression,
  IRCastExpression,
  IRFoldExpression,
} from "./IRCoreNodes";
export * from "./IRCoreNodes";
// ============================================================================
// IRNode.ts — Type definitions for every node in the Intermediate Representation.
//
// The IR is the interpreter's internal AST — a strictly-typed, normalised
// representation that sits between the raw Tree-sitter CST and the execution
// engine. IRBuilder translates Tree-sitter nodes into IR nodes; IRWalker,
// StatementExecutor, and ExpressionEvaluator consume them.
//
// File organisation:
//   1. Operator type aliases      (BinaryOperator, UnaryOperator, …)
//   2. Core union types           (IRNode, IRExpression)
//   3. Base interface             (IRBaseNode)
//   4. Structural nodes           (IRProgram, IRBlock, IRFunctionDeclaration, …)
//   5. Statement nodes            (IRVariableDeclaration, IRAssignment, IRIfStatement, …)
//   6. New statement nodes v2     (IRTryStatement, IRThrowStatement, IREnumDeclaration, …)
//   7. Expression nodes           (IRLiteral, IRBinaryExpression, IRFunctionCall, …)
//   8. New expression nodes v2    (IRSizeofExpression, IRCommaExpression)
//
// Extension history:
//   v1 — Initial full set of nodes covering core C++ control flow, expressions,
//        STL containers, lambdas, structs, and switch statements.
//   v2 — Added: IRTryStatement, IRThrowStatement, IRCatchClause (exception handling);
//               IREnumDeclaration, IREnumMember (enum / enum class);
//               IRTypeAlias (typedef / using type aliases);
//               IRGotoStatement, IRLabeledStatement (goto — surface as error);
//               IRSizeofExpression (sizeof operator);
//               IRCommaExpression (comma operator in for-loop updates);
//               Updated IRNode and IRExpression unions to include all new nodes.
// ============================================================================

// ─── 2. Core Union Types ──────────────────────────────────────────────────────

/**
 * Every valid IR node that can appear as a statement inside an IRBlock.
 *
 * IRWalker.walkStatement() switches on `kind` to route to the correct handler.
 * Adding a new statement node type requires:
 *   1. Defining the interface below (IRXxxStatement).
 *   2. Adding it to this union.
 *   3. Adding a case to IRWalker.walkStatement().
 *   4. Adding a build method to IRBuilder.
 *   5. Updating IRBuilder.buildStatement()'s switch to call the new builder.
 */
export type IRNode =
  // ── Structural ──────────────────────────────────────────────────────────
  | IRProgram
  | IRFunctionDeclaration
  | IRStructDeclaration
  | IREnumDeclaration // v2: enum / enum class
  | IRTypeAlias // v2: typedef / using
  | IRBlock
  // ── Statements ──────────────────────────────────────────────────────────
  | IRVariableDeclaration
  | IRAssignment
  | IRExpressionStatement
  | IRIfStatement
  | IRWhileStatement
  | IRDoWhileStatement
  | IRForStatement
  | IRForRangeStatement
  | IRSwitchStatement
  | IRTryStatement // v2: try { } catch (T e) { } [finally { }]
  | IRThrowStatement // v2: throw <expr>;
  | IRGotoStatement // v2: goto <label>; (surfaced as a runtime error)
  | IRLabeledStatement // v2: <label>: <statement>
  | IRReturnStatement
  | IRBreakStatement
  | IRContinueStatement
  | IRCoutStatement
  | IREmptyStatement
  // ── Expressions as statements ────────────────────────────────────────────
  | IRExpression;

/**
 * Every IR node that evaluates to a concrete CppValue at runtime.
 *
 * ExpressionEvaluator.evaluate() switches on `kind` to route to the correct
 * handler. The FunctionCall, MethodCall, NewExpression, and LambdaExpression
 * kinds are intercepted by ExecutionEngine before they reach the evaluator.
 *
 * Adding a new expression node requires:
 *   1. Defining the interface below.
 *   2. Adding it to this union.
 *   3. Adding a case to ExpressionEvaluator.evaluate() (or the engine interceptor).
 *   4. Adding a build case to IRBuilder.buildExpression().
 */
export type IRExpression =
  | IRLiteral
  | IRIdentifier
  | IRUnaryExpression
  | IRBinaryExpression
  | IRUpdateExpression
  | IRSubscriptExpression
  | IRTernaryExpression
  | IRInitializerList
  | IRMemberExpression
  | IRMethodCall
  | IRFunctionCall
  | IRNewExpression
  | IRLambdaExpression
  | IRAssignment
  | IRSizeofExpression // v2: sizeof(type) / sizeof(expr)
  | IRCommaExpression // v2: expr1, expr2  (comma operator)
  | IRCastExpression
  | IRFoldExpression;

// ─── 4. Structural Nodes ─────────────────────────────────────────────────────

/**
 * The root node of every parsed program. Produced by IRBuilder.build() from
 * a Tree-sitter `translation_unit` node.
 *
 * `globals` holds variable declarations that appear at file scope (outside any
 * function). They are evaluated before main() in a synthetic "__global_init__"
 * frame inside ExecutionEngine.run().
 */
export interface IRProgram extends IRBaseNode {
  kind: "Program";
  functions: IRFunctionDeclaration[];
  structs: IRStructDeclaration[];
  enums?: IREnumDeclaration[]; // v2: collected at top level
  aliases?: IRTypeAlias[]; // v2: collected at top level
  globals?: IRVariableDeclaration[];
}

/**
 * A struct or class blueprint. Produced from `struct_specifier` or
 * `class_specifier` Tree-sitter nodes.
 *
 * Stored in ExecutionEngine.classBlueprints and consulted whenever a
 * NewExpression or VariableDeclaration references the type name.
 */
export interface IRStructDeclaration extends IRBaseNode {
  kind: "StructDeclaration";
  name: string;
  fields: {
    name: string;
    type: string;
    defaultValue?: IRExpression;
    bitWidth?: number;
    arrayDims?: string[]; // v4: e.g. ["Rows", "Cols"] for T data[Rows][Cols]
  }[];
  constructors?: IRFunctionDeclaration[]; // v2: explicitly defined constructors
  destructor?: IRFunctionDeclaration; // v3: ~ClassName() destructor
  methods?: IRFunctionDeclaration[]; // v2: struct member functions
  deletedMethods?: string[]; // v3: = delete method/ctor signatures
  baseClasses?: string[]; // v2: inherited base classes
  templateParams?: string[]; // v4: template parameter names (e.g. ["T", "Rows", "Cols"])
  specializationArgs?: string[]; // v4: specialization pattern args (e.g. ["string"], ["T*"])
}

/**
 * An enum or enum class declaration. v2 addition.
 *
 * Produced from `enum_specifier` Tree-sitter nodes. Stored in
 * ExecutionEngine.enumBlueprints and expanded into integer constants
 * injected into every function frame's base scope, just like global variables.
 *
 * `isClass`      — true for `enum class Color { ... }` (scoped enum).
 *                   Scoped enums require `Color::RED` syntax in C++; the engine
 *                   supports both `RED` and `Color::RED` for simplicity.
 * `underlyingType` — the explicit underlying integer type, e.g. `uint8_t`.
 *                   Defaults to "int" when omitted.
 *
 * @example C++:
 *   enum Direction { NORTH = 0, SOUTH, EAST, WEST };
 *   enum class Color : uint8_t { RED = 1, GREEN, BLUE };
 */
export interface IREnumDeclaration extends IRBaseNode {
  kind: "EnumDeclaration";
  name: string;
  isClass: boolean;
  underlyingType: string;
  members: IREnumMember[];
}

/**
 * A single member of an enum declaration.
 *
 * `value` is the explicit initialiser expression (e.g. `= 42`). When absent,
 * ExecutionEngine assigns the previous member's value + 1 (or 0 for the first
 * member), matching C++ auto-increment semantics.
 */
export interface IREnumMember {
  name: string;
  value?: IRExpression;
}

/**
 * A type alias declaration. v2 addition.
 *
 * Covers both C++11 `using` aliases and C-style `typedef`:
 *   using ll   = long long;          → { alias: "ll",   target: "long long" }
 *   typedef vector<int> vi;          → { alias: "vi",   target: "vector<int>" }
 *   using Graph = vector<vector<int>>; → { alias: "Graph", target: "vector<vector<int>>" }
 *
 * Stored in ExecutionEngine.typeAliases and consulted by StatementExecutor
 * before all typeLower checks, so `vi v(n, 0)` resolves to `vector<int> v(n, 0)`.
 */
export interface IRTypeAlias extends IRBaseNode {
  kind: "TypeAlias";
  alias: string;
  target: string;
}

/**
 * A parsed function definition. Produced from `function_definition`
 * Tree-sitter nodes.
 *
 * `parameters` carries the full parameter metadata including:
 *   - `isReference` — for pass-by-reference `int& x` parameters
 *   - `defaultValue` — for optional parameters `int x = 0`
 * Both are used by ExecutionEngine.invokeFunction() when binding arguments.
 */
export interface IRFunctionDeclaration extends IRBaseNode {
  kind: "FunctionDeclaration";
  returnType: string;
  name: string;
  parameters: {
    name: string;
    type: string;
    isReference?: boolean;
    isVariadic?: boolean;
    defaultValue?: IRExpression;
  }[];
  body: IRBlock;
}

/**
 * A strictly scoped block of statements `{ ... }`.
 *
 * IRWalker.walkBlock() pushes a new ScopeManager scope before executing the
 * statements and pops it (in a finally block) after — even if a signal or
 * exception propagates through mid-execution.
 */
export interface IRBlock extends IRBaseNode {
  kind: "Block";
  statements: IRNode[];
}

// ─── 5. Statement Nodes (v1) ──────────────────────────────────────────────────

/**
 * A local variable declaration, optionally with an initialiser or constructor
 * arguments. Produced from `declaration` Tree-sitter nodes.
 *
 * The three initialisation strategies in priority order:
 *   1. `initializer`     — explicit `=` assignment: `int x = 5;`
 *   2. `constructorArgs` — constructor-call syntax: `vector<int> v(n, 0);`
 *   3. Default by type   — bare declaration: `vector<int> v;`
 *
 * `isConst`  — true when the declaration includes the `const` qualifier.
 * `isStatic` — true when the declaration includes the `static` qualifier.
 *              StatementExecutor routes to ScopeManager.defineStatic() when set.
 */
export interface IRVariableDeclaration extends IRBaseNode {
  kind: "VariableDeclaration";
  variableType: string;
  name: string;
  initializer?: IRExpression;
  constructorArgs?: IRExpression[];
  isConst?: boolean; // v2: const qualifier
  isStatic?: boolean; // v2: static storage-class specifier
}

/**
 * An assignment statement or compound assignment.
 *
 * `target` is an IRExpression (not just a name string) to support complex
 * l-values: subscripts (`arr[i] = v`), member access (`node.val = 5`),
 * and dereferenced pointers (`*ptr = x` — treated as identity in duck-typed JS).
 */
export interface IRAssignment extends IRBaseNode {
  kind: "Assignment";
  target: IRExpression;
  operator: AssignmentOperator;
  value: IRExpression;
}

/**
 * A standalone expression executed purely for its side effects.
 * Covers void function calls (`sort(...)`), update expressions (`i++`),
 * and any expression statement not elevated to a more specific IR kind.
 */
export interface IRExpressionStatement extends IRBaseNode {
  kind: "ExpressionStatement";
  expression: IRExpression;
}

/** An if / else-if / else statement. `alternate` is undefined for a bare `if`. */
export interface IRIfStatement extends IRBaseNode {
  kind: "IfStatement";
  condition: IRExpression;
  consequent: IRBlock;
  alternate?: IRBlock;
}

/** A while loop. Body executes only when condition is truthy. */
export interface IRWhileStatement extends IRBaseNode {
  kind: "WhileStatement";
  condition: IRExpression;
  body: IRBlock;
}

/** A do-while loop. Body executes at least once before condition is checked. */
export interface IRDoWhileStatement extends IRBaseNode {
  kind: "DoWhileStatement";
  condition: IRExpression;
  body: IRBlock;
}

/**
 * A traditional for loop.
 *
 * `init` may be:
 *   - `IRVariableDeclaration[]` — from a `declaration` node (`int i = 0`)
 *   - `IRAssignment`           — from an `assignment_expression` node (`i = 0`)
 *   - `undefined`              — for an empty initialiser (`for (;;)`)
 *
 * `update` may be:
 *   - `IRAssignment` — `i += 2`
 *   - `IRExpression` — `i++`, `i--`, or a comma expression `i++, j--`
 *   - `undefined`    — for an empty update clause
 */
export interface IRForStatement extends IRBaseNode {
  kind: "ForStatement";
  init?: IRVariableDeclaration | IRVariableDeclaration[] | IRAssignment;
  condition?: IRExpression;
  update?: IRAssignment | IRExpression;
  body: IRBlock;
}

/**
 * A C++11 range-based for loop: `for (auto x : container)`.
 *
 * `iteratorName` may be a structured-binding string like `"[key, val]"`,
 * which IRWalker.walkForRangeStatement() splits and defines as separate
 * variables for each iteration.
 */
export interface IRForRangeStatement extends IRBaseNode {
  kind: "ForRangeStatement";
  iteratorType: string;
  iteratorName: string;
  isConst?: boolean;
  isReference?: boolean;
  collection: IRExpression;
  body: IRBlock;
}

/** A single case or default clause within a switch statement. */
export interface IRCaseClause extends IRBaseNode {
  kind: "CaseClause";
  isDefault: boolean;
  value?: IRExpression; // undefined when isDefault is true
  statements: IRNode[];
}

/**
 * A switch statement with fallthrough semantics.
 * IRWalker.walkSwitchStatement() sets a `fallthrough` flag once a matching
 * case is found and continues executing all subsequent cases until a
 * BreakSignal is thrown or all cases are exhausted.
 */
export interface IRSwitchStatement extends IRBaseNode {
  kind: "SwitchStatement";
  condition: IRExpression;
  cases: IRCaseClause[];
}

/** A return statement, with an optional return value expression. */
export interface IRReturnStatement extends IRBaseNode {
  kind: "ReturnStatement";
  argument?: IRExpression;
}

/**
 * A break statement. IRWalker.walkStatement() throws BreakSignal immediately,
 * which propagates to the nearest enclosing loop walker or walkSwitchStatement.
 */
export interface IRBreakStatement extends IRBaseNode {
  kind: "BreakStatement";
}

/**
 * A continue statement. IRWalker.walkStatement() throws ContinueSignal,
 * which propagates to the nearest enclosing loop walker and skips to the
 * update / condition phase.
 */
export interface IRContinueStatement extends IRBaseNode {
  kind: "ContinueStatement";
}

/**
 * An intercepted C++ stream output statement.
 *
 * Tree-sitter parses `cout << a << b` as deeply nested shift_expression nodes.
 * IRBuilder.buildExpressionStatement() detects the `cout` sentinel, unwinds
 * the chain, and collects all arguments into this node. StatementExecutor
 * evaluates each argument and emits a WRITE event with the concatenated string.
 */
export interface IRCoutStatement extends IRBaseNode {
  kind: "CoutStatement";
  arguments: IRExpression[];
}

/**
 * A no-op statement. Produced for:
 *   - Lone semicolons (`;`)
 *   - Comments (`// ...`, `/* ... * /`)
 *   - Preprocessor directives (`#include`, `#define`)
 *   - `using namespace std;`
 * All of these are legal C++ but have no runtime effect in the interpreter.
 */
export interface IREmptyStatement extends IRBaseNode {
  kind: "EmptyStatement";
}

// ─── 6. New Statement Nodes (v2) ─────────────────────────────────────────────

/**
 * A C++ try / catch / [finally] statement. v2 addition.
 *
 * Produced from `try_statement` Tree-sitter nodes.
 * IRWalker.walkTryStatement() executes `body` and catches ThrowSignal.
 * For each catch clause (in order), it checks whether the thrown type matches
 * `catchType` before executing the handler body.
 *
 * `catchAll` is true when the clause is `catch (...)` — matches any thrown value.
 *
 * `finallyBlock` is optional (C++ has no `finally`, but the field is reserved
 * for potential future extension or RAII-simulation purposes).
 *
 * @example C++:
 *   try {
 *     throw 42;
 *   } catch (int e) {
 *     cout << e;
 *   } catch (...) {
 *     cout << "unknown";
 *   }
 */
export interface IRTryStatement extends IRBaseNode {
  kind: "TryStatement";
  body: IRBlock;
  handlers: IRCatchClause[];
  finallyBlock?: IRBlock;
}

/**
 * A single catch clause within an IRTryStatement. v2 addition.
 *
 * `catchType`    — The C++ type string to match against ThrowSignal.payload.typeName.
 *                  Examples: "int", "std::exception", "MyError".
 *                  Undefined when `catchAll` is true.
 * `catchParam`   — The name of the caught-exception variable (e.g. `e` in
 *                  `catch (int e)`). May be undefined for `catch (int)`.
 * `catchAll`     — True for `catch (...)` — matches any ThrowSignal regardless
 *                  of typeName.
 * `body`         — The handler block executed when this clause matches.
 */
export interface IRCatchClause extends IRBaseNode {
  kind: "CatchClause";
  catchType?: string;
  catchParam?: string;
  catchAll: boolean;
  body: IRBlock;
}

/**
 * A C++ throw statement. v2 addition.
 *
 * Produced from `throw_statement` Tree-sitter nodes.
 * StatementExecutor.executeThrow() evaluates `argument`, emits a THROW event,
 * and throws a ThrowSignal. IRWalker.walkTryStatement() catches ThrowSignal;
 * if no matching handler exists, ThrowSignal propagates to ExecutionEngine
 * and surfaces as a runtime error.
 *
 * `argument` is undefined for a bare re-throw (`throw;`) inside a catch block.
 *
 * @example C++:
 *   throw 42;                         → argument: IRLiteral(42)
 *   throw std::runtime_error("oops"); → argument: IRFunctionCall(...)
 *   throw;                            → argument: undefined (re-throw)
 */
export interface IRThrowStatement extends IRBaseNode {
  kind: "ThrowStatement";
  argument?: IRExpression;
}

/**
 * A goto statement. v2 addition. Surfaced as a descriptive runtime error.
 *
 * Full goto support would require two-pass IR compilation to resolve label
 * targets before execution begins. Instead, IRWalker.walkStatement() throws
 * an UnsupportedFeatureError when it encounters this node, giving the user a
 * clear message rather than a silent no-op.
 *
 * `label` — the target label name (e.g. `goto cleanup;` → label: "cleanup").
 */
export interface IRGotoStatement extends IRBaseNode {
  kind: "GotoStatement";
  label: string;
}

/**
 * A labeled statement. v2 addition.
 *
 * C++ labels are targets for goto. Since goto is unsupported, labeled
 * statements execute their inner statement normally but the label is ignored.
 * This avoids crashing on code that has labels without goto (e.g. some
 * macros expand to label-statement pairs).
 *
 * `label`     — the label identifier string.
 * `statement` — the statement that follows the label.
 */
export interface IRLabeledStatement extends IRBaseNode {
  kind: "LabeledStatement";
  label: string;
  statement: IRNode;
}
