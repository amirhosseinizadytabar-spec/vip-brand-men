'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useStore } from '@/context/StoreContext';
import { calcDiscountPercent, formatToman, toPersianDigits } from '@/lib/format';

interface ProductCardProps {
  product: Product;
  variant?: 'featured' | 'bestseller' | 'catalog';
}

export function ProductCard({ product, variant = 'catalog' }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);
  const discount = product.old_price_toman
    ? calcDiscountPercent(product.old_price_toman, product.price_toman)
    : 0;

  return (
    <article className="group relative flex flex-col rounded-[24px] bg-white border border-[#EAE4DC] overflow-hidden vip-card-shadow transition-all duration-300 hover:-translate-y-1">
      {/* Image Area */}
      <div className="relative aspect-[4/4.35] bg-[#F3EEE8] overflow-hidden">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top-Right Badge (Best Seller or Discount) */}
        {(variant === 'bestseller' || product.badge || discount > 0) && (
          <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5">
            {variant === 'bestseller' ? (
              <span className="px-3 py-1 rounded-full bg-[#F26522] text-white text-[11px] font-bold shadow-sm">
                پرفروش
              </span>
            ) : discount > 0 ? (
              <span className="px-3 py-1 rounded-full bg-[#F26522] text-white text-[11px] font-bold shadow-sm">
                {toPersianDigits(discount)}٪-
              </span>
            ) : product.isNew ? (
              <span className="px-3 py-1 rounded-full bg-[#141414] text-white text-[11px] font-bold shadow-sm">
                جدید
              </span>
            ) : null}
          </div>
        )}

        {/* Top-Left Wishlist Heart Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.title)}
          aria-label={wishlisted ? `حذف ${product.title} از علاقه‌مندی‌ها` : `افزودن ${product.title} به علاقه‌مندی‌ها`}
          aria-pressed={wishlisted}
          className={`absolute top-3.5 left-3.5 z-10 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 cursor-pointer ${
            wishlisted
              ? 'bg-[#F26522] border-[#F26522] text-white'
              : 'bg-white/85 border-[#EAE4DC] text-[#1A1A1A] hover:border-[#F26522] hover:text-[#F26522]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} strokeWidth={1.9} />
        </button>

        {/* Color Swatches Preview on Hover (Catalog) */}
        {variant === 'catalog' && product.colors.length > 1 && (
          <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#EAE4DC]">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3 h-3 rounded-full border border-black/15"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              href={`/product/${product.slug}`}
              className="text-[15px] font-bold text-[#1A1A1A] group-hover:text-[#F26522] transition-colors leading-snug line-clamp-1"
            >
              {product.title}
            </Link>
            {(variant === 'bestseller' || variant === 'catalog') && (
              <div className="flex items-center gap-1 text-[11px] text-[#666666] shrink-0 pt-0.5">
                <Star className="w-3.5 h-3.5 text-[#F26522] fill-[#F26522]" />
                <span className="font-bold text-[#1A1A1A]">
                  {toPersianDigits(product.rating.toFixed(1))}
                </span>
                <span className="hidden sm:inline">({toPersianDigits(product.reviewsCount)} نظر)</span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Row: Price + Quick-Add Bag Button */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-col">
            {product.old_price_toman && product.old_price_toman > product.price_toman && (
              <span className="text-[11px] text-[#666666] line-through">
                {formatToman(product.old_price_toman)}
              </span>
            )}
            <span className="text-sm sm:text-[15px] font-extrabold text-[#1A1A1A]">
              {formatToman(product.price_toman)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            aria-label={`افزودن سریع ${product.title} به سبد خرید`}
            className="w-10 h-10 rounded-full bg-[#F3EEE8] hover:bg-[#F26522] text-[#1A1A1A] hover:text-white flex items-center justify-center transition-all duration-300 shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.9} />
          </button>
        </div>
      </div>
    </article>
  );
}
