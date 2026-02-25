/**
 * Hook for fetching and caching prayer times.
 * Checks SQLite cache first; fetches from Aladhan API if missing.
 */

import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { fetchMonthlyCalendar } from '../api/aladhan';
import {
  getDb,
  upsertPrayerTime,
  getPrayerTimesForDates,
  getPrayerTime,
  makeLocationKey,
  type PrayerTimeRow,
} from '../db/schema';
import { formatDateForDb, getRamadan2026Dates, parseTimeToDate } from '../utils/dateUtils';
import { useAppStore, type NextPrayer, type PrayerName } from '../store/appStore';

const PRAYER_ORDER: Array<{ key: PrayerName; label: string }> = [
  { key: 'imsak', label: 'Seheri (Imsak)' },
  { key: 'fajr', label: 'Fajr' },
  { key: 'dhuhr', label: 'Dhuhr' },
  { key: 'asr', label: 'Asr' },
  { key: 'maghrib', label: 'Iftar (Maghrib)' },
  { key: 'isha', label: 'Isha' },
];

/** Compute next prayer from today's times */
export function computeNextPrayer(row: PrayerTimeRow): NextPrayer | null {
  const now = new Date();
  for (const { key, label } of PRAYER_ORDER) {
    const timeStr = row[key];
    if (!timeStr) continue;
    const prayerDate = parseTimeToDate(timeStr);
    if (prayerDate > now) {
      return {
        name: key,
        displayName: label,
        time: timeStr,
        msUntil: prayerDate.getTime() - now.getTime(),
      };
    }
  }
  return null;
}

export function useTodayPrayerTimes() {
  const { location, setTodayPrayerTimes, setNextPrayer } = useAppStore();

  const query = useQuery({
    queryKey: ['prayerTimes', 'today', location?.latitude, location?.longitude, location?.method],
    enabled: !!location,
    staleTime: 5 * 60 * 1000, // 5 min
    queryFn: async () => {
      if (!location) throw new Error('No location');
      const today = formatDateForDb(new Date());
      const locationKey = makeLocationKey(location.latitude, location.longitude, location.method);

      // Try cache first
      const cached = await getPrayerTime(locationKey, today);
      if (cached) {
        return cached;
      }

      // Fetch from API
      const now = new Date();
      const data = await fetchMonthlyCalendar(
        now.getFullYear(),
        now.getMonth() + 1,
        location.latitude,
        location.longitude,
        location.method,
      );

      const cachedAt = Date.now();
      await Promise.all(data.map((day) => {
        const gDate = formatDateForDb(new Date(day.date.gregorian.year + '-' + day.date.gregorian.month.number.toString().padStart(2,'0') + '-' + day.date.gregorian.day.padStart(2,'0')));
        const row: PrayerTimeRow = {
          location_key: locationKey,
          gregorian_date: gDate,
          imsak: day.timings.Imsak,
          fajr: day.timings.Fajr,
          sunrise: day.timings.Sunrise,
          dhuhr: day.timings.Dhuhr,
          asr: day.timings.Asr,
          sunset: day.timings.Sunset,
          maghrib: day.timings.Maghrib,
          isha: day.timings.Isha,
          hijri_date: day.date.hijri.date,
          hijri_day: day.date.hijri.day,
          hijri_month: day.date.hijri.month.en,
          hijri_year: day.date.hijri.year,
          cached_at: cachedAt,
        };
        return upsertPrayerTime(row);
      }));

      // Refetch from cache
      const fresh = await getPrayerTime(locationKey, today);
      return fresh;
    },
    retry: 2,
  });

  useEffect(() => {
    if (query.data) {
      setTodayPrayerTimes(query.data);
      setNextPrayer(computeNextPrayer(query.data));
    }
  }, [query.data, setTodayPrayerTimes, setNextPrayer]);

  return query;
}

export function useMonthPrayerTimes() {
  const { location, setMonthPrayerTimes } = useAppStore();

  const query = useQuery({
    queryKey: ['prayerTimes', 'ramadan2026', location?.latitude, location?.longitude, location?.method],
    enabled: !!location,
    staleTime: 60 * 60 * 1000, // 1 hour
    queryFn: async () => {
      if (!location) throw new Error('No location');
      const ramadanDates = getRamadan2026Dates();
      const locationKey = makeLocationKey(location.latitude, location.longitude, location.method);

      // Check cache completeness
      const cached = await getPrayerTimesForDates(locationKey, ramadanDates);
      if (cached.length === ramadanDates.length) {
        return cached;
      }

      // Fetch Feb & Mar 2026
      const cachedAt = Date.now();
      const [feb, mar] = await Promise.all([
        fetchMonthlyCalendar(2026, 2, location.latitude, location.longitude, location.method),
        fetchMonthlyCalendar(2026, 3, location.latitude, location.longitude, location.method),
      ]);

      const all = [...feb, ...mar];
      await Promise.all(all.map((day) => {
        const gDate = formatDateForDb(new Date(day.date.gregorian.year + '-' + day.date.gregorian.month.number.toString().padStart(2,'0') + '-' + day.date.gregorian.day.padStart(2,'0')));
        if (!ramadanDates.includes(gDate)) return Promise.resolve();
        const row: PrayerTimeRow = {
          location_key: locationKey,
          gregorian_date: gDate,
          imsak: day.timings.Imsak,
          fajr: day.timings.Fajr,
          sunrise: day.timings.Sunrise,
          dhuhr: day.timings.Dhuhr,
          asr: day.timings.Asr,
          sunset: day.timings.Sunset,
          maghrib: day.timings.Maghrib,
          isha: day.timings.Isha,
          hijri_date: day.date.hijri.date,
          hijri_day: day.date.hijri.day,
          hijri_month: day.date.hijri.month.en,
          hijri_year: day.date.hijri.year,
          cached_at: cachedAt,
        };
        return upsertPrayerTime(row);
      }));

      return getPrayerTimesForDates(locationKey, ramadanDates);
    },
    retry: 2,
  });

  useEffect(() => {
    if (query.data) {
      setMonthPrayerTimes(query.data);
    }
  }, [query.data, setMonthPrayerTimes]);

  return query;
}
