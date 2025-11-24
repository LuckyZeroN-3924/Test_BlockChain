// src/routes/donation.routes.js

import { Router } from "express";
import {
  donate,
  listDonations,
  requestRefund,
} from "../controllers/donation.controller.js";

const router = Router();

// Donor ủng hộ
router.post("/", donate);

// Danh sách đóng góp
router.get("/", listDonations);

// Xin hoàn tiền (on-chain refund)
router.post("/refund", requestRefund);

export default router;
