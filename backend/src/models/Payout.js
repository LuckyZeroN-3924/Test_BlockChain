// src/models/Payout.js
import mongoose from "mongoose";

const PayoutSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
    },
    campaignId: {
      type: Number, // hoặc String nếu bạn muốn, nhưng hiện BE dùng số
      default: 0,
    },

    // ví sinh viên nhận tiền
    walletAddress: { type: String, required: true },

    amountEth: { type: String, required: true },
    txHash: String,

    // ⭐ THÊM 2 FIELD NÀY ĐỂ LƯU THÔNG TIN ADMIN CẤP HỌC BỔNG
    adminName: { type: String }, // tên admin tại thời điểm duyệt
    adminWallet: { type: String }, // ví admin
  },
  { timestamps: true }
);

export default mongoose.model("Payout", PayoutSchema);
