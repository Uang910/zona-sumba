import type { Language } from './currency';

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseIsoDate(iso: string): Date | null {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) {
    return null;
  }
  return dt;
}

export function getTodayLocal(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function diffDaysInclusive(startIso: string, endIso: string): { days: number; nights: number } {
  const start = parseIsoDate(startIso);
  const end = parseIsoDate(endIso);
  if (!start || !end) return { days: 1, nights: 0 };
  const msPerDay = 24 * 60 * 60 * 1000;
  const diff = Math.round((end.getTime() - start.getTime()) / msPerDay);
  const days = Math.max(1, diff + 1);
  return { days, nights: Math.max(0, days - 1) };
}

export function isBeforeDate(aIso: string, bIso: string): boolean {
  return aIso < bIso;
}

const MONTHS_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const MONTHS_LONG_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const MONTHS_LONG_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function formatReadableDate(iso: string, lang: Language): string {
  const dt = parseIsoDate(iso);
  if (!dt) return '-';
  const monthNames = lang === 'id' ? MONTHS_ID : MONTHS_EN;
  return `${dt.getDate()} ${monthNames[dt.getMonth()]} ${dt.getFullYear()}`;
}

export function formatMonthYear(year: number, monthIndex: number, lang: Language): string {
  const names = lang === 'id' ? MONTHS_LONG_ID : MONTHS_LONG_EN;
  return `${names[monthIndex]} ${year}`;
}

export function formatTripDuration(days: number, nights: number, lang: Language): string {
  if (days <= 1) {
    return lang === 'id' ? '1 Hari' : '1 Day';
  }
  return lang === 'id'
    ? `${days} Hari ${nights} Malam`
    : `${days} Days ${nights} Nights`;
}
