import { formatCurrency, type Language } from './currency';
import { formatReadableDate } from './date';

export const WHATSAPP_NUMBER = '6281236636163';

export interface WhatsAppBookingOptions {
  lang: Language;
  packageName?: string;
  serviceType?: string;
  duration?: string;
  guests?: number;
  childrenCount?: number;
  pickupLocation?: string;
  preferredDate?: string;
  startDate?: string;
  endDate?: string;
  addons?: string[];
  priceIdr?: number;
  customMessage?: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildPackageBookingUrl(opts: WhatsAppBookingOptions): string {
  const {
    lang,
    packageName,
    serviceType,
    duration,
    guests,
    childrenCount,
    pickupLocation,
    preferredDate,
    startDate,
    endDate,
    addons,
    priceIdr,
    customMessage,
  } = opts;

  if (customMessage && customMessage.trim()) {
    return buildWhatsAppUrl(customMessage.trim());
  }

  const priceText = typeof priceIdr === 'number' ? formatCurrency(priceIdr, lang) : '';

  if (lang === 'en') {
    const lines = [
      'Hello Zona Sumba Team! 👋',
      packageName
        ? `I would like to book / inquire about: *${packageName}*`
        : 'I would like to plan a trip to Sumba Island.',
    ];
    if (serviceType) lines.push(`• Trip Style / Service: ${serviceType}`);
    if (startDate) lines.push(`• Start Date: ${formatReadableDate(startDate, 'en')}`);
    if (endDate) lines.push(`• End Date: ${formatReadableDate(endDate, 'en')}`);
    if (!startDate && preferredDate) lines.push(`• Preferred Date: ${preferredDate}`);
    if (duration) lines.push(`• Duration: ${duration}`);
    if (guests) {
      const paxLabel =
        childrenCount && childrenCount > 0
          ? `${guests} Adult(s), ${childrenCount} Child(ren)`
          : `${guests} person(s)`;
      lines.push(`• Travelers: ${paxLabel}`);
    }
    if (pickupLocation) lines.push(`• Pickup Location: ${pickupLocation}`);
    if (addons && addons.length > 0) lines.push(`• Optional Add-ons: ${addons.join(', ')}`);
    if (priceText) lines.push(`• Estimated Total Cost: ${priceText} (estimate)`);
    lines.push('', 'Could you please confirm availability and final details? Thank you!');
    return buildWhatsAppUrl(lines.join('\n'));
  }

  const lines = [
    'Halo Tim Zona Sumba! 👋',
    packageName
      ? `Saya tertarik untuk booking / konsultasi: *${packageName}*`
      : 'Saya ingin merencanakan perjalanan wisata ke Pulau Sumba.',
  ];
  if (serviceType) lines.push(`• Jenis Layanan / Trip: ${serviceType}`);
  if (startDate) lines.push(`• Tanggal Berangkat: ${formatReadableDate(startDate, 'id')}`);
  if (endDate) lines.push(`• Tanggal Pulang: ${formatReadableDate(endDate, 'id')}`);
  if (!startDate && preferredDate) lines.push(`• Perkiraan Tanggal: ${preferredDate}`);
  if (duration) lines.push(`• Durasi Trip: ${duration}`);
  if (guests) {
    const paxLabel =
      childrenCount && childrenCount > 0
        ? `${guests} Dewasa, ${childrenCount} Anak (<12th)`
        : `${guests} orang`;
    lines.push(`• Jumlah Peserta: ${paxLabel}`);
  }
  if (pickupLocation) lines.push(`• Titik Penjemputan: ${pickupLocation}`);
  if (addons && addons.length > 0) lines.push(`• Opsi Tambahan: ${addons.join(', ')}`);
  if (priceText) lines.push(`• Estimasi Total Biaya: ${priceText} (estimasi)`);
  lines.push('', 'Mohon konfirmasi ketersediaan jadwal dan rincian finalnya ya. Terima kasih!');
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildSavedListWhatsAppUrl(
  items: { title: string; priceIdr: number; duration: string }[],
  lang: Language
): string {
  const totalIdr = items.reduce((sum, item) => sum + item.priceIdr, 0);
  if (lang === 'en') {
    const list = items
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.title} (${item.duration}) — ${formatCurrency(item.priceIdr, 'en')}`
      )
      .join('\n');
    const msg = [
      'Hello Zona Sumba Team! 👋',
      'Here is my saved Sumba trip wishlist:',
      '',
      list,
      '',
      `Estimated total: ${formatCurrency(totalIdr, 'en')}`,
      'Can we customize this itinerary together?',
    ].join('\n');
    return buildWhatsAppUrl(msg);
  }

  const list = items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.title} (${item.duration}) — ${formatCurrency(item.priceIdr, 'id')}`
    )
    .join('\n');
  const msg = [
    'Halo Tim Zona Sumba! 👋',
    'Berikut daftar paket & jasa Sumba yang sudah saya simpan di Zona Sumba:',
    '',
    list,
    '',
    `Estimasi total: ${formatCurrency(totalIdr, 'id')}`,
    'Boleh bantu buatkan penawaran & jadwal terbaiknya?',
  ].join('\n');
  return buildWhatsAppUrl(msg);
}

export function buildComparisonWhatsAppUrl(
  items: { title: string; priceIdr: number; duration: string }[],
  lang: Language
): string {
  if (lang === 'en') {
    const list = items
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.title} (${item.duration}) — ${formatCurrency(item.priceIdr, 'en')}`
      )
      .join('\n');
    const msg = [
      'Hello Zona Sumba Team! 👋',
      'I am comparing these Sumba packages and would love your recommendation:',
      '',
      list,
      '',
      'Which option fits best for my travel dates and budget?',
    ].join('\n');
    return buildWhatsAppUrl(msg);
  }

  const list = items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.title} (${item.duration}) — ${formatCurrency(item.priceIdr, 'id')}`
    )
    .join('\n');
  const msg = [
    'Halo Tim Zona Sumba! 👋',
    'Saya sedang membandingkan beberapa paket Sumba berikut dan butuh saran terbaik:',
    '',
    list,
    '',
    'Paket mana yang paling cocok untuk jadwal & kebutuhan perjalanan saya?',
  ].join('\n');
  return buildWhatsAppUrl(msg);
}
