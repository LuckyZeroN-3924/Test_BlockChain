// src/pages/auth/LoginPage.jsx
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import authApi from "../../api/authApi.js";
import { ethers } from "ethers";

export default function LoginPage() {
  const [name, setName] = useState("Demo User");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  // 🔥 Lấy đúng ví đang active trong MetaMask
  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Không tìm thấy MetaMask. Vui lòng cài MetaMask trước.");
      throw new Error("MetaMask not found");
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []); // bật popup
    const signer = await provider.getSigner();
    const walletAddress = await signer.getAddress();

    if (!walletAddress) {
      throw new Error("Không lấy được địa chỉ ví");
    }

    return walletAddress;
  };

  // === ĐĂNG KÝ SINH VIÊN ===
  const handleRegisterStudent = async () => {
    try {
      setLoading(true);
      const walletAddress = await connectWallet();
      const res = await authApi.registerStudent({ walletAddress, name });
      console.log("REGISTER STUDENT >>>", res);

      alert(
        "Đăng ký tài khoản sinh viên thành công! Bây giờ hãy bấm 'Đăng nhập bằng MetaMask' để vào hệ thống."
      );
    } catch (err) {
      console.error("REGISTER STUDENT ERROR >>>", err);
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        JSON.stringify(err) ||
        "Lỗi không xác định";
      alert("Lỗi đăng ký sinh viên: " + msg);
    } finally {
      setLoading(false);
    }
  };

  // === ĐĂNG KÝ / NÂNG CẤP ADMIN ===
  const handleRegisterAdmin = async () => {
    try {
      setLoading(true);
      const walletAddress = await connectWallet();
      const res = await authApi.registerAdmin({ walletAddress, name });
      console.log("REGISTER ADMIN >>>", res);

      alert(
        "Đăng ký / nâng cấp Admin thành công! Bây giờ hãy bấm 'Đăng nhập bằng MetaMask' để vào trang quản trị."
      );
    } catch (err) {
      console.error("REGISTER ADMIN ERROR >>>", err);
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        JSON.stringify(err) ||
        "Lỗi không xác định";
      alert("Lỗi đăng ký admin: " + msg);
    } finally {
      setLoading(false);
    }
  };

  // === ĐĂNG NHẬP ===
  const handleLogin = async () => {
    try {
      setLoading(true);
      const walletAddress = await connectWallet();
      const res = await authApi.login({ walletAddress });
      console.log("LOGIN >>>", res);

      const { token, user } = res.data.data || {};
      if (!user) {
        alert("Không nhận được user từ server.");
        return;
      }

      login({ token, user }); // lưu vào FE

      const finalRole = user.role;
      const redirect =
        finalRole === "admin"
          ? "/admin"
          : location.state?.from?.pathname || "/student";

      navigate(redirect, { replace: true });
    } catch (err) {
      console.error("LOGIN ERROR >>>", err);
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        JSON.stringify(err) ||
        "Lỗi không xác định";
      alert("Lỗi đăng nhập: " + msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow p-6 space-y-5">
      <h1 className="text-xl font-semibold text-center">
        Quỹ học bổng blockchain
      </h1>

      <div>
        <label className="block text-sm font-medium mb-1">Tên hiển thị</label>
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="space-y-3">
        <button
          type="button"
          disabled={loading}
          onClick={handleRegisterStudent}
          className="w-full px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 disabled:opacity-60"
        >
          {loading ? "Đang xử lý..." : "Đăng ký tài khoản sinh viên"}
        </button>

        <button
          type="button"
          disabled={loading}
          onClick={handleRegisterAdmin}
          className="w-full px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 disabled:opacity-60"
        >
          {loading ? "Đang xử lý..." : "Đăng ký / nâng cấp Admin"}
        </button>

        <button
          type="button"
          disabled={loading}
          onClick={handleLogin}
          className="w-full px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Đang đăng nhập..." : "Đăng nhập bằng MetaMask"}
        </button>
      </div>
    </div>
  );
}
