// src/middlewares/auth.middleware.js
import User from "../models/User.js";

/**
 * Middleware bắt buộc admin:
 * - Đọc header Authorization: "Bearer dummy-<userId>"
 * - Tìm user trong Mongo, kiểm tra role === 'admin'
 */
export async function requireAdmin(req, res, next) {
  try {
    const auth = req.headers.authorization || "";
    const adminSecretHeader = req.headers["x-admin-secret"];

    console.log("=== requireAdmin ===");
    console.log("Authorization:", auth);
    console.log("x-admin-secret:", adminSecretHeader);

    // 1) Có Bearer token -> dùng token
    if (auth.startsWith("Bearer ")) {
      const token = auth.slice(7); // bỏ "Bearer "

      if (!token.startsWith("dummy-")) {
        return res
          .status(401)
          .json({ success: false, message: "Token không hợp lệ" });
      }

      const userId = token.replace("dummy-", "");
      const user = await User.findById(userId);

      if (!user) {
        return res
          .status(401)
          .json({ success: false, message: "Không tìm thấy người dùng" });
      }

      if (user.role !== "admin") {
        return res
          .status(403)
          .json({ success: false, message: "Chỉ admin mới được phép" });
      }

      console.log("=> Admin OK:", user.walletAddress, "| role:", user.role);
      req.user = user;
      return next();
    }

    // 2) Không có token → có thể fallback bằng ADMIN_SECRET (nếu bạn muốn)
    if (
      adminSecretHeader &&
      process.env.ADMIN_SECRET &&
      adminSecretHeader === process.env.ADMIN_SECRET
    ) {
      console.log(
        "=> Fallback ADMIN_SECRET OK (không có token, không gán req.user)"
      );
      return next();
    }

    // 3) Không token, không secret hợp lệ
    return res.status(401).json({
      success: false,
      message: "Thiếu token hoặc ADMIN_SECRET",
    });
  } catch (err) {
    console.error("requireAdmin error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Lỗi xác thực admin" });
  }
}

/**
 * Alias cho các route cũ
 */
export function adminOnly(req, res, next) {
  return requireAdmin(req, res, next);
}
