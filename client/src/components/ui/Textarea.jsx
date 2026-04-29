import clsx from "../utils/clsx";

export default function Textarea({ label, className = "", ...props }) {
  return (
    <label className="block">
      {label ? (
        <span className="mb-2 block text-sm font-medium text-[var(--muted)]">
          {label}
        </span>
      ) : null}
      <textarea
        className={clsx(
          "w-full rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] px-4 py-4 text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent-soft)]",
          className
        )}
        {...props}
      />
    </label>
  );
}
