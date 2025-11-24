// src/pages/student/StudentDashboard.jsx
import { useNavigate } from "react-router-dom";
import schImg from "../../assets/sch_new.jpg";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const goHome = () => navigate("/");
  const goNewApplication = () => navigate("/student/applications/new");
  const goCampaigns = () => navigate("/campaigns");

  return (
    <div className="w-full px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#0EA5E9]">
            Bạn đang tìm học bổng?
          </h1>
          <p className="text-slate-600 mt-2">
            Khám phá các quỹ học bổng minh bạch – an toàn – giải ngân trực tiếp.
          </p>
        </div>

        <div className="bg-white border border-[#BEE3F8] rounded-xl shadow-lg flex flex-col md:flex-row overflow-hidden">
          <div className="md:w-1/2 w-full">
            <img
              src={schImg}
              alt="Scholarship"
              className="w-full h-full object-cover"
            />

            <div className="p-5 bg-[#EBF8FF] border-t border-[#BEE3F8]">
              <h3 className="text-sm font-semibold text-[#0EA5E9] uppercase">
                Tóm tắt quỹ
              </h3>
              <p className="text-slate-700 mt-2">
                <span className="font-semibold text-[#0EA5E9]">
                  Tổng số chiến dịch:
                </span>{" "}
                12
              </p>
              <p className="text-slate-700">
                <span className="font-semibold text-[#0EA5E9]">
                  Tổng giá trị cam kết:
                </span>{" "}
                ≈ 50 ETH
              </p>
            </div>
          </div>

          <div className="md:w-1/2 w-full p-8">
            <h2 className="text-2xl font-bold text-[#0EA5E9] mb-4">
              QUỸ HỌC BỔNG BLOCKCHAIN
            </h2>

            <p className="text-slate-600 leading-relaxed mb-4">
              Đăng nhập bằng ví MetaMask, nộp hồ sơ và theo dõi kết quả xử lý.
            </p>

            <ul className="list-disc ml-6 text-slate-600 mb-6">
              <li>Minh bạch: giao dịch lưu on-chain.</li>
              <li>Nhanh chóng: duyệt & giải ngân trực tuyến.</li>
              <li>An toàn: chuyển trực tiếp vào ví sinh viên.</li>
            </ul>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={goNewApplication}
                className="px-5 py-2.5 rounded-xl bg-[#38BDF8] text-white text-sm font-semibold hover:bg-[#0EA5E9]"
              >
                Nộp hồ sơ
              </button>

              <button
                onClick={goCampaigns}
                className="px-5 py-2.5 rounded-xl border border-[#BEE3F8] text-[#0EA5E9] hover:bg-[#BEE3F8]/30"
              >
                Các nhà tài trợ
              </button>

              <button
                onClick={goHome}
                className="px-5 py-2.5 rounded-xl text-sm text-slate-600 hover:text-[#0EA5E9]"
              >
                Quay lại trang giới thiệu
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
