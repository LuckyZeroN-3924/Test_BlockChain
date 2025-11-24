// src/components/common/Navbar.jsx
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

export default function Navbar() {
  const { user, logout } = useAuth();

  const linkCls = ({ isActive }) =>
    `px-3 py-1 text-sm rounded-full transition-colors ${
      isActive
        ? "text-blue-700 bg-[#BEE3F8]"
        : "text-slate-600 hover:text-blue-700 hover:bg-[#E2F0FF]"
    }`;

  return (
    <header className="border-b border-slate-200 bg-[#BEE3F8]/40 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo / Title */}
        <Link
          to="/"
          className="text-lg md:text-xl font-extrabold text-slate-900 tracking-tight"
        >
          <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Quỹ Học Bổng Blockchain
          </span>
        </Link>

        {/* Nav + User */}
        <div className="flex items-center gap-3">
          <nav className="hidden sm:flex items-center gap-2">
            <NavLink to="/" className={linkCls}>
              Trang chủ
            </NavLink>
            <NavLink to="/campaigns" className={linkCls}>
              Các nhà tài trợ
            </NavLink>
            <NavLink to="/about" className={linkCls}>
              Giới thiệu
            </NavLink>
          </nav>

          {/* Khu vực đăng nhập / user */}
          {!user?.token ? (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm rounded-full border transition-colors ${
                  isActive
                    ? "border-blue-600 text-blue-700 bg-white"
                    : "border-blue-400 text-blue-700 bg-white hover:bg-blue-50"
                }`
              }
            >
              Đăng nhập
            </NavLink>
          ) : (
            <div className="flex items-center gap-2">
              <div className="px-3 py-1.5 rounded-full bg-white/80 border border-blue-200 text-xs sm:text-sm text-slate-800">
                <span className="font-semibold">
                  {user.name || "Người dùng"}
                </span>
                {user.role && (
                  <span className="ml-1 text-[11px] uppercase text-blue-600">
                    ({user.role})
                  </span>
                )}
              </div>
              {logout && (
                <button
                  type="button"
                  onClick={logout}
                  className="hidden sm:inline-flex px-3 py-1.5 rounded-full text-xs font-medium border border-slate-300 text-slate-600 hover:bg-slate-50"
                >
                  Đăng xuất
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
