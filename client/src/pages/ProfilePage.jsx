import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import AppNavbar from "../components/AppNavbar";
import MessageReminder from "../components/MessageReminder";
import PostCard from "../components/PostCard";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useNotifications } from "../hooks/useNotifications";
import { fetchCurrentUser, fetchUserContent } from "../services/authService";

export default function ProfilePage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const isLoggedIn = Boolean(localStorage.getItem("blog_token"));
  const { reminders, dismissReminder } = useNotifications({ enabled: isLoggedIn });
  const [profile, setProfile] = useState(null);
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    hasNextPage: false,
    total: 0
  });
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      setError("");

      try {
        const currentUserResponse = isLoggedIn
          ? await fetchCurrentUser().catch(() => null)
          : null;
        const viewer = currentUserResponse?.data || null;
        setCurrentUser(viewer);
        const targetId = id || viewer?._id || viewer?.id;
        const ownProfile = targetId && viewer && targetId === (viewer._id || viewer.id);

        if (!targetId) {
          setError("Please login first to view your profile");
          setLoading(false);
          return;
        }

        const response = await fetchUserContent(targetId, {
          page: 1,
          limit: 6,
          status: ownProfile ? "all" : "published"
        });
        setProfile(response.data.profile);
        setItems(response.data.items);
        setPagination(response.data.pagination);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [id, isLoggedIn]);

  const isOwner = useMemo(
    () => Boolean(profile && currentUser && profile._id === (currentUser._id || currentUser.id)),
    [profile, currentUser]
  );

  const loadMore = async () => {
    if (!pagination.hasNextPage || loadingMore || !profile) {
      return;
    }

    setLoadingMore(true);
    try {
      const response = await fetchUserContent(profile._id, {
        page: pagination.page + 1,
        limit: 6,
        status: isOwner ? "all" : "published"
      });
      setItems((prev) => [...prev, ...response.data.items]);
      setPagination(response.data.pagination);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to load more content");
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <main className="min-h-screen pb-10">
      <MessageReminder items={reminders} onDismiss={dismissReminder} />
      <AppNavbar
        currentUser={currentUser}
        rightSlot={
          isOwner ? (
            <Link to="/settings">
              <Button>{t("profile.editProfile")}</Button>
            </Link>
          ) : null
        }
      />

      <div className="mx-auto max-w-7xl px-6">
        {loading ? (
          <Card className="p-8">{t("common.loading")}</Card>
        ) : error || !profile ? (
          <Card className="p-8 text-rose-700">{error || "Profile not found"}</Card>
        ) : (
          <>
            <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
              <Card className="h-fit p-8">
                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-[1.75rem] bg-[var(--surface-strong)] text-3xl font-bold uppercase text-[var(--text)]">
                  {profile.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt={profile.displayName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    profile.displayName?.slice(0, 1) || profile.username?.slice(0, 1)
                  )}
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                  {isOwner ? t("profile.mine") : t("profile.author")}
                </p>
                <h1 className="mt-3 text-3xl font-bold text-[var(--text)]">
                  {profile.displayName}
                </h1>
                <p className="mt-2 text-[var(--muted)]">@{profile.username}</p>
                {profile.email ? (
                  <p className="mt-2 text-sm text-[var(--muted)]">{profile.email}</p>
                ) : null}
                <p className="mt-5 leading-7 text-[var(--muted)]">
                  {profile.bio || t("profile.emptyBio")}
                </p>
              </Card>

              <Card className="p-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                      {t("profile.userContent")}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-[var(--text)]">
                      {t("profile.postsTitle", { name: profile.displayName })}
                    </h2>
                  </div>
                  <p className="text-sm text-[var(--muted)]">
                    {t("profile.totalPosts", { count: pagination.total })}
                  </p>
                </div>

                {items.length ? (
                  <>
                    <div className="mt-6 grid gap-6 xl:grid-cols-2">
                      {items.map((post) => (
                        <PostCard key={post._id} post={post} canManage={false} onDelete={() => {}} />
                      ))}
                    </div>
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
                  <p className="mt-6 text-[var(--muted)]">{t("profile.empty")}</p>
                )}
              </Card>
            </div>

            <div className="mt-6">
              <Link to="/">
                <Button variant="ghost">{t("common.back")}</Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
