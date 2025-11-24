// src/components/DepositTestButton.jsx
import { useState } from "react";
import { ethers } from "ethers";
import { getWriteContract } from "../config/blockchain.js";

export default function DepositTestButton({ campaignId }) {
  const [status, setStatus] = useState("");

  const handleDeposit = async () => {
    try {
      setStatus("Đang gửi 0.001 ETH vào quỹ...");
      const contract = await getWriteContract();

      const value = ethers.parseEther("0.001");
      const tx = await contract.contribute(campaignId, { value });
      await tx.wait();

      setStatus("Nạp quỹ thành công! Thử duyệt hồ sơ lại.");
    } catch (err) {
      console.error(err);
      setStatus("Lỗi nạp quỹ: " + (err.reason || err.message));
    }
  };

  return (
    <div className="space-y-1">
      <button
        onClick={handleDeposit}
        className="px-3 py-2 rounded bg-purple-600 text-white text-sm"
      >
        Nạp test 0.001 ETH vào quỹ #{campaignId}
      </button>
      {status && <p className="text-xs text-gray-600">{status}</p>}
    </div>
  );
}
