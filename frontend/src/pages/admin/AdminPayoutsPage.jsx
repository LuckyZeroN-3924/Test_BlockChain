// src/pages/admin/AdminPayoutsPage.jsx
import { useEffect, useState } from "react";
import payoutApi from "../../api/payoutApi.js";

export default function AdminPayoutsPage() {
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [campaignFilter, setCampaignFilter] = useState("");

  useEffect(() => {
    const fetchPayouts = async () => {
      try {
        setLoading(true);
        const res = await payoutApi.getAll();

        // Chuẩn hoá: cố gắng lấy đúng mảng payouts
        let items;

        if (Array.isArray(res)) {
          // axiosClient đã trả thẳng mảng
          items = res;
        } else if (Array.isArray(res?.data)) {
          // axiosClient trả { success, data: [...] }
          items = res.data;
        } else if (Array.isArray(res?.data?.data)) {
          // axios chưa interceptor: res.data = { success, data:[...] }
          items = res.data.data;
        } else {
          items = [];
        }

        setPayouts(items);
      } catch (err) {
        console.error("fetchPayouts error:", err);
        setError("Không tải được lịch sử chi học bổng.");
      } finally {
        setLoading(false);
      }
    };

    fetchPayouts();
  }, []);

  const filteredPayouts = payouts.filter((p) => {
    if (!campaignFilter) return true;
    return String(p.campaignId ?? "").includes(campaignFilter.trim());
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Lịch sử chi học bổng (Payouts)</h1>

      {/* Filter đơn giản */}
      <div className="flex flex-wrap items-center gap-4">
        <input
          type="text"
          placeholder="Lọc theo Campaign ID..."
          value={campaignFilter}
          onChange={(e) => setCampaignFilter(e.target.value)}
          className="border rounded px-3 py-2 text-sm"
        />
        <span className="text-sm text-gray-500">
          Tổng: {filteredPayouts.length} lượt chi
        </span>
      </div>

      {loading && <p>Đang tải dữ liệu...</p>}
      {error && <p className="text-red-600 text-sm">{error}</p>}

      {!loading && !error && (
        <div className="overflow-x-auto bg-white rounded-xl shadow">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">Thời gian</th>
                <th className="px-4 py-2 text-left">Campaign</th>
                <th className="px-4 py-2 text-left">Application</th>
                <th className="px-4 py-2 text-left">Wallet</th>
                <th className="px-4 py-2 text-right">Số ETH</th>
                <th className="px-4 py-2 text-left">Tx Hash</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayouts.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-6 text-center text-gray-500"
                  >
                    Chưa có lịch sử chi học bổng.
                  </td>
                </tr>
              )}

              {filteredPayouts.map((p) => (
                <tr key={p._id} className="border-t">
                  <td className="px-4 py-2 align-top">
                    {p.createdAt
                      ? new Date(p.createdAt).toLocaleString("vi-VN")
                      : "-"}
                  </td>
                  <td className="px-4 py-2 align-top">
                    #{p.campaignId ?? "-"}
                  </td>
                  <td className="px-4 py-2 align-top">
                    {/* nếu populate application: */}
                    {p.application
                      ? p.application.fullName || p.application._id
                      : "-"}
                  </td>
                  <td className="px-4 py-2 align-top font-mono text-xs">
                    {p.walletAddress}
                  </td>
                  <td className="px-4 py-2 align-top text-right font-semibold">
                    {p.amountEth} ETH
                  </td>
                  <td className="px-4 py-2 align-top">
                    {p.txHash ? (
                      <a
                        href={`https://sepolia.etherscan.io/tx/${p.txHash}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline text-xs"
                      >
                        {p.txHash.slice(0, 10)}...
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
