import type { NextConfig } from 'next';

const backendUrl = process.env.LARAVEL_BACKEND_URL?.replace(/\/$/, '');

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    qualities: [75, 90, 95],
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'vipbrandmen.ir',
      },
      {
        protocol: 'https',
        hostname: 'trustseal.enamad.ir',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
      },
    ],
  },
  async rewrites() {
    // When LARAVEL_BACKEND_URL is configured (e.g. https://vipbrandmen.ir or http://127.0.0.1:18120),
    // proxy backend API & media endpoints transparently so the existing Ayandenama Laravel backend
    // continues handling sessions, cart, OTP auth, payments, and product media with zero changes.
    if (!backendUrl) {
      return [];
    }
    return [
      { source: '/api/:path*', destination: `${backendUrl}/api/:path*` },
      { source: '/media/:path*', destination: `${backendUrl}/media/:path*` },
      { source: '/apparel/:path*', destination: `${backendUrl}/apparel/:path*` },
      { source: '/checkout/quote', destination: `${backendUrl}/checkout/quote` },
      { source: '/account/otp', destination: `${backendUrl}/account/otp` },
      { source: '/account/verify', destination: `${backendUrl}/account/verify` },
      { source: '/payment/:path*', destination: `${backendUrl}/payment/:path*` },
    ];
  },
};

export default nextConfig;
