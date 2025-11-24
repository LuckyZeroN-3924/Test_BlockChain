// src/components/dashboard/Sidebar.jsx
import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

export default function Sidebar() {
  const { user, logout } = useAuth();

  const linkCls = ({ isActive }) =>
    `block px-3 py-2 rounded-lg text-sm transition ${
      isActive
        ? "bg-white text-[#0EA5E9] font-semibold shadow-sm"
        : "text-slate-700 hover:bg-white/70 hover:text-[#0EA5E9]"
    }`;

  return (
    <aside className="w-64 bg-[#EBF8FF] border-r border-[#BEE3F8] text-slate-800 p-4 flex flex-col">
      {/* TOP */}
      <div className="mb-6">
        <div className="text-base font-semibold text-[#0EA5E9]">
          Bảng điều khiển
        </div>
        <div className="text-xs text-slate-500 mt-1">
          {user
            ? `${user.name || "Người dùng"} (${
                user.role === "admin" ? "Admin" : "Sinh viên"
              })`
            : "Chưa đăng nhập"}
        </div>
      </div>

      {/* NAV */}
      <nav className="flex-1 space-y-4 text-sm">
        {user?.role === "student" && (
          <div>
            <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">
              Sinh viên
            </div>

            <div className="space-y-1">
              <NavLink to="/student" className={linkCls}>
                Trang tổng quan
              </NavLink>
              <NavLink to="/student/applications" className={linkCls}>
                Theo dõi hồ sơ
              </NavLink>
              <NavLink to="/student/applications/new" className={linkCls}>
                Đăng ký học bổng
              </NavLink>
            </div>
          </div>
        )}

        {user?.role === "admin" && (
          <div>
            <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">
              Quản trị
            </div>

            <div className="space-y-1">
              <NavLink to="/admin" className={linkCls}>
                Thống kê
              </NavLink>
              <NavLink to="/admin/applications" className={linkCls}>
                Duyệt hồ sơ
              </NavLink>
              <NavLink to="/admin/payouts" className={linkCls}>
                Lịch sử chi quỹ
              </NavLink>
            </div>
          </div>
        )}
      </nav>

      {/* LOGOUT */}
      <button
        type="button"
        onClick={logout}
        className="mt-4 text-xs text-left text-slate-500 hover:text-rose-500 transition-colors"
      >
        Đăng xuất
      </button>
    </aside>
  );
}
