import { StreamFormatter } from "../../evaluator/modules/StreamFormatter";
import type { IRCoutStatement } from "../../ir/IRNode";
import { EventEmitter } from "../../events/EventEmitter";
import { EventType } from "../../types";
import { ExpressionEvaluator } from "../../evaluator/ExpressionEvaluator";

export class IOExecutor {
  constructor(
    private evaluator: ExpressionEvaluator,
    private eventEmitter: EventEmitter,
  ) {}

  public executeCout(stmt: IRCoutStatement): void {
    let buffer: string[] = [];
    const flush = () => {
      if (buffer.length > 0) {
        this.eventEmitter.emit(stmt.line, EventType.WRITE, {
          output: buffer.join(""),
        });
        buffer = [];
      }
    };

    for (const arg of stmt.arguments) {
      const res = this.evaluator.evaluateWithType(arg);
      const val = res.value;
      if (val && typeof val === "object" && "__streamManip" in (val as any)) {
        StreamFormatter.applyManipulator(
          String((val as any).__streamManip),
          (val as any).__streamArg,
        );
        continue;
      }
      if (val && typeof val === "object" && (val as any).__type) {
        flush();
        if (this.evaluator.tryStreamObject(val)) {
          continue;
        }
      }
      if (val === "\n") {
        buffer.push("\n");
      } else {
        buffer.push(StreamFormatter.format(res));
      }
    }
    flush();
  }
}
