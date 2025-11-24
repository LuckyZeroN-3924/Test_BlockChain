// src/api/axiosClient.js
import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:4000/api",
});

axiosClient.interceptors.request.use((config) => {
  const raw = localStorage.getItem("sf_auth");
  if (raw) {
    try {
      const { token } = JSON.parse(raw);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.warn("Parse sf_auth lỗi:", e);
    }
  }

  // gửi luôn admin-secret (nếu có) cho các route cần
  const adminSecret = import.meta.env.VITE_ADMIN_SECRET;
  if (adminSecret) {
    config.headers["x-admin-secret"] = adminSecret;
  }

  return config;
});

export default axiosClient;
