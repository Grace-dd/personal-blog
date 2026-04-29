export default function MessageReminder({ items, onDismiss }) {
  if (!items.length) {
    return null;
  }

  return (
    <div className="fixed right-3 top-3 z-50 flex w-[calc(100%-1.5rem)] max-w-sm flex-col gap-3 sm:right-6 sm:top-6">
      {items.map((item) => (
        <div
          key={item._id}
          className="rounded-[1.5rem] border border-[var(--line)] bg-[color:var(--card-elevated)]/95 p-4 shadow-[var(--shadow-soft)] backdrop-blur"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                New Notification
              </p>
              <p className="mt-2 font-semibold text-[var(--text)]">{item.message}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {item.actor?.username} · {new Date(item.createdAt).toLocaleTimeString()}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(item._id)}
              className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]"
            >
              Dismiss
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
