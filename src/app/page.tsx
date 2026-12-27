import React from 'react';
import { Hero } from '@/components/Hero';
import { CategoryCarousel } from '@/components/CategoryCarousel';
import { Lookbook3DStage } from '@/components/Lookbook3DStage';
import { FeaturedCollection } from '@/components/FeaturedCollection';
import { PromoBanner } from '@/components/PromoBanner';
import { BestSellers } from '@/components/BestSellers';
import { SpecialOffers } from '@/components/SpecialOffers';
import { Reviews } from '@/components/Reviews';
import { TrustBar } from '@/components/TrustBar';
import { AmbientHalo } from '@/components/AmbientHalo';
import { PRODUCTS, SITE_CONFIG } from '@/data/mockData';

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ClothingStore',
        '@id': `${SITE_CONFIG.url}/#store`,
        name: SITE_CONFIG.persianName,
        alternateName: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        email: SITE_CONFIG.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'سبزوار',
          addressRegion: 'خراسان رضوی',
          addressCountry: 'IR',
        },
        priceRange: '$$$',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '684',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'خانه',
            item: SITE_CONFIG.url,
          },
        ],
      },
      ...PRODUCTS.slice(0, 7).map((product) => ({
        '@type': 'Product',
        name: product.title,
        sku: product.sku,
        image: `${SITE_CONFIG.url}${product.image}`,
        description: product.short_description,
        brand: {
          '@type': 'Brand',
          name: product.brand,
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: product.rating.toFixed(1),
          reviewCount: String(product.reviewsCount),
        },
        offers: {
          '@type': 'Offer',
          url: `${SITE_CONFIG.url}/product/${product.slug}`,
          priceCurrency: 'IRR',
          price: String(product.price_toman * 10),
          availability:
            product.stock > 0
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
        },
      })),
    ],
  };

  return (
    <div className="relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero />

      {/* Category Carousel with soft ambient orange halo on the right */}
      <div className="relative">
        <AmbientHalo position="right" top="top-4" size="md" />
        <div className="relative z-10">
          <CategoryCarousel />
        </div>
      </div>

      {/* Interactive 3D Lookbook Stage with soft centered ambient orange halo */}
      <div className="relative">
        <AmbientHalo position="center" top="top-16" size="lg" />
        <div className="relative z-10">
          <Lookbook3DStage />
        </div>
      </div>

      {/* Featured Collection with soft ambient orange halo on the left */}
      <div className="relative">
        <AmbientHalo position="left" top="top-10" size="md" />
        <div className="relative z-10">
          <FeaturedCollection />
        </div>
      </div>

      {/* Promo Banner positioned right above Best Sellers */}
      <div className="relative z-10">
        <PromoBanner />
      </div>

      {/* Best Sellers with soft ambient orange halo on the right */}
      <div className="relative">
        <AmbientHalo position="right" top="top-12" size="md" />
        <div className="relative z-10">
          <BestSellers />
        </div>
      </div>

      {/* Special Offers with subtle ambient orange halo on the left */}
      <div className="relative">
        <AmbientHalo position="left" top="top-14" size="sm" />
        <div className="relative z-10">
          <SpecialOffers />
        </div>
      </div>

      {/* Reviews & Trust Bar with soft centered ambient orange halo */}
      <div className="relative">
        <AmbientHalo position="center" top="top-12" size="md" />
        <div className="relative z-10">
          <Reviews />
          <TrustBar />
        </div>
      </div>
    </div>
  );
}
