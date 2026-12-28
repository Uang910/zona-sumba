import { parseIsoDate } from './date';

export type AvailabilityStatus = 'READY' | 'FULL';

/**
 * Deterministic availability status (READY vs FULL) based on departure date & package slug.
 * Updates dynamically whenever the traveler selects a different departure date.
 */
export function getTripAvailabilityStatus(
  dateIso: string,
  slug: string
): AvailabilityStatus {
  const dt = parseIsoDate(dateIso);
  if (!dt) return 'READY';

  const day = dt.getDate();
  const month = dt.getMonth() + 1;
  const dow = dt.getDay(); // 0 = Sun, 5 = Fri, 6 = Sat

  let slugHash = 0;
  for (let i = 0; i < slug.length; i++) {
    slugHash = (slugHash * 31 + slug.charCodeAt(i)) % 97;
  }

  const isWeekend = dow === 0 || dow === 5 || dow === 6;
  const cycle = (slugHash + day * 3 + month * 5) % (isWeekend ? 3 : 4);

  return cycle === 0 ? 'FULL' : 'READY';
}
