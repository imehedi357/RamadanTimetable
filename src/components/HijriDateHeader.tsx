/**
 * Displays Hijri and Gregorian date with Arabic calligraphy style.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '../theme/colors';
import { HIJRI_MONTHS_AR, HIJRI_MONTHS_EN } from '../utils/dateUtils';
import { useAppStore } from '../store/appStore';

export function HijriDateHeader() {
  const todayPrayerTimes = useAppStore((s) => s.todayPrayerTimes);

  const today = new Date();
  const gregorianStr = today.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  let hijriStr = 'Ramadan 1447 AH';
  let hijriArabic = 'رمضان ١٤٤٧';

  if (todayPrayerTimes?.hijri_day && todayPrayerTimes?.hijri_month && todayPrayerTimes?.hijri_year) {
    const { hijri_day, hijri_month, hijri_year } = todayPrayerTimes;
    hijriStr = `${hijri_day} ${hijri_month} ${hijri_year} AH`;
    // Map month name to Arabic
    const monthIndex = HIJRI_MONTHS_EN.findIndex(
      (m) => m.toLowerCase() === hijri_month?.toLowerCase(),
    );
    const arabicMonth = monthIndex >= 0 ? HIJRI_MONTHS_AR[monthIndex] : hijri_month;
    hijriArabic = `${hijri_day} ${arabicMonth} ${hijri_year}`;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.arabicDate}>{hijriArabic}</Text>
      <Text style={styles.hijriDate}>{hijriStr}</Text>
      <View style={styles.divider} />
      <Text style={styles.gregorianDate}>{gregorianStr}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  arabicDate: {
    fontFamily: Typography.arabic,
    fontSize: 28,
    color: Colors.accent,
    textAlign: 'center',
    letterSpacing: 1,
  },
  hijriDate: {
    fontFamily: Typography.decorative,
    fontSize: 14,
    color: Colors.accent,
    textAlign: 'center',
    marginTop: 2,
    opacity: 0.9,
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: Colors.accent,
    opacity: 0.3,
    marginVertical: 8,
  },
  gregorianDate: {
    fontSize: 13,
    color: Colors.textSub,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
