/**
 * Quran Quote of the Day component.
 * Shows a different verse each day, cycling through 30 Ramadan-relevant quotes.
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography } from '../theme/colors';

interface QuoteEntry {
  arabic: string;
  translation: string;
  surah: string;
  verse: string;
}

const QUOTES: QuoteEntry[] = [
  {
    arabic: 'شَهْرُ رَمَضَانَ ٱلَّذِىٓ أُنزِلَ فِيهِ ٱلْقُرْءَانُ هُدًى لِّلنَّاسِ',
    translation: 'The month of Ramadan [is that] in which was revealed the Quran, a guidance for the people.',
    surah: 'Al-Baqarah',
    verse: '2:185',
  },
  {
    arabic: 'يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ',
    translation: 'O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous.',
    surah: 'Al-Baqarah',
    verse: '2:183',
  },
  {
    arabic: 'وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ',
    translation: 'And when My servants ask you concerning Me — indeed I am near. I respond to the supplicant when he calls upon Me.',
    surah: 'Al-Baqarah',
    verse: '2:186',
  },
  {
    arabic: 'إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ',
    translation: 'Indeed, Allah is with the patient.',
    surah: 'Al-Baqarah',
    verse: '2:153',
  },
  {
    arabic: 'لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    translation: 'Allah does not burden a soul beyond that it can bear.',
    surah: 'Al-Baqarah',
    verse: '2:286',
  },
  {
    arabic: 'فَٱذْكُرُونِىٓ أَذْكُرْكُمْ وَٱشْكُرُوا۟ لِى وَلَا تَكْفُرُونِ',
    translation: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
    surah: 'Al-Baqarah',
    verse: '2:152',
  },
  {
    arabic: 'وَمَن يَتَوَكَّلْ عَلَى ٱللَّهِ فَهُوَ حَسْبُهُۥ',
    translation: 'And whoever relies upon Allah — then He is sufficient for him.',
    surah: 'At-Talaq',
    verse: '65:3',
  },
  {
    arabic: 'إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا',
    translation: 'Indeed, with hardship [will be] ease.',
    surah: 'Ash-Sharh',
    verse: '94:6',
  },
  {
    arabic: 'وَوَجَدَكَ ضَآلًّا فَهَدَىٰ',
    translation: 'And He found you lost and guided you.',
    surah: 'Ad-Duha',
    verse: '93:7',
  },
  {
    arabic: 'لَا تَقْنَطُوا۟ مِن رَّحْمَةِ ٱللَّهِ',
    translation: 'Do not despair of the mercy of Allah. Indeed, Allah forgives all sins.',
    surah: 'Az-Zumar',
    verse: '39:53',
  },
  {
    arabic: 'وَهُوَ ٱلْغَفُورُ ٱلْوَدُودُ',
    translation: 'And He is the Forgiving, the Affectionate.',
    surah: 'Al-Buruj',
    verse: '85:14',
  },
  {
    arabic: 'إِنَّ ٱللَّهَ غَفُورٌ رَّحِيمٌ',
    translation: 'Indeed, Allah is Forgiving and Merciful.',
    surah: 'Al-Baqarah',
    verse: '2:173',
  },
  {
    arabic: 'وَٱللَّهُ يُحِبُّ ٱلْمُتَطَهِّرِينَ',
    translation: 'And Allah loves those who purify themselves.',
    surah: 'At-Tawbah',
    verse: '9:108',
  },
  {
    arabic: 'حَٰفِظُوا۟ عَلَى ٱلصَّلَوَٰتِ وَٱلصَّلَوٰةِ ٱلْوُسْطَىٰ',
    translation: 'Maintain with care the [obligatory] prayers and [in particular] the middle prayer and stand before Allah, devoutly obedient.',
    surah: 'Al-Baqarah',
    verse: '2:238',
  },
  {
    arabic: 'وَأَقِيمُوا۟ ٱلصَّلَوٰةَ وَءَاتُوا۟ ٱلزَّكَوٰةَ',
    translation: 'Establish prayer and give zakah, and whatever good you put forward for yourselves — you will find it with Allah.',
    surah: 'Al-Baqarah',
    verse: '2:110',
  },
  {
    arabic: 'وَٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ',
    translation: 'Seek help through patience and prayer. Indeed, Allah is with the patient.',
    surah: 'Al-Baqarah',
    verse: '2:153',
  },
  {
    arabic: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
    translation: 'Say, He is Allah, [Who is] One.',
    surah: 'Al-Ikhlas',
    verse: '112:1',
  },
  {
    arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
    translation: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
    surah: 'Al-Fatihah',
    verse: '1:1',
  },
  {
    arabic: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ',
    translation: 'All praise is due to Allah, Lord of the worlds.',
    surah: 'Al-Fatihah',
    verse: '1:2',
  },
  {
    arabic: 'إِنَّ ٱللَّهَ عَلَىٰ كُلِّ شَىْءٍ قَدِيرٌ',
    translation: 'Indeed, Allah is over all things competent.',
    surah: 'Al-Baqarah',
    verse: '2:20',
  },
  {
    arabic: 'وَبَشِّرِ ٱلصَّٰبِرِينَ',
    translation: 'And give good tidings to the patient.',
    surah: 'Al-Baqarah',
    verse: '2:155',
  },
  {
    arabic: 'إِنَّآ إِلَى ٱللَّهِ رَٰجِعُونَ',
    translation: 'Indeed we belong to Allah, and indeed to Him we will return.',
    surah: 'Al-Baqarah',
    verse: '2:156',
  },
  {
    arabic: 'وَٱللَّهُ وَٰسِعٌ عَلِيمٌ',
    translation: 'And Allah is all-Encompassing and Knowing.',
    surah: 'Al-Baqarah',
    verse: '2:115',
  },
  {
    arabic: 'ٱللَّهُ وَلِىُّ ٱلَّذِينَ ءَامَنُوا۟',
    translation: 'Allah is the ally of those who believe. He brings them out from darkness into the light.',
    surah: 'Al-Baqarah',
    verse: '2:257',
  },
  {
    arabic: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ',
    translation: 'And He is with you wherever you are.',
    surah: 'Al-Hadid',
    verse: '57:4',
  },
  {
    arabic: 'فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا',
    translation: 'For indeed, with hardship [will be] ease.',
    surah: 'Ash-Sharh',
    verse: '94:5',
  },
  {
    arabic: 'وَذَكِّرْ فَإِنَّ ٱلذِّكْرَىٰ تَنفَعُ ٱلْمُؤْمِنِينَ',
    translation: 'And remind, for indeed, the reminder benefits the believers.',
    surah: 'Adh-Dhariyat',
    verse: '51:55',
  },
  {
    arabic: 'رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً وَفِى ٱلْءَاخِرَةِ حَسَنَةً',
    translation: 'Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good.',
    surah: 'Al-Baqarah',
    verse: '2:201',
  },
  {
    arabic: 'رَبِّ ٱشْرَحْ لِى صَدْرِى',
    translation: 'My Lord, expand for me my breast [with assurance] and ease for me my task.',
    surah: 'Ta-Ha',
    verse: '20:25-26',
  },
  {
    arabic: 'وَقُل رَّبِّ زِدْنِى عِلْمًا',
    translation: 'And say, My Lord, increase me in knowledge.',
    surah: 'Ta-Ha',
    verse: '20:114',
  },
];

/** Pick the quote for today (consistent within the same day) */
function getTodaysQuote(): QuoteEntry {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return QUOTES[dayOfYear % QUOTES.length];
}

export const QuranQuote = memo(function QuranQuote() {
  const quote = getTodaysQuote();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Ionicons name="book-outline" size={14} color={Colors.accent} />
        <Text style={styles.headerText}>QUOTE OF THE DAY</Text>
      </View>

      <Text style={styles.arabic} numberOfLines={3}>{quote.arabic}</Text>

      <View style={styles.divider} />

      <Text style={styles.translation}>"{quote.translation}"</Text>

      <Text style={styles.reference}>— {quote.surah}, {quote.verse}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  headerText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: Colors.accent,
  },
  arabic: {
    fontFamily: Typography.arabic,
    fontSize: 20,
    color: Colors.textPrimary,
    textAlign: 'right',
    lineHeight: 36,
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: 12,
  },
  translation: {
    fontSize: 13,
    color: Colors.textSub,
    fontStyle: 'italic',
    lineHeight: 20,
    marginBottom: 8,
  },
  reference: {
    fontSize: 11,
    color: Colors.accent,
    fontWeight: '600',
    textAlign: 'right',
  },
});
