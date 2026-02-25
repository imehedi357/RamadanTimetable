/**
 * Prominent banner showing Seheri (Imsak) and Iftar (Maghrib) times.
 * These are the most important times during Ramadan.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography } from '../theme/colors';
import { to12Hour } from '../utils/dateUtils';
import { useAppStore } from '../store/appStore';

export function SeheriIftarBanner() {
  const todayPrayerTimes = useAppStore((s) => s.todayPrayerTimes);

  const imsakTime = todayPrayerTimes?.imsak
    ? to12Hour(todayPrayerTimes.imsak)
    : '--:-- --';
  const iftarTime = todayPrayerTimes?.maghrib
    ? to12Hour(todayPrayerTimes.maghrib)
    : '--:-- --';

  return (
    <View style={styles.container}>
      {/* Seheri side */}
      <View style={[styles.card, styles.seheriCard]}>
        <Text style={styles.labelArabic}>السحور</Text>
        <Text style={styles.label}>SEHERI</Text>
        <Text style={styles.sublabel}>Imsak</Text>
        <Text style={[styles.time, styles.seheriTime]}>{imsakTime}</Text>
        <Text style={styles.description}>Stop eating before</Text>
      </View>

      {/* Divider */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Ionicons name="moon" size={14} color={Colors.accent} style={styles.dividerIcon} />
        <View style={styles.dividerLine} />
      </View>

      {/* Iftar side */}
      <View style={[styles.card, styles.iftarCard]}>
        <Text style={styles.labelArabic}>الإفطار</Text>
        <Text style={styles.label}>IFTAR</Text>
        <Text style={styles.sublabel}>Maghrib</Text>
        <Text style={[styles.time, styles.iftarTime]}>{iftarTime}</Text>
        <Text style={styles.description}>Break fast at</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  card: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 12,
  },
  seheriCard: {
    backgroundColor: Colors.seheriDim,
  },
  iftarCard: {
    backgroundColor: Colors.iftarDim,
  },
  labelArabic: {
    fontFamily: Typography.arabic,
    fontSize: 18,
    color: Colors.accent,
    textAlign: 'center',
    marginBottom: 2,
  },
  label: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    color: Colors.textSub,
    textAlign: 'center',
  },
  sublabel: {
    fontSize: 11,
    color: Colors.textSub,
    textAlign: 'center',
    marginTop: 2,
    opacity: 0.7,
  },
  time: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 4,
  },
  seheriTime: {
    color: Colors.seheri,
  },
  iftarTime: {
    color: Colors.iftar,
  },
  description: {
    fontSize: 11,
    color: Colors.textSub,
    textAlign: 'center',
    opacity: 0.7,
  },
  divider: {
    width: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.border,
    paddingVertical: 20,
  },
  dividerLine: {
    flex: 1,
    width: 1,
    backgroundColor: Colors.accent,
    opacity: 0.2,
  },
  dividerIcon: {
    marginVertical: 8,
  },
});
