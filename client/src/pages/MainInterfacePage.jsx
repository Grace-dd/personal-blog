import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import BottomNav from "../components/BottomNav";
import FeedCard from "../components/FeedCard";
import MessageItem from "../components/MessageItem";
import ProfileCard from "../components/ProfileCard";
import SettingsPanel from "../components/SettingsPanel";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import {
  SearchIcon,
  ThemeBadgeIcon,
  ThemeOrbIcon,
  ThemeSparkIcon,
  ThemeTagIcon
} from "../components/icons/AppIcons";
import { useFeed } from "../hooks/useFeed";
import { useNotifications } from "../hooks/useNotifications";
import { fetchCurrentProfile, fetchUserContent } from "../services/authService";
import { useUser } from "../state/UserContext";

export default function MainInterfacePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { currentUser, loading: userLoading, logout } = useUser();
  const {
    items,
    pagination,
    loading,
    loadingMore,
    filters,
    initialized,
    loadFeed,
    loadMore
  } = useFeed();
  const {
    items: notifications,
    unreadCount,
    loadNotifications,
    markRead,
    reminders,
    dismissReminder
  } = useNotifications({ enabled: true });
  const [activeTab, setActiveTab] = useState("home");
  const [messageTab, setMessageTab] = useState("notifications");
  const [draftQuery, setDraftQuery] = useState("");
  const localizedThreads = useMemo(
    () => [
      {
        id: "dm-1",
        name: "Lina",
        preview: t("shell.messagePlaceholderOne"),
        unread: true,
        messages: [
          { id: "1", from: "them", text: t("shell.messagePlaceholderOne") },
          { id: "2", from: "me", text: t("shell.messagePlaceholderTwo") }
        ]
      },
      {
        id: "dm-2",
        name: "Joon",
        preview: t("shell.messagePlaceholderThree"),
        unread: false,
        messages: [
          { id: "1", from: "them", text: t("shell.messagePlaceholderThree") },
          { id: "2", from: "me", text: t("shell.messagePlaceholderFour") }
        ]
      }
    ],
    [t]
  );
  const [selectedThreadId, setSelectedThreadId] = useState("dm-1");
  const [composer, setComposer] = useState("");
  const [threads, setThreads] = useState(localizedThreads);
  const [profile, setProfile] = useState(null);
  const [profilePosts, setProfilePosts] = useState([]);
  const [profilePagination, setProfilePagination] = useState({
    page: 1,
    hasNextPage: false,
    total: 0
  });
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (!initialized) {
      loadFeed({
        sortBy: "latest",
        status: "published",
        tag: "",
        q: "",
        authorQuery: ""
      });
    }
  }, [initialized, loadFeed]);

  useEffect(() => {
    setThreads(localizedThreads);
    setSelectedThreadId((prev) =>
      localizedThreads.some((thread) => thread.id === prev)
        ? prev
        : localizedThreads[0]?.id || ""
    );
  }, [localizedThreads]);

  useEffect(() => {
    if (activeTab === "messages") {
      loadNotifications({ page: 1, limit: 20 });
    }
  }, [activeTab, loadNotifications]);

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    const loadProfile = async () => {
      try {
        const [profileResponse, contentResponse] = await Promise.all([
          fetchCurrentProfile(),
          fetchUserContent(currentUser._id || currentUser.id, {
            page: 1,
            limit: 6,
            status: "all"
          })
        ]);

        setProfile(profileResponse.data);
        setProfilePosts(contentResponse.data.items);
        setProfilePagination(contentResponse.data.pagination);
      } catch {
        // Keep shell usable even if profile fetch fails temporarily.
      }
    };

    loadProfile();
  }, [currentUser]);

  const selectedThread = useMemo(
    () => threads.find((thread) => thread.id === selectedThreadId) || threads[0],
    [selectedThreadId, threads]
  );

  const searchResults = useMemo(() => {
    const keyword = draftQuery.trim().toLowerCase();
    if (!keyword) {
      return { users: [], posts: [] };
    }

    const users = Array.from(
      new Map(
        items
          .filter((post) => {
            const username = post.author?.username?.toLowerCase() || "";
            const displayName = post.author?.displayName?.toLowerCase() || "";
            return username.includes(keyword) || displayName.includes(keyword);
          })
          .map((post) => [post.author?._id, post.author])
      ).values()
    ).slice(0, 4);

    const posts = items
      .filter((post) => {
        const content = `${post.title} ${post.summary || ""} ${post.content || ""}`.toLowerCase();
        return content.includes(keyword);
      })
      .slice(0, 4);

    return { users, posts };
  }, [draftQuery, items]);

  const recommendedPosts = useMemo(
    () =>
      [...items]
        .sort((left, right) => {
          const rightScore =
            (right.interactions?.likesCount || 0) * 2 +
            (right.interactions?.commentsCount || 0) +
            (right.media?.length || 0) * 3;
          const leftScore =
            (left.interactions?.likesCount || 0) * 2 +
            (left.interactions?.commentsCount || 0) +
            (left.media?.length || 0) * 3;

          return rightScore - leftScore;
        })
        .slice(0, 4),
    [items]
  );

  const trendingTags = useMemo(() => {
    const counts = new Map();
    items.forEach((post) => {
      (post.tags || []).forEach((tag) => {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      });
    });

    return [...counts.entries()]
      .sort((left, right) => right[1] - left[1])
      .slice(0, 8);
  }, [items]);

  const profileStats = useMemo(
    () => [
      { label: t("shell.posts"), value: profilePagination.total || 0 },
      {
        label: t("shell.likes"),
        value: profilePosts.reduce(
          (sum, post) => sum + (post.interactions?.likesCount || 0),
          0
        )
      },
      {
        label: t("shell.comments"),
        value: profilePosts.reduce(
          (sum, post) => sum + (post.interactions?.commentsCount || 0),
          0
        )
      }
    ],
    [profilePagination.total, profilePosts, t]
  );

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    loadFeed({
      ...filters,
      q: draftQuery,
      authorQuery: draftQuery
    });
  };

  const handleSendMessage = () => {
    if (!composer.trim() || !selectedThread) {
      return;
    }

    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === selectedThread.id
          ? {
              ...thread,
              preview: composer.trim(),
              messages: [
                ...thread.messages,
                {
                  id: `msg-${Date.now()}`,
                  from: "me",
                  text: composer.trim()
                }
              ]
            }
          : thread
      )
    );
    setComposer("");
  };

  const handleSelectThread = (threadId) => {
    setSelectedThreadId(threadId);
    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId ? { ...thread, unread: false } : thread
      )
    );
  };

  const handleOpenNotification = async (notification) => {
    if (!notification.read) {
      await markRead(notification._id);
    }

    if (notification.post?._id) {
      navigate(`/posts/${notification.post._id}`);
    }
  };

  const loadMoreProfilePosts = async () => {
    if (!profile || !profilePagination.hasNextPage) {
      return;
    }

    try {
      const response = await fetchUserContent(profile._id, {
        page: profilePagination.page + 1,
        limit: 6,
        status: "all"
      });
      setProfilePosts((prev) => [...prev, ...response.data.items]);
      setProfilePagination(response.data.pagination);
    } catch {
      // Ignore transient errors for now.
    }
  };

  if (userLoading || !currentUser) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 py-10">
        <Card className="max-w-md p-8 text-center text-[var(--muted)]">
          {t("common.loading")}
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] pb-[calc(var(--nav-height)+2.25rem)] pt-4 sm:pt-6">
      {reminders.length ? (
        <div className="fixed right-4 top-4 z-40 flex max-w-sm flex-col gap-3">
          {reminders.map((item) => (
            <Card key={item._id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--accent)]">
                    {t("common.notifications")}
                  </p>
                  <p className="mt-2 text-sm text-[var(--text)]">{item.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => dismissReminder(item._id)}
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]"
                >
                  {t("common.cancel")}
                </button>
              </div>
            </Card>
          ))}
        </div>
      ) : null}

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-5">
        {activeTab === "home" ? (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,340px)]">
            <section className="min-w-0 space-y-6">
              <Card className="overflow-hidden p-5 sm:p-6">
                <div className="flex flex-col gap-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
                        {t("shell.feedEyebrow")}
                      </p>
                      <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-[var(--text)] sm:text-4xl">
                        {t("shell.welcomeBack", {
                          name:
                            currentUser.displayName ||
                            currentUser.username ||
                            currentUser.email
                        })}
                      </h1>
                      <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
                        {t("shell.feedDescription")}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button onClick={() => navigate("/posts/new")}>
                        {t("common.createPost")}
                      </Button>
                      <Button variant="ghost" onClick={logout}>
                        {t("common.logout")}
                      </Button>
                    </div>
                  </div>

                  <form className="space-y-4" onSubmit={handleSearchSubmit}>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]">
                        <SearchIcon />
                      </span>
                      <Input
                        value={draftQuery}
                        onChange={(event) => setDraftQuery(event.target.value)}
                        placeholder={t("shell.searchHint")}
                        className="pl-12 pr-4"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm leading-6 text-[var(--muted)]">
                        {t("shell.searchMeta")}
                      </p>
                      <Button type="submit">{t("filters.searchButton")}</Button>
                    </div>
                  </form>
                </div>
              </Card>

              {draftQuery.trim() ? (
                <Card className="p-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                        {t("shell.users")}
                      </p>
                      <div className="mt-3 space-y-2">
                        {searchResults.users.length ? (
                          searchResults.users.map((user) => (
                            <Link
                              key={user._id}
                              to={`/users/${user._id}`}
                              className="block rounded-[1.25rem] bg-[var(--surface-strong)] px-4 py-3 text-sm font-medium text-[var(--text)]"
                            >
                              {user.displayName || user.username}
                            </Link>
                          ))
                        ) : (
                          <p className="text-sm text-[var(--muted)]">{t("shell.noMatchingUsers")}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                        {t("shell.blogs")}
                      </p>
                      <div className="mt-3 space-y-2">
                        {searchResults.posts.length ? (
                          searchResults.posts.map((post) => (
                            <Link
                              key={post._id}
                              to={`/posts/${post._id}`}
                              className="block rounded-[1.25rem] bg-[var(--surface-strong)] px-4 py-3 text-sm font-medium text-[var(--text)]"
                            >
                              {post.title}
                            </Link>
                          ))
                        ) : (
                          <p className="text-sm text-[var(--muted)]">{t("shell.noMatchingBlogs")}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ) : null}

              {recommendedPosts.length ? (
                <section className="space-y-4">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
                        {t("shell.recommended")}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                        {t("shell.recommendedHint")}
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {recommendedPosts.map((post) => (
                      <Link key={post._id} to={`/posts/${post._id}`}>
                        <Card className="theme-card theme-card-border theme-card-hover h-full p-5">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                              <span className="theme-chip inline-flex items-center gap-1">
                                <ThemeSparkIcon />
                                {t("shell.recommended")}
                              </span>
                              <span>{post.author?.displayName || post.author?.username}</span>
                              <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
                              <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                            </div>
                            <h2 className="line-clamp-2 text-xl font-semibold leading-8 text-[var(--text)]">
                              {post.title}
                            </h2>
                            <p className="line-clamp-3 text-sm leading-7 text-[var(--muted)]">
                              {post.summary || post.content}
                            </p>
                            <div className="flex flex-wrap gap-2 pt-2">
                              {(post.tags || []).slice(0, 3).map((tag) => (
                                <span
                                  key={`${post._id}-${tag}`}
                                  className="theme-chip inline-flex items-center gap-1"
                                >
                                  <ThemeTagIcon />
                                  #{tag}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center justify-between pt-1 text-sm text-[var(--muted)]">
                              <span className="inline-flex items-center gap-2">
                                <ThemeBadgeIcon />
                                {(post.interactions?.likesCount || 0) +
                                  (post.interactions?.commentsCount || 0)}
                              </span>
                              <span className="inline-flex items-center gap-2 text-[var(--accent)]">
                                <ThemeOrbIcon />
                                {t("common.view")}
                              </span>
                            </div>
                          </div>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </section>
              ) : null}

              <section className="space-y-5">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
                      {t("shell.forYou")}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {t("shell.featuredHint")}
                    </p>
                  </div>
                </div>

                {loading ? (
                  <Card className="p-8 text-center text-[var(--muted)]">
                    {t("common.loading")}
                  </Card>
                ) : (
                  items.map((post) => (
                    <FeedCard key={post._id} post={post} currentUser={currentUser} />
                  ))
                )}
              </section>

              {pagination.hasNextPage ? (
                <div className="flex justify-center">
                  <Button onClick={loadMore} disabled={loadingMore}>
                    {loadingMore ? t("common.loading") : t("common.loadMore")}
                  </Button>
                </div>
              ) : null}
            </section>

            <aside className="space-y-4 xl:sticky xl:top-6 xl:self-start">
              <Card className="theme-card theme-card-border p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                  {t("shell.writeCardTitle")}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {t("shell.writeCardDescription")}
                </p>
                <div className="mt-4 flex items-center gap-2 text-[var(--accent)]">
                  <ThemeSparkIcon />
                  <ThemeOrbIcon />
                  <ThemeBadgeIcon />
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button onClick={() => navigate("/posts/new")}>
                    {t("shell.openComposer")}
                  </Button>
                  <Button variant="secondary" onClick={() => loadFeed(filters)}>
                    {t("shell.refreshFeed")}
                  </Button>
                </div>
              </Card>

              <Card className="theme-card theme-card-border p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                  {t("shell.trendingTopics")}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {t("shell.trendingHint")}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {trendingTags.length ? (
                    trendingTags.map(([tag, count]) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() =>
                          loadFeed({
                            ...filters,
                            tag,
                            page: 1
                          })
                        }
                        className="theme-topic inline-flex items-center gap-2 px-3 py-2 text-[0px] font-semibold transition hover:-translate-y-0.5"
                      >
                        <ThemeTagIcon />
                        <span className="text-sm">#{tag}</span>
                        <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 text-xs text-[var(--muted)]">
                          {count}
                        </span>
                        #{tag} · {count}
                      </button>
                    ))
                  ) : (
                    <p className="text-sm text-[var(--muted)]">{t("common.loading")}</p>
                  )}
                </div>
              </Card>

              <Card className="theme-card theme-card-border p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                  {t("shell.quickActions")}
                </p>
                <div className="mt-4 grid gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("profile")}
                    className="theme-action justify-between rounded-[1.25rem] px-4 py-3 text-left text-sm font-semibold"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ThemeOrbIcon />
                      {t("profile.mine")}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("messages")}
                    className="theme-action justify-between rounded-[1.25rem] px-4 py-3 text-left text-sm font-semibold"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ThemeBadgeIcon />
                      {t("shell.inbox")}
                    </span>
                    <span className="text-xs text-[var(--muted)]">{unreadCount}</span>
                  </button>
                </div>
              </Card>
            </aside>
          </div>
        ) : null}

        {activeTab === "messages" ? (
          <>
            <header className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
                  {t("common.notifications")}
                </p>
                <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">
                  {t("shell.inbox")}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                  {t("shell.inboxHint")}
                </p>
              </div>
            </header>

            <div className="theme-chip inline-flex rounded-full p-1">
                {[
                  { id: "notifications", label: t("common.notifications") },
                  { id: "messages", label: t("shell.dm") }
                ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMessageTab(item.id)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    messageTab === item.id
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--muted)]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {messageTab === "notifications" ? (
              <div className="space-y-3">
                {notifications.length ? (
                  notifications.map((item) => (
                    <MessageItem
                      key={item._id}
                      item={item}
                      onClick={() => handleOpenNotification(item)}
                    />
                  ))
                ) : (
                  <Card className="p-8 text-center text-[var(--muted)]">
                    {t("shell.notificationsEmpty")}
                  </Card>
                )}
              </div>
            ) : (
              <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
                <Card className="theme-card theme-card-border p-3">
                  <div className="space-y-2">
                    {threads.length ? (
                      threads.map((thread) => (
                        <MessageItem
                          key={thread.id}
                          type="message"
                          item={thread}
                          active={thread.id === selectedThreadId}
                          onClick={() => handleSelectThread(thread.id)}
                        />
                      ))
                    ) : (
                      <p className="p-4 text-sm text-[var(--muted)]">
                        {t("shell.messagesEmpty")}
                      </p>
                    )}
                  </div>
                </Card>

                <Card className="theme-card theme-card-border flex min-h-[420px] flex-col p-5">
                  <div className="border-b border-[var(--line)] pb-4">
                    <div className="theme-chip inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]">
                      <ThemeBadgeIcon />
                      {t("shell.directMessages")}
                    </div>
                    <p className="mt-3 font-semibold text-[var(--text)]">
                      {selectedThread?.name}
                    </p>
                    <p className="text-sm text-[var(--muted)]">
                      {t("shell.directMessages")}
                    </p>
                  </div>
                  <div className="flex-1 space-y-3 overflow-auto py-5">
                    {selectedThread?.messages.map((message) => (
                      <div
                        key={message.id}
                        className={`max-w-[80%] rounded-[1.5rem] px-4 py-3 text-sm leading-6 ${
                          message.from === "me"
                            ? "ml-auto bg-[var(--accent)] text-white shadow-[var(--button-shadow)]"
                            : "theme-chip text-[var(--text)]"
                        }`}
                      >
                        {message.text}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-end gap-3">
                    <textarea
                      rows={2}
                      value={composer}
                      onChange={(event) => setComposer(event.target.value)}
                      placeholder={t("shell.typeMessage")}
                      className="min-h-[56px] flex-1 rounded-[var(--radius-control)] border border-[var(--line)] bg-[var(--card)] px-4 py-3 text-[var(--text)] outline-none focus:border-[var(--accent)]"
                    />
                    <Button onClick={handleSendMessage}>{t("shell.send")}</Button>
                  </div>
                </Card>
              </div>
            )}
          </>
        ) : null}

        {activeTab === "profile" ? (
          <>
            {profile ? (
              <div className="space-y-6">
                <header className="theme-card theme-card-border rounded-[var(--radius-card)] border border-[var(--line)] bg-[var(--card-elevated)] px-5 py-5 shadow-[var(--shadow-soft)] sm:px-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                    {t("shell.yourSpace")}
                  </p>
                  <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">
                    {t("profile.mine")}
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                    {t("shell.profileHint")}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[var(--accent)]">
                    <ThemeSparkIcon />
                    <ThemeOrbIcon />
                    <ThemeBadgeIcon />
                  </div>
                </header>

                <ProfileCard
                  profile={profile}
                  stats={profileStats}
                  onOpenSettings={() => setSettingsOpen(true)}
                  onCreatePost={() => navigate("/posts/new")}
                />

                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
                      {t("shell.yourPosts")}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {t("profile.totalPosts", {
                        count: profilePagination.total || profilePosts.length
                      })}
                    </p>
                  </div>
                  <Button variant="secondary" onClick={() => navigate("/posts/new")}>
                    {t("common.createPost")}
                  </Button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {profilePosts.map((post) => (
                    <FeedCard key={post._id} post={post} currentUser={currentUser} />
                  ))}
                </div>

                {profilePagination.hasNextPage ? (
                  <div className="flex justify-center">
                    <Button onClick={loadMoreProfilePosts}>{t("common.loadMore")}</Button>
                  </div>
                ) : null}
              </div>
            ) : (
              <Card className="p-8 text-center text-[var(--muted)]">
                {t("common.loading")}
              </Card>
            )}
          </>
        ) : null}
      </div>

      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      {activeTab === "home" ? (
        <button
          type="button"
          onClick={() => navigate("/posts/new")}
          className="fixed bottom-[calc(var(--nav-height)+1rem)] right-4 z-40 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-[var(--button-shadow)] transition hover:-translate-y-0.5 sm:right-6"
        >
          {t("shell.floatingCompose")}
        </button>
      ) : null}
      <BottomNav
        activeTab={activeTab}
        unreadCount={unreadCount + threads.filter((thread) => thread.unread).length}
        onChange={setActiveTab}
      />
    </main>
  );
}
