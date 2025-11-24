// src/controllers/application.controller.js
import Application from "../models/Application.js";
import Payout from "../models/Payout.js";
import { ok, fail } from "../utils/response.js";
import { requireFields } from "../utils/validator.js";

/**
 * Sinh viên gửi hồ sơ xin học bổng
 */
export async function createApplication(req, res) {
  try {
    const required = requireFields(req.body, ["walletAddress", "fullName"]);
    if (required.length) {
      return fail(res, 400, "Thiếu trường: " + required.join(", "));
    }

    const { walletAddress } = req.body;

    // ✅ validate ví
    if (!/^0x[a-fA-F0-9]{40}$/.test(walletAddress?.trim())) {
      return fail(res, 400, "walletAddress không hợp lệ");
    }

    // ✅ luôn lưu ví ở dạng lowercase để query cho dễ
    req.body.walletAddress = walletAddress.toLowerCase();

    const appDoc = await Application.create(req.body);
    return ok(res, appDoc, "Tạo hồ sơ thành công", 201);
  } catch (err) {
    console.error("createApplication error:", err);
    return fail(res, 400, err.message);
  }
}

/**
 * Admin xem tất cả hồ sơ
 */
export async function listApplications(req, res) {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const apps = await Application.find(filter).sort({ createdAt: -1 });
    return ok(res, apps);
  } catch (err) {
    console.error("listApplications error:", err);
    return fail(res, 500, err.message);
  }
}

/**
 * Sinh viên xem hồ sơ của chính mình
 * GET /api/applications/me?walletAddress=0x...
 */
export async function myApplications(req, res) {
  try {
    const { walletAddress } = req.query;
    if (!walletAddress) return fail(res, 400, "Thiếu walletAddress");

    if (!/^0x[a-fA-F0-9]{40}$/.test(walletAddress.trim())) {
      return fail(res, 400, "walletAddress không hợp lệ");
    }

    const normalized = walletAddress.toLowerCase();

    const apps = await Application.find({ walletAddress: normalized }).sort({
      createdAt: -1,
    });

    return ok(res, apps);
  } catch (err) {
    console.error("myApplications error:", err);
    return fail(res, 500, err.message);
  }
}

/**
 * Admin duyệt 1 hồ sơ
 * Flow mới: giao dịch on-chain đã được FE thực hiện (MetaMask)
 * -> BE chỉ nhận txHash, amountEth (và campaignId nếu muốn) để lưu lại.
 */
export async function approveApplication(req, res) {
  try {
    const { id } = req.params;
    const { amountEth, txHash, campaignId } = req.body || {};

    console.log("approveApplication body:", req.body);

    const appDoc = await Application.findById(id);
    if (!appDoc) {
      return fail(res, 404, "Không tìm thấy hồ sơ");
    }

    // 🔥 LẤY THÔNG TIN ADMIN TỪ req.user (auth.middleware đã gán)
    const adminName = req.user?.name || "Admin hệ thống";
    const adminWallet = req.user?.walletAddress || "";

    // ===== LƯU LỊCH SỬ PAYOUT (có lỗi thì chỉ log, vẫn approve) =====
    let payout = null;
    try {
      payout = await Payout.create({
        application: appDoc._id,
        walletAddress: appDoc.walletAddress, // ví sinh viên
        amountEth: amountEth ?? null,
        txHash: txHash ?? "",
        campaignId: campaignId ?? appDoc.campaignId ?? 0,
        adminName,
        adminWallet,
      });
    } catch (e) {
      console.error("Tạo payout lỗi (bỏ qua, vẫn approve):", e.message);
    }

    // ===== CẬP NHẬT HỒ SƠ =====
    appDoc.status = "approved";

    if (amountEth !== undefined) {
      appDoc.approvedAmountEth = amountEth.toString();
    }
    if (txHash) {
      appDoc.approvedTxHash = txHash;
    }
    if (campaignId !== undefined) {
      appDoc.campaignId = campaignId;
    }

    await appDoc.save();

    return ok(
      res,
      { application: appDoc, payout },
      "Duyệt & cấp học bổng thành công"
    );
  } catch (err) {
    console.error("approveApplication error:", err);
    return fail(res, 500, "Approve thất bại: " + err.message);
  }
}

/**
 * Admin TỪ CHỐI 1 hồ sơ
 * POST /api/applications/:id/reject
 */
export async function rejectApplication(req, res) {
  try {
    const { id } = req.params;
    const { note } = req.body || {};

    const appDoc = await Application.findById(id);
    if (!appDoc) {
      return fail(res, 404, "Không tìm thấy hồ sơ");
    }

    appDoc.status = "rejected";
    if (note) {
      // nếu schema Application chưa có field note thì sau thêm vào
      appDoc.note = note;
    }

    await appDoc.save();

    return ok(res, appDoc, "Từ chối hồ sơ thành công");
  } catch (err) {
    console.error("rejectApplication error:", err);
    return fail(res, 500, "Từ chối thất bại: " + err.message);
  }
}
