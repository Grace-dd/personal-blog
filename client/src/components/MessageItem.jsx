import { ThemeBadgeIcon, ThemeOrbIcon, ThemeSparkIcon } from "./icons/AppIcons";

export default function MessageItem({
  item,
  type = "notification",
  active = false,
  onClick
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`theme-card theme-card-border theme-card-hover w-full rounded-[1.5rem] border p-4 text-left transition ${
        active
          ? "border-[var(--accent)] bg-[var(--accent-soft)]"
          : "border-[var(--line)] bg-[var(--card)] hover:bg-[var(--surface-strong)]"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="theme-chip flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold uppercase text-[var(--text)]">
          {(item.avatar || item.name || item.actor?.username || "M").slice(0, 1)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-semibold text-[var(--text)]">
                {type === "message" ? item.name : item.actor?.displayName || item.actor?.username}
              </p>
              <div className="mt-1 inline-flex items-center gap-1 text-[var(--accent)]">
                {type === "message" ? <ThemeOrbIcon className="h-3.5 w-3.5" /> : null}
                {type === "notification" ? (
                  <ThemeSparkIcon className="h-3.5 w-3.5" />
                ) : null}
                <ThemeBadgeIcon className="h-3.5 w-3.5" />
              </div>
            </div>
            {item.unread || !item.read ? (
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
            ) : null}
          </div>
          <p className="mt-1 line-clamp-2 text-sm text-[var(--muted)]">
            {type === "message" ? item.preview : item.message}
          </p>
        </div>
      </div>
    </button>
  );
}
