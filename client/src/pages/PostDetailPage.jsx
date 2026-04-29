import { useCallback, useEffect, useMemo, useReducer } from "react";
import { Link, useParams } from "react-router-dom";
import CommentSection from "../components/CommentSection";
import LikeButton from "../components/LikeButton";
import { useRealtimeStream } from "../hooks/useRealtimeStream";
import MediaPreview from "../components/MediaPreview";
import { fetchCurrentUser } from "../services/authService";
import {
  createPostComment,
  deletePostComment,
  getPostComments,
  toggleCommentLike,
  togglePostLike,
  updatePostComment
} from "../services/interactionService";
import { getPostById } from "../services/postService";
import {
  insertCommentIntoTree,
  removeCommentFromTree,
  updateCommentInTree,
  updateCommentInteractionsInTree
} from "../utils/commentTree";

const initialState = {
  post: null,
  currentUser: null,
  comments: [],
  commentsLoading: true,
  loading: true,
  liking: false,
  error: "",
  feedback: ""
};

const reducer = (state, action) => {
  switch (action.type) {
    case "LOAD_START":
      return { ...state, loading: true, error: "", feedback: "" };
    case "LOAD_SUCCESS":
      return {
        ...state,
        loading: false,
        post: action.payload.post,
        currentUser: action.payload.currentUser
      };
    case "LOAD_ERROR":
      return {
        ...state,
        loading: false,
        commentsLoading: false,
        error: action.payload
      };
    case "COMMENTS_START":
      return { ...state, commentsLoading: true };
    case "COMMENTS_SUCCESS":
      return {
        ...state,
        commentsLoading: false,
        comments: action.payload
      };
    case "LIKE_START":
      return { ...state, liking: true, feedback: "" };
    case "LIKE_SUCCESS":
      return {
        ...state,
        liking: false,
        post: {
          ...state.post,
          interactions: {
            ...state.post.interactions,
            ...action.payload
          }
        }
      };
    case "COMMENT_ADDED":
      return {
        ...state,
        comments: insertCommentIntoTree(state.comments, action.payload.comment),
        post: {
          ...state.post,
          interactions: {
            ...state.post.interactions,
            commentsCount: action.payload.commentsCount
          }
        },
        feedback: "Comment posted successfully"
      };
    case "COMMENT_UPDATED":
      return {
        ...state,
        comments: updateCommentInTree(state.comments, action.payload),
        feedback: "Comment updated successfully"
      };
    case "COMMENT_DELETED":
      return {
        ...state,
        comments: removeCommentFromTree(state.comments, action.payload.commentId),
        post: {
          ...state.post,
          interactions: {
            ...state.post.interactions,
            commentsCount: action.payload.commentsCount
          }
        },
        feedback: "Comment deleted successfully"
      };
    case "COMMENT_LIKE_UPDATED":
      return {
        ...state,
        comments: updateCommentInteractionsInTree(
          state.comments,
          action.payload.commentId,
          action.payload.interactions
        )
      };
    case "POST_INTERACTION_SYNC":
      return {
        ...state,
        post: {
          ...state.post,
          interactions: {
            ...state.post.interactions,
            ...action.payload
          }
        }
      };
    case "SET_FEEDBACK":
      return { ...state, feedback: action.payload };
    default:
      return state;
  }
};

