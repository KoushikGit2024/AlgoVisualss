import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SnippetConfirmModal } from "../codeVisualizer/sideComponents/ui/SnippetConfirmModal";

describe("SnippetConfirmModal", () => {
  it("renders nothing when modal is null", () => {
    const { container } = render(
      <SnippetConfirmModal
        modal={null}
        onClose={vi.fn()}
        onConfirmDelete={vi.fn()}
        onDiscardAndProceed={vi.fn()}
        onSaveAndProceed={vi.fn()}
      />,
    );
    expect(container.firstChild).toBeNull();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("handles delete confirmation and cancel/escape", () => {
    const onClose = vi.fn();
    const onConfirmDelete = vi.fn();

    render(
      <SnippetConfirmModal
        modal={{ kind: "delete", snippetId: "snip-42", snippetTitle: "QuickSort.cpp" }}
        onClose={onClose}
        onConfirmDelete={onConfirmDelete}
        onDiscardAndProceed={vi.fn()}
        onSaveAndProceed={vi.fn()}
      />,
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Delete Snippet")).toBeInTheDocument();
    expect(screen.getByText('"QuickSort.cpp"')).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /delete/i }));
    expect(onConfirmDelete).toHaveBeenCalledWith("snip-42");

    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("handles unsaved changes before creating a new snippet", () => {
    const onClose = vi.fn();
    const onDiscard = vi.fn();
    const onSave = vi.fn();

    render(
      <SnippetConfirmModal
        modal={{ kind: "unsaved-new", currentTitle: "Untitled-1" }}
        onClose={onClose}
        onConfirmDelete={vi.fn()}
        onDiscardAndProceed={onDiscard}
        onSaveAndProceed={onSave}
      />,
    );

    expect(screen.getByText("Unsaved Changes")).toBeInTheDocument();
    expect(screen.getByText('"Untitled-1"')).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /discard/i }));
    expect(onDiscard).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /save & continue/i }));
    expect(onSave).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("handles unsaved changes before switching snippets", () => {
    const onDiscard = vi.fn();
    const onSave = vi.fn();

    render(
      <SnippetConfirmModal
        modal={{
          kind: "unsaved-switch",
          currentTitle: "GraphBFS",
          targetId: "snip-2",
          targetTitle: "Dijkstra",
        }}
        onClose={vi.fn()}
        onConfirmDelete={vi.fn()}
        onDiscardAndProceed={onDiscard}
        onSaveAndProceed={onSave}
      />,
    );

    expect(screen.getByText('"GraphBFS"')).toBeInTheDocument();
    expect(screen.getByText('"Dijkstra"')).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /save & continue/i }));
    expect(onSave).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /discard/i }));
    expect(onDiscard).toHaveBeenCalledTimes(1);
  });
});
