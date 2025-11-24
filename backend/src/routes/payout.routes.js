// src/routes/payout.routes.js
import { Router } from "express";
import { listPayouts } from "../controllers/payout.controller.js";
// KHÔNG import requireAdmin cho route này nữa
// import { requireAdmin } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * GET /api/payouts
 * - Student dùng ?walletAddress=0x... để xem lịch sử mình đã nhận
 * - Admin có thể dùng ?campaignId=0 (hoặc không truyền gì) để xem toàn bộ
 * → Không chặn bởi requireAdmin để student cũng xem được
 */
router.get("/", listPayouts);

export default router;
