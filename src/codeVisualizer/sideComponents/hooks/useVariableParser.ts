import { useMemo } from "react";
import { deepUnwrap } from "../detectVisualizer";
import { formatShallowSummary } from "../ui/VariableInspector";

export function useVariableParser(currentSnapshot: any) {
  const rawVars = currentSnapshot?.state?.variables || {};
  const currentEvent = currentSnapshot?.event || { type: "IDLE", payload: {} };
  const activeFunction =
    currentSnapshot?.state?.callStack?.[currentSnapshot.state.callStack.length - 1] || "global";

  const vars = useMemo(() => {
    const clean: Record<string, any> = {};
    for (const [key, variable] of Object.entries(rawVars)) {
      const rawVal = (variable as any)?.value;
      const rawType = rawVal && typeof rawVal === "object" ? rawVal.__type : undefined;
      clean[key] = { ...(variable as any), rawType, value: deepUnwrap(rawVal) };
    }
    return clean;
  }, [rawVars]);

  const overviewVars = useMemo(() => {
    const result: any[] = [];
    Object.entries(vars).forEach(([name, data]: [string, any]) => {
      const val = data.value;
      const isTarget = currentEvent.payload?.variable === name;
      let opStyle = "text-text";

      if (isTarget) {
        if (
          currentEvent.type === "ASSIGNMENT" ||
          currentEvent.type === "ASSIGN" ||
          currentEvent.type === "DECLARE" ||
          currentEvent.type === "WRITE"
        ) {
          opStyle = "bg-success/20 text-success border-success/30 font-bold";
        } else if (currentEvent.type === "READ") {
          opStyle = "bg-accent/20 text-accent border-accent/30 font-bold";
        } else if (currentEvent.type === "COMPARE") {
          opStyle = "bg-amber-500/20 text-amber-400 border-amber-500/30 font-bold";
        } else if (currentEvent.type === "SWAP") {
          opStyle = "bg-accent-3/20 text-accent-3 border-accent-3/30 font-bold";
        }
      }

      const displayValue = formatShallowSummary(val);
      const isInspectable = val !== null && typeof val === "object";

      result.push({
        id: name,
        type: data.type,
        name,
        value: displayValue,
        rawValue: val,
        isInspectable,
        opStyle,
        func: activeFunction,
      });
    });
    // Most recently declared variable appears at the top
    return result.reverse();
  }, [vars, currentEvent, activeFunction]);

  return { vars, overviewVars, currentEvent, activeFunction };
}
