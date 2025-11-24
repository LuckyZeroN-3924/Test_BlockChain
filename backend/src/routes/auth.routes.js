import { Router } from "express";
import {
  registerStudent,
  registerAdmin,
  login,
} from "../controllers/auth.controller.js";

const router = Router();

// Đăng ký sinh viên
router.post("/register-student", registerStudent);

// Đăng ký / nâng cấp admin
router.post("/register-admin", registerAdmin);

// Đăng nhập
router.post("/login", login);

export default router;
