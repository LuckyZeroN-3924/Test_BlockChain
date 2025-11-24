// src/pages/public/CampaignListPage.jsx (hoặc đúng path bạn đang dùng)
import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth.js";
import payoutApi from "../../api/payoutApi.js";

export default function CampaignListPage() {
  const { user } = useAuth(); // đã login
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadPayouts = async () => {
    if (!user?.walletAddress) return;
    try {
      setLoading(true);
      const res = await payoutApi.getAll({
        walletAddress: user.walletAddress,
      });
      setPayouts(res.data.data || []);
    } catch (err) {
      console.error("LOAD PAYOUTS ERROR >>>", err);
      alert("Lỗi tải danh sách học bổng đã nhận");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayouts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.walletAddress]);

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
    <div>
      <h1 className="text-2xl font-semibold mb-2">
        Những lần bạn đã được cấp học bổng
      </h1>
      <p className="text-sm text-slate-600 mb-4">
        Danh sách các khoản học bổng đã được admin chuyển cho ví của bạn.
      </p>

      {!user?.walletAddress && (
        <p className="text-sm text-rose-500">
          Vui lòng đăng nhập bằng MetaMask để xem lịch sử học bổng.
        </p>
      )}

      {user?.walletAddress && (
        <div className="space-y-3">
          {loading && (
            <p className="text-sm text-slate-500">Đang tải dữ liệu...</p>
          )}

          {!loading && payouts.length === 0 && (
            <p className="text-sm text-slate-500">
              Bạn chưa có lần nhận học bổng nào.
            </p>
          )}

          {!loading &&
            payouts.map((p) => (
              <div
                key={p._id}
                className="border rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 bg-white shadow-sm"
              >
                <div>
                  <div className="text-sm text-slate-500">
                    Ngày cấp: {formatDateTime(p.createdAt)}
                  </div>
                  <div className="text-lg font-semibold">
                    + {p.amountEth} ETH
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    Tx:{" "}
                    {p.txHash ? (
                      <a
                        href={`https://sepolia.etherscan.io/tx/${p.txHash}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 underline"
                      >
                        {p.txHash.slice(0, 10)}...
                      </a>
                    ) : (
                      "Chưa có txHash"
                    )}
                  </div>
                </div>

                <div className="text-sm text-right md:text-left">
                  <div className="font-medium">
                    Người cấp học bổng: {p.adminName || "Admin hệ thống"}
                  </div>
                  {p.adminWallet && (
                    <div className="text-xs text-slate-500 font-mono">
                      Ví admin: {p.adminWallet}
                    </div>
                  )}
                  {p.campaignId !== undefined && (
                    <div className="text-xs text-slate-500">
                      Chiến dịch #{p.campaignId}
                    </div>
                  )}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
