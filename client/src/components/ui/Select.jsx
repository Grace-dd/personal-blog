import clsx from "../utils/clsx";

export default function Select({
  label,
  options = [],
  className = "",
  ...props
}) {
  return (
    <label className="block">
      {label ? (
        <span className="mb-2 block text-sm font-medium text-[var(--muted)]">
          {label}
        </span>
      ) : null}
      <select
        className={clsx(
          "w-full rounded-[var(--radius-control)] border border-[var(--line)] bg-[var(--card)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent-soft)]",
          className
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
