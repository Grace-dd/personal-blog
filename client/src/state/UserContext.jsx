import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { fetchCurrentUser, updateCurrentPreferences } from "../services/authService";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const stored = localStorage.getItem("blog_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(Boolean(localStorage.getItem("blog_token")));

  const refreshUser = async () => {
    if (!localStorage.getItem("blog_token")) {
      setCurrentUser(null);
      setLoading(false);
      return null;
    }

    try {
      const response = await fetchCurrentUser();
      localStorage.setItem("blog_user", JSON.stringify(response.data));
      setCurrentUser(response.data);
      return response.data;
    } catch {
      localStorage.removeItem("blog_token");
      localStorage.removeItem("blog_user");
      setCurrentUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const setAuthenticatedUser = (user, token) => {
    if (token) {
      localStorage.setItem("blog_token", token);
    }
    localStorage.setItem("blog_user", JSON.stringify(user));
    setCurrentUser(user);
  };

  const persistPreferences = async (payload) => {
    if (!localStorage.getItem("blog_token")) {
      return null;
    }

    try {
      const response = await updateCurrentPreferences(payload);
      localStorage.setItem("blog_user", JSON.stringify(response.data));
      setCurrentUser(response.data);
      return response.data;
    } catch {
      return null;
    }
  };

  const logout = () => {
    localStorage.removeItem("blog_token");
    localStorage.removeItem("blog_user");
    setCurrentUser(null);
  };

  const value = useMemo(
    () => ({
      currentUser,
      loading,
      refreshUser,
      setAuthenticatedUser,
      persistPreferences,
      logout
    }),
    [currentUser, loading]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
};
