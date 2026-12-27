'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Grid2X2, PackageSearch, ShoppingBag, Store, User } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { toPersianDigits } from '@/lib/format';

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, customer } = useStore();

  const items = [
    {
      href: '/catalog',
      label: 'فروشگاه',
      icon: Store,
      active: pathname.startsWith('/catalog') || pathname.startsWith('/product'),
    },
    {
      href: '/categories',
      label: 'دسته‌بندی‌ها',
      icon: Grid2X2,
      active:
        pathname === '/categories' ||
        pathname.startsWith('/category/') ||
        pathname.startsWith('/collections'),
    },
    {
      href: '/cart',
      label: 'سبد خرید',
      icon: ShoppingBag,
      badge: cartCount,
      active: pathname.startsWith('/cart') || pathname.startsWith('/checkout'),
    },
    {
      href: '/order-tracking',
      label: 'پیگیری خرید',
      icon: PackageSearch,
      active: pathname.startsWith('/order-tracking'),
    },
    {
      href: customer?.loggedIn ? '/account' : '/account/login',
      label: 'حساب کاربری',
      icon: User,
      active: pathname.startsWith('/account') || pathname.startsWith('/wishlist'),
    },
  ];

  return (
    <nav
      aria-label="دسترسی سریع فروشگاه"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-t border-[#EAE4DC] shadow-[0_-8px_30px_-10px_rgba(20,20,20,0.12)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-[66px] px-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 text-[10px] font-bold transition-colors ${
                item.active ? 'text-[#F26522]' : 'text-[#555555] hover:text-[#1A1A1A]'
              }`}
            >
              {item.active && (
                <span className="absolute top-0 inset-x-3 h-[2.5px] rounded-b-full bg-[#F26522]" />
              )}
              <span className="relative">
                <Icon className="w-[21px] h-[21px]" strokeWidth={item.active ? 2.2 : 1.8} />
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="absolute -top-1.5 -left-2 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F26522] text-white text-[10px] font-extrabold flex items-center justify-center shadow-xs">
                    {toPersianDigits(item.badge)}
                  </span>
                )}
              </span>
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
