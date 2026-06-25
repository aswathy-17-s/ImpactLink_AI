import api from "./api";

export const getPosts = async () => {
  return await api.get("/api/posts");
};

export const createPost = async (formData: FormData) => {
  return await api.post("/api/posts", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const likePost = async (postId: string) => {
  return await api.post(`/api/posts/${postId}/like`);
};

export const addComment = async (postId: string, data: any) => {
  return await api.post(`/api/posts/${postId}/comment`, data);
};