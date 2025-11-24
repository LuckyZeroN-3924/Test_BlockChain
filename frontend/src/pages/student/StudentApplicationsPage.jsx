// src/pages/student/StudentApplicationsPage.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import applicationApi from "../../api/applicationApi.js";

export default function StudentApplicationsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.walletAddress) {
      setLoading(false);
      setError("Không tìm thấy địa chỉ ví. Vui lòng đăng nhập lại.");
      return;
    }

    (async () => {
      try {
        const res = await applicationApi.my(user.walletAddress);
        const data = res.data?.data ?? [];
        setItems(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("LOAD MY APPLICATIONS ERROR >>>", err);
        setError("Không tải được danh sách hồ sơ.");
      } finally {
        setLoading(false);
      }
    })();
  }, [user?.walletAddress]);

  const goNewForm = () => navigate("/student/applications/new");

  const formatDateTime = (iso) =>
    iso ? new Date(iso).toLocaleString("vi-VN") : "-";

  const renderStatus = (status) => {
    switch (status) {
      case "approved":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-emerald-100 text-emerald-700">
            Đã cấp
          </span>
        );
      case "rejected":
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-rose-100 text-rose-700">
            Từ chối
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-amber-100 text-amber-700">
            Chờ duyệt
          </span>
        );
    }
  };

  const handleShowReason = (app) => {
    console.log("APPLICATION ROW >>>", app);

    // Ưu tiên: note → reason → rejectReason
    const reason = app.note || app.reason || app.rejectReason;

    if (!reason) {
      alert("Không có lý do từ chối được lưu.");
      return;
    }

    alert(reason);
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl border border-[#BEE3F8] shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-[#0EA5E9]">
            Hồ sơ học bổng của bạn
          </h1>

          <button
            onClick={goNewForm}
            className="px-4 py-2 rounded-lg bg-[#38BDF8] text-white text-sm hover:bg-[#0EA5E9]"
          >
            Đăng ký mới
          </button>
        </div>

        {loading ? (
          <p className="text-sm text-slate-600">Đang tải...</p>
        ) : error ? (
          <p className="text-sm text-rose-600">{error}</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-slate-600">
            Bạn chưa có hồ sơ. Hãy tạo hồ sơ đầu tiên.
          </p>
        ) : (
          <div className="bg-white rounded-xl border border-[#CCE9FF] shadow overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#DBEAFE] text-blue-800">
                <tr>
                  <th className="px-3 py-2 text-left">Họ tên</th>
                  <th className="px-3 py-2 text-left">Trường</th>
                  <th className="px-3 py-2 text-left">GPA</th>
                  <th className="px-3 py-2 text-left">Trạng thái</th>
                  <th className="px-3 py-2 text-left">Ngày tạo</th>
                  <th className="px-3 py-2 text-left">Lý do</th>
                </tr>
              </thead>
              <tbody>
                {items.map((a) => (
                  <tr
                    key={a._id}
                    className="border-t border-slate-100 hover:bg-[#BEE3F8]/20 transition"
                  >
                    <td className="px-3 py-2">{a.fullName}</td>
                    <td className="px-3 py-2">
                      {a.university || a.school || "-"}
                    </td>
                    <td className="px-3 py-2">
                      {a.gpa ?? a.gpaOrResult ?? "-"}
                    </td>
                    <td className="px-3 py-2">{renderStatus(a.status)}</td>
                    <td className="px-3 py-2">{formatDateTime(a.createdAt)}</td>
                    <td className="px-3 py-2">
                      {a.status === "rejected" ? (
                        <button
                          type="button"
                          onClick={() => handleShowReason(a)}
                          className="px-3 py-1 text-xs rounded-full bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100"
                        >
                          Xem lý do
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
