/**
 * Zustand global state store for Ramadan Timetable.
 */

import { create } from 'zustand';
import type { PrayerTimeRow } from '../db/schema';
import type { LocationInfo } from '../api/nominatim';

export type PrayerName = 'imsak' | 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface NextPrayer {
  name: PrayerName;
  displayName: string;
  time: string;
  msUntil: number;
}

export interface AppLocation extends LocationInfo {
  method: number;
}

interface AppState {
  // Location
  location: AppLocation | null;
  locationLoading: boolean;
  locationError: string | null;

  // Today's prayer times
  todayPrayerTimes: PrayerTimeRow | null;
  nextPrayer: NextPrayer | null;

  // Calendar month prayer times
  monthPrayerTimes: PrayerTimeRow[];

  // UI preferences
  calculationMethod: number;
  notificationsEnabled: boolean;
  useArabicNumerals: boolean;

  // Actions
  setLocation: (location: AppLocation | null) => void;
  setLocationLoading: (loading: boolean) => void;
  setLocationError: (error: string | null) => void;
  setTodayPrayerTimes: (times: PrayerTimeRow | null) => void;
  setNextPrayer: (next: NextPrayer | null) => void;
  setMonthPrayerTimes: (times: PrayerTimeRow[]) => void;
  setCalculationMethod: (method: number) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setUseArabicNumerals: (use: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  location: null,
  locationLoading: false,
  locationError: null,
  todayPrayerTimes: null,
  nextPrayer: null,
  monthPrayerTimes: [],
  calculationMethod: 1,
  notificationsEnabled: true,
  useArabicNumerals: false,

  setLocation: (location) => set({ location }),
  setLocationLoading: (locationLoading) => set({ locationLoading }),
  setLocationError: (locationError) => set({ locationError }),
  setTodayPrayerTimes: (todayPrayerTimes) => set({ todayPrayerTimes }),
  setNextPrayer: (nextPrayer) => set({ nextPrayer }),
  setMonthPrayerTimes: (monthPrayerTimes) => set({ monthPrayerTimes }),
  setCalculationMethod: (calculationMethod) => set({ calculationMethod }),
  setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
  setUseArabicNumerals: (useArabicNumerals) => set({ useArabicNumerals }),
}));

// Selector helpers
export const selectLocation = (s: AppState) => s.location;
export const selectTodayTimes = (s: AppState) => s.todayPrayerTimes;
export const selectNextPrayer = (s: AppState) => s.nextPrayer;
export const selectMonthTimes = (s: AppState) => s.monthPrayerTimes;
export const selectMethod = (s: AppState) => s.calculationMethod;
