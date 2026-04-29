import { createContext, useContext, useEffect, useMemo, useState } from "react";
import i18n from "../i18n";
import { useUser } from "./UserContext";

const ThemeContext = createContext(null);

const themes = ["light", "sun", "violet", "meadow", "prism", "blue", "pink"];

export function ThemeProvider({ children }) {
  const { currentUser } = useUser();
  const [theme, setTheme] = useState(
    localStorage.getItem("blog_theme") || "light"
  );

  useEffect(() => {
    const nextTheme = themes.includes(theme) ? theme : "light";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("blog_theme", nextTheme);
  }, [theme]);

  useEffect(() => {
    const serverTheme = currentUser?.settings?.appearance?.theme;
    const serverLanguage = currentUser?.settings?.appearance?.language;

    if (serverTheme && themes.includes(serverTheme)) {
      setTheme((prev) => (prev === serverTheme ? prev : serverTheme));
    }

    if (serverLanguage && serverLanguage !== i18n.language) {
      i18n.changeLanguage(serverLanguage);
      localStorage.setItem("blog_language", serverLanguage);
    }
  }, [
    currentUser?.settings?.appearance?.theme,
    currentUser?.settings?.appearance?.language
  ]);

  const value = useMemo(() => ({ theme, setTheme, themes }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
