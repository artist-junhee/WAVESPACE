import { KR_STATIONS } from '@/src/kr_stations';
import { KR_LOW_POWER_STATIONS } from '@/src/kr_low_power_stations';
import { JP_STATIONS } from '@/src/jp_stations';
import { SHORTWAVE_STATIONS } from '@/src/shortwave_stations';
import { RU_STATIONS } from '@/src/ru_stations';
import { GLOBAL_TRANSMITTER_FACILITIES } from '@/src/global_facilities';
import type { GlobalFacilityType, WorldContinent } from '@/src/radio/globalFacilityTypes';
import { SUPPLEMENTAL_FREQUENCIES_BY_ID } from '@/src/radio/supplementalFrequencies';
import { KR_TRANSMITTERS } from '@/src/radio/krRadioData';
import { JP_TRANSMITTERS } from '@/src/radio/jpRadioData';
import { LEGACY_TRANSMITTER_BY_ID } from '@/src/radio/radioRegistry';
import { formatFrequencyKhz, type RadioFrequency } from '@/src/radio/stationTypes';
import { getMultilingualSearchTokens } from '@/src/i18n/multilingualNames';
import { getLocalizedAddressSearchTokens } from '@/src/i18n/addressLocalization';
import type { Coordinates, RadioStation, StationDataset, StationRecord } from '@/src/types';
import { calculateDistance, isValidCoordinates } from '@/src/lib/utils';

const DATASET_COLORS: Record<StationDataset, string> = {
  kr: '#38BDF8',              // Sky blue — KR Main TX / Relay
  kr_low_power: '#A855F7',    // Purple — KR Low Power / Community FM
  jp: '#FB7185',              // Rose — Japan Sites
  ru: '#22C55E',              // Emerald — Russia Sites
  global_facilities: '#14B8A6', // Teal — Worldwide Transmitter Facilities (DE/AT/Global)
  shortwave: '#F59E0B',       // Amber — Shortwave Transmitters
  personal: '#F27D26',        // Signal Orange — User Personal Stations
};

function formatFacilityBandBadge(ft?: GlobalFacilityType): string {
  switch (ft) {
    case 'broadcast-tower':
      return 'TOWER';
    case 'radio-mast':
      return 'MAST';
    case 'shortwave-transmitter':
      return 'SW FACILITY';
    case 'mediumwave-transmitter':
      return 'MW FACILITY';
    case 'longwave-transmitter':
      return 'LW FACILITY';
    case 'fm-broadcast-transmitter':
      return 'FM FACILITY';
    case 'international-broadcast-facility':
      return 'INTL TX';
    case 'television-broadcast-tower':
      return 'TV TOWER';
    case 'combined-broadcast-tower':
      return 'MULTI TOWER';
    case 'historical-transmitter':
      return 'HISTORICAL';
    default:
      return 'FACILITY';
  }
}

function resolveGlobalFacilityRegion(countryCode: string, continent: WorldContinent): string {
  if (countryCode === 'DE') return 'Germany (DE)';
  if (countryCode === 'AT') return 'Austria (AT)';
  if (continent === 'Europe') return 'Europe (Other)';
  return continent;
}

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

function summarizeBandType(freqs: RadioFrequency[], fallback: string): string {
  if (!freqs || freqs.length === 0) return fallback;
  const hasFm = freqs.some((f) => f.band === 'FM');
  const hasAm = freqs.some((f) => f.band === 'AM' || f.band === 'MW');
  const hasLw = freqs.some((f) => f.band === 'LW');
  const hasSw = freqs.some((f) => f.band === 'SW');
  const count = [hasFm, hasAm, hasLw, hasSw].filter(Boolean).length;
  if (count >= 2) {
    const parts = [
      hasFm ? 'FM' : null,
      hasAm ? 'AM' : null,
      hasLw ? 'LW' : null,
      hasSw ? 'SW' : null,
    ].filter(Boolean);
    return parts.join('/');
  }
  if (hasSw) return 'SW';
  if (hasLw) return 'LW';
  if (hasAm) return 'AM/MW';
  if (hasFm) return 'FM';
  return fallback;
}

function summarizePrimaryFreq(freqs: RadioFrequency[]): string | undefined {
  if (!freqs || freqs.length === 0) return undefined;
  const first = formatFrequencyKhz(freqs[0].valueKhz, freqs[0].band);
  return freqs.length === 1 ? first : `${first} (+${freqs.length - 1})`;
}

function extractCallsigns(freqs: RadioFrequency[]): string[] | undefined {
  const set = new Set<string>();
  for (const f of freqs) {
    if (f.callsign) set.add(f.callsign);
  }
  return set.size > 0 ? Array.from(set) : undefined;
}

