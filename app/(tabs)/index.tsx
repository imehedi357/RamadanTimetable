/**
 * Home screen — Today's prayer times.
 */

import React, { useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { IslamicPattern } from '../../src/components/IslamicPattern';
import { HijriDateHeader } from '../../src/components/HijriDateHeader';
import { SeheriIftarBanner } from '../../src/components/SeheriIftarBanner';
import { CountdownTimer } from '../../src/components/CountdownTimer';
import { PrayerCard, PRAYER_CARD_DATA, PRAYER_DISPLAY_NAMES } from '../../src/components/PrayerCard';
import { LocationPicker } from '../../src/components/LocationPicker';
import { QuranQuote } from '../../src/components/QuranQuote';
import { useLocation } from '../../src/hooks/useLocation';
import { useTodayPrayerTimes } from '../../src/hooks/usePrayerTimes';
import { useAppStore, type PrayerName } from '../../src/store/appStore';
import { Colors, Typography } from '../../src/theme/colors';
import { schedulePrayerNotifications } from '../../src/services/notifications';

const PRAYERS: PrayerName[] = ['imsak', 'fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

export default function HomeScreen() {
  const tabBarHeight = useBottomTabBarHeight();
  const [locationPickerOpen, setLocationPickerOpen] = React.useState(false);
  const { location, locationLoading } = useLocation();
  const { data, isLoading, refetch, isRefetching } = useTodayPrayerTimes();
  const { todayPrayerTimes, nextPrayer } = useAppStore();

  // Schedule notifications whenever prayer times update
  useEffect(() => {
    if (todayPrayerTimes) {
      schedulePrayerNotifications([todayPrayerTimes]).catch(console.warn);
    }
  }, [todayPrayerTimes]);

  const locationName = location
    ? `${location.city}, ${location.country}`
    : 'No location set';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <IslamicPattern opacity={0.06} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: tabBarHeight + 8 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor={Colors.accent}
            colors={[Colors.accent]}
          />
        }
      >
        {/* App title */}
        <View style={styles.titleRow}>
          <Text style={styles.appTitle}>رمضان ٢٠٢٦</Text>
          <Text style={styles.appSubtitle}>Ramadan Timetable 2026</Text>
        </View>

        {/* Location button */}
        <TouchableOpacity
          style={styles.locationButton}
          onPress={() => setLocationPickerOpen(true)}
        >
          <Ionicons name="location-outline" size={16} color={Colors.accent} />
          {locationLoading ? (
            <ActivityIndicator color={Colors.accent} size="small" />
          ) : (
            <Text style={styles.locationText} numberOfLines={1}>
              {locationName}
            </Text>
          )}
          <Ionicons name="chevron-forward" size={16} color={Colors.textSub} />
        </TouchableOpacity>

        {/* Hijri date */}
        <HijriDateHeader />

        {/* Loading state */}
        {(isLoading && !todayPrayerTimes) && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color={Colors.accent} size="large" />
            <Text style={styles.loadingText}>Loading prayer times…</Text>
          </View>
        )}

        {/* No location prompt */}
        {!location && !locationLoading && (
          <TouchableOpacity
            style={styles.setupCard}
            onPress={() => setLocationPickerOpen(true)}
          >
            <MaterialCommunityIcons name="mosque" size={48} color={Colors.accent} />
            <Text style={styles.setupTitle}>Set Your Location</Text>
            <Text style={styles.setupSubtitle}>
              Tap to detect your location or search for a city to see accurate prayer times.
            </Text>
          </TouchableOpacity>
        )}

        {/* Quran Quote of the Day */}
        <QuranQuote />

        {/* Seheri / Iftar banner */}
        {todayPrayerTimes && <SeheriIftarBanner />}

        {/* Countdown */}
        {todayPrayerTimes && <CountdownTimer />}

        {/* Prayer cards */}
        {todayPrayerTimes && (
          <View style={styles.prayerList}>
            <Text style={styles.sectionTitle}>Prayer Times</Text>
            {PRAYERS.map((prayer) => (
              <PrayerCard
                key={prayer}
                name={prayer}
                displayName={PRAYER_DISPLAY_NAMES[prayer]}
                arabicName={PRAYER_CARD_DATA[prayer].arabicName}
                time={todayPrayerTimes[prayer]}
                isNext={nextPrayer?.name === prayer}
              />
            ))}
          </View>
        )}

        <View style={styles.footer} />
      </ScrollView>

      <LocationPicker
        visible={locationPickerOpen}
        onClose={() => setLocationPickerOpen(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: 20,
  },
  titleRow: {
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 8,
  },
  appTitle: {
    fontFamily: Typography.arabic,
    fontSize: 32,
    color: Colors.accent,
    textAlign: 'center',
  },
  appSubtitle: {
    fontSize: 12,
    color: Colors.textSub,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
  },
  locationText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 12,
  },
  loadingText: {
    color: Colors.textSub,
    fontSize: 14,
  },
  setupCard: {
    margin: 16,
    padding: 24,
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.accent,
    alignItems: 'center',
    borderStyle: 'dashed',
    gap: 8,
  },
  setupIcon: {
    fontSize: 40,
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
  prayerList: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    color: Colors.textSub,
    textTransform: 'uppercase',
    marginLeft: 20,
    marginBottom: 8,
    marginTop: 8,
  },
  footer: {
    height: 16,
  },
});
