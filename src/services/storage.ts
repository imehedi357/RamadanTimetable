/**
 * AsyncStorage helpers for user preferences.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  CALCULATION_METHOD: 'pref:calculation_method',
  NOTIFICATIONS_ENABLED: 'pref:notifications_enabled',
  NOTIFICATION_PREFS: 'pref:notification_prefs',
  USE_ARABIC_NUMERALS: 'pref:arabic_numerals',
  FIRST_LAUNCH: 'pref:first_launch',
} as const;

export interface NotificationPrefs {
  imsak: boolean;
  fajr: boolean;
  dhuhr: boolean;
  asr: boolean;
  maghrib: boolean;
  isha: boolean;
  playAdhan: boolean;
}

const DEFAULT_NOTIFICATION_PREFS: NotificationPrefs = {
  imsak: true,
  fajr: true,
  dhuhr: false,
  asr: false,
  maghrib: true,
  isha: false,
  playAdhan: true,
};

export async function getCalculationMethod(): Promise<number> {
  try {
    const val = await AsyncStorage.getItem(KEYS.CALCULATION_METHOD);
    return val ? parseInt(val, 10) : 1;
  } catch {
    return 1;
  }
}

export async function saveCalculationMethod(method: number): Promise<void> {
  await AsyncStorage.setItem(KEYS.CALCULATION_METHOD, method.toString());
}

export async function getNotificationsEnabled(): Promise<boolean> {
  try {
    const val = await AsyncStorage.getItem(KEYS.NOTIFICATIONS_ENABLED);
    return val !== 'false';
  } catch {
    return true;
  }
}

export async function saveNotificationsEnabled(enabled: boolean): Promise<void> {
  await AsyncStorage.setItem(KEYS.NOTIFICATIONS_ENABLED, enabled.toString());
}

export async function getNotificationPrefs(): Promise<NotificationPrefs> {
  try {
    const val = await AsyncStorage.getItem(KEYS.NOTIFICATION_PREFS);
    return val ? { ...DEFAULT_NOTIFICATION_PREFS, ...JSON.parse(val) } : DEFAULT_NOTIFICATION_PREFS;
  } catch {
    return DEFAULT_NOTIFICATION_PREFS;
  }
}

export async function saveNotificationPrefs(prefs: NotificationPrefs): Promise<void> {
  await AsyncStorage.setItem(KEYS.NOTIFICATION_PREFS, JSON.stringify(prefs));
}

export async function getUseArabicNumerals(): Promise<boolean> {
  try {
    const val = await AsyncStorage.getItem(KEYS.USE_ARABIC_NUMERALS);
    return val === 'true';
  } catch {
    return false;
  }
}

export async function saveUseArabicNumerals(use: boolean): Promise<void> {
  await AsyncStorage.setItem(KEYS.USE_ARABIC_NUMERALS, use.toString());
}

export async function isFirstLaunch(): Promise<boolean> {
  try {
    const val = await AsyncStorage.getItem(KEYS.FIRST_LAUNCH);
    return val === null;
  } catch {
    return true;
  }
}

export async function markFirstLaunchDone(): Promise<void> {
  await AsyncStorage.setItem(KEYS.FIRST_LAUNCH, 'done');
}
