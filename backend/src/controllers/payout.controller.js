// src/controllers/payout.controller.js
import Payout from "../models/Payout.js";
import { ok, fail } from "../utils/response.js";

/**
 * Admin xem danh sách lịch sử chi học bổng
 * GET /api/payouts?campaignId=...
 */
export async function listPayouts(req, res) {
  try {
    const { campaignId, walletAddress } = req.query;

    const filter = {};
    if (campaignId !== undefined) {
      filter.campaignId = campaignId;
    }
    if (walletAddress) {
      filter.walletAddress = walletAddress.toLowerCase();
    }

    const payouts = await Payout.find(filter)
      .populate("application") // lấy thêm thông tin hồ sơ (nếu cần)
      .sort({ createdAt: -1 });

    return ok(res, payouts);
  } catch (err) {
    console.error("listPayouts error:", err);
    return fail(res, 500, err.message);
  }
}
