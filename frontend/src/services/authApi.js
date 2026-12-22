import API from "../api/api";

export const registerUser = async (userData) => {
  const response = await API.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await API.post("/auth/login", credentials);
  if (response.data?.token) {
    localStorage.setItem("token", response.data.token);
  }
  return response.data;
};

export const logoutUser = async () => {
  try {
    const response = await API.post("/auth/logout", {});
    return response.data;
  } finally {
    localStorage.removeItem("token");
  }
};

export const getProfile = async () => {
  const response = await API.get("/auth/profile");
  return response.data;
};

export const forgotPassword = async (email) => {
  const response = await API.post("/auth/forgot-password", { email });
  return response.data;
};

export const resetPassword = async (token, password) => {
  const response = await API.post(`/auth/reset-password/${token}`, {
    password,
  });
  return response.data;
};
