import type {
  Category,
  CustomerReview,
  DemoOrder,
  HeroSlide,
  PaymentGateway,
  Product,
  ShippingMethod,
} from '@/lib/types';

export const SITE_CONFIG = {
  name: 'VIP',
  persianName: 'پوشاک مردانه VIP',
  tagline: 'ویترین پوشاک مردانه — فراتر از مد',
  url: 'https://vipbrandmen.ir',
  phone: '۰۲۱-۹۱۰۱۳۳۵۸',
  phoneHref: 'tel:+982191013358',
  email: 'info@vipbrandmen.ir',
  address: 'خراسان رضوی، سبزوار — ارسال سریع به سراسر ایران',
  workingHours: 'همه‌روزه از ساعت ۱۰:۰۰ تا ۲۲:۰۰',
  freeShippingThreshold: 5000000,
  enamadUrl: 'https://trustseal.enamad.ir/?id=9191031&Code=EypxSpH1Wikbkwfxl9GsgL2blY8CmbEZ',
  enamadLogoUrl: 'https://trustseal.enamad.ir/logo.aspx?id=9191031&Code=EypxSpH1Wikbkwfxl9GsgL2blY8CmbEZ',
  enamadId: '9191031',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    eyebrow: 'کالکشن جدید VIP',
    titleDark: 'استایل مدرن',
    titleAccent: 'مردانه',
    subtitle: 'اعتمادبه‌نفس را بپوشید.',
    ctaText: 'خرید از VIP',
    ctaHref: '/catalog',
    desktopImage: '/images/hero-desktop.webp',
    mobileImage: '/images/hero-mobile.webp',
    alt: 'مدل پوشاک مردانه VIP با کاپشن چرم مشکی و روبان نارنجی سه‌بعدی',
  },
  {
    id: 'slide-2',
    eyebrow: 'کالکشن پاییز و زمستان',
    titleDark: 'استایل خیابانی',
    titleAccent: 'برای هر روز',
    subtitle: 'کاپشن، هودی، دورس و شلوارهای منتخب با تن‌خور استاندارد.',
    ctaText: 'مشاهده محصولات',
    ctaHref: '/catalog',
    desktopImage: '/images/hero-desktop.webp',
    mobileImage: '/images/hero-mobile.webp',
    alt: 'کالکشن پاییز و زمستان پوشاک مردانه VIP',
  },
  {
    id: 'slide-3',
    eyebrow: 'پیشنهادهای محدود',
    titleDark: 'لوکس روزمره',
    titleAccent: 'با امضای VIP',
    subtitle: 'کیفیت دوخت ممتاز همراه با ۷ روز ضمانت تعویض سایز.',
    ctaText: 'پیشنهادهای ویژه',
    ctaHref: '/offers',
    desktopImage: '/images/hero-desktop.webp',
    mobileImage: '/images/hero-mobile.webp',
    alt: 'پیشنهادهای ویژه پوشاک مردانه VIP',
  },
];

