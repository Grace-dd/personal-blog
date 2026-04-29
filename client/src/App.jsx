import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import MainInterfacePage from "./pages/MainInterfacePage";
import PostEditorPage from "./pages/PostEditorPage";
import PostDetailPage from "./pages/PostDetailPage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import SplashScreen from "./components/SplashScreen";

export default function App() {
  const [bootReady, setBootReady] = useState(() => {
    return localStorage.getItem("blog_splash_seen_v2") === "true";
  });

  useEffect(() => {
    if (bootReady) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      localStorage.setItem("blog_splash_seen_v2", "true");
      setBootReady(true);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [bootReady]);

  if (!bootReady) {
    return <SplashScreen />;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainInterfacePage />
          </ProtectedRoute>
        }
      />
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <NotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route path="/users/:id" element={<ProfilePage />} />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route path="/posts/:id" element={<PostDetailPage />} />
      <Route
        path="/posts/new"
        element={
          <ProtectedRoute>
            <PostEditorPage mode="create" />
          </ProtectedRoute>
        }
      />
      <Route
        path="/posts/:id/edit"
        element={
          <ProtectedRoute>
            <PostEditorPage mode="edit" />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
