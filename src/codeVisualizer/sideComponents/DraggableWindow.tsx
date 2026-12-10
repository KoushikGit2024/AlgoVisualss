import React, { useEffect, useRef, useState } from "react";
import { Download, Maximize2, Minimize2, Move } from "lucide-react";
import { toPng } from "html-to-image";
import { cn } from "../../lib/utils";

export type WindowSnap =
  "none" | "left" | "right" | "top-left" | "top-right" | "bottom-left" | "bottom-right";

export interface WindowRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WindowState {
  isMinimized: boolean;
  isMaximized: boolean;
  snap: WindowSnap;
  zIndex: number;
  userMoved?: boolean;
  rect?: WindowRect;
}

export type ResizeDirection = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

export const MIN_WINDOW_WIDTH = 200;
export const MIN_WINDOW_HEIGHT = 130;

/**
 * Pure helper to compute a clamped resized rectangle from any edge or corner handle.
 */
export function computeResizedRect(
  start: WindowRect,
  dir: ResizeDirection,
  dx: number,
  dy: number,
  bounds: { width: number; height: number },
  minW = MIN_WINDOW_WIDTH,
  minH = MIN_WINDOW_HEIGHT,
): WindowRect {
  const maxW = Math.max(minW, bounds.width);
  const maxH = Math.max(minH, bounds.height);

  let left = start.x;
  let top = start.y;
  let right = start.x + start.width;
  let bottom = start.y + start.height;

  if (dir.includes("e")) {
    right = Math.min(bounds.width, Math.max(left + minW, start.x + start.width + dx));
  }
  if (dir.includes("s")) {
    bottom = Math.min(bounds.height, Math.max(top + minH, start.y + start.height + dy));
  }
  if (dir.includes("w")) {
    left = Math.max(0, Math.min(right - minW, start.x + dx));
  }
  if (dir.includes("n")) {
    top = Math.max(0, Math.min(bottom - minH, start.y + dy));
  }

  const width = Math.min(maxW, Math.max(minW, right - left));
  const height = Math.min(maxH, Math.max(minH, bottom - top));

  return {
    x: Math.max(0, Math.min(bounds.width - width, left)),
    y: Math.max(0, Math.min(bounds.height - height, top)),
    width,
    height,
  };
}

export type SnapPreview = WindowSnap | "maximize" | null;

/**
 * Intentional-only edge/corner snap detection using viewport coordinates (clientX/clientY).
 * Requires deliberate drag distance and directional motion toward the edge so minor side slides
 * near the top or edges never accidentally trigger full-screen maximize or snapping.
 */
export function detectSnapTarget(
  clientX: number,
  clientY: number,
  dx: number,
  dy: number,
  parentRect: {
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
  },
): SnapPreview {
  const dist = Math.hypot(dx, dy);
  if (dist < 28) return null;

  const fromLeft = clientX - parentRect.left;
  const fromRight = parentRect.right - clientX;
  const fromTop = clientY - parentRect.top;
  const fromBottom = parentRect.bottom - clientY;

  const cornerZone = 18;
  const edgeZone = 10;

  // Corner quadrants require pointer tucked into corner + deliberate drag toward it
  if (fromTop <= cornerZone && fromLeft <= cornerZone && (dx <= -16 || dy <= -16)) {
    return "top-left";
  }
  if (fromTop <= cornerZone && fromRight <= cornerZone && (dx >= 16 || dy <= -16)) {
    return "top-right";
  }
  if (fromBottom <= cornerZone && fromLeft <= cornerZone && (dx <= -16 || dy >= 16)) {
    return "bottom-left";
  }
  if (fromBottom <= cornerZone && fromRight <= cornerZone && (dx >= 16 || dy >= 16)) {
    return "bottom-right";
  }

  // Left / right half-snap requires pushing into the left/right border with clear horizontal motion
  if (fromLeft <= edgeZone && dx <= -20 && Math.abs(dx) >= Math.abs(dy) * 0.6) {
    return "left";
  }
  if (fromRight <= edgeZone && dx >= 20 && Math.abs(dx) >= Math.abs(dy) * 0.6) {
    return "right";
  }

  // Top maximize ONLY when deliberately dragged upward into the top 8px edge in the center band
  // (prevents accidental maximize when sliding sideways near the top)
  const inCenterBand = fromLeft > parentRect.width * 0.15 && fromRight > parentRect.width * 0.15;
  if (fromTop <= 8 && dy <= -24 && Math.abs(dy) > Math.abs(dx) * 0.8 && inCenterBand) {
    return "maximize";
  }

  return null;
}

