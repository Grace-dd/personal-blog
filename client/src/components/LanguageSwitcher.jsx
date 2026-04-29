import { useTranslation } from "react-i18next";

import Select from "./ui/Select";
import { useUser } from "../state/UserContext";

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const { persistPreferences } = useUser();

  return (
    <Select
      label={t("language.label")}
      value={i18n.language}
      onChange={async (event) => {
        const nextLanguage = event.target.value;
        localStorage.setItem("blog_language", nextLanguage);
        await i18n.changeLanguage(nextLanguage);
        persistPreferences({
          appearance: {
            language: nextLanguage
          }
        });
      }}
      options={[
        { value: "zh", label: t("language.zh") },
        { value: "en", label: t("language.en") },
        { value: "ko", label: t("language.ko") }
      ]}
      className="min-w-[150px]"
    />
  );
}
