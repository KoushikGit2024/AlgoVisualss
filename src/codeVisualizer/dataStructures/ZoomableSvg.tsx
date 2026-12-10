import React, { useState, useRef, useCallback, useEffect } from "react";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

interface ZoomableSvgProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
}

const MIN_SCALE = 0.2;
const MAX_SCALE = 4.0;
const ZOOM_FACTOR = 1.2;
const FIT_PADDING = 20;
const PAN_KEEP_VISIBLE = 48;

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

/**
 * Precision pan-and-zoom viewport for SVG/canvas visualizers (Graph, Tree, TrieTree, RecursionTree).
 * Features:
 * - True Fit-to-View auto-scaling & 1-click Reset/Fit (or double-click canvas)
 * - Smooth multiplicative zoom (20%–400%) anchored around cursor on Ctrl/Cmd+wheel or pinch
 * - Dynamic pan bounds clamping so diagrams can never drift off-screen
 * - Ultra-compact bottom-right micro-controls that never cover nodes or waste space
 */
export function ZoomableSvg({
  children,
  className = "",
  label = "Interactive diagram",
}: ZoomableSvgProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);

  const scaleRef = useRef(1);
  const offsetRef = useRef({ x: 0, y: 0 });
  const userInteractedRef = useRef(false);
  const panStartRef = useRef({ x: 0, y: 0, ox: 0, oy: 0 });

  scaleRef.current = scale;
  offsetRef.current = offset;

  const measureSizes = useCallback(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return null;

    const cw = container.clientWidth;
    const ch = container.clientHeight;
    if (cw <= 0 || ch <= 0) return null;

    // Measure natural un-transformed content dimensions
    const firstChild = content.firstElementChild as HTMLElement | SVGElement | null;
    let contentW = content.scrollWidth;
    let contentH = content.scrollHeight;

    if (firstChild) {
      if (firstChild instanceof HTMLElement) {
        contentW = Math.max(firstChild.offsetWidth, firstChild.scrollWidth, contentW);
        contentH = Math.max(firstChild.offsetHeight, firstChild.scrollHeight, contentH);
      } else if (firstChild instanceof SVGSVGElement) {
        const vb = firstChild.viewBox?.baseVal;
        if (vb && vb.width > 0 && vb.height > 0) {
          contentW = vb.width;
          contentH = vb.height;
        }
      }
    }

    return {
      cw,
      ch,
      contentW: Math.max(1, contentW),
      contentH: Math.max(1, contentH),
    };
  }, []);

  const clampOffset = useCallback(
    (nextX: number, nextY: number, nextScale: number) => {
      const m = measureSizes();
      if (!m) return { x: nextX, y: nextY };
      const scaledW = m.contentW * nextScale;
      const scaledH = m.contentH * nextScale;
      const maxX = Math.max(0, (scaledW + m.cw) / 2 - PAN_KEEP_VISIBLE);
      const maxY = Math.max(0, (scaledH + m.ch) / 2 - PAN_KEEP_VISIBLE);
      return {
        x: clamp(nextX, -maxX, maxX),
        y: clamp(nextY, -maxY, maxY),
      };
    },
    [measureSizes],
  );

  const computeFitScale = useCallback(() => {
    const m = measureSizes();
    if (!m) return 1;
    const availW = Math.max(40, m.cw - FIT_PADDING);
    const availH = Math.max(40, m.ch - FIT_PADDING);
    const rawFit = Math.min(availW / m.contentW, availH / m.contentH);
    // Shrink oversized diagrams cleanly to fit; don't artificially blow up small diagrams beyond 100%
    return clamp(Number(Math.min(1, rawFit).toFixed(3)), MIN_SCALE, MAX_SCALE);
  }, [measureSizes]);

  const fitToView = useCallback(() => {
    userInteractedRef.current = false;
    const nextScale = computeFitScale();
    setScale(nextScale);
    setOffset({ x: 0, y: 0 });
  }, [computeFitScale]);

  const applyZoom = useCallback(
    (nextScaleRaw: number, anchorClientX?: number, anchorClientY?: number) => {
      userInteractedRef.current = true;
      const prevScale = scaleRef.current;
      const nextScale = clamp(Number(nextScaleRaw.toFixed(3)), MIN_SCALE, MAX_SCALE);
      if (Math.abs(nextScale - prevScale) < 0.0005) return;

      let nextX = offsetRef.current.x;
      let nextY = offsetRef.current.y;

      if (anchorClientX !== undefined && anchorClientY !== undefined && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const cx = anchorClientX - (rect.left + rect.width / 2);
        const cy = anchorClientY - (rect.top + rect.height / 2);
        const ratio = nextScale / prevScale;
        nextX = cx - (cx - nextX) * ratio;
        nextY = cy - (cy - nextY) * ratio;
      } else {
        const ratio = nextScale / prevScale;
        nextX = nextX * ratio;
        nextY = nextY * ratio;
      }

      const clamped = clampOffset(nextX, nextY, nextScale);
      setScale(nextScale);
      setOffset(clamped);
    },
    [clampOffset],
  );

  // Auto-fit on initial mount & whenever container/content resizes (until user manually zooms/pans)
  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    const handleResize = () => {
      if (!userInteractedRef.current) {
        const nextScale = computeFitScale();
        setScale(nextScale);
        setOffset({ x: 0, y: 0 });
      } else {
        setOffset((prev) => clampOffset(prev.x, prev.y, scaleRef.current));
      }
    };

    const rafId = requestAnimationFrame(handleResize);
    if (typeof ResizeObserver === "undefined") {
      return () => cancelAnimationFrame(rafId);
    }

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);
    ro.observe(content);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [computeFitScale, clampOffset]);

  // Non-passive wheel listener for smooth cursor-anchored Ctrl/Cmd+wheel & trackpad pinch zoom
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      // Smooth exponential zoom proportional to wheel/pinch delta
      const intensity = Math.min(Math.abs(e.deltaY), 120);
      const factor = Math.exp((e.deltaY < 0 ? 1 : -1) * intensity * 0.0045);
      applyZoom(scaleRef.current * factor, e.clientX, e.clientY);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [applyZoom]);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsPanning(true);
    panStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: offsetRef.current.x,
      oy: offsetRef.current.y,
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isPanning) return;
      userInteractedRef.current = true;
      const rawX = panStartRef.current.ox + (e.clientX - panStartRef.current.x);
      const rawY = panStartRef.current.oy + (e.clientY - panStartRef.current.y);
      setOffset(clampOffset(rawX, rawY, scaleRef.current));
    },
    [isPanning, clampOffset],
  );

  const stopPan = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsPanning(false);
  }, []);

  const atMin = scale <= MIN_SCALE + 0.001;
  const atMax = scale >= MAX_SCALE - 0.001;

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={label}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={stopPan}
      onPointerCancel={stopPan}
      onDoubleClick={fitToView}
      className={`relative w-full h-full overflow-hidden select-none touch-none ${
        isPanning ? "cursor-grabbing" : "cursor-grab"
      } ${className}`}
    >
      {/* Ultra-compact bottom-right micro-controls (faded when idle, zero layout footprint) */}
      <div
        data-export-ignore="true"
        className="absolute bottom-1.5 right-1.5 z-30 flex items-center h-6 rounded-sm bg-surface/85 backdrop-blur-sm border border-border/80 shadow-sm opacity-60 hover:opacity-100 focus-within:opacity-100 transition-opacity"
        onPointerDown={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          disabled={atMin}
          onClick={() => applyZoom(scaleRef.current / ZOOM_FACTOR)}
          title="Zoom out"
          aria-label="Zoom out"
          className="h-full px-1.5 inline-flex items-center justify-center text-muted hover:text-text hover:bg-surface-2 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer rounded-l-sm"
        >
          <ZoomOut size={11} />
        </button>
        <button
          type="button"
          onClick={fitToView}
          title="Fit diagram to view (or double-click canvas)"
          aria-label="Fit diagram to view"
          className="h-full px-1.5 text-[10px] font-mono text-muted hover:text-text hover:bg-surface-2 border-x border-border/60 min-w-[38px] text-center transition-colors cursor-pointer"
        >
          {Math.round(scale * 100)}%
        </button>
        <button
          type="button"
          disabled={atMax}
          onClick={() => applyZoom(scaleRef.current * ZOOM_FACTOR)}
          title="Zoom in"
          aria-label="Zoom in"
          className="h-full px-1.5 inline-flex items-center justify-center text-muted hover:text-text hover:bg-surface-2 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ZoomIn size={11} />
        </button>
        <button
          type="button"
          onClick={fitToView}
          title="Reset & Fit to view"
          aria-label="Reset zoom and pan"
          className="h-full px-1.5 inline-flex items-center justify-center text-accent hover:bg-surface-2 border-l border-border/60 transition-colors cursor-pointer rounded-r-sm"
        >
          <Maximize2 size={10} />
        </button>
      </div>

      {/* Centered transform viewport */}
      <div className="w-full h-full flex items-center justify-center">
        <div
          ref={contentRef}
          data-zoom-content="true"
          className="inline-flex items-center justify-center shrink-0 origin-center"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            transition: isPanning ? "none" : "transform 75ms ease-out",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
