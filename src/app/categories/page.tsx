import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES, PRODUCTS, SITE_CONFIG } from '@/data/mockData';
import { ProductCard } from '@/components/ProductCard';
import { AmbientHalo } from '@/components/AmbientHalo';
import { toPersianDigits } from '@/lib/format';

export const metadata: Metadata = {
  title: 'دسته‌بندی محصولات VIP',
  description:
    'مشاهده تمامی دسته‌بندی‌های فروشگاه پوشاک مردانه VIP — کاپشن، هودی، دورس، شلوار جین، شلوار اسلش و کفش مردانه.',
  alternates: { canonical: '/categories' },
};

export default function CategoriesPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'خانه', item: SITE_CONFIG.url },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'دسته‌بندی محصولات',
        item: `${SITE_CONFIG.url}/categories`,
      },
    ],
  };

  return (
    <div className="relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <AmbientHalo position="right" top="top-10" size="md" />
      <AmbientHalo position="left" top="top-[52%]" size="lg" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-16 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="مسیر صفحه" className="flex items-center gap-2 text-xs text-[#666666]">
          <Link href="/" className="hover:text-[#F26522] transition-colors">
            خانه
          </Link>
          <span>/</span>
          <span className="text-[#1A1A1A] font-semibold">دسته‌بندی محصولات</span>
        </nav>

        {/* Page Header */}
        <div className="rounded-[28px] bg-[#F3EEE8] border border-[#EAE4DC] p-6 sm:p-9 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#F26522] block mb-1.5">
              ویترین پوشاک مردانه VIP
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-[#1A1A1A]">
              دسته‌بندی محصولات
            </h1>
            <p className="text-xs sm:text-sm text-[#666666] mt-2 max-w-2xl leading-relaxed">
              دسته مورد نظر خود را انتخاب کنید تا تمامی مدل‌ها، رنگ‌ها و سایزهای موجود در آن دسته را با فیلتر کامل ببینید.
            </p>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-[#141414] hover:bg-[#F26522] text-white px-5 py-2.5 text-xs font-bold transition-colors"
          >
            <span>مشاهده همه محصولات</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* All 6 Category Cards Grid */}
        <section aria-label="فهرست دسته‌بندی‌ها">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="group relative aspect-[3/4] rounded-[24px] overflow-hidden border border-[#EAE4DC] hover:border-[#F26522]/70 bg-[#EAE4DC] transition-all duration-300 hover:-translate-y-1.5 shadow-sm hover:shadow-[0_18px_34px_-12px_rgba(242,101,34,0.28)]"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141414]/90 via-[#141414]/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-white">
                  <h2 className="text-base sm:text-lg font-extrabold leading-tight">
                    {cat.name}
                  </h2>
                  <p className="text-[11px] text-white/80 mt-0.5 line-clamp-1">
                    {cat.subtitle}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF9E6D] mt-1.5">
                    <span>{toPersianDigits(cat.itemCount)} محصول</span>
                    <ArrowLeft className="w-3 h-3 transition-transform duration-300 group-hover:-translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Detailed Category Previews */}
        <section className="space-y-10 pt-2">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-bold text-[#F26522]">گزیده دسته‌بندی‌ها</span>
              <h2 className="text-xl sm:text-2xl font-black text-[#1A1A1A] mt-1">
                محبوب‌ترین محصولات هر دسته
              </h2>
            </div>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline"
            >
              <span>کاتالوگ کامل</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTS.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} variant="catalog" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
