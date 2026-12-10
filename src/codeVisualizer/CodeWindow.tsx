import { safeGetItem, safeSetItem } from "../lib/safeStorage";
import { CodeWindowHeader } from "./sideComponents/ui/CodeWindowHeader";
import {
  SnippetConfirmModal,
  type SnippetModalState,
} from "./sideComponents/ui/SnippetConfirmModal";
import { useEffect, useState, useRef } from "react";
import CodeEditor from "./sideComponents/CodeEditor";
import { useSnippets } from "./hooks/useSnippets";
import { NavigationBlocker } from "../components/NavigationBlocker";
import VisualGround from "./sideComponents/VisualGround";
import {
  Info,
  X,
  ChevronRight,
  Code,
  MonitorPlay,
  Save,
  FilePlus,
  RotateCcw,
  Edit2,
  ChevronDown,
  Check,
  Trash2,
  Columns2,
} from "lucide-react";
import VisualizerNamingConventions from "./namingConventions/VisualizerNamingConventions";
// import { ALGODATA } from '../Pages/algorithms/data/categories/AlgoData';
import { cn } from "../lib/utils";
import { useSearchParams } from "react-router-dom";
import { buildShareUrl, encodeCodeForUrl } from "../lib/codeUrlCodec";

const CodeWindow = ({ codeObject }: { codeObject: Record<string, string> }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlLang = searchParams.get("lang");

  // Initialize with URL lang if valid, otherwise fallback to "c++" (or first available)
  const initialLang =
    urlLang && codeObject[urlLang]
      ? urlLang
      : codeObject["c++"]
        ? "c++"
        : Object.keys(codeObject)[0];

  const [lang, setLang] = useState<string>(initialLang);
  const [highlightLine, setHighlightLine] = useState<number>(1);

  // Sync language selection to URL
  useEffect(() => {
    if (lang !== searchParams.get("lang")) {
      setSearchParams(
        (prev) => {
          prev.set("lang", lang);
          return prev;
        },
        { replace: true },
      );
    }
  }, [lang, searchParams, setSearchParams]);

  const {
    isEditor,
    isAlgorithms,
    snippets,
    activeSnippetId,
    activeCode,
    hasUnsavedChanges,
    updateCode,
    saveSnippet,
    createSnippet,
    deleteSnippet,
    switchSnippet,
    renameSnippet,
    restoreOriginalAlgoCode,
  } = useSnippets(codeObject[initialLang] || "");

  const [editingTitleId, setEditingTitleId] = useState<string | null>(null);
  const [editingTitleValue, setEditingTitleValue] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [snippetModal, setSnippetModal] = useState<SnippetModalState>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleTitleSubmit = (id: string) => {
    if (editingTitleValue.trim()) {
      renameSnippet(id, editingTitleValue);
    }
    setEditingTitleId(null);
  };

  const [splitOffset, setSplitOffset] = useState<number>(35);
  const [ghostOffset, setGhostOffset] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [isEditorCollapsed, setIsEditorCollapsed] = useState(false);
  const [isVisualizerCollapsed, setIsVisualizerCollapsed] = useState(false);
  const [hasViewedConventions, setHasViewedConventions] = useState(() => {
    return safeGetItem("hasViewedConventions") === "true";
  });
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
    return window.matchMedia("(max-width: 1023px)").matches;
  });
  const [mobilePaneMode, setMobilePaneMode] = useState<"code" | "split" | "visualizer">(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      return isAlgorithms ? "visualizer" : "code";
    }
    return "split";
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(max-width: 1023px)");
    const onChange = (e: MediaQueryListEvent) => setIsSmallScreen(e.matches);
    setIsSmallScreen(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  const [shareCopied, setShareCopied] = useState(false);
  const shareTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (shareTimerRef.current !== null) clearTimeout(shareTimerRef.current);
    };
  }, []);

  const handleShareCode = async () => {
    let shareUrl: string;
    if (isAlgorithms && !hasUnsavedChanges) {
      shareUrl = buildShareUrl(window.location.href, null);
    } else {
      const encoded = await encodeCodeForUrl(activeCode);
      shareUrl = buildShareUrl(window.location.href, encoded);
    }
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setShareCopied(true);
    if (shareTimerRef.current !== null) clearTimeout(shareTimerRef.current);
    shareTimerRef.current = setTimeout(() => setShareCopied(false), 2000);
  };

  const handleShowInfo = () => {
    setShowInfo(true);
    if (!hasViewedConventions) {
      safeSetItem("hasViewedConventions", "true");
      setHasViewedConventions(true);
    }
  };
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const isDesktop = window.innerWidth >= 1024;

      let newPercentage;
      if (isDesktop) {
        newPercentage = ((e.clientX - rect.left) / rect.width) * 100;
      } else {
        newPercentage = ((e.clientY - rect.top) / rect.height) * 100;
      }

      const minMargin = isDesktop ? 20 : 10;
      const maxMargin = isDesktop ? 80 : 90;
      const collapseMin = isDesktop ? 10 : 5;
      const collapseMax = isDesktop ? 90 : 95;

      if (newPercentage < collapseMin) {
        setIsEditorCollapsed(true);
        setIsDragging(false);
        setGhostOffset(null);
      } else if (newPercentage > collapseMax) {
        setIsVisualizerCollapsed(true);
        setIsDragging(false);
        setGhostOffset(null);
      } else {
        if (newPercentage < minMargin) newPercentage = minMargin;
        if (newPercentage > maxMargin) newPercentage = maxMargin;
        setGhostOffset(newPercentage);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setGhostOffset((prevGhost) => {
        if (prevGhost !== null) setSplitOffset(prevGhost);
        return null;
      });
    };

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.body.style.userSelect = "none";
    } else {
      document.body.style.userSelect = "";
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const langArray: string[] = Object.keys(codeObject);

  return (
    <>
      <NavigationBlocker when={isEditor && hasUnsavedChanges} onConfirm={() => {}} />
      <SnippetConfirmModal
        modal={snippetModal}
        onClose={() => setSnippetModal(null)}
        onConfirmDelete={(id) => {
          deleteSnippet(id);
          setSnippetModal(null);
        }}
        onDiscardAndProceed={() => {
          if (snippetModal?.kind === "unsaved-new") {
            createSnippet(false);
          } else if (snippetModal?.kind === "unsaved-switch") {
            switchSnippet(snippetModal.targetId, false);
          }
          setSnippetModal(null);
        }}
        onSaveAndProceed={() => {
          if (snippetModal?.kind === "unsaved-new") {
            createSnippet(true);
          } else if (snippetModal?.kind === "unsaved-switch") {
            switchSnippet(snippetModal.targetId, true);
          }
          setSnippetModal(null);
        }}
      />
      <div
        ref={containerRef}
        className="relative flex flex-col lg:flex-row items-stretch w-full h-full p-1 bg-bg text-text overflow-hidden min-h-0"
      >
        {/* Mobile / Tablet View Switcher (< 1024px) */}
        {isSmallScreen && lang === "c++" && (
          <div
            role="tablist"
            aria-label="Workspace layout"
            className="lg:hidden w-full grid grid-cols-3 gap-1 bg-surface-2 border border-border rounded-sm p-1 mb-1 shrink-0 z-20"
          >
            {(
              [
                { id: "code", label: "Code", icon: Code },
                { id: "split", label: "Split", icon: Columns2 },
                { id: "visualizer", label: "Visualizer", icon: MonitorPlay },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = mobilePaneMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setMobilePaneMode(opt.id);
                    if (opt.id === "code") setIsEditorCollapsed(false);
                    if (opt.id === "visualizer") setIsVisualizerCollapsed(false);
                    if (opt.id === "split") {
                      setIsEditorCollapsed(false);
                      setIsVisualizerCollapsed(false);
                    }
                  }}
                  className={cn(
                    "flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-sm text-[11px] font-bold transition-colors cursor-pointer",
                    active
                      ? "bg-accent text-white shadow-sm"
                      : "bg-bg/70 text-muted hover:text-text border border-border/60",
                  )}
                >
                  <Icon size={12} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* ─── Left Pane: Code Editor ────────────────────────────────────────── */}
        {!isSmallScreen && isEditorCollapsed ? (
          <div
            className="flex flex-row lg:flex-col items-center justify-center py-3 lg:py-4 px-4 lg:px-2 glass rounded-lg border border-border shrink-0 cursor-pointer hover:bg-surface-2 transition-colors z-10"
            onClick={() => setIsEditorCollapsed(false)}
            title="Expand Editor"
          >
            <Code size={16} className="text-muted mr-3 lg:mr-0 lg:mb-4 shrink-0" />
            <span className="text-[10px] font-semibold text-muted uppercase tracking-widest lg:hidden">
              Code Editor
            </span>
            <span
              className="hidden lg:block text-[10px] font-semibold text-muted uppercase tracking-widest"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              Code Editor
            </span>
          </div>
        ) : (
          <div
            style={{
              flex:
                lang === "c++"
                  ? isSmallScreen
                    ? mobilePaneMode === "code"
                      ? "1 1 0%"
                      : `${splitOffset} 1 0%`
                    : isVisualizerCollapsed
                      ? "1 1 0%"
                      : `${splitOffset} 1 0%`
                  : "1 1 0%",
            }}
            className={cn(
              "flex flex-col glass !rounded-sm overflow-hidden shadow-lg border border-border min-h-0 min-w-0 h-full max-h-full transition-all duration-300",
              isSmallScreen && lang === "c++" && mobilePaneMode === "visualizer" && "hidden",
            )}
          >
            <CodeWindowHeader
              langArray={langArray}
              lang={lang}
              setLang={setLang}
              hasViewedConventions={hasViewedConventions}
              handleShowInfo={handleShowInfo}
              isEditor={isEditor}
              isAlgorithms={isAlgorithms}
              handleShareCode={handleShareCode}
              shareCopied={shareCopied}
              onCollapseEditor={() => setIsEditorCollapsed(true)}
            />

            <div className="flex-1 w-full relative min-h-0 min-w-0">
              <CodeEditor
                code={activeCode}
                lang={lang}
                highlightLine={highlightLine}
                setCode={updateCode}
              />
            </div>

            {/* Bottom Toolbar: Snippets and Actions */}
            <div className="bg-surface-2 border-t border-border px-2 lg:px-3 py-1 lg:py-2 flex items-center justify-between z-20 w-full shrink-0 min-h-10">
              {isEditor && lang === "c++" ? (
                <div className="flex items-center gap-2">
                  <div className="relative" ref={dropdownRef}>
                    {editingTitleId === activeSnippetId ? (
                      <input
                        type="text"
                        autoFocus
                        value={editingTitleValue}
                        onChange={(e) => setEditingTitleValue(e.target.value)}
                        onBlur={() => handleTitleSubmit(activeSnippetId!)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleTitleSubmit(activeSnippetId!);
                          if (e.key === "Escape") setEditingTitleId(null);
                        }}
                        className="bg-surface text-text text-sm rounded-md border border-accent px-3 py-1 outline-none w-40 font-medium shadow-sm"
                      />
                    ) : (
                      <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        onDoubleClick={(e) => {
                          e.stopPropagation();
                          const snippet = snippets.find((s) => s.id === activeSnippetId);
                          if (snippet) {
                            setEditingTitleId(snippet.id);
                            setEditingTitleValue(snippet.title);
                            setIsDropdownOpen(false);
                          }
                        }}
                        title="Select Snippet"
                        aria-label="Select Snippet"
                        className="flex items-center justify-between w-40 bg-surface hover:bg-surface-3 text-text text-sm rounded-md border border-border px-3 py-1 transition-colors focus:outline-none shadow-sm"
                      >
                        <span className="truncate font-medium">
                          {snippets.find((s) => s.id === activeSnippetId)?.title ||
                            "Select Snippet"}
                          {hasUnsavedChanges && <span className="text-accent ml-1">*</span>}
                        </span>
                        <ChevronDown
                          size={14}
                          className={cn(
                            "text-muted transition-transform duration-200",
                            isDropdownOpen && "rotate-180",
                          )}
                        />
                      </button>
                    )}

                    {isDropdownOpen && !editingTitleId && (
                      <div className="absolute bottom-full left-0 mb-1 w-48 bg-surface border border-border rounded-md shadow-xl z-50 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        {snippets.map((s) => (
                          <button
                            key={s.id}
                            onClick={() => {
                              setIsDropdownOpen(false);
                              if (s.id === activeSnippetId) return;
                              if (hasUnsavedChanges) {
                                const currentTitle =
                                  snippets.find((item) => item.id === activeSnippetId)?.title ||
                                  "Current Snippet";
                                setSnippetModal({
                                  kind: "unsaved-switch",
                                  currentTitle,
                                  targetId: s.id,
                                  targetTitle: s.title,
                                });
                              } else {
                                switchSnippet(s.id);
                              }
                            }}
                            className="w-full text-left px-3 py-2 text-sm hover:bg-surface-2 text-text transition-colors flex items-center justify-between group"
                          >
                            <span className="truncate pr-2">
                              {s.title}
                              {activeSnippetId === s.id && hasUnsavedChanges && (
                                <span className="text-accent ml-1">*</span>
                              )}
                            </span>
                            {activeSnippetId === s.id && (
                              <Check size={14} className="text-accent shrink-0" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1 border-l border-border/50 pl-2 ml-1">
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        if (hasUnsavedChanges) {
                          const currentTitle =
                            snippets.find((item) => item.id === activeSnippetId)?.title ||
                            "Current Snippet";
                          setSnippetModal({ kind: "unsaved-new", currentTitle });
                        } else {
                          createSnippet();
                        }
                      }}
                      aria-label="New Snippet"
                      className="p-1.5 hover:bg-surface-3 rounded-md text-muted hover:text-text transition-colors"
                      title="New Snippet"
                    >
                      <FilePlus size={14} />
                    </button>
                    {editingTitleId !== activeSnippetId && (
                      <button
                        onClick={() => {
                          const snippet = snippets.find((s) => s.id === activeSnippetId);
                          if (snippet) {
                            setEditingTitleId(snippet.id);
                            setEditingTitleValue(snippet.title);
                            setIsDropdownOpen(false);
                          }
                        }}
                        aria-label="Rename Snippet"
                        className="p-1.5 hover:bg-surface-3 rounded-md text-muted hover:text-text transition-colors"
                        title="Rename Snippet"
                      >
                        <Edit2 size={14} />
                      </button>
                    )}
                    {snippets.length > 1 && (
                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          if (!activeSnippetId) return;
                          const current = snippets.find((item) => item.id === activeSnippetId);
                          setSnippetModal({
                            kind: "delete",
                            snippetId: activeSnippetId,
                            snippetTitle: current?.title || "Current Snippet",
                          });
                        }}
                        aria-label="Delete Current Snippet"
                        className="p-1.5 hover:bg-red-500/10 hover:text-red-500 rounded-md text-muted transition-colors"
                        title="Delete Current Snippet"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div />
              )}

              <div className="flex items-center gap-2">
                {isEditor && (
                  <button
                    onClick={() => saveSnippet()}
                    disabled={!hasUnsavedChanges}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
                      hasUnsavedChanges
                        ? "bg-accent text-white hover:bg-accent-2 shadow-sm cursor-pointer"
                        : "bg-surface-3 text-muted cursor-not-allowed opacity-50",
                    )}
                    title="Save Snippet"
                  >
                    <Save size={14} />
                    <span>Save</span>
                  </button>
                )}
                {isAlgorithms && hasUnsavedChanges && (
                  <button
                    onClick={restoreOriginalAlgoCode}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-orange-500/10 text-orange-500 hover:bg-orange-500/20 transition-colors cursor-pointer"
                    title="Restore Original Source Code"
                  >
                    <RotateCcw size={14} />
                    <span>Restore</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
        {/* ─── Expandable/Resizable Divider ──────────────────────────────────── */}
        {lang === "c++" &&
          !isEditorCollapsed &&
          !isVisualizerCollapsed &&
          (!isSmallScreen || mobilePaneMode === "split") && (
            <div
              onMouseDown={() => {
                setIsDragging(true);
                setGhostOffset(splitOffset);
              }}
              className="flex items-center justify-center p-px lg:p-0 lg:w-3 shrink-0 cursor-row-resize lg:cursor-col-resize group z-10"
            >
              <div
                className={cn(`
            w-12 h-1 lg:w-1 lg:h-12 rounded-full transition-colors duration-200
            ${isDragging ? "bg-accent" : "bg-border group-hover:bg-accent-2"}
          `)}
              />
            </div>
          )}

        {/* ─── Right Pane: Visual Ground ─────────────────────────────────────── */}
        {!isSmallScreen && isVisualizerCollapsed ? (
          <div
            className="flex flex-row lg:flex-col items-center justify-center py-3 lg:py-4 px-4 lg:px-2 glass rounded-lg border border-border shrink-0 cursor-pointer hover:bg-surface-2 transition-colors z-10"
            onClick={() => setIsVisualizerCollapsed(false)}
            title="Expand Visualizer"
          >
            <MonitorPlay size={16} className="text-muted mr-3 lg:mr-0 lg:mb-4 shrink-0" />
            <span className="text-[10px] font-semibold text-muted uppercase tracking-widest lg:hidden">
              Visual Output
            </span>
            <span
              className="hidden lg:block text-[10px] font-semibold text-muted uppercase tracking-widest"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              Visual Output
            </span>
          </div>
        ) : (
          <div
            style={
              lang === "c++"
                ? {
                    flex: isSmallScreen
                      ? mobilePaneMode === "visualizer"
                        ? "1 1 0%"
                        : `${100 - splitOffset} 1 0%`
                      : isEditorCollapsed
                        ? "1 1 0%"
                        : `${100 - splitOffset} 1 0%`,
                    position: "relative",
                  }
                : {
                    position: "absolute",
                    bottom: "0.75rem",
                    right: "0.75rem",
                    zIndex: 20,
                  }
            }
            className={cn(
              `flex flex-col overflow-hidden glass !rounded-sm shadow-lg border border-border transition-all duration-300 ${
                lang === "c++"
                  ? "min-h-0 min-w-0 h-full max-h-full"
                  : "w-[calc(100vw-1rem)] sm:w-[320px] max-w-1/2 bg-surface/90 backdrop-blur-md"
              }`,
              isSmallScreen && lang === "c++" && mobilePaneMode === "code" && "hidden",
            )}
          >
            <div className="h-9 px-2 lg:px-3 bg-surface-2 border-b border-border flex items-center justify-between shrink-0">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsVisualizerCollapsed(true)}
                  aria-label="Collapse Visualizer"
                  className="p-1 hover:bg-surface-3 rounded text-muted transition-colors"
                  title="Collapse Visualizer"
                >
                  <ChevronRight size={14} className="hidden lg:block" />
                  <ChevronDown size={14} className="lg:hidden" />
                </button>
                <span className="text-[9px] sm:text-[10px] font-semibold text-muted uppercase tracking-wider font-display">
                  Visualizer Output
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[9px] sm:text-[10px] text-muted font-mono">
                  {lang === "c++" ? "Active" : "Inactive"}
                </span>

                <div
                  className={cn(
                    `w-2 h-2 rounded-full aspect-square shadow-sm ${
                      lang === "c++" ? "bg-success animate-pulse" : "bg-red-400"
                    }`,
                  )}
                />
              </div>
            </div>

            <div className="flex-1 relative bg-surface overflow-hidden flex flex-col min-h-0 min-w-0 p-1">
              <VisualGround code={activeCode} lang={lang} setHighlightLine={setHighlightLine} />
            </div>
          </div>
        )}
        {/* ─── Naming Conventions Modal ──────────────────────────────────────── */}
        {showInfo && (
          <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-surface border border-border rounded-lg shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2 shrink-0">
                <h2 className="text-sm font-bold text-text flex items-center gap-2">
                  <Info size={16} className="text-accent" /> Visualizer Naming Conventions
                </h2>
                <button
                  onClick={() => setShowInfo(false)}
                  title="Close"
                  aria-label="Close information modal"
                  className="p-1 hover:bg-surface-3 rounded text-muted hover:text-text transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 md:p-6 styled-scrollbar bg-bg">
                <VisualizerNamingConventions />
              </div>
            </div>
          </div>
        )}

        {/* ─── Ghost Drag Indicator (The "Feature") ────────────────────────── */}
        {isDragging && ghostOffset !== null && (
          <div
            className="absolute z-50 pointer-events-none transition-none shadow-[0_0_15px_rgba(var(--accent-rgb),0.6)] rounded-full bg-accent"
            style={{
              ...(window.innerWidth >= 1024
                ? {
                    left: `${ghostOffset}%`,
                    top: "10px",
                    bottom: "10px",
                    width: "3px",
                    transform: "translateX(-50%)",
                  }
                : {
                    top: `${ghostOffset}%`,
                    left: "10px",
                    right: "10px",
                    height: "3px",
                    transform: "translateY(-50%)",
                  }),
            }}
          />
        )}
      </div>
    </>
  );
};

export default CodeWindow;
