// src/pages/public/AboutPage.jsx
import chartImg from "../../assets/chart.png";

export default function AboutPage() {
  return (
    <div className="bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Tiêu đề trang */}
        <h1 className="text-3xl font-bold text-slate-800 mb-6">
          Bước cùng thế hệ trẻ Việt Nam
        </h1>

        {/* Đoạn giới thiệu chung */}
        <div className="space-y-4 text-slate-700 text-sm md:text-base leading-relaxed mb-8">
          <p>
            Quỹ học bổng Blockchain Đồng Hành được xây dựng với mục tiêu hỗ trợ
            các bạn sinh viên có hoàn cảnh khó khăn nhưng luôn nỗ lực vươn lên
            trong học tập và cuộc sống. Thông qua việc ứng dụng công nghệ
            blockchain, chúng tôi mong muốn mang lại một mô hình học bổng minh
            bạch, dễ kiểm chứng và công bằng cho tất cả mọi người.
          </p>

          <p>
            Bắt đầu từ những ý tưởng đầu tiên của một nhóm sinh viên và kỹ sư
            công nghệ yêu thích blockchain, Quỹ học bổng Blockchain Đồng Hành
            dần hình thành như một nền tảng kết nối các nhà tài trợ trong và
            ngoài nước với các bạn sinh viên tại Việt Nam. Mỗi suất học bổng
            được tài trợ, giải ngân và lưu vết trực tiếp trên mạng lưới
            blockchain, giúp mọi giao dịch luôn rõ ràng và công khai.
          </p>

          <p>
            Từ những suất hỗ trợ ban đầu cho một nhóm nhỏ sinh viên, đến nay quỹ
            đã hướng tới mục tiêu trao tặng hàng nghìn suất học bổng cho sinh
            viên, học sinh tại nhiều trường đại học, cao đẳng và trung học trên
            cả nước. Các khoản đóng góp của nhà tài trợ được theo dõi theo thời
            gian thực, đảm bảo rằng mỗi đồng tiền đều đến đúng người cần.
          </p>
        </div>

        {/* Biểu đồ thống kê */}
        <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 mb-10">
          <h2 className="text-lg font-semibold text-slate-800 mb-2">
            Số suất học bổng được trao qua các năm
          </h2>
          <p className="text-slate-600 text-sm mb-4">
            Biểu đồ minh họa sự tăng trưởng số lượng suất học bổng được trao
            tặng trong từng năm học. Dữ liệu được tổng hợp tự động từ các giao
            dịch giải ngân trên smart contract.
          </p>
          <div className="w-full overflow-x-auto">
            <img
              src={chartImg}
              alt="Biểu đồ số suất học bổng được trao qua các năm"
              className="mx-auto max-h-[420px]"
            />
          </div>
        </div>

        {/* Các giá trị cốt lõi */}
        <h2 className="text-xl font-semibold text-slate-800 mb-3">
          Các giá trị của Quỹ học bổng Blockchain Đồng Hành
        </h2>
        <div className="space-y-4 text-slate-700 text-sm md:text-base leading-relaxed mb-8">
          <p>
            <span className="font-semibold">Sự minh bạch:</span> Mọi khoản đóng
            góp và chi trả học bổng đều được ghi nhận trên blockchain, giúp nhà
            tài trợ, sinh viên và cộng đồng có thể kiểm tra lịch sử giao dịch
            bất cứ lúc nào. Quy trình xét duyệt hồ sơ và giải ngân được số hóa,
            hạn chế tối đa sai sót và can thiệp chủ quan.
          </p>

          <p>
            <span className="font-semibold">Lan tỏa và kết nối:</span> Quỹ đóng
            vai trò cầu nối giữa cộng đồng công nghệ, nhà tài trợ và sinh viên.
            Không chỉ dừng lại ở học bổng, chúng tôi hướng tới việc xây dựng một
            mạng lưới kết nối, cố vấn và hỗ trợ học tập – nghề nghiệp cho các
            bạn trẻ.
          </p>

          <p>
            <span className="font-semibold">Hỗ trợ bền vững:</span> Bên cạnh các
            khoản hỗ trợ tài chính, quỹ còn khuyến khích các chương trình
            mentorship, workshop chia sẻ kỹ năng, kiến thức về công nghệ và tài
            chính, giúp sinh viên phát triển toàn diện hơn trên con đường học
            tập và sự nghiệp.
          </p>
        </div>

        {/* Định hướng tương lai */}
        <h2 className="text-xl font-semibold text-slate-800 mb-3">
          Định hướng giai đoạn 2025 – 2030
        </h2>
        <div className="space-y-4 text-slate-700 text-sm md:text-base leading-relaxed mb-4">
          <p>
            Trong giai đoạn tới, một trong những mục tiêu quan trọng của quỹ là{" "}
            <span className="font-semibold">
              tăng số lượng và giá trị các suất học bổng
            </span>{" "}
            cũng như mở rộng mạng lưới nhà tài trợ trong và ngoài nước. Chúng
            tôi kỳ vọng có thể đồng hành với ngày càng nhiều sinh viên có hoàn
            cảnh khó khăn nhưng luôn nỗ lực vươn lên.
          </p>

          <p>
            Cùng với đó, Quỹ học bổng Blockchain Đồng Hành sẽ tiếp tục phát
            triển những chương trình hỗ trợ mới như mentoring 1–1, cộng đồng học
            tập trực tuyến, các buổi hội thảo về kiến thức chuyên ngành và kỹ
            năng mềm, giúp các bạn sinh viên tự tin hơn trên hành trình học tập
            và lập nghiệp.
          </p>

          <p>
            Với sức mạnh của công nghệ và sự chung tay của cộng đồng, chúng tôi
            tin rằng việc ứng dụng blockchain vào hoạt động thiện nguyện và học
            bổng sẽ tạo nên một mô hình hỗ trợ{" "}
            <span className="font-semibold">chuyên nghiệp, hiệu quả</span> và{" "}
            <span className="font-semibold">bền vững</span> cho thế hệ trẻ Việt
            Nam.
          </p>
        </div>
      </div>
    </div>
  );
}