function extractConnectedStations(freqs: RadioFrequency[]): string[] | undefined {
  const set = new Set<string>();
  for (const f of freqs) {
    if (f.stationName) set.add(f.stationName);
    if (f.stationOriginalName) set.add(f.stationOriginalName);
  }
  return set.size > 0 ? Array.from(set) : undefined;
}

/**
 * Search-only Unicode NFC & legacy alias normalization so users typing either
 * standard spellings or historical typos (e.g. "후국오카", "후국쓰") still match.
 */
function normalizeSearchText(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(/후국오카/g, '후쿠오카')
    .replace(/후국쓰/g, '후쿠쓰')
    .trim();
}

/**
 * Builds the unified, validated station catalog from all 4 untouched legacy DBs
 * + expanded KR/JP/RU relational transmitter databases + user personal stations,
 * enriching matched legacy sites in-place (zero duplicate markers) and computing subtle
 * visual offsets ONLY for co-located markers.
 */
export function buildStationCatalog(personalStations: RadioStation[]): StationRecord[] {
  const rawRecords: Omit<StationRecord, 'displayLocation' | 'hasCoLocatedPeers' | 'coLocatedCount'>[] = [];

  // 1. Preserved Legacy KR Main Stations (42) — enriched in-place with Namu Wiki frequencies & addresses
  KR_STATIONS.forEach((s, idx) => {
    if (!isValidCoordinates(s.lat, s.lng)) return;
    const legacyId = `kr:${idx}`;
    const linked = LEGACY_TRANSMITTER_BY_ID.get(legacyId);
    const freqs = linked?.frequencies;
    rawRecords.push({
      id: legacyId,
      dataset: 'kr',
      name: s.name,
      country: '대한민국 (KR)',
      countryCode: 'KR',
      originalName: s.name,
      localizedName: s.name,
      region: s.region,
      subRegion: linked?.subRegion,
      bandType: freqs && freqs.length > 0 ? summarizeBandType(freqs, s.type) : s.type,
      frequency: freqs ? summarizePrimaryFreq(freqs) : undefined,
      address: linked?.transmitterAddress,
      transmitterLocality: linked?.transmitterLocality,
      callsigns: freqs ? extractCallsigns(freqs) : undefined,
      frequencies: freqs,
      connectedStations: freqs ? extractConnectedStations(freqs) : undefined,
      coordinateAccuracy: linked?.coordinateAccuracy || 'exact',
      coordinateSource: linked?.coordinateSource || 'WAVESPACE Built-in KR DB',
      verificationStatus: linked?.verificationStatus || 'verified',
      sourceUrls: linked?.sourceUrls,
      sourceLabel: linked
        ? 'WAVESPACE KR DB + Namu Wiki (Cross-checked)'
        : 'WAVESPACE KR DB (kr_stations.ts)',
      location: { lat: s.lat, lng: s.lng },
      isUserStation: false,
    });
  });

  // 1b. Newly discovered KR transmitters from Namu Wiki (geocoded & not duplicating legacy IDs)
  KR_TRANSMITTERS.forEach((tx) => {
    if (tx.legacyId) return;
    if (typeof tx.latitude !== 'number' || typeof tx.longitude !== 'number') return;
    if (!isValidCoordinates(tx.latitude, tx.longitude)) return;
    const dataset: StationDataset = tx.isLowPower ? 'kr_low_power' : 'kr';
    const regionBucket = tx.isLowPower
      ? tx.region === '수도권' || tx.region === '강원권'
        ? 'Seoul, Gyeonggi & Gangwon'
        : tx.region === '충청권'
          ? 'Chungcheong & Sejong'
          : tx.region === '경상권'
            ? 'Gyeongsang'
            : 'Jeolla & Jeju'
      : tx.region;

    rawRecords.push({
      id: tx.id,
      dataset,
      name: tx.localizedName || tx.originalName,
      country: '대한민국 (KR)',
      countryCode: 'KR',
      originalName: tx.originalName,
      localizedName: tx.localizedName,
      region: regionBucket,
      subRegion: tx.subRegion,
      bandType: summarizeBandType(tx.frequencies, tx.isLowPower ? 'LOW-POWER RELAY' : 'TX SITE'),
      frequency: summarizePrimaryFreq(tx.frequencies),
      address: tx.transmitterAddress,
      transmitterLocality: tx.transmitterLocality,
      callsigns: extractCallsigns(tx.frequencies),
      frequencies: tx.frequencies,
      connectedStations: extractConnectedStations(tx.frequencies),
      coordinateAccuracy: tx.coordinateAccuracy,
      coordinateSource: tx.coordinateSource,
      verificationStatus: tx.verificationStatus,
      sourceUrls: tx.sourceUrls,
      sourceLabel: 'Namu Wiki KR Radio DB (Expanded)',
      location: { lat: tx.latitude, lng: tx.longitude },
      isUserStation: false,
    });
  });

  // 2. Preserved Legacy KR Low Power & Community FM Stations (38)
  KR_LOW_POWER_STATIONS.forEach((s, idx) => {
    if (!isValidCoordinates(s.lat, s.lng)) return;
    const legacyId = `krlp:${idx}`;
    const linked = LEGACY_TRANSMITTER_BY_ID.get(legacyId);
    const supp = SUPPLEMENTAL_FREQUENCIES_BY_ID[legacyId];
    const freqs = linked?.frequencies?.length ? linked.frequencies : supp;
    const isRelay = s.name.includes('중계소') || s.region === 'AFN/Military Relay';
    const mergedUrls = Array.from(
      new Set([...(linked?.sourceUrls || []), ...(supp ? supp.flatMap((f) => f.sourceUrls) : [])])
    );
    rawRecords.push({
      id: legacyId,
      dataset: 'kr_low_power',
      name: s.name,
      country: '대한민국 (KR)',
      countryCode: 'KR',
      originalName: s.name,
      localizedName: s.name,
      region: s.region,
      subRegion: linked?.subRegion,
      bandType: isRelay ? 'LOW-POWER RELAY' : 'COMMUNITY FM',
      frequency: s.freq || (freqs ? summarizePrimaryFreq(freqs) : undefined),
      power: s.power || (freqs?.[0]?.powerDisplay ?? undefined),
      address: s.address || linked?.transmitterAddress,
      transmitterLocality: linked?.transmitterLocality,
      callsigns: freqs ? extractCallsigns(freqs) : undefined,
      frequencies: freqs,
      connectedStations: freqs ? extractConnectedStations(freqs) : undefined,
      coordinateAccuracy: 'exact',
      coordinateSource: 'WAVESPACE Built-in KR Low-Power DB',
      verificationStatus: 'verified',
      sourceUrls: mergedUrls.length > 0 ? mergedUrls : undefined,
      sourceLabel: supp
        ? 'WAVESPACE KR Low-Power DB + KCC/Web Verified'
        : 'WAVESPACE KR Low-Power DB (kr_low_power_stations.ts)',
      location: { lat: s.lat, lng: s.lng },
      isUserStation: false,
    });
  });

  // 3. Preserved Legacy Japan Stations (65) — enriched in-place with Japanese original script & frequencies
  JP_STATIONS.forEach((s, idx) => {
    if (!isValidCoordinates(s.lat, s.lng)) return;
    const legacyId = `jp:${idx}`;
    const linked = LEGACY_TRANSMITTER_BY_ID.get(legacyId);
    const supp = SUPPLEMENTAL_FREQUENCIES_BY_ID[legacyId];
    const freqs = linked?.frequencies?.length ? linked.frequencies : supp;
    const mergedUrls = Array.from(
      new Set([...(linked?.sourceUrls || []), ...(supp ? supp.flatMap((f) => f.sourceUrls) : [])])
    );
    rawRecords.push({
      id: legacyId,
      dataset: 'jp',
      name: s.name,
      country: '일본 (JP)',
      countryCode: 'JP',
      originalName: linked?.originalName,
      englishName: linked?.englishName,
      localizedName: s.name,
      region: s.region,
      subRegion: linked?.subRegion,
      bandType: freqs && freqs.length > 0 ? summarizeBandType(freqs, 'JP TX SITE') : 'JP TX SITE',
      frequency: freqs ? summarizePrimaryFreq(freqs) : undefined,
      address: linked?.transmitterAddress || s.address,
      transmitterLocality: linked?.transmitterLocality,
      callsigns: freqs ? extractCallsigns(freqs) : undefined,
      frequencies: freqs,
      connectedStations: freqs ? extractConnectedStations(freqs) : undefined,
      coordinateAccuracy: linked?.coordinateAccuracy || 'exact',
      coordinateSource: linked?.coordinateSource || 'WAVESPACE Built-in JP DB',
      verificationStatus: linked?.verificationStatus || 'verified',
      sourceUrls: mergedUrls.length > 0 ? mergedUrls : undefined,
      sourceLabel: linked
        ? 'WAVESPACE JP DB + Namu Wiki (Cross-checked)'
        : supp
          ? 'WAVESPACE JP DB + Official/Web Verified'
          : 'WAVESPACE JP DB (jp_stations.ts)',
      location: { lat: s.lat, lng: s.lng },
      isUserStation: false,
    });
  });

  // 3b. Newly discovered Japan transmitters from Namu Wiki (with Japanese original script)
  JP_TRANSMITTERS.forEach((tx) => {
    if (tx.legacyId) return;
    if (typeof tx.latitude !== 'number' || typeof tx.longitude !== 'number') return;
    if (!isValidCoordinates(tx.latitude, tx.longitude)) return;
    rawRecords.push({
      id: tx.id,
      dataset: 'jp',
      name: tx.localizedName || tx.originalName,
      country: '일본 (JP)',
      countryCode: 'JP',
      originalName: tx.originalName,
      englishName: tx.englishName,
      localizedName: tx.localizedName,
      region: tx.region,
      subRegion: tx.subRegion,
      bandType: summarizeBandType(tx.frequencies, 'JP TX SITE'),
      frequency: summarizePrimaryFreq(tx.frequencies),
      address: tx.transmitterAddress,
      transmitterLocality: tx.transmitterLocality,
      callsigns: extractCallsigns(tx.frequencies),
      frequencies: tx.frequencies,
      connectedStations: extractConnectedStations(tx.frequencies),
      coordinateAccuracy: tx.coordinateAccuracy,
      coordinateSource: tx.coordinateSource,
      verificationStatus: tx.verificationStatus,
      sourceUrls: tx.sourceUrls,
      sourceLabel: 'Namu Wiki JP Radio DB (Expanded)',
      location: { lat: tx.latitude, lng: tx.longitude },
      isUserStation: false,
    });
  });

  // 4. Russia Stations (42 Namu Wiki Far East sites + 2 Official RTRS National Hubs)
  RU_STATIONS.forEach((s) => {
    if (!isValidCoordinates(s.lat, s.lng)) return;
    rawRecords.push({
      id: s.id,
      dataset: 'ru',
      name: s.localizedName,
      country: '러시아 (RU)',
      countryCode: 'RU',
      originalName: s.originalName,
      englishName: s.englishName,
      localizedName: s.localizedName,
      region: s.region,
      subRegion: s.subRegion,
      bandType: summarizeBandType(s.frequencies, 'FM'),
      frequency: summarizePrimaryFreq(s.frequencies),
      address: s.transmitterAddress,
      transmitterLocality: s.transmitterLocality,
      frequencies: s.frequencies,
      connectedStations: extractConnectedStations(s.frequencies),
      coordinateAccuracy: s.coordinateAccuracy,
      coordinateSource: s.coordinateSource,
      verificationStatus: s.verificationStatus,
      sourceUrls: s.sourceUrls,
      sourceLabel: s.sourceUrls.some((u) => u.includes('rtrs.ru'))
        ? 'RTRS Official Russia DB (ru_stations.ts)'
        : 'Namu Wiki RU Radio DB (ru_stations.ts)',
      location: { lat: s.lat, lng: s.lng },
      isUserStation: false,
    });
  });

  // 5. Preserved Legacy Shortwave Transmitters (16) — enriched with authoritative verified HF/MW schedules
  SHORTWAVE_STATIONS.forEach((s, idx) => {
    if (!isValidCoordinates(s.lat, s.lng)) return;
    const legacyId = `sw:${idx}`;
    const freqs = SUPPLEMENTAL_FREQUENCIES_BY_ID[legacyId];
    const sourceUrls = freqs
      ? Array.from(new Set(freqs.flatMap((f) => f.sourceUrls)))
      : undefined;
    rawRecords.push({
      id: legacyId,
      dataset: 'shortwave',
      name: s.name,
      country: s.country,
      region: s.category === 'domestic' ? 'Domestic (KR)' : s.country,
      category: s.category,
      bandType: freqs && freqs.length > 0 ? summarizeBandType(freqs, 'SW') : 'SW',
      frequency: freqs ? summarizePrimaryFreq(freqs) : undefined,
      callsigns: freqs ? extractCallsigns(freqs) : undefined,
      frequencies: freqs,
      connectedStations: freqs ? extractConnectedStations(freqs) : undefined,
      address: s.address,
      coordinateAccuracy: 'approximate',
      coordinateSource: 'WAVESPACE Built-in Shortwave DB',
      verificationStatus: 'verified',
      sourceUrls,
      sourceLabel: freqs
        ? 'WAVESPACE Shortwave DB + Official/HFCC Verified'
        : 'WAVESPACE Shortwave DB (shortwave_stations.ts)',
      location: { lat: s.lat, lng: s.lng },
      isUserStation: false,
    });
  });

  // 5b. Non-duplicate Global Broadcast Transmitter Facilities (DE / AT / Worldwide + verified broadcast frequencies)
  GLOBAL_TRANSMITTER_FACILITIES.forEach((fac) => {
    if (!isValidCoordinates(fac.lat, fac.lng)) return;
    const regionGroup = resolveGlobalFacilityRegion(fac.countryCode, fac.continent);
    const freqs = fac.frequencies && fac.frequencies.length > 0 ? fac.frequencies : undefined;
    const allSourceUrls = Array.from(
      new Set([...fac.sourceUrls, ...(freqs ? freqs.flatMap((f) => f.sourceUrls) : [])])
    );
    rawRecords.push({
      id: fac.id,
      dataset: 'global_facilities',
      name: fac.originalName,
      country: fac.countryCode,
      countryCode: fac.countryCode,
      continent: fac.continent,
      originalName: fac.originalName,
      englishName: fac.englishName,
      localizedName: fac.localizedNames?.ko || fac.englishName || fac.originalName,
      multilingualLabels: fac.localizedNames,
      region: regionGroup,
      subRegion: fac.region,
      bandType: freqs
        ? summarizeBandType(freqs, formatFacilityBandBadge(fac.details.facilityType))
        : formatFacilityBandBadge(fac.details.facilityType),
      frequency: freqs ? summarizePrimaryFreq(freqs) : undefined,
      callsigns: freqs ? extractCallsigns(freqs) : undefined,
      frequencies: freqs,
      connectedStations: freqs ? extractConnectedStations(freqs) : undefined,
      address: fac.address,
      transmitterLocality: fac.locality,
      coordinateAccuracy: fac.coordinateAccuracy,
      coordinateSource: fac.coordinateSource,
      verificationStatus: fac.verificationStatus,
      sourceUrls: allSourceUrls,
      sourceLabel:
        fac.details.sourceLanguage === 'de'
          ? 'Wikipedia (DE) / BNetzA / ORS / Wikidata'
          : 'Wikipedia (EN) / Official Regulators / Wikidata',
      facilityDetails: fac.details,
      location: { lat: fac.lat, lng: fac.lng },
      isUserStation: false,
    });
  });

  // 6. Personal User Stations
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
      const target = query.bandType.toUpperCase();
      const matchesDirect = st.bandType.toUpperCase() === target;
      const matchesFreqs =
        (target === 'FM' && st.frequencies?.some((f) => f.band === 'FM')) ||
        ((target === 'AM/MW' || target === 'AM') &&
          st.frequencies?.some((f) => f.band === 'AM' || f.band === 'MW')) ||
        (target === 'LW' && st.frequencies?.some((f) => f.band === 'LW')) ||
        (target === 'SW' && st.frequencies?.some((f) => f.band === 'SW'));
      if (!matchesDirect && !matchesFreqs) return false;
    }

    if (query.country && query.country !== 'all') {
      if (st.country !== query.country && st.countryCode !== query.country) return false;
    }

    if (query.region && query.region !== 'all') {
      if (st.region !== query.region) return false;
    }

    if (normSearch) {
      const freqTokens = st.frequencies
        ? st.frequencies
            .map((f) => {
              const formatted = formatFrequencyKhz(f.valueKhz, f.band);
              return `${formatted} ${f.valueKhz} ${f.band} ${f.stationName} ${f.stationOriginalName || ''} ${f.callsign || ''}`;
            })
            .join(' ')
        : '';

      const haystack = normalizeSearchText(
        [
          st.name,
          st.originalName || '',
          st.englishName || '',
          st.localizedName || '',
          st.country,
          st.countryCode || '',
          st.region,
          st.subRegion || '',
          st.bandType,
          st.frequency || '',
          st.power || '',
          st.address || '',
          st.transmitterLocality || '',
          st.description || '',
          st.callsigns?.join(' ') || '',
          getMultilingualSearchTokens(st),
          getLocalizedAddressSearchTokens(st),
          freqTokens,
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
    ru: catalog.filter((s) => s.dataset === 'ru').length,
    globalFacilities: catalog.filter((s) => s.dataset === 'global_facilities').length,
    shortwave: catalog.filter((s) => s.dataset === 'shortwave').length,
    personal: catalog.filter((s) => s.dataset === 'personal').length,
    coLocatedCount: catalog.filter((s) => s.hasCoLocatedPeers).length,
  };
}
