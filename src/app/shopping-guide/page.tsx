import type { Metadata } from 'next';
import { RefreshCw, Ruler, ShieldCheck, Truck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'راهنمای سایزبندی، ارسال و قوانین خرید',
  description: 'جدول کامل سایزبندی پوشاک مردانه VIP، روش‌های ارسال، رویه ۷ روزه تعویض کالا و قوانین حریم خصوصی.',
};

export default function ShoppingGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-16 space-y-8">
      <div className="rounded-[28px] bg-[#F3EEE8] border border-[#EAE4DC] p-7 sm:p-9">
        <span className="text-xs font-bold text-[#F26522]">مرکز راهنمای خریداران</span>
        <h1 className="text-2xl sm:text-4xl font-black text-[#1A1A1A] mt-1">
          راهنمای سایز، ارسال و ضمانت تعویض
        </h1>
      </div>

      {/* Size Table */}
      <section className="rounded-[26px] bg-white border border-[#EAE4DC] p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <Ruler className="w-5 h-5 text-[#F26522]" />
          <h2 className="text-lg font-extrabold text-[#1A1A1A]">جدول سایزبندی بالاتنه (پالتو، کاپشن، هودی، بافت)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-right border-collapse">
            <thead>
              <tr className="bg-[#F3EEE8]">
                <th className="p-3 rounded-r-xl">سایز</th>
                <th className="p-3">دور سینه (cm)</th>
                <th className="p-3">عرض شانه (cm)</th>
                <th className="p-3">قد آستین (cm)</th>
                <th className="p-3 rounded-l-xl">وزن پیشنهادی (kg)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4DC]">
              {[
                ['S', '۹۴ - ۹۸', '۴۳', '۶۲', '۶۰ - ۶۸'],
                ['M', '۹۸ - ۱۰۴', '۴۵', '۶۴', '۶۸ - ۷۷'],
                ['L', '۱۰۴ - ۱۱۰', '۴۷', '۶۵', '۷۷ - ۸۶'],
                ['XL', '۱۱۰ - ۱۱۶', '۴۹', '۶۷', '۸۶ - ۹۵'],
                ['XXL', '۱۱۶ - ۱۲۲', '۵۱', '۶۸', '۹۵ - ۱۰۵'],
              ].map((row) => (
                <tr key={row[0]}>
                  <td className="p-3 font-black text-[#F26522]">{row[0]}</td>
                  <td className="p-3">{row[1]}</td>
                  <td className="p-3">{row[2]}</td>
                  <td className="p-3">{row[3]}</td>
                  <td className="p-3">{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Shipping */}
      <section id="shipping" className="rounded-[26px] bg-white border border-[#EAE4DC] p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2.5">
          <Truck className="w-5 h-5 text-[#F26522]" />
          <h2 className="text-lg font-extrabold text-[#1A1A1A]">روش‌های ارسال</h2>
        </div>
        <p className="text-sm text-[#444444] leading-8">
          سفارش‌های شهر تهران از طریق پیک اختصاصی VIP در همان روز یا روز کاری بعد تحویل می‌شوند. سفارش‌های سایر شهرهای ایران با پست پیشتاز ویژه یا تیپاکس اکسپرس (۱ تا ۳ روز کاری) در بسته‌بندی اختصاصی ارسال می‌گردند. ارسال سفارش‌های بالای ۵,۰۰۰,۰۰۰ تومان کاملاً رایگان است.
        </p>
      </section>

      {/* Returns */}
      <section id="returns" className="rounded-[26px] bg-white border border-[#EAE4DC] p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2.5">
          <RefreshCw className="w-5 h-5 text-[#F26522]" />
          <h2 className="text-lg font-extrabold text-[#1A1A1A]">رویه ۷ روزه تعویض و بازگرداندن کالا</h2>
        </div>
        <p className="text-sm text-[#444444] leading-8">
          تا ۷ روز تقویمی پس از تحویل سفارش می‌توانید در صورت عدم تناسب سایز یا تغییر نظر، درخواست تعویض یا بازگشت کالا ثبت کنید. شرط پذیرش، حفظ تگ اصلی کالا و عدم استفاده یا شستشو است.
        </p>
      </section>

      {/* Terms & Privacy */}
      <section id="terms" className="rounded-[26px] bg-white border border-[#EAE4DC] p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#F26522]" />
          <h2 id="privacy" className="text-lg font-extrabold text-[#1A1A1A]">
            قوانین، مقررات و حریم خصوصی
          </h2>
        </div>
        <p className="text-sm text-[#444444] leading-8">
          تمامی اطلاعات مشتریان (شماره تماس، نشانی و سوابق سفارش) صرفاً برای پردازش، ارسال و پشتیبانی سفارش نگهداری می‌شود و تحت هیچ شرایطی در اختیار اشخاص ثالث قرار نمی‌گیرد. پرداخت‌های آنلاین منحصراً از طریق درگاه‌های شاپرکی معتبر (زیبال، ترب‌پی و اسنپ‌پی) انجام می‌شوند.
        </p>
      </section>
    </div>
  );
}
