import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Button from "./ui/Button";
import Card from "./ui/Card";
import MediaPreview from "./MediaPreview";

export default function PostCard({ post, canManage, onDelete }) {
  const { t } = useTranslation();
  const firstMedia = post.media?.[0];
  const extraMediaCount = Math.max((post.media?.length || 0) - 1, 0);

  return (
    <Card className="overflow-hidden">
      <div className="relative">
        {firstMedia ? (
          <MediaPreview item={firstMedia} />
        ) : (
          <div className="flex h-44 items-center justify-center bg-[var(--surface-strong)] text-sm uppercase tracking-[0.3em] text-[var(--muted)]">
            Text Post
          </div>
        )}
        {extraMediaCount ? (
          <span className="absolute right-4 top-4 rounded-full bg-[var(--accent)]/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            +{extraMediaCount} more
          </span>
        ) : null}
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            {post.status}
          </span>
          <span className="text-sm text-[var(--muted)]">
            {new Date(post.createdAt).toLocaleDateString()}
          </span>
        </div>

        <h2 className="mt-4 text-2xl font-bold text-[var(--text)]">{post.title}</h2>
        <p className="mt-3 min-h-18 text-[var(--muted)]">
          {post.summary || post.content}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {(post.tags || []).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[var(--surface-strong)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3 text-sm text-[var(--muted)]">
          <span className="rounded-full bg-[var(--surface-strong)] px-3 py-1">
            {t("feed.stats.likes", { count: post.interactions?.likesCount || 0 })}
          </span>
          <span className="rounded-full bg-[var(--surface-strong)] px-3 py-1">
            {t("feed.stats.comments", {
              count: post.interactions?.commentsCount || 0
            })}
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <div>
            <Link
              to={post.author?._id ? `/users/${post.author._id}` : "#"}
              className="text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
            >
              {post.author?.displayName || post.author?.username || "Unknown author"}
            </Link>
            <p className="text-sm text-[var(--muted)]">{post.author?.email}</p>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <Link to={`/posts/${post._id}`}>
              <Button className="px-4 py-2">{t("feed.manage.view")}</Button>
            </Link>
            <Button variant="ghost" className="px-4 py-2">
              {t("feed.manage.share")}
            </Button>
            {canManage ? (
              <>
                <Link to={`/posts/${post._id}/edit`}>
                  <Button variant="secondary" className="px-4 py-2">
                    {t("feed.manage.edit")}
                  </Button>
                </Link>
                <button
                  type="button"
                  onClick={() => onDelete(post._id)}
                  className="rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
                >
                  {t("feed.manage.delete")}
                </button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </Card>
  );
}
