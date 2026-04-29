import { useTranslation } from "react-i18next";
import Button from "./ui/Button";
import Card from "./ui/Card";
import {
  SettingsIcon,
  ThemeBadgeIcon,
  ThemeOrbIcon,
  ThemeSparkIcon
} from "./icons/AppIcons";

export default function ProfileCard({
  profile,
  stats,
  onOpenSettings,
  onCreatePost
}) {
  const { t } = useTranslation();

  return (
    <Card className="theme-card theme-card-border overflow-hidden p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <div className="theme-chip flex h-20 w-20 items-center justify-center overflow-hidden rounded-full text-2xl font-bold uppercase text-[var(--text)]">
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.displayName}
                className="h-full w-full object-cover"
              />
            ) : (
              (profile.displayName || profile.username).slice(0, 1)
            )}
          </div>
          <div className="min-w-0">
            <div className="theme-chip inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]">
              <ThemeSparkIcon />
              {t("shell.yourSpace")}
            </div>
            <h2 className="break-words text-2xl font-bold text-[var(--text)]">
              {profile.displayName}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">@{profile.username}</p>
            <p className="mt-3 max-w-xl break-words text-sm leading-7 text-[var(--muted)]">
              {profile.bio || t("profile.emptyBio")}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          className="theme-action theme-chip rounded-full p-3 text-[var(--muted)] transition hover:text-[var(--text)]"
        >
          <SettingsIcon />
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {stats.map((item) => (
          <div
            key={item.label}
            className="theme-chip rounded-[1.25rem] px-4 py-3"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              {item.label}
            </p>
            <p className="mt-2 text-xl font-semibold text-[var(--text)]">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2 text-[var(--accent)]">
        <ThemeSparkIcon />
        <ThemeBadgeIcon />
        <ThemeOrbIcon />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={onCreatePost}>
          {t("common.createPost")}
        </Button>
        <Button variant="secondary" onClick={onOpenSettings}>
          {t("common.settings")}
        </Button>
      </div>
    </Card>
  );
}
