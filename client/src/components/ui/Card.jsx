import clsx from "../utils/clsx";

export default function Card({ className = "", children, ...props }) {
  return (
    <div
      className={clsx(
        "rounded-[var(--radius-card)] border border-[var(--line)] bg-[var(--card)] shadow-[var(--shadow-soft)] backdrop-blur",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
