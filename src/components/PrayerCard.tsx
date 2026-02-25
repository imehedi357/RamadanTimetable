/**
 * Individual prayer time card component.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '../theme/colors';
import { to12Hour } from '../utils/dateUtils';
import type { PrayerName } from '../store/appStore';

export interface PrayerCardProps {
  name: PrayerName;
  displayName: string;
  arabicName: string;
  time: string | null;
  isNext?: boolean;
  icon: string;
}

export function PrayerCard({
  name,
  displayName,
  arabicName,
  time,
  isNext,
  icon,
}: PrayerCardProps) {
  const formattedTime = time ? to12Hour(time) : '--:-- --';

  return (
    <View style={[styles.container, isNext && styles.nextContainer]}>
      {isNext && <View style={styles.nextIndicator} />}
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.displayName}>{displayName}</Text>
        <Text style={styles.arabicName}>{arabicName}</Text>
      </View>
      <View style={styles.timeContainer}>
        <Text style={[styles.time, isNext && styles.nextTime]}>{formattedTime}</Text>
        {isNext && <Text style={styles.nextLabel}>NEXT</Text>}
      </View>
    </View>
  );
}

export const PRAYER_CARD_DATA: Record<PrayerName, { arabicName: string; icon: string }> = {
  imsak: { arabicName: 'الإمساك', icon: '🌙' },
  fajr: { arabicName: 'الفجر', icon: '🌅' },
  dhuhr: { arabicName: 'الظهر', icon: '☀️' },
  asr: { arabicName: 'العصر', icon: '🌤' },
  maghrib: { arabicName: 'المغرب', icon: '🌇' },
  isha: { arabicName: 'العشاء', icon: '🌃' },
};

export const PRAYER_DISPLAY_NAMES: Record<PrayerName, string> = {
  imsak: 'Imsak (Seheri)',
  fajr: 'Fajr',
  dhuhr: 'Dhuhr',
  asr: 'Asr',
  maghrib: 'Maghrib (Iftar)',
  isha: 'Isha',
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 4,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  nextContainer: {
    borderColor: Colors.accent,
    backgroundColor: Colors.cardDark,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  nextIndicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: Colors.accent,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  textContainer: {
    flex: 1,
  },
  displayName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  arabicName: {
    fontFamily: Typography.arabic,
    fontSize: 14,
    color: Colors.textSub,
    marginTop: 1,
  },
  timeContainer: {
    alignItems: 'flex-end',
  },
  time: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  nextTime: {
    color: Colors.accent,
    fontSize: 18,
  },
  nextLabel: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: Colors.accent,
    marginTop: 2,
  },
});
