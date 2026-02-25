/**
 * Calendar screen — full Ramadan 2026 month view.
 */

import React, { useCallback } from 'react';
import {
  FlatList,
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LocationPicker } from '../../src/components/LocationPicker';
import { IslamicPattern } from '../../src/components/IslamicPattern';
import { useMonthPrayerTimes } from '../../src/hooks/usePrayerTimes';
import { useAppStore } from '../../src/store/appStore';
import { Colors, Typography } from '../../src/theme/colors';
import { isToday, to12Hour } from '../../src/utils/dateUtils';
import type { PrayerTimeRow } from '../../src/db/schema';

const COLUMNS = ['Day', 'Seheri', 'Fajr', 'Dhuhr', 'Asr', 'Iftar', 'Isha'];

export default function CalendarScreen() {
  const tabBarHeight = useBottomTabBarHeight();
  const [locationPickerOpen, setLocationPickerOpen] = React.useState(false);
  const location = useAppStore((s) => s.location);
  const { data: monthData, isLoading, refetch, isRefetching } = useMonthPrayerTimes();

  const renderRow = useCallback(({ item, index }: { item: PrayerTimeRow; index: number }) => {
    const today = isToday(item.gregorian_date);
    const dayNum = index + 1;
    const dateShort = item.gregorian_date.slice(5); // MM-DD

    return (
      <View style={[styles.row, today && styles.todayRow, index % 2 === 0 && styles.evenRow]}>
        <View style={styles.dayCell}>
          <Text style={[styles.dayNum, today && styles.todayText]}>{dayNum}</Text>
          <Text style={[styles.dateShort, today && styles.todayText]}>{dateShort}</Text>
          {item.hijri_day && (
            <Text style={styles.hijriDay}>{item.hijri_day}</Text>
          )}
          {today && <View style={styles.todayDot} />}
        </View>
        <TimeCell time={item.imsak} isToday={today} color={Colors.seheri} />
        <TimeCell time={item.fajr} isToday={today} />
        <TimeCell time={item.dhuhr} isToday={today} />
        <TimeCell time={item.asr} isToday={today} />
        <TimeCell time={item.maghrib} isToday={today} color={Colors.iftar} />
        <TimeCell time={item.isha} isToday={today} />
      </View>
    );
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <IslamicPattern opacity={0.05} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>رمضان ١٤٤٧</Text>
          <Text style={styles.headerSubtitle}>Ramadan 2026 — Full Calendar</Text>
        </View>
        <TouchableOpacity
          style={styles.locationBtn}
          onPress={() => setLocationPickerOpen(true)}
        >
          <Ionicons name="location-outline" size={12} color={Colors.accent} />
          <Text style={styles.locationBtnText}>{location?.city ?? 'Set location'}</Text>
        </TouchableOpacity>
      </View>

      {/* Column headers */}
      <View style={styles.columnHeader}>
        {COLUMNS.map((col) => (
          <Text key={col} style={styles.columnLabel} numberOfLines={1}>
            {col}
          </Text>
        ))}
      </View>

      {/* Loading state */}
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={Colors.accent} size="large" />
          <Text style={styles.loadingText}>Loading Ramadan calendar…</Text>
        </View>
      )}

      {/* No location */}
      {!location && !isLoading && (
        <TouchableOpacity
          style={styles.setupCard}
          onPress={() => setLocationPickerOpen(true)}
        >
          <Ionicons name="calendar-outline" size={48} color={Colors.accent} />
          <Text style={styles.setupTitle}>Set Your Location</Text>
          <Text style={styles.setupSubtitle}>
            Required to display prayer times for all 30 days of Ramadan.
          </Text>
        </TouchableOpacity>
      )}

      {/* Calendar list */}
      {monthData && (
        <FlatList
          data={monthData}
          keyExtractor={(item) => item.gregorian_date}
          renderItem={renderRow}
          onRefresh={refetch}
          refreshing={isRefetching}
          initialNumToRender={15}
          maxToRenderPerBatch={10}
          windowSize={10}
          style={styles.list}
          contentContainerStyle={{ paddingBottom: tabBarHeight }}
        />
      )}

      <LocationPicker
        visible={locationPickerOpen}
        onClose={() => setLocationPickerOpen(false)}
      />
    </SafeAreaView>
  );
}

function TimeCell({
  time,
  isToday,
  color,
}: {
  time: string | null;
  isToday: boolean;
  color?: string;
}) {
  const formatted = time ? to12Hour(time) : '--';
  const [hm, period] = formatted.split(' ');
  return (
    <View style={styles.timeCell}>
      <Text
        style={[
          styles.timeText,
          isToday && styles.todayTimeText,
          color ? { color } : {},
        ]}
        numberOfLines={1}
      >
        {hm}
      </Text>
      {period && (
        <Text style={[styles.periodText, isToday && styles.todayPeriodText]}>
          {period}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  headerTitle: {
    fontFamily: Typography.arabic,
    fontSize: 24,
    color: Colors.accent,
  },
  headerSubtitle: {
    fontSize: 11,
    color: Colors.textSub,
    marginTop: 2,
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.card,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  locationBtnText: {
    fontSize: 11,
    color: Colors.textPrimary,
    maxWidth: 120,
  },
  columnHeader: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: Colors.accent,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  columnLabel: {
    flex: 1,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
    color: Colors.accent,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  list: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
    alignItems: 'center',
  },
  evenRow: {
    backgroundColor: 'rgba(30, 58, 40, 0.3)',
  },
  todayRow: {
    backgroundColor: 'rgba(201, 168, 76, 0.12)',
    borderLeftWidth: 3,
    borderLeftColor: Colors.accent,
  },
  dayCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 2,
  },
  dayNum: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  dateShort: {
    fontSize: 9,
    color: Colors.textSub,
    marginTop: 1,
  },
  hijriDay: {
    fontFamily: Typography.arabic,
    fontSize: 11,
    color: Colors.accent,
    opacity: 0.7,
  },
  todayText: {
    color: Colors.accent,
  },
  todayDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.accent,
    marginTop: 2,
  },
  timeCell: {
    flex: 1,
    alignItems: 'center',
  },
  timeText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  periodText: {
    fontSize: 8,
    color: Colors.textSub,
    marginTop: 1,
  },
  todayTimeText: {
    color: Colors.textPrimary,
    fontWeight: '800',
  },
  todayPeriodText: {
    color: Colors.accent,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    color: Colors.textSub,
    fontSize: 14,
  },
  setupCard: {
    margin: 20,
    padding: 32,
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.accent,
    alignItems: 'center',
    gap: 10,
    borderStyle: 'dashed',
  },
  setupTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.accent,
    textAlign: 'center',
  },
  setupSubtitle: {
    fontSize: 14,
    color: Colors.textSub,
    textAlign: 'center',
    lineHeight: 20,
  },
});
