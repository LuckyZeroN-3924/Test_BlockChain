// src/components/common/Footer.jsx
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#BEE3F8]/20">
      <div className="max-w-6xl mx-auto px-4 py-4 text-[11px] sm:text-xs text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>© {new Date().getFullYear()} Blockchain Scholarship Fund</span>
        <span className="text-slate-500">Minh bạch • Công bằng • An toàn</span>
      </div>
    </footer>
  );
}
