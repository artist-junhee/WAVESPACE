import { KR_STATIONS } from '@/src/kr_stations';
import { KR_LOW_POWER_STATIONS } from '@/src/kr_low_power_stations';
import { JP_STATIONS } from '@/src/jp_stations';
import { SHORTWAVE_STATIONS } from '@/src/shortwave_stations';
import type { Coordinates, RadioStation, StationDataset, StationRecord } from '@/src/types';
import { calculateDistance, isValidCoordinates } from '@/src/lib/utils';

const DATASET_COLORS: Record<StationDataset, string> = {
  kr: '#38BDF8',           // Sky blue — KR Main TX / Relay
  kr_low_power: '#A855F7', // Purple — KR Low Power / Community FM
  jp: '#FB7185',           // Rose — Japan Sites
  shortwave: '#F59E0B',    // Amber — Shortwave Transmitters
  personal: '#F27D26',     // Signal Orange — User Personal Stations
};

export function getDatasetColor(dataset: StationDataset): string {
  return DATASET_COLORS[dataset];
}

export function getBandBadgeColor(bandType: string): string {
  const upper = bandType.toUpperCase();
  if (upper.includes('SW')) return '#F59E0B';
  if (upper.includes('AM') || upper.includes('MW')) return '#38BDF8';
  if (upper.includes('RELAY')) return '#2DD4BF';
  if (upper.includes('LOW') || upper.includes('COMMUNITY') || upper.includes('FM')) return '#A855F7';
  if (upper.includes('TX')) return '#60A5FA';
  return '#F27D26';
}

/**
 * Search-only alias normalization so users typing standard spellings (e.g. "후쿠오카")
 * still match preserved legacy records (e.g. "후국오카") without modifying source DBs.
 */
function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/후국오카/g, '후쿠오카')
    .replace(/후국쓰/g, '후쿠쓰')
    .trim();
}

/**
 * Builds the unified, validated station catalog from all 4 untouched built-in DBs
 * plus user personal stations, computing subtle visual offsets ONLY for co-located markers
 * so overlapping sites remain individually selectable on the map.
 */
export function buildStationCatalog(personalStations: RadioStation[]): StationRecord[] {
  const rawRecords: Omit<StationRecord, 'displayLocation' | 'hasCoLocatedPeers' | 'coLocatedCount'>[] = [];

  // 1. KR Main Stations (42)
  KR_STATIONS.forEach((s, idx) => {
    if (!isValidCoordinates(s.lat, s.lng)) return;
    rawRecords.push({
      id: `kr:${idx}`,
      dataset: 'kr',
      name: s.name,
      country: '대한민국 (KR)',
      region: s.region,
      bandType: s.type,
      sourceLabel: 'WAVESPACE KR DB (kr_stations.ts)',
      location: { lat: s.lat, lng: s.lng },
      isUserStation: false,
    });
  });

  // 2. KR Low Power & Community FM Stations (38)
  KR_LOW_POWER_STATIONS.forEach((s, idx) => {
    if (!isValidCoordinates(s.lat, s.lng)) return;
    const isRelay = s.name.includes('중계소') || s.region === 'AFN/Military Relay';
    rawRecords.push({
      id: `krlp:${idx}`,
      dataset: 'kr_low_power',
      name: s.name,
      country: '대한민국 (KR)',
      region: s.region,
      bandType: isRelay ? 'LOW-POWER RELAY' : 'COMMUNITY FM',
      frequency: s.freq,
      power: s.power,
      address: s.address,
      sourceLabel: 'WAVESPACE KR Low-Power DB (kr_low_power_stations.ts)',
      location: { lat: s.lat, lng: s.lng },
      isUserStation: false,
    });
  });

  // 3. Japan Stations (65)
  JP_STATIONS.forEach((s, idx) => {
    if (!isValidCoordinates(s.lat, s.lng)) return;
    rawRecords.push({
      id: `jp:${idx}`,
      dataset: 'jp',
      name: s.name,
      country: '일본 (JP)',
      region: s.region,
      bandType: 'JP TX SITE',
      address: s.address,
      sourceLabel: 'WAVESPACE JP DB (jp_stations.ts)',
      location: { lat: s.lat, lng: s.lng },
      isUserStation: false,
    });
  });

  // 4. Shortwave Transmitters (16)
  SHORTWAVE_STATIONS.forEach((s, idx) => {
    if (!isValidCoordinates(s.lat, s.lng)) return;
    rawRecords.push({
      id: `sw:${idx}`,
      dataset: 'shortwave',
      name: s.name,
      country: s.country,
      region: s.category === 'domestic' ? 'Domestic (KR)' : s.country,
      category: s.category,
      bandType: 'SW',
      address: s.address,
      sourceLabel: 'WAVESPACE Shortwave DB (shortwave_stations.ts)',
      location: { lat: s.lat, lng: s.lng },
      isUserStation: false,
    });
  });

  // 5. Personal User Stations
  personalStations.forEach((s) => {
    if (!isValidCoordinates(s.location.lat, s.location.lng)) return;
    rawRecords.push({
      id: `user:${s.id}`,
      dataset: 'personal',
      name: s.name,
      country: 'Personal DB',
      region: 'Personal',
      bandType: s.type || 'CUSTOM',
      frequency: s.frequency,
      power: s.power,
      description: s.description,
      logoUrl: s.logoUrl,
      sourceLabel: 'User Personal Database (Local)',
      location: { lat: s.location.lat, lng: s.location.lng },
      isUserStation: true,
      rawUserStationId: s.id,
    });
  });

  // Group co-located stations (within ~110m / 3 decimal places) to compute deterministic visual separation
  const coordBuckets = new Map<string, number[]>();
  rawRecords.forEach((rec, i) => {
    const key = `${rec.location.lat.toFixed(3)},${rec.location.lng.toFixed(3)}`;
    const bucket = coordBuckets.get(key);
    if (bucket) bucket.push(i);
    else coordBuckets.set(key, [i]);
  });

  return rawRecords.map((rec, i) => {
    const key = `${rec.location.lat.toFixed(3)},${rec.location.lng.toFixed(3)}`;
    const bucket = coordBuckets.get(key) || [i];
    const count = bucket.length;

    if (count <= 1) {
      return {
        ...rec,
        displayLocation: rec.location,
        hasCoLocatedPeers: false,
        coLocatedCount: 1,
      };
    }

    const posInBucket = bucket.indexOf(i);
    const angle = (2 * Math.PI * posInBucket) / count;
    // Small ~0.0012° (~130m) visual spread so overlapping markers are individually clickable
    const spread = 0.0012;
    return {
      ...rec,
      displayLocation: {
        lat: rec.location.lat + Math.sin(angle) * spread,
        lng: rec.location.lng + Math.cos(angle) * spread,
      },
      hasCoLocatedPeers: true,
      coLocatedCount: count,
    };
  });
}

