import React from "react";
import { DraggableWindow, type WindowState } from "../DraggableWindow";
import type { CanvasState, VisualizerType } from "../detectVisualizer";
import { cn } from "../../../lib/utils";

import Graph from "../../dataStructures/Graph";
import D1Array from "../../dataStructures/D1Array";
import D2Array from "../../dataStructures/D2Array";
import LinkedList from "../../dataStructures/LinkedList";
import Queue from "../../dataStructures/Queue";
import Stack from "../../dataStructures/Stack";
import Tree from "../../dataStructures/Tree";
import TrieTree from "../../dataStructures/TrieTree";
import MapComponent from "../../dataStructures/Map";
import SetComponent from "../../dataStructures/Set";
import StringComponent from "../../dataStructures/String";
import Bitset from "../../dataStructures/Bitset";
import SortBars, { type SortBarStats } from "../../dataStructures/SortBars";
import RecursionTree from "../../dataStructures/RecursionTree";

/**
 * Orientation classification drives responsive spacing & stacking inside a grouped window:
 * - "horizontal": wide, short linear strips (array, string, queue, linkedlist, sortbars) -> stack vertically when 2+
 * - "vertical": tall or compact-width structures (stack, map, set, bitset, matrix) -> content-hugging tiles showing full variable
 * - "canvas": interactive pan/zoom 2D canvases (graph, tree, trie) -> full-area viewport for 1 item, 1->2 col grid for 2+
 */
type OrientationKind = "horizontal" | "vertical" | "canvas";

function getOrientation(type: VisualizerType): OrientationKind {
  switch (type) {
    case "array":
    case "string":
    case "queue":
    case "linkedlist":
    case "sortbars":
      return "horizontal";
    case "stack":
    case "map":
    case "set":
    case "bitset":
    case "matrix":
      return "vertical";
    case "graph":
    case "tree":
    case "trie":
    default:
      return "canvas";
  }
}

function getGroupLayout(
  states: CanvasState[],
  isStruct: boolean,
): {
  containerClass: string;
  tileClass: (state: CanvasState) => string;
} {
  const count = states.length;

  // Single item: tight, zero wasted chrome or void; non-canvas shows full content without inner scroll
  if (count <= 1) {
    const onlyType = states[0]?.type ?? "none";
    const orient = getOrientation(onlyType);
    return {
      containerClass:
        orient === "canvas"
          ? "flex flex-col items-stretch justify-center p-1 sm:p-1.5 flex-1 w-full h-full min-w-0 sm:min-w-[260px] min-h-[200px] sm:min-h-[220px]"
          : "flex flex-col items-center justify-center p-1 sm:p-1.5 w-max min-w-full",
      tileClass: (s) =>
        getOrientation(s.type) === "canvas"
          ? "flex flex-col items-center gap-0.5 border border-border/40 bg-bg p-1 rounded flex-1 w-full h-full min-w-0 overflow-hidden"
          : "flex flex-col items-center gap-0.5 border border-border/40 bg-bg p-1 rounded w-max min-w-full",
    };
  }

  // Struct window with mixed types: responsive wrap with orientation-aware full-content tiles
  if (isStruct) {
    return {
      containerClass:
        "flex flex-wrap items-start content-start justify-start gap-1.5 p-1 w-max min-w-full",
      tileClass: (s) => {
        const o = getOrientation(s.type);
        if (o === "horizontal") {
          return "flex flex-col items-center gap-0.5 border border-border/50 bg-bg p-1 rounded w-max min-w-full";
        }
        if (o === "canvas") {
          return "flex flex-col items-center gap-0.5 border border-border/50 bg-bg p-1 rounded flex-1 min-w-[260px] min-h-[200px] sm:min-h-[220px] overflow-hidden";
        }
        return "flex flex-col items-center gap-0.5 border border-border/50 bg-bg p-1 rounded w-max min-w-[120px] sm:min-w-[140px]";
      },
    };
  }

  const groupOrient = getOrientation(states[0].type);

  if (groupOrient === "horizontal") {
    // 2+ horizontal strips stack vertically and expand to full natural width (window scrolls)
    return {
      containerClass: "flex flex-col items-stretch gap-1.5 p-1 w-max min-w-full",
      tileClass: () =>
        "flex flex-col items-center gap-0.5 border border-border/50 bg-bg p-1 rounded w-max min-w-full",
    };
  }

  if (groupOrient === "vertical") {
    // 2+ tall/compact/matrix structures sit side-by-side showing their full content without inner scrollbars
    return {
      containerClass:
        "flex flex-wrap items-start content-start justify-center gap-1.5 p-1 w-max min-w-full",
      tileClass: () =>
        "flex flex-col items-center gap-0.5 border border-border/50 bg-bg p-1 rounded w-max min-w-[120px] sm:min-w-[140px]",
    };
  }

  // 2+ interactive zoom canvases (graph, tree, trie): clean responsive 2-column grid
  return {
    containerClass: "grid grid-cols-1 md:grid-cols-2 gap-1.5 p-1 w-full flex-1",
    tileClass: () =>
      "flex flex-col items-center gap-0.5 border border-border/50 bg-bg p-1 rounded min-w-0 sm:min-w-[240px] min-h-[200px] sm:min-h-[220px] w-full overflow-hidden",
  };
}

