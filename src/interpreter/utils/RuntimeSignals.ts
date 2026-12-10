import type { CppValue, ThrowPayload } from "../types";
import { createArrayIterator, isIterator } from "../engine/modules/IteratorFactory";

// SECTION 4 — CONTROL-FLOW JUMP SIGNALS
// ============================================================================

export class ReturnSignal extends Error {
  public readonly value: CppValue;
  constructor(value: CppValue) {
    super("ReturnSignal");
    this.value = value;
    Object.setPrototypeOf(this, ReturnSignal.prototype);
  }
}

export class BreakSignal extends Error {
  constructor() {
    super("BreakSignal");
    Object.setPrototypeOf(this, BreakSignal.prototype);
  }
}

export class ContinueSignal extends Error {
  constructor() {
    super("ContinueSignal");
    Object.setPrototypeOf(this, ContinueSignal.prototype);
  }
}

export class ThrowSignal extends Error {
  public readonly payload: ThrowPayload;
  constructor(payload: ThrowPayload) {
    super("ThrowSignal");
    this.payload = payload;
    Object.setPrototypeOf(this, ThrowSignal.prototype);
  }
}

export class BreakpointSignal extends Error {
  public readonly line: number;
  constructor(line: number) {
    super("BreakpointSignal");
    this.line = line;
    Object.setPrototypeOf(this, BreakpointSignal.prototype);
  }
}

export class InputNeededSignal extends Error {
  public readonly variable: string;
  public readonly varType: string;
  public readonly line: number;
  constructor(variable: string, varType: string, line: number) {
    super(`Waiting for stdin input for ${variable}`);
    this.name = "InputNeededSignal";
    this.variable = variable;
    this.varType = varType;
    this.line = line;
    Object.setPrototypeOf(this, InputNeededSignal.prototype);
  }
}

// ============================================================================
// SECTION 4 — SHARED MOCK CONTAINER FACTORY
// ============================================================================

/**
 * Creates a generic Mock Container to back C++ vector/deque/etc structures in JS.
 * Used by StatementExecutor and ExecutionEngine for consistency.
 */
export function makeMockContainer(initialData: any[]): Record<string, any> {
  return {
    data: [...initialData],
    size() {
      return this.data.length;
    },
    empty() {
      return this.data.length === 0;
    },
    push_back(val: any) {
      this.data.push(val);
      return val;
    },
    pop_back() {
      return this.data.pop();
    },
    clear() {
      this.data = [];
    },
    insert(pos: any, val: any) {
      const idx = isIterator(pos) ? pos.__iterIndex : Number(pos);
      this.data.splice(idx, 0, val);
    },
    erase(pos: any) {
      const idx = isIterator(pos) ? pos.__iterIndex : Number(pos);
      this.data.splice(idx, 1);
    },
    begin() {
      return createArrayIterator(this.data, 0);
    },
    end() {
      return createArrayIterator(this.data, this.data.length);
    },
    cbegin() {
      return createArrayIterator(this.data, 0);
    },
    cend() {
      return createArrayIterator(this.data, this.data.length);
    },
    rbegin() {
      return createArrayIterator(this.data, 0, true);
    },
    rend() {
      return createArrayIterator(this.data, this.data.length, true);
    },
    front() {
      return this.data[0];
    },
    back() {
      return this.data[this.data.length - 1];
    },
  };
}

// ============================================================================
