import type { Metadata } from 'next';
import { CatalogView } from '@/components/CatalogView';
import { getBestSellers, PRODUCTS } from '@/data/mockData';

export const metadata: Metadata = {
  title: 'پرفروش‌ترین‌های VIP',
  description: 'محبوب‌ترین و پرفروش‌ترین محصولات پوشاک مردانه VIP با بالاترین رضایت خریداران.',
};

export default function BestSellersPage() {
  const bestSellers = [...getBestSellers(), ...PRODUCTS.filter((p) => !p.isBestSeller)];
  return (
    <CatalogView
      initialProducts={bestSellers}
      eyebrow="محبوب‌ترین‌ها"
      pageTitle="پرفروش‌ترین‌های VIP"
      pageSubtitle="محصولاتی که بیشترین انتخاب، تکرار خرید و امتیاز ۵ ستاره را از مشتریان VIP دریافت کرده‌اند."
    />
  );
}
