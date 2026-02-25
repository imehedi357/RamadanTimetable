# Architecture — Ramadan Timetable 2026

## Data Flow

```
GPS/Manual Input
      │
      ▼
useLocation hook
      │
      ├─── AppStore (Zustand) ─── location, method
      │
      ▼
usePrayerTimes hook
      │
      ├─── SQLite Cache (expo-sqlite)
      │         └── Hit? → Return cached data
      │         └── Miss? → Aladhan API
      │                        └── Store in SQLite
      │                        └── Return data
      │
      ├─── AppStore ─── todayPrayerTimes, monthPrayerTimes
      │
      ▼
React Components
      │
      ├─── HijriDateHeader ─── Hijri + Gregorian date
      ├─── SeheriIftarBanner ── Prominent Imsak + Maghrib
      ├─── CountdownTimer ─── useCountdown hook (1s interval)
      └─── PrayerCard × 6 ── Individual prayer times
```

## Caching Strategy

1. **Monthly fetch**: On first load for a location+method, fetch the entire month.
2. **SQLite storage**: Keyed by `lat:lon:method` + `YYYY-MM-DD` (UNIQUE constraint).
3. **Ramadan calendar**: Fetches Feb 2026 + Mar 2026 simultaneously, filters to 30 Ramadan days.
4. **Stale time**: TanStack Query stale time = 5 min (today) / 60 min (calendar).
5. **Offline**: SQLite data persists between launches.

## Notification Flow

```
App opens or location changes
      │
      ▼
schedulePrayerNotifications([todayRow])
      │
      ├─── Read user prefs (AsyncStorage)
      ├─── Cancel all existing notifications
      └─── For each enabled prayer:
               └─── parseTimeToDate → if future → scheduleNotificationAsync
```

## State Management

Zustand store (`src/store/appStore.ts`) holds:
- `location` — current AppLocation (lat/lon/city/country/method)
- `todayPrayerTimes` — PrayerTimeRow for today
- `nextPrayer` — computed NextPrayer (recomputed every second)
- `monthPrayerTimes` — PrayerTimeRow[] for all 30 Ramadan days
- `calculationMethod` — selected method ID

TanStack Query handles:
- Network fetching with retry
- In-memory caching
- Loading/error states
- Pull-to-refresh

SQLite handles:
- Persistent offline cache
- Survives app restarts

AsyncStorage handles:
- User preferences (notification toggles, method, Arabic numerals)

## File-based Routing (Expo Router)

```
app/
  _layout.tsx       → Root layout (Stack navigator, providers)
  (tabs)/
    _layout.tsx     → Tab navigator
    index.tsx       → /         (Today tab)
    calendar.tsx    → /calendar (Calendar tab)
    settings.tsx    → /settings (Settings tab)
```

## Component Architecture

```
HomeScreen (index.tsx)
├── IslamicPattern (absolute, z=-1)
├── ScrollView
│   ├── Title row (رمضان ٢٠٢٦)
│   ├── LocationButton → opens LocationPicker modal
│   ├── HijriDateHeader
│   ├── SeheriIftarBanner
│   ├── CountdownTimer
│   └── PrayerCard × 6
└── LocationPicker (Modal)

CalendarScreen (calendar.tsx)
├── IslamicPattern
├── Header + location button
├── Column headers
└── FlatList<PrayerTimeRow>
    └── Row: day number, date, hijri day, × 6 prayer times

SettingsScreen (settings.tsx)
├── Location section → LocationPicker modal
├── Calculation method selector (inline list)
├── Notification toggles (per prayer)
└── Display preferences
```
