import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";

export default function ThemeLanguageBar() {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <div className="min-w-[150px]">
        <LanguageSwitcher />
      </div>
      <ThemeSwitcher />
    </div>
  );
}
