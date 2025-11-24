// src/controllers/donation.controller.js

import Donation from "../models/Donation.js";
import {
  contributeOnChain,
  refundOnChain,
} from "../services/blockchain.service.js";
import { ok, fail } from "../utils/response.js";
import { requireFields } from "../utils/validator.js";

/**
 * Donor ủng hộ 1 campaign
 */
export async function donate(req, res) {
  try {
    const required = requireFields(req.body, [
      "walletAddress",
      "campaignId",
      "amountEth",
    ]);
    if (required.length) {
      return fail(res, 400, "Thiếu trường: " + required.join(", "));
    }

    const { walletAddress, campaignId, amountEth } = req.body;

    // Gọi smart contract: contribute(id) { value: amount }
    const { txHash } = await contributeOnChain(campaignId, amountEth);

    const donation = await Donation.create({
      walletAddress,
      campaignId,
      amountEth,
      txHash,
    });

    return ok(res, donation, "Đóng góp thành công", 201);
  } catch (err) {
    return fail(res, 500, "Donate lỗi: " + err.message);
  }
}

/**
 * Xem danh sách đóng góp (có thể filter theo campaignId)
 */
export async function listDonations(req, res) {
  try {
    const { campaignId } = req.query;
    const filter = {};
    if (campaignId !== undefined) filter.campaignId = campaignId;

    const donations = await Donation.find(filter).sort({ createdAt: -1 });
    return ok(res, donations);
  } catch (err) {
    return fail(res, 500, err.message);
  }
}

/**
 * Người đã góp tự xin hoàn tiền (on-chain gọi refund)
 * Điều kiện: campaign không đạt goal, đã qua deadline (contract tự check)
 */
export async function requestRefund(req, res) {
  try {
    const { campaignId } = req.body;
    if (campaignId === undefined) {
      return fail(res, 400, "Thiếu campaignId");
    }

    const { txHash } = await refundOnChain(campaignId);

    // Nếu muốn, có thể lưu log refund vào DB (bảng riêng).
    return ok(res, { txHash }, "Yêu cầu hoàn tiền thành công");
  } catch (err) {
    return fail(res, 500, "Refund lỗi: " + err.message);
  }
}
