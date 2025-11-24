import axiosClient from "./axiosClient";

const authApi = {
  // Đăng ký sinh viên
  registerStudent({ walletAddress, name }) {
    return axiosClient.post("/auth/register-student", {
      walletAddress,
      name,
    });
  },

  // Đăng ký / nâng cấp admin
  registerAdmin({ walletAddress, name }) {
    const headers = {
      "x-admin-secret": import.meta.env.VITE_ADMIN_SECRET,
    };

    return axiosClient.post(
      "/auth/register-admin",
      { walletAddress, name },
      { headers }
    );
  },

  // Đăng nhập (role sẽ lấy từ DB)
  login({ walletAddress }) {
    return axiosClient.post("/auth/login", { walletAddress });
  },
};

export default authApi;
