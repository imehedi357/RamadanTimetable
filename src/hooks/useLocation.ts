/**
 * Hook for GPS + manual location with reverse geocoding.
 * Uses expo-location.reverseGeocodeAsync() for GPS (device built-in, no external API).
 */

import { useCallback, useEffect } from 'react';
import * as ExpoLocation from 'expo-location';
import { saveUserLocation, getUserLocation } from '../db/schema';
import { getMethodForCountry } from '../utils/methodMap';
import { getCalculationMethod, saveCalculationMethod } from '../services/storage';
import { useAppStore } from '../store/appStore';

export function useLocation() {
  const {
    location,
    locationLoading,
    locationError,
    setLocation,
    setLocationLoading,
    setLocationError,
    setCalculationMethod,
  } = useAppStore();

  /** Restore saved location from DB on first load */
  const restoreLocation = useCallback(async () => {
    const saved = await getUserLocation();
    if (saved) {
      const method = await getCalculationMethod();
      setLocation({
        latitude: saved.latitude,
        longitude: saved.longitude,
        city: saved.city,
        country: saved.country,
        countryCode: saved.country_code,
        method,
      });
      setCalculationMethod(method);
    }
  }, [setLocation, setCalculationMethod]);

  /** Request GPS permission and get current position.
   *  Uses expo-location.reverseGeocodeAsync — device-native, no external API. */
  const detectLocation = useCallback(async () => {
    setLocationLoading(true);
    setLocationError(null);
    try {
      const { status } = await ExpoLocation.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationError('Location permission denied. Please enable it in Settings.');
        return;
      }

      const pos = await ExpoLocation.getCurrentPositionAsync({
        accuracy: ExpoLocation.Accuracy.Balanced,
      });
      const { latitude, longitude } = pos.coords;

      // Use device's built-in reverse geocoding (Google Maps on Android)
      const [geo] = await ExpoLocation.reverseGeocodeAsync({ latitude, longitude });

      const city = geo.city ?? geo.subregion ?? geo.region ?? 'Unknown City';
      const country = geo.country ?? 'Unknown Country';
      const countryCode = (geo.isoCountryCode ?? 'US').toUpperCase();
      const method = getMethodForCountry(countryCode);

      const appLocation = { latitude, longitude, city, country, countryCode, method };
      setLocation(appLocation);
      setCalculationMethod(method);
      await saveCalculationMethod(method);
      await saveUserLocation({
        latitude,
        longitude,
        city,
        country,
        country_code: countryCode,
        method,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to detect location';
      setLocationError(message);
    } finally {
      setLocationLoading(false);
    }
  }, [setLocation, setLocationLoading, setLocationError, setCalculationMethod]);

  /** Set location manually (from search results) */
  const setManualLocation = useCallback(async (
    latitude: number,
    longitude: number,
    city: string,
    country: string,
    countryCode: string,
  ) => {
    setLocationLoading(true);
    setLocationError(null);
    try {
      const method = getMethodForCountry(countryCode);
      const appLocation = { latitude, longitude, city, country, countryCode, method };
      setLocation(appLocation);
      setCalculationMethod(method);
      await saveCalculationMethod(method);
      await saveUserLocation({
        latitude,
        longitude,
        city,
        country,
        country_code: countryCode,
        method,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to save location';
      setLocationError(message);
    } finally {
      setLocationLoading(false);
    }
  }, [setLocation, setLocationLoading, setLocationError, setCalculationMethod]);

  // Restore on mount
  useEffect(() => {
    restoreLocation();
  }, [restoreLocation]);

  return {
    location,
    locationLoading,
    locationError,
    detectLocation,
    setManualLocation,
  };
}
