export default function PrivacySettingsCard({ value, onChange }) {
  const items = [
    {
      key: "showEmail",
      label: "Show email on profile",
      description: "Allow visitors to see your email address."
    },
    {
      key: "allowNotifications",
      label: "Enable notifications",
      description: "Receive interaction updates in your notification center."
    },
    {
      key: "searchableProfile",
      label: "Searchable profile",
      description: "Let people find you by name or email search."
    }
  ];

  return (
    <section className="rounded-[2rem] bg-white p-8 shadow-card">
      <h2 className="text-2xl font-bold text-slate-900">Privacy Settings</h2>
      <div className="mt-6 space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            Profile visibility
          </span>
          <select
            value={value.profileVisibility}
            onChange={(event) =>
              onChange({
                ...value,
                profileVisibility: event.target.value
              })
            }
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          >
            <option value="public">Public</option>
            <option value="private">Private</option>
          </select>
        </label>

        {items.map((item) => (
          <label
            key={item.key}
            className="flex items-start justify-between gap-4 rounded-[1.5rem] border border-slate-200 p-4"
          >
            <div>
              <p className="font-semibold text-slate-900">{item.label}</p>
              <p className="mt-1 text-sm text-slate-500">{item.description}</p>
            </div>
            <input
              type="checkbox"
              checked={Boolean(value[item.key])}
              onChange={(event) =>
                onChange({
                  ...value,
                  [item.key]: event.target.checked
                })
              }
              className="mt-1 h-5 w-5 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
          </label>
        ))}
      </div>
    </section>
  );
}
