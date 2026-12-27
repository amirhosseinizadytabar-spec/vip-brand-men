'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { PAYMENT_GATEWAYS, SHIPPING_METHODS, SITE_CONFIG } from '@/data/mockData';
import { formatToman, toPersianDigits } from '@/lib/format';
import type { PaymentGatewayCode } from '@/lib/types';

export function CartCheckoutView({ mode }: { mode: 'cart' | 'checkout' }) {
  const {
    cart,
    cartSubtotal,
    couponCode,
    couponDiscountAmount,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [selectedShipping, setSelectedShipping] = useState<number>(SHIPPING_METHODS[0].id);
  const [selectedGateway, setSelectedGateway] = useState<PaymentGatewayCode>('zibal');
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    receiver_mobile: '',
    province: 'تهران',
    city: 'تهران',
    postal_code: '',
    address: '',
    customer_note: '',
  });

  const shippingMethod =
    SHIPPING_METHODS.find((m) => m.id === selectedShipping) || SHIPPING_METHODS[0];
  const shippingCost =
    shippingMethod.freeThreshold && cartSubtotal >= shippingMethod.freeThreshold
      ? 0
      : shippingMethod.price_toman;
  const grandTotal = Math.max(0, cartSubtotal - couponDiscountAmount + shippingCost);

  const handleCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput('');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = `VIP-${Math.floor(406000 + Math.random() * 8999)}`;
    setOrderPlacedId(randomId);
    clearCart();
  };

  if (orderPlacedId) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="rounded-[32px] bg-white border border-[#EAE4DC] p-8 sm:p-12 shadow-xl space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A1A]">
            سفارش شما با موفقیت ثبت شد
          </h1>
          <p className="text-sm text-[#666666] leading-relaxed">
            سفارش شما با کد پیگیری{' '}
            <strong className="text-[#F26522] font-mono" dir="ltr">
              {orderPlacedId}
            </strong>{' '}
            ثبت گردید و آماده پردازش و ارسال است.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <Link
              href="/order-tracking"
              className="rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-7 py-3 text-sm font-bold transition-colors"
            >
              پیگیری سفارش
            </Link>
            <Link
              href="/catalog"
              className="rounded-full bg-[#F3EEE8] text-[#1A1A1A] px-7 py-3 text-sm font-bold hover:bg-[#EAE4DC] transition-colors"
            >
              ادامه خرید
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="rounded-[32px] bg-white border border-[#EAE4DC] p-10 space-y-4">
          <div className="w-20 h-20 rounded-full bg-[#F3EEE8] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-9 h-9 text-[#F26522]" />
          </div>
          <h1 className="text-2xl font-black text-[#1A1A1A]">سبد خرید شما خالی است</h1>
          <p className="text-sm text-[#666666]">
            هنوز محصولی به سبد خرید اضافه نکرده‌اید. از کالکشن‌های مدرن VIP دیدن کنید.
          </p>
          <div className="pt-2">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-8 py-3.5 text-sm font-bold transition-colors"
            >
              <span>ورود به فروشگاه</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold text-[#F26522]">
            {mode === 'cart' ? 'مرحله ۱ از ۲' : 'مرحله ۲ از ۲'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] mt-1">
            {mode === 'cart' ? 'سبد خرید شما' : 'تکمیل اطلاعات و پرداخت'}
          </h1>
        </div>
        <Link
          href="/catalog"
          className="text-xs font-bold text-[#666666] hover:text-[#F26522] transition-colors"
        >
          ← ادامه خرید از فروشگاه
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Column */}
        <div className="lg:col-span-8 space-y-6">
          {mode === 'cart' ? (
            <div className="space-y-4">
              {cart.map((item) => (
                <article
                  key={item.key}
                  className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-5 rounded-[24px] bg-white border border-[#EAE4DC]"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative w-24 h-28 rounded-2xl bg-[#F3EEE8] overflow-hidden shrink-0"
                  >
                    <Image src={item.image} alt={item.title} fill sizes="96px" className="object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${item.slug}`}
                      className="text-base font-extrabold text-[#1A1A1A] hover:text-[#F26522] transition-colors"
                    >
                      {item.title}
                    </Link>
                    <div className="flex items-center gap-2 text-xs text-[#666666] mt-1.5">
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#F3EEE8]">سایز {item.size}</span>
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#F3EEE8]">{item.color}</span>
                    </div>
                    <p className="text-xs text-[#666666] mt-2">
                      قیمت واحد: {formatToman(item.price_toman)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#F3EEE8] px-2.5 py-1.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label="افزایش"
                        className="w-7 h-7 rounded-full bg-white flex items-center justify-center hover:text-[#F26522] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <span className="min-w-[20px] text-center text-xs font-bold">
                        {toPersianDigits(item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label="کاهش"
                        className="w-7 h-7 rounded-full bg-white flex items-center justify-center hover:text-[#F26522] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-base font-black text-[#1A1A1A]">
                        {formatToman(item.price_toman * item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label="حذف کالا"
                        className="text-[#666666] hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <form id="vip-checkout-form" onSubmit={handlePlaceOrder} className="space-y-6">
              {/* Receiver & Address Card (mapped 1:1 to Laravel ShopController::checkout fields) */}
              <div className="rounded-[26px] bg-white border border-[#EAE4DC] p-6 space-y-5">
                <h2 className="text-base font-extrabold text-[#1A1A1A]">مشخصات گیرنده و نشانی تحویل</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1A1A1A] mb-1.5">
                      نام و نام خانوادگی گیرنده *
                    </label>
                    <input
                      name="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="مثلاً علی ناطقی"
                      className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] px-4 py-3 text-sm focus:outline-none focus:border-[#F26522]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1A1A1A] mb-1.5">
                      شماره موبایل گیرنده *
                    </label>
                    <input
                      name="receiver_mobile"
                      type="tel"
                      dir="ltr"
                      required
                      value={form.receiver_mobile}
                      onChange={(e) => setForm({ ...form, receiver_mobile: e.target.value })}
                      placeholder="09123456789"
                      className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] px-4 py-3 text-sm text-left focus:outline-none focus:border-[#F26522]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1A1A1A] mb-1.5">استان *</label>
                    <input
                      name="province"
                      required
                      value={form.province}
                      onChange={(e) => setForm({ ...form, province: e.target.value })}
                      className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] px-4 py-3 text-sm focus:outline-none focus:border-[#F26522]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1A1A1A] mb-1.5">شهر *</label>
                    <input
                      name="city"
                      required
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] px-4 py-3 text-sm focus:outline-none focus:border-[#F26522]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#1A1A1A] mb-1.5">
                      کد پستی ۱۰ رقمی *
                    </label>
                    <input
                      name="postal_code"
                      dir="ltr"
                      required
                      maxLength={10}
                      value={form.postal_code}
                      onChange={(e) => setForm({ ...form, postal_code: e.target.value })}
                      placeholder="1965813451"
                      className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] px-4 py-3 text-sm text-left focus:outline-none focus:border-[#F26522]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#1A1A1A] mb-1.5">
                      نشانی کامل پستی *
                    </label>
                    <textarea
                      name="address"
                      rows={3}
                      required
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="خیابان، کوچه، پلاک، واحد..."
                      className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] px-4 py-3 text-sm focus:outline-none focus:border-[#F26522]"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Methods */}
              <div className="rounded-[26px] bg-white border border-[#EAE4DC] p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-[#F26522]" />
                  <h2 className="text-base font-extrabold text-[#1A1A1A]">انتخاب روش ارسال</h2>
                </div>
                <div className="space-y-3">
                  {SHIPPING_METHODS.map((method) => {
                    const isFree = method.freeThreshold && cartSubtotal >= method.freeThreshold;
                    const active = selectedShipping === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-center justify-between gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                          active
                            ? 'border-[#F26522] bg-[#FFF1EA]/50'
                            : 'border-[#EAE4DC] hover:border-[#1A1A1A]/40'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="radio"
                            name="shipping_method_id"
                            checked={active}
                            onChange={() => setSelectedShipping(method.id)}
                            className="mt-1 accent-[#F26522]"
                          />
                          <div>
                            <p className="text-sm font-bold text-[#1A1A1A]">{method.name}</p>
                            <p className="text-xs text-[#666666] mt-0.5">
                              {method.description} • {method.eta}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-[#F26522] shrink-0">
                          {isFree || method.price_toman === 0
                            ? 'رایگان'
                            : formatToman(method.price_toman)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Payment Gateways */}
              <div className="rounded-[26px] bg-white border border-[#EAE4DC] p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#F26522]" />
                  <h2 className="text-base font-extrabold text-[#1A1A1A]">روش پرداخت</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PAYMENT_GATEWAYS.map((gw) => {
                    const active = selectedGateway === gw.code;
                    return (
                      <label
                        key={gw.code}
                        className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                          active
                            ? 'border-[#F26522] bg-[#FFF1EA]/50'
                            : 'border-[#EAE4DC] hover:border-[#1A1A1A]/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="gateway"
                          checked={active}
                          onChange={() => setSelectedGateway(gw.code)}
                          className="mt-1 accent-[#F26522]"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-sm font-bold text-[#1A1A1A]">{gw.name}</span>
                            {gw.badge && (
                              <span className="px-2 py-0.5 rounded-full bg-[#F26522] text-white text-[10px] font-bold">
                                {gw.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#666666] mt-1 leading-relaxed">
                            {gw.description}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Sticky Order Summary Sidebar */}
        <aside className="lg:col-span-4 rounded-[26px] bg-white border border-[#EAE4DC] p-6 space-y-5 sticky top-24">
          <h2 className="text-base font-extrabold text-[#1A1A1A]">خلاصه سفارش</h2>

          {/* Coupon Form */}
          <form onSubmit={handleCoupon} className="space-y-2">
            <label className="text-xs font-semibold text-[#666666] flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-[#F26522]" />
              کد تخفیف (کد آزمایشی: VIP30)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                dir="ltr"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="VIP30"
                className="flex-1 rounded-full bg-[#FBF9F6] border border-[#EAE4DC] px-4 py-2 text-xs text-left uppercase focus:outline-none focus:border-[#F26522]"
              />
              <button
                type="submit"
                className="rounded-full bg-[#141414] hover:bg-[#F26522] text-white px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
              >
                اعمال
              </button>
            </div>
            {couponCode && (
              <div className="flex items-center justify-between text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl">
                <span>کد {couponCode} فعال شد</span>
                <button type="button" onClick={removeCoupon} className="underline cursor-pointer">
                  حذف
                </button>
              </div>
            )}
            {couponMsg && !couponCode && (
              <p className={`text-[11px] ${couponMsg.ok ? 'text-emerald-700' : 'text-red-600'}`}>
                {couponMsg.text}
              </p>
            )}
          </form>

          {/* Breakdown */}
          <div className="space-y-3 pt-4 border-t border-[#EAE4DC] text-sm">
            <div className="flex items-center justify-between text-[#666666]">
              <span>جمع کالاها</span>
              <span className="font-bold text-[#1A1A1A]">{formatToman(cartSubtotal)}</span>
            </div>
            {couponDiscountAmount > 0 && (
              <div className="flex items-center justify-between text-[#F26522]">
                <span>تخفیف کد ({couponCode})</span>
                <span className="font-bold">- {formatToman(couponDiscountAmount)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-[#666666]">
              <span>هزینه ارسال</span>
              <span className="font-bold text-emerald-700">
                {shippingCost === 0 ? 'رایگان' : formatToman(shippingCost)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#EAE4DC] flex items-center justify-between">
              <span className="font-extrabold text-[#1A1A1A]">مبلغ قابل پرداخت</span>
              <span className="text-xl font-black text-[#F26522]">{formatToman(grandTotal)}</span>
            </div>
          </div>

          {mode === 'cart' ? (
            <Link
              href="/checkout"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white py-4 text-sm font-extrabold shadow-lg shadow-[#F26522]/25 transition-all"
            >
              <span>ادامه و تسویه حساب</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          ) : (
            <button
              type="submit"
              form="vip-checkout-form"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white py-4 text-sm font-extrabold shadow-lg shadow-[#F26522]/25 transition-all cursor-pointer"
            >
              <span>تایید و پرداخت آنلاین</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#666666]">
            <ShieldCheck className="w-4 h-4 text-[#F26522]" />
            <span>ارسال رایگان بالای {formatToman(SITE_CONFIG.freeShippingThreshold)} • ۷ روز ضمانت تعویض</span>
          </p>
        </aside>
      </div>
    </div>
  );
}
