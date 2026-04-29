export default function UserManagementTable({
  items,
  onRoleChange,
  onVisibilityChange
}) {
  return (
    <section className="rounded-[2rem] bg-white p-8 shadow-card">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead>
            <tr className="text-left text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              <th className="pb-4">User</th>
              <th className="pb-4">Role</th>
              <th className="pb-4">Profile</th>
              <th className="pb-4">Searchable</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((user) => (
              <tr key={user._id}>
                <td className="py-4 pr-4">
                  <p className="font-semibold text-slate-900">
                    {user.displayName || user.username}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{user.email}</p>
                </td>
                <td className="py-4 pr-4">
                  <select
                    value={user.role}
                    onChange={(event) => onRoleChange(user._id, event.target.value)}
                    className="rounded-2xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="py-4 pr-4">
                  <select
                    value={user.settings?.profileVisibility || "public"}
                    onChange={(event) =>
                      onVisibilityChange(user._id, {
                        profileVisibility: event.target.value
                      })
                    }
                    className="rounded-2xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="public">Public</option>
                    <option value="private">Private</option>
                  </select>
                </td>
                <td className="py-4">
                  <label className="inline-flex items-center gap-2 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      checked={Boolean(user.settings?.searchableProfile)}
                      onChange={(event) =>
                        onVisibilityChange(user._id, {
                          searchableProfile: event.target.checked
                        })
                      }
                    />
                    Enabled
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
