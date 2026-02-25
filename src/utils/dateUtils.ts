/**
 * Date utility helpers for Ramadan Timetable.
 * Handles Hijri / Gregorian conversions and time formatting.
 */

export type TimeString = string; // "HH:MM" 24h format

/** Format a Date to "DD-MM-YYYY" for Aladhan API */
export function formatDateForApi(date: Date): string {
  const d = date.getDate().toString().padStart(2, '0');
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const y = date.getFullYear();
  return `${d}-${m}-${y}`;
}

/** Format a Date to "YYYY-MM-DD" for SQLite storage */
export function formatDateForDb(date: Date): string {
  const d = date.getDate().toString().padStart(2, '0');
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const y = date.getFullYear();
  return `${y}-${m}-${d}`;
}

/** Parse "HH:MM" or "HH:MM (TZ)" to today's Date object */
export function parseTimeToDate(timeStr: string, baseDate?: Date): Date {
  const base = baseDate ?? new Date();
  // Strip timezone suffix like "(+03)"
  const clean = timeStr.replace(/\s*\(.*\)$/, '').trim();
  const [hourStr, minuteStr] = clean.split(':');
  const result = new Date(base);
  result.setHours(parseInt(hourStr, 10), parseInt(minuteStr, 10), 0, 0);
  return result;
}

/** Format milliseconds remaining as "HH:MM:SS" */
export function formatCountdown(ms: number): string {
  if (ms <= 0) return '00:00:00';
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((v) => v.toString().padStart(2, '0')).join(':');
}

/** Convert 24h "HH:MM" to 12h "HH:MM AM/PM" */
export function to12Hour(time: string): string {
  const clean = time.replace(/\s*\(.*\)$/, '').trim();
  const [hourStr, minuteStr] = clean.split(':');
  const hour = parseInt(hourStr, 10);
  const minute = minuteStr;
  const period = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 || 12;
  return `${h12}:${minute} ${period}`;
}

/** Get array of YYYY-MM-DD strings for the full Ramadan 2026 month */
export function getRamadan2026Dates(): string[] {
  // Ramadan 1447 AH ≈ Feb 18 – Mar 19, 2026
  const dates: string[] = [];
  const start = new Date(2026, 1, 18); // Feb 18
  for (let i = 0; i < 30; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    dates.push(formatDateForDb(d));
  }
  return dates;
}

/** Check if a date string (YYYY-MM-DD) is today */
export function isToday(dateStr: string): boolean {
  return dateStr === formatDateForDb(new Date());
}

/** Arabic day names */
export const ARABIC_DAYS = [
  'الأحد', // Sunday
  'الاثنين', // Monday
  'الثلاثاء', // Tuesday
  'الأربعاء', // Wednesday
  'الخميس', // Thursday
  'الجمعة', // Friday
  'السبت', // Saturday
];

/** Arabic month names (Gregorian) */
export const ARABIC_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
];

/** Hijri month names in Arabic */
export const HIJRI_MONTHS_AR = [
  'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني',
  'جمادى الأولى', 'جمادى الثانية', 'رجب', 'شعبان',
  'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة',
];

/** Hijri month names in English */
export const HIJRI_MONTHS_EN = [
  'Muharram', 'Safar', "Rabi' al-Awwal", "Rabi' al-Thani",
  'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', "Sha'ban",
  'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah',
];
