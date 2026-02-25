/**
 * Notification scheduling service for prayer times.
 * Uses expo-notifications + expo-task-manager.
 * Gracefully degrades in Expo Go (SDK 53+ removed remote notifications from Go).
 */

import * as Notifications from 'expo-notifications';
import * as TaskManager from 'expo-task-manager';
import { Platform } from 'react-native';
import { parseTimeToDate } from '../utils/dateUtils';
import type { PrayerTimeRow } from '../db/schema';
import { getNotificationPrefs, getNotificationsEnabled } from './storage';

const DAILY_RESCHEDULE_TASK = 'DAILY_PRAYER_RESCHEDULE';

// Check if notifications are actually available (not available in Expo Go SDK 53+)
function isNotificationsAvailable(): boolean {
  try {
    return typeof Notifications.scheduleNotificationAsync === 'function';
  } catch {
    return false;
  }
}

// Configure how notifications appear when app is in foreground
try {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
} catch {
  // Expo Go — silently skip
}

export interface PrayerNotificationData {
  prayer: string;
  time: string;
}

const PRAYER_DISPLAY_NAMES: Record<string, string> = {
  imsak: 'Seheri (Imsak)',
  fajr: 'Fajr',
  dhuhr: 'Dhuhr',
  asr: 'Asr',
  maghrib: 'Iftar (Maghrib)',
  isha: 'Isha',
};

const PRAYER_ARABIC_NAMES: Record<string, string> = {
  imsak: 'السحور',
  fajr: 'الفجر',
  dhuhr: 'الظهر',
  asr: 'العصر',
  maghrib: 'المغرب',
  isha: 'العشاء',
};

/** Request notification permissions */
export async function requestNotificationPermissions(): Promise<boolean> {
  if (!isNotificationsAvailable()) return false;
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('prayer_times', {
        name: 'Prayer Times',
        importance: Notifications.AndroidImportance.HIGH,
        sound: 'adhan.mp3',
        vibrationPattern: [0, 250, 250, 250],
      });
    }
    const { status } = await Notifications.requestPermissionsAsync({
      ios: { allowAlert: true, allowSound: true, allowBadge: false },
    });
    return status === 'granted';
  } catch {
    return false;
  }
}

/** Cancel all scheduled prayer notifications */
export async function cancelAllPrayerNotifications(): Promise<void> {
  if (!isNotificationsAvailable()) return;
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch {
    // Expo Go — ignore
  }
}

/** Schedule notifications for the given prayer time rows */
export async function schedulePrayerNotifications(
  rows: PrayerTimeRow[],
): Promise<void> {
  if (!isNotificationsAvailable()) return;

  const enabled = await getNotificationsEnabled();
  if (!enabled) return;

  const prefs = await getNotificationPrefs();

  try {
    await cancelAllPrayerNotifications();
  } catch {
    return;
  }

  const now = new Date();

  for (const row of rows) {
    const baseDate = new Date(row.gregorian_date);

    const prayersToSchedule: Array<{ key: string; time: string | null }> = [
      { key: 'imsak', time: row.imsak },
      { key: 'fajr', time: row.fajr },
      { key: 'dhuhr', time: row.dhuhr },
      { key: 'asr', time: row.asr },
      { key: 'maghrib', time: row.maghrib },
      { key: 'isha', time: row.isha },
    ];

    for (const { key, time } of prayersToSchedule) {
      if (!time || !prefs[key as keyof typeof prefs]) continue;

      const triggerDate = parseTimeToDate(time, baseDate);
      if (triggerDate <= now) continue;

      const displayName = PRAYER_DISPLAY_NAMES[key];
      const arabicName = PRAYER_ARABIC_NAMES[key];

      try {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: `${displayName} — ${arabicName}`,
            body: `It's time for ${displayName} at ${time}`,
            sound: prefs.playAdhan ? 'adhan.mp3' : undefined,
            data: { prayer: key, time } satisfies PrayerNotificationData,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: triggerDate,
          },
        });
      } catch (err) {
        console.warn(`Failed to schedule ${key} notification:`, err);
      }
    }
  }
}

/** Register the background daily reschedule task */
export function defineRescheduleTask(
  onReschedule: () => Promise<void>,
): void {
  try {
    TaskManager.defineTask(DAILY_RESCHEDULE_TASK, async () => {
      try {
        await onReschedule();
      } catch (err) {
        console.error('Background reschedule failed:', err);
      }
    });
  } catch {
    // Expo Go — ignore
  }
}