function formatStateLabel(id: string, isStruct: boolean): string {
  if (isStruct && id.includes(".")) {
    return id.substring(id.indexOf(".") + 1);
  }
  if (id.startsWith("this.")) {
    return id.slice(5);
  }
  return id;
}

export function VisualizerWindows({
  groupedStates,
  windowStates,
  updateWindow,
  bringToFront,
  layoutAreaRef,
  sortStats,
  showRecursionTree = false,
  snapshots = [],
  currentStep = 0,
  isMobile = false,
  activeWindowId = null,
}: {
  groupedStates: Record<string, CanvasState[]>;
  windowStates: Record<string, WindowState>;
  updateWindow: (id: string, partial: Partial<WindowState>) => void;
  bringToFront: (id: string) => void;
  layoutAreaRef: React.RefObject<HTMLDivElement>;
  sortStats?: SortBarStats;
  showRecursionTree?: boolean;
  snapshots?: any[];
  currentStep?: number;
  isMobile?: boolean;
  activeWindowId?: string | null;
}) {
  const groupKeys = Object.keys(groupedStates);
  const fallbackMobileActive =
    activeWindowId &&
    (groupKeys.includes(activeWindowId) ||
      (showRecursionTree && activeWindowId === "recursion-tree"))
      ? activeWindowId
      : showRecursionTree && groupKeys.length === 0
        ? "recursion-tree"
        : (groupKeys[0] ?? null);

  return (
    <>
      {groupKeys.length === 0 && !showRecursionTree && (
        <div className="absolute inset-0 flex items-center justify-center text-muted text-[10px] font-mono opacity-50 flex-col gap-1 px-4 text-center">
          <span>No active data structures detected.</span>
        </div>
      )}

      {Object.entries(groupedStates).map(([type, states], idx) => {
        const ws = windowStates[type] || {
          isMinimized: false,
          isMaximized: false,
          snap: "none" as const,
          zIndex: 20,
        };

        const defaultX = (idx % 4) * 40 + 20;
        const defaultY = (idx % 4) * 40 + 20;

        const isStruct = type.startsWith("struct:");
        const windowTitle = isStruct
          ? type.replace("struct:", "")
          : type === "matrix"
            ? "matrices"
            : `${type}s`;

        const { containerClass, tileClass } = getGroupLayout(states, isStruct);

        return (
          <DraggableWindow
            key={type}
            id={type}
            title={windowTitle}
            defaultPosition={{ x: defaultX, y: defaultY }}
            windowState={ws}
            updateWindow={(partial) => updateWindow(type, partial)}
            bringToFront={() => bringToFront(type)}
            parentRef={layoutAreaRef}
            isMobile={isMobile}
            isMobileActive={fallbackMobileActive === type}
          >
            <div className={cn(containerClass)}>
              {states.map((state) => {
                const isCanvas = getOrientation(state.type) === "canvas";
                return (
                  <div key={state.id} className={cn(tileClass(state))}>
                    <span className="text-[10px] font-mono font-bold text-accent bg-accent/10 px-1.5 py-0.5 rounded shrink-0 max-w-full truncate">
                      {formatStateLabel(state.id, isStruct)}
                    </span>
                    <div
                      className={cn(
                        "flex items-center justify-center relative",
                        isCanvas
                          ? "w-full flex-1 h-full min-w-0 overflow-hidden"
                          : "w-max min-w-full overflow-visible",
                      )}
                    >
                      {state.type === "graph" && <Graph {...(state.props as any)} />}
                      {state.type === "matrix" && <D2Array {...(state.props as any)} />}
                      {state.type === "array" && <D1Array {...(state.props as any)} />}
                      {state.type === "linkedlist" && <LinkedList {...(state.props as any)} />}
                      {state.type === "queue" && <Queue {...(state.props as any)} />}
                      {state.type === "stack" && <Stack {...(state.props as any)} />}
                      {state.type === "tree" && <Tree {...(state.props as any)} />}
                      {state.type === "trie" && <TrieTree {...(state.props as any)} />}
                      {state.type === "map" && <MapComponent {...(state.props as any)} />}
                      {state.type === "set" && <SetComponent {...(state.props as any)} />}
                      {state.type === "string" && <StringComponent {...(state.props as any)} />}
                      {state.type === "bitset" && <Bitset {...(state.props as any)} />}
                      {state.type === "sortbars" && (
                        <SortBars {...(state.props as any)} stats={sortStats} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </DraggableWindow>
        );
      })}

      {showRecursionTree && (
        <DraggableWindow
          key="recursion-tree"
          id="recursion-tree"
          title="Recursion Tree"
          defaultPosition={{ x: 40, y: 40 }}
          windowState={
            windowStates["recursion-tree"] || {
              isMinimized: false,
              isMaximized: false,
              snap: "none" as const,
              zIndex: 35,
            }
          }
          updateWindow={(partial) => updateWindow("recursion-tree", partial)}
          bringToFront={() => bringToFront("recursion-tree")}
          parentRef={layoutAreaRef}
          isMobile={isMobile}
          isMobileActive={fallbackMobileActive === "recursion-tree"}
        >
          <div className="flex-1 w-full h-full min-h-[200px] sm:min-h-[240px] min-w-0 sm:min-w-[320px] flex items-center justify-center">
            <RecursionTree snapshots={snapshots} currentStep={currentStep} />
          </div>
        </DraggableWindow>
      )}
    </>
  );
}