interface DraggableWindowProps {
  id: string;
  title: string;
  children: React.ReactNode;
  defaultPosition?: { x: number; y: number };
  defaultSize?: {
    width: string | number;
    minWidth?: number;
    height?: string | number;
    minHeight?: number;
  };
  cornerAnchor?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  windowState: WindowState;
  updateWindow: (partial: Partial<WindowState>) => void;
  bringToFront: () => void;
  parentRef: React.RefObject<HTMLDivElement | null>;
  isMobile?: boolean;
  isMobileActive?: boolean;
}

function getSnapPreviewStyle(preview: SnapPreview): React.CSSProperties | null {
  switch (preview) {
    case "maximize":
      return { left: 4, top: 4, width: "calc(100% - 8px)", height: "calc(100% - 8px)" };
    case "left":
      return { left: 4, top: 4, width: "calc(50% - 6px)", height: "calc(100% - 8px)" };
    case "right":
      return {
        left: "calc(50% + 2px)",
        top: 4,
        width: "calc(50% - 6px)",
        height: "calc(100% - 8px)",
      };
    case "top-left":
      return { left: 4, top: 4, width: "calc(50% - 6px)", height: "calc(50% - 6px)" };
    case "top-right":
      return {
        left: "calc(50% + 2px)",
        top: 4,
        width: "calc(50% - 6px)",
        height: "calc(50% - 6px)",
      };
    case "bottom-left":
      return {
        left: 4,
        top: "calc(50% + 2px)",
        width: "calc(50% - 6px)",
        height: "calc(50% - 6px)",
      };
    case "bottom-right":
      return {
        left: "calc(50% + 2px)",
        top: "calc(50% + 2px)",
        width: "calc(50% - 6px)",
        height: "calc(50% - 6px)",
      };
    default:
      return null;
  }
}

