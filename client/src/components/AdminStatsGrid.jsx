export default function AdminStatsGrid({ stats = {} }) {
  const cards = [
    { label: "Total Users", value: stats.totalUsers || 0 },
    { label: "Total Posts", value: stats.totalPosts || 0 },
    { label: "Pending Review", value: stats.pendingPosts || 0 },
    { label: "Approved Posts", value: stats.approvedPosts || 0 },
    { label: "Rejected Posts", value: stats.rejectedPosts || 0 },
    { label: "Unread Alerts", value: stats.unreadNotifications || 0 }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => (
        <div key={card.label} className="rounded-[1.5rem] bg-white p-6 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            {card.label}
          </p>
          <p className="mt-4 text-4xl font-bold text-slate-900">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
