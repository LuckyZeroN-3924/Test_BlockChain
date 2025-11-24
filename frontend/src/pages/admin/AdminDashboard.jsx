// src/pages/admin/AdminDashboard.jsx
import { useEffect, useState } from "react";
import applicationApi from "../../api/applicationApi.js";

export default function AdminDashboard() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await applicationApi.listAll();
        const data = res.data?.data ?? [];

        // luôn đảm bảo là mảng
        setApps(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Không tải được dữ liệu hồ sơ.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div>Đang tải thống kê...</div>;
  if (error) return <div className="text-sm text-red-600">{error}</div>;

  // ---- TÍNH TOÁN THỐNG KÊ ----
  const total = apps.length;
  const pending = apps.filter((a) => a.status === "pending").length;
  const approved = apps.filter((a) => a.status === "approved").length;
  const rejected = apps.filter((a) => a.status === "rejected").length;

  const totalApprovedEth = apps
    .filter((a) => a.status === "approved" && a.approvedAmountEth)
    .reduce((sum, a) => sum + Number(a.approvedAmountEth || 0), 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Thống kê quỹ học bổng</h1>

      {/* GRID THỐNG KÊ */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-xs text-slate-500 mb-1">Tổng hồ sơ</div>
          <div className="text-2xl font-bold">{total}</div>
        </div>

        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-xs text-slate-500 mb-1">Chờ duyệt</div>
          <div className="text-2xl font-bold text-amber-600">{pending}</div>
        </div>

        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-xs text-slate-500 mb-1">Đã cấp học bổng</div>
          <div className="text-2xl font-bold text-emerald-600">{approved}</div>
        </div>

        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-xs text-slate-500 mb-1">Từ chối</div>
          <div className="text-2xl font-bold text-rose-600">{rejected}</div>
        </div>
      </div>

      {/* TỔNG ETH ĐÃ GIẢI NGÂN */}
      <div className="bg-white rounded-2xl shadow p-4">
        <div className="text-xs text-slate-500 mb-1">
          Tổng số ETH đã giải ngân
        </div>
        <div className="text-2xl font-bold">
          {totalApprovedEth.toFixed(3)} ETH
        </div>
      </div>
    </div>
  );
}
