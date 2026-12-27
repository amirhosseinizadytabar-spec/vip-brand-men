export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductVariant {
  id: number;
  title: string;
  size: string;
  color: string;
  colorHex: string;
  price_toman: number;
  stock: number;
  active: boolean;
}

export interface ProductReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  fitFeedback?: 'کوچک‌تر از معمول' | 'کاملاً استاندارد' | 'بزرگ‌تر از معمول';
}

export interface ProductQuestion {
  id: string;
  author: string;
  question: string;
  answer: string;
  date: string;
}

export interface Product {
  id: number;
  slug: string;
  sku: string;
  title: string;
  category: string;
  categorySlug: string;
  brand: string;
  price_toman: number;
  old_price_toman?: number;
  stock: number;
  initialStock?: number;
  rating: number;
  reviewsCount: number;
  soldCount?: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isSpecialOffer?: boolean;
  isNew?: boolean;
  badge?: string;
  image: string;
  gallery: string[];
  colors: ProductColor[];
  sizes: string[];
  has_variants: boolean;
  variants: ProductVariant[];
  short_description: string;
  description: string;
  attributes: Record<string, string>;
  reviews?: ProductReview[];
  questions?: ProductQuestion[];
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  itemCount: number;
  image: string;
  backgroundImage: string;
  description: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  desktopImage: string;
  mobileImage: string;
  alt: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  tag: string;
  rating: number;
  text: string;
  productSlug?: string;
  initials: string;
}

export interface CartItem {
  key: string;
  productId: number;
  variantId?: number;
  slug: string;
  title: string;
  image: string;
  size: string;
  color: string;
  price_toman: number;
  old_price_toman?: number;
  quantity: number;
  maxStock: number;
}

export interface ShippingMethod {
  id: number;
  name: string;
  description: string;
  eta: string;
  price_toman: number;
  freeThreshold?: number;
}

export type PaymentGatewayCode = 'torobpay' | 'zibal' | 'snapp' | 'digipay' | 'card';

export interface PaymentGateway {
  code: PaymentGatewayCode;
  name: string;
  badge?: string;
  description: string;
}

export interface DemoOrder {
  publicId: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  statusLabel: string;
  total_toman: number;
  trackingCode: string;
  gateway: string;
  itemsCount: number;
  city: string;
}
