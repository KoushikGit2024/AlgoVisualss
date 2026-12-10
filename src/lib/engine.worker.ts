// src/lib/engine.worker.ts
import { Parser, Language } from "web-tree-sitter";
import { IRBuilder } from "../interpreter/ir/IRBuilder";
import { preprocessCppSource } from "../interpreter/ir/modules/Preprocessor";
import { ExecutionEngine } from "../interpreter/engine/ExecutionEngine";

let parserReady: Promise<Parser> | null = null;
async function getParser() {
  if (!parserReady) {
    parserReady = (async () => {
      await Parser.init({
        locateFile(scriptName: string) {
          return "/" + scriptName;
        },
      });
      const parser = new Parser();
      const Lang = await Language.load("/tree-sitter-cpp.wasm");
      parser.setLanguage(Lang);
      return parser;
    })();
  }
  return parserReady;
}

self.onmessage = async (e) => {
  const { sourceCode, stdin, interactive = true } = e.data;

  try {
    // 1. Initialize Tree-sitter
    const parser = await getParser();

    // 2. Parse source into Tree-sitter AST
    const preprocessed = preprocessCppSource(sourceCode);
    const tree = parser.parse(preprocessed);
    if (!tree) throw new Error("Failed to parse AST. Please check syntax.");

    if (tree.rootNode.hasError) {
      const findError = (node: any): any => {
        if (
          node.type === "ERROR" ||
          (typeof node.isMissing === "function" ? node.isMissing() : node.isMissing)
        )
          return node;
        for (let i = 0; i < node.childCount; i++) {
          const err = findError(node.child(i));
          if (err) return err;
        }
        return null;
      };
      const errNode = findError(tree.rootNode);
      if (errNode) {
        if (typeof errNode.isMissing === "function" ? errNode.isMissing() : errNode.isMissing) {
          throw new Error(
            `Line ${errNode.startPosition.row + 1}: Syntax Error: Missing '${errNode.type}'`,
          );
        } else {
          throw new Error(
            `Line ${errNode.startPosition.row + 1}: Syntax Error near '${errNode.text}'`,
          );
        }
      }
      throw new Error("Line 1: Syntax Error detected in code.");
    }

    // 3. Convert AST to IR
    const builder = new IRBuilder();
    const irProgram = builder.build(tree.rootNode as any);

    // 4. Load and Execute
    const engine = new ExecutionEngine();
    engine.loadProgram(irProgram);
    engine.setInteractiveInput(Boolean(interactive));
    if (typeof stdin === "string" && stdin.trim().length > 0) {
      engine.setInputValues(stdin.trim().split(/\s+/));
    }
    let snapshots;
    try {
      snapshots = engine.run("main");
    } catch (runErr: any) {
      if (runErr?.name === "InputNeededSignal") {
        self.postMessage({
          success: false,
          needsInput: true,
          variable: runErr.variable ?? "input",
          varType: runErr.varType ?? "auto",
          line: runErr.line ?? 0,
          outputSoFar: engine.getOutput(),
        });
        return;
      }
      throw runErr;
    }

    // 5. Send snapshot count as a sanity check, then post
    // NOTE: Do NOT console.log(snapshots) here — logging thousands of deeply
    // nested objects in a Worker thread causes the browser to OOM before
    // graphs when stringified for PostMessage.

    self.postMessage({ success: true, snapshots });
  } catch (error: any) {
    const msg = typeof error?.message === "string" ? error.message : String(error);
    self.postMessage({ success: false, error: msg });
  }
};