export default function PostDetailPage() {
  const { id } = useParams();
  const [state, dispatch] = useReducer(reducer, initialState);
  const isLoggedIn = Boolean(localStorage.getItem("blog_token"));

  const post = state.post;
  const currentUser = state.currentUser;
  const currentUserId = currentUser?._id || currentUser?.id || "";

  useEffect(() => {
    const loadPost = async () => {
      try {
        dispatch({ type: "LOAD_START" });
        const [postResponse, commentsResponse, currentUserResponse] = await Promise.all([
          getPostById(id),
          getPostComments(id),
          isLoggedIn ? fetchCurrentUser().catch(() => null) : Promise.resolve(null)
        ]);

        dispatch({
          type: "LOAD_SUCCESS",
          payload: {
            post: postResponse.data,
            currentUser: currentUserResponse?.data || null
          }
        });
        dispatch({
          type: "COMMENTS_SUCCESS",
          payload: commentsResponse.data.items
        });
      } catch (requestError) {
        dispatch({
          type: "LOAD_ERROR",
          payload: requestError.response?.data?.message || "Failed to load post"
        });
      }
    };

    loadPost();
  }, [id, isLoggedIn]);

  const commentCount = useMemo(
    () => post?.interactions?.commentsCount || 0,
    [post?.interactions?.commentsCount]
  );

  const handleRealtimeEvent = useCallback((eventName, payload) => {
    if (payload.postId && payload.postId !== id) {
      return;
    }

    switch (eventName) {
      case "post:interaction":
        dispatch({ type: "POST_INTERACTION_SYNC", payload: payload.interactions });
        break;
      case "comment:created":
        dispatch({ type: "COMMENT_ADDED", payload });
        break;
      case "comment:updated":
        dispatch({ type: "COMMENT_UPDATED", payload: payload.comment });
        break;
      case "comment:deleted":
        dispatch({ type: "COMMENT_DELETED", payload });
        break;
      case "comment:liked":
        dispatch({
          type: "COMMENT_LIKE_UPDATED",
          payload: {
            commentId: payload.commentId,
            interactions: payload.interactions
          }
        });
        break;
      default:
        break;
    }
  }, [id]);

  useRealtimeStream({
    enabled: true,
    postId: id,
    onEvent: handleRealtimeEvent
  });

  const handleToggleLike = async () => {
    if (!isLoggedIn) {
      dispatch({ type: "SET_FEEDBACK", payload: "Please login first to like posts" });
      return;
    }

    try {
      dispatch({ type: "LIKE_START" });
      const response = await togglePostLike(id);
      dispatch({
        type: "LIKE_SUCCESS",
        payload: response.data
      });
    } catch (requestError) {
      dispatch({
        type: "SET_FEEDBACK",
        payload: requestError.response?.data?.message || "Failed to update like"
      });
    }
  };

  const handleCreateComment = async (content) => {
    try {
      const response = await createPostComment(id, { content });
      dispatch({
        type: "COMMENT_ADDED",
        payload: response.data
      });
    } catch (requestError) {
      throw new Error(
        requestError.response?.data?.message || "Failed to post comment"
      );
    }
  };

  const handleReply = async (parentComment, content) => {
    try {
      const response = await createPostComment(id, { content, parentComment });
      dispatch({
        type: "COMMENT_ADDED",
        payload: response.data
      });
    } catch (requestError) {
      throw new Error(
        requestError.response?.data?.message || "Failed to post reply"
      );
    }
  };

  const handleEditComment = async (commentId, content) => {
    try {
      const response = await updatePostComment(id, commentId, { content });
      dispatch({ type: "COMMENT_UPDATED", payload: response.data.comment });
    } catch (requestError) {
      throw new Error(
        requestError.response?.data?.message || "Failed to update comment"
      );
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      const response = await deletePostComment(id, commentId);
      dispatch({ type: "COMMENT_DELETED", payload: response.data });
    } catch (requestError) {
      dispatch({
        type: "SET_FEEDBACK",
        payload: requestError.response?.data?.message || "Failed to delete comment"
      });
    }
  };

  const handleToggleCommentLike = async (commentId) => {
    if (!isLoggedIn) {
      dispatch({
        type: "SET_FEEDBACK",
        payload: "Please login first to like comments"
      });
      return;
    }

    try {
      const response = await toggleCommentLike(id, commentId);
      dispatch({
        type: "COMMENT_LIKE_UPDATED",
        payload: {
          commentId,
          interactions: {
            likesCount: response.data.likesCount,
            likedByCurrentUser: response.data.likedByCurrentUser
          }
        }
      });
    } catch (requestError) {
      dispatch({
        type: "SET_FEEDBACK",
        payload: requestError.response?.data?.message || "Failed to update comment like"
      });
    }
  };

  if (state.loading) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="rounded-[2rem] bg-white p-8 shadow-card">Loading post...</div>
      </main>
    );
  }

  if (state.error || !post) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="rounded-[2rem] border border-rose-200 bg-rose-50 p-8 text-rose-700">
          {state.error || "Post not found"}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <article className="rounded-[2rem] bg-white p-8 shadow-card md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
          >
            Back
          </Link>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-brand-700">
            {post.status}
          </span>
        </div>

        <h1 className="mt-6 text-4xl font-bold text-slate-900">{post.title}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">{post.summary}</p>

        <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-500">
          <Link to={post.author?._id ? `/users/${post.author._id}` : "#"}>
            By {post.author?.username}
          </Link>
          <span>{post.author?.email}</span>
          <span>{new Date(post.createdAt).toLocaleString()}</span>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <LikeButton
            liked={post.interactions?.likedByCurrentUser}
            count={post.interactions?.likesCount || 0}
            onClick={handleToggleLike}
            disabled={state.liking}
          />
          <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
            {commentCount} comments
          </span>
          {currentUser ? (
            <span className="rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
              Logged in as {currentUser.username}
            </span>
          ) : null}
        </div>

        {state.feedback ? (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {state.feedback}
          </div>
        ) : null}

        <div className="prose prose-slate mt-8 max-w-none whitespace-pre-wrap text-slate-700">
          {post.content}
        </div>

        {post.media?.length ? (
          <section className="mt-10">
            <h2 className="text-2xl font-bold text-slate-900">Attached media</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {post.media.map((item) => (
                <div key={item._id || item.url} className="rounded-[1.5rem] bg-slate-50 p-3">
                  <MediaPreview item={item} />
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </article>

      <CommentSection
        comments={state.comments}
        total={commentCount}
        isLoggedIn={isLoggedIn}
        currentUserId={currentUserId}
        onCreateComment={handleCreateComment}
        onReply={handleReply}
        onEdit={handleEditComment}
        onDelete={handleDeleteComment}
        onToggleLike={handleToggleCommentLike}
        loading={state.commentsLoading}
      />
    </main>
  );
}
