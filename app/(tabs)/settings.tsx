/**
 * Settings screen — location, calculation method, notifications.
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  ScrollView,
  View,
  Text,
  Switch,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { IslamicPattern } from '../../src/components/IslamicPattern';
import { LocationPicker } from '../../src/components/LocationPicker';
import { useLocation } from '../../src/hooks/useLocation';
import { useAppStore } from '../../src/store/appStore';
import { Colors, Typography } from '../../src/theme/colors';
import { getAllMethods, type MethodInfo } from '../../src/utils/methodMap';
import {
  getNotificationPrefs,
  saveNotificationPrefs,
  getNotificationsEnabled,
  saveNotificationsEnabled,
  getUseArabicNumerals,
  saveUseArabicNumerals,
  type NotificationPrefs,
} from '../../src/services/storage';
import { saveCalculationMethod } from '../../src/services/storage';
import {
  cancelAllPrayerNotifications,
  schedulePrayerNotifications,
} from '../../src/services/notifications';

const PRAYER_LABELS: Array<{ key: keyof NotificationPrefs; label: string }> = [
  { key: 'imsak', label: 'Seheri (Imsak)' },
  { key: 'fajr', label: 'Fajr' },
  { key: 'dhuhr', label: 'Dhuhr' },
  { key: 'asr', label: 'Asr' },
  { key: 'maghrib', label: 'Iftar (Maghrib)' },
  { key: 'isha', label: 'Isha' },
];

export default function SettingsScreen() {
  const tabBarHeight = useBottomTabBarHeight();
  const [locationPickerOpen, setLocationPickerOpen] = useState(false);
  const [methodPickerOpen, setMethodPickerOpen] = useState(false);
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [notifPrefs, setNotifPrefs] = useState<NotificationPrefs>({
    imsak: true, fajr: true, dhuhr: false, asr: false, maghrib: true, isha: false, playAdhan: true,
  });
  const [useArabicNumerals, setUseArabicNumerals] = useState(false);

  const { location } = useLocation();
  const {
    calculationMethod,
    setCalculationMethod,
    setNotificationsEnabled,
    setUseArabicNumerals: storeSetArabic,
    todayPrayerTimes,
  } = useAppStore();

  const methods = getAllMethods();
  const currentMethod = methods.find((m) => m.id === calculationMethod);

  // Load prefs
  useEffect(() => {
    Promise.all([
      getNotificationsEnabled(),
      getNotificationPrefs(),
      getUseArabicNumerals(),
    ]).then(([enabled, prefs, arabic]) => {
      setNotifEnabled(enabled);
      setNotifPrefs(prefs);
      setUseArabicNumerals(arabic);
    });
  }, []);

  const handleNotifToggle = useCallback(async (value: boolean) => {
    setNotifEnabled(value);
    setNotificationsEnabled(value);
    await saveNotificationsEnabled(value);
    if (!value) {
      await cancelAllPrayerNotifications();
    } else if (todayPrayerTimes) {
      await schedulePrayerNotifications([todayPrayerTimes]);
    }
  }, [setNotificationsEnabled, todayPrayerTimes]);

  const handlePrayerPrefToggle = useCallback(async (key: keyof NotificationPrefs, value: boolean) => {
    const updated = { ...notifPrefs, [key]: value };
    setNotifPrefs(updated);
    await saveNotificationPrefs(updated);
    if (todayPrayerTimes) {
      await schedulePrayerNotifications([todayPrayerTimes]);
    }
  }, [notifPrefs, todayPrayerTimes]);

  const handleMethodSelect = useCallback(async (method: MethodInfo) => {
    setCalculationMethod(method.id);
    await saveCalculationMethod(method.id);
    setMethodPickerOpen(false);
    Alert.alert(
      'Calculation Method Updated',
      `Using ${method.name} — ${method.description}.\n\nPrayer times will refresh on next load.`,
    );
  }, [setCalculationMethod]);

  const handleArabicNumerals = useCallback(async (value: boolean) => {
    setUseArabicNumerals(value);
    storeSetArabic(value);
    await saveUseArabicNumerals(value);
  }, [storeSetArabic]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <IslamicPattern opacity={0.05} />
      <ScrollView style={styles.scroll} contentContainerStyle={[styles.content, { paddingBottom: tabBarHeight + 8 }]}>
        <Text style={styles.pageTitle}>Settings</Text>
        <Text style={styles.pageTitleAr}>الإعدادات</Text>

        {/* Location section */}
        <SectionHeader title="Location" />
        <View style={styles.card}>
          <View style={styles.locationInfo}>
            <Text style={styles.locationCity}>
              {location ? `${location.city}, ${location.country}` : 'No location set'}
            </Text>
            {location && (
              <Text style={styles.locationCoords}>
                {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
              </Text>
            )}
          </View>
          <TouchableOpacity
            style={styles.changeButton}
            onPress={() => setLocationPickerOpen(true)}
          >
            <Text style={styles.changeButtonText}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* Calculation method */}
        <SectionHeader title="Calculation Method" />
        <TouchableOpacity
          style={styles.card}
          onPress={() => setMethodPickerOpen(true)}
        >
          <View style={styles.methodInfo}>
            <Text style={styles.methodName}>{currentMethod?.name ?? 'MWL'}</Text>
            <Text style={styles.methodDesc}>
              {currentMethod?.description ?? 'Muslim World League'}
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        {/* Method picker inline */}
        {methodPickerOpen && (
          <View style={styles.methodList}>
            <TouchableOpacity
              style={styles.methodClose}
              onPress={() => setMethodPickerOpen(false)}
            >
              <Text style={styles.methodCloseText}>✕ Close</Text>
            </TouchableOpacity>
            {methods.map((method) => (
              <TouchableOpacity
                key={method.id}
                style={[
                  styles.methodItem,
                  calculationMethod === method.id && styles.methodItemActive,
                ]}
                onPress={() => handleMethodSelect(method)}
              >
                <View style={styles.methodItemText}>
                  <Text style={[
                    styles.methodItemName,
                    calculationMethod === method.id && styles.methodItemNameActive,
                  ]}>
                    {method.name}
                  </Text>
                  <Text style={styles.methodItemDesc}>{method.description}</Text>
                </View>
                {calculationMethod === method.id && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Notifications */}
        <SectionHeader title="Notifications" />
        <View style={styles.card}>
          <Text style={styles.rowLabel}>Enable Prayer Alerts</Text>
          <Switch
            value={notifEnabled}
            onValueChange={handleNotifToggle}
            trackColor={{ false: Colors.border, true: Colors.accent }}
            thumbColor={Colors.textPrimary}
          />
        </View>

        {notifEnabled && (
          <View style={styles.subCard}>
            {PRAYER_LABELS.map(({ key, label }) => (
              <View key={key} style={styles.subRow}>
                <Text style={styles.subRowLabel}>{label}</Text>
                <Switch
                  value={!!notifPrefs[key]}
                  onValueChange={(v) => handlePrayerPrefToggle(key, v)}
                  trackColor={{ false: Colors.border, true: Colors.accent }}
                  thumbColor={Colors.textPrimary}
                />
              </View>
            ))}
            <View style={[styles.subRow, styles.subRowLast]}>
              <Text style={styles.subRowLabel}>Play Adhan Sound</Text>
              <Switch
                value={notifPrefs.playAdhan}
                onValueChange={(v) => handlePrayerPrefToggle('playAdhan', v)}
                trackColor={{ false: Colors.border, true: Colors.accent }}
                thumbColor={Colors.textPrimary}
              />
            </View>
          </View>
        )}

        {/* Display */}
        <SectionHeader title="Display" />
        <View style={styles.card}>
          <Text style={styles.rowLabel}>Arabic Numerals (٠١٢٣)</Text>
          <Switch
            value={useArabicNumerals}
            onValueChange={handleArabicNumerals}
            trackColor={{ false: Colors.border, true: Colors.accent }}
            thumbColor={Colors.textPrimary}
          />
        </View>

        {/* About */}
        <SectionHeader title="About" />
        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>Ramadan Timetable 2026</Text>
          <Text style={styles.aboutText}>Version 1.0.0</Text>
          <View style={styles.aboutDivider} />
          <Text style={styles.aboutCompany}>Liquid Luck</Text>
          <Text style={styles.aboutDev}>by Mehedi Hasan</Text>
          <View style={styles.aboutDivider} />
          <Text style={styles.aboutText}>Prayer times from Aladhan.com API</Text>
          <Text style={styles.aboutText}>Location powered by OpenStreetMap</Text>
          <Text style={styles.aboutArabic}>رمضان مبارك</Text>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>

      <LocationPicker
        visible={locationPickerOpen}
        onClose={() => setLocationPickerOpen(false)}
      />
    </SafeAreaView>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <Text style={styles.sectionHeader}>{title.toUpperCase()}</Text>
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
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  pageTitleAr: {
    fontFamily: Typography.arabic,
    fontSize: 20,
    color: Colors.accent,
    marginTop: 2,
    marginBottom: 16,
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: Colors.textSub,
    marginTop: 20,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationInfo: {
    flex: 1,
  },
  locationCity: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  locationCoords: {
    fontSize: 11,
    color: Colors.textSub,
    marginTop: 2,
    fontFamily: 'monospace',
  },
  changeButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 12,
  },
  changeButtonText: {
    color: Colors.background,
    fontWeight: '700',
    fontSize: 13,
  },
  methodInfo: {
    flex: 1,
  },
  methodName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  methodDesc: {
    fontSize: 12,
    color: Colors.textSub,
    marginTop: 2,
  },
  chevron: {
    fontSize: 22,
    color: Colors.textSub,
  },
  methodList: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginTop: 8,
  },
  methodClose: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    alignItems: 'flex-end',
  },
  methodCloseText: {
    color: Colors.accent,
    fontSize: 13,
    fontWeight: '600',
  },
  methodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  methodItemActive: {
    backgroundColor: 'rgba(201, 168, 76, 0.08)',
  },
  methodItemText: {
    flex: 1,
  },
  methodItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  methodItemNameActive: {
    color: Colors.accent,
  },
  methodItemDesc: {
    fontSize: 12,
    color: Colors.textSub,
    marginTop: 1,
  },
  checkmark: {
    fontSize: 16,
    color: Colors.accent,
    fontWeight: '700',
  },
  rowLabel: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '500',
    flex: 1,
  },
  subCard: {
    backgroundColor: Colors.cardDark,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginTop: 4,
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  subRowLast: {
    borderBottomWidth: 0,
  },
  subRowLabel: {
    fontSize: 14,
    color: Colors.textPrimary,
    flex: 1,
  },
  aboutCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    gap: 4,
  },
  aboutTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  aboutCompany: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.accent,
    textAlign: 'center',
  },
  aboutDev: {
    fontSize: 12,
    color: Colors.textSub,
    textAlign: 'center',
    marginTop: 2,
  },
  aboutDivider: {
    height: 1,
    backgroundColor: Colors.border,
    width: '80%',
    marginVertical: 8,
  },
  aboutText: {
    fontSize: 12,
    color: Colors.textSub,
    textAlign: 'center',
  },
  aboutArabic: {
    fontFamily: Typography.arabic,
    fontSize: 24,
    color: Colors.accent,
    marginTop: 12,
  },
});
