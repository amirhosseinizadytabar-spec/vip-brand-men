'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Heart, Menu, Search, ShoppingBag, User, X, ChevronLeft } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { toPersianDigits } from '@/lib/format';
import { CATEGORIES } from '@/data/mockData';

// Aligned 1:1 with live vipbrandmen.ir routes + dedicated /categories page
const NAV_LINKS = [
  { href: '/', label: 'خانه' },
  { href: '/catalog', label: 'محصولات' },
  { href: '/categories', label: 'دسته‌بندی‌ها' },
  { href: '/best-sellers', label: 'پرفروش‌ها' },
  { href: '/offers', label: 'پیشنهادهای ویژه' },
  { href: '/shopping-guide', label: 'راهنمای خرید' },
  { href: '/order-tracking', label: 'پیگیری سفارش' },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, openCart, openSearch, customer } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileHeaderHidden, setMobileHeaderHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 18);

      // Smart mobile headroom: hide on scroll down, immediately reappear on scroll up
      if (currentY <= 36) {
        setMobileHeaderHidden(false);
      } else if (currentY > lastScrollYRef.current + 8 && currentY > 72) {
        setMobileHeaderHidden(true);
      } else if (currentY < lastScrollYRef.current - 6) {
        setMobileHeaderHidden(false);
      }
      lastScrollYRef.current = currentY;
    };

    lastScrollYRef.current = window.scrollY;
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Utility Bar: Desktop ONLY (hidden on mobile per user request) */}
      <div className="hidden md:block bg-[#141414] text-white/90 text-xs">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
          <span className="font-medium truncate">
            فروشگاه پوشاک مردانه VIP · ارسال سریع به سراسر ایران
          </span>
          <div className="flex items-center gap-4 shrink-0">
            <Link href="/shopping-guide" className="hover:text-[#F26522] transition-colors">
              راهنمای سایز و خرید
            </Link>
            <Link
              href="/order-tracking"
              className="font-semibold text-[#FF9B6A] hover:text-white transition-colors"
            >
              پیگیری سفارش
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header: Smart Hide-on-Scroll-Down / Show-on-Scroll-Up on mobile, Sticky on desktop */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ease-out will-change-transform ${
          mobileHeaderHidden && !mobileOpen
            ? '-translate-y-full opacity-0 pointer-events-none md:translate-y-0 md:opacity-100 md:pointer-events-auto'
            : 'translate-y-0 opacity-100'
        } ${
          scrolled
            ? 'bg-[#FBF9F6]/92 backdrop-blur-xl border-b border-[#EAE4DC] shadow-[0_6px_24px_-12px_rgba(26,26,26,0.08)]'
            : 'bg-[#FBF9F6]/85 backdrop-blur-md border-b border-[#EAE4DC]/60'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[60px] md:h-[74px] flex items-center justify-between gap-4">
          {/* Right: Mobile menu button + Official VIP Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="باز کردن منو"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#EAE4DC] text-[#1A1A1A] hover:border-[#F26522] hover:text-[#F26522] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              href="/"
              className="group flex items-center gap-2.5 leading-none"
              aria-label="خانه VIP"
            >
              <Image
                src="/images/brands/vip-logo.png"
                alt="VIP"
                width={72}
                height={26}
                priority
                className="h-6 sm:h-7 w-auto object-contain"
              />
              <span className="inline-block text-[11px] font-semibold text-[#666666] border-r border-[#EAE4DC] pr-2.5">
                پوشاک مردانه
              </span>
            </Link>
          </div>

          {/* Center: Navigation Links (Desktop) */}
          <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : link.href === '/categories'
                    ? pathname === '/categories' || pathname.startsWith('/category/')
                    : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-[13.5px] font-medium rounded-full transition-all duration-300 ${
                    isActive
                      ? 'text-[#F26522] font-bold'
                      : 'text-[#1A1A1A]/85 hover:text-[#F26522] hover:bg-[#F3EEE8]/70'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 inset-x-4 h-[2px] rounded-full bg-[#F26522]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Left: Tools — Search & Cart hidden on mobile top bar per user request */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="جست‌وجو"
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full text-[#1A1A1A] hover:bg-[#F3EEE8] hover:text-[#F26522] transition-all cursor-pointer"
            >
              <Search className="w-[20px] h-[20px]" strokeWidth={1.8} />
            </button>

            <Link
              href="/wishlist"
              aria-label="علاقه‌مندی‌ها"
              className="relative inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full text-[#1A1A1A] hover:bg-[#F3EEE8] hover:text-[#F26522] transition-all"
            >
              <Heart className="w-[19px] h-[19px] md:w-[20px] md:h-[20px]" strokeWidth={1.8} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#141414] text-white text-[10px] font-bold flex items-center justify-center">
                  {toPersianDigits(wishlist.length)}
                </span>
              )}
            </Link>

            <Link
              href={customer?.loggedIn ? '/account' : '/account/login'}
              aria-label="حساب من"
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full text-[#1A1A1A] hover:bg-[#F3EEE8] hover:text-[#F26522] transition-all"
            >
              <User className="w-[20px] h-[20px]" strokeWidth={1.8} />
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label="سبد خرید"
              className="hidden md:inline-flex relative items-center justify-center w-10 h-10 rounded-full text-[#1A1A1A] hover:bg-[#F3EEE8] hover:text-[#F26522] transition-all cursor-pointer"
            >
              <ShoppingBag className="w-[20px] h-[20px]" strokeWidth={1.8} />
              <span className="absolute -top-0.5 -left-0.5 min-w-[20px] h-[20px] px-1 rounded-full bg-[#F26522] text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                {toPersianDigits(cartCount)}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over RTL Drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${
          mobileOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-[#141414]/50 backdrop-blur-xs transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          data-lenis-prevent
          className={`absolute top-0 right-0 bottom-0 w-[84%] max-w-[340px] bg-[#FBF9F6] shadow-2xl border-l border-[#EAE4DC] flex flex-col transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#EAE4DC]">
            <div className="flex items-center gap-2">
              <Image
                src="/images/brands/vip-logo.png"
                alt="VIP"
                width={64}
                height={24}
                className="h-6 w-auto object-contain"
              />
              <span className="text-[11px] text-[#666666]">پوشاک مردانه</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="بستن منو"
              className="w-9 h-9 rounded-full bg-white border border-[#EAE4DC] flex items-center justify-center text-[#1A1A1A]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
            {/* Search button inside Drawer */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openSearch();
              }}
              className="w-full flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-white border border-[#EAE4DC] text-xs font-medium text-[#666666]"
            >
              <Search className="w-4 h-4 text-[#F26522]" />
              <span>جست‌وجو در محصولات VIP...</span>
            </button>

            <nav aria-label="منوی موبایل" className="space-y-1">
              {[
                ...NAV_LINKS,
                { href: '/about', label: 'درباره ما' },
                { href: '/contact', label: 'تماس با ما' },
              ].map((link) => {
                const isActive =
                  link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                      isActive ? 'bg-[#F26522] text-white' : 'text-[#1A1A1A] hover:bg-[#F3EEE8]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronLeft className="w-4 h-4 opacity-70" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-[#EAE4DC]">
              <p className="px-3 mb-2.5 text-xs font-semibold text-[#666666]">
                دسته‌بندی محصولات VIP
              </p>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/category/${cat.slug}`}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-[#EAE4DC] text-xs font-medium text-[#1A1A1A] hover:border-[#F26522] hover:text-[#F26522] transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[#EAE4DC] bg-white">
            <Link
              href={customer?.loggedIn ? '/account' : '/account/login'}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] text-white py-3 text-sm font-medium hover:bg-[#F26522] transition-colors"
            >
              <User className="w-4 h-4" />
              <span>{customer?.loggedIn ? 'حساب من' : 'ورود / ثبت‌نام'}</span>
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
