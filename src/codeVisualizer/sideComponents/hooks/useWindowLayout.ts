import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import type { WindowState, WindowSnap } from "../DraggableWindow";
import type { CanvasState } from "../detectVisualizer";

export function computeTiledLayout(
  keys: string[],
  baseZ: number = 20,
): Record<string, WindowState> {
  const next: Record<string, WindowState> = {};
  const count = keys.length;

  keys.forEach((key, idx) => {
    const zIndex = baseZ + idx + 1;

    if (count === 1) {
      next[key] = {
        isMinimized: false,
        isMaximized: true,
        snap: "none",
        zIndex,
        userMoved: false,
      };
      return;
    }

    if (count === 2) {
      next[key] = {
        isMinimized: false,
        isMaximized: false,
        snap: idx === 0 ? "left" : "right",
        zIndex,
        userMoved: false,
      };
      return;
    }

    if (count === 3) {
      const snaps: WindowSnap[] = ["left", "top-right", "bottom-right"];
      next[key] = {
        isMinimized: false,
        isMaximized: false,
        snap: snaps[idx],
        zIndex,
        userMoved: false,
      };
      return;
    }

    if (idx < 4) {
      const snaps: WindowSnap[] = ["top-left", "top-right", "bottom-left", "bottom-right"];
      next[key] = {
        isMinimized: false,
        isMaximized: false,
        snap: snaps[idx],
        zIndex,
        userMoved: false,
      };
      return;
    }

    // 5+ windows: free-floating cascade above the 2x2 grid
    next[key] = {
      isMinimized: false,
      isMaximized: false,
      snap: "none",
      zIndex,
      userMoved: false,
    };
  });

  return next;
}

export function useWindowLayout(
  groupedStates: Record<string, CanvasState[]>,
  extraKeys: string[] = [],
) {
  const [windowStates, setWindowStates] = useState<Record<string, WindowState>>({});
  const globalZRef = useRef(20);
  const extraKeysKey = extraKeys.join("|");
  const currentKeys = useMemo(() => {
    const base = Object.keys(groupedStates);
    const extras = extraKeysKey ? extraKeysKey.split("|") : [];
    const seen = new Set(base);
    const merged = [...base];
    for (const k of extras) {
      if (k && !seen.has(k)) {
        seen.add(k);
        merged.push(k);
      }
    }
    return merged;
  }, [groupedStates, extraKeysKey]);

  const updateWindow = useCallback((id: string, partial: Partial<WindowState>) => {
    setWindowStates((prev) => {
      const curr = prev[id] || {
        isMinimized: false,
        isMaximized: false,
        snap: "none" as WindowSnap,
        zIndex: globalZRef.current,
      };
      return { ...prev, [id]: { ...curr, ...partial } };
    });
  }, []);

  const bringToFront = useCallback(
    (id: string) => {
      globalZRef.current += 1;
      updateWindow(id, { zIndex: globalZRef.current });
    },
    [updateWindow],
  );

  const resetWindowStates = useCallback(() => {
    setWindowStates({});
    globalZRef.current = 20;
  }, []);

  const tileAllWindows = useCallback(() => {
    if (currentKeys.length === 0) return;
    const tiled = computeTiledLayout(currentKeys, globalZRef.current);
    globalZRef.current += currentKeys.length;
    setWindowStates(tiled);
  }, [currentKeys]);

  const activeWindowId = useMemo(() => {
    let maxZ = -1;
    let activeId: string | null = null;
    for (const id of currentKeys) {
      const state = windowStates[id];
      if (state && !state.isMinimized && state.zIndex > maxZ) {
        maxZ = state.zIndex;
        activeId = id;
      }
    }
    return activeId;
  }, [windowStates, currentKeys]);

  useEffect(() => {
    setWindowStates((prev) => {
      const activeSet = new Set(currentKeys);
      const removedExtra = Object.keys(prev).some(
        (k) => k === "recursion-tree" && !activeSet.has(k),
      );
      const newKeys = currentKeys.filter((k) => !prev[k]);

      if (newKeys.length === 0 && !removedExtra) return prev;

      const cleaned: Record<string, WindowState> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (k === "recursion-tree" && !activeSet.has(k)) continue;
        cleaned[k] = v;
      }

      if (currentKeys.length === 0) return cleaned;

      // If no existing visible window has been manually positioned by the user,
      // auto-tile the active set cleanly (1 -> full, 2 -> left/right, 3 -> L-grid, 4 -> 2x2).
      const hasUserCustomized = currentKeys.some((k) => cleaned[k]?.userMoved);
      if (!hasUserCustomized) {
        const tiled = computeTiledLayout(currentKeys, globalZRef.current);
        globalZRef.current += currentKeys.length;
        return { ...cleaned, ...tiled };
      }

      // Otherwise keep the user's custom layout and spawn only the newly appeared windows on top
      const next = { ...cleaned };
      let z = globalZRef.current;
      newKeys.forEach((key) => {
        z += 1;
        next[key] = {
          isMinimized: false,
          isMaximized: false,
          snap: "none",
          zIndex: z,
          userMoved: false,
        };
      });
      globalZRef.current = z;
      return next;
    });
  }, [currentKeys]);

  return {
    windowStates,
    updateWindow,
    bringToFront,
    resetWindowStates,
    tileAllWindows,
    activeWindowId,
  };
}
