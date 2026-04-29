import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { togglePostLike } from "../services/interactionService";
import { toggleSavePost } from "../services/postService";
import MediaPreview from "./MediaPreview";
import Card from "./ui/Card";
import {
  CommentIcon,
  HeartIcon,
  ShareIcon,
  ThemeBadgeIcon,
  ThemeOrbIcon,
  ThemeSparkIcon,
  ThemeTagIcon
} from "./icons/AppIcons";

export default function FeedCard({ post, currentUser }) {
  const { t } = useTranslation();
  const [liked, setLiked] = useState(Boolean(post.interactions?.likedByCurrentUser));
  const [likesCount, setLikesCount] = useState(post.interactions?.likesCount || 0);
  const [saved, setSaved] = useState(Boolean(post.experience?.savedByCurrentUser));
  const [savesCount, setSavesCount] = useState(post.savesCount || 0);
  const [animating, setAnimating] = useState(false);
  const avatarLabel = useMemo(
    () => (post.author?.displayName || post.author?.username || "U").slice(0, 1),
    [post.author]
  );

  const handleLike = async () => {
    if (!currentUser) {
      return;
    }

    setAnimating(true);
    setTimeout(() => setAnimating(false), 180);

    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikesCount((prev) => prev + (nextLiked ? 1 : -1));

    try {
      const response = await togglePostLike(post._id);
      setLiked(response.data.likedByCurrentUser);
      setLikesCount(response.data.likesCount);
    } catch {
      setLiked((prev) => !prev);
      setLikesCount((prev) => prev + (nextLiked ? -1 : 1));
    }
  };

  const handleSave = async () => {
    if (!currentUser) {
      return;
    }

    const nextSaved = !saved;
    setSaved(nextSaved);
    setSavesCount((prev) => prev + (nextSaved ? 1 : -1));

    try {
      const response = await toggleSavePost(post._id);
      setSaved(response.data.saved);
      setSavesCount(response.data.savesCount);
    } catch {
      setSaved((prev) => !prev);
      setSavesCount((prev) => prev + (nextSaved ? -1 : 1));
    }
  };

  return (
    <Card className="theme-card theme-card-border theme-card-hover overflow-hidden p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <Link to={post.author?._id ? `/users/${post.author._id}` : "#"}>
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[var(--surface-strong)] text-sm font-bold uppercase text-[var(--text)]">
            {post.author?.avatarUrl ? (
              <img
                src={post.author.avatarUrl}
                alt={post.author.displayName || post.author.username}
                className="h-full w-full object-cover"
              />
            ) : (
              avatarLabel
            )}
          </div>
        </Link>
        <div className="min-w-0">
          <Link
            to={post.author?._id ? `/users/${post.author._id}` : "#"}
            className="block truncate font-semibold text-[var(--text)]"
          >
            {post.author?.displayName || post.author?.username}
          </Link>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
            <span>{new Date(post.createdAt).toLocaleString()}</span>
            <span className="theme-chip inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold">
              <ThemeSparkIcon className="h-3.5 w-3.5" />
              {post.media?.length ? "Media" : "Text"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <h3 className="break-words text-xl font-semibold leading-8 text-[var(--text)]">
            {post.title}
          </h3>
          <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {post.summary || post.content}
          </p>
        </div>

        {post.media?.length ? (
          <div className="overflow-hidden rounded-[1.5rem] bg-[var(--surface-strong)]">
            <MediaPreview item={post.media[0]} />
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleLike}
              className={`theme-action inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-3 py-2 text-sm font-semibold transition ${
                liked
                  ? "bg-rose-50 text-rose-600"
                  : "bg-[var(--surface-strong)] text-[var(--muted)] hover:text-[var(--text)]"
              } ${animating ? "scale-110" : "scale-100"}`}
            >
              <HeartIcon filled={liked} active={liked} />
              <span>{likesCount}</span>
            </button>

            <Link
              to={`/posts/${post._id}`}
              className="theme-action inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--surface-strong)] px-3 py-2 text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--text)]"
            >
              <CommentIcon />
              <span>{post.interactions?.commentsCount || 0}</span>
            </Link>

            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(`${window.location.origin}/posts/${post._id}`)}
              className="theme-action inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--surface-strong)] px-3 py-2 text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--text)]"
            >
              <ShareIcon />
              <span>{t("feed.manage.share")}</span>
            </button>

            {currentUser ? (
              <button
                type="button"
                onClick={handleSave}
                className={`theme-action inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-3 py-2 text-sm font-semibold transition ${
                  saved
                    ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                    : "bg-[var(--surface-strong)] text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                <ThemeBadgeIcon />
                <span>{saved ? t("common.savedItem") : t("common.saveItem")}</span>
                <span>{savesCount}</span>
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex flex-wrap gap-2">
              {(post.tags || []).slice(0, 2).map((tag) => (
                <span
                  key={`${post._id}-${tag}`}
                  className="theme-chip inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[var(--text)]"
                >
                  <ThemeTagIcon />
                  {tag}
                </span>
              ))}
            </div>

            <Link
              to={`/posts/${post._id}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]"
            >
              <ThemeOrbIcon />
              {t("feed.manage.view")}
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
