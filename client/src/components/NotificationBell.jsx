import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function NotificationBell({ unreadCount = 0, latest = [] }) {
  const { t } = useTranslation();

  return (
    <div className="group relative">
      <Link
        to="/notifications"
        className="relative rounded-full border border-[var(--line)] bg-[var(--card)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--surface-strong)]"
      >
        {t("common.notifications")}
        {unreadCount ? (
          <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-rose-500 px-2 text-xs font-bold text-white">
            {unreadCount}
          </span>
        ) : null}
      </Link>

      {latest.length ? (
        <div className="invisible absolute right-0 top-[calc(100%+0.75rem)] z-30 w-80 rounded-[1.5rem] border border-[var(--line)] bg-[var(--card-elevated)] p-4 text-[var(--text)] opacity-0 shadow-[var(--shadow-soft)] transition group-hover:visible group-hover:opacity-100">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Latest
          </p>
          <div className="mt-4 space-y-3">
            {latest.map((item) => (
              <div key={item._id} className="rounded-2xl bg-[var(--surface-strong)] p-3">
                <p className="font-medium text-[var(--text)]">{item.message}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {item.actor?.username} · {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
