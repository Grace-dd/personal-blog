import api from "./api";

export const getAdminDashboard = async () => {
  const { data } = await api.get("/admin/dashboard");
  return data;
};

export const getAdminPosts = async (params = {}) => {
  const { data } = await api.get("/admin/posts", { params });
  return data;
};

export const moderateAdminPost = async (id, payload) => {
  const { data } = await api.patch(`/admin/posts/${id}/moderation`, payload);
  return data;
};

export const getAdminUsers = async (params = {}) => {
  const { data } = await api.get("/admin/users", { params });
  return data;
};

export const updateAdminUserRole = async (id, payload) => {
  const { data } = await api.patch(`/admin/users/${id}/role`, payload);
  return data;
};

export const updateAdminUserVisibility = async (id, payload) => {
  const { data } = await api.patch(`/admin/users/${id}/visibility`, payload);
  return data;
};

export const getAdminLogs = async (params = {}) => {
  const { data } = await api.get("/admin/logs", { params });
  return data;
};
