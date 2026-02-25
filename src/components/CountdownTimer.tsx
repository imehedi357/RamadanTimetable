/**
 * Live countdown timer to next prayer.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '../theme/colors';
import { useCountdown } from '../hooks/useCountdown';

export function CountdownTimer() {
  const { displayTime, nextPrayer } = useCountdown();

  if (!nextPrayer) {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>All prayers done for today</Text>
        <Text style={styles.arabicPrayer}>جزاك الله خيراً</Text>
      </View>
    );
  }

  const [hours, minutes, seconds] = displayTime.split(':');

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Next: {nextPrayer.displayName}</Text>
      <View style={styles.timerRow}>
        <View style={styles.timeUnit}>
          <Text style={styles.digit}>{hours}</Text>
          <Text style={styles.unitLabel}>HRS</Text>
        </View>
        <Text style={styles.colon}>:</Text>
        <View style={styles.timeUnit}>
          <Text style={styles.digit}>{minutes}</Text>
          <Text style={styles.unitLabel}>MIN</Text>
        </View>
        <Text style={styles.colon}>:</Text>
        <View style={styles.timeUnit}>
          <Text style={styles.digit}>{seconds}</Text>
          <Text style={styles.unitLabel}>SEC</Text>
        </View>
      </View>
      <Text style={styles.arabicPrayer}>
        {nextPrayer.name === 'imsak' ? 'السحور' :
         nextPrayer.name === 'fajr' ? 'الفجر' :
         nextPrayer.name === 'dhuhr' ? 'الظهر' :
         nextPrayer.name === 'asr' ? 'العصر' :
         nextPrayer.name === 'maghrib' ? 'المغرب' : 'العشاء'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: Colors.cardDark,
    marginHorizontal: 16,
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: Colors.accent,
    marginVertical: 8,
  },
  label: {
    fontSize: 13,
    color: Colors.textSub,
    letterSpacing: 1,
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeUnit: {
    alignItems: 'center',
    minWidth: 64,
  },
  digit: {
    fontSize: 42,
    fontWeight: '200',
    color: Colors.accent,
    fontVariant: ['tabular-nums'],
    letterSpacing: 2,
  },
  unitLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    color: Colors.textSub,
    marginTop: 2,
  },
  colon: {
    fontSize: 36,
    color: Colors.accent,
    opacity: 0.5,
    marginBottom: 16,
    marginHorizontal: 4,
  },
  arabicPrayer: {
    fontFamily: Typography.arabic,
    fontSize: 20,
    color: Colors.accent,
    marginTop: 12,
    opacity: 0.8,
  },
});
