import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES, getFeaturedProducts } from '@/data/mockData';
import { ProductCard } from '@/components/ProductCard';
import { toPersianDigits } from '@/lib/format';

export const metadata: Metadata = {
  title: 'کالکشن‌های ویژه',
  description: 'مرور کالکشن‌های فصلی و اختصاصی پوشاک مردانه VIP برای استایل‌های مدرن، رسمی و اسمارت‌کژوال.',
};

export default function CollectionsPage() {
  const featured = getFeaturedProducts();

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-14">
      <div className="rounded-[32px] bg-[#141414] text-white p-8 sm:p-12 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block text-xs font-bold text-[#F26522] mb-2">
            ✦ لوک‌بوک VIP
          </span>
          <h1 className="text-3xl sm:text-5xl font-black leading-tight mb-4">
            کالکشن‌های اختصاصی <span className="text-[#F26522]">VIP</span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-7">
            مجموعه‌ای هماهنگ از پوشاک مردانه با دوخت ساختارمند، پارچه‌های منتخب و استایل مدرن برای هر روز.
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-7 py-3 text-sm font-bold transition-colors"
          >
            <span>مشاهده تمام محصولات</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Clean 6 Category Editorial Cards */}
      <section>
        <div className="mb-6">
          <span className="text-xs font-bold text-[#F26522]">انتخاب بر اساس دسته</span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] mt-1">
            دسته‌بندی‌های VIP
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group relative aspect-[3/4] rounded-[24px] overflow-hidden border border-[#EAE4DC] bg-[#EAE4DC] transition-all duration-300 hover:-translate-y-1.5 shadow-sm"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 50vw, 17vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141414]/88 via-[#141414]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-white">
                <h3 className="text-base font-extrabold">{cat.name}</h3>
                <p className="text-[11px] text-white/80">
                  {toPersianDigits(cat.itemCount)} آیتم • مشاهده ←
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs font-bold text-[#F26522]">منتخب استایلیست‌ها</span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] mt-1">
              آیتم‌های شاخص فصل
            </h2>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline"
          >
            <span>مشاهده همه</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} variant="featured" />
          ))}
        </div>
      </section>
    </div>
  );
}
