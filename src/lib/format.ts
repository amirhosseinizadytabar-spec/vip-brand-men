const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export function formatNumberFa(value: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(value));
  return toPersianDigits(formatted);
}

export function formatToman(value: number): string {
  return `${formatNumberFa(value)} تومان`;
}

export function calcDiscountPercent(originalPrice: number, salePrice: number): number {
  if (!originalPrice || originalPrice <= salePrice) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}

export function padTwoFa(value: number): string {
  return toPersianDigits(String(Math.max(0, Math.floor(value))).padStart(2, '0'));
}
