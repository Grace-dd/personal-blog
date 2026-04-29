import { useState } from "react";
import CommentForm from "./CommentForm";
import LikeButton from "./LikeButton";

export default function CommentItem({
  comment,
  onReply,
  onEdit,
  onDelete,
  onToggleLike,
  isLoggedIn,
  currentUserId,
  level = 0
}) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [editing, setEditing] = useState(false);
  const isOwner = currentUserId && currentUserId === comment.user?._id;

  return (
    <div className={`rounded-[1.5rem] bg-slate-50 p-4 ${level > 0 ? "mt-4" : ""}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold text-slate-900">{comment.user?.username}</p>
          <p className="text-sm text-slate-500">
            {new Date(comment.createdAt).toLocaleString()}
          </p>
        </div>
        {isLoggedIn ? (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowReplyForm((prev) => !prev)}
              className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:border-slate-400"
            >
              Reply
            </button>
            {isOwner ? (
              <>
                <button
                  type="button"
                  onClick={() => setEditing((prev) => !prev)}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:border-slate-400"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(comment._id)}
                  className="rounded-full border border-rose-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-rose-600 transition hover:bg-rose-50"
                >
                  Delete
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </div>

      {editing ? (
        <div className="mt-4">
          <CommentForm
            compact
            initialValue={comment.content}
            placeholder="Update your comment"
            submitLabel="Save Comment"
            onCancel={() => setEditing(false)}
            onSubmit={async (content) => {
              await onEdit(comment._id, content);
              setEditing(false);
            }}
          />
        </div>
      ) : (
        <>
          <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-700">
            {comment.content}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <LikeButton
              liked={comment.interactions?.likedByCurrentUser}
              count={comment.interactions?.likesCount || 0}
              onClick={() => onToggleLike(comment._id)}
              disabled={!isLoggedIn}
            />
            {comment.isEdited ? (
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Edited
              </span>
            ) : null}
          </div>
        </>
      )}

      {showReplyForm ? (
        <div className="mt-4">
          <CommentForm
            compact
            placeholder={`Reply to ${comment.user?.username}`}
            submitLabel="Post Reply"
            onSubmit={async (content) => {
              await onReply(comment._id, content);
              setShowReplyForm(false);
            }}
          />
        </div>
      ) : null}

      {comment.replies?.length ? (
        <div className="mt-4 border-l border-slate-200 pl-4">
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply._id}
              comment={reply}
              onReply={onReply}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleLike={onToggleLike}
              isLoggedIn={isLoggedIn}
              currentUserId={currentUserId}
              level={level + 1}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
