export default function AdminLogTable({ items }) {
  return (
    <section className="rounded-[2rem] bg-white p-8 shadow-card">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead>
            <tr className="text-left text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              <th className="pb-4">Time</th>
              <th className="pb-4">Actor</th>
              <th className="pb-4">Action</th>
              <th className="pb-4">Target</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((log) => (
              <tr key={log._id}>
                <td className="py-4 pr-4 text-sm text-slate-500">
                  {new Date(log.createdAt).toLocaleString()}
                </td>
                <td className="py-4 pr-4 text-sm text-slate-700">
                  {log.actor?.displayName || log.actor?.username}
                </td>
                <td className="py-4 pr-4">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase text-slate-600">
                    {log.action}
                  </span>
                </td>
                <td className="py-4 text-sm text-slate-600">
                  {log.targetType}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
