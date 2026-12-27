'use client';

import React, { useState } from 'react';
import { CheckCircle2, PackageCheck, Search, Truck } from 'lucide-react';
import { DEMO_ORDERS } from '@/data/mockData';
import { formatToman, toPersianDigits } from '@/lib/format';

export default function OrderTrackingPage() {
  const [code, setCode] = useState('VIP-405912');
  const [searched, setSearched] = useState(true);

  const matched =
    DEMO_ORDERS.find((o) => o.publicId.toLowerCase() === code.trim().toLowerCase()) ||
    DEMO_ORDERS[0];

  const steps = [
    { label: 'ثبت و تایید پرداخت', done: true },
    { label: 'بسته‌بندی اختصاصی VIP', done: true },
    { label: 'تحویل به پیک / پست', done: matched.status === 'shipped' || matched.status === 'delivered' },
    { label: 'تحویل به مشتری', done: matched.status === 'delivered' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16 space-y-8">
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-[#F26522]">رهگیری آنلاین مرسوله</span>
        <h1 className="text-3xl font-black text-[#1A1A1A]">پیگیری سفارش VIP</h1>
        <p className="text-sm text-[#666666]">
          شماره سفارش خود (مثلاً VIP-405912) را وارد کنید تا وضعیت لحظه‌ای ارسال را ببینید.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSearched(true);
        }}
        className="flex flex-col sm:flex-row gap-3 p-3 rounded-3xl bg-white border border-[#EAE4DC] shadow-md"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#666666] absolute right-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            dir="ltr"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="VIP-405912"
            className="w-full rounded-2xl bg-[#FBF9F6] pr-11 pl-4 py-3 text-sm text-left font-mono focus:outline-none focus:ring-2 focus:ring-[#F26522]/30"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-8 py-3 text-sm font-bold transition-colors cursor-pointer"
        >
          استعلام وضعیت
        </button>
      </form>

      {searched && (
        <div className="rounded-[28px] bg-white border border-[#EAE4DC] p-6 sm:p-8 space-y-7 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EAE4DC]">
            <div>
              <p className="text-xs text-[#666666]">کد سفارش</p>
              <p className="text-lg font-black font-mono text-[#1A1A1A]">{matched.publicId}</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF1EA] text-[#F26522] text-xs font-bold">
              <Truck className="w-4 h-4" />
              <span>{matched.statusLabel}</span>
            </div>
          </div>

          {/* Stepper */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {steps.map((step, idx) => (
              <div
                key={step.label}
                className={`rounded-2xl p-4 border ${
                  step.done
                    ? 'bg-[#FFF1EA]/60 border-[#F26522]/40 text-[#1A1A1A]'
                    : 'bg-[#FBF9F6] border-[#EAE4DC] text-[#666666]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold">مرحله {toPersianDigits(idx + 1)}</span>
                  {step.done ? (
                    <CheckCircle2 className="w-4 h-4 text-[#F26522]" />
                  ) : (
                    <PackageCheck className="w-4 h-4 opacity-40" />
                  )}
                </div>
                <p className="text-xs font-bold leading-snug">{step.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="rounded-2xl bg-[#FBF9F6] p-4">
              <span className="text-[#666666] block mb-1">تاریخ ثبت</span>
              <strong className="text-[#1A1A1A]">{matched.date}</strong>
            </div>
            <div className="rounded-2xl bg-[#FBF9F6] p-4">
              <span className="text-[#666666] block mb-1">کد رهگیری پستی</span>
              <strong className="text-[#1A1A1A] font-mono">{toPersianDigits(matched.trackingCode)}</strong>
            </div>
            <div className="rounded-2xl bg-[#FBF9F6] p-4">
              <span className="text-[#666666] block mb-1">مبلغ سفارش</span>
              <strong className="text-[#F26522]">{formatToman(matched.total_toman)}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