// Exact 6 categories from live vipbrandmen.ir using crisp official VIP studio photography
export const CATEGORIES: Category[] = [
  {
    id: 'cat-jackets',
    slug: 'jackets',
    name: 'کاپشن',
    subtitle: 'کاپشن ریسی، بادی و پالتو',
    itemCount: 28,
    image: '/images/vip-live/vip-jacket.webp',
    backgroundImage: '/images/categories/cat-bg-1.webp',
    description: 'کاپشن‌های چرم، ریسی، بادی، بامبر و پالتوهای پشمی با دوخت ممتاز و استایل مدرن.',
  },
  {
    id: 'cat-hoodies',
    slug: 'hoodies',
    name: 'هودی',
    subtitle: 'هودی سنگین و بیسیک',
    itemCount: 24,
    image: '/images/vip-live/vip-hoodie.webp',
    backgroundImage: '/images/categories/cat-bg-2.webp',
    description: 'هودی‌های سنگین از پنبه صددرصد ارگانیک با برش مدرن و ایستایی بی‌نقص.',
  },
  {
    id: 'cat-sweatshirts',
    slug: 'sweatshirts',
    name: 'دورس',
    subtitle: 'دورس پنبه‌ای و طرح‌دار',
    itemCount: 19,
    image: '/images/vip-live/vip-sweatshirt.webp',
    backgroundImage: '/images/categories/cat-bg-3.webp',
    description: 'دورس‌های سه‌نخ پنبه‌ای با دوخت تمیز، گرم و مناسب استایل روزمره و خیابانی.',
  },
  {
    id: 'cat-jeans',
    slug: 'jeans',
    name: 'شلوار جین',
    subtitle: 'بگ، راسته و مام‌استایل',
    itemCount: 22,
    image: '/images/vip-live/vip-jeans.webp',
    backgroundImage: '/images/categories/cat-bg-4.webp',
    description: 'شلوارهای جین دنیم ضخیم با رنگ‌ثابت و برش مدرن برای ست کردن با انواع کاپشن و هودی.',
  },
  {
    id: 'cat-slash',
    slug: 'slash',
    name: 'شلوار اسلش',
    subtitle: 'اسلش بگ و راحتی',
    itemCount: 16,
    image: '/images/vip-live/vip-slash.webp',
    backgroundImage: '/images/categories/cat-bg-5.webp',
    description: 'شلوارهای اسلش پنبه‌ای با فیت آزاد، کش کمر مقاوم و راحتی تمام‌روز.',
  },
  {
    id: 'cat-shoes',
    slug: 'shoes',
    name: 'کفش',
    subtitle: 'کتانی لوکس و ساق‌بلند',
    itemCount: 18,
    image: '/images/vip-live/vip-shoes.webp',
    backgroundImage: '/images/categories/cat-bg-1.webp',
    description: 'کفش‌های کتانی چرم و مدل‌های ساق‌بلند استریت‌استایل با زیره طبی و بسیار سبک.',
  },
];

function buildVariants(
  baseId: number,
  sizes: string[],
  colors: { name: string; hex: string }[],
  price: number,
  stockPerVariant: number
) {
  let idx = 1;
  return colors.flatMap((c) =>
    sizes.map((size) => ({
      id: baseId * 100 + idx++,
      title: `${c.name} — سایز ${size}`,
      size,
      color: c.name,
      colorHex: c.hex,
      price_toman: price,
      stock: stockPerVariant,
      active: true,
    }))
  );
}

