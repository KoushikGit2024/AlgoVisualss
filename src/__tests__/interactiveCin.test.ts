import { describe, it, expect } from "vitest";
import { RuntimeConfig } from "../interpreter/engine/modules/RuntimeConfig";
import { InputNeededSignal } from "../interpreter/utils/RuntimeSignals";
import { EventEmitter } from "../interpreter/events/EventEmitter";
import { CallStack } from "../interpreter/runtime/CallStack";
import { ScopeManager } from "../interpreter/runtime/ScopeManager";
import { ExpressionEvaluator } from "../interpreter/evaluator/ExpressionEvaluator";
import { CinInputEvaluator } from "../interpreter/evaluator/modules/CinInputEvaluator";
import { EventType } from "../interpreter/types";
import type { IRIdentifier } from "../interpreter/ir/IRNode";

describe("Interactive terminal-style cin input (RuntimeConfig & InputNeededSignal)", () => {
  it("serves queued stdin tokens in FIFO order", () => {
    const config = new RuntimeConfig(new EventEmitter(), new CallStack());
    config.setInteractiveInput(true);
    config.setInputValues(["10", "20", "30"]);

    expect(config.provideInput({ variable: "a", varType: "int", line: 3 })).toBe("10");
    expect(config.provideInput({ variable: "b", varType: "int", line: 4 })).toBe("20");
    expect(config.provideInput({ variable: "c", varType: "int", line: 5 })).toBe("30");
  });

  it("throws InputNeededSignal with variable metadata when interactiveInput is enabled and queue is empty", () => {
    const config = new RuntimeConfig(new EventEmitter(), new CallStack());
    config.setInteractiveInput(true);
    config.setInputValues([]);

    let caught: unknown = null;
    try {
      config.provideInput({ variable: "n", varType: "int", line: 7 });
    } catch (err) {
      caught = err;
    }

    expect(caught).toBeInstanceOf(InputNeededSignal);
    const sig = caught as InputNeededSignal;
    expect(sig.name).toBe("InputNeededSignal");
    expect(sig.variable).toBe("n");
    expect(sig.varType).toBe("int");
    expect(sig.line).toBe(7);
  });

  it("throws InputNeededSignal after partial stdin tokens are exhausted", () => {
    const config = new RuntimeConfig(new EventEmitter(), new CallStack());
    config.setInteractiveInput(true);
    config.setInputValues(["42"]);

    expect(config.provideInput({ variable: "first", varType: "int", line: 2 })).toBe("42");
    expect(() => config.provideInput({ variable: "second", varType: "double", line: 3 })).toThrow(
      InputNeededSignal,
    );
  });

  it("returns undefined without throwing when interactiveInput is disabled", () => {
    const config = new RuntimeConfig(new EventEmitter(), new CallStack());
    config.setInteractiveInput(false);
    config.setInputValues([]);

    expect(config.provideInput({ variable: "x", varType: "int", line: 1 })).toBeUndefined();
  });
});

describe("CinInputEvaluator token coercion and assignment", () => {
  it("coerces int, double, char, bool, and string tokens and emits INPUT + ASSIGNMENT events", () => {
    const emitter = new EventEmitter();
    const emitted: { type: EventType; variable?: string; value?: unknown }[] = [];
    emitter.subscribe((ev) => {
      emitted.push({
        type: ev.type,
        variable: ev.payload?.variable as string | undefined,
        value: ev.payload?.value,
      });
    });

    const scope = new ScopeManager();
    scope.defineVariable("n", "int", 0);
    scope.defineVariable("pi", "double", 0.0);
    scope.defineVariable("ch", "char", "");
    scope.defineVariable("flag", "bool", false);

    const evaluator = new ExpressionEvaluator(scope, emitter);
    const cinEval = new CinInputEvaluator(evaluator, scope, emitter);
    const tokens = ["123", "3.14", "Z", "1"];
    cinEval.setInputProvider(() => tokens.shift());

    const makeId = (name: string, line: number): IRIdentifier => ({
      kind: "Identifier",
      name,
      line,
    });

    cinEval.assignCinInput(makeId("n", 10), 10);
    cinEval.assignCinInput(makeId("pi", 11), 11);
    cinEval.assignCinInput(makeId("ch", 12), 12);
    cinEval.assignCinInput(makeId("flag", 13), 13);

    expect(scope.getVariable("n").value).toBe(123);
    expect(scope.getVariable("pi").value).toBeCloseTo(3.14);
    expect(scope.getVariable("ch").value).toBe("Z");
    expect(scope.getVariable("flag").value).toBe(true);

    expect(emitted.filter((e) => e.type === EventType.INPUT)).toHaveLength(4);
    expect(emitted.filter((e) => e.type === EventType.ASSIGNMENT)).toHaveLength(4);
  });
});
