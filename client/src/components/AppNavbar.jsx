import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { useNotifications } from "../hooks/useNotifications";
import NotificationBell from "./NotificationBell";

export default function AppNavbar({ currentUser, rightSlot }) {
  const { t } = useTranslation();
  const { unreadCount, latest } = useNotifications({
    enabled: Boolean(currentUser)
  });

  return (
    <header className="sticky top-4 z-40 mx-auto mb-8 w-full max-w-7xl px-6">
      <div className="flex items-center justify-between rounded-[2rem] border border-[var(--line)] bg-[color:var(--card-elevated)]/88 px-5 py-4 shadow-[var(--shadow-soft)] backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-lg font-semibold tracking-tight text-[var(--text)]">
            {t("common.appName")}
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            <Link className="rounded-full px-3 py-2 text-sm text-[var(--muted)] transition hover:bg-[var(--surface-strong)] hover:text-[var(--text)]" to="/">
              {t("navbar.feed")}
            </Link>
            {currentUser ? (
              <>
                <Link className="rounded-full px-3 py-2 text-sm text-[var(--muted)] transition hover:bg-[var(--surface-strong)] hover:text-[var(--text)]" to="/profile">
                  {t("navbar.profile")}
                </Link>
                <Link className="rounded-full px-3 py-2 text-sm text-[var(--muted)] transition hover:bg-[var(--surface-strong)] hover:text-[var(--text)]" to="/posts/new">
                  {t("navbar.publish")}
                </Link>
                <Link className="rounded-full px-3 py-2 text-sm text-[var(--muted)] transition hover:bg-[var(--surface-strong)] hover:text-[var(--text)]" to="/settings">
                  {t("navbar.settings")}
                </Link>
              </>
            ) : null}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {currentUser ? <NotificationBell unreadCount={unreadCount} latest={latest} /> : null}
          {rightSlot}
        </div>
      </div>
    </header>
  );
}
