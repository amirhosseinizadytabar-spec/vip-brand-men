'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { getBestSellers } from '@/data/mockData';
import { ProductCard } from '@/components/ProductCard';

export function BestSellers() {
  const products = getBestSellers();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'next' | 'prev') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === 'next' ? -280 : 280;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section
      aria-labelledby="bestsellers-heading"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-10">
        <div className="sm:text-right">
          <span className="inline-block text-xs sm:text-sm font-bold text-[#F26522] mb-1.5">
            محبوب‌ترین‌ها
          </span>
          <h2
            id="bestsellers-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1A1A1A] mb-1.5"
          >
            پرفروش‌ترین‌های VIP
          </h2>
          <p className="text-xs sm:text-sm text-[#666666]">
            محصولاتی که مشتری‌ها بیشتر خریده‌اند
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2">
          <Link
            href="/best-sellers"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline ml-2"
          >
            <span>مشاهده همه</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => scroll('prev')}
              aria-label="محصول قبلی"
              className="w-9 h-9 rounded-full bg-white border border-[#EAE4DC] text-[#1A1A1A] flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll('next')}
              aria-label="محصول بعدی"
              className="w-9 h-9 rounded-full bg-white border border-[#EAE4DC] text-[#1A1A1A] flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel on Mobile + 4-Col Grid on Desktop */}
      <div
        ref={scrollRef}
        className="flex lg:grid lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="flex-shrink-0 w-[74vw] sm:w-[270px] lg:w-auto snap-start"
          >
            <ProductCard product={product} variant="bestseller" />
          </div>
        ))}
      </div>
    </section>
  );
}
