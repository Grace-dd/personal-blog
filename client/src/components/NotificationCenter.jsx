import { Link } from "react-router-dom";

import Button from "./ui/Button";
import Card from "./ui/Card";

export default function NotificationCenter({
  notifications,
  unreadCount,
  onMarkRead,
  onMarkAllRead
}) {
  return (
    <main className="page-wrap py-6 sm:py-10">
      <Card className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
              Notification Center
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">
              Updates from your blog interactions
            </h1>
            <p className="mt-2 text-[var(--muted)]">Unread notifications: {unreadCount}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to="/">
              <Button variant="secondary">Back</Button>
            </Link>
            <Button onClick={onMarkAllRead}>Mark all as read</Button>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {notifications.length ? (
            notifications.map((item) => (
              <div
                key={item._id}
                className={`rounded-[1.5rem] border p-5 transition ${
                  item.read
                    ? "border-[var(--line)] bg-[var(--surface-muted)]"
                    : "border-[var(--accent)]/20 bg-[var(--accent-soft)]"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-[var(--text)]">{item.message}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {item.actor?.username} · {new Date(item.createdAt).toLocaleString()}
                    </p>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                      Post: {item.post?.title || "Untitled"}
                    </p>
                  </div>
                  {!item.read ? (
                    <Button
                      variant="secondary"
                      className="px-3 py-2 text-xs"
                      onClick={() => onMarkRead(item._id)}
                    >
                      Mark read
                    </Button>
                  ) : (
                    <span className="rounded-full bg-[var(--card-elevated)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                      Read
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-[1.5rem] bg-[var(--surface-muted)] p-5 text-[var(--muted)]">
              No notifications yet.
            </div>
          )}
        </div>
      </Card>
    </main>
  );
}
