# راهنمای اتصال ریدیزاین Next.js 15 به بک‌اند لاراول VIP (`store-sources/vip`)

این پروژه در مسیر `d:\vip` به‌صورت کاملاً هماهنگ با ساختار مسیرها و APIهای بک‌اند فعلی فروشگاه‌ساز آینده‌نما (`store-sources/vip`) طراحی شده است تا پس از انتقال روی سرور اصلی (`vipbrandmen.ir`) هیچ‌یک از امکانات سفارش، سبد خرید، درگاه پرداخت، OTP و پنل مدیریت دچار اختلال نشوند.

## ۱. اجرای لوکال (بدون نیاز به PHP/Laravel)
```bash
npm install
npm run dev
```
سایت روی آدرس `http://localhost:3000` با دیتای کامل و تمام صفحات (خانه، فروشگاه، دسته‌بندی، جزئیات محصول، سبد خرید، تسویه حساب، علاقه‌مندی‌ها، ورود OTP، پنل کاربری و پیگیری سفارش) اجرا می‌شود.

## ۲. اتصال مستقیم به بک‌اند لاراول (`store-sources/vip`)
فایل `.env.local` را بسازید و آدرس بک‌اند لاراول را تنظیم کنید:
```env
NEXT_PUBLIC_BACKEND_MODE=laravel
LARAVEL_BACKEND_URL=http://127.0.0.1:18120
```
در `next.config.ts`، قوانین `rewrites` از پیش آماده شده‌اند تا مسیرهای زیر به‌صورت شفاف به لاراول ارسال شوند:
- `/api/cart/summary`, `/api/cart/add|update|remove|coupon` (کنترلر `LegacyStorefrontController@cartApi`)
- `/api/wishlist/toggle` (`LegacyStorefrontController@selection`)
- `/api/search/suggest` (`DiscoveryController@suggest`)
- `/api/review/create`, `/api/question/create`, `/api/stock-alert` (`ProductCommunityController`)
- `/media/:path*` (تصاویر محصولات، گالری و تنوع‌ها از `ShopController@media`)
- `/checkout/quote`, `/payment/:path*` (زیبال، ترب‌پی، اسنپ‌پی، دیجی‌پی و کارت‌به‌کارت)
- `/account/otp`, `/account/verify` (ورود پیامکی مشتری)

## ۳. نگاشت فیلدهای مدل `Product` لاراول
انواع تایپ‌اسکریپت در `src/lib/types.ts` دقیقاً با فیلدهای `app/Models/Product.php` (`id`, `slug`, `sku`, `title`, `category`, `brand`, `price_toman`, `old_price_toman`, `stock`, `has_variants`, `variants`, `attributes`, `short_description`, `description`) هم‌نام هستند.
