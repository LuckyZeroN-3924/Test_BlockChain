import User from "../models/User.js";
import { ok, fail } from "../utils/response.js";
import { requireFields } from "../utils/validator.js";

/**
 * POST /api/auth/register-student
 * Đăng ký tài khoản sinh viên (student)
 * - Nếu ví đã tồn tại -> báo lỗi, không đổi role
 */
export async function registerStudent(req, res) {
  try {
    const missing = requireFields(req.body, ["walletAddress", "name"]);
    if (missing.length) {
      return fail(res, 400, "Thiếu trường: " + missing.join(", "));
    }

    let { walletAddress, name } = req.body;

    // Validate ví
    if (!/^0x[a-fA-F0-9]{40}$/.test(walletAddress?.trim())) {
      return fail(res, 400, "walletAddress không hợp lệ");
    }
    walletAddress = walletAddress.toLowerCase();

    // Kiểm tra ví đã có user chưa
    const existed = await User.findOne({ walletAddress });
    if (existed) {
      return fail(res, 400, "Ví này đã có tài khoản. Vui lòng dùng Đăng nhập.");
    }

    // Tạo user student
    const user = await User.create({
      walletAddress,
      name,
      role: "student",
    });

    const token = "dummy-" + user._id.toString();
    return ok(res, { token, user }, "Đăng ký sinh viên thành công");
  } catch (err) {
    console.error("registerStudent error:", err);
    return fail(res, 500, "Lỗi đăng ký sinh viên: " + err.message);
  }
}

/**
 * POST /api/auth/register-admin
 * Đăng ký / nâng cấp tài khoản admin
 * - Cần header x-admin-secret = ADMIN_SECRET
 * - Nếu ví đã tồn tại: update role = admin
 * - Nếu chưa: tạo mới role = admin
 */
export async function registerAdmin(req, res) {
  try {
    const missing = requireFields(req.body, ["walletAddress", "name"]);
    if (missing.length) {
      return fail(res, 400, "Thiếu trường: " + missing.join(", "));
    }

    let { walletAddress, name } = req.body;

    // Validate ví
    if (!/^0x[a-fA-F0-9]{40}$/.test(walletAddress?.trim())) {
      return fail(res, 400, "walletAddress không hợp lệ");
    }
    walletAddress = walletAddress.toLowerCase();

    // Kiểm tra ADMIN_SECRET
    const secret = req.headers["x-admin-secret"];
    if (!secret || secret !== process.env.ADMIN_SECRET) {
      return fail(
        res,
        403,
        "ADMIN_SECRET không hợp lệ. Không thể đăng ký admin."
      );
    }

    // Tìm hoặc tạo user admin
    let user = await User.findOne({ walletAddress });
    if (!user) {
      user = await User.create({
        walletAddress,
        name,
        role: "admin",
      });
    } else {
      user.name = name;
      user.role = "admin";
      await user.save();
    }

    const token = "dummy-" + user._id.toString();
    return ok(res, { token, user }, "Đăng ký / nâng cấp admin thành công");
  } catch (err) {
    console.error("registerAdmin error:", err);
    return fail(res, 500, "Lỗi đăng ký admin: " + err.message);
  }
}

/**
 * POST /api/auth/login
 * Đăng nhập (student hoặc admin)
 * - Chỉ cần walletAddress
 * - Role lấy từ DB, KHÔNG chỉnh sửa role ở đây
 * - KHÔNG tự gán admin nữa!
 */
export async function login(req, res) {
  try {
    const missing = requireFields(req.body, ["walletAddress"]);
    if (missing.length) {
      return fail(res, 400, "Thiếu trường: " + missing.join(", "));
    }

    let { walletAddress } = req.body;

    // Validate ví
    if (!/^0x[a-fA-F0-9]{40}$/.test(walletAddress?.trim())) {
      return fail(res, 400, "walletAddress không hợp lệ");
    }
    walletAddress = walletAddress.toLowerCase();

    // Lấy người dùng
    const user = await User.findOne({ walletAddress });
    if (!user) {
      return fail(
        res,
        404,
        "Ví này chưa có tài khoản. Vui lòng Đăng ký trước."
      );
    }

    // Không chỉnh sửa role tại đây — role lấy từ DB 그대로
    const token = "dummy-" + user._id.toString();
    return ok(res, { token, user }, "Đăng nhập thành công");
  } catch (err) {
    console.error("login error:", err);
    return fail(res, 500, "Lỗi đăng nhập: " + err.message);
  }
}
