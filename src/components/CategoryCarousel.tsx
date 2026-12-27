'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '@/data/mockData';

export function CategoryCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'next' | 'prev') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === 'next' ? -240 : 240;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 scroll-mt-24"
    >
      {/* Clear Section Title + Carousel Controls on Mobile & Desktop */}
      <div className="flex items-end justify-between gap-4 mb-5 sm:mb-7">
        <div>
          <span className="text-xs font-bold text-[#F26522] block mb-1">
            ویترین پوشاک مردانه VIP
          </span>
          <h2
            id="categories-heading"
            className="text-xl sm:text-2xl lg:text-3xl font-black text-[#1A1A1A]"
          >
            دسته‌بندی محصولات
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/categories"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#666666] hover:text-[#F26522] ml-2 transition-colors"
          >
            <span>همه دسته‌ها</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => scroll('prev')}
            aria-label="دسته‌بندی قبلی"
            className="w-9 h-9 rounded-full bg-white border border-[#EAE4DC] text-[#1A1A1A] hover:bg-[#F26522] hover:border-[#F26522] hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-xs"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll('next')}
            aria-label="دسته‌بندی بعدی"
            className="w-9 h-9 rounded-full bg-white border border-[#EAE4DC] text-[#1A1A1A] hover:bg-[#F26522] hover:border-[#F26522] hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-xs"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel on Mobile/Tablet + Crisp 6-Column Grid on Desktop */}
      <div
        ref={scrollRef}
        className="flex lg:grid lg:grid-cols-6 gap-3.5 sm:gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2"
      >
        {CATEGORIES.map((category) => (
          <Link
            key={category.id}
            href={`/category/${category.slug}`}
            className="group relative flex-shrink-0 w-[164px] sm:w-[196px] lg:w-auto aspect-[3/4] rounded-[24px] overflow-hidden border border-[#EAE4DC] hover:border-[#F26522]/70 bg-[#EAE4DC] snap-start transition-all duration-300 hover:-translate-y-1.5 shadow-sm hover:shadow-[0_18px_34px_-12px_rgba(242,101,34,0.28)]"
          >
            {/* Clean full-bleed official VIP studio photography (ZERO dirty cutouts) */}
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(max-width: 640px) 170px, (max-width: 1024px) 200px, 16vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />

            {/* Bottom-only legible label scrim (does not cover the photo subject) */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141414]/88 via-[#141414]/45 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 sm:p-4 text-white">
              <h3 className="text-sm sm:text-base font-extrabold leading-tight">
                {category.name}
              </h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-white/85 group-hover:text-[#FF9E6D] transition-colors mt-0.5">
                <span>مشاهده</span>
                <ArrowLeft className="w-3 h-3 transition-transform duration-300 group-hover:-translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
