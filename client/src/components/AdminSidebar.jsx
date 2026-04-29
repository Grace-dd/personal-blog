export default function AdminSidebar({ section, onChange }) {
  const items = [
    { id: "overview", label: "Overview" },
    { id: "moderation", label: "Content Review" },
    { id: "users", label: "Users" },
    { id: "logs", label: "Logs" }
  ];

  return (
    <aside className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-card">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">
        Admin
      </p>
      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
              section === item.id
                ? "bg-white text-slate-950"
                : "bg-white/5 text-white hover:bg-white/10"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </aside>
  );
}
