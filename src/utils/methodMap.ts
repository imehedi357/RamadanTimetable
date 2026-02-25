/**
 * Maps country codes / names to the best Aladhan calculation method.
 * Method IDs reference: https://api.aladhan.com/v1/methods
 */

export interface MethodInfo {
  id: number;
  name: string;
  description: string;
}

export const CALCULATION_METHODS: Record<number, MethodInfo> = {
  1: { id: 1, name: 'MWL', description: 'Muslim World League' },
  2: { id: 2, name: 'ISNA', description: 'Islamic Society of North America' },
  3: { id: 3, name: 'Egyptian', description: 'Egyptian General Authority of Survey' },
  4: { id: 4, name: 'Umm Al-Qura', description: 'Umm Al-Qura University, Makkah' },
  5: { id: 5, name: 'Karachi', description: 'University of Islamic Sciences, Karachi' },
  7: { id: 7, name: 'Tehran', description: 'Institute of Geophysics, University of Tehran' },
  8: { id: 8, name: 'Gulf', description: 'Gulf Region' },
  9: { id: 9, name: 'Kuwait', description: 'Kuwait' },
  10: { id: 10, name: 'Qatar', description: 'Qatar' },
  11: { id: 11, name: 'MUIS', description: 'Majlis Ugama Islam Singapura, Singapore' },
  12: { id: 12, name: 'UOIF', description: 'Union des Organisations Islamiques de France' },
  13: { id: 13, name: 'Diyanet', description: 'Diyanet İşleri Başkanlığı, Turkey' },
  14: { id: 14, name: 'Morocco', description: 'Moroccan Ministry of Habous and Islamic Affairs' },
  17: { id: 17, name: 'JAKIM', description: 'Department of Islamic Advancement, Malaysia' },
  20: { id: 20, name: 'Kemenag', description: 'Kementerian Agama, Indonesia' },
  21: { id: 21, name: 'Morocco 2', description: 'Morocco (alternative)' },
};

// Country code to method mapping
const COUNTRY_METHOD_MAP: Record<string, number> = {
  // Gulf / Middle East → Umm Al-Qura (4)
  SA: 4, AE: 4, KW: 4, QA: 4, BH: 4, OM: 4,
  // South Asia → Karachi (5)
  PK: 5, BD: 5, IN: 5, AF: 5,
  // Egypt & North Africa → Egyptian (3)
  EG: 3, LY: 3, SD: 3,
  // Turkey → Diyanet (13)
  TR: 13,
  // Malaysia → JAKIM (17)
  MY: 17,
  // Indonesia → Kemenag (20)
  ID: 20,
  // Singapore → MUIS (11)
  SG: 11,
  // France → UOIF (12)
  FR: 12,
  // Morocco → Morocco (21)
  MA: 21,
  // Iran → Tehran (7)
  IR: 7,
  // North America → ISNA (2)
  US: 2, CA: 2,
  // UK → MWL (1)
  GB: 1,
};

/**
 * Returns the best calculation method for a given ISO 3166-1 alpha-2 country code.
 * Falls back to MWL (1) for unknown countries.
 */
export function getMethodForCountry(countryCode: string): number {
  return COUNTRY_METHOD_MAP[countryCode.toUpperCase()] ?? 1;
}

/**
 * Returns all available calculation methods as a sorted array.
 */
export function getAllMethods(): MethodInfo[] {
  return Object.values(CALCULATION_METHODS).sort((a, b) => a.id - b.id);
}
