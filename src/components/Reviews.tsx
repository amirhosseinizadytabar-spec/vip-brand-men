import React from 'react';
import { BadgeCheck, Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '@/data/mockData';

export function Reviews() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24"
    >
      <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
        <span className="inline-block text-xs sm:text-sm font-bold text-[#F26522] mb-2">
          صدای مشتریان
        </span>
        <h2
          id="reviews-heading"
          className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1A1A1A] mb-2.5"
        >
          نظرات و رضایت خریداران
        </h2>
        <p className="text-sm text-[#666666]">
          بازخوردهای واقعی درباره کیفیت، سایز و تجربه خرید
        </p>
      </div>

      {/* Horizontal snap-carousel on mobile, 3-column grid on desktop */}
      <div className="flex md:grid md:grid-cols-3 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2">
        {CUSTOMER_REVIEWS.map((review) => (
          <article
            key={review.id}
            className="flex-shrink-0 w-[86%] sm:w-[360px] md:w-auto snap-start rounded-[24px] bg-white border border-[#EAE4DC] p-6 sm:p-7 flex flex-col justify-between gap-6 vip-card-shadow"
          >
            <div>
              {/* 5 Orange Stars */}
              <div className="flex items-center gap-1 mb-4" aria-label="امتیاز ۵ از ۵">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 text-[#F26522] fill-[#F26522]"
                  />
                ))}
              </div>

              <p className="text-sm sm:text-[15px] text-[#1A1A1A]/90 leading-relaxed">
                «{review.text}»
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-[#F3EEE8]">
              <div className="w-11 h-11 rounded-full bg-[#141414] text-white font-bold text-xs flex items-center justify-center shrink-0">
                {review.initials}
              </div>
              <div>
                <p className="text-sm font-bold text-[#1A1A1A]">{review.name}</p>
                <p className="inline-flex items-center gap-1 text-[11px] text-[#666666] mt-0.5">
                  <BadgeCheck className="w-3.5 h-3.5 text-[#F26522]" />
                  <span>{review.tag}</span>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
