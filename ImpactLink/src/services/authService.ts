import api from "./api";

export const registerUser = async (data: any) => {
  return await api.post("/register", data);
};

export const loginUser = async (data: any) => {
  const res = await api.post("/login", data);
  
  // Save token
  localStorage.setItem("token", res.data.token);
  localStorage.setItem("role", res.data.role);

  return res;
};

export const forgotPassword = async (data: any) => {
  return await api.post("/forgot-password", data);
};

export const resetPassword = async (data: any) => {
  return await api.post("/reset-password", data);
};