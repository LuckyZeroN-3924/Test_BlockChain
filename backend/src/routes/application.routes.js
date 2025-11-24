// src/routes/application.routes.js
import { Router } from "express";
import {
  createApplication,
  listApplications,
  myApplications,
  approveApplication,
  rejectApplication, // 🔥 thêm
} from "../controllers/application.controller.js";
import { requireAdmin } from "../middlewares/auth.middleware.js";

const router = Router();

// POST /api/applications – sinh viên gửi hồ sơ
router.post("/", createApplication);

// GET /api/applications – admin xem tất cả
router.get("/", requireAdmin, listApplications);

// GET /api/applications/me?walletAddress=0x... – sinh viên xem hồ sơ của mình
router.get("/me", myApplications);

// POST /api/applications/:id/approve – admin duyệt hồ sơ
router.post("/:id/approve", requireAdmin, approveApplication);

// POST /api/applications/:id/reject – admin từ chối hồ sơ
router.post("/:id/reject", requireAdmin, rejectApplication);

export default router;
