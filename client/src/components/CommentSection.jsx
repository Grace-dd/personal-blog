import CommentForm from "./CommentForm";
import CommentItem from "./CommentItem";

export default function CommentSection({
  comments,
  total,
  isLoggedIn,
  currentUserId,
  onCreateComment,
  onReply,
  onEdit,
  onDelete,
  onToggleLike,
  loading
}) {
  return (
    <section className="mt-10 rounded-[2rem] bg-white p-8 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">
            Discussion
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            Comments ({total})
          </h2>
        </div>
      </div>

      <div className="mt-6">
        {isLoggedIn ? (
          <CommentForm
            placeholder="Share your thoughts about this post"
            submitLabel="Post Comment"
            onSubmit={onCreateComment}
          />
        ) : (
          <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-4 text-slate-600">
            Login first to like posts and join the conversation.
          </div>
        )}
      </div>

      <div className="mt-8 space-y-4">
        {loading ? (
          <div className="rounded-[1.5rem] bg-slate-50 p-5 text-slate-600">
            Loading comments...
          </div>
        ) : comments.length ? (
          comments.map((comment) => (
            <CommentItem
              key={comment._id}
              comment={comment}
              onReply={onReply}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleLike={onToggleLike}
              isLoggedIn={isLoggedIn}
              currentUserId={currentUserId}
            />
          ))
        ) : (
          <div className="rounded-[1.5rem] bg-slate-50 p-5 text-slate-600">
            No comments yet. Start the conversation.
          </div>
        )}
      </div>
    </section>
  );
}
