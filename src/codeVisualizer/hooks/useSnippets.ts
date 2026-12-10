import { safeGetItem, safeSetItem, safeRemoveItem } from "../../lib/safeStorage";
import { useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import {
  decodeCodeFromUrl,
  extractSharedCodeParam,
  stripSharedCodeFromUrl,
} from "../../lib/codeUrlCodec";

export interface CodeSnippet {
  id: string;
  title: string;
  code: string;
  lastModified: number;
  lastVisited?: number;
}

export function useSnippets(initialCode: string) {
  const location = useLocation();
  const isEditor = location.pathname.startsWith("/editor");
  const isAlgorithms = location.pathname.startsWith("/algorithms");
  const algoId = isAlgorithms ? location.pathname : null;

  const [snippets, setSnippets] = useState<CodeSnippet[]>([]);
  const [activeSnippetId, setActiveSnippetId] = useState<string | null>(null);
  const [activeCode, setActiveCode] = useState(initialCode);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Load from local storage and shared URL (#code=... or legacy ?code=...)
  useEffect(() => {
    let cancelled = false;

    const loadInitial = async () => {
      const sharedParam = extractSharedCodeParam(window.location);
      const hasSharedCode = sharedParam !== null;
      let decodedCode: string | null = null;

      if (sharedParam) {
        try {
          decodedCode = await decodeCodeFromUrl(sharedParam.raw);
        } catch (e) {
          console.error("Failed to decode shared code", e);
        }
      }

      if (cancelled) return;

      const cleanUrl = () => {
        window.history.replaceState({}, "", stripSharedCodeFromUrl(window.location.href));
      };

      if (isEditor) {
        try {
          const stored = safeGetItem("editor-snippets");
          if (stored) {
            const parsed: CodeSnippet[] = JSON.parse(stored);
            if (parsed.length > 0) {
              if (hasSharedCode && decodedCode) {
                const sharedSnippet: CodeSnippet = {
                  id: Date.now().toString(),
                  title: "Shared Code",
                  code: decodedCode,
                  lastModified: Date.now(),
                  lastVisited: Date.now(),
                };
                const updatedSnippets = [...parsed, sharedSnippet];
                setSnippets(updatedSnippets);
                setActiveSnippetId(sharedSnippet.id);
                setActiveCode(decodedCode);
                safeSetItem("editor-snippets", JSON.stringify(updatedSnippets));
                cleanUrl();
                return;
              }

              setSnippets(parsed);
              const sorted = [...parsed].sort(
                (a, b) =>
                  (b.lastVisited || b.lastModified || 0) - (a.lastVisited || a.lastModified || 0),
              );
              setActiveSnippetId(sorted[0].id);
              setActiveCode(sorted[0].code);
              return;
            }
          }
        } catch (e) {
          console.error("Failed to parse snippets", e);
        }

        const legacyCode = safeGetItem("editor-code");
        const codeToUse = hasSharedCode && decodedCode ? decodedCode : legacyCode || initialCode;

        const defaultSnippet: CodeSnippet = {
          id: Date.now().toString(),
          title: hasSharedCode && decodedCode ? "Shared Code" : "Untitled-1",
          code: codeToUse,
          lastModified: Date.now(),
          lastVisited: Date.now(),
        };

        setSnippets([defaultSnippet]);
        setActiveSnippetId(defaultSnippet.id);
        setActiveCode(codeToUse);

        if (hasSharedCode) {
          cleanUrl();
        }
      } else if (isAlgorithms && algoId) {
        if (hasSharedCode && decodedCode) {
          setActiveCode(decodedCode);
          setHasUnsavedChanges(decodedCode !== initialCode);
          safeSetItem(
            `algo-modifications-${algoId}`,
            JSON.stringify({ code: decodedCode, lastModified: Date.now() }),
          );
          cleanUrl();
          return;
        }
        try {
          const stored = safeGetItem(`algo-modifications-${algoId}`);
          if (stored) {
            const parsed = JSON.parse(stored);
            setActiveCode(parsed.code);
            setHasUnsavedChanges(true);
            return;
          }
        } catch {}
        setActiveCode(initialCode);
        setHasUnsavedChanges(false);
      } else {
        setActiveCode(initialCode);
        setHasUnsavedChanges(false);
      }
    };

    void loadInitial();

    return () => {
      cancelled = true;
    };
  }, [isEditor, isAlgorithms, algoId, initialCode]);

  // Update active code
  const updateCode = useCallback(
    (newCode: string) => {
      setActiveCode(newCode);
      if (isEditor && activeSnippetId) {
        const original = snippets.find((s) => s.id === activeSnippetId);
        if (original) {
          setHasUnsavedChanges(newCode !== original.code);
        }
      } else if (isAlgorithms && algoId) {
        setHasUnsavedChanges(newCode !== initialCode);
        // Auto-save algorithm modifications
        if (newCode !== initialCode) {
          safeSetItem(
            `algo-modifications-${algoId}`,
            JSON.stringify({ code: newCode, lastModified: Date.now() }),
          );
        } else {
          safeRemoveItem(`algo-modifications-${algoId}`);
        }
      }
    },
    [isEditor, activeSnippetId, snippets, isAlgorithms, algoId, initialCode],
  );

  const restoreOriginalAlgoCode = useCallback(() => {
    if (!isAlgorithms || !algoId) return;
    safeRemoveItem(`algo-modifications-${algoId}`);
    setActiveCode(initialCode);
    setHasUnsavedChanges(false);
  }, [isAlgorithms, algoId, initialCode]);

  // Save snippet
  const saveSnippet = useCallback(
    (newTitle?: string) => {
      if (!isEditor || !activeSnippetId) return;

      setSnippets((prev) => {
        const updated = prev.map((s) => {
          if (s.id === activeSnippetId) {
            return {
              ...s,
              title: newTitle || s.title,
              code: activeCode,
              lastModified: Date.now(),
              lastVisited: Date.now(),
            };
          }
          return s;
        });
        safeSetItem("editor-snippets", JSON.stringify(updated));
        return updated;
      });
      setHasUnsavedChanges(false);
    },
    [isEditor, activeSnippetId, activeCode],
  );

  // Create snippet (optionally saving current unsaved edits atomically first)
  const createSnippet = useCallback(
    (saveCurrentFirst = false) => {
      const now = Date.now();
      const usedTitles = new Set(snippets.map((s) => s.title));
      let nextIdx = snippets.length + 1;
      while (usedTitles.has(`Untitled-${nextIdx}`)) nextIdx++;

      const newSnippet: CodeSnippet = {
        id: now.toString(),
        title: `Untitled-${nextIdx}`,
        code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!" << endl;\n    return 0;\n}',
        lastModified: now,
        lastVisited: now + 1,
      };

      setSnippets((prev) => {
        const base =
          saveCurrentFirst && activeSnippetId
            ? prev.map((s) =>
                s.id === activeSnippetId ? { ...s, code: activeCode, lastModified: now } : s,
              )
            : prev;
        const updated = [...base, newSnippet];
        safeSetItem("editor-snippets", JSON.stringify(updated));
        return updated;
      });
      setActiveSnippetId(newSnippet.id);
      setActiveCode(newSnippet.code);
      setHasUnsavedChanges(false);
    },
    [snippets, activeSnippetId, activeCode],
  );

  // Delete snippet
  const deleteSnippet = useCallback(
    (id: string) => {
      if (snippets.length <= 1) return; // Don't delete the last snippet

      setSnippets((prev) => {
        const updated = prev.filter((s) => s.id !== id);
        safeSetItem("editor-snippets", JSON.stringify(updated));

        if (activeSnippetId === id) {
          const sorted = [...updated].sort(
            (a, b) =>
              (b.lastVisited || b.lastModified || 0) - (a.lastVisited || a.lastModified || 0),
          );
          setActiveSnippetId(sorted[0].id);
          setActiveCode(sorted[0].code);
          setHasUnsavedChanges(false);
        }

        return updated;
      });
    },
    [snippets, activeSnippetId],
  );

  // Switch snippet (optionally saving current unsaved edits atomically first)
  const switchSnippet = useCallback(
    (id: string, saveCurrentFirst = false) => {
      if (id === activeSnippetId) return;
      const target = snippets.find((s) => s.id === id);
      if (target) {
        const now = Date.now();
        setActiveSnippetId(target.id);
        setActiveCode(target.code);
        setHasUnsavedChanges(false);

        setSnippets((prev) => {
          const updated = prev.map((s) => {
            if (saveCurrentFirst && activeSnippetId && s.id === activeSnippetId) {
              return { ...s, code: activeCode, lastModified: now };
            }
            if (s.id === id) {
              return { ...s, lastVisited: now + 1 };
            }
            return s;
          });
          safeSetItem("editor-snippets", JSON.stringify(updated));
          return updated;
        });
      }
    },
    [snippets, activeSnippetId, activeCode],
  );

  // Rename snippet
  const renameSnippet = useCallback((id: string, newTitle: string) => {
    if (!newTitle.trim()) return;
    setSnippets((prev) => {
      const updated = prev.map((s) => (s.id === id ? { ...s, title: newTitle.trim() } : s));
      safeSetItem("editor-snippets", JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Sort snippets by last visited (descending) before returning
  const sortedSnippets = [...snippets].sort(
    (a, b) => (b.lastVisited || b.lastModified || 0) - (a.lastVisited || a.lastModified || 0),
  );

  return {
    isEditor,
    isAlgorithms,
    snippets: sortedSnippets,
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
  };
}
