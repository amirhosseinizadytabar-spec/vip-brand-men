import type { Metadata } from 'next';
import { CatalogView } from '@/components/CatalogView';
import { CATEGORIES, PRODUCTS } from '@/data/mockData';

export const metadata: Metadata = {
  title: 'محصولات | فروشگاه VIP',
  description:
    'بررسی محصولات، قیمت و موجودی در فروشگاه پوشاک مردانه VIP — کاپشن، هودی، دورس، شلوار جین، شلوار اسلش و کفش.',
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; discount?: string; category?: string }>;
}) {
  const params = await searchParams;
  const matchedCat = params.category
    ? CATEGORIES.find(
        (c) => c.name === params.category || c.slug === params.category
      )
    : undefined;

  return (
    <CatalogView
      initialProducts={PRODUCTS}
      lockedCategorySlug={matchedCat?.slug}
      initialQuery={params.q || ''}
      initialOnlyDiscount={params.discount === '1'}
      pageTitle={matchedCat ? `کالکشن ${matchedCat.name} VIP` : 'محصولات پوشاک مردانه VIP'}
      pageSubtitle="تمامی محصولات کالکشن جدید با ضمانت اصالت، دوخت ممتاز و ۷ روز ضمانت تعویض سایز."
    />
  );
}
