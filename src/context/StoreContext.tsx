'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, Product } from '@/lib/types';
import { COUPONS } from '@/data/mockData';
import { syncCartAction, syncWishlistToggle } from '@/lib/api';

interface ToastMessage {
  id: number;
  text: string;
  canUndo?: boolean;
}

interface CustomerSession {
  mobile: string;
  name: string;
  loggedIn: boolean;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: number[];
  couponCode: string | null;
  couponDiscountPercent: number;
  cartCount: number;
  cartSubtotal: number;
  couponDiscountAmount: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  toast: ToastMessage | null;
  customer: CustomerSession | null;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addToCart: (product: Product, options?: { size?: string; color?: string; quantity?: number; openDrawer?: boolean }) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  undoRemove: () => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  toggleWishlist: (productId: number, title?: string) => void;
  isWishlisted: (productId: number) => boolean;
  loginDemoCustomer: (mobile: string, name?: string) => void;
  logoutCustomer: () => void;
  showToast: (text: string, canUndo?: boolean) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'vip_brand_cart_v1';
const WISHLIST_STORAGE_KEY = 'vip_brand_wishlist_v1';
const CUSTOMER_STORAGE_KEY = 'vip_brand_customer_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [lastRemoved, setLastRemoved] = useState<CartItem | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [customer, setCustomer] = useState<CustomerSession | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      const savedCustomer = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      if (savedCustomer) setCustomer(JSON.parse(savedCustomer));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (customer) {
        localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
      } else {
        localStorage.removeItem(CUSTOMER_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [customer, hydrated]);

  const showToast = useCallback((text: string, canUndo = false) => {
    const id = Date.now();
    setToast({ id, text, canUndo });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3600);
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      options?: { size?: string; color?: string; quantity?: number; openDrawer?: boolean }
    ) => {
      const size = options?.size || product.sizes[0] || 'L';
      const color = options?.color || product.colors[0]?.name || 'مشکی';
      const quantity = options?.quantity ?? 1;
      const variant = product.variants.find((v) => v.size === size && v.color === color) || product.variants[0];
      const key = `${product.id}-${size}-${color}`;

      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: Math.min(i.maxStock, i.quantity + quantity) } : i
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            variantId: variant?.id,
            slug: product.slug,
            title: product.title,
            image: product.image,
            size,
            color,
            price_toman: product.price_toman,
            old_price_toman: product.old_price_toman,
            quantity,
            maxStock: Math.max(1, product.stock),
          },
        ];
      });

      void syncCartAction('add', {
        product_id: product.id,
        variant_id: variant?.id,
        quantity,
      });

      if (options?.openDrawer !== false) {
        setIsCartOpen(true);
      } else {
        showToast(`«${product.title}» به سبد خرید اضافه شد.`);
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => {
        const removed = prev.find((i) => i.key === key);
        if (removed) setLastRemoved(removed);
        return prev.filter((i) => i.key !== key);
      });
      void syncCartAction('remove', { item_id: key });
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(item.maxStock, quantity) } : item
      )
    );
    void syncCartAction('update', { item_id: key, quantity });
  }, []);

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => {
        const target = prev.find((i) => i.key === key);
        if (target) {
          setLastRemoved(target);
          showToast(`«${target.title}» از سبد خرید حذف شد.`, true);
        }
        return prev.filter((i) => i.key !== key);
      });
      void syncCartAction('remove', { item_id: key });
    },
    [showToast]
  );

  const undoRemove = useCallback(() => {
    if (!lastRemoved) return;
    setCart((prev) => {
      if (prev.some((i) => i.key === lastRemoved.key)) return prev;
      return [...prev, lastRemoved];
    });
    setLastRemoved(null);
    setToast(null);
  }, [lastRemoved]);

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode(null);
  }, []);

  const applyCoupon = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized || !COUPONS[normalized]) {
      return { ok: false, message: 'کد تخفیف معتبر نیست. (کدهای فعال: VIP30 یا VIP15)' };
    }
    setCouponCode(normalized);
    void syncCartAction('coupon', { action: 'apply', code: normalized });
    return { ok: true, message: `${COUPONS[normalized].label} با موفقیت اعمال شد.` };
  }, []);

  const removeCoupon = useCallback(() => {
    setCouponCode(null);
    void syncCartAction('coupon', { action: 'remove' });
  }, []);

  const toggleWishlist = useCallback(
    (productId: number, title?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(
          exists
            ? `${title ? `«${title}» ` : 'محصول '}از علاقه‌مندی‌ها حذف شد.`
            : `${title ? `«${title}» ` : 'محصول '}به علاقه‌مندی‌ها اضافه شد.`
        );
        return next;
      });
      void syncWishlistToggle(productId);
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId: number) => wishlist.includes(productId), [wishlist]);

  const loginDemoCustomer = useCallback(
    (mobile: string, name = 'مشتری گرامی VIP') => {
      setCustomer({ mobile, name, loggedIn: true });
      showToast('ورود به حساب کاربری با موفقیت انجام شد.');
    },
    [showToast]
  );

  const logoutCustomer = useCallback(() => {
    setCustomer(null);
    showToast('از حساب کاربری خود خارج شدید.');
  }, [showToast]);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price_toman * item.quantity, 0),
    [cart]
  );
  const couponDiscountPercent = couponCode && COUPONS[couponCode] ? COUPONS[couponCode].percent : 0;
  const couponDiscountAmount = Math.round((cartSubtotal * couponDiscountPercent) / 100);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      couponCode,
      couponDiscountPercent,
      cartCount,
      cartSubtotal,
      couponDiscountAmount,
      isCartOpen,
      isSearchOpen,
      toast,
      customer,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      addToCart,
      updateQuantity,
      removeFromCart,
      undoRemove,
      clearCart,
      applyCoupon,
      removeCoupon,
      toggleWishlist,
      isWishlisted,
      loginDemoCustomer,
      logoutCustomer,
      showToast,
    }),
    [
      cart,
      wishlist,
      couponCode,
      couponDiscountPercent,
      cartCount,
      cartSubtotal,
      couponDiscountAmount,
      isCartOpen,
      isSearchOpen,
      toast,
      customer,
      addToCart,
      updateQuantity,
      removeFromCart,
      undoRemove,
      clearCart,
      applyCoupon,
      removeCoupon,
      toggleWishlist,
      isWishlisted,
      loginDemoCustomer,
      logoutCustomer,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 left-5 sm:left-auto sm:min-w-[320px] z-[70] flex items-center justify-between gap-4 rounded-2xl bg-[#141414] text-white px-5 py-3.5 shadow-2xl border border-white/10"
        >
          <span className="text-sm font-medium">{toast.text}</span>
          {toast.canUndo && (
            <button
              type="button"
              onClick={undoRemove}
              className="text-xs font-semibold text-[#F26522] hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              بازگردانی
            </button>
          )}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
