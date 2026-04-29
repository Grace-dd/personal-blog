import api from "./api";

export const uploadFiles = async (files) => {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));

  const { data } = await api.post("/posts/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });

  return data;
};

export const createPost = async (payload) => {
  const { data } = await api.post("/posts", payload);
  return data;
};

export const getPosts = async (params = {}) => {
  const { data } = await api.get("/posts", { params });
  return data;
};

export const getTags = async (params = {}) => {
  const { data } = await api.get("/tags", { params });
  return data;
};

export const getRecommendedPosts = async (params = {}) => {
  const { data } = await api.get("/posts/recommended", { params });
  return data;
};

export const getPostById = async (id) => {
  const { data } = await api.get(`/posts/${id}`);
  return data;
};

export const trackPostView = async (id) => {
  const { data } = await api.post(`/posts/${id}/view`);
  return data;
};

export const toggleSavePost = async (id) => {
  const { data } = await api.post(`/posts/${id}/save`);
  return data;
};

export const updatePostPreference = async (id, payload) => {
  const { data } = await api.post(`/posts/${id}/preference`, payload);
  return data;
};

export const updatePost = async (id, payload) => {
  const { data } = await api.put(`/posts/${id}`, payload);
  return data;
};

export const deletePost = async (id) => {
  const { data } = await api.delete(`/posts/${id}`);
  return data;
};
