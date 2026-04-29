import { useState } from "react";

export default function CommentForm({
  onSubmit,
  placeholder,
  submitLabel,
  compact = false,
  initialValue = "",
  onCancel
}) {
  const [content, setContent] = useState(initialValue);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!content.trim()) {
      setError("Please enter comment content");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      await onSubmit(content.trim());
      setContent(initialValue ? content.trim() : "");
    } catch (submitError) {
      setError(submitError.message || "Failed to submit comment");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <textarea
        rows={compact ? 3 : 4}
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-[1.25rem] border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
      />
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? "Submitting..." : submitLabel}
        </button>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
