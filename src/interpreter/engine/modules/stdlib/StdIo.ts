import type { CppValue } from "../../../types";
import type { ExpressionEvaluator } from "../../../evaluator/ExpressionEvaluator";
import type { IRFunctionCall } from "../../../ir/IRNode";
import { EventType } from "../../../types";
import type { EngineContext } from "../EngineContext";

export function handleStdIo(
  fn: string,
  callNode: IRFunctionCall,
  currentEvaluator: ExpressionEvaluator,
  ctx: EngineContext,
): CppValue | undefined {
  if (fn === "printf" || fn === "fprintf") {
    const rawArgs = callNode.arguments.map((a: any) => currentEvaluator.evaluate(a));
    const startIdx = fn === "fprintf" ? 1 : 0;
    const fmtStr = String(rawArgs[startIdx] ?? "");
    let argIdx = startIdx + 1;
    const formatted = fmtStr.replace(
      /%[-+0 #]*\d*(?:\.\d+)?(?:hh|ll|[hljzLt])?([diouxXeEfgGscpn%])/g,
      (match, spec) => {
        if (match === "%%") return "%";
        const val = rawArgs[argIdx++];
        if (spec === "f" || spec === "F") {
          const precMatch = match.match(/\.(\d+)/);
          if (precMatch && typeof val === "number") return val.toFixed(parseInt(precMatch[1], 10));
        }
        return String(val ?? "");
      },
    );
    ctx.eventEmitter.emit(callNode.line, EventType.WRITE, { output: formatted });
    return 0;
  }
  if (fn === "puts") {
    const str = String(currentEvaluator.evaluate(callNode.arguments[0]) ?? "");
    ctx.eventEmitter.emit(callNode.line, EventType.WRITE, { output: str + "\n" });
    return 0;
  }
  if (fn === "putchar") {
    const val = currentEvaluator.evaluate(callNode.arguments[0]);
    const ch = typeof val === "number" ? String.fromCharCode(val) : String(val ?? "");
    ctx.eventEmitter.emit(callNode.line, EventType.WRITE, { output: ch });
    return ch.length > 0 ? ch.charCodeAt(0) : 0;
  }
  return undefined;
}
