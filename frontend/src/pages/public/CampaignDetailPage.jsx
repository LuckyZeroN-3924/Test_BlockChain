import { useParams } from "react-router-dom";

export default function CampaignDetailPage() {
  const { id } = useParams();

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Chiến dịch #{id} (demo)</h1>
      <p className="text-sm text-slate-600">
        Trang này sẽ hiển thị thông tin chi tiết chiến dịch và nút ủng hộ.
      </p>
    </div>
  );
}
