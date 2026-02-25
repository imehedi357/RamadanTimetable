# Ramadan Timetable 2026 — CLAUDE.md

Living documentation for AI-assisted development of this Expo React Native app.

## Quick Start

```bash
# Start Expo dev server
npx expo start

# Start for Android
npx expo start --android

# Build Android APK (preview)
eas build --platform android --profile preview

# Build Android AAB (production Play Store)
eas build --platform android --profile production

# TypeScript check
npx tsc --noEmit
```

## Project Overview

**Purpose**: Full-featured Ramadan 2026 prayer timetable for Android, targeting Google Play Store.

**Key features**:
- Auto-detects location worldwide (GPS + manual city search)
- Prayer times: Imsak/Seheri, Fajr, Dhuhr, Asr, Maghrib/Iftar, Isha
- Prominent Seheri & Iftar times (most important for Ramadan)
- Live countdown to next prayer
- Full 30-day Ramadan calendar (Feb 18 – Mar 19, 2026)
- Push notifications (Adhan alerts)
- Offline caching via SQLite
- Arabic calligraphy + dark gold design

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Expo | ~54.0.33 | Framework (managed workflow) |
| Expo Router | ~6.0.23 | File-based navigation |
| TypeScript | ~5.9.2 | Language |
| Zustand | ^5.0.11 | Global state |
| TanStack Query | ^5.90.21 | Server state + caching |
| expo-sqlite | ~16.0.10 | Local prayer time cache |
| expo-location | ~19.0.8 | GPS detection |
| expo-notifications | ~0.32.16 | Adhan alerts |
| expo-font | ~14.0.11 | Arabic fonts |
| NativeWind | ^4.2.2 | Tailwind CSS for RN |
| react-native-svg | ^15.x | Islamic pattern background |

## Project Structure

```
app/
  _layout.tsx              # Root layout — fonts, QueryClient, DB init
  (tabs)/
    _layout.tsx            # Tab bar configuration
    index.tsx              # Home — today's prayer times
    calendar.tsx           # Full Ramadan month calendar
    settings.tsx           # Location, method, notifications

src/
  api/
    aladhan.ts             # Aladhan Prayer Times API client
    nominatim.ts           # OpenStreetMap geocoding

  db/
    schema.ts              # SQLite schema + CRUD helpers

  hooks/
    usePrayerTimes.ts      # Fetch + cache prayer times hook
    useLocation.ts         # GPS + manual location hook
    useCountdown.ts        # Live countdown timer hook

  services/
    notifications.ts       # expo-notifications scheduling
    storage.ts             # AsyncStorage user preferences

  store/
    appStore.ts            # Zustand global state

  theme/
    colors.ts              # Design tokens (dark gold palette)

  utils/
    dateUtils.ts           # Hijri/Gregorian helpers, time formatting
    methodMap.ts           # Country → calculation method mapping

  components/
    IslamicPattern.tsx     # SVG geometric background
    HijriDateHeader.tsx    # Hijri + Gregorian date display
    SeheriIftarBanner.tsx  # Prominent Seheri/Iftar banner
    PrayerCard.tsx         # Individual prayer time row
    CountdownTimer.tsx     # Live countdown display
    LocationPicker.tsx     # Modal: GPS + city search

assets/
  fonts/
    Amiri-Regular.ttf      # Arabic serif font
    Amiri-Bold.ttf
    ScheherazadeNew-Regular.ttf
  sounds/
    adhan.mp3              # ⚠️ Replace with real adhan before release!
  images/
    icon.png               # 1024×1024 app icon
    splash.png             # Splash screen (replace with branded one)
    adaptive-icon.png      # Android adaptive icon foreground
```

## Key APIs

### Aladhan Prayer Times API
- Base: `https://api.aladhan.com/v1`
- Monthly calendar: `GET /calendar/{year}/{month}?latitude={lat}&longitude={lon}&method={id}`
- No auth required. Rate limit: reasonable use.
- Returns: Imsak, Fajr, Sunrise, Dhuhr, Asr, Sunset, Maghrib, Isha, Midnight

