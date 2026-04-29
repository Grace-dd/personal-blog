import { useTranslation } from "react-i18next";

import BrandMark from "./BrandMark";
import { useTheme } from "../state/ThemeContext";

const splashMeta = {
  light: "INS",
  sun: "Cute",
  violet: "Cyber",
  meadow: "Fresh",
  prism: "Color"
};

export default function SplashScreen() {
  const { t } = useTranslation();
  const { theme } = useTheme();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--bg)] px-6">
      <div className="pointer-events-none absolute inset-0 bg-[var(--bg-accent)]" />
      <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className="relative z-10 flex flex-col items-center gap-6 text-center">
        <BrandMark size={108} animated />
        <div className="space-y-3 animate-splash-fade">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--accent)]">
            {splashMeta[theme] || splashMeta.light}
          </p>
          <h1 className="text-3xl font-semibold text-[var(--text)] sm:text-4xl">
            {t("common.appName")}
          </h1>
          <p className="mx-auto max-w-sm text-sm leading-7 text-[var(--muted)] sm:text-base">
            {t("splash.subtitle")}
          </p>
        </div>
      </div>
    </main>
  );
}
