// src/pages/admin/AdminApplicationsPage.jsx
import { useEffect, useState } from "react";
import { ethers } from "ethers";
import applicationApi from "../../api/applicationApi.js";

export default function AdminApplicationsPage() {
  const [status, setStatus] = useState("all");
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [processingId, setProcessingId] = useState(null);

  // modal xem chi tiết
  const [showDetail, setShowDetail] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);

  // ===== LOAD DATA =====
  const loadData = async (st) => {
    try {
      setLoading(true);
      const params = {};
      if (st && st !== "all") params.status = st;

      const res = await applicationApi.listAll(params);
      setApps(res.data.data || []);
    } catch (err) {
      console.error("LOAD APPLICATIONS ERROR >>>", err);
      alert("Lỗi tải danh sách hồ sơ");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(status);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  // ===== XEM CHI TIẾT =====
  const handleView = (app) => {
    setSelectedApp(app);
    setShowDetail(true);
  };

  const closeDetail = () => {
    setShowDetail(false);
    setSelectedApp(null);
  };

  // ===== DUYỆT & CHUYỂN TIỀN TRỰC TIẾP QUA METAMASK =====
  const handleApprove = async (app) => {
    if (!window.ethereum) {
      alert("Không tìm thấy MetaMask. Vui lòng cài MetaMask trước.");
      return;
    }

    if (!app.walletAddress || !ethers.isAddress(app.walletAddress)) {
      alert("Địa chỉ ví sinh viên không hợp lệ");
      return;
    }

    // LẤY SỐ TIỀN SINH VIÊN ĐÃ XIN TRONG HỒ SƠ
    const amountEthRaw = app.amountEth;
    if (!amountEthRaw) {
      alert(
        "Hồ sơ này chưa có số tiền mong muốn (amountEth). Vui lòng kiểm tra lại dữ liệu."
      );
      return;
    }
    const amountEth = amountEthRaw.toString();

    if (
      !window.confirm(
        `Duyệt & chuyển ${amountEth} ETH cho sinh viên "${app.fullName}"?`
      )
    ) {
      return;
    }

    try {
      setProcessingId(app._id);
      setLoading(true);

      // 1. Lấy signer (ví admin) từ MetaMask
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();

      const amountWei = ethers.parseEther(amountEth);

      // 2. Gửi ETH trực tiếp từ ví admin đến ví sinh viên
      const tx = await signer.sendTransaction({
        to: app.walletAddress,
        value: amountWei,
      });
      const receipt = await tx.wait();

      // 3. Gọi backend lưu lại txHash + cập nhật status
      await applicationApi.approve(app._id, {
        amountEth,
        txHash: receipt.hash,
        campaignId: 0, // sau này nếu có campaign thì sửa
      });

      alert("Duyệt & chuyển tiền học bổng thành công!");
      loadData(status);
    } catch (err) {
      console.error("APPROVE ERROR >>>", err);
      const msg =
        err?.reason || err?.message || "Có lỗi khi duyệt & chuyển tiền";
      alert(msg);
    } finally {
      setLoading(false);
      setProcessingId(null);
    }
  };

  // ===== TỪ CHỐI HỒ SƠ =====
  const handleReject = async (app) => {
    const note = window.prompt(
      `Bạn chắc chắn muốn TỪ CHỐI hồ sơ của "${app.fullName}"?\n\nCó thể nhập lý do (không bắt buộc):`,
      ""
    );
    if (note === null) return; // bấm Cancel

    try {
      setProcessingId(app._id);
      setLoading(true);

      await applicationApi.reject(app._id, { note });

      alert("Đã từ chối hồ sơ.");
      loadData(status);
    } catch (err) {
      console.error("REJECT ERROR >>>", err);
      alert(err?.response?.data?.message || "Từ chối hồ sơ thất bại");
    } finally {
      setLoading(false);
      setProcessingId(null);
    }
  };

  const formatDateTime = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    return (
      d.toLocaleTimeString("vi-VN", { hour12: false }) +
      " " +
      d.toLocaleDateString("vi-VN")
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Duyệt hồ sơ học bổng</h1>

        <select
          className="border rounded-lg px-3 py-1 text-sm"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="pending">Chờ duyệt</option>
          <option value="approved">Đã cấp học bổng</option>
          <option value="rejected">Từ chối</option>
        </select>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-4 py-2 text-left">Họ tên</th>
              <th className="px-4 py-2 text-left">Ví</th>
              <th className="px-4 py-2 text-left">Trường</th>
              <th className="px-4 py-2 text-center">GPA</th>
              <th className="px-4 py-2 text-left">Trạng thái</th>
              <th className="px-4 py-2 text-left">Ngày tạo</th>
              <th className="px-4 py-2 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {apps.length === 0 && !loading && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-6 text-center text-slate-500"
                >
                  Không có hồ sơ nào.
                </td>
              </tr>
            )}

            {apps.map((app) => (
              <tr key={app._id} className="border-t">
                <td className="px-4 py-2">{app.fullName}</td>
                <td className="px-4 py-2 font-mono text-xs">
                  {app.walletAddress}
                </td>
                <td className="px-4 py-2">{app.school}</td>
                <td className="px-4 py-2 text-center">
                  {app.gpa ?? app.gpaOrResult}
                </td>
                <td className="px-4 py-2">
                  {app.status === "pending" && (
                    <span className="inline-flex px-2 py-1 rounded-full text-xs bg-amber-100 text-amber-700">
                      Chờ duyệt
                    </span>
                  )}
                  {app.status === "approved" && (
                    <span className="inline-flex px-2 py-1 rounded-full text-xs bg-emerald-100 text-emerald-700">
                      Đã cấp học bổng
                    </span>
                  )}
                  {app.status === "rejected" && (
                    <span className="inline-flex px-2 py-1 rounded-full text-xs bg-rose-100 text-rose-700">
                      Từ chối
                    </span>
                  )}
                </td>
                <td className="px-4 py-2">{formatDateTime(app.createdAt)}</td>
                <td className="px-4 py-2">
                  {app.status === "pending" ? (
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleView(app)}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-700 hover:bg-slate-50"
                      >
                        Xem chi tiết
                      </button>

                      <button
                        type="button"
                        disabled={loading && processingId === app._id}
                        onClick={() => handleApprove(app)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 disabled:opacity-60"
                      >
                        {loading && processingId === app._id
                          ? "Đang duyệt..."
                          : "Duyệt & cấp quỹ"}
                      </button>

                      <button
                        type="button"
                        disabled={loading && processingId === app._id}
                        onClick={() => handleReject(app)}
                        className="px-3 py-1.5 rounded-lg border border-rose-300 text-rose-600 text-xs hover:bg-rose-50 disabled:opacity-60"
                      >
                        Từ chối
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">
                      Không có hành động
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {loading && (
          <div className="px-4 py-3 text-xs text-slate-500">
            Đang tải / xử lý...
          </div>
        )}
      </div>

      {/* MODAL XEM CHI TIẾT */}
      {showDetail && selectedApp && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 space-y-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-semibold">
                Chi tiết hồ sơ: {selectedApp.fullName}
              </h2>
              <button
                onClick={closeDetail}
                className="text-slate-400 hover:text-slate-600 text-xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <p>
                <span className="font-medium">Ví sinh viên:</span>{" "}
                <span className="font-mono text-xs">
                  {selectedApp.walletAddress}
                </span>
              </p>
              <p>
                <span className="font-medium">Trường:</span>{" "}
                {selectedApp.school || selectedApp.university || "—"}
              </p>
              <p>
                <span className="font-medium">Lớp / Năm học:</span>{" "}
                {selectedApp.yearOrGrade || "—"}
              </p>
              <p>
                <span className="font-medium">GPA / Kết quả:</span>{" "}
                {selectedApp.gpa ?? selectedApp.gpaOrResult ?? "—"}
              </p>
              <p>
                <span className="font-medium">Số tiền mong muốn:</span>{" "}
                {selectedApp.amountEth
                  ? `${selectedApp.amountEth} ETH`
                  : "Chưa khai báo"}
              </p>
              <p>
                <span className="font-medium">Giới thiệu / Hoàn cảnh:</span>
                <br />
                {selectedApp.personalInfo || "—"}
              </p>
              <p>
                <span className="font-medium">Lý do xin học bổng:</span>
                <br />
                {selectedApp.reason || "—"}
              </p>
              {selectedApp.documentsUrl && (
                <p>
                  <span className="font-medium">Tài liệu đính kèm:</span>{" "}
                  <a
                    href={selectedApp.documentsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline"
                  >
                    Mở hồ sơ
                  </a>
                </p>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={closeDetail}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-700 hover:bg-slate-50"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
