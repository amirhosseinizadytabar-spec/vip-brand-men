import React from 'react';
import { Headphones, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { TRUST_BENEFITS } from '@/data/mockData';

const ICON_MAP = {
  truck: Truck,
  refresh: RefreshCw,
  shield: ShieldCheck,
  headphones: Headphones,
};

export function TrustBar() {
  return (
    <section
      aria-label="مزایای خرید از پوشاک مردانه VIP"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TRUST_BENEFITS.map((item) => {
          const Icon = ICON_MAP[item.icon];
          return (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-[#EAE4DC] p-5 flex items-center gap-4 transition-all duration-300 hover:border-[#F26522]/40 hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FFF1EA] text-[#F26522] flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6" strokeWidth={1.8} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-[#1A1A1A]">{item.title}</h3>
                <p className="text-[11px] text-[#666666] leading-relaxed mt-1">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
