import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-5">
      <p className="text-7xl font-black text-[#F26522]">۴۰۴</p>
      <h1 className="text-2xl font-black text-[#1A1A1A]">صفحه مورد نظر یافت نشد</h1>
      <p className="text-sm text-[#666666]">
        ممکن است آدرس تغییر کرده باشد یا این محصول از کالکشن خارج شده باشد.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full bg-[#141414] hover:bg-[#F26522] text-white px-7 py-3 text-sm font-bold transition-colors"
      >
        <span>بازگشت به صفحه اصلی</span>
        <ArrowLeft className="w-4 h-4" />
      </Link>
    </div>
  );
}
