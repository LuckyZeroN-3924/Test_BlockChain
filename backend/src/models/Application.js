// src/models/Application.js
import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema(
  {
    walletAddress: { type: String, required: true, index: true },
    fullName: { type: String, required: true },

    // ---- THÔNG TIN HỌC TẬP ----
    school: String, // học trường nào
    yearOrGrade: String, // năm mấy / lớp mấy
    gpaOrResult: String, // GPA hoặc mô tả kết quả học tập

    // vẫn giữ các field cũ cho tương thích
    university: String,
    major: String,
    gpa: Number,

    // ---- THÔNG TIN HỒ SƠ ----
    personalInfo: String, // giới thiệu bản thân, hoàn cảnh
    reason: String, // lý do xin học bổng
    documentsUrl: String, // link hồ sơ nếu có

    // 🔥 SỐ TIỀN MONG MUỐN NHẬN (ETH) DO SINH VIÊN NHẬP
    amountEth: String,

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    // Khi admin duyệt & cấp học bổng on-chain
    approvedAmountEth: String,
    approvedTxHash: String,

    note: String,
  },
  { timestamps: true }
);

export default mongoose.model("Application", ApplicationSchema);
