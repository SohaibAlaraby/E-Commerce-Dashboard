// ExportModal: a dialog that lets the user pick an export format (Excel or CSV),
// then confirm or cancel. It does not create the file itself; the parent does that
// inside the onConfirm callback.
// 
// The directive below marks this as a Client Component, which is required because
// it uses state, effects, refs and browser events.
"use client";

// React hooks used by the component.
import { useEffect, useId, useRef, useState } from "react";

// The supported formats. Exported so the parent can type its export handler.
export type ExportFormat = "excel" | "csv";

// Props accepted by the modal. It is "controlled": the parent owns the open state.
interface ExportModalProps {
  // Whether the modal is visible.
  open: boolean;
  // Called when the modal should close (cancel, dismiss, or successful export).
  // The parent should set `open` to false here.
  onClose: () => void;
  /** Run the export here. Throw an error to keep the modal open and show a message. */
  onConfirm: (format: ExportFormat) => void | Promise<void>;
}

// Configuration for the format cards. Defined outside the component so it is not
// recreated on every render. To change a label or description, edit it here.
const OPTIONS: {
  value: ExportFormat;
  title: string;
  extension: string;
  description: string;
  iconClass: string;
}[] = [
  {
    value: "excel",
    title: "Excel",
    extension: ".xlsx",
    description: "Best for formatting, formulas and analysis.",
    iconClass: "bg-emerald-50 text-emerald-600",
  },
  {
    value: "csv",
    title: "CSV",
    extension: ".csv",
    description: "Plain text, works with almost any tool.",
    iconClass: "bg-sky-50 text-sky-600",
  },
];

// Main component.
export default function ExportModal({ open, onClose, onConfirm }: ExportModalProps) {
  // Reference to the <dialog> element, used to call showModal() and close().
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Unique IDs that link the title and description to the dialog for screen readers.
  const titleId = useId();
  const descriptionId = useId();

  // The currently selected format. Excel is the default.
  // The choice is remembered while the component stays mounted.
  const [format, setFormat] = useState<ExportFormat>("excel");
  // True while the export is running; used to lock the controls.
  const [loading, setLoading] = useState(false);
  
  // Error message to display, or null when there is no error.
  const [error, setError] = useState<string | null>(null);

  // The native <dialog> provides the focus trap, Escape key and backdrop.
  // Keep the DOM dialog in sync with the `open` prop.
  // showModal() (unlike the `open` attribute) renders the backdrop and makes the
  // rest of the page inert.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Shared handler for every way of dismissing the modal.
  // Ignored while exporting, so the user cannot close it mid-operation.
  const handleClose = () => {
    if (loading) return;
    setError(null);
    onClose();
  };

  // Runs the export with the selected format.
  // On success the modal closes; on failure it stays open and shows an error.
  const handleConfirm = async () => {
    setLoading(true);
    setError(null);
    // `await` works for both synchronous and async onConfirm functions.
    try {
      await onConfirm(format);
      onClose();
    } catch {
      setError("Export failed. Please try again.");
    } finally {
      // Always unlock the controls, whether the export succeeded or failed.
      setLoading(false);
    }
  };

  return (
    // dir="ltr" and text-left keep the English UI left-to-right even if the
    // surrounding page is right-to-left (for example, an Arabic layout).
    <dialog
      ref={dialogRef}
      dir="ltr"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      // Block the Escape key while an export is in progress.
      onKeyDown={(e) => {
        if (e.key === "Escape" && loading) e.preventDefault();
      }}
      // Fired by the browser on Escape. Prevent the native close so that React
      // state stays the single source of truth.
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      // Close when the user clicks outside the panel (on the backdrop).
      onClick={(e) => {
        // Only a click on the backdrop targets the dialog itself.
        if (e.target === e.currentTarget) handleClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-0 text-left text-slate-900 shadow-2xl backdrop:bg-slate-900/60 backdrop:backdrop-blur-sm"
    >
      <div>
        {/* Header: title, description and the close (X) button */}
        <div className="flex items-start justify-between gap-4 px-6 pt-6">
          <div>
            <h2 id={titleId} className="text-lg font-semibold">
              Export data
            </h2>
            <p id={descriptionId} className="mt-1 text-sm text-slate-500">
              Choose the file format you want to download.
            </p>
          </div>
        </div>

        {/* Format options. Disabling the fieldset disables all radios inside it.
            Each card is a <label>, so clicking anywhere on it selects its radio.
            The has-[...] classes style the card based on the state of that radio. */}
        <fieldset disabled={loading} className="space-y-3 px-6 py-5">
          {/* Visually hidden group label for screen readers */}
          <legend className="sr-only">File format</legend>
          {OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-slate-300 hover:bg-slate-50 has-[:checked]:border-blue-700 has-[:checked]:bg-indigo-50/50 has-[:checked]:ring-1 has-[:checked]:ring-blue-700 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue-700"
            >
              {/* File icon: the inner lines differ between Excel (grid) and CSV (text) */}
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${option.iconClass}`}>
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" />
                  <path d="M14 3v5h5" />
                  {option.value === "excel" ? (
                    <path d="M8 12h8v6H8zM8 15h8M12 12v6" />
                  ) : (
                    <path d="M8 13h8M8 17h5" />
                  )}
                </svg>
              </span>
              {/* Format name, extension badge and short description */}
              <span className="flex-1">
                <span className="flex items-center gap-2 text-sm font-medium">
                  {option.title}
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-normal text-slate-500">
                    {option.extension}
                  </span>
                </span>
                <span className="mt-0.5 block text-sm text-slate-500">{option.description}</span>
              </span>
              {/* Native radio button: provides keyboard and screen reader support */}
              <input
                type="radio"
                name="export-format"
                value={option.value}
                checked={format === option.value}
                onChange={() => setFormat(option.value)}
                className="h-4 w-4 accent-blue-700"
              />
            </label>
          ))}
        </fieldset>

        {/* Error message; role="alert" makes screen readers announce it */}
        {error && (
          <p role="alert" className="mx-6 mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        {/* Footer actions. On small screens the buttons stack with Export on top;
            from the "sm" breakpoint they sit side by side, aligned to the right. */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-wait disabled:opacity-70 cursor-pointer"
          >
            {loading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            )}
            {loading ? "Exporting..." : "Export"}
          </button>
        </div>
      </div>
    </dialog>
  );
}