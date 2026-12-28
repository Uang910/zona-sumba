export type Language = 'id' | 'en';

export const USD_EXCHANGE_RATE = 15500;

export function idrToUsd(amountIdr: number): number {
  return Math.max(1, Math.round(amountIdr / USD_EXCHANGE_RATE));
}

export function formatNumberWithDots(num: number): string {
  return Math.round(num)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatCurrency(amountIdr: number, lang: Language): string {
  if (lang === 'en') {
    const usd = idrToUsd(amountIdr);
    return `$${usd.toLocaleString('en-US')}`;
  }
  return `Rp ${formatNumberWithDots(amountIdr)}`;
}
