import type { Metadata } from 'next';
import { CartCheckoutView } from '@/components/CartCheckoutView';

export const metadata: Metadata = {
  title: 'سبد خرید',
  description: 'مشاهده و مدیریت اقلام سبد خرید شما در فروشگاه پوشاک مردانه VIP.',
};

export default function CartPage() {
  return <CartCheckoutView mode="cart" />;
}
