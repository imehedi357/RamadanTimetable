/**
 * SQLite schema and database initialisation.
 * Uses expo-sqlite v16 (new API).
 */

import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (db) return db;
  db = await SQLite.openDatabaseAsync('ramadan_timetable.db');
  await initSchema(db);
  return db;
}

async function initSchema(database: SQLite.SQLiteDatabase): Promise<void> {
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS prayer_times (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      location_key TEXT NOT NULL,
      gregorian_date TEXT NOT NULL,
      imsak TEXT,
      fajr TEXT,
      sunrise TEXT,
      dhuhr TEXT,
      asr TEXT,
      sunset TEXT,
      maghrib TEXT,
      isha TEXT,
      hijri_date TEXT,
      hijri_day TEXT,
      hijri_month TEXT,
      hijri_year TEXT,
      cached_at INTEGER,
      UNIQUE(location_key, gregorian_date)
    );

    CREATE TABLE IF NOT EXISTS user_location (
      id INTEGER PRIMARY KEY,
      latitude REAL,
      longitude REAL,
      city TEXT,
      country TEXT,
      country_code TEXT,
      method INTEGER DEFAULT 1,
      updated_at INTEGER
    );
  `);
}

export interface PrayerTimeRow {
  id?: number;
  location_key: string;
  gregorian_date: string;
  imsak: string | null;
  fajr: string | null;
  sunrise: string | null;
  dhuhr: string | null;
  asr: string | null;
  sunset: string | null;
  maghrib: string | null;
  isha: string | null;
  hijri_date: string | null;
  hijri_day: string | null;
  hijri_month: string | null;
  hijri_year: string | null;
  cached_at: number;
}

export function makeLocationKey(lat: number, lon: number, method: number): string {
  return `${lat.toFixed(4)}:${lon.toFixed(4)}:${method}`;
}

export async function upsertPrayerTime(row: PrayerTimeRow): Promise<void> {
  const database = await getDb();
  await database.runAsync(
    `INSERT OR REPLACE INTO prayer_times
      (location_key, gregorian_date, imsak, fajr, sunrise, dhuhr, asr, sunset,
       maghrib, isha, hijri_date, hijri_day, hijri_month, hijri_year, cached_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      row.location_key, row.gregorian_date, row.imsak, row.fajr, row.sunrise,
      row.dhuhr, row.asr, row.sunset, row.maghrib, row.isha,
      row.hijri_date, row.hijri_day, row.hijri_month, row.hijri_year, row.cached_at,
    ],
  );
}

export async function getPrayerTime(
  locationKey: string,
  gregorianDate: string,
): Promise<PrayerTimeRow | null> {
  const database = await getDb();
  const row = await database.getFirstAsync<PrayerTimeRow>(
    `SELECT * FROM prayer_times WHERE location_key = ? AND gregorian_date = ?`,
    [locationKey, gregorianDate],
  );
  return row ?? null;
}

export async function getPrayerTimesForMonth(
  locationKey: string,
  yearMonth: string, // "YYYY-MM"
): Promise<PrayerTimeRow[]> {
  const database = await getDb();
  const rows = await database.getAllAsync<PrayerTimeRow>(
    `SELECT * FROM prayer_times
     WHERE location_key = ?
       AND gregorian_date LIKE ?
     ORDER BY gregorian_date ASC`,
    [locationKey, `${yearMonth}-%`],
  );
  return rows;
}

export async function getPrayerTimesForDates(
  locationKey: string,
  dates: string[],
): Promise<PrayerTimeRow[]> {
  if (dates.length === 0) return [];
  const database = await getDb();
  const placeholders = dates.map(() => '?').join(', ');
  const rows = await database.getAllAsync<PrayerTimeRow>(
    `SELECT * FROM prayer_times
     WHERE location_key = ?
       AND gregorian_date IN (${placeholders})
     ORDER BY gregorian_date ASC`,
    [locationKey, ...dates],
  );
  return rows;
}

export interface UserLocationRow {
  id: number;
  latitude: number;
  longitude: number;
  city: string;
  country: string;
  country_code: string;
  method: number;
  updated_at: number;
}

export async function saveUserLocation(loc: Omit<UserLocationRow, 'id' | 'updated_at'>): Promise<void> {
  const database = await getDb();
  await database.runAsync(
    `INSERT OR REPLACE INTO user_location
      (id, latitude, longitude, city, country, country_code, method, updated_at)
     VALUES (1, ?, ?, ?, ?, ?, ?, ?)`,
    [loc.latitude, loc.longitude, loc.city, loc.country, loc.country_code, loc.method, Date.now()],
  );
}

export async function getUserLocation(): Promise<UserLocationRow | null> {
  const database = await getDb();
  const row = await database.getFirstAsync<UserLocationRow>(
    `SELECT * FROM user_location WHERE id = 1`,
  );
  return row ?? null;
}
