import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Vazirmatn } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { SearchModal } from '@/components/SearchModal';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { SmoothScroll } from '@/components/SmoothScroll';
import { SITE_CONFIG } from '@/data/mockData';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-playfair',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FBF9F6',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'VIP | پوشاک مردانه VIP',
    template: '%s | VIP پوشاک مردانه',
  },
  description:
    'ویترین پوشاک مردانه VIP — کاپشن، هودی، دورس، شلوار جین، شلوار اسلش و کفش با کیفیت ممتاز، پرداخت امن زیبال و ترب‌پی و ارسال سریع به سراسر ایران.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: SITE_CONFIG.url,
    siteName: 'VIP',
    title: 'VIP | پوشاک مردانه VIP',
    description: 'ویترین پوشاک مردانه VIP. کاپشن، هودی، دورس، شلوار و کفش را ببینید.',
    images: [
      {
        url: '/images/hero-desktop.webp',
        width: 1344,
        height: 756,
        alt: 'پوشاک مردانه VIP',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VIP | پوشاک مردانه VIP',
    description: 'ویترین پوشاک مردانه VIP.',
    images: ['/images/hero-desktop.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FBF9F6] text-[#1A1A1A] selection:bg-[#F26522] selection:text-white">
        <StoreProvider>
          <SmoothScroll />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
          <SearchModal />
        </StoreProvider>
      </body>
    </html>
  );
}
