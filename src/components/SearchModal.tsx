'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Search, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { CATEGORIES, PRODUCTS } from '@/data/mockData';
import { formatToman } from '@/lib/format';

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.short_description.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div
        onClick={closeSearch}
        className="absolute inset-0 bg-[#141414]/55 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="جستجو در فروشگاه VIP"
        data-lenis-prevent
        className="relative w-full max-w-2xl rounded-3xl bg-[#FBF9F6] border border-[#EAE4DC] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#EAE4DC]">
          <Search className="w-5 h-5 text-[#F26522] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی پالتو، کاپشن، هودی، شلوار جین، کتانی..."
            className="w-full bg-transparent text-sm sm:text-base text-[#1A1A1A] placeholder:text-[#666666]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="بستن جستجو"
            className="w-9 h-9 rounded-full bg-[#F3EEE8] hover:bg-[#EAE4DC] flex items-center justify-center text-[#1A1A1A] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 max-h-[70vh] overflow-y-auto space-y-5">
          {/* Quick Category Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#666666] ml-1">پیشنهاد سریع:</span>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                onClick={closeSearch}
                className="px-3.5 py-1.5 rounded-full bg-[#F3EEE8] hover:bg-[#F26522] hover:text-white text-xs font-medium text-[#1A1A1A] transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Results */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-[#666666]">
                {query.trim() ? 'نتایج جستجو' : 'محصولات پرجستجو'}
              </p>
              <Link
                href={query.trim() ? `/catalog?q=${encodeURIComponent(query)}` : '/catalog'}
                onClick={closeSearch}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F26522] hover:underline"
              >
                <span>مشاهده همه در فروشگاه</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>

            {results.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#666666]">
                محصولی با عبارت «{query}» پیدا نشد. عبارت دیگری امتحان کنید.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.slice(0, 6).map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="flex items-center gap-3 p-2.5 rounded-2xl bg-white border border-[#EAE4DC] hover:border-[#F26522] transition-all"
                  >
                    <div className="relative w-14 h-16 rounded-xl bg-[#F3EEE8] overflow-hidden shrink-0">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#1A1A1A] truncate">{product.title}</p>
                      <p className="text-[11px] text-[#666666]">{product.category}</p>
                      <p className="text-xs font-bold text-[#F26522] mt-1">
                        {formatToman(product.price_toman)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
