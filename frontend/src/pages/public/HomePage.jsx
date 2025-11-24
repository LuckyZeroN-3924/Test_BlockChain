// src/pages/public/HomePage.jsx
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import banner from "../../assets/anhchinh.png";

export default function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleRegisterClick = () => {
    const target = "/student/applications/new";
    if (!user?.token) {
      navigate("/login", { state: { from: { pathname: target } } });
    } else {
      navigate(target);
    }
  };

  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        {/* IMAGE */}
        <img
          src={banner}
          alt="Scholarship"
          className="w-56 md:w-64 mx-auto rounded-xl shadow-lg mb-6"
        />

        {/* TITLE */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-3">
          Quỹ Học Bổng Blockchain
        </h1>

        {/* DESCRIPTION */}
        <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed mb-6">
          Hỗ trợ học sinh – sinh viên có hoàn cảnh khó khăn. Tất cả khoản học
          bổng đều được ghi nhận{" "}
          <span className="font-medium text-blue-600">
            minh bạch trên blockchain
          </span>{" "}
          để đảm bảo công bằng tuyệt đối.
        </p>

        {/* CTA BUTTON */}
        <button
          onClick={handleRegisterClick}
          className="px-8 py-2.5 rounded-full bg-blue-600 text-white text-sm md:text-base font-medium shadow hover:bg-blue-700 transition"
        >
          Đăng ký nhận học bổng
        </button>

        {/* SUB TEXT */}
        <p className="text-xs text-slate-500 mt-3">
          Bạn sẽ đi đến trang nhập thông tin và chờ admin xét duyệt.
        </p>
      </div>
    </div>
  );
}
