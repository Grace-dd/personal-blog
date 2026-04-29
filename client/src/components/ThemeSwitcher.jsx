import { useTranslation } from "react-i18next";

import { ThemeBadgeIcon, ThemeOrbIcon, ThemeSparkIcon } from "./icons/AppIcons";
import { useTheme } from "../state/ThemeContext";
import { useUser } from "../state/UserContext";

const themeSwatches = {
  light: "#111827",
  sun: "#facc15",
  violet: "#7c3aed",
  meadow: "#22c55e",
  prism: "linear-gradient(135deg,#f97316,#7c3aed,#06b6d4)",
  blue: "linear-gradient(135deg,#1d4ed8,#38bdf8)",
  pink: "linear-gradient(135deg,#f472b6,#fb7185)"
};

const themeFallbacks = {
  light: {
    name: "Default",
    description: "Minimal, editorial, and easy to read across long sessions."
  },
  sun: {
    name: "Yellow",
    description: "Bright, playful, and warm without losing readability."
  },
  violet: {
    name: "Purple",
    description: "A dreamier, tech-leaning theme with a subtle neon mood."
  },
  meadow: {
    name: "Green",
    description: "Fresh and natural, with softer contrast for relaxed reading."
  },
  prism: {
    name: "Color",
    description: "Layered gradients and richer accents for a more app-like presence."
  },
  blue: {
    name: "Blue",
    description: "Clean, airy, and polished with crisp sky-toned highlights."
  },
  pink: {
    name: "Pink",
    description: "Soft, rounded, and sweet with playful blush accents."
  }
};

export default function ThemeSwitcher() {
  const { t } = useTranslation();
  const { theme, setTheme, themes } = useTheme();
  const { persistPreferences } = useUser();

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {themes.map((item) => (
        (() => {
          const fallback = themeFallbacks[item];
          const label = t(`theme.options.${item}.name`, { defaultValue: fallback.name });
          const description = t(`theme.options.${item}.description`, {
            defaultValue: fallback.description
          });

          return (
        <button
          key={item}
          type="button"
          onClick={() => {
            setTheme(item);
            persistPreferences({
              appearance: {
                theme: item
              }
            });
          }}
          className={`theme-card relative overflow-hidden rounded-[1.5rem] border p-4 text-left transition ${
            theme === item
              ? "border-[var(--accent)] bg-[var(--accent-soft)]"
              : "border-[var(--theme-chip-border)] bg-[var(--theme-chip-bg)] hover:-translate-y-0.5"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <span
                className="h-4 w-4 rounded-full border border-white/70 shadow-sm"
                style={{ background: themeSwatches[item] }}
              />
              <span className="text-sm font-semibold text-[var(--text)]">
                {label}
              </span>
            </div>
            {theme === item ? (
              <span className="rounded-full bg-[var(--accent)] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-contrast)]">
                {t("common.active")}
              </span>
            ) : null}
          </div>

          <div className="mt-4 flex items-center gap-2 text-[var(--accent)]">
            <ThemeSparkIcon />
            <ThemeBadgeIcon />
            <ThemeOrbIcon />
          </div>

          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            {description}
          </p>
        </button>
          );
        })()
      ))}
    </div>
  );
}
