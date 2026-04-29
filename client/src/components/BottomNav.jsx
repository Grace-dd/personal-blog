import { useTranslation } from "react-i18next";

import { ChatIcon, HomeIcon, ProfileIcon } from "./icons/AppIcons";

const tabs = [
  { id: "home", labelKey: "navbar.feed", Icon: HomeIcon },
  { id: "messages", labelKey: "common.notifications", Icon: ChatIcon },
  { id: "profile", labelKey: "navbar.profile", Icon: ProfileIcon }
];

export default function BottomNav({ activeTab, unreadCount, onChange }) {
  const { t } = useTranslation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--line)] bg-[color:var(--card-elevated)]/94 px-3 pb-[max(env(safe-area-inset-bottom),0.9rem)] pt-3 backdrop-blur-xl">
      <div className="mx-auto flex max-w-md items-center justify-around rounded-[1.8rem] bg-[var(--card)] px-1.5 py-2 shadow-[var(--shadow-soft)]">
        {tabs.map(({ id, labelKey, Icon }) => {
          const active = activeTab === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={`relative flex min-h-[48px] min-w-[78px] flex-col items-center justify-center gap-1 rounded-[1.1rem] px-3 py-2 text-[11px] font-semibold transition sm:min-w-[92px] sm:text-xs ${
                active
                  ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "text-[var(--muted)] hover:text-[var(--text)]"
              }`}
            >
              <Icon active={active} />
              <span>{t(labelKey)}</span>
              {id === "messages" && unreadCount ? (
                <span className="absolute right-3 top-2 h-2.5 w-2.5 rounded-full bg-rose-500" />
              ) : null}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