export function DraggableWindow({
  id,
  title,
  children,
  defaultPosition = { x: 16, y: 16 },
  defaultSize,
  cornerAnchor,
  windowState,
  updateWindow,
  bringToFront,
  parentRef,
  isMobile = false,
  isMobileActive = true,
}: DraggableWindowProps) {
  const windowRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [interaction, setInteraction] = useState<"idle" | "drag" | "resize">("idle");
  const [liveRect, setLiveRect] = useState<WindowRect | null>(null);
  const [snapPreview, setSnapPreview] = useState<SnapPreview>(null);

  // Clean up body userSelect if unmounted mid-interaction
  useEffect(() => {
    return () => {
      document.body.style.userSelect = "";
    };
  }, []);

  const handleExportPng = async () => {
    const content = contentRef.current || bodyRef.current;
    if (!content) return;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "visualizer";

    // Resolve actual rendered background color (guaranteed valid rgb/hex for canvas)
    const bodyBg = getComputedStyle(document.body).backgroundColor;
    const cssVarBg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    const computedBg =
      bodyBg && bodyBg !== "rgba(0, 0, 0, 0)" && bodyBg !== "transparent"
        ? bodyBg
        : cssVarBg || "#0d0b14";

    // If this window contains a single ZoomableSvg canvas, export its full un-transformed diagram
    // so shrinking/zooming/panning the window never clips or degrades quality.
    const zoomTargets = content.querySelectorAll<HTMLElement>('[data-zoom-content="true"]');
    const targetNode = zoomTargets.length === 1 ? zoomTargets[0] : content;
    const isSingleZoom = zoomTargets.length === 1;

    const pad = 16;
    const naturalW = Math.max(
      targetNode.scrollWidth,
      targetNode.offsetWidth,
      targetNode.firstElementChild instanceof HTMLElement
        ? targetNode.firstElementChild.scrollWidth
        : 0,
      1,
    );
    const naturalH = Math.max(
      targetNode.scrollHeight,
      targetNode.offsetHeight,
      targetNode.firstElementChild instanceof HTMLElement
        ? targetNode.firstElementChild.scrollHeight
        : 0,
      1,
    );

    const exportW = Math.ceil(naturalW + pad * 2);
    const exportH = Math.ceil(naturalH + pad * 2);
    // Target 3x retina clarity while staying safely within browser canvas max-dimension limits
    const maxDim = Math.max(exportW, exportH);
    const desiredRatio = Math.max(window.devicePixelRatio || 2, 3);
    const pixelRatio = Math.max(1.5, Math.min(desiredRatio, Math.floor(8192 / maxDim) || 1.5));

    try {
      const dataUrl = await toPng(targetNode, {
        pixelRatio,
        width: exportW,
        height: exportH,
        backgroundColor: computedBg,
        cacheBust: true,
        style: {
          width: `${exportW}px`,
          height: `${exportH}px`,
          maxWidth: "none",
          maxHeight: "none",
          overflow: "visible",
          padding: `${pad}px`,
          margin: "0",
          boxSizing: "border-box",
          ...(isSingleZoom ? { transform: "none", transition: "none" } : {}),
        },
        filter: (node) => {
          if (node instanceof HTMLElement && node.dataset?.exportIgnore === "true") {
            return false;
          }
          return true;
        },
      });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `${slug}.png`;
      a.click();
    } catch (err) {
      console.error("Failed to export PNG snapshot:", err);
    }
  };

  const toggleMinimize = () =>
    updateWindow({
      isMinimized: !windowState.isMinimized,
      isMaximized: false,
      userMoved: true,
    });

  const toggleMaximize = () => {
    if (windowState.isMaximized) {
      updateWindow({
        isMaximized: false,
        isMinimized: false,
        snap: "none",
        userMoved: true,
      });
    } else {
      updateWindow({
        isMaximized: true,
        isMinimized: false,
        snap: "none",
        userMoved: true,
      });
    }
  };

  const measureCurrentRect = (): { rect: WindowRect; parentRect: DOMRect } | null => {
    if (!parentRef.current || !windowRef.current) return null;
    const parentRect = parentRef.current.getBoundingClientRect();
    const winRect = windowRef.current.getBoundingClientRect();
    return {
      parentRect,
      rect: {
        x: Math.max(0, winRect.left - parentRect.left),
        y: Math.max(0, winRect.top - parentRect.top),
        width: Math.max(MIN_WINDOW_WIDTH, Math.min(parentRect.width, winRect.width)),
        height: Math.max(MIN_WINDOW_HEIGHT, Math.min(parentRect.height, winRect.height)),
      },
    };
  };

  // ─── Title Bar Dragging (Pointer Events) ───
  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || e.button !== 0) return;
    bringToFront();

    const measured = measureCurrentRect();
    if (!measured) return;

    const { parentRect } = measured;
    let startRect = measured.rect;
    const startClientX = e.clientX;
    const startClientY = e.clientY;
    const wasMaximized = windowState.isMaximized;

    let hasStartedDrag = false;
    let latestRect: WindowRect = startRect;
    let latestSnap: SnapPreview = null;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startClientX;
      const dy = moveEvent.clientY - startClientY;

      if (!hasStartedDrag) {
        if (Math.hypot(dx, dy) < 5) return;
        hasStartedDrag = true;
        document.body.style.userSelect = "none";
        setInteraction("drag");

        // If dragging out of maximized state, restore to a comfortable floating box anchored under cursor
        if (wasMaximized) {
          const restoredW = Math.min(
            parentRect.width - 16,
            Math.max(
              MIN_WINDOW_WIDTH,
              windowState.rect?.width ?? Math.round(parentRect.width * 0.72),
            ),
          );
          const restoredH = Math.min(
            parentRect.height - 16,
            Math.max(
              MIN_WINDOW_HEIGHT,
              windowState.rect?.height ?? Math.round(parentRect.height * 0.72),
            ),
          );
          const ratioX =
            parentRect.width > 0 ? (startClientX - parentRect.left) / parentRect.width : 0.5;
          const anchoredX = Math.max(
            0,
            Math.min(
              parentRect.width - restoredW,
              startClientX - parentRect.left - restoredW * ratioX,
            ),
          );
          const anchoredY = Math.max(
            0,
            Math.min(parentRect.height - restoredH, startClientY - parentRect.top - 14),
          );
          startRect = { x: anchoredX, y: anchoredY, width: restoredW, height: restoredH };
        }
      }

      const nextX = Math.max(
        0,
        Math.min(Math.max(0, parentRect.width - startRect.width), startRect.x + dx),
      );
      const nextY = Math.max(
        0,
        Math.min(Math.max(0, parentRect.height - startRect.height), startRect.y + dy),
      );
      latestRect = { ...startRect, x: nextX, y: nextY };
      setLiveRect(latestRect);

      latestSnap = detectSnapTarget(moveEvent.clientX, moveEvent.clientY, dx, dy, parentRect);
      setSnapPreview(latestSnap);
    };

    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.body.style.userSelect = "";

      if (hasStartedDrag) {
        if (latestSnap === "maximize") {
          updateWindow({
            isMaximized: true,
            snap: "none",
            userMoved: true,
            rect: latestRect,
          });
        } else if (latestSnap && latestSnap !== "none") {
          updateWindow({
            isMaximized: false,
            snap: latestSnap,
            userMoved: true,
            rect: latestRect,
          });
        } else {
          updateWindow({
            isMaximized: false,
            snap: "none",
            userMoved: true,
            rect: latestRect,
          });
        }
      }

      setInteraction("idle");
      setLiveRect(null);
      setSnapPreview(null);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
  };

  // ─── 8-Way Edge & Corner Resizing (Pointer Events) ───
  const handleResizePointerDown = (dir: ResizeDirection, e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || e.button !== 0) return;
    e.stopPropagation();
    e.preventDefault();
    bringToFront();

    const measured = measureCurrentRect();
    if (!measured) return;

    const { rect: startRect, parentRect } = measured;
    const startClientX = e.clientX;
    const startClientY = e.clientY;
    let latestRect: WindowRect = startRect;

    document.body.style.userSelect = "none";
    setInteraction("resize");
    setLiveRect(startRect);

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startClientX;
      const dy = moveEvent.clientY - startClientY;
      latestRect = computeResizedRect(startRect, dir, dx, dy, {
        width: parentRect.width,
        height: parentRect.height,
      });
      setLiveRect(latestRect);
    };

    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.body.style.userSelect = "";

      updateWindow({
        isMaximized: false,
        snap: "none",
        userMoved: true,
        rect: latestRect,
      });

      setInteraction("idle");
      setLiveRect(null);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
  };

  const isSnapped = windowState.snap !== "none";
  const isPinnedLayout =
    isMobile || (interaction === "idle" && (windowState.isMaximized || isSnapped));
  const isHidden = isMobile ? !isMobileActive : windowState.isMinimized;

  // Compute exact positioning style (never fights Framer Motion or CSS resize)
  const computedBoxStyle: React.CSSProperties = {};
  if (isMobile) {
    computedBoxStyle.left = 0;
    computedBoxStyle.top = 0;
    computedBoxStyle.width = "100%";
    computedBoxStyle.height = "100%";
  } else if (liveRect) {
    computedBoxStyle.left = liveRect.x;
    computedBoxStyle.top = liveRect.y;
    computedBoxStyle.width = liveRect.width;
    computedBoxStyle.height = liveRect.height;
  } else if (windowState.isMaximized) {
    computedBoxStyle.left = 0;
    computedBoxStyle.top = 0;
    computedBoxStyle.width = "100%";
    computedBoxStyle.height = "100%";
  } else if (windowState.snap === "left") {
    computedBoxStyle.left = 0;
    computedBoxStyle.top = 0;
    computedBoxStyle.width = "50%";
    computedBoxStyle.height = "100%";
  } else if (windowState.snap === "right") {
    computedBoxStyle.left = "50%";
    computedBoxStyle.top = 0;
    computedBoxStyle.width = "50%";
    computedBoxStyle.height = "100%";
  } else if (windowState.snap === "top-left") {
    computedBoxStyle.left = 0;
    computedBoxStyle.top = 0;
    computedBoxStyle.width = "50%";
    computedBoxStyle.height = "50%";
  } else if (windowState.snap === "top-right") {
    computedBoxStyle.left = "50%";
    computedBoxStyle.top = 0;
    computedBoxStyle.width = "50%";
    computedBoxStyle.height = "50%";
  } else if (windowState.snap === "bottom-left") {
    computedBoxStyle.left = 0;
    computedBoxStyle.top = "50%";
    computedBoxStyle.width = "50%";
    computedBoxStyle.height = "50%";
  } else if (windowState.snap === "bottom-right") {
    computedBoxStyle.left = "50%";
    computedBoxStyle.top = "50%";
    computedBoxStyle.width = "50%";
    computedBoxStyle.height = "50%";
  } else if (windowState.rect) {
    computedBoxStyle.left = windowState.rect.x;
    computedBoxStyle.top = windowState.rect.y;
    computedBoxStyle.width = windowState.rect.width;
    computedBoxStyle.height = windowState.rect.height;
    computedBoxStyle.maxWidth = "100%";
    computedBoxStyle.maxHeight = "100%";
  } else if (cornerAnchor === "bottom-right") {
    computedBoxStyle.right = 8;
    computedBoxStyle.bottom = 8;
    computedBoxStyle.width = defaultSize?.width ?? "10%";
    computedBoxStyle.minWidth = defaultSize?.minWidth ?? 40;
    computedBoxStyle.height = defaultSize?.height ?? "10%";
    computedBoxStyle.minHeight = defaultSize?.minHeight ?? 40;
  } else {
    computedBoxStyle.left = defaultPosition.x;
    computedBoxStyle.top = defaultPosition.y;
    computedBoxStyle.maxWidth = "calc(100% - 16px)";
    computedBoxStyle.maxHeight = "calc(100% - 16px)";
  }

  const previewStyle = interaction === "drag" ? getSnapPreviewStyle(snapPreview) : null;

  return (
    <>
      {/* Live snap preview ghost shown only when cursor is deliberately docking to an edge/corner */}
      {previewStyle && (
        <div
          aria-hidden="true"
          className="absolute pointer-events-none rounded-sm border-2 border-dashed border-accent bg-accent/10 transition-all duration-100"
          style={{ ...previewStyle, zIndex: windowState.zIndex - 1 }}
        />
      )}

      <div
        ref={windowRef}
        id={id}
        role="region"
        aria-label={`${title} visualizer window`}
        onMouseDownCapture={bringToFront}
        onTouchStartCapture={bringToFront}
        className={cn(
          "absolute flex flex-col bg-bg/95 overflow-hidden",
          interaction === "idle" &&
            "transition-[left,top,width,height,opacity] duration-150 ease-out",
          isMobile
            ? "rounded-none border-0 shadow-none"
            : isPinnedLayout
              ? "rounded-none border border-border shadow-xl"
              : "rounded-md border border-border shadow-xl min-w-[200px] min-h-[130px]",
          interaction !== "idle" && "ring-1 ring-accent/60 shadow-2xl",
          isMobile && !isMobileActive && "hidden",
          !isMobile && isHidden && "opacity-0 pointer-events-none scale-95",
        )}
        style={{
          ...computedBoxStyle,
          zIndex: isMobile ? (isMobileActive ? 30 : 1) : windowState.zIndex,
          pointerEvents: isHidden ? "none" : "auto",
        }}
      >
        {/* ─── Title Bar / Drag Handle (double-click to maximize/restore on desktop) ─── */}
        <div
          onPointerDown={handleTitlePointerDown}
          onDoubleClick={() => {
            if (!isMobile) toggleMaximize();
          }}
          title={
            isMobile
              ? title
              : "Drag to move · Double-click to maximize · Drag any edge or corner to resize"
          }
          className={cn(
            "flex items-center justify-between px-2 py-1 bg-surface-2 border-b border-border shrink-0 group select-none",
            !isMobile && "cursor-grab active:cursor-grabbing",
          )}
        >
          <div className="flex items-center gap-1.5 text-text/80 min-w-0">
            {!isMobile && (
              <Move
                size={10}
                className="opacity-50 group-hover:opacity-100 transition-opacity shrink-0"
              />
            )}
            <span className="text-[10px] font-bold uppercase tracking-widest truncate">
              {title}
            </span>
          </div>

          {/* Stop pointer-down & double-click here so clicking buttons never starts drag/maximize */}
          <div
            className="flex items-center gap-1 ml-3 shrink-0"
            onPointerDown={(e) => e.stopPropagation()}
            onDoubleClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleExportPng}
              title="Export as PNG"
              aria-label={`Export ${title} as PNG`}
              className="p-1.5 sm:p-1 hover:bg-surface rounded text-muted hover:text-text transition-colors cursor-pointer"
            >
              <Download size={isMobile ? 12 : 10} />
            </button>
            {!isMobile && (
              <>
                <button
                  type="button"
                  onClick={toggleMinimize}
                  title={windowState.isMinimized ? "Restore" : "Minimize"}
                  aria-label={windowState.isMinimized ? "Restore window" : "Minimize window"}
                  className="p-1 hover:bg-surface rounded text-muted hover:text-text transition-colors cursor-pointer"
                >
                  <Minimize2 size={10} />
                </button>
                <button
                  type="button"
                  onClick={toggleMaximize}
                  title={windowState.isMaximized ? "Restore" : "Maximize"}
                  aria-label={windowState.isMaximized ? "Restore window" : "Maximize window"}
                  className="p-1 hover:bg-surface rounded text-muted hover:text-text transition-colors cursor-pointer"
                >
                  <Maximize2 size={10} />
                </button>
              </>
            )}
          </div>
        </div>

        {/* ─── Content Body ─── */}
        <div
          ref={bodyRef}
          className={cn(
            `flex-1 overflow-auto styled-scrollbar p-1 relative flex flex-col ${!cornerAnchor && "min-h-16"}`,
          )}
        >
          <div ref={contentRef} className="m-auto min-w-full min-h-full flex flex-col">
            {children}
          </div>
        </div>

        {/* ─── 8-Way Custom Resize Handles (Desktop only; works even from snapped/maximized) ─── */}
        {!isMobile && !isHidden && (
          <>
            {/* Edges */}
            <div
              data-export-ignore="true"
              onPointerDown={(e) => handleResizePointerDown("n", e)}
              className="absolute top-0 left-3 right-3 h-1.5 cursor-ns-resize z-20"
            />
            <div
              data-export-ignore="true"
              onPointerDown={(e) => handleResizePointerDown("s", e)}
              className="absolute bottom-0 left-3 right-3 h-1.5 cursor-ns-resize z-20"
            />
            <div
              data-export-ignore="true"
              onPointerDown={(e) => handleResizePointerDown("w", e)}
              className="absolute left-0 top-3 bottom-3 w-1.5 cursor-ew-resize z-20"
            />
            <div
              data-export-ignore="true"
              onPointerDown={(e) => handleResizePointerDown("e", e)}
              className="absolute right-0 top-3 bottom-3 w-1.5 cursor-ew-resize z-20"
            />

            {/* Corners */}
            <div
              data-export-ignore="true"
              onPointerDown={(e) => handleResizePointerDown("nw", e)}
              className="absolute top-0 left-0 w-3 h-3 cursor-nwse-resize z-30"
            />
            <div
              data-export-ignore="true"
              onPointerDown={(e) => handleResizePointerDown("ne", e)}
              className="absolute top-0 right-0 w-3 h-3 cursor-nesw-resize z-30"
            />
            <div
              data-export-ignore="true"
              onPointerDown={(e) => handleResizePointerDown("sw", e)}
              className="absolute bottom-0 left-0 w-3 h-3 cursor-nesw-resize z-30"
            />
            <div
              data-export-ignore="true"
              onPointerDown={(e) => handleResizePointerDown("se", e)}
              title="Drag corner to resize"
              className="absolute bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize z-30 flex items-end justify-end p-0.5 group"
            >
              <svg
                width="8"
                height="8"
                viewBox="0 0 8 8"
                className="text-muted/60 group-hover:text-accent transition-colors pointer-events-none"
              >
                <path
                  d="M7 1L1 7M7 4L4 7"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </>
        )}
      </div>
    </>
  );
}
