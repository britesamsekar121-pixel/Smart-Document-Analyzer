import axios from "axios";

const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL;
const BASE_URL = (
  configuredBaseUrl ||
  (import.meta.env.DEV ? "http://localhost:5000/api" : "/api")
).replace(/\/+$/, "");

const API = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// Attach JWT Bearer token when present (needed for cross-site Vercel <-> Render requests)
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
