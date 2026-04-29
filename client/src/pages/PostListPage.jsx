import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchCurrentUser } from "../services/authService";
import { deletePost, getPosts } from "../services/postService";
import PostCard from "../components/PostCard";

export default function PostListPage() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const isLoggedIn = Boolean(localStorage.getItem("blog_token"));

  useEffect(() => {
    loadPage();
  }, []);

  const loadPage = async () => {
    setLoading(true);
    setError("");

    try {
      const postsResponse = await getPosts();
      setPosts(postsResponse.data);

      if (localStorage.getItem("blog_token")) {
        const userResponse = await fetchCurrentUser();
        setCurrentUser(userResponse.data);
      }
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  const myPostIds = useMemo(
    () =>
      new Set(
        posts
          .filter(
            (post) => post.author?._id === (currentUser?._id || currentUser?.id)
          )
          .map((post) => post._id)
      ),
    [posts, currentUser]
  );

  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((post) => post._id !== id));
      setMessage("Post deleted successfully");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to delete post");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("blog_token");
    setCurrentUser(null);
    navigate("/auth");
  };

  return (
    <main className="min-h-screen bg-transparent px-6 py-8">
      <div className="mx-auto max-w-7xl">
        <header className="rounded-[2rem] bg-slate-950 px-8 py-8 text-white shadow-card">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-200">
                Content Publishing
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
                Publish text, image, video, and audio posts from one workspace.
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-300">
                The publishing module now supports rich text content, media upload,
                CRUD management, and direct media URLs returned from the backend.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to={isLoggedIn ? "/posts/new" : "/auth"}
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                {isLoggedIn ? "Create Post" : "Login to Publish"}
              </Link>
              {isLoggedIn ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Logout
                </button>
              ) : null}
            </div>
          </div>
        </header>

        {message ? (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {message}
          </div>
        ) : null}

        {error ? (
          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        ) : null}

        {loading ? (
          <div className="mt-8 rounded-[2rem] bg-white p-8 shadow-card">
            <p className="text-slate-600">Loading posts...</p>
          </div>
        ) : (
          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            {posts.length ? (
              posts.map((post) => (
                <PostCard
                  key={post._id}
                  post={post}
                  canManage={myPostIds.has(post._id)}
                  onDelete={handleDelete}
                />
              ))
            ) : (
              <div className="rounded-[2rem] bg-white p-8 shadow-card">
                <h2 className="text-2xl font-bold text-slate-900">No posts yet</h2>
                <p className="mt-3 text-slate-600">
                  Create the first post to test the publishing workflow.
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
