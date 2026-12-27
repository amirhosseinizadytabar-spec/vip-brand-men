'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Flame, ShoppingBag } from 'lucide-react';
import { getSpecialOffers } from '@/data/mockData';
import { CountdownTimer } from '@/components/CountdownTimer';
import { useStore } from '@/context/StoreContext';
import { calcDiscountPercent, formatToman, toPersianDigits } from '@/lib/format';

export function SpecialOffers() {
  const offers = getSpecialOffers();
  const { addToCart } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'next' | 'prev') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === 'next' ? -300 : 300;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section
      aria-labelledby="special-offers-heading"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24"
    >
      <div className="rounded-[28px] sm:rounded-[32px] bg-[#F3EEE8] border border-[#EAE4DC] p-5 sm:p-8 lg:p-10">
        {/* Top Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#EAE4DC]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#F26522] mb-1">
                <Flame className="w-4 h-4" />
                تخفیف‌های زمان‌دار
              </span>
              <h2
                id="special-offers-heading"
                className="text-xl sm:text-3xl font-black text-[#1A1A1A]"
              >
                پیشنهادهای ویژه
              </h2>
              <p className="text-xs sm:text-sm text-[#666666] mt-1">
                فقط وقتی تخفیف واقعی و زمان‌دار دارید
              </p>
            </div>

            {/* Mobile carousel controls */}
            <div className="flex md:hidden items-center gap-1.5 pt-1 shrink-0">
              <button
                type="button"
                onClick={() => scroll('prev')}
                aria-label="پیشنهاد قبلی"
                className="w-8 h-8 rounded-full bg-white border border-[#EAE4DC] flex items-center justify-center text-[#1A1A1A]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll('next')}
                aria-label="پیشنهاد بعدی"
                className="w-8 h-8 rounded-full bg-white border border-[#EAE4DC] flex items-center justify-center text-[#1A1A1A]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          <CountdownTimer />
        </div>

        {/* Horizontal Carousel on Mobile + 3-Col Grid on Desktop */}
        <div
          ref={scrollRef}
          className="flex md:grid md:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar mt-6 pb-1"
        >
          {offers.map((product) => {
            const discount = product.old_price_toman
              ? calcDiscountPercent(product.old_price_toman, product.price_toman)
              : 15;
            const total = product.initialStock || 15;
            const soldPercent = Math.min(
              92,
              Math.max(45, Math.round(((total - product.stock) / total) * 100))
            );

            return (
              <article
                key={product.id}
                className="group flex-shrink-0 w-[82vw] sm:w-[340px] md:w-auto snap-start rounded-[24px] bg-white border border-[#EAE4DC] p-4 sm:p-5 flex flex-col justify-between gap-4 vip-card-shadow transition-all duration-300 hover:-translate-y-1"
              >
                {/* Top Info Row + Crisp Product Thumbnail */}
                <div className="flex items-start gap-3.5">
                  <Link
                    href={`/product/${product.slug}`}
                    className="relative w-20 h-24 rounded-2xl bg-[#F3EEE8] overflow-hidden shrink-0 border border-[#EAE4DC]"
                  >
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="80px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <Link
                        href={`/product/${product.slug}`}
                        className="text-sm sm:text-[15px] font-extrabold text-[#1A1A1A] hover:text-[#F26522] transition-colors leading-snug line-clamp-2"
                      >
                        {product.title}
                      </Link>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F26522] text-white text-[11px] font-bold shrink-0">
                        {toPersianDigits(discount)}٪-
                      </span>
                    </div>

                    <div className="flex flex-col gap-0.5 mt-2">
                      {product.old_price_toman && (
                        <span className="text-[11px] text-[#666666] line-through">
                          {formatToman(product.old_price_toman)}
                        </span>
                      )}
                      <span className="text-sm sm:text-base font-black text-[#F26522]">
                        {formatToman(product.price_toman)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stock Progress Bar */}
                <div>
                  <div className="flex items-center justify-between text-[11px] font-medium mb-1.5">
                    <span className="text-[#F26522] font-semibold">
                      تنها {toPersianDigits(product.stock)} عدد باقی مانده
                    </span>
                    <span className="text-[#666666]">
                      {toPersianDigits(soldPercent)}٪ فروخته شده
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#F3EEE8] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-[#F26522] to-[#FF8A4C]"
                      style={{ width: `${soldPercent}%` }}
                    />
                  </div>
                </div>

                {/* Full-width Orange Quick Buy CTA */}
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white py-3 text-xs sm:text-sm font-bold shadow-md shadow-[#F26522]/20 transition-all duration-300 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>خرید سریع</span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
