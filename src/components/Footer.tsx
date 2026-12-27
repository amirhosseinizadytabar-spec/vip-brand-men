'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Check, Globe, MapPin, ShieldCheck } from 'lucide-react';
import { CATEGORIES, SITE_CONFIG } from '@/data/mockData';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#141414] text-white mt-16 sm:mt-20 pb-24 md:pb-10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        {/* Main Footer Grid aligned 1:1 with vipbrandmen.ir routes & structure */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-9 pb-10 border-b border-white/10">
          {/* Column 1: Official VIP Identity */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 leading-none">
              <Image
                src="/images/brands/vip-logo.png"
                alt="VIP"
                width={84}
                height={30}
                className="h-7 w-auto object-contain invert"
              />
              <span className="text-xs text-neutral-400 border-r border-white/15 pr-2.5">
                پوشاک مردانه
              </span>
            </Link>
            <p className="text-sm font-semibold text-[#F26522]">{SITE_CONFIG.tagline}</p>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#F26522] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#F26522] shrink-0" />
                <a
                  href={SITE_CONFIG.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                  dir="ltr"
                >
                  vipbrandmen.ir
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Exact 6 Categories of vipbrandmen.ir */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">دسته‌بندی محصولات</h3>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-[#F26522] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Exact VIP Commerce Pages */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">خدمات مشتریان</h3>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link href="/catalog" className="hover:text-[#F26522] transition-colors">
                  کاتالوگ محصولات
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-[#F26522] transition-colors">
                  سبد خرید
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#F26522] transition-colors">
                  علاقه‌مندی‌ها
                </Link>
              </li>
              <li>
                <Link href="/order-tracking" className="hover:text-[#F26522] transition-colors">
                  پیگیری سفارش
                </Link>
              </li>
              <li>
                <Link href="/account/login" className="hover:text-[#F26522] transition-colors">
                  حساب من
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Guide & Info */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">راهنما و اطلاعات</h3>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link href="/shopping-guide" className="hover:text-[#F26522] transition-colors">
                  راهنمای سایزبندی و خرید
                </Link>
              </li>
              <li>
                <Link href="/shopping-guide#shipping" className="hover:text-[#F26522] transition-colors">
                  روش‌های ارسال
                </Link>
              </li>
              <li>
                <Link href="/shopping-guide#returns" className="hover:text-[#F26522] transition-colors">
                  رویه بازگرداندن کالا
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F26522] transition-colors">
                  درباره ما
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F26522] transition-colors">
                  تماس با ما
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white">عضویت در خبرنامه VIP</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              از جدیدترین کالکشن‌ها و تخفیف‌های زمان‌دار زودتر از همه باخبر شوید.
            </p>
            <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ایمیل شما"
                aria-label="ایمیل شما برای خبرنامه"
                className="flex-1 min-w-0 rounded-full bg-white/10 border border-white/15 px-4 py-2.5 text-xs text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#F26522]"
              />
              <button
                type="submit"
                aria-label="عضویت"
                className="w-10 h-10 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-[11px] text-emerald-400">
                عضویت شما در خبرنامه VIP ثبت شد.
              </p>
            )}
          </div>
        </div>

        {/* Official VIP Trust & Partner Strip (exact match to vip-footer-brands.blade.php) */}
        <div
          aria-label="نشان‌های فروشگاه"
          className="py-6 border-b border-white/10 flex flex-wrap items-center justify-center sm:justify-between gap-4"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/8 border border-white/10 px-4 py-2.5 text-xs font-semibold">
              <Image
                src="/images/brands/torob.svg"
                alt="ترب"
                width={22}
                height={22}
                className="w-5 h-5"
              />
              <span>ترب</span>
            </div>

            <div className="inline-flex items-center justify-center rounded-2xl bg-white px-4 py-2">
              <Image
                src="/images/brands/zibal.svg"
                alt="زیبال"
                width={78}
                height={24}
                className="h-5 w-auto"
              />
            </div>

            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/8 border border-white/10 px-4 py-2.5 text-xs font-semibold">
              <Image
                src="/images/brands/torobpay.svg"
                alt="ترب‌پی"
                width={22}
                height={22}
                className="w-5 h-5"
              />
              <span>ترب‌پی</span>
            </div>
          </div>

          <a
            referrerPolicy="origin"
            target="_blank"
            rel="noopener noreferrer"
            href={SITE_CONFIG.enamadUrl}
            className="inline-flex items-center gap-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2.5 transition-colors"
            title="استعلام اینماد VIP"
          >
            <ShieldCheck className="w-5 h-5 text-[#F26522]" />
            <div className="text-xs leading-tight">
              <span className="block font-bold text-white">استعلام اینماد</span>
              <span className="text-[10px] text-neutral-400">نماد اعتماد الکترونیکی VIP</span>
            </div>
          </a>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>تمامی حقوق برای فروشگاه پوشاک مردانه VIP محفوظ است.</p>
          <div className="flex items-center gap-3">
            <Link href="/shopping-guide#privacy" className="hover:text-neutral-300 transition-colors">
              سیاست حریم خصوصی
            </Link>
            <span>|</span>
            <Link href="/shopping-guide#terms" className="hover:text-neutral-300 transition-colors">
              شرایط استفاده
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