export const PRODUCTS: Product[] = [
  // Featured Collection (3 flagship VIP items — crisp studio photography)
  {
    id: 6,
    slug: 'racing-jacket-ivory',
    sku: 'VIP-RC-006',
    title: 'کاپشن مردانه ریسی شیری',
    category: 'کاپشن',
    categorySlug: 'jackets',
    brand: 'VIP',
    price_toman: 7500000,
    old_price_toman: 8400000,
    stock: 7,
    rating: 4.9,
    reviewsCount: 84,
    soldCount: 215,
    isFeatured: true,
    isNew: true,
    image: '/images/vip-live/racing-ivory.webp',
    gallery: [
      '/images/vip-live/racing-ivory.webp',
      '/images/vip-live/racing-black.webp',
    ],
    colors: [
      { name: 'شیری', hex: '#EFE9DD' },
      { name: 'مشکی', hex: '#1C1C1E' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    has_variants: true,
    variants: buildVariants(
      6,
      ['M', 'L', 'XL', 'XXL'],
      [
        { name: 'شیری', hex: '#EFE9DD' },
        { name: 'مشکی', hex: '#1C1C1E' },
      ],
      7500000,
      3
    ),
    short_description:
      'کاپشن ریسی پرطرفدار VIP با گلدوزی‌های برجسته، چرم نرم درجه‌یک و آستر داخلی لطیف.',
    description:
      'کاپشن مردانه ریسی شیری از پرفروش‌ترین آیتم‌های اختصاصی فروشگاه پوشاک مردانه VIP است. طراحی موتورراسپرت مدرن همراه با دوخت تمیز، کشباف مقاوم در سرآستین و کمر و رنگ شیری منحصربه‌فرد، استایل شما را کاملاً متمایز می‌کند.',
    attributes: {
      'جنس رویه': 'چرم مصنوعی ممتاز مات و مقاوم',
      'آستر داخلی': 'ساتن تنفس‌پذیر',
      'تن‌خور (Fit)': 'رگولار استریت‌استایل',
      'یراق‌آلات': 'زیپ فلزی مقاوم',
      'مناسب فصل': 'پاییز و زمستان',
    },
    reviews: [
      {
        id: 'r-6-1',
        author: 'علی ناطقی',
        role: 'خریدار تایید شده',
        rating: 5,
        date: '۱۴۰۵/۰۹/۱۲',
        comment:
          'کیفیت دوخت و گلدوزی کاپشن ریسی فوق‌العاده‌ست. تن‌خور دقیقاً مطابق راهنمای سایز بود.',
        verified: true,
        fitFeedback: 'کاملاً استاندارد',
      },
    ],
  },
  {
    id: 101,
    slug: 'luxury-wool-overcoat-black',
    sku: 'VIP-OC-101',
    title: 'پالتو پشمی لوکس',
    category: 'کاپشن',
    categorySlug: 'jackets',
    brand: 'VIP',
    price_toman: 8950000,
    old_price_toman: 10200000,
    stock: 9,
    rating: 4.9,
    reviewsCount: 68,
    soldCount: 142,
    isFeatured: true,
    isNew: true,
    image: '/images/products/overcoat-black.webp',
    gallery: [
      '/images/products/overcoat-black.webp',
      '/images/products/overcoat-camel.webp',
      '/images/products/bomber-black.webp',
    ],
    colors: [
      { name: 'مشکی مات', hex: '#1A1A1A' },
      { name: 'شتری گرم', hex: '#B98758' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    has_variants: true,
    variants: buildVariants(
      101,
      ['M', 'L', 'XL', 'XXL'],
      [
        { name: 'مشکی مات', hex: '#1A1A1A' },
        { name: 'شتری گرم', hex: '#B98758' },
      ],
      8950000,
      3
    ),
    short_description:
      'پالتو پشمی مردانه با الیاف ۸۰٪ پشم مرینوس طبیعی، آستر ساتن و دوخت دقیق تایلورد.',
    description:
      'پالتو پشمی لوکس VIP با طراحی مینیمال و یقه انگلیسی خوش‌فرم، گزینه‌ای بی‌نقص برای استایل‌های رسمی و اسمارت‌کژوال در روزهای سرد سال است.',
    attributes: {
      'جنس پارچه': '۸۰٪ پشم مرینوس، ۲۰٪ پلی‌استر مقاوم',
      'آستر داخلی': 'ساتن ویسکوز تنفس‌پذیر',
      'تن‌خور (Fit)': 'تایلورد فیت (Tailored Fit)',
      'مناسب فصل': 'پاییز و زمستان',
    },
  },
  {
    id: 103,
    slug: 'black-bomber-jacket',
    sku: 'VIP-BM-103',
    title: 'کاپشن بامبر مشکی',
    category: 'کاپشن',
    categorySlug: 'jackets',
    brand: 'VIP',
    price_toman: 5750000,
    stock: 11,
    rating: 4.9,
    reviewsCount: 91,
    soldCount: 205,
    isFeatured: true,
    image: '/images/products/bomber-black.webp',
    gallery: [
      '/images/products/bomber-black.webp',
      '/images/products/puffer-jacket-black.webp',
    ],
    colors: [
      { name: 'مشکی مات', hex: '#181818' },
      { name: 'سبز زیتونی', hex: '#3B4236' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    has_variants: true,
    variants: buildVariants(
      103,
      ['S', 'M', 'L', 'XL', 'XXL'],
      [
        { name: 'مشکی مات', hex: '#181818' },
        { name: 'سبز زیتونی', hex: '#3B4236' },
      ],
      5750000,
      3
    ),
    short_description:
      'کاپشن بامبر مدرن ضدآب با زیپ فلزی YKK، کشباف متراکم و جیب مخفی داخلی.',
    description:
      'کاپشن بامبر مشکی VIP ترکیبی از استایل خیابانی مینیمال و کیفیت ساخت پریمیوم است. پارچه میکرو ضدباد و آب‌گریز آن از شما در برابر باران‌های پاییزی محافظت می‌کند.',
    attributes: {
      'جنس رویه': 'پلی‌آمید میکرو ضدآب و ضدباد',
      'یراق‌آلات': 'زیپ فلزی مشکی YKK',
      'تن‌خور (Fit)': 'رگولار مدرن',
      'مناسب فصل': 'پاییز و زمستان معتدل',
    },
  },

  // Best Sellers (4 crisp studio products)
  {
    id: 201,
    slug: 'black-puffer-jacket',
    sku: 'VIP-PF-201',
    title: 'کاپشن بادی پفکی مشکی',
    category: 'کاپشن',
    categorySlug: 'jackets',
    brand: 'VIP',
    price_toman: 7900000,
    old_price_toman: 8800000,
    stock: 12,
    rating: 4.9,
    reviewsCount: 112,
    soldCount: 340,
    isBestSeller: true,
    badge: 'پرفروش',
    image: '/images/products/puffer-jacket-black.webp',
    gallery: [
      '/images/products/puffer-jacket-black.webp',
      '/images/products/bomber-black.webp',
    ],
    colors: [
      { name: 'مشکی مات', hex: '#141414' },
      { name: 'سرمه‌ای تیره', hex: '#1E2A3A' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    has_variants: true,
    variants: buildVariants(
      201,
      ['M', 'L', 'XL', 'XXL'],
      [
        { name: 'مشکی مات', hex: '#141414' },
        { name: 'سرمه‌ای تیره', hex: '#1E2A3A' },
      ],
      7900000,
      4
    ),
    short_description:
      'کاپشن بادی پفکی بسیار سبک با الیاف ترمو ضدسرما، رویه مات ضدآب و یقه ایستاده محافظ باد.',
    description:
      'پرفروش‌ترین کاپشن زمستانی VIP؛ طراحی شده با رویه مات ضدلک و لایه میانی حرارتی فوق‌العاده سبک که تا دمای منفی ۱۰ درجه گرمای عالی ایجاد می‌کند.',
    attributes: {
      'عایق حرارتی': 'الیاف ترمولایت سبک',
      'ضد آب': 'مقاوم در برابر برف و باران',
      'یقه': 'ایستاده بلند با محافظ چانه',
      'تن‌خور (Fit)': 'رگولار راحت',
    },
  },
  {
    id: 202,
    slug: 'basic-cream-hoodie',
    sku: 'VIP-HD-202',
    title: 'هودی بیسیک کرم',
    category: 'هودی',
    categorySlug: 'hoodies',
    brand: 'VIP',
    price_toman: 3800000,
    stock: 22,
    rating: 4.8,
    reviewsCount: 98,
    soldCount: 410,
    isBestSeller: true,
    badge: 'پرفروش',
    image: '/images/products/hoodie-cream.webp',
    gallery: [
      '/images/products/hoodie-cream.webp',
      '/images/vip-live/vip-hoodie.webp',
    ],
    colors: [
      { name: 'کرم ماسه‌ای', hex: '#DDD1C2' },
      { name: 'سفید شیری', hex: '#F4F1EA' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    has_variants: true,
    variants: buildVariants(
      202,
      ['S', 'M', 'L', 'XL', 'XXL'],
      [
        { name: 'کرم ماسه‌ای', hex: '#DDD1C2' },
        { name: 'سفید شیری', hex: '#F4F1EA' },
      ],
      3800000,
      5
    ),
    short_description:
      'هودی سه‌نخ پنبه سنگین ۴۲۰ گرم با کلاه دولایه ایستاده، جیب کانگورویی و دوخت سرشانه ریلکس.',
    description:
      'هودی بیسیک کرم VIP با گرماژ سنگین ۴۲۰ گرم، ایستایی بی‌نقصی روی بدن دارد و بدون پرزدهی در شستشو باقی می‌ماند.',
    attributes: {
      'جنس پارچه': '۱۰۰٪ پنبه سه‌نخ لاکرادار (۴۲۰ گرم)',
      'کلاه': 'دولایه خوش‌فرم',
      'تن‌خور (Fit)': 'ریلکس فیت (Relaxed Fit)',
    },
  },
  {
    id: 203,
    slug: 'dark-straight-jeans',
    sku: 'VIP-JN-203',
    title: 'شلوار جین راسته تیره',
    category: 'شلوار جین',
    categorySlug: 'jeans',
    brand: 'VIP',
    price_toman: 4500000,
    stock: 18,
    rating: 4.9,
    reviewsCount: 140,
    soldCount: 385,
    isBestSeller: true,
    badge: 'پرفروش',
    image: '/images/products/jeans-dark.webp',
    gallery: [
      '/images/products/jeans-dark.webp',
      '/images/vip-live/vip-jeans.webp',
    ],
    colors: [
      { name: 'سرمه‌ای دنیم تیره', hex: '#1E2837' },
      { name: 'آبی زاپ‌دار', hex: '#4B698B' },
    ],
    sizes: ['30', '31', '32', '33', '34', '36'],
    has_variants: true,
    variants: buildVariants(
      203,
      ['30', '31', '32', '33', '34', '36'],
      [
        { name: 'سرمه‌ای دنیم تیره', hex: '#1E2837' },
        { name: 'آبی زاپ‌دار', hex: '#4B698B' },
      ],
      4500000,
      4
    ),
    short_description:
      'شلوار جین راسته از پارچه دنیم ۱۳ اونس ترک با ۲٪ کشسانی هوشمند برای راحتی تمام‌روز.',
    description:
      'شلوار جین راسته تیره VIP یکی از پایه‌های اصلی کمد لباس مردانه است. پارچه دنیم متراکم آن زانو نمی‌اندازد و رنگ تیره آن در شستشو ثابت می‌ماند.',
    attributes: {
      'جنس پارچه': '۹۸٪ کتان دنیم ۱۳ اونس، ۲٪ الاستین',
      'برش (Cut)': 'راسته مدرن (Modern Straight)',
      'فاق': 'استاندارد (Mid-Rise)',
    },
  },
  {
    id: 204,
    slug: 'luxury-white-sneaker',
    sku: 'VIP-SN-204',
    title: 'کفش کتانی سفید لوکس',
    category: 'کفش',
    categorySlug: 'shoes',
    brand: 'VIP',
    price_toman: 6200000,
    stock: 15,
    rating: 4.7,
    reviewsCount: 87,
    soldCount: 274,
    isBestSeller: true,
    badge: 'پرفروش',
    image: '/images/products/sneaker-white.webp',
    gallery: [
      '/images/products/sneaker-white.webp',
      '/images/vip-live/vip-shoes.webp',
    ],
    colors: [
      { name: 'سفید خالص', hex: '#F8F7F4' },
      { name: 'مشکی-سفید', hex: '#1E1E1E' },
    ],
    sizes: ['40', '41', '42', '43', '44', '45'],
    has_variants: true,
    variants: buildVariants(
      204,
      ['40', '41', '42', '43', '44', '45'],
      [
        { name: 'سفید خالص', hex: '#F8F7F4' },
        { name: 'مشکی-سفید', hex: '#1E1E1E' },
      ],
      6200000,
      3
    ),
    short_description:
      'کتانی مینیمال چرم طبیعی گاوی با کفی مموری‌فوم طبی و زیره دور‌دوخت بسیار سبک.',
    description:
      'کفش کتانی سفید لوکس VIP با الهام از طراحی مینیمال ایتالیایی ساخته شده است. رویه چرم تمام‌دانه آن به‌راحتی تمیز می‌شود.',
    attributes: {
      'جنس رویه': '۱۰۰٪ چرم طبیعی گاوی نرم',
      'کفی': 'طبی مموری‌فوم ارگونومیک',
      'زیره': 'لاستیک ترمو سبک دور‌دوخت',
    },
  },

  // Special Offers (3 crisp studio deals — zero blurry/broken fallbacks!)
  {
    id: 301,
    slug: 'camel-wool-overcoat',
    sku: 'VIP-OC-301',
    title: 'پالتو پشمی شتری',
    category: 'کاپشن',
    categorySlug: 'jackets',
    brand: 'VIP',
    price_toman: 7560000,
    old_price_toman: 9450000,
    stock: 4,
    initialStock: 15,
    rating: 4.9,
    reviewsCount: 63,
    soldCount: 156,
    isSpecialOffer: true,
    badge: '۲۰٪-',
    image: '/images/products/overcoat-camel.webp',
    gallery: [
      '/images/products/overcoat-camel.webp',
      '/images/products/overcoat-black.webp',
    ],
    colors: [{ name: 'شتری گرم', hex: '#B98758' }],
    sizes: ['M', 'L', 'XL'],
    has_variants: true,
    variants: buildVariants(
      301,
      ['M', 'L', 'XL'],
      [{ name: 'شتری گرم', hex: '#B98758' }],
      7560000,
      2
    ),
    short_description:
      'پالتو پشمی کشمیر-پشم رنگ شتری کلاسیک با دوخت تمیز و تخفیف ویژه زمان‌دار.',
    description:
      'پالتو پشمی شتری VIP نماد وقار و استایل کلاسیک مدرن است. رنگ شتری گرم آن با مشکی، کرم و جین تیره ترکیبی بی‌نظیر می‌سازد.',
    attributes: {
      'جنس پارچه': '۷۵٪ پشم، ۱۵٪ کشمیر، ۱۰٪ پلی‌آمید',
      'آستر': 'ساتن ضخیم درجه‌یک',
      'تن‌خور (Fit)': 'تایلورد فیت',
    },
  },
  {
    id: 302,
    slug: 'north-carolina-cotton-sweatshirt',
    sku: 'VIP-SW-302',
    title: 'دورس پنبه‌ای کلکسیونی VIP',
    category: 'دورس',
    categorySlug: 'sweatshirts',
    brand: 'VIP',
    price_toman: 3650000,
    old_price_toman: 4290000,
    stock: 6,
    initialStock: 20,
    rating: 4.8,
    reviewsCount: 49,
    soldCount: 192,
    isSpecialOffer: true,
    badge: '۱۵٪-',
    image: '/images/vip-live/vip-sweatshirt.webp',
    gallery: [
      '/images/vip-live/vip-sweatshirt.webp',
      '/images/vip-live/vip-hoodie.webp',
    ],
    colors: [{ name: 'زرشکی شرابی', hex: '#631724' }],
    sizes: ['S', 'M', 'L', 'XL'],
    has_variants: true,
    variants: buildVariants(
      302,
      ['S', 'M', 'L', 'XL'],
      [{ name: 'زرشکی شرابی', hex: '#631724' }],
      3650000,
      2
    ),
    short_description:
      'دورس سه‌نخ پنبه‌ای سنگین ۴۰۰ گرم با گلدوزی برجسته و فیت آزاد استریت‌استایل.',
    description:
      'دورس کلکسیونی VIP با بافت پنبه سنگین و تن‌خور مدرن، گزینه‌ای عالی برای ست کردن با شلوار اسلش و جین در روزهای خنک است.',
    attributes: {
      'جنس پارچه': '۱۰۰٪ پنبه سه‌نخ ۴۰۰ گرم',
      'نوع یقه': 'گرد ریب‌باف ضخیم',
      'تن‌خور (Fit)': 'اورسایز استاندارد',
    },
  },
  {
    id: 303,
    slug: 'high-top-leather-street-boot',
    sku: 'VIP-BT-303',
    title: 'نیم‌بوت کتانی چرم ساق‌بلند',
    category: 'کفش',
    categorySlug: 'shoes',
    brand: 'VIP',
    price_toman: 6420000,
    old_price_toman: 8025000,
    stock: 3,
    initialStock: 14,
    rating: 4.9,
    reviewsCount: 74,
    soldCount: 165,
    isSpecialOffer: true,
    badge: '۲۰٪-',
    image: '/images/vip-live/vip-shoes.webp',
    gallery: [
      '/images/vip-live/vip-shoes.webp',
      '/images/products/sneaker-white.webp',
    ],
    colors: [{ name: 'مشکی-سفید', hex: '#181818' }],
    sizes: ['41', '42', '43', '44'],
    has_variants: true,
    variants: buildVariants(
      303,
      ['41', '42', '43', '44'],
      [{ name: 'مشکی-سفید', hex: '#181818' }],
      6420000,
      1
    ),
    short_description:
      'نیم‌بوت کتانی ساق‌بلند چرم با زیره لژدار سفید سبک و استایل خیابانی خاص VIP.',
    description:
      'نیم‌بوت کتانی ساق‌بلند VIP با ترکیب رویه چرم مشکی مات و زیره سفید مرتفع، جلوه‌ای مدرن به استایل خیابانی و اسلش شما می‌دهد.',
    attributes: {
      'جنس رویه': 'چرم طبیعی نرم مشکی مات',
      'زیره': 'پلی‌یورتان سبک ضدلغزش',
      'قالب': 'استاندارد و راحت',
    },
  },

  // Additional real VIP catalog products
  {
    id: 5,
    slug: 'racing-jacket-black',
    sku: 'VIP-RC-005',
    title: 'کاپشن مردانه ریسی مشکی',
    category: 'کاپشن',
    categorySlug: 'jackets',
    brand: 'VIP',
    price_toman: 7500000,
    stock: 8,
    rating: 4.9,
    reviewsCount: 72,
    soldCount: 198,
    isNew: true,
    image: '/images/vip-live/racing-black.webp',
    gallery: [
      '/images/vip-live/racing-black.webp',
      '/images/vip-live/racing-ivory.webp',
    ],
    colors: [
      { name: 'مشکی مات', hex: '#181818' },
      { name: 'شیری', hex: '#EFE9DD' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    has_variants: true,
    variants: buildVariants(
      5,
      ['M', 'L', 'XL', 'XXL'],
      [
        { name: 'مشکی مات', hex: '#181818' },
        { name: 'شیری', hex: '#EFE9DD' },
      ],
      7500000,
      3
    ),
    short_description:
      'نسخه مشکی کاپشن ریسی اختصاصی VIP با پچ‌های رنگی کلکسیونی و ایستایی بی‌نقص.',
    description:
      'کاپشن مردانه ریسی مشکی یکی از پرفروش‌ترین مدل‌های فصل در فروشگاه VIP است که به‌سادگی با شلوار جین یا اسلش ست می‌شود.',
    attributes: {
      'جنس رویه': 'چرم نرم مات درجه‌یک',
      'آستر داخلی': 'ساتن تنفس‌پذیر',
      'تن‌خور (Fit)': 'رگولار استریت‌استایل',
    },
  },
  {
    id: 401,
    slug: 'baggy-grey-sweatpants',
    sku: 'VIP-SL-401',
    title: 'شلوار اسلش بگ طوسی ملانژ',
    category: 'شلوار اسلش',
    categorySlug: 'slash',
    brand: 'VIP',
    price_toman: 3250000,
    old_price_toman: 3750000,
    stock: 14,
    rating: 4.8,
    reviewsCount: 52,
    soldCount: 164,
    isNew: true,
    image: '/images/vip-live/vip-slash.webp',
    gallery: ['/images/vip-live/vip-slash.webp'],
    colors: [{ name: 'طوسی ملانژ', hex: '#B9BCC2' }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    has_variants: true,
    variants: buildVariants(
      401,
      ['S', 'M', 'L', 'XL', 'XXL'],
      [{ name: 'طوسی ملانژ', hex: '#B9BCC2' }],
      3250000,
      4
    ),
    short_description:
      'شلوار اسلش بگ پنبه‌ای سنگین با ایستایی آزاد، کمر کشی بنددار و جیب‌های عمیق.',
    description:
      'شلوار اسلش بگ طوسی VIP از پارچه دورس پنبه‌ای بدون پرز تولید شده و بهترین همراه برای هودی و کتانی ساق‌بلند شماست.',
    attributes: {
      'جنس پارچه': '۱۰۰٪ پنبه سه‌نخ بدون پرز',
      'برش': 'بگ استریت‌استایل',
      'مناسب فصل': 'چهارفصل',
    },
  },
  {
    id: 402,
    slug: 'tailored-black-overshirt',
    sku: 'VIP-SH-402',
    title: 'اورشرت مشکی لوکس مردانه',
    category: 'دورس',
    categorySlug: 'sweatshirts',
    brand: 'VIP',
    price_toman: 3450000,
    old_price_toman: 3950000,
    stock: 16,
    rating: 4.8,
    reviewsCount: 41,
    soldCount: 129,
    image: '/images/products/shirt-black.webp',
    gallery: ['/images/products/shirt-black.webp'],
    colors: [{ name: 'مشکی مات', hex: '#171717' }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    has_variants: true,
    variants: buildVariants(
      402,
      ['S', 'M', 'L', 'XL', 'XXL'],
      [{ name: 'مشکی مات', hex: '#171717' }],
      3450000,
      4
    ),
    short_description:
      'اورشرت کتان-گاباردین با ایستایی ساختاری، دکمه‌های مات هم‌رنگ و قابل پوشیدن روی تیشرت یا هودی.',
    description:
      'اورشرت مشکی VIP با پارچه کتان-گاباردین ضدچروک، یکی از کاربردی‌ترین آیتم‌های چهارفصل برای استایل لایه‌لایه است.',
    attributes: {
      'جنس پارچه': '۹۷٪ کتان گاباردین، ۳٪ الاستین',
      'تن‌خور (Fit)': 'تایلورد-رگولار',
      'مناسب فصل': 'چهارفصل',
    },
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'علی ناطقی',
    tag: 'خریدار تایید شده',
    rating: 5,
    text: 'کیفیت دوخت پالتو عالی بود. سایز کاملاً استاندارد و جنس پارچه فوق‌العاده سنگین و شیک است.',
    productSlug: 'luxury-wool-overcoat-black',
    initials: 'ع ن',
  },
  {
    id: 'rev-2',
    name: 'محمدرضا حسینی',
    tag: 'خریدار تایید شده',
    rating: 5,
    text: 'کاپشن ریسی رو خریدم، ارسال خیلی سریع بود و امکان تعویض سایز به موقع خیالم رو راحت کرد.',
    productSlug: 'racing-jacket-ivory',
    initials: 'م ح',
  },
  {
    id: 'rev-3',
    name: 'امیرحسین زارعی',
    tag: 'خریدار تایید شده',
    rating: 5,
    text: 'هودی و دورس VIP بسیار خوش‌دوخت و گرمه. بسته‌بندی خیلی شیک و در حد برندهای لوکس بین‌المللی.',
    productSlug: 'basic-cream-hoodie',
    initials: 'ا ز',
  },
];

export const TRUST_BENEFITS = [
  {
    id: 'shipping',
    icon: 'truck' as const,
    title: 'ارسال سریع و رایگان',
    description: 'ارسال فوری به سراسر ایران برای سفارش‌های بالای ۵ میلیون تومان',
  },
  {
    id: 'exchange',
    icon: 'refresh' as const,
    title: '۷ روز ضمانت تعویض',
    description: 'تعویض سایز و کالا تا ۷ روز بدون قید و شرط',
  },
  {
    id: 'payment',
    icon: 'shield' as const,
    title: 'پرداخت امن و مطمئن',
    description: 'درگاه زیبال و امکان پرداخت اقساطی با ترب‌پی و اسنپ‌پی',
  },
  {
    id: 'support',
    icon: 'headphones' as const,
    title: 'پشتیبانی ۲۴ ساعته',
    description: 'مشاوره سایزبندی و پشتیبانی آنلاین در تمام روزهای هفته',
  },
];

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: 1,
    name: 'پست پیشتاز ویژه (سراسر ایران)',
    description: 'بسته‌بندی مقاوم همراه با کد رهگیری پیامکی',
    eta: '۲ تا ۳ روز کاری',
    price_toman: 0,
    freeThreshold: 5000000,
  },
  {
    id: 2,
    name: 'تیپاکس اکسپرس',
    description: 'ارسال سریع درب منزل ویژه سراسر کشور',
    eta: '۱ تا ۲ روز کاری',
    price_toman: 165000,
  },
];

export const PAYMENT_GATEWAYS: PaymentGateway[] = [
  {
    code: 'zibal',
    name: 'درگاه اینترنتی زیبال',
    badge: 'پیشنهادی',
    description: 'پرداخت آنلاین با تمامی کارت‌های عضو شتاب',
  },
  {
    code: 'torobpay',
    name: 'پرداخت اقساطی ترب‌پی',
    badge: '۴ قسط بدون کارمزد',
    description: 'خرید امروز، پرداخت در ۴ قسط ماهانه بدون سود',
  },
  {
    code: 'snapp',
    name: 'سرویس اعتباری اسنپ‌پی',
    badge: 'اقساطی',
    description: 'پرداخت چهارمرحله‌ای با اعتبار اسنپ‌پی',
  },
  {
    code: 'card',
    name: 'کارت‌به‌کارت مستقیم',
    description: 'واریز مستقیم و بارگذاری تصویر رسید در صفحه سفارش',
  },
];

export const DEMO_ORDERS: DemoOrder[] = [
  {
    publicId: 'VIP-405912',
    date: '۱۴۰۵/۰۹/۲۴',
    status: 'shipped',
    statusLabel: 'تحویل به پست پیشتاز',
    total_toman: 7500000,
    trackingCode: '6984201753928412',
    gateway: 'درگاه زیبال',
    itemsCount: 1,
    city: 'تهران',
  },
  {
    publicId: 'VIP-405744',
    date: '۱۴۰۵/۰۸/۱۸',
    status: 'delivered',
    statusLabel: 'تحویل شده به مشتری',
    total_toman: 10000000,
    trackingCode: '6984201753110045',
    gateway: 'ترب‌پی اقساطی',
    itemsCount: 2,
    city: 'مشهد',
  },
];

export const COUPONS: Record<string, { percent: number; label: string }> = {
  VIP30: { percent: 30, label: 'تخفیف ۳۰٪ کمپین ویژه VIP' },
  VIP15: { percent: 15, label: 'تخفیف ۱۵٪ باشگاه مشتریان' },
  WELCOME10: { percent: 10, label: 'تخفیف ۱۰٪ اولین خرید' },
};

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isFeatured);
}

export function getBestSellers(): Product[] {
  return PRODUCTS.filter((p) => p.isBestSeller);
}

export function getSpecialOffers(): Product[] {
  return PRODUCTS.filter((p) => p.isSpecialOffer);
}
