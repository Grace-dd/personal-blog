import api from "./api";

export const togglePostLike = async (postId) => {
  const { data } = await api.post(`/posts/${postId}/like`);
  return data;
};

export const getPostComments = async (postId) => {
  const { data } = await api.get(`/posts/${postId}/comments`);
  return data;
};

export const createPostComment = async (postId, payload) => {
  const { data } = await api.post(`/posts/${postId}/comments`, payload);
  return data;
};

export const updatePostComment = async (postId, commentId, payload) => {
  const { data } = await api.put(`/posts/${postId}/comments/${commentId}`, payload);
  return data;
};

export const deletePostComment = async (postId, commentId) => {
  const { data } = await api.delete(`/posts/${postId}/comments/${commentId}`);
  return data;
};

export const toggleCommentLike = async (postId, commentId) => {
  const { data } = await api.post(`/posts/${postId}/comments/${commentId}/like`);
  return data;
};

export const getNotifications = async (params = {}) => {
  const { data } = await api.get("/notifications", { params });
  return data;
};

export const getNotificationSummary = async () => {
  const { data } = await api.get("/notifications/summary");
  return data;
};

export const markNotificationRead = async (notificationId) => {
  const { data } = await api.patch(`/notifications/${notificationId}/read`);
  return data;
};

export const markAllNotificationsRead = async () => {
  const { data } = await api.patch("/notifications/read-all");
  return data;
};
