import { useTranslation } from "react-i18next";

import { ThemeBadgeIcon, ThemeOrbIcon, ThemeSparkIcon } from "./icons/AppIcons";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";
import Button from "./ui/Button";
import Card from "./ui/Card";

export default function SettingsPanel({ open, onClose }) {
  const { t } = useTranslation();

  return (
    <div
      className={`fixed inset-0 z-[60] transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <div
        className={`absolute inset-0 bg-black/30 transition ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
      <div
        className={`absolute bottom-0 left-0 right-0 mx-auto max-w-2xl transform rounded-t-[2rem] transition duration-300 ${open ? "translate-y-0" : "translate-y-full"}`}
      >
        <Card className="rounded-b-none border-b-0 p-6 sm:p-7">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                {t("common.settings")}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[var(--text)]">
                {t("shell.preferences")}
              </h2>
              <div className="mt-3 flex items-center gap-2 text-[var(--accent)]">
                <ThemeSparkIcon />
                <ThemeBadgeIcon />
                <ThemeOrbIcon />
              </div>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--muted)]">
                {t("shell.preferencesHint")}
              </p>
            </div>
            <Button variant="ghost" onClick={onClose}>
              {t("common.cancel")}
            </Button>
          </div>

          <div className="space-y-6">
            <div className="rounded-[1.75rem] bg-[var(--surface-strong)] p-4 sm:p-5">
              <p className="text-sm font-semibold text-[var(--text)]">{t("theme.label")}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{t("theme.helper")}</p>
              <div className="mt-4">
                <ThemeSwitcher />
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-[var(--surface-strong)] p-4 sm:p-5">
              <p className="text-sm font-semibold text-[var(--text)]">{t("language.label")}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{t("language.helper")}</p>
              <div className="mt-4">
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