export interface StationFilterQuery {
  text?: string;
  dataset?: StationDataset | 'all' | 'favorites';
  bandType?: string;
  country?: string;
  region?: string;
  favoritesSet?: Set<string>;
  sortByDistanceFrom?: Coordinates | null;
}

export function filterStations(
  catalog: StationRecord[],
  query: StationFilterQuery
): StationRecord[] {
  const normSearch = query.text ? normalizeSearchText(query.text) : '';

  const filtered = catalog.filter((st) => {
    if (query.dataset === 'favorites') {
      if (!query.favoritesSet?.has(st.id)) return false;
    } else if (query.dataset && query.dataset !== 'all') {
      if (st.dataset !== query.dataset) return false;
    }

    if (query.bandType && query.bandType !== 'all') {
      if (st.bandType !== query.bandType) return false;
    }

    if (query.country && query.country !== 'all') {
      if (st.country !== query.country) return false;
    }

    if (query.region && query.region !== 'all') {
      if (st.region !== query.region) return false;
    }

    if (normSearch) {
      const haystack = normalizeSearchText(
        [
          st.name,
          st.country,
          st.region,
          st.bandType,
          st.frequency || '',
          st.power || '',
          st.address || '',
          st.description || '',
        ].join(' ')
      );
      if (!haystack.includes(normSearch)) return false;
    }

    return true;
  });

  if (query.sortByDistanceFrom) {
    const ref = query.sortByDistanceFrom;
    return [...filtered].sort(
      (a, b) =>
        calculateDistance(ref.lat, ref.lng, a.location.lat, a.location.lng) -
        calculateDistance(ref.lat, ref.lng, b.location.lat, b.location.lng)
    );
  }

  return filtered;
}

export function getCatalogSummary(catalog: StationRecord[]) {
  return {
    total: catalog.length,
    kr: catalog.filter((s) => s.dataset === 'kr').length,
    krLowPower: catalog.filter((s) => s.dataset === 'kr_low_power').length,
    jp: catalog.filter((s) => s.dataset === 'jp').length,
    shortwave: catalog.filter((s) => s.dataset === 'shortwave').length,
    personal: catalog.filter((s) => s.dataset === 'personal').length,
    coLocatedCount: catalog.filter((s) => s.hasCoLocatedPeers).length,
  };
}
