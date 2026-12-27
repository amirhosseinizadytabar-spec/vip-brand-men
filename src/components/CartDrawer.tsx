'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatToman, toPersianDigits } from '@/lib/format';
import { SITE_CONFIG } from '@/data/mockData';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const remainingForFreeShipping = Math.max(0, SITE_CONFIG.freeShippingThreshold - cartSubtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((cartSubtotal / SITE_CONFIG.freeShippingThreshold) * 100)
  );

  return (
    <div
      className={`fixed inset-0 z-[65] transition-all duration-300 ${
        isCartOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
      }`}
      aria-hidden={!isCartOpen}
    >
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-[#141414]/55 backdrop-blur-xs transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        aria-label="سبد خرید"
        data-lenis-prevent
        className={`absolute top-0 left-0 bottom-0 w-full max-w-[420px] bg-[#FBF9F6] shadow-2xl border-r border-[#EAE4DC] flex flex-col transition-transform duration-300 ${
          isCartOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#EAE4DC] bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F26522]" />
            <h2 className="text-base font-bold text-[#1A1A1A]">سبد خرید شما</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEE8] text-xs font-semibold text-[#1A1A1A]">
              {toPersianDigits(cartCount)} کالا
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="بستن سبد خرید"
            className="w-9 h-9 rounded-full bg-[#F3EEE8] hover:bg-[#EAE4DC] flex items-center justify-center text-[#1A1A1A] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free shipping progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3.5 bg-[#F3EEE8]/70 border-b border-[#EAE4DC]">
            <p className="text-xs font-medium text-[#1A1A1A] mb-2">
              {remainingForFreeShipping === 0 ? (
                <span className="text-emerald-700 font-semibold">
                  تبریک! ارسال سفارش شما کاملاً رایگان شد.
                </span>
              ) : (
                <>
                  فقط <strong className="text-[#F26522]">{formatToman(remainingForFreeShipping)}</strong> تا ارسال رایگان فاصله دارید.
                </>
              )}
            </p>
            <div className="h-1.5 rounded-full bg-[#EAE4DC] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#F26522] transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14">
              <div className="w-20 h-20 rounded-full bg-[#F3EEE8] flex items-center justify-center mb-4">
                <ShoppingBag className="w-9 h-9 text-[#F26522]" strokeWidth={1.6} />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">سبد خرید شما خالی است</h3>
              <p className="text-sm text-[#666666] mb-6 max-w-[260px]">
                از جدیدترین کالکشن‌های پوشاک مردانه VIP دیدن کنید و استایل خود را کامل کنید.
              </p>
              <Link
                href="/catalog"
                onClick={closeCart}
                className="inline-flex items-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-7 py-3 text-sm font-semibold transition-all duration-300"
              >
                <span>مشاهده فروشگاه</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-[#EAE4DC]"
              >
                <Link
                  href={`/product/${item.slug}`}
                  onClick={closeCart}
                  className="relative w-20 h-24 rounded-xl bg-[#F3EEE8] overflow-hidden shrink-0"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={closeCart}
                      className="text-sm font-bold text-[#1A1A1A] hover:text-[#F26522] transition-colors truncate"
                    >
                      {item.title}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label={`حذف ${item.title}`}
                      className="text-[#666666] hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-[#666666] mt-1">
                    <span className="px-2 py-0.5 rounded-md bg-[#F3EEE8]">سایز {item.size}</span>
                    <span className="px-2 py-0.5 rounded-md bg-[#F3EEE8]">{item.color}</span>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#F3EEE8] px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label="افزایش تعداد"
                        className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] hover:text-[#F26522] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold min-w-[18px] text-center">
                        {toPersianDigits(item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label="کاهش تعداد"
                        className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] hover:text-[#F26522] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-[#1A1A1A]">
                      {formatToman(item.price_toman * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout CTA */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#EAE4DC] bg-white space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#666666]">جمع کل سفارش:</span>
              <span className="text-lg font-extrabold text-[#1A1A1A]">
                {formatToman(cartSubtotal)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeCart}
                className="inline-flex items-center justify-center rounded-full border border-[#EAE4DC] bg-[#FBF9F6] hover:border-[#1A1A1A] py-3 text-sm font-semibold text-[#1A1A1A] transition-colors"
              >
                مشاهده سبد
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F26522] hover:bg-[#D95316] py-3 text-sm font-semibold text-white transition-all duration-300 shadow-lg shadow-[#F26522]/25"
              >
                <span>تسویه حساب</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
