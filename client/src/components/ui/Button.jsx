import clsx from "../utils/clsx";

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[var(--button-shadow)] hover:-translate-y-0.5 hover:opacity-95",
    secondary:
      "bg-[var(--card)] text-[var(--text)] border border-[var(--line)] hover:bg-[var(--surface-strong)]",
    ghost:
      "bg-transparent text-[var(--muted)] hover:bg-[var(--surface-strong)] hover:text-[var(--text)]"
  };

  return (
    <button
      className={clsx(
        "app-button inline-flex items-center justify-center rounded-[var(--radius-pill)] px-5 py-3 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