### Nominatim (OpenStreetMap)
- Base: `https://nominatim.openstreetmap.org`
- Reverse geocode: `GET /reverse?lat={lat}&lon={lon}&format=json&addressdetails=1`
- City search: `GET /search?q={query}&format=json&addressdetails=1&limit=8`
- User-Agent required: see `src/api/nominatim.ts`

## Color Palette

```
Background:  #0D1B0F  (deep green-black)
Card:        #1E3A28  (muted green)
Card Dark:   #152B1E
Accent:      #C9A84C  (Islamic gold)
Text:        #F5F0E8  (warm white)
SubText:     #A8B5A2  (muted green-grey)
Border:      #2D5238
Seheri:      #4FC3F7  (sky blue)
Iftar:       #FFB74D  (sunset orange)
```

## Fonts

- **Amiri-Regular / Amiri-Bold**: Arabic + Latin serif (primary Arabic display)
- **ScheherazadeNew-Regular**: Decorative Arabic calligraphy (accents)

## Calculation Methods (Auto-selected by Country)

| Method ID | Name | Regions |
|---|---|---|
| 1 | MWL | Default / most countries |
| 2 | ISNA | USA, Canada |
| 3 | Egyptian | Egypt, Libya, Sudan |
| 4 | Umm Al-Qura | Saudi Arabia, UAE, Kuwait, Qatar, Bahrain, Oman |
| 5 | Karachi | Pakistan, Bangladesh, India, Afghanistan |
| 7 | Tehran | Iran |
| 11 | MUIS | Singapore |
| 12 | UOIF | France |
| 13 | Diyanet | Turkey |
| 17 | JAKIM | Malaysia |
| 20 | Kemenag | Indonesia |
| 21 | Morocco | Morocco |

## Ramadan 2026 Dates

Ramadan 1447 AH = **Feb 18 – Mar 19, 2026** (30 days)

## Database Schema

```sql
-- Cached prayer times
CREATE TABLE prayer_times (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  location_key TEXT NOT NULL,    -- "lat:lon:method"
  gregorian_date TEXT NOT NULL,  -- "YYYY-MM-DD"
  imsak TEXT, fajr TEXT, sunrise TEXT,
  dhuhr TEXT, asr TEXT, sunset TEXT,
  maghrib TEXT, isha TEXT,
  hijri_date TEXT, hijri_day TEXT, hijri_month TEXT, hijri_year TEXT,
  cached_at INTEGER,
  UNIQUE(location_key, gregorian_date)
);

-- Saved user location
CREATE TABLE user_location (
  id INTEGER PRIMARY KEY,
  latitude REAL, longitude REAL,
  city TEXT, country TEXT, country_code TEXT,
  method INTEGER DEFAULT 1,
  updated_at INTEGER
);
```

## Before Release Checklist

- [ ] Replace `assets/sounds/adhan.mp3` with a real adhan recording
- [ ] Design proper `assets/images/icon.png` (1024×1024, no transparency)
- [ ] Design `assets/images/splash.png` (at least 1284×2778)
- [ ] Set real EAS project ID in `app.config.js`
- [ ] Update privacy policy URL in Google Play Console
- [ ] Test on physical Android device
- [ ] Run `eas build --platform android --profile production`
- [ ] Submit AAB to Google Play

## Common Issues

**Fonts not loading**: Ensure TTF files exist in `assets/fonts/`. Run `npx expo start --clear`.

**Location permission denied**: App shows "Set Your Location" prompt — user taps GPS button.

**API rate limiting**: Aladhan is free with no strict rate limits, but cache aggressively.

**Notifications not firing**: Check `SCHEDULE_EXACT_ALARM` permission on Android 12+.

**NativeWind styles not applying**: Run `npx expo start --clear` to clear Metro cache.
