'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '@/data/mockData';
import { padTwoFa } from '@/lib/format';

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = HERO_SLIDES.length;
  const slide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [total]);

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  return (
    <section aria-label="معرفی کالکشن جدید" className="relative z-10 w-full pt-3 sm:pt-5">
      {/* ==================== DESKTOP HERO (Exact 1344x756 native 16:9, ZERO haze/blur) ==================== */}
      <div className="hidden md:block max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[32px] overflow-hidden bg-[#F5F0EA] border border-[#EAE4DC] shadow-[0_14px_40px_-16px_rgba(26,26,26,0.12)]">
          <Image
            src={slide.desktopImage}
            alt={slide.alt}
            width={1344}
            height={756}
            priority
            fetchPriority="high"
            quality={95}
            sizes="(max-width: 1344px) 100vw, 1344px"
            className="w-full h-auto block select-none"
          />

          <div className="absolute inset-y-0 right-0 w-[46%] lg:w-[44%] flex flex-col justify-center pr-8 lg:pr-14 pl-4 z-10">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/90 border border-[#EAE4DC] mb-4 shadow-xs">
              <span className="text-[#F26522] text-sm leading-none" aria-hidden="true">
                ✦
              </span>
              <span className="text-xs lg:text-sm font-bold text-[#1A1A1A]">
                {slide.eyebrow}
              </span>
            </div>

            <h1 className="text-4xl lg:text-[58px] xl:text-[64px] font-black leading-[1.15] tracking-tight text-[#1A1A1A] mb-3.5">
              <span className="block">{slide.titleDark}</span>
              <span className="block text-[#F26522]">{slide.titleAccent}</span>
            </h1>

            <p className="text-sm lg:text-base xl:text-lg text-[#444444] font-medium mb-7 max-w-sm leading-relaxed">
              {slide.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={slide.ctaHref}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-7 py-3.5 text-sm lg:text-base font-bold shadow-[0_12px_28px_-8px_rgba(242,101,34,0.5)] transition-all duration-300"
              >
                <span>{slide.ctaText}</span>
                <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#141414] hover:text-white border border-[#EAE4DC] text-[#1A1A1A] px-5 py-3.5 text-sm font-semibold transition-all duration-300"
              >
                دیدن دسته‌ها
              </Link>
            </div>

            <div className="mt-7 lg:mt-10 flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-sm font-bold">
                <span className="text-[#1A1A1A] text-base">{padTwoFa(activeIndex + 1)}</span>
                <span className="text-[#666666]/60">/</span>
                <span className="text-[#666666]">{padTwoFa(total)}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="اسلاید قبلی"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#F26522] border border-[#EAE4DC] hover:border-[#F26522] text-[#1A1A1A] hover:text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="اسلاید بعدی"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#F26522] border border-[#EAE4DC] hover:border-[#F26522] text-[#1A1A1A] hover:text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE HERO (Compact Typography ON TOP inside clean upper space of image, ZERO haze) ==================== */}
      <div className="md:hidden px-3.5">
        <div className="relative rounded-[26px] overflow-hidden border border-[#EAE4DC] bg-[#F5F0EA] shadow-md">
          {/* Native crisp 756x1344 mobile hero image - ZERO fog/blur */}
          <Image
            src={slide.mobileImage}
            alt={slide.alt}
            width={756}
            height={1344}
            priority
            fetchPriority="high"
            quality={95}
            sizes="100vw"
            className="w-full h-auto block select-none"
          />

          {/* Compact editorial text nestled cleanly in the open cream top ~26% above the model's head */}
          <div className="absolute top-0 inset-x-0 z-10 px-4 pt-4 pb-2 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/85 border border-[#EAE4DC]">
                <span className="text-[#F26522] text-[10px] leading-none" aria-hidden="true">
                  ✦
                </span>
                <span className="text-[10px] font-bold text-[#1A1A1A]">{slide.eyebrow}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-[#666666]">
                  <strong className="text-[#1A1A1A]">{padTwoFa(activeIndex + 1)}</strong>/
                  {padTwoFa(total)}
                </span>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="اسلاید قبلی"
                  className="w-7 h-7 rounded-full bg-white/85 border border-[#EAE4DC] flex items-center justify-center text-[#1A1A1A]"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="اسلاید بعدی"
                  className="w-7 h-7 rounded-full bg-white/85 border border-[#EAE4DC] flex items-center justify-center text-[#1A1A1A]"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <h1 className="text-[24px] leading-[1.2] font-black tracking-tight text-[#1A1A1A]">
              <span>{slide.titleDark} </span>
              <span className="text-[#F26522]">{slide.titleAccent}</span>
            </h1>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <p className="text-[11px] font-medium text-[#4A4A4A] leading-snug max-w-[58%] line-clamp-2">
                {slide.subtitle}
              </p>

              <Link
                href={slide.ctaHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F26522] active:bg-[#D95316] text-white px-4 py-2 text-[11px] font-bold shadow-md shadow-[#F26522]/30 shrink-0"
              >
                <span>{slide.ctaText}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
