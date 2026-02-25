/**
 * City search using Photon API (photon.komoot.io).
 * Powered by OpenStreetMap data, free, no auth required.
 * Much more reliable than direct Nominatim in mobile environments.
 */

export interface LocationInfo {
  city: string;
  country: string;
  countryCode: string;
  latitude: number;
  longitude: number;
}

interface PhotonFeature {
  type: 'Feature';
  geometry: { type: 'Point'; coordinates: [number, number] }; // [lon, lat]
  properties: {
    name?: string;
    city?: string;
    county?: string;
    state?: string;
    country?: string;
    countrycode?: string;
    osm_type?: string;
    type?: string;
  };
}

interface PhotonResponse {
  type: 'FeatureCollection';
  features: PhotonFeature[];
}

async function fetchWithTimeout(url: string, timeoutMs = 10000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

/** Search for a city by name using Photon API */
export async function searchCity(query: string): Promise<LocationInfo[]> {
  const encoded = encodeURIComponent(query);
  const url = `https://photon.komoot.io/api/?q=${encoded}&limit=10&lang=en`;

  const response = await fetchWithTimeout(url);
  if (!response.ok) {
    throw new Error(`City search failed: HTTP ${response.status}`);
  }

  const data: PhotonResponse = await response.json();

  return data.features
    .filter((f) => f.geometry?.coordinates?.length === 2)
    .map((f) => {
      const p = f.properties;
      const [lon, lat] = f.geometry.coordinates;
      const city = p.name ?? p.city ?? p.county ?? p.state ?? query;
      return {
        city,
        country: p.country ?? '',
        countryCode: (p.countrycode ?? '').toUpperCase(),
        latitude: lat,
        longitude: lon,
      };
    })
    .filter((loc) => loc.country !== ''); // drop results without country
}
