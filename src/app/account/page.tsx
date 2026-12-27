'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, LogOut, MapPin, Package, ShoppingBag, User } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { DEMO_ORDERS } from '@/data/mockData';
import { formatToman, toPersianDigits } from '@/lib/format';

export default function AccountPage() {
  const { customer, wishlist, cartCount, logoutCustomer } = useStore();

  if (!customer?.loggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="rounded-[30px] bg-white border border-[#EAE4DC] p-9 space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#F3EEE8] text-[#F26522] flex items-center justify-center mx-auto">
            <User className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-black text-[#1A1A1A]">حساب کاربری VIP</h1>
          <p className="text-sm text-[#666666]">
            برای مشاهده سفارش‌ها، نشانی‌های ذخیره‌شده و امتیاز باشگاه مشتریان وارد شوید.
          </p>
          <Link
            href="/account/login"
            className="inline-flex items-center justify-center rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-8 py-3 text-sm font-bold transition-colors"
          >
            ورود با شماره موبایل
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 space-y-8">
      {/* Header Banner */}
      <div className="rounded-[30px] bg-[#141414] text-white p-7 sm:p-9 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#F26522] flex items-center justify-center font-black text-lg">
            VIP
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black">{customer.name}</h1>
            <p className="text-xs text-neutral-400 mt-1" dir="ltr">
              {customer.mobile}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={logoutCustomer}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-5 py-2.5 text-xs font-bold transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>خروج از حساب</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white border border-[#EAE4DC] p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF1EA] text-[#F26522] flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#666666]">سفارش‌های ثبت‌شده</p>
            <p className="text-xl font-black text-[#1A1A1A]">
              {toPersianDigits(DEMO_ORDERS.length)} سفارش
            </p>
          </div>
        </div>
        <Link
          href="/wishlist"
          className="rounded-2xl bg-white border border-[#EAE4DC] p-5 flex items-center gap-4 hover:border-[#F26522] transition-colors"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#FFF1EA] text-[#F26522] flex items-center justify-center">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#666666]">علاقه‌مندی‌ها</p>
            <p className="text-xl font-black text-[#1A1A1A]">
              {toPersianDigits(wishlist.length)} کالا
            </p>
          </div>
        </Link>
        <Link
          href="/cart"
          className="rounded-2xl bg-white border border-[#EAE4DC] p-5 flex items-center gap-4 hover:border-[#F26522] transition-colors"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#FFF1EA] text-[#F26522] flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#666666]">سبد خرید فعلی</p>
            <p className="text-xl font-black text-[#1A1A1A]">{toPersianDigits(cartCount)} کالا</p>
          </div>
        </Link>
      </div>

      {/* Orders & Saved Address */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-[26px] bg-white border border-[#EAE4DC] p-6 space-y-4">
          <h2 className="text-base font-extrabold text-[#1A1A1A]">سفارش‌های اخیر شما</h2>
          <div className="space-y-3">
            {DEMO_ORDERS.map((order) => (
              <div
                key={order.publicId}
                className="rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] p-4 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-black text-[#1A1A1A]">
                      {order.publicId}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFF1EA] text-[#F26522] text-[11px] font-bold">
                      {order.statusLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#666666] mt-1">
                    تاریخ: {order.date} • {order.gateway} • {toPersianDigits(order.itemsCount)} کالا
                  </p>
                </div>
                <div className="text-left">
                  <p className="text-sm font-black text-[#1A1A1A]">
                    {formatToman(order.total_toman)}
                  </p>
                  <Link
                    href={`/order-tracking?code=${order.publicId}`}
                    className="text-xs font-bold text-[#F26522] hover:underline"
                  >
                    پیگیری مرسوله ←
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 rounded-[26px] bg-white border border-[#EAE4DC] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#F26522]" />
            <h2 className="text-base font-extrabold text-[#1A1A1A]">نشانی پیش‌فرض</h2>
          </div>
          <div className="rounded-2xl bg-[#F3EEE8]/70 p-4 text-xs text-[#1A1A1A] leading-relaxed space-y-1.5">
            <p className="font-bold">تهران، محله فرشته</p>
            <p className="text-[#666666]">خیابان مریم شرقی، پلاک ۱۸، واحد ۴</p>
            <p className="text-[#666666]">کد پستی: ۱۹۶۵۸۱۳۴۵۱</p>
          </div>
        </div>
      </div>
    </div>
  );
}
