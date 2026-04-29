import { Link } from "react-router-dom";

const moderationOptions = ["pending", "approved", "rejected"];

export default function ModerationTable({
  items,
  onModerate
}) {
  return (
    <section className="rounded-[2rem] bg-white p-8 shadow-card">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead>
            <tr className="text-left text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              <th className="pb-4">Post</th>
              <th className="pb-4">Author</th>
              <th className="pb-4">Status</th>
              <th className="pb-4">Moderation</th>
              <th className="pb-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((post) => (
              <tr key={post._id}>
                <td className="py-4 pr-4">
                  <p className="font-semibold text-slate-900">{post.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{post.summary || post.content?.slice(0, 80)}</p>
                </td>
                <td className="py-4 pr-4 text-sm text-slate-600">
                  {post.author?.displayName || post.author?.username}
                </td>
                <td className="py-4 pr-4">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase text-slate-600">
                    {post.status}
                  </span>
                </td>
                <td className="py-4 pr-4">
                  <div className="flex flex-wrap gap-2">
                    {moderationOptions.map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => onModerate(post._id, status)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                          post.moderationStatus === status
                            ? "bg-brand-600 text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </td>
                <td className="py-4">
                  <Link
                    to={`/posts/${post._id}`}
                    className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
