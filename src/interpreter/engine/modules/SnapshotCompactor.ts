import { EventType, type RuntimeSnapshot } from "../../types";

export interface CompactionState {
  snapshots: RuntimeSnapshot[];
  importanceLevel: number;
  snapshotSkipFactor: number;
  maxSnapshots: number;
  steps: number;
  accumulatedOutput: string;
}

/**
 * Safely compacts the snapshot buffer when `snapshots.length >= maxSnapshots`.
 * Preserves the last valid snapshot state (preventing empty-frame UI flashes)
 * and guarantees loop termination even for tiny `maxSnapshots` budgets.
 */
export function compactSnapshots(state: CompactionState): void {
  const effectiveMax = Math.max(4, state.maxSnapshots);
  let safetyGuard = 0;

  while (state.snapshots.length >= effectiveMax && safetyGuard < 16) {
    safetyGuard++;
    const lastValid = state.snapshots[state.snapshots.length - 1];
    const preservedState = lastValid
      ? {
          variables: lastValid.state.variables,
          perFrameVariables: lastValid.state.perFrameVariables,
          callStack: lastValid.state.callStack,
          scopeDepth: lastValid.state.scopeDepth,
          output: state.accumulatedOutput,
        }
      : {
          variables: {},
          perFrameVariables: [],
          callStack: [],
          scopeDepth: 0,
          output: state.accumulatedOutput,
        };
    const preservedLine = lastValid?.line ?? 0;

    if (state.importanceLevel === 0) {
      // Keep READ events that carry indexVariables (needed by usePointerHistory)
      state.snapshots = state.snapshots.filter(
        (s) =>
          s.event.type !== EventType.READ ||
          (Array.isArray(s.event.payload?.indexVariables) &&
            s.event.payload.indexVariables.length > 0),
      );
      state.importanceLevel = 1;
      if (state.snapshots.length < effectiveMax) {
        state.snapshots.push({
          step: state.steps,
          line: preservedLine,
          event: {
            type: EventType.WRITE,
            payload: {
              output: "\n[Engine] Downsampling Level 1: Dropped non-index READ events.\n",
            },
          },
          state: preservedState,
        });
      }
    } else if (state.importanceLevel === 1) {
      state.snapshots = state.snapshots.filter(
        (s) => s.event.type !== EventType.CONDITION && !String(s.event.type).startsWith("LOOP_"),
      );
      state.importanceLevel = 2;
    } else if (state.importanceLevel === 2) {
      state.snapshots = state.snapshots.filter(
        (s) =>
          s.event.type !== EventType.ASSIGNMENT &&
          s.event.type !== EventType.ASSIGN &&
          s.event.type !== EventType.DECLARE,
      );
      state.importanceLevel = 3;
    } else {
      const prevLen = state.snapshots.length;
      const kept = state.snapshots.filter((_, i) => i % 2 === 0);
      if (lastValid && kept[kept.length - 1] !== lastValid) {
        kept.push(lastValid);
      }
      state.snapshots = kept;
      state.snapshotSkipFactor *= 2;
      if (state.snapshots.length >= prevLen) {
        // Guaranteed progress: hard-slice to half
        state.snapshots = state.snapshots.slice(-Math.max(2, Math.floor(effectiveMax / 2)));
        break;
      }
    }
  }
}
