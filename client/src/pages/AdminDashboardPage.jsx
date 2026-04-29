import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminLogTable from "../components/AdminLogTable";
import AdminSidebar from "../components/AdminSidebar";
import AdminStatsGrid from "../components/AdminStatsGrid";
import ModerationTable from "../components/ModerationTable";
import UserManagementTable from "../components/UserManagementTable";
import {
  getAdminDashboard,
  getAdminLogs,
  getAdminPosts,
  getAdminUsers,
  moderateAdminPost,
  updateAdminUserRole,
  updateAdminUserVisibility
} from "../services/adminService";

export default function AdminDashboardPage() {
  const [section, setSection] = useState("overview");
  const [stats, setStats] = useState({});
  const [recentLogs, setRecentLogs] = useState([]);
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadAdminData = async () => {
      setLoading(true);
      setError("");

      try {
        const [dashboardResponse, postsResponse, usersResponse, logsResponse] =
          await Promise.all([
            getAdminDashboard(),
            getAdminPosts({ page: 1, limit: 10 }),
            getAdminUsers({ page: 1, limit: 10 }),
            getAdminLogs({ page: 1, limit: 10 })
          ]);

        setStats(dashboardResponse.data.stats);
        setRecentLogs(dashboardResponse.data.recentLogs);
        setPosts(postsResponse.data.items);
        setUsers(usersResponse.data.items);
        setLogs(logsResponse.data.items);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Failed to load admin data");
      } finally {
        setLoading(false);
      }
    };

    loadAdminData();
  }, []);

  const handleModerate = async (postId, moderationStatus) => {
    try {
      const response = await moderateAdminPost(postId, { moderationStatus });
      setPosts((prev) =>
        prev.map((item) => (item._id === postId ? response.data : item))
      );
      setMessage(`Post marked as ${moderationStatus}`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to moderate post");
    }
  };

  const handleRoleChange = async (userId, role) => {
    try {
      const response = await updateAdminUserRole(userId, { role });
      setUsers((prev) =>
        prev.map((item) => (item._id === userId ? response.data : item))
      );
      setMessage("User role updated successfully");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to update user role");
    }
  };

  const handleVisibilityChange = async (userId, payload) => {
    try {
      const response = await updateAdminUserVisibility(userId, payload);
      setUsers((prev) =>
        prev.map((item) => (item._id === userId ? response.data : item))
      );
      setMessage("User visibility updated successfully");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Failed to update user visibility"
      );
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-wrap gap-3">
        <Link
          to="/"
          className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
        >
          Back
        </Link>
      </div>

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

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <AdminSidebar section={section} onChange={setSection} />

        <section className="space-y-8">
          {loading ? (
            <div className="rounded-[2rem] bg-white p-8 shadow-card">Loading admin dashboard...</div>
          ) : null}

          {!loading && section === "overview" ? (
            <>
              <AdminStatsGrid stats={stats} />
              <AdminLogTable items={recentLogs} />
            </>
          ) : null}

          {!loading && section === "moderation" ? (
            <ModerationTable items={posts} onModerate={handleModerate} />
          ) : null}

          {!loading && section === "users" ? (
            <UserManagementTable
              items={users}
              onRoleChange={handleRoleChange}
              onVisibilityChange={handleVisibilityChange}
            />
          ) : null}

          {!loading && section === "logs" ? <AdminLogTable items={logs} /> : null}
        </section>
      </div>
    </main>
  );
}
