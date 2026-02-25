/**
 * Location picker component: GPS auto-detect + city search.
 */

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Modal,
} from 'react-native';
import { Colors } from '../theme/colors';
import { searchCity, type LocationInfo } from '../api/nominatim';
import { useLocation } from '../hooks/useLocation';

interface LocationPickerProps {
  visible: boolean;
  onClose: () => void;
}

export function LocationPicker({ visible, onClose }: LocationPickerProps) {
  const { locationLoading, locationError, detectLocation, setManualLocation } = useLocation();
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<LocationInfo[]>([]);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [gpsError, setGpsError] = useState<string | null>(null);

  const handleSearch = useCallback(async () => {
    if (!query.trim()) return;
    setSearching(true);
    setSearchError(null);
    try {
      const places = await searchCity(query.trim());
      setResults(places);
      if (places.length === 0) {
        setSearchError('No cities found. Try a different spelling.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setSearchError(`Search failed: ${msg}`);
    } finally {
      setSearching(false);
    }
  }, [query]);

  const handleSelectPlace = useCallback(async (place: LocationInfo) => {
    await setManualLocation(
      place.latitude,
      place.longitude,
      place.city,
      place.country,
      place.countryCode,
    );
    setQuery('');
    setResults([]);
    onClose();
  }, [setManualLocation, onClose]);

  const handleGPS = useCallback(async () => {
    setGpsError(null);
    await detectLocation();
    // Only close if no error was set
    if (!locationError) {
      onClose();
    }
  }, [detectLocation, locationError, onClose]);

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Select Location</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* GPS Button */}
        <TouchableOpacity
          style={styles.gpsButton}
          onPress={handleGPS}
          disabled={locationLoading}
        >
          {locationLoading ? (
            <ActivityIndicator color={Colors.background} size="small" />
          ) : (
            <Text style={styles.gpsIcon}>📍</Text>
          )}
          <Text style={styles.gpsText}>
            {locationLoading ? 'Detecting location…' : 'Use Current Location (GPS)'}
          </Text>
        </TouchableOpacity>
        {(locationError || gpsError) && (
          <Text style={styles.errorText}>
            {locationError ?? gpsError}
          </Text>
        )}

        <View style={styles.separator}>
          <View style={styles.separatorLine} />
          <Text style={styles.separatorText}>or search</Text>
          <View style={styles.separatorLine} />
        </View>

        {/* Search input */}
        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Search city..."
            placeholderTextColor={Colors.textSub}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            autoCapitalize="words"
          />
          <TouchableOpacity
            style={styles.searchButton}
            onPress={handleSearch}
            disabled={searching}
          >
            {searching ? (
              <ActivityIndicator color={Colors.background} size="small" />
            ) : (
              <Text style={styles.searchButtonText}>Search</Text>
            )}
          </TouchableOpacity>
        </View>

        {searchError && <Text style={styles.errorText}>{searchError}</Text>}

        <FlatList
          data={results}
          keyExtractor={(item, idx) => `${item.latitude}-${item.longitude}-${idx}`}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.resultItem}
              onPress={() => handleSelectPlace(item)}
            >
              <Text style={styles.resultCity}>{item.city}</Text>
              <Text style={styles.resultCountry}>{item.country}</Text>
            </TouchableOpacity>
          )}
          style={styles.list}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 18,
    color: Colors.textSub,
  },
  gpsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accent,
    margin: 16,
    padding: 14,
    borderRadius: 12,
    justifyContent: 'center',
    gap: 8,
  },
  gpsIcon: {
    fontSize: 18,
  },
  gpsText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.background,
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 12,
    gap: 8,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  separatorText: {
    color: Colors.textSub,
    fontSize: 12,
  },
  searchRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 8,
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: Colors.textPrimary,
    fontSize: 15,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchButton: {
    backgroundColor: Colors.accent,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: Colors.background,
    fontWeight: '700',
    fontSize: 14,
  },
  errorText: {
    color: Colors.error,
    fontSize: 13,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  list: {
    flex: 1,
    marginTop: 4,
  },
  resultItem: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  resultCity: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  resultCountry: {
    fontSize: 13,
    color: Colors.textSub,
    marginTop: 2,
  },
});
