/**
 * Live countdown timer hook.
 * Updates every second and recomputes next prayer when current one passes.
 */

import { useState, useEffect, useCallback } from 'react';
import { formatCountdown } from '../utils/dateUtils';
import { useAppStore } from '../store/appStore';
import { computeNextPrayer } from './usePrayerTimes';

export function useCountdown() {
  const { todayPrayerTimes, nextPrayer, setNextPrayer } = useAppStore();
  const [displayTime, setDisplayTime] = useState('00:00:00');

  const tick = useCallback(() => {
    if (!nextPrayer || !todayPrayerTimes) {
      setDisplayTime('--:--:--');
      return;
    }
    const now = Date.now();
    const prayerTime = require('../utils/dateUtils').parseTimeToDate(nextPrayer.time).getTime();
    const ms = prayerTime - now;
    if (ms <= 0) {
      // Recompute next prayer
      const next = computeNextPrayer(todayPrayerTimes);
      setNextPrayer(next);
      setDisplayTime('00:00:00');
    } else {
      setDisplayTime(formatCountdown(ms));
    }
  }, [nextPrayer, todayPrayerTimes, setNextPrayer]);

  useEffect(() => {
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [tick]);

  return { displayTime, nextPrayer };
}
