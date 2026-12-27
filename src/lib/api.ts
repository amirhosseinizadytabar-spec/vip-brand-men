/**
 * Backend Adapter for Ayandenama Laravel Storefront (`store-sources/vip`)
 *
 * When NEXT_PUBLIC_BACKEND_MODE="laravel", calls are sent to the existing Laravel routes
 * (proxied via next.config.ts rewrites to LARAVEL_BACKEND_URL):
 *   - GET  /api/cart/summary
 *   - POST /api/cart/add | /api/cart/update | /api/cart/remove | /api/cart/coupon
 *   - POST /api/wishlist/toggle
 *   - GET  /api/search/suggest?q=...
 *   - POST /api/review/create
 *   - POST /checkout/quote
 *   - POST /account/otp & /account/verify
 *
 * Locally (default mode), everything works seamlessly with zero external server required.
 */

export const IS_LARAVEL_BACKEND = process.env.NEXT_PUBLIC_BACKEND_MODE === 'laravel';

export async function syncCartAction(
  action: 'add' | 'update' | 'remove' | 'coupon',
  payload: Record<string, unknown>
): Promise<{ ok: boolean; synced: boolean }> {
  if (!IS_LARAVEL_BACKEND) {
    return { ok: true, synced: false };
  }
  try {
    const res = await fetch(`/api/cart/${action}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    return { ok: res.ok, synced: true };
  } catch {
    return { ok: false, synced: false };
  }
}

export async function syncWishlistToggle(productId: number): Promise<{ ok: boolean; synced: boolean }> {
  if (!IS_LARAVEL_BACKEND) {
    return { ok: true, synced: false };
  }
  try {
    const res = await fetch('/api/wishlist/toggle', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      credentials: 'include',
      body: JSON.stringify({ product_id: productId }),
    });
    return { ok: res.ok, synced: true };
  } catch {
    return { ok: false, synced: false };
  }
}

export async function requestOtp(mobile: string): Promise<{ ok: boolean; message: string }> {
  if (!IS_LARAVEL_BACKEND) {
    return { ok: true, message: 'کد تایید آزمایشی (۱۲۳۴۵) برای شماره شما ارسال شد.' };
  }
  const res = await fetch('/account/otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ mobile }),
  });
  return {
    ok: res.ok,
    message: res.ok ? 'کد تایید با موفقیت پیامک شد.' : 'خطا در ارسال کد تایید. دوباره تلاش کنید.',
  };
}
