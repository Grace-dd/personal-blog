import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import AppNavbar from "../components/AppNavbar";
import FeedFilters from "../components/FeedFilters";
import FeedSkeleton from "../components/FeedSkeleton";
import MessageReminder from "../components/MessageReminder";
import PostCard from "../components/PostCard";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useNotifications } from "../hooks/useNotifications";
import { fetchCurrentUser } from "../services/authService";
import { deletePost } from "../services/postService";
import { useFeed } from "../hooks/useFeed";

export default function PostFeedPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("blog_token"));
  const {
    items,
    pagination,
    filters,
    tags,
    loading,
    loadingMore,
    error,
    initialized,
    loadFeed,
    loadMore,
    removePostFromFeed,
    loadTags
  } = useFeed();
  const { reminders, dismissReminder } = useNotifications({ enabled: isLoggedIn });
  const [currentUser, setCurrentUser] = useState(null);
  const [message, setMessage] = useState("");
  const [draftFilters, setDraftFilters] = useState(filters);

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
    loadTags();
  }, [initialized, loadFeed, loadTags]);

  useEffect(() => {
    setDraftFilters(filters);
  }, [filters]);

  useEffect(() => {
    if (!isLoggedIn) {
      setCurrentUser(null);
      return;
    }

    fetchCurrentUser()
      .then((response) => setCurrentUser(response.data))
      .catch(() => {
        localStorage.removeItem("blog_token");
        localStorage.removeItem("blog_user");
      });
  }, [isLoggedIn]);

  const myPostIds = useMemo(
    () =>
      new Set(
        items
          .filter(
            (post) => post.author?._id === (currentUser?._id || currentUser?.id)
          )
          .map((post) => post._id)
      ),
    [items, currentUser]
  );

  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      removePostFromFeed(id);
      setMessage("Post deleted successfully");
    } catch (requestError) {
      setMessage(requestError.response?.data?.message || "Failed to delete post");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("blog_token");
    localStorage.removeItem("blog_user");
    setCurrentUser(null);
    navigate("/auth");
  };

  return (
    <main className="min-h-screen pb-10">
      <MessageReminder items={reminders} onDismiss={dismissReminder} />
      <AppNavbar
        currentUser={currentUser}
        rightSlot={
          currentUser ? (
            <>
              {currentUser.role === "admin" ? (
                <Link to="/admin">
                  <Button variant="secondary">{t("common.admin")}</Button>
                </Link>
              ) : null}
              <Button variant="ghost" onClick={handleLogout}>
                {t("common.logout")}
              </Button>
            </>
          ) : (
            <Link to="/auth">
              <Button>{t("common.login")}</Button>
            </Link>
          )
        }
      />

      <div className="mx-auto max-w-7xl px-6">
        <Card className="mb-8 overflow-hidden p-8 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
                {t("feed.eyebrow")}
              </p>
              <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-[var(--text)] md:text-6xl">
                {t("feed.title")}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
                {t("feed.description")}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to={isLoggedIn ? "/posts/new" : "/auth"}>
                <Button>{t("feed.write")}</Button>
              </Link>
              {currentUser ? (
                <Link to="/profile">
                  <Button variant="secondary">{t("common.profile")}</Button>
                </Link>
              ) : null}
            </div>
          </div>
        </Card>

        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
          <div className="space-y-6">
            <FeedFilters
              value={draftFilters}
              tags={tags}
              onChange={setDraftFilters}
              onSearchSubmit={(nextFilters) => {
                setMessage("");
                loadFeed(nextFilters);
              }}
              canViewAllStatuses={isLoggedIn}
            />

            <Card className="p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                {t("feed.stateTitle")}
              </p>
              <div className="mt-4 space-y-3 text-sm text-[var(--muted)]">
                <p>{t("feed.totalPosts", { count: pagination.total })}</p>
                <p>{t("feed.currentPage", { page: pagination.page })}</p>
                <p>{t("feed.loadedItems", { count: items.length })}</p>
                <p>{t("feed.sortMode", { value: filters.sortBy })}</p>
                <p>{t("feed.keyword", { value: filters.q || "none" })}</p>
                <p>{t("feed.author", { value: filters.authorQuery || "none" })}</p>
                <p>{t("feed.tag", { value: filters.tag || "none" })}</p>
              </div>
            </Card>
          </div>

          <div>
            {message ? (
              <div className="mb-6 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {message}
              </div>
            ) : null}

            {error ? (
              <div className="mb-6 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            ) : null}

            {loading ? (
              <FeedSkeleton />
            ) : items.length ? (
              <>
                <section className="grid gap-6 xl:grid-cols-2">
                  {items.map((post) => (
                    <PostCard
                      key={post._id}
                      post={post}
                      canManage={myPostIds.has(post._id)}
                      onDelete={handleDelete}
                    />
                  ))}
                </section>

                <div className="mt-8 flex justify-center">
                  {pagination.hasNextPage ? (
                    <Button onClick={loadMore} disabled={loadingMore}>
                      {loadingMore ? t("common.loading") : t("common.loadMore")}
                    </Button>
                  ) : (
                    <Card className="rounded-full px-5 py-3 text-sm text-[var(--muted)]">
                      {t("common.noMore")}
                    </Card>
                  )}
                </div>
              </>
            ) : (
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-[var(--text)]">
                  {t("feed.emptyTitle")}
                </h2>
                <p className="mt-3 text-[var(--muted)]">{t("feed.emptyDescription")}</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
