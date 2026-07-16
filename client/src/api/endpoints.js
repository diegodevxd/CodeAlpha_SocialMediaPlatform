import api from "./client.js";

export const authApi = {
  register: (payload) => api.post("/auth/register", payload),
  login: (payload) => api.post("/auth/login", payload),
  me: () => api.get("/auth/me"),
};

export const usersApi = {
  profile: (username) => api.get(`/users/${username}`),
  follow: (userId) => api.post(`/users/${userId}/follow`),
  search: (q) => api.get("/users/search", { params: { q } }),
};

export const postsApi = {
  feed: (params) => api.get("/posts", { params }),
  get: (id) => api.get(`/posts/${id}`),
  create: (payload) => api.post("/posts", payload),
  like: (id) => api.post(`/posts/${id}/like`),
  remove: (id) => api.delete(`/posts/${id}`),
  comments: (postId) => api.get(`/posts/${postId}/comments`),
  addComment: (postId, content) => api.post(`/posts/${postId}/comments`, { content }),
};
