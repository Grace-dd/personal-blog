import { Navigate, useLocation } from "react-router-dom";

export default function AdminRoute({ children }) {
  const location = useLocation();
  const token = localStorage.getItem("blog_token");
  const storedUser = localStorage.getItem("blog_user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  if (!token) {
    return <Navigate to="/auth" replace state={{ from: location.pathname }} />;
  }

  if (!currentUser || currentUser.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}
