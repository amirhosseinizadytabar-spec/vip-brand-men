import type { Metadata } from 'next';
import { CartCheckoutView } from '@/components/CartCheckoutView';

export const metadata: Metadata = {
  title: 'تسویه حساب و ثبت سفارش',
  description: 'تکمیل نشانی، انتخاب روش ارسال و پرداخت امن آنلاین یا اقساطی در پوشاک مردانه VIP.',
};

export default function CheckoutPage() {
  return <CartCheckoutView mode="checkout" />;
}
