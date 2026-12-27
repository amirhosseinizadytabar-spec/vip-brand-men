'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { getFeaturedProducts } from '@/data/mockData';
import { ProductCard } from '@/components/ProductCard';

export function FeaturedCollection() {
  const featured = getFeaturedProducts();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'next' | 'prev') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === 'next' ? -280 : 280;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section
      aria-labelledby="featured-heading"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
        {/* Right Intro Column in RTL */}
        <div className="flex flex-col justify-center items-start">
          <div className="w-full flex items-end justify-between lg:block">
            <div>
              <span className="text-xs sm:text-sm font-bold text-[#F26522] tracking-wide mb-1.5 block">
                کالکشن ویژه
              </span>
              <h2
                id="featured-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1A1A1A] leading-[1.2] mb-2 lg:mb-4"
              >
                استایل خود را
                <span className="lg:block text-[#F26522]"> ارتقا دهید</span>
              </h2>
            </div>

            {/* Mobile Carousel Controls */}
            <div className="flex lg:hidden items-center gap-2 pb-2">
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

          <p className="text-xs sm:text-sm lg:text-[15px] text-[#666666] leading-relaxed mb-5 lg:mb-7 max-w-xs">
            مجموعه اختصاصی برای آقایان خوش‌پوش.
          </p>

          <Link
            href="/collections"
            className="group inline-flex items-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-6 py-3 lg:px-7 lg:py-3.5 text-xs sm:text-sm font-bold shadow-lg shadow-[#F26522]/25 transition-all duration-300"
          >
            <span>مشاهده کالکشن</span>
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* Horizontal Carousel on Mobile/Tablet + 3-Col Grid on Desktop */}
        <div
          ref={scrollRef}
          className="lg:col-span-3 flex lg:grid lg:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2"
        >
          {featured.map((product) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-[74vw] sm:w-[270px] lg:w-auto snap-start"
            >
              <ProductCard product={product} variant="featured" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
