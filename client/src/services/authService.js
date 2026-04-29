import api from "./api";

export const register = async (payload) => {
  const { data } = await api.post("/auth/register", payload);
  return data;
};

export const login = async (payload) => {
  const { data } = await api.post("/auth/login", payload);
  return data;
};

export const fetchCurrentUser = async () => {
  const { data } = await api.get("/auth/me");
  return data;
};

export const fetchCurrentProfile = async () => {
  const { data } = await api.get("/users/me/profile");
  return data;
};

export const updateCurrentProfile = async (payload) => {
  const { data } = await api.put("/users/me/profile", payload);
  return data;
};

export const updateCurrentPreferences = async (payload) => {
  const { data } = await api.patch("/users/me/preferences", payload);
  return data;
};

export const updateCurrentPassword = async (payload) => {
  const { data } = await api.patch("/users/me/password", payload);
  return data;
};

export const uploadAvatar = async (file) => {
  const formData = new FormData();
  formData.append("avatar", file);

  const { data } = await api.post("/users/me/avatar", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });

  return data;
};

export const fetchUserProfile = async (id) => {
  const { data } = await api.get(`/users/${id}`);
  return data;
};

export const fetchUserContent = async (id, params = {}) => {
  const { data } = await api.get(`/users/${id}/content`, { params });
  return data;
};
