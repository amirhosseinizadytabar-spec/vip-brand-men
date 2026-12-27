import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATEGORIES, getCategoryBySlug, PRODUCTS, SITE_CONFIG } from '@/data/mockData';
import { CatalogView } from '@/components/CatalogView';

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: 'دسته‌بندی یافت نشد' };

  return {
    title: `خرید ${category.name} مردانه لوکس`,
    description: category.description,
    alternates: { canonical: `/category/${category.slug}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'خانه', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'فروشگاه', item: `${SITE_CONFIG.url}/catalog` },
      {
        '@type': 'ListItem',
        position: 3,
        name: category.name,
        item: `${SITE_CONFIG.url}/category/${category.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CatalogView
        initialProducts={PRODUCTS}
        lockedCategorySlug={category.slug}
        eyebrow={category.subtitle}
        pageTitle={`کالکشن ${category.name} مردانه`}
        pageSubtitle={category.description}
      />
    </>
  );
}
