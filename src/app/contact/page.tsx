'use client';

import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SITE_CONFIG } from '@/data/mockData';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold text-[#F26522]">همراه شما هستیم</span>
        <h1 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] mt-1.5">
          تماس با پوشاک مردانه VIP
        </h1>
        <p className="text-sm text-[#666666] mt-2">
          برای مشاوره انتخاب سایز، پیگیری سفارش یا خرید حضوری در بوتیک فرشته با ما در ارتباط باشید.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          {[
            {
              icon: Phone,
              label: 'تلفن پشتیبانی و مشاوره سایز',
              value: SITE_CONFIG.phone,
              dir: 'ltr' as const,
            },
            {
              icon: Mail,
              label: 'ایمیل ارتباط با مشتریان',
              value: SITE_CONFIG.email,
              dir: 'ltr' as const,
            },
            {
              icon: MapPin,
              label: 'نشانی بوتیک مرکزی',
              value: SITE_CONFIG.address,
              dir: 'rtl' as const,
            },
            {
              icon: Clock,
              label: 'ساعات پاسخگویی',
              value: SITE_CONFIG.workingHours,
              dir: 'rtl' as const,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-2xl bg-white border border-[#EAE4DC] p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#FFF1EA] text-[#F26522] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#666666]">{item.label}</p>
                  <p className="text-sm font-bold text-[#1A1A1A] mt-1" dir={item.dir}>
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 rounded-[28px] bg-white border border-[#EAE4DC] p-6 sm:p-8">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600" />
              <h2 className="text-xl font-black text-[#1A1A1A]">پیام شما با موفقیت ارسال شد</h2>
              <p className="text-sm text-[#666666] max-w-md">
                تیم پشتیبانی پوشاک مردانه VIP در کمتر از ۲ ساعت کاری با شما تماس خواهد گرفت.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4"
            >
              <h2 className="text-lg font-extrabold text-[#1A1A1A] mb-2">ارسال پیام مستقیم</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1.5">نام و نام خانوادگی</label>
                  <input
                    required
                    type="text"
                    placeholder="نام شما"
                    className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] px-4 py-3 text-sm focus:outline-none focus:border-[#F26522]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1.5">شماره تماس</label>
                  <input
                    required
                    type="tel"
                    dir="ltr"
                    placeholder="09123456789"
                    className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] px-4 py-3 text-sm text-left focus:outline-none focus:border-[#F26522]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5">موضوع</label>
                <input
                  required
                  type="text"
                  placeholder="مشاوره سایزبندی، پیگیری سفارش، همکاری..."
                  className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] px-4 py-3 text-sm focus:outline-none focus:border-[#F26522]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5">متن پیام</label>
                <textarea
                  required
                  rows={4}
                  placeholder="پیام خود را بنویسید..."
                  className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] px-4 py-3 text-sm focus:outline-none focus:border-[#F26522]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-8 py-3.5 text-sm font-bold shadow-lg shadow-[#F26522]/25 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>ارسال پیام</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
