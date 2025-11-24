// src/pages/student/NewApplicationPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import applicationApi from "../../api/applicationApi.js";

export default function NewApplicationPage() {
  const navigate = useNavigate();
  const [walletAddress, setWalletAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    school: "",
    yearOrGrade: "",
    gpaOrResult: "",
    personalInfo: "",
    reason: "",
    amountEth: "",
  });

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Vui lòng cài MetaMask trước.");
      return;
    }
    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setWalletAddress(accounts[0]);
    } catch {
      alert("Không thể kết nối MetaMask.");
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!walletAddress) {
      setLoading(false);
      setMessage("Vui lòng kết nối MetaMask trước.");
      return;
    }

    try {
      await applicationApi.create({
        ...form,
        walletAddress,
        university: form.school,
        gpa: Number(form.gpaOrResult) || undefined,
      });

      setMessage("🎉 Gửi hồ sơ thành công!");
      setTimeout(() => navigate("/student/applications"), 1200);
    } catch {
      setMessage("❌ Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full px-4 py-6">
      <div className="w-full max-w-2xl mx-auto">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-slate-800">
            Đăng ký nhận học bổng
          </h1>

          <button
            onClick={connectWallet}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              walletAddress
                ? "bg-white border border-[#38BDF8] text-slate-800 shadow-sm"
                : "bg-[#BEE3F8] text-slate-800 hover:bg-[#93C5FD]"
            }`}
          >
            {walletAddress
              ? walletAddress.slice(0, 6) + "..." + walletAddress.slice(-4)
              : "Kết nối MetaMask"}
          </button>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-[#BEE3F8] shadow-md p-6 space-y-5"
        >
          {[
            {
              name: "fullName",
              label: "Họ và tên",
              placeholder: "Nguyễn Văn A",
            },
            {
              name: "school",
              label: "Trường đang học",
              placeholder: "Tên trường",
            },
            {
              name: "yearOrGrade",
              label: "Năm học / Lớp",
              placeholder: "VD: Năm 2 hoặc Lớp 12",
            },
            {
              name: "gpaOrResult",
              label: "GPA hoặc kết quả học tập",
              placeholder: "VD: 8.5 hoặc 3.2/4.0",
            },
          ].map((f) => (
            <div key={f.name}>
              <label className="block mb-1 font-medium text-sm text-slate-700">
                {f.label}
              </label>
              <input
                type="text"
                name={f.name}
                value={form[f.name]}
                onChange={handleChange}
                required
                placeholder={f.placeholder}
                className="w-full border border-slate-200 px-3 py-2 rounded-lg text-sm focus:ring-2 focus:ring-[#BEE3F8]"
              />
            </div>
          ))}

          {/* Thông tin — Lý do */}
          {[
            {
              name: "personalInfo",
              label: "Thông tin cá nhân",
              rows: 3,
              placeholder: "Giới thiệu ngắn...",
            },
            {
              name: "reason",
              label: "Lý do xin học bổng",
              rows: 4,
              placeholder: "Bạn cần học bổng để làm gì?",
            },
          ].map((t) => (
            <div key={t.name}>
              <label className="block mb-1 font-medium text-sm text-slate-700">
                {t.label}
              </label>
              <textarea
                name={t.name}
                value={form[t.name]}
                onChange={handleChange}
                rows={t.rows}
                placeholder={t.placeholder}
                className="w-full border border-slate-200 px-3 py-2 rounded-lg text-sm focus:ring-2 focus:ring-[#BEE3F8]"
              />
            </div>
          ))}

          {/* Số tiền ETH */}
          <div>
            <label className="block mb-1 font-medium text-sm text-slate-700">
              Số tiền muốn xin (ETH)
            </label>
            <input
              type="number"
              step="0.001"
              name="amountEth"
              value={form.amountEth}
              onChange={handleChange}
              required
              className="w-full border border-slate-200 px-3 py-2 rounded-lg text-sm focus:ring-2 focus:ring-[#BEE3F8]"
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-[#38BDF8] text-white font-medium hover:bg-[#0EA5E9]"
          >
            {loading ? "Đang gửi…" : "Gửi hồ sơ"}
          </button>
        </form>

        {message && (
          <p className="mt-4 text-sm text-center text-slate-700 bg-white/60 border border-[#BEE3F8] rounded-xl px-4 py-2">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
