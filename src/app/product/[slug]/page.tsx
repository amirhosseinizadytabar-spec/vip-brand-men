import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductBySlug, PRODUCTS, SITE_CONFIG } from '@/data/mockData';
import { ProductDetailClient } from '@/components/ProductDetailClient';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'محصول یافت نشد' };

  return {
    title: product.title,
    description: product.short_description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.title} | پوشاک مردانه VIP`,
      description: product.short_description,
      images: [{ url: product.image, alt: product.title }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: product.title,
        sku: product.sku,
        image: product.gallery.map((img) => `${SITE_CONFIG.url}${img}`),
        description: product.description,
        brand: { '@type': 'Brand', name: product.brand },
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
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'خانه', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'فروشگاه', item: `${SITE_CONFIG.url}/catalog` },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.category,
            item: `${SITE_CONFIG.url}/category/${product.categorySlug}`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: product.title,
            item: `${SITE_CONFIG.url}/product/${product.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient product={product} relatedProducts={related} />
    </>
  );
}
