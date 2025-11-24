// src/api/applicationApi.js
import axiosClient from "./axiosClient";

// TẤT CẢ request đều dùng axiosClient để tự gắn token + x-admin-secret
const applicationApi = {
  // Admin: lấy tất cả hồ sơ (có thể lọc theo status)
  listAll(params) {
    return axiosClient.get("/applications", { params });
  },

  // Student: tạo hồ sơ mới
  create(body) {
    return axiosClient.post("/applications", body);
  },

  // Student: xem hồ sơ của chính mình
  my(walletAddress) {
    // gọi tới /api/applications/me?walletAddress=...
    return axiosClient.get("/applications/me", {
      params: { walletAddress },
    });
  },

  // Admin: duyệt hồ sơ
  approve(id, body) {
    return axiosClient.post(`/applications/${id}/approve`, body);
  },

  // Admin: từ chối hồ sơ
  reject(id, body) {
    return axiosClient.post(`/applications/${id}/reject`, body);
  },
};

export default applicationApi;
