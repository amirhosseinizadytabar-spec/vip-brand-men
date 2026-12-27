'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Filter, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import type { Product } from '@/lib/types';
import { CATEGORIES, PRODUCTS } from '@/data/mockData';
import { ProductCard } from '@/components/ProductCard';
import { formatToman, toPersianDigits } from '@/lib/format';

interface CatalogViewProps {
  initialProducts?: Product[];
  lockedCategorySlug?: string;
  initialQuery?: string;
  initialOnlyDiscount?: boolean;
  pageTitle: string;
  pageSubtitle: string;
  eyebrow?: string;
}

const ALL_SIZES = ['S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '41', '42', '43', '44'];

export function CatalogView({
  initialProducts = PRODUCTS,
  lockedCategorySlug,
  initialQuery = '',
  initialOnlyDiscount = false,
  pageTitle,
  pageSubtitle,
  eyebrow = 'فروشگاه VIP',
}: CatalogViewProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(lockedCategorySlug || 'all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [onlyDiscount, setOnlyDiscount] = useState<boolean>(initialOnlyDiscount);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [maxPrice, setMaxPrice] = useState<number>(11000000);
  const [sortBy, setSortBy] = useState<'featured' | 'bestseller' | 'price_asc' | 'price_desc'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = initialProducts.filter((p) => {
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
      if (selectedSize !== 'all' && !p.sizes.includes(selectedSize)) return false;
      if (onlyDiscount && !(p.old_price_toman && p.old_price_toman > p.price_toman)) return false;
      if (onlyInStock && p.stock <= 0) return false;
      if (p.price_toman > maxPrice) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.short_description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price_asc') sorted.sort((a, b) => a.price_toman - b.price_toman);
    else if (sortBy === 'price_desc') sorted.sort((a, b) => b.price_toman - a.price_toman);
    else if (sortBy === 'bestseller') sorted.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
    return sorted;
  }, [initialProducts, selectedCategory, selectedSize, onlyDiscount, onlyInStock, maxPrice, query, sortBy]);

  const resetFilters = () => {
    setQuery('');
    if (!lockedCategorySlug) setSelectedCategory('all');
    setSelectedSize('all');
    setOnlyDiscount(initialOnlyDiscount);
    setOnlyInStock(false);
    setMaxPrice(11000000);
    setSortBy('featured');
  };

  const hasActiveFilters =
    Boolean(query.trim()) ||
    (!lockedCategorySlug && selectedCategory !== 'all') ||
    selectedSize !== 'all' ||
    onlyDiscount !== initialOnlyDiscount ||
    onlyInStock ||
    maxPrice < 11000000;

  const FilterPanel = (
    <div className="space-y-6">
      {/* Search inside catalog */}
      <div>
        <label htmlFor="catalog-search" className="block text-xs font-bold text-[#1A1A1A] mb-2">
          جستجو در محصولات
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#666666] absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="نام کالا یا جنس پارچه..."
            className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] pr-10 pl-3 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#F26522]"
          />
        </div>
      </div>

      {/* Category Filter */}
      {!lockedCategorySlug && (
        <div className="pt-5 border-t border-[#EAE4DC]">
          <p className="text-xs font-bold text-[#1A1A1A] mb-3">دسته‌بندی</p>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#141414] text-white'
                  : 'text-[#1A1A1A] hover:bg-[#F3EEE8]'
              }`}
            >
              <span>همه محصولات</span>
              <span className="opacity-70">{toPersianDigits(initialProducts.length)}</span>
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-[#F26522] text-white'
                    : 'text-[#1A1A1A] hover:bg-[#F3EEE8]'
                }`}
              >
                <span>{cat.name}</span>
                <span className="opacity-80">
                  {toPersianDigits(
                    initialProducts.filter((p) => p.categorySlug === cat.slug).length
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Size Filter */}
      <div className="pt-5 border-t border-[#EAE4DC]">
        <p className="text-xs font-bold text-[#1A1A1A] mb-3">سایز</p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSize('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              selectedSize === 'all'
                ? 'bg-[#141414] border-[#141414] text-white'
                : 'bg-[#FBF9F6] border-[#EAE4DC] text-[#1A1A1A] hover:border-[#F26522]'
            }`}
          >
            همه
          </button>
          {ALL_SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setSelectedSize(selectedSize === sz ? 'all' : sz)}
              className={`min-w-[38px] px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                selectedSize === sz
                  ? 'bg-[#F26522] border-[#F26522] text-white'
                  : 'bg-[#FBF9F6] border-[#EAE4DC] text-[#1A1A1A] hover:border-[#F26522]'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Price Ceiling */}
      <div className="pt-5 border-t border-[#EAE4DC]">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-bold text-[#1A1A1A]">حداکثر قیمت</span>
          <span className="font-bold text-[#F26522]">{formatToman(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={3500000}
          max={11000000}
          step={250000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#F26522] cursor-pointer"
        />
      </div>

      {/* Quick Toggles */}
      <div className="pt-5 border-t border-[#EAE4DC] space-y-3">
        <label className="flex items-center justify-between text-xs font-medium text-[#1A1A1A] cursor-pointer">
          <span>فقط کالاهای تخفیف‌دار</span>
          <input
            type="checkbox"
            checked={onlyDiscount}
            onChange={(e) => setOnlyDiscount(e.target.checked)}
            className="w-4 h-4 accent-[#F26522] rounded cursor-pointer"
          />
        </label>
        <label className="flex items-center justify-between text-xs font-medium text-[#1A1A1A] cursor-pointer">
          <span>فقط کالاهای موجود</span>
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="w-4 h-4 accent-[#F26522] rounded cursor-pointer"
          />
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#EAE4DC] py-2.5 text-xs font-semibold text-[#666666] hover:text-[#F26522] hover:border-[#F26522] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>پاک‌کردن فیلترها</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
      {/* Breadcrumb */}
      <nav aria-label="مسیر صفحه" className="flex items-center gap-2 text-xs text-[#666666] mb-6">
        <Link href="/" className="hover:text-[#F26522] transition-colors">
          خانه
        </Link>
        <span>/</span>
        <span className="text-[#1A1A1A] font-semibold">{pageTitle}</span>
      </nav>

      {/* Page Hero Header */}
      <div className="rounded-[28px] bg-[#F3EEE8] border border-[#EAE4DC] p-6 sm:p-9 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-block text-xs font-bold text-[#F26522] mb-2">{eyebrow}</span>
          <h1 className="text-2xl sm:text-4xl font-black text-[#1A1A1A]">{pageTitle}</h1>
          <p className="text-sm text-[#666666] mt-2 max-w-2xl leading-relaxed">{pageSubtitle}</p>
        </div>
        <div className="text-xs font-semibold text-[#1A1A1A] bg-white px-4 py-2 rounded-full border border-[#EAE4DC] self-start md:self-auto">
          نمایش {toPersianDigits(filtered.length)} محصول
        </div>
      </div>

      {/* Toolbar (Mobile Filter + Sort) */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={() => setMobileFilterOpen(true)}
          className="lg:hidden inline-flex items-center gap-2 rounded-full bg-white border border-[#EAE4DC] px-4 py-2.5 text-xs font-bold text-[#1A1A1A]"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#F26522]" />
          <span>فیلتر محصولات</span>
        </button>

        {/* Category Pills on Desktop/Tablet */}
        {!lockedCategorySlug && (
          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#141414] text-white'
                  : 'bg-white border border-[#EAE4DC] text-[#1A1A1A] hover:border-[#F26522]'
              }`}
            >
              همه
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-[#F26522] text-white'
                    : 'bg-white border border-[#EAE4DC] text-[#1A1A1A] hover:border-[#F26522]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {/* Sort Selector */}
        <div className="relative mr-auto">
          <select
            aria-label="مرتب‌سازی محصولات"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="appearance-none rounded-full bg-white border border-[#EAE4DC] pr-4 pl-9 py-2.5 text-xs font-semibold text-[#1A1A1A] focus:outline-none focus:border-[#F26522] cursor-pointer"
          >
            <option value="featured">مرتب‌سازی: منتخب VIP</option>
            <option value="bestseller">پرفروش‌ترین‌ها</option>
            <option value="price_asc">ارزان‌ترین به گران‌ترین</option>
            <option value="price_desc">گران‌ترین به ارزان‌ترین</option>
          </select>
          <ChevronDown className="w-4 h-4 text-[#666666] pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Main Layout: Sidebar + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-7 items-start">
        <aside className="hidden lg:block rounded-[26px] bg-white border border-[#EAE4DC] p-6 sticky top-24">
          <div className="flex items-center gap-2 mb-5">
            <Filter className="w-4 h-4 text-[#F26522]" />
            <h2 className="text-sm font-extrabold text-[#1A1A1A]">فیلترهای پیشرفته</h2>
          </div>
          {FilterPanel}
        </aside>

        <div className="lg:col-span-3">
          {filtered.length === 0 ? (
            <div className="rounded-[26px] bg-white border border-[#EAE4DC] p-12 text-center">
              <p className="text-base font-bold text-[#1A1A1A] mb-2">
                محصولی با این فیلترها یافت نشد
              </p>
              <p className="text-xs text-[#666666] mb-6">
                فیلترهای انتخابی را تغییر دهید یا تمام محصولات کالکشن را مشاهده کنید.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 rounded-full bg-[#F26522] text-white px-6 py-2.5 text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>نمایش همه محصولات</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} variant="catalog" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            onClick={() => setMobileFilterOpen(false)}
            className="absolute inset-0 bg-[#141414]/55 backdrop-blur-xs"
          />
          <div className="absolute inset-y-0 right-0 w-[85%] max-w-[340px] bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#EAE4DC]">
              <span className="text-sm font-extrabold text-[#1A1A1A]">فیلتر محصولات</span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F3EEE8] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{FilterPanel}</div>
            <div className="p-4 border-t border-[#EAE4DC]">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full rounded-full bg-[#F26522] text-white py-3 text-sm font-bold"
              >
                مشاهده {toPersianDigits(filtered.length)} محصول
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
