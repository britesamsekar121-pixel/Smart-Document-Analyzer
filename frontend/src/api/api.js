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

export default API;
