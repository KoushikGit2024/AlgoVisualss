import { EventEmitter } from "../../events/EventEmitter";
import { CallStack } from "../../runtime/CallStack";
import type { EventFilter, Breakpoint, CppValue } from "../../types";
import { InputNeededSignal } from "../../utils/RuntimeSignals";

export class RuntimeConfig {
  public maxSteps: number = 2000000;
  public maxSnapshots: number = 30000;

  public inputQueue: CppValue[] = [];
  public interactiveInput: boolean = false;
  public breakpoints: Breakpoint[] = [];

  constructor(
    private eventEmitter: EventEmitter,
    private callStack: CallStack,
  ) {}

  public setInputValues(inputs: string[]): void {
    this.inputQueue = [...inputs];
  }

  public setInteractiveInput(enabled: boolean): void {
    this.interactiveInput = enabled;
  }

  public provideInput(meta?: {
    variable?: string;
    varType?: string;
    line?: number;
  }): CppValue | undefined {
    if (this.inputQueue.length > 0) {
      return this.inputQueue.shift()!;
    }
    if (this.interactiveInput) {
      throw new InputNeededSignal(
        meta?.variable ?? "input",
        meta?.varType ?? "auto",
        meta?.line ?? 0,
      );
    }
    return undefined;
  }

  public setBreakpoints(breakpoints: Breakpoint[]): void {
    this.breakpoints = breakpoints.filter((bp) => bp.enabled !== false);
  }

  public clearBreakpoints(): void {
    this.breakpoints = [];
  }

  public setEventFilter(filter: EventFilter): void {
    this.eventEmitter.setFilter(filter);
  }

  public clearEventFilter(): void {
    this.eventEmitter.clearFilter();
  }

  public setMaxDepth(depth: number): void {
    this.callStack.setMaxDepth(depth);
  }
}
