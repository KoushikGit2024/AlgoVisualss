import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, Trash2, Save, X } from "lucide-react";

export type SnippetModalState =
  | { kind: "delete"; snippetId: string; snippetTitle: string }
  | { kind: "unsaved-new"; currentTitle: string }
  | { kind: "unsaved-switch"; currentTitle: string; targetId: string; targetTitle: string }
  | null;

interface SnippetConfirmModalProps {
  modal: SnippetModalState;
  onClose: () => void;
  onConfirmDelete: (snippetId: string) => void;
  onDiscardAndProceed: () => void;
  onSaveAndProceed: () => void;
}

export const SnippetConfirmModal: React.FC<SnippetConfirmModalProps> = ({
  modal,
  onClose,
  onConfirmDelete,
  onDiscardAndProceed,
  onSaveAndProceed,
}) => {
  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modal, onClose]);

  if (!modal || typeof document === "undefined") return null;

  const isDelete = modal.kind === "delete";

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 backdrop-blur-[1px] p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="snippet-modal-title"
        className={`w-full max-w-md rounded-sm border border-border border-l-[3px] bg-surface shadow-2xl overflow-hidden ${
          isDelete ? "border-l-failure" : "border-l-amber-500"
        }`}
      >
        <div className="bg-surface-2 border-b border-border px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            {isDelete ? (
              <Trash2 size={14} className="text-failure shrink-0" />
            ) : (
              <AlertTriangle size={14} className="text-amber-500 shrink-0" />
            )}
            <h3 id="snippet-modal-title" className="text-xs font-bold text-text truncate">
              {isDelete ? "Delete Snippet" : "Unsaved Changes"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="text-muted hover:text-text p-0.5 rounded-sm cursor-pointer"
          >
            <X size={13} />
          </button>
        </div>

        <div className="p-3 bg-bg flex flex-col gap-3">
          {isDelete ? (
            <p className="text-xs text-text leading-relaxed">
              Delete <span className="font-mono font-bold text-accent">"{modal.snippetTitle}"</span>
              ? This action cannot be undone.
            </p>
          ) : modal.kind === "unsaved-new" ? (
            <p className="text-xs text-text leading-relaxed">
              <span className="font-mono font-bold text-accent">"{modal.currentTitle}"</span> has
              unsaved changes. Save them before creating a new snippet?
            </p>
          ) : (
            <p className="text-xs text-text leading-relaxed">
              <span className="font-mono font-bold text-accent">"{modal.currentTitle}"</span> has
              unsaved changes. Save them before switching to{" "}
              <span className="font-mono font-bold text-text">"{modal.targetTitle}"</span>?
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="h-7 px-2.5 inline-flex items-center justify-center bg-surface border border-border hover:bg-surface-2 text-muted hover:text-text text-[11px] font-medium rounded-sm transition-colors cursor-pointer"
            >
              Cancel
            </button>

            {isDelete ? (
              <button
                type="button"
                onClick={() => onConfirmDelete(modal.snippetId)}
                className="h-7 px-3 inline-flex items-center justify-center gap-1 bg-failure hover:opacity-90 text-white text-[11px] font-bold rounded-sm shadow-sm transition-opacity cursor-pointer"
              >
                <Trash2 size={11} />
                <span>Delete</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onDiscardAndProceed}
                  className="h-7 px-2.5 inline-flex items-center justify-center bg-surface border border-failure/40 text-failure hover:bg-failure/10 text-[11px] font-semibold rounded-sm transition-colors cursor-pointer"
                >
                  Discard
                </button>
                <button
                  type="button"
                  onClick={onSaveAndProceed}
                  className="h-7 px-3 inline-flex items-center justify-center gap-1 bg-accent hover:bg-accent-2 text-white text-[11px] font-bold rounded-sm shadow-sm transition-colors cursor-pointer"
                >
                  <Save size={11} />
                  <span>Save &amp; Continue</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
