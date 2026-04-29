import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import BrandMark from "../components/BrandMark";
import {
  ThemeBadgeIcon,
  ThemeOrbIcon,
  ThemeSparkIcon
} from "../components/icons/AppIcons";
import LanguageSwitcher from "../components/LanguageSwitcher";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import { fetchCurrentUser, login, register } from "../services/authService";
import { useUser } from "../state/UserContext";

const initialRegisterForm = {
  username: "",
  email: "",
  password: ""
};

const initialLoginForm = {
  email: "",
  password: ""
};

export default function AuthPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { setAuthenticatedUser, logout: logoutUser } = useUser();
  const [mode, setMode] = useState("login");
  const [registerForm, setRegisterForm] = useState(initialRegisterForm);
  const [loginForm, setLoginForm] = useState(initialLoginForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const locale = i18n.resolvedLanguage || i18n.language || "en";
  const heroCopy =
    locale.startsWith("zh")
      ? {
          eyebrow: "灵感安放之所",
          title: "把想说的话，轻轻放进一片适合停留的光里。",
          description:
            "这里适合记录一段心情、一张影像，或一段带着温度的声音。页面克制而安静，让表达回到内容本身，也让阅读多一点余韵。",
          features: [
            "多语言与主题切换，让每次进入都更贴近你的节奏",
            "柔和留白与圆角卡片，让阅读像翻开一本安静的刊物",
            "从手机到桌面，都保持从容、清晰、适合久看"
          ]
        }
      : locale.startsWith("ko")
        ? {
            eyebrow: "A Place for Quiet Inspiration",
            title: "Let your thoughts arrive in a space made for lingering.",
            description:
              "A calmer home for words, images, and voice. The interface stays gentle and restrained so each post can breathe a little longer.",
            features: [
              "Theme and language preferences that follow your rhythm",
              "Soft spacing and rounded surfaces shaped for comfortable reading",
              "A clear experience across phone, tablet, and desktop"
            ]
          }
        : {
            eyebrow: "A Place for Quiet Inspiration",
            title: "Let your thoughts arrive in a space made for lingering.",
            description:
              "A calmer home for words, images, and voice. The interface stays gentle and restrained so each post can breathe a little longer.",
            features: [
              "Theme and language preferences that follow your rhythm",
              "Soft spacing and rounded surfaces shaped for comfortable reading",
              "A clear experience across phone, tablet, and desktop"
            ]
          };
  const featureCards = [
    {
      id: "rhythm",
      text: heroCopy.features[0],
      icon: <ThemeSparkIcon className="h-5 w-5" />
    },
    {
      id: "reading",
      text: heroCopy.features[1],
      icon: <ThemeOrbIcon className="h-5 w-5" />
    },
    {
      id: "clarity",
      text: heroCopy.features[2],
      icon: <ThemeBadgeIcon className="h-5 w-5" />
    }
  ];

  useEffect(() => {
    if (localStorage.getItem("blog_token")) {
      fetchCurrentUser()
        .then((response) => setCurrentUser(response.data))
        .catch(() => {
          localStorage.removeItem("blog_token");
          localStorage.removeItem("blog_user");
        });
    }
  }, []);

  const persistAuth = (response) => {
    const { token, user } = response.data;
    setAuthenticatedUser(user, token);
    setCurrentUser(user);
    setMessage(response.message);
    setError("");
    navigate("/");
  };

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await register(registerForm);
      persistAuth(response);
      setRegisterForm(initialRegisterForm);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await login(loginForm);
      persistAuth(response);
      setLoginForm(initialLoginForm);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    logoutUser();
    setCurrentUser(null);
    setMessage(t("auth.logoutSuccess"));
  };

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 sm:py-8">
      <div className="page-wrap">
        <div className="mb-6 flex justify-end sm:mb-8">
          <div className="min-w-[150px]">
            <LanguageSwitcher />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <section className="relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--line)] bg-[color:var(--card-elevated)]/95 p-6 shadow-[var(--shadow-soft)] sm:p-8 md:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[var(--bg-accent)] opacity-80" />
            <div className="relative z-10">
              <div className="flex flex-col gap-6">
                <BrandMark size={84} animated />
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
                    {heroCopy.eyebrow}
                  </p>
                  <h1 className="mt-4 text-3xl font-bold leading-tight text-[var(--text)] sm:text-4xl md:mt-5 md:text-6xl">
                    {heroCopy.title}
                  </h1>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                    {heroCopy.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {featureCards.map((feature) => (
                  <div
                    key={feature.id}
                    className="theme-card auth-feature-card relative overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)]/88 p-4 text-sm leading-7 text-[var(--muted)] shadow-[var(--shadow-soft)]"
                  >
                    <div className="auth-feature-illustration mb-4 inline-flex rounded-2xl p-3 text-[var(--accent)]">
                      {feature.icon}
                    </div>
                    <p>{feature.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <Card className="p-6 sm:p-8">
            {currentUser ? (
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                  {t("auth.authenticated")}
                </p>
                <h2 className="mt-4 text-3xl font-bold text-[var(--text)]">
                  {t("auth.welcome", { name: currentUser.displayName || currentUser.username })}
                </h2>
                <p className="mt-3 text-[var(--muted)]">{t("auth.currentAccount")}</p>

                <div className="mt-6 rounded-[1.5rem] bg-[var(--surface-strong)] p-5">
                  <p className="font-semibold text-[var(--text)]">
                    {currentUser.displayName || currentUser.username}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{currentUser.email}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/">
                    <Button>{t("auth.goFeed")}</Button>
                  </Link>
                  <Link to="/posts/new">
                    <Button variant="secondary">{t("auth.goCreate")}</Button>
                  </Link>
                  {currentUser.role === "admin" ? (
                    <Link to="/admin">
                      <Button variant="secondary">{t("auth.goAdmin")}</Button>
                    </Link>
                  ) : null}
                </div>

                <Button variant="ghost" className="mt-4" onClick={logout}>
                  {t("common.logout")}
                </Button>
              </div>
            ) : (
              <>
                <div className="inline-flex rounded-full bg-[var(--surface-strong)] p-1">
                  <button
                    type="button"
                    onClick={() => setMode("login")}
                    className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                      mode === "login"
                        ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    {t("common.login")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("register")}
                    className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                      mode === "register"
                        ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    {t("common.register")}
                  </button>
                </div>

                <div className="mt-6">
                  <h2 className="text-2xl font-bold text-[var(--text)]">
                    {mode === "login" ? t("auth.loginTitle") : t("auth.registerTitle")}
                  </h2>
                  <p className="mt-2 text-[var(--muted)]">
                    {mode === "login"
                      ? t("auth.loginDescription")
                      : t("auth.registerDescription")}
                  </p>
                </div>

                {message ? (
                  <div className="mt-6 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    {message}
                  </div>
                ) : null}
                {error ? (
                  <div className="mt-6 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {error}
                  </div>
                ) : null}

                {mode === "login" ? (
                  <form className="mt-8 space-y-5" onSubmit={handleLoginSubmit}>
                    <Input
                      label={t("auth.email")}
                      type="email"
                      value={loginForm.email}
                      onChange={(event) =>
                        setLoginForm((prev) => ({ ...prev, email: event.target.value }))
                      }
                      placeholder="you@example.com"
                    />
                    <Input
                      label={t("auth.password")}
                      type="password"
                      value={loginForm.password}
                      onChange={(event) =>
                        setLoginForm((prev) => ({ ...prev, password: event.target.value }))
                      }
                      placeholder="........"
                    />
                    <Button type="submit" className="w-full" disabled={loading}>
                      {loading ? t("common.loading") : t("auth.loginButton")}
                    </Button>
                  </form>
                ) : (
                  <form className="mt-8 space-y-5" onSubmit={handleRegisterSubmit}>
                    <Input
                      label={t("auth.username")}
                      value={registerForm.username}
                      onChange={(event) =>
                        setRegisterForm((prev) => ({
                          ...prev,
                          username: event.target.value
                        }))
                      }
                      placeholder="@username"
                    />
                    <Input
                      label={t("auth.email")}
                      type="email"
                      value={registerForm.email}
                      onChange={(event) =>
                        setRegisterForm((prev) => ({ ...prev, email: event.target.value }))
                      }
                      placeholder="you@example.com"
                    />
                    <Input
                      label={t("auth.password")}
                      type="password"
                      value={registerForm.password}
                      onChange={(event) =>
                        setRegisterForm((prev) => ({
                          ...prev,
                          password: event.target.value
                        }))
                      }
                      placeholder="........"
                    />
                    <Button type="submit" className="w-full" disabled={loading}>
                      {loading ? t("common.loading") : t("auth.registerButton")}
                    </Button>
                  </form>
                )}
              </>
            )}
          </Card>
        </div>
      </div>
    </main>
  );
}
