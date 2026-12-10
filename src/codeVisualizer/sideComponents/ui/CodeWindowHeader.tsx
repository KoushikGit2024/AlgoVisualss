import React from "react";
import { Info, Check, Share2, ChevronLeft, ChevronUp } from "lucide-react";
import { cn } from "../../../lib/utils";

interface CodeWindowHeaderProps {
  langArray: string[];
  lang: string;
  setLang: (lang: string) => void;
  hasViewedConventions: boolean;
  handleShowInfo: () => void;
  isEditor: boolean;
  isAlgorithms: boolean;
  handleShareCode: () => void;
  shareCopied: boolean;
  onCollapseEditor: () => void;
}

export const CodeWindowHeader: React.FC<CodeWindowHeaderProps> = ({
  langArray,
  lang,
  setLang,
  hasViewedConventions,
  handleShowInfo,
  isEditor,
  isAlgorithms,
  handleShareCode,
  shareCopied,
  onCollapseEditor,
}) => (
  <div className="flex items-center justify-between h-9 px-2 lg:px-3 bg-surface-2 border-b border-border shrink-0">
    <div className="flex items-center gap-0.5 bg-surface rounded-md p-0.5 border border-border shadow-sm max-w-[40%] lg:max-w-1/2 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
      {langArray.map((item, index) => (
        <button
          key={index}
          onClick={() => setLang(item)}
          title={`Select ${item} language`}
          aria-label={`Select ${item} language`}
          className={cn(
            `px-2.5 py-0.5 text-[11px] font-mono font-medium rounded-sm transition-all duration-200 cursor-pointer ${
              lang === item
                ? "nav-pill-active shadow-sm"
                : "text-muted hover:text-text hover:bg-surface-2"
            }`,
          )}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
    <div className="flex items-center gap-2">
      <div className="relative flex items-center justify-center">
        {!hasViewedConventions && (
          <span className="absolute inset-0 rounded-sm border-2 border-amber-500 animate-ping opacity-75 pointer-events-none"></span>
        )}
        <button
          onClick={handleShowInfo}
          aria-label="Visualizer Naming Conventions"
          className={cn(
            `p-1 rounded-sm transition-colors relative z-10 ${
              !hasViewedConventions
                ? "text-amber-500 bg-amber-500/10 hover:bg-amber-500/20"
                : "text-accent hover:bg-surface-3"
            }`,
          )}
          title="Visualizer Naming Conventions"
        >
          <Info size={14} />
        </button>
      </div>
      {(isEditor || isAlgorithms) && (
        <button
          onClick={handleShareCode}
          className={cn(
            "flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider transition-colors",
            shareCopied
              ? "bg-emerald-500/10 text-emerald-500"
              : "bg-surface-3 text-muted hover:text-text",
          )}
          title={isAlgorithms ? "Share your custom algorithm mod" : "Copy Shareable Link"}
        >
          {shareCopied ? <Check size={12} /> : <Share2 size={12} />}
          {shareCopied ? "Copied" : "Share"}
        </button>
      )}
      <span className="text-[10px] font-semibold text-muted uppercase tracking-wider ml-1">
        Editor
      </span>
      <button
        onClick={onCollapseEditor}
        aria-label="Collapse Editor"
        className="p-1 hover:bg-surface-3 rounded text-muted transition-colors ml-1"
        title="Collapse Editor"
      >
        <ChevronLeft size={14} className="hidden lg:block" />
        <ChevronUp size={14} className="lg:hidden" />
      </button>
    </div>
  </div>
);
