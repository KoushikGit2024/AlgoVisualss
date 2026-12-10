export type TimelineEventKind = "output" | "input" | "call" | "swap" | "mutation";

export interface TimelineEventMarker {
  step: number;
  kind: TimelineEventKind;
  label: string;
  count?: number;
}

export interface TimelineMarkersResult {
  /** Spatially bucketed, non-overlapping markers rendered above the progress track. */
  markers: TimelineEventMarker[];
  /** Full per-kind step indices so legend-click jumping never misses an event. */
  stepsByKind: Record<TimelineEventKind, number[]>;
}

const KIND_PRIORITY: Record<TimelineEventKind, number> = {
  output: 5,
  input: 4,
  call: 3,
  swap: 2,
  mutation: 1,
};

const MAX_BUCKETS = 44;

function classifySnapshot(
  snap: any,
  step: number,
): { kind: TimelineEventKind; label: string } | null {
  const ev = snap?.event;
  if (!ev || !ev.type) return null;

  const type = String(ev.type);
  const payload = ev.payload ?? {};

  if (type === "WRITE" && payload.output !== undefined && String(payload.output).length > 0) {
    const raw = String(payload.output);
    const preview = raw.replace(/\s+/g, " ").trim().slice(0, 28);
    return {
      kind: "output",
      label: `Step ${step + 1} · Output: ${preview || "(whitespace)"}`,
    };
  }

  if (type === "INPUT") {
    const target = payload.variable ? ` ${payload.variable}` : "";
    return {
      kind: "input",
      label: `Step ${step + 1} · Input${target}`,
    };
  }

  if (type === "CALL" || type === "FUNCTION_CALL") {
    const fnName = payload.function ? `${payload.function}()` : "function";
    return {
      kind: "call",
      label: `Step ${step + 1} · Call ${fnName}`,
    };
  }

  if (type === "SWAP") {
    const target = payload.variable ? ` ${payload.variable}` : "";
    return {
      kind: "swap",
      label: `Step ${step + 1} · Swap${target}`,
    };
  }

  if (type === "DECLARE" || type === "ASSIGNMENT" || type === "ASSIGN" || type === "WRITE") {
    const varLabel = payload.variable ? ` ${payload.variable}` : "";
    const verb = type === "DECLARE" ? "Declare" : "Update";
    return {
      kind: "mutation",
      label: `Step ${step + 1} · ${verb}${varLabel}`,
    };
  }

  return null;
}

/**
 * Builds spatially bucketed, priority-ranked timeline markers across all meaningful execution
 * milestones (Output, Input, Call, Swap, State mutation) so ticks never overlap or starve out
 * state changes when a run has many calls or prints.
 */
export function buildTimelineMarkers(snapshots: any[]): TimelineMarkersResult {
  const stepsByKind: Record<TimelineEventKind, number[]> = {
    output: [],
    input: [],
    call: [],
    swap: [],
    mutation: [],
  };

  if (!snapshots || snapshots.length <= 1) {
    return { markers: [], stepsByKind };
  }

  const maxStep = snapshots.length - 1;
  const bucketCount = Math.min(MAX_BUCKETS, snapshots.length);
  const buckets = new Map<number, { best: TimelineEventMarker; priority: number; total: number }>();

  for (let i = 0; i < snapshots.length; i++) {
    const classified = classifySnapshot(snapshots[i], i);
    if (!classified) continue;

    stepsByKind[classified.kind].push(i);

    const bucketIdx = Math.min(bucketCount - 1, Math.floor((i / maxStep) * (bucketCount - 1)));
    const prio = KIND_PRIORITY[classified.kind];
    const existing = buckets.get(bucketIdx);

    if (!existing) {
      buckets.set(bucketIdx, {
        best: { step: i, kind: classified.kind, label: classified.label, count: 1 },
        priority: prio,
        total: 1,
      });
    } else {
      existing.total += 1;
      if (prio > existing.priority) {
        existing.best = { step: i, kind: classified.kind, label: classified.label };
        existing.priority = prio;
      }
      existing.best.count = existing.total;
    }
  }

  const markers: TimelineEventMarker[] = Array.from(buckets.values())
    .map(({ best, total }) => ({
      ...best,
      label: total > 1 ? `${best.label} (+${total - 1} more)` : best.label,
    }))
    .sort((a, b) => a.step - b.step);

  return { markers, stepsByKind };
}
