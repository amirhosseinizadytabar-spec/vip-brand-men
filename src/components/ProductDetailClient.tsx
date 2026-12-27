'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  BadgeCheck,
  Check,
  CreditCard,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  Ruler,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react';
import type { Product, ProductReview } from '@/lib/types';
import { useStore } from '@/context/StoreContext';
import { calcDiscountPercent, formatToman, toPersianDigits } from '@/lib/format';
import { ProductCard } from '@/components/ProductCard';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted, showToast } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'مشکی');
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0] || 'L');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews' | 'qa'>('desc');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const [reviews, setReviews] = useState<ProductReview[]>(product.reviews || []);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const wishlisted = isWishlisted(product.id);
  const discount = product.old_price_toman
    ? calcDiscountPercent(product.old_price_toman, product.price_toman)
    : 0;
  const installmentAmount = Math.round(product.price_toman / 4);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: product.title, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showToast('لینک محصول در حافظه کپی شد.');
      }
    } catch {
      showToast('لینک محصول آماده اشتراک‌گذاری است.');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewText.trim()) return;
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        author: reviewAuthor.trim(),
        role: 'کاربر سایت VIP',
        rating: reviewRating,
        date: 'امروز',
        comment: reviewText.trim(),
        verified: true,
        fitFeedback: 'کاملاً استاندارد',
      },
      ...prev,
    ]);
    setReviewAuthor('');
    setReviewText('');
    showToast('دیدگاه شما با موفقیت ثبت شد.');
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
      {/* Breadcrumb */}
      <nav aria-label="مسیر محصول" className="flex flex-wrap items-center gap-2 text-xs text-[#666666] mb-7">
        <Link href="/" className="hover:text-[#F26522] transition-colors">
          خانه
        </Link>
        <span>/</span>
        <Link href="/catalog" className="hover:text-[#F26522] transition-colors">
          فروشگاه
        </Link>
        <span>/</span>
        <Link href={`/category/${product.categorySlug}`} className="hover:text-[#F26522] transition-colors">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-[#1A1A1A] font-semibold">{product.title}</span>
      </nav>

      {/* Main PDP Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Gallery (Right in RTL) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[4/4.3] rounded-[30px] bg-[#F3EEE8] border border-[#EAE4DC] overflow-hidden">
            <Image
              src={product.gallery[activeImage] || product.image}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            {discount > 0 && (
              <span className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[#F26522] text-white text-xs font-bold shadow-md">
                {toPersianDigits(discount)}٪ تخفیف ویژه
              </span>
            )}
          </div>

          {product.gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.gallery.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`نمایش تصویر ${toPersianDigits(idx + 1)}`}
                  className={`relative aspect-square rounded-2xl bg-[#F3EEE8] overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImage === idx
                      ? 'border-[#F26522] shadow-md'
                      : 'border-[#EAE4DC] opacity-75 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt="" fill sizes="120px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info & Buy Box (Left in RTL) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3EEE8] text-xs font-bold text-[#F26522]">
                {product.category} • {product.brand}
              </span>
              <span className="text-xs text-[#666666]">کد کالا: {product.sku}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1A1A1A] leading-tight">
              {product.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#666666]">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-[#F26522] fill-[#F26522]" />
                <span className="font-bold text-[#1A1A1A]">
                  {toPersianDigits(product.rating.toFixed(1))}
                </span>
                <span>({toPersianDigits(product.reviewsCount)} دیدگاه)</span>
              </div>
              <span>•</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                موجود در انبار VIP ({toPersianDigits(product.stock)} عدد)
              </span>
            </div>

            <p className="text-sm text-[#666666] leading-relaxed pt-1">
              {product.short_description}
            </p>
          </div>

          {/* Price Block */}
          <div className="rounded-3xl bg-[#F3EEE8]/80 border border-[#EAE4DC] p-5 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                {product.old_price_toman && product.old_price_toman > product.price_toman && (
                  <p className="text-sm text-[#666666] line-through mb-0.5">
                    {formatToman(product.old_price_toman)}
                  </p>
                )}
                <p className="text-2xl sm:text-3xl font-black text-[#1A1A1A]">
                  {formatToman(product.price_toman)}
                </p>
              </div>
              {discount > 0 && product.old_price_toman && (
                <span className="px-3 py-1 rounded-full bg-[#FFF1EA] text-[#F26522] text-xs font-bold border border-[#F26522]/20">
                  سود شما: {formatToman(product.old_price_toman - product.price_toman)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#1A1A1A]/85 pt-2 border-t border-[#EAE4DC]">
              <CreditCard className="w-4 h-4 text-[#F26522] shrink-0" />
              <span>
                امکان خرید قسطی در ۴ قسط{' '}
                <strong className="text-[#1A1A1A]">{formatToman(installmentAmount)}</strong> با ترب‌پی و اسنپ‌پی (بدون سود)
              </span>
            </div>
          </div>

          {/* Color Selector */}
          <div>
            <p className="text-xs font-bold text-[#1A1A1A] mb-3">
              رنگ انتخابی: <span className="text-[#F26522]">{selectedColor}</span>
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {product.colors.map((c) => {
                const active = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'border-[#F26522] bg-[#FFF1EA] text-[#1A1A1A] shadow-xs'
                        : 'border-[#EAE4DC] bg-white text-[#666666] hover:border-[#1A1A1A]'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/15"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector + Size Guide */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-[#1A1A1A]">
                سایز انتخابی: <span className="text-[#F26522]">{selectedSize}</span>
              </p>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F26522] hover:underline cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>راهنمای سایزبندی</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] h-11 px-4 rounded-2xl border text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#141414] border-[#141414] text-white shadow-md'
                        : 'bg-white border-[#EAE4DC] text-[#1A1A1A] hover:border-[#F26522]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Primary CTA Row */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex items-center gap-3 rounded-full bg-white border border-[#EAE4DC] px-3 py-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                aria-label="افزایش تعداد"
                className="w-8 h-8 rounded-full bg-[#F3EEE8] hover:bg-[#F26522] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <span className="min-w-[24px] text-center text-sm font-black">
                {toPersianDigits(quantity)}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="کاهش تعداد"
                className="w-8 h-8 rounded-full bg-[#F3EEE8] hover:bg-[#F26522] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                addToCart(product, {
                  size: selectedSize,
                  color: selectedColor,
                  quantity,
                  openDrawer: true,
                })
              }
              className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-7 py-4 text-sm sm:text-base font-extrabold shadow-xl shadow-[#F26522]/30 transition-all duration-300 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>افزودن به سبد خرید</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id, product.title)}
              aria-label="افزودن به علاقه‌مندی‌ها"
              className={`w-13 h-13 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                wishlisted
                  ? 'bg-[#F26522] border-[#F26522] text-white'
                  : 'bg-white border-[#EAE4DC] text-[#1A1A1A] hover:border-[#F26522] hover:text-[#F26522]'
              }`}
            >
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label="اشتراک‌گذاری محصول"
              className="w-13 h-13 rounded-full bg-white border border-[#EAE4DC] text-[#1A1A1A] hover:border-[#F26522] hover:text-[#F26522] flex items-center justify-center transition-all cursor-pointer"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Mini Trust Guarantees */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="rounded-2xl bg-white border border-[#EAE4DC] p-3 text-center">
              <Truck className="w-5 h-5 text-[#F26522] mx-auto mb-1.5" />
              <p className="text-[11px] font-bold text-[#1A1A1A]">ارسال فوری و رایگان</p>
            </div>
            <div className="rounded-2xl bg-white border border-[#EAE4DC] p-3 text-center">
              <RefreshCw className="w-5 h-5 text-[#F26522] mx-auto mb-1.5" />
              <p className="text-[11px] font-bold text-[#1A1A1A]">۷ روز ضمانت تعویض</p>
            </div>
            <div className="rounded-2xl bg-white border border-[#EAE4DC] p-3 text-center">
              <ShieldCheck className="w-5 h-5 text-[#F26522] mx-auto mb-1.5" />
              <p className="text-[11px] font-bold text-[#1A1A1A]">تضمین اصالت VIP</p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Tabs: Description, Specs, Reviews, Q&A */}
      <section className="mt-16 rounded-[28px] bg-white border border-[#EAE4DC] overflow-hidden">
        <div className="flex overflow-x-auto no-scrollbar border-b border-[#EAE4DC] px-4 sm:px-6">
          {[
            { id: 'desc', label: 'توضیحات محصول' },
            { id: 'specs', label: 'مشخصات فنی' },
            { id: 'reviews', label: `نظرات خریداران (${toPersianDigits(reviews.length)})` },
            { id: 'qa', label: 'پرسش و پاسخ' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`relative px-5 py-4 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'text-[#F26522]'
                  : 'text-[#666666] hover:text-[#1A1A1A]'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 inset-x-4 h-[2.5px] rounded-full bg-[#F26522]" />
              )}
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8">
          {activeTab === 'desc' && (
            <div className="max-w-3xl space-y-4">
              <h2 className="text-lg font-extrabold text-[#1A1A1A]">درباره {product.title}</h2>
              <p className="text-sm sm:text-[15px] text-[#444444] leading-8">
                {product.description}
              </p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-2xl divide-y divide-[#EAE4DC]">
              {Object.entries(product.attributes).map(([label, value]) => (
                <div key={label} className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                  <span className="font-bold text-[#666666]">{label}</span>
                  <span className="sm:col-span-2 font-semibold text-[#1A1A1A]">{value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                {reviews.length === 0 ? (
                  <p className="text-sm text-[#666666]">
                    هنوز دیدگاهی برای این محصول ثبت نشده است. اولین نفر باشید!
                  </p>
                ) : (
                  reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] p-5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#1A1A1A]">{rev.author}</span>
                          {rev.verified && (
                            <span className="inline-flex items-center gap-1 text-[11px] text-[#F26522] font-semibold">
                              <BadgeCheck className="w-3.5 h-3.5" />
                              خریدار تایید شده
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#666666]">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 text-[#F26522] fill-[#F26522]" />
                        ))}
                      </div>
                      <p className="text-sm text-[#333333] leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

              <form
                onSubmit={handleReviewSubmit}
                className="lg:col-span-5 rounded-2xl bg-[#F3EEE8] p-5 space-y-4 h-fit"
              >
                <h3 className="text-sm font-extrabold text-[#1A1A1A]">ثبت دیدگاه جدید</h3>
                <div>
                  <label className="block text-xs font-semibold text-[#666666] mb-1.5">
                    امتیاز شما
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= reviewRating
                              ? 'text-[#F26522] fill-[#F26522]'
                              : 'text-[#666666]/40'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  required
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  placeholder="نام و نام خانوادگی"
                  className="w-full rounded-xl bg-white border border-[#EAE4DC] px-4 py-2.5 text-xs focus:outline-none focus:border-[#F26522]"
                />
                <textarea
                  rows={3}
                  required
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="تجربه خود از کیفیت پارچه، دوخت و سایزبندی را بنویسید..."
                  className="w-full rounded-xl bg-white border border-[#EAE4DC] px-4 py-2.5 text-xs focus:outline-none focus:border-[#F26522]"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#141414] hover:bg-[#F26522] text-white py-2.5 text-xs font-bold transition-colors cursor-pointer"
                >
                  ارسال دیدگاه
                </button>
              </form>
            </div>
          )}

          {activeTab === 'qa' && (
            <div className="max-w-3xl space-y-4">
              {(product.questions && product.questions.length > 0
                ? product.questions
                : [
                    {
                      id: 'default-q',
                      author: 'پشتیبانی سایزبندی VIP',
                      question: 'آیا در صورت عدم تناسب سایز امکان تعویض وجود دارد؟',
                      answer:
                        'بله، تمامی سفارش‌های VIP دارای ۷ روز ضمانت تعویض سایز و کالا بدون قید و شرط هستند.',
                      date: '۱۴۰۵/۰۹/۲۰',
                    },
                  ]
              ).map((qa) => (
                <div
                  key={qa.id}
                  className="rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] p-5 space-y-2"
                >
                  <p className="text-sm font-bold text-[#1A1A1A]">پرسش: {qa.question}</p>
                  <p className="text-sm text-[#444444] leading-relaxed">
                    <span className="font-bold text-[#F26522]">پاسخ VIP: </span>
                    {qa.answer}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      <section className="mt-16">
        <div className="flex items-end justify-between mb-7">
          <div>
            <span className="text-xs font-bold text-[#F26522]">پیشنهاد استایل هماهنگ</span>
            <h2 className="text-2xl font-black text-[#1A1A1A] mt-1">محصولات مشابه</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} variant="catalog" />
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center p-4">
          <div
            onClick={() => setSizeGuideOpen(false)}
            className="absolute inset-0 bg-[#141414]/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-lg rounded-3xl bg-[#FBF9F6] border border-[#EAE4DC] p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#EAE4DC]">
              <h3 className="text-base font-extrabold text-[#1A1A1A]">
                راهنمای سایزبندی استاندارد VIP
              </h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F3EEE8] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-xs text-right border-collapse">
                <thead>
                  <tr className="bg-[#F3EEE8] text-[#1A1A1A]">
                    <th className="p-2.5 rounded-r-xl">سایز</th>
                    <th className="p-2.5">دور سینه (سانتی‌متر)</th>
                    <th className="p-2.5">عرض شانه</th>
                    <th className="p-2.5 rounded-l-xl">وزن پیشنهادی (کیلوگرم)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4DC]">
                  {[
                    ['S', '۹۴ - ۹۸', '۴۳', '۶۰ - ۶۸'],
                    ['M', '۹۸ - ۱۰۴', '۴۵', '۶۸ - ۷۷'],
                    ['L', '۱۰۴ - ۱۱۰', '۴۷', '۷۷ - ۸۶'],
                    ['XL', '۱۱۰ - ۱۱۶', '۴۹', '۸۶ - ۹۵'],
                    ['XXL', '۱۱۶ - ۱۲۲', '۵۱', '۹۵ - ۱۰۵'],
                  ].map((row) => (
                    <tr key={row[0]}>
                      <td className="p-2.5 font-extrabold text-[#F26522]">{row[0]}</td>
                      <td className="p-2.5">{row[1]}</td>
                      <td className="p-2.5">{row[2]}</td>
                      <td className="p-2.5">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-[#666666] mt-4 leading-relaxed">
              اگر بین دو سایز قرار دارید، برای تن‌خور آزادتر یک سایز بزرگ‌تر انتخاب کنید. در صورت نیاز، تا ۷ روز تعویض رایگان انجام می‌شود.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
