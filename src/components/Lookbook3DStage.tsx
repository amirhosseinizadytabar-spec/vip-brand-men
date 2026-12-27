'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ShoppingBag, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatToman } from '@/lib/format';
import type { Product } from '@/lib/types';

interface LookbookStyle {
  id: number;
  slug: string;
  lookNumber: string;
  title: string;
  subtitle: string;
  price_toman: number;
  colorName: string;
  category: string;
  categorySlug: string;
  image: string;
  sizes: string[];
}

const LOOKBOOK_STYLES: LookbookStyle[] = [
  {
    id: 901,
    slug: 'denim-shearling-jacket-look',
    lookNumber: 'LOOK 01',
    title: 'کت جین یقه خزدار VIP',
    subtitle: 'کت جین ضخیم با یقه شرپا، تیشرت سفید و شلوار جین مشکی',
    price_toman: 5950000,
    colorName: 'آبی جین سنگی',
    category: 'کاپشن',
    categorySlug: 'jackets',
    image: '/images/lookbook/look-1.webp',
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 902,
    slug: 'navy-knit-polo-look',
    lookNumber: 'LOOK 02',
    title: 'بافت یقه‌پولو سرمه‌ای',
    subtitle: 'بافت ریز سرمه‌ای با شلوار کتان کرم و کتانی سفید لوکس',
    price_toman: 4250000,
    colorName: 'سرمه‌ای کلاسیک',
    category: 'دورس',
    categorySlug: 'sweatshirts',
    image: '/images/lookbook/look-2.webp',
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 903,
    slug: 'camel-hoodie-cargo-look',
    lookNumber: 'LOOK 03',
    title: 'هودی کرم شنی + کارگو',
    subtitle: 'هودی سه‌نخ سنگین کرم شنی با شلوار کارگو مشکی استریت‌استایل',
    price_toman: 6400000,
    colorName: 'کرم شنی',
    category: 'هودی',
    categorySlug: 'hoodies',
    image: '/images/lookbook/look-3.webp',
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 904,
    slug: 'black-puffer-street-look',
    lookNumber: 'LOOK 04',
    title: 'کاپشن بادی مشکی + کارگو',
    subtitle: 'کاپشن بادی پفکی مشکی روی هودی ذغالی با شلوار کارگو طوسی',
    price_toman: 7900000,
    colorName: 'مشکی مات',
    category: 'کاپشن',
    categorySlug: 'jackets',
    image: '/images/lookbook/look-4.webp',
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 905,
    slug: 'streetwear-track-set-look',
    lookNumber: 'LOOK 05',
    title: 'ست استریت‌ویر ورزشی VIP',
    subtitle: 'کاپشن بادگیر کالر‌بلاک مشکی‌قرمز‌سفید با شلوار ست اسلش',
    price_toman: 7600000,
    colorName: 'مشکی / قرمز / سفید',
    category: 'شلوار اسلش',
    categorySlug: 'slash',
    image: '/images/lookbook/look-5.webp',
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 906,
    slug: 'olive-overshirt-chino-look',
    lookNumber: 'LOOK 06',
    title: 'اورشرت زیتونی + کتان خاکی',
    subtitle: 'اورشرت چهار‌جیب کتان زیتونی با تیشرت سفید و شلوار کتان کرم',
    price_toman: 5450000,
    colorName: 'سبز زیتونی',
    category: 'دورس',
    categorySlug: 'sweatshirts',
    image: '/images/lookbook/look-6.webp',
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    id: 907,
    slug: 'flannel-overshirt-charcoal-look',
    lookNumber: 'LOOK 07',
    title: 'پیراهن فلانل چهارخانه VIP',
    subtitle: 'اورشرت پشمی چهارخانه سبز‌سرمه‌ای با شلوار کتان ذغالی',
    price_toman: 4850000,
    colorName: 'چهارخانه سبز سرمه‌ای',
    category: 'دورس',
    categorySlug: 'sweatshirts',
    image: '/images/lookbook/look-7.webp',
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
];

function getStageGeometry(width: number) {
  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 960;

  const podiumWidth = isMobile
    ? Math.max(width * 1.28, 470)
    : isTablet
      ? Math.min(width * 0.96, 860)
      : Math.min(width * 0.92, 1080);

  const podiumHeight = isMobile ? 225 : isTablet ? 245 : 265;
  const rimThickness = isMobile ? 42 : isTablet ? 48 : 56;
  const podiumBottom = isMobile ? 64 : 78;

  const podiumRx = podiumWidth / 2;
  const podiumRy = podiumHeight / 2;
  const podiumCenterY = podiumBottom + podiumRy;

  const orbitRx = isMobile
    ? Math.min(width * 0.37, podiumRx * 0.62)
    : isTablet
      ? podiumRx * 0.7
      : podiumRx * 0.74;
  const orbitRy = isMobile ? podiumRy * 0.54 : podiumRy * 0.6;

  const modelHeight = isMobile ? 300 : isTablet ? 355 : 410;
  const modelWidth = isMobile ? 160 : isTablet ? 195 : 230;
  const stageHeight = isMobile ? 515 : isTablet ? 575 : 635;

  return {
    isMobile,
    podiumWidth,
    podiumHeight,
    rimThickness,
    podiumBottom,
    podiumRx,
    podiumRy,
    podiumCenterY,
    orbitRx,
    orbitRy,
    modelHeight,
    modelWidth,
    stageHeight,
  };
}

export function Lookbook3DStage() {
  const { addToCart } = useStore();
  const count = LOOKBOOK_STYLES.length;

  const [activeIndex, setActiveIndex] = useState(3);
  const [autoplay, setAutoplay] = useState(true);
  const [stageWidth, setStageWidth] = useState(1120);
  const [modalLook, setModalLook] = useState<LookbookStyle | null>(null);
  const [selectedSize, setSelectedSize] = useState('L');

  // Continuous physics refs (60/120fps GPU transforms, zero React re-renders per frame!)
  const currentStepRef = useRef(3);
  const targetStepRef = useRef(3);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragStartStepRef = useRef(3);
  const dragAxisLockedRef = useRef<'none' | 'x' | 'y'>('none');
  const didDragMoveRef = useRef(false);
  const lastActiveIdxRef = useRef(3);
  const geomRef = useRef(getStageGeometry(1120));

  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const geom = getStageGeometry(stageWidth);
  geomRef.current = geom;

  // Apply GPU-only 3D ellipse transforms directly to DOM nodes (zero layout thrash!)
  const paintOrbit = useCallback((stepVal: number) => {
    const g = geomRef.current;
    const nearestInt = Math.round(stepVal);
    const nearestIdx = ((nearestInt % count) + count) % count;

    if (nearestIdx !== lastActiveIdxRef.current) {
      lastActiveIdxRef.current = nearestIdx;
      setActiveIndex(nearestIdx);
    }

    for (let idx = 0; idx < count; idx++) {
      const node = itemRefs.current[idx];
      if (!node) continue;

      const angle = ((idx - stepVal) / count) * Math.PI * 2;
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);
      const depth = (cosA + 1) / 2; // 0 (back) -> 1 (front)

      // Pure GPU translate3d from bottom:0 anchor — NEVER mutates CSS `bottom` during animation!
      const x = g.orbitRx * sinA;
      const feetY = -(g.podiumCenterY - g.orbitRy * cosA);
      const scale = g.isMobile ? 0.64 + 0.36 * depth : 0.68 + 0.32 * depth;
      const zIndex = Math.round(20 + 60 * depth);
      const opacity = 0.58 + 0.42 * Math.pow(depth, 0.75);

      node.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), ${feetY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      node.style.zIndex = String(zIndex);
      node.style.opacity = opacity.toFixed(3);

      const shadowNode = shadowRefs.current[idx];
      if (shadowNode) {
        shadowNode.style.opacity = (0.14 + 0.34 * depth).toFixed(3);
      }

      const ctaNode = ctaRefs.current[idx];
      if (ctaNode) {
        // Show CTA smoothly only when model is solidly centered at front (cosA > 0.96)
        const ctaAlpha = Math.max(0, Math.min(1, (cosA - 0.92) / 0.07));
        ctaNode.style.opacity = ctaAlpha.toFixed(3);
        ctaNode.style.transform = `translate3d(-50%, ${((1 - ctaAlpha) * 12).toFixed(1)}px, 0)`;
        ctaNode.style.pointerEvents = ctaAlpha > 0.75 ? 'auto' : 'none';
      }
    }
  }, [count]);

  const goNext = useCallback(() => {
    targetStepRef.current = Math.round(targetStepRef.current) + 1;
  }, []);

  const goPrev = useCallback(() => {
    targetStepRef.current = Math.round(targetStepRef.current) - 1;
  }, []);

  const goToIndex = useCallback(
    (targetIdx: number) => {
      const base = Math.round(targetStepRef.current);
      const curr = ((base % count) + count) % count;
      let diff = targetIdx - curr;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;
      targetStepRef.current = base + diff;
    },
    [count]
  );

  // Measure stage container responsively
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const initialW = el.getBoundingClientRect().width || 1120;
    setStageWidth(initialW);
    geomRef.current = getStageGeometry(initialW);
    paintOrbit(currentStepRef.current);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          const w = entry.contentRect.width;
          setStageWidth(w);
          geomRef.current = getStageGeometry(w);
          paintOrbit(currentStepRef.current);
        }
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [paintOrbit]);

  // Continuous 60/120fps damped animation loop (true curved circular motion, zero jumps!)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const diff = targetStepRef.current - currentStepRef.current;
      if (Math.abs(diff) > 0.0004) {
        // Exponential frame-rate-independent smoothing (faster during live drag, silky smooth on release)
        const responsiveness = isDraggingRef.current ? 18 : 7.2;
        const factor = 1 - Math.exp(-dt * responsiveness);
        currentStepRef.current += diff * factor;
        paintOrbit(currentStepRef.current);
      } else if (diff !== 0) {
        currentStepRef.current = targetStepRef.current;
        paintOrbit(currentStepRef.current);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    paintOrbit(currentStepRef.current);
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [paintOrbit]);

  // Autoplay interval (pauses cleanly on hover, drag, or open modal)
  useEffect(() => {
    if (!autoplay || modalLook) return;
    const id = window.setInterval(() => {
      if (!isHoveredRef.current && !isDraggingRef.current) {
        targetStepRef.current = Math.round(targetStepRef.current) + 1;
      }
    }, 4800);
    return () => window.clearInterval(id);
  }, [autoplay, modalLook]);

  // Live 1:1 Pointer Drag with smart horizontal vs vertical scroll axis lock
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    isDraggingRef.current = true;
    didDragMoveRef.current = false;
    dragAxisLockedRef.current = 'none';
    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    dragStartStepRef.current = currentStepRef.current;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    const dy = e.clientY - dragStartYRef.current;

    if (dragAxisLockedRef.current === 'none') {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      dragAxisLockedRef.current = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }

    if (dragAxisLockedRef.current === 'y') {
      // User is vertically scrolling the page — release carousel drag immediately!
      isDraggingRef.current = false;
      targetStepRef.current = Math.round(currentStepRef.current);
      return;
    }

    didDragMoveRef.current = true;
    const pixelsPerStep = geomRef.current.isMobile ? 135 : 190;
    targetStepRef.current = dragStartStepRef.current - dx / pixelsPerStep;
  };

  const finishDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    dragAxisLockedRef.current = 'none';
    targetStepRef.current = Math.round(targetStepRef.current);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') goPrev();
    else if (e.key === 'ArrowLeft') goNext();
  };

  const currentLook = LOOKBOOK_STYLES[activeIndex];

  const handleAddLookToCart = () => {
    if (!modalLook) return;
    const asProduct: Product = {
      id: modalLook.id,
      slug: modalLook.slug,
      sku: `VIP-LB-${modalLook.id}`,
      title: modalLook.title,
      category: modalLook.category,
      categorySlug: modalLook.categorySlug,
      brand: 'VIP',
      price_toman: modalLook.price_toman,
      stock: 10,
      rating: 4.9,
      reviewsCount: 52,
      image: modalLook.image,
      gallery: [modalLook.image],
      colors: [{ name: modalLook.colorName, hex: '#1A1A1A' }],
      sizes: modalLook.sizes,
      has_variants: true,
      variants: [],
      short_description: modalLook.subtitle,
      description: modalLook.subtitle,
      attributes: {},
    };
    addToCart(asProduct, {
      size: selectedSize,
      color: modalLook.colorName,
      quantity: 1,
      openDrawer: true,
    });
    setModalLook(null);
  };

  return (
    <section
      aria-labelledby="lookbook-3d-heading"
      className="relative w-full overflow-hidden pt-14 sm:pt-20 pb-8 sm:pb-12 select-none"
    >
      {/* Section Heading */}
      <div className="max-w-3xl mx-auto px-4 text-center mb-3 sm:mb-5">
        <span className="inline-block text-xs sm:text-sm font-bold text-[#F26522] tracking-wider mb-1.5">
          ✦ لوک‌بوک سه‌بعدی VIP
        </span>
        <h2
          id="lookbook-3d-heading"
          className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#1A1A1A]"
        >
          استایل خود را روی استیج ببینید
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-[#666666]">
          روی مدل‌های کناری کلیک کنید، صفحه را بکشید یا با دکمه‌های پایین استیج را بچرخانید
        </p>
      </div>

      {/* 3D Elliptical Stage */}
      <div
        ref={stageRef}
        role="region"
        tabIndex={0}
        aria-label="کاروسل سه‌بعدی استایل‌های VIP"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          finishDrag();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={handleKeyDown}
        style={{ height: `${geom.stageHeight}px` }}
        className="lookbook-stage relative mx-auto w-full max-w-[1260px] cursor-grab active:cursor-grabbing focus:outline-none"
      >
        {/* Solid Architectural Thick 3D Cylindrical Stage Podium */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2"
          style={{
            width: `${geom.podiumWidth}px`,
            height: `${geom.podiumHeight}px`,
            bottom: `${geom.podiumBottom}px`,
          }}
        >
          {/* Ambient Ground Shadow beneath cylinder */}
          <div
            className="absolute inset-x-4 rounded-[50%] bg-black/20 blur-2xl"
            style={{
              height: `${Math.round(geom.podiumHeight * 0.46)}px`,
              bottom: `-${geom.rimThickness + 22}px`,
            }}
          />

          {/* Bottom Curved Cylinder Cap */}
          <div
            className="podium-cylinder-cap absolute inset-0 rounded-[50%]"
            style={{
              transform: `translate3d(0, ${geom.rimThickness}px, 0)`,
            }}
          />

          {/* Vertical Cylindrical Side Wall */}
          <div
            className="podium-cylinder-wall absolute left-0 right-0"
            style={{
              top: `${geom.podiumRy}px`,
              height: `${geom.rimThickness}px`,
            }}
          />

          {/* Top Podium Surface with Crisp Bevel Highlight */}
          <div className="podium-surface-top absolute inset-0 rounded-[50%] border-2 border-white/95">
            <div className="absolute inset-5 sm:inset-7 rounded-[50%] border border-[#DDD5CA]/60" />
          </div>
        </div>

        {/* 7 GPU-Composited 60fps Orbiting Models */}
        <div className="relative w-full h-full">
          {LOOKBOOK_STYLES.map((look, idx) => (
            <article
              key={look.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              aria-label={`${look.lookNumber} - ${look.title}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              onClick={(e) => {
                if (didDragMoveRef.current) return;
                if ((e.target as HTMLElement).closest('button')) return;
                if (idx !== activeIndex) goToIndex(idx);
              }}
              className="lookbook-orbit-gpu"
              style={{
                cursor: idx === activeIndex ? 'default' : 'pointer',
              }}
            >
              <div
                className="relative flex items-end justify-center"
                style={{ height: `${geom.modelHeight}px`, width: `${geom.modelWidth}px` }}
              >
                {/* Clean GPU Radial Contact Shadow beneath shoes (zero expensive SVG/img blur) */}
                <div
                  ref={(el) => {
                    shadowRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 left-1/2 -translate-x-1/2 rounded-[50%]"
                  style={{
                    width: `${Math.round(geom.modelWidth * 0.78)}px`,
                    height: '26px',
                    background:
                      'radial-gradient(ellipse at center, rgba(20,20,20,0.52) 0%, rgba(20,20,20,0.22) 45%, rgba(20,20,20,0) 76%)',
                  }}
                />

                {/* Pre-decoded Full-Body Transparent VIP Model Image */}
                <img
                  src={look.image}
                  alt={look.title}
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  className="relative z-10 h-full w-auto max-w-full object-contain object-bottom"
                />

                {/* Active Floating CTA Pill */}
                <button
                  ref={(el) => {
                    ctaRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize('L');
                    setModalLook(look);
                  }}
                  aria-label={`خرید این استایل: ${look.title}`}
                  className="absolute bottom-5 left-1/2 z-20 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#1A1A1A] hover:bg-[#F26522] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xl transition-colors duration-200 cursor-pointer"
                  style={{ opacity: 0, pointerEvents: 'none' }}
                >
                  <span>خرید این استایل</span>
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Active Look Meta Plaque */}
      <div className="relative z-30 -mt-1 sm:mt-1 text-center px-4">
        <span className="block text-[11px] font-bold tracking-[0.22em] text-[#666666] uppercase">
          {currentLook.lookNumber}
        </span>
        <h3 className="mt-1 text-lg sm:text-2xl font-black text-[#1A1A1A]">
          {currentLook.title}
        </h3>
        <p className="mt-0.5 text-sm sm:text-base font-extrabold text-[#F26522]">
          {formatToman(currentLook.price_toman)}
        </p>
      </div>

      {/* Bottom Stage Controls */}
      <div
        className="relative z-30 mt-5 flex items-center justify-center gap-3 sm:gap-4 px-4"
        aria-label="کنترل لوک‌بوک سه‌بعدی"
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="استایل قبلی"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#EAE4DC] hover:border-[#F26522] hover:text-[#F26522] text-[#1A1A1A] flex items-center justify-center shadow-sm transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2" role="tablist" aria-label="انتخاب استایل">
          {LOOKBOOK_STYLES.map((look, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={look.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`رفتن به ${look.title}`}
                onClick={() => goToIndex(idx)}
                className="h-2.5 rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  width: active ? '28px' : '10px',
                  backgroundColor: active ? '#F26522' : '#D5CEC5',
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="استایل بعدی"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#EAE4DC] hover:border-[#F26522] hover:text-[#F26522] text-[#1A1A1A] flex items-center justify-center shadow-sm transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setAutoplay((a) => !a)}
          aria-label={autoplay ? 'توقف چرخش خودکار' : 'شروع چرخش خودکار'}
          title={autoplay ? 'توقف چرخش خودکار' : 'شروع چرخش خودکار'}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#EAE4DC] hover:border-[#F26522] hover:text-[#F26522] text-[#666666] flex items-center justify-center shadow-sm transition-all cursor-pointer"
        >
          {autoplay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
      </div>

      {/* Quick-View Style Modal */}
      {modalLook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lookbook-modal-title"
          data-lenis-prevent
          className="fixed inset-0 z-[75] flex items-center justify-center p-4"
        >
          <div
            onClick={() => setModalLook(null)}
            className="absolute inset-0 bg-[#141414]/60 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-lg rounded-3xl bg-white border border-[#EAE4DC] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setModalLook(null)}
              aria-label="بستن"
              className="absolute top-4 left-4 w-9 h-9 rounded-full bg-[#F3EEE8] hover:bg-[#EAE4DC] flex items-center justify-center text-[#1A1A1A] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="h-64 sm:h-72 rounded-2xl bg-[#F3EEE8] flex items-end justify-center p-3 overflow-hidden">
                <img
                  src={modalLook.image}
                  alt={modalLook.title}
                  className="h-full w-auto object-contain object-bottom drop-shadow-md"
                />
              </div>

              <div className="text-right space-y-3">
                <span className="text-xs font-bold tracking-widest text-[#F26522] uppercase">
                  {modalLook.lookNumber}
                </span>
                <h3
                  id="lookbook-modal-title"
                  className="text-xl font-black text-[#1A1A1A]"
                >
                  {modalLook.title}
                </h3>
                <p className="text-lg font-extrabold text-[#F26522]">
                  {formatToman(modalLook.price_toman)}
                </p>
                <p className="text-xs text-[#666666] leading-relaxed">
                  {modalLook.subtitle}. دوخت ممتاز با ۷ روز ضمانت تعویض سایز و ارسال سریع به سراسر ایران.
                </p>

                <div className="pt-1">
                  <span className="block text-xs font-bold text-[#1A1A1A] mb-2">انتخاب سایز:</span>
                  <div className="flex items-center gap-2">
                    {modalLook.sizes.map((sz) => {
                      const active = selectedSize === sz;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`w-10 h-10 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#141414] border-[#141414] text-white'
                              : 'bg-white border-[#EAE4DC] text-[#1A1A1A] hover:border-[#F26522]'
                          }`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddLookToCart}
                  className="mt-3 w-full py-3 px-4 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white text-sm font-bold shadow-lg shadow-[#F26522]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>افزودن به سبد خرید</span>
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
