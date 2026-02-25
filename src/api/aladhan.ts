/**
 * Aladhan Prayer Times API client.
 * https://api.aladhan.com/v1
 */

const BASE_URL = 'https://api.aladhan.com/v1';

export interface PrayerTimings {
  Imsak: string;
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Sunset: string;
  Maghrib: string;
  Isha: string;
  Midnight: string;
}

export interface HijriDate {
  date: string;        // "DD-MM-YYYY"
  format: string;
  day: string;
  weekday: { en: string; ar: string };
  month: { number: number; en: string; ar: string };
  year: string;
  designation: { abbreviated: string; expanded: string };
}

export interface GregorianDate {
  date: string;
  format: string;
  day: string;
  weekday: { en: string };
  month: { number: number; en: string };
  year: string;
  designation: { abbreviated: string; expanded: string };
}

export interface DayTimings {
  timings: PrayerTimings;
  date: {
    readable: string;
    timestamp: string;
    gregorian: GregorianDate;
    hijri: HijriDate;
  };
  meta: {
    latitude: number;
    longitude: number;
    timezone: string;
    method: { id: number; name: string };
  };
}

/** Fetch prayer times for a full month */
export async function fetchMonthlyCalendar(
  year: number,
  month: number,
  latitude: number,
  longitude: number,
  method: number = 1,
): Promise<DayTimings[]> {
  const url = `${BASE_URL}/calendar/${year}/${month}?latitude=${latitude}&longitude=${longitude}&method=${method}`;
  const response = await fetch(url, {
    headers: { 'Accept': 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Aladhan API error: ${response.status} ${response.statusText}`);
  }
  const json = await response.json();
  if (json.code !== 200 || !json.data) {
    throw new Error(`Aladhan API returned error: ${json.status}`);
  }
  return json.data as DayTimings[];
}

/** Fetch prayer times for a single day */
export async function fetchDayTimings(
  date: string, // "DD-MM-YYYY"
  latitude: number,
  longitude: number,
  method: number = 1,
): Promise<DayTimings> {
  const url = `${BASE_URL}/timingsByCity?date=${date}&latitude=${latitude}&longitude=${longitude}&method=${method}`;
  const response = await fetch(url, {
    headers: { 'Accept': 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Aladhan API error: ${response.status}`);
  }
  const json = await response.json();
  if (json.code !== 200 || !json.data) {
    throw new Error(`Aladhan API returned error: ${json.status}`);
  }
  return json.data as DayTimings;
}

/** Convert Gregorian date to Hijri */
export async function fetchHijriDate(date: string): Promise<HijriDate> {
  const url = `${BASE_URL}/gToH?date=${date}`;
  const response = await fetch(url, {
    headers: { 'Accept': 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Hijri conversion error: ${response.status}`);
  }
  const json = await response.json();
  if (json.code !== 200) {
    throw new Error(`Hijri conversion failed: ${json.status}`);
  }
  return json.data.hijri as HijriDate;
}
