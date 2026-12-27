'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Heart } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/mockData';
import { ProductCard } from '@/components/ProductCard';
import { toPersianDigits } from '@/lib/format';

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
      <div className="rounded-[28px] bg-[#F3EEE8] border border-[#EAE4DC] p-6 sm:p-9 mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#F26522]">فهرست شخصی شما</span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] mt-1">
            محصولات مورد علاقه
          </h1>
        </div>
        <span className="px-4 py-2 rounded-full bg-white border border-[#EAE4DC] text-xs font-bold">
          {toPersianDigits(savedProducts.length)} کالا
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-[28px] bg-white border border-[#EAE4DC] p-12 text-center max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#FFF1EA] text-[#F26522] flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-extrabold text-[#1A1A1A]">لیست علاقه‌مندی‌ها خالی است</h2>
          <p className="text-sm text-[#666666]">
            با کلیک روی آیکون قلب در کارت هر محصول، آن را برای مقایسه یا خرید بعدی ذخیره کنید.
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-7 py-3 text-sm font-bold transition-colors"
          >
            <span>مشاهده فروشگاه</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant="catalog" />
          ))}
        </div>
      )}
    </div>
  );
}
