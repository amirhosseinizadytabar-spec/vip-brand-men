import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

export function PromoBanner() {
  return (
    <section
      aria-labelledby="promo-banner-heading"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20"
    >
      {/* ==================== DESKTOP BANNER (Exact 1493x640 native aspect, ZERO black haze overlay) ==================== */}
      <div className="hidden md:block relative rounded-[32px] bg-[#141414] overflow-hidden border border-black/10 shadow-2xl">
        <Image
          src="/images/promo-banner.webp"
          alt="حراج فصلی پوشاک مردانه VIP با ۳۰ درصد تخفیف"
          width={1493}
          height={640}
          quality={95}
          sizes="(max-width: 1320px) 100vw, 1320px"
          className="w-full h-auto block select-none"
        />

        {/* Crisp RTL Copy placed over the naturally dark right 38% of the photo - ZERO haze overlay */}
        <div className="absolute inset-y-0 right-0 w-[40%] lg:w-[38%] flex flex-col justify-center pr-8 lg:pr-14 pl-4 z-10">
          <span className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F26522]" />
            پیشنهاد محدود
          </span>

          <h2
            id="promo-banner-heading"
            className="text-4xl lg:text-5xl xl:text-6xl font-black leading-tight tracking-tight mb-2.5"
          >
            <span className="text-white">۳۰٪ </span>
            <span className="text-[#F26522]">تخفیف</span>
          </h2>

          <p className="text-sm lg:text-base xl:text-lg text-neutral-300 font-medium mb-6">
            روی محصولات منتخب VIP
          </p>

          <div>
            <Link
              href="/offers"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-[#F26522] text-[#141414] hover:text-white px-7 py-3.5 text-sm font-bold shadow-xl transition-all duration-300"
            >
              <span>مشاهده حراج</span>
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE BANNER (Full uncropped photo on TOP + clean dark copy BELOW, ZERO haze) ==================== */}
      <div className="md:hidden rounded-[28px] bg-[#141414] overflow-hidden shadow-xl border border-black/10">
        <Image
          src="/images/promo-banner.webp"
          alt="حراج فصلی پوشاک مردانه VIP با ۳۰ درصد تخفیف"
          width={1493}
          height={640}
          quality={95}
          sizes="100vw"
          className="w-full h-auto block"
        />
        <div className="p-6 text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F26522]" />
            پیشنهاد محدود
          </span>

          <h2 className="text-3xl font-black leading-tight">
            <span className="text-white">۳۰٪ </span>
            <span className="text-[#F26522]">تخفیف</span>
          </h2>

          <p className="text-xs text-neutral-300">روی محصولات منتخب پوشاک مردانه VIP</p>

          <div className="pt-1">
            <Link
              href="/offers"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white active:bg-[#F26522] active:text-white text-[#141414] px-7 py-3 text-xs font-bold"
            >
              <span>مشاهده حراج</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
