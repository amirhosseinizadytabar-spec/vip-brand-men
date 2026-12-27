import type { Metadata } from 'next';
import { CountdownTimer } from '@/components/CountdownTimer';
import { CatalogView } from '@/components/CatalogView';
import { PRODUCTS } from '@/data/mockData';

export const metadata: Metadata = {
  title: 'پیشنهادهای ویژه و حراج فصلی',
  description: 'تخفیف‌های واقعی و زمان‌دار پوشاک مردانه VIP روی محصولات منتخب با موجودی محدود.',
};

export default function OffersPage() {
  const discounted = PRODUCTS.filter((p) => p.old_price_toman && p.old_price_toman > p.price_toman);

  return (
    <div>
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="rounded-3xl bg-[#141414] text-white px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#F26522]">کد تخفیف فعال: VIP30</p>
            <p className="text-sm sm:text-base font-bold mt-0.5">
              تخفیف‌های زمان‌دار تا پایان شمارش معکوس فعال هستند
            </p>
          </div>
          <div className="bg-[#FBF9F6] text-[#1A1A1A] px-4 py-2.5 rounded-2xl">
            <CountdownTimer />
          </div>
        </div>
      </div>

      <CatalogView
        initialProducts={discounted}
        initialOnlyDiscount
        eyebrow="تخفیف‌های زمان‌دار"
        pageTitle="پیشنهادهای ویژه VIP"
        pageSubtitle="تخفیف‌های واقعی روی محصولات منتخب با موجودی محدود و ضمانت اصالت و تعویض سایز."
      />
    </div>
  );
}
