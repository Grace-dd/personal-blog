import { HeartIcon } from "./icons/AppIcons";

export default function LikeButton({
  liked,
  count,
  onClick,
  disabled
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition duration-200 ${
        liked
          ? "border-rose-200 bg-rose-50 text-rose-600 shadow-sm"
          : "border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:border-[var(--accent-soft)] hover:text-[var(--text)]"
      } ${disabled ? "cursor-not-allowed opacity-70" : "hover:scale-[1.02] active:scale-95"}`}
    >
      <span className={`transition-transform duration-200 ${liked ? "scale-110" : ""}`}>
        <HeartIcon filled={liked} active={liked} />
      </span>
      <span>{count}</span>
    </button>
  );
}
