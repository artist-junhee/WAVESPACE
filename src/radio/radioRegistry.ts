import { KR_BROADCAST_STATIONS, KR_TRANSMITTERS, type LinkedRadioTransmitter } from '@/src/radio/krRadioData';
import { JP_BROADCAST_STATIONS, JP_TRANSMITTERS } from '@/src/radio/jpRadioData';
import { RU_BROADCAST_STATIONS, RU_TRANSMITTERS } from '@/src/radio/ruRadioData';
import { SHORTWAVE_STATIONS } from '@/src/shortwave_stations';
import { RADIO_SOURCE_URLS } from '@/src/radio/radioSourceMetadata';
import type {
  CountryCode,
  RadioBroadcastStation,
  RadioFrequency,
  RadioTransmitter,
} from '@/src/radio/stationTypes';

function mapSwCountryCode(country: string): CountryCode {
  if (country.includes('대한민국')) return 'KR';
  if (country.includes('일본')) return 'JP';
  if (country.includes('대만')) return 'TW';
  if (country.includes('중국')) return 'CN';
  if (country.includes('우즈베키스탄')) return 'UZ';
  if (country.includes('영국')) return 'GB';
  if (country.includes('프랑스')) return 'FR';
  if (country.includes('미국')) return 'US';
  return 'OTHER';
}

/**
 * International & domestic Shortwave transmitter sites from untouched shortwave_stations.ts,
 * strictly flagged isInternationalShortwave = true so they never collide with domestic RU/KR/JP tables.
 */
export const SW_TRANSMITTERS: RadioTransmitter[] = SHORTWAVE_STATIONS.map((s, idx) => ({
  id: `sw-tx-legacy-${idx}`,
  stationIds: [],
  countryCode: mapSwCountryCode(s.country),
  region: s.category === 'domestic' ? 'Domestic (KR)' : s.country,
  originalName: s.name,
  localizedName: s.name,
  transmitterAddress: s.address,
  transmitterLocality: s.country,
  latitude: s.lat,
  longitude: s.lng,
  coordinateSource: 'WAVESPACE Built-in Shortwave DB',
  coordinateAccuracy: 'approximate',
  frequencies: [],
  isInternationalShortwave: true,
  legacyDataset: 'shortwave',
  sourceUrls: [RADIO_SOURCE_URLS.WAVESPACE_LEGACY],
  verificationStatus: 'verified',
}));

export const ALL_BROADCAST_STATIONS: RadioBroadcastStation[] = [
  ...KR_BROADCAST_STATIONS,
  ...JP_BROADCAST_STATIONS,
  ...RU_BROADCAST_STATIONS,
];

export const ALL_TRANSMITTERS: RadioTransmitter[] = [
  ...KR_TRANSMITTERS,
  ...JP_TRANSMITTERS,
  ...RU_TRANSMITTERS,
  ...SW_TRANSMITTERS,
];

export const LEGACY_TRANSMITTER_BY_ID: Map<string, LinkedRadioTransmitter> = (() => {
  const map = new Map<string, LinkedRadioTransmitter>();
  for (const tx of [...KR_TRANSMITTERS, ...JP_TRANSMITTERS]) {
    if (tx.legacyId) map.set(tx.legacyId, tx);
  }
  return map;
})();

export const STATION_BY_ID: Map<string, RadioBroadcastStation> = new Map(
  ALL_BROADCAST_STATIONS.map((st) => [st.id, st])
);

export const TRANSMITTER_BY_ID: Map<string, RadioTransmitter> = new Map(
  ALL_TRANSMITTERS.map((tx) => [tx.id, tx])
);

export function getAllNormalizedFrequencies(): RadioFrequency[] {
  const out: RadioFrequency[] = [];
  for (const tx of ALL_TRANSMITTERS) {
    for (const f of tx.frequencies) out.push(f);
  }
  return out;
}

export function getTransmittersByStationId(stationId: string): RadioTransmitter[] {
  const st = STATION_BY_ID.get(stationId);
  if (!st) return [];
  return st.transmitterIds
    .map((id) => TRANSMITTER_BY_ID.get(id))
    .filter((tx): tx is RadioTransmitter => Boolean(tx));
}

export function getRadioRegistryStats() {
  const byCountry = (code: CountryCode) => {
    const stations = ALL_BROADCAST_STATIONS.filter((s) => s.countryCode === code);
    const transmitters = ALL_TRANSMITTERS.filter(
      (t) => t.countryCode === code && !t.isInternationalShortwave
    );
    const frequencies = transmitters.reduce((sum, t) => sum + t.frequencies.length, 0);
    const withCoords = transmitters.filter(
      (t) => typeof t.latitude === 'number' && typeof t.longitude === 'number'
    ).length;
    const exactCoords = transmitters.filter((t) => t.coordinateAccuracy === 'exact').length;
    const approxCoords = transmitters.filter((t) => t.coordinateAccuracy === 'approximate').length;
    const regionalCoords = transmitters.filter((t) => t.coordinateAccuracy === 'regional').length;
    const unknownCoords = transmitters.filter((t) => t.coordinateAccuracy === 'unknown').length;
    const withAddress = transmitters.filter((t) => Boolean(t.transmitterAddress)).length;
    return {
      stations: stations.length,
      transmitters: transmitters.length,
      frequencies,
      withCoords,
      exactCoords,
      approxCoords,
      regionalCoords,
      unknownCoords,
      withAddress,
    };
  };

  return {
    KR: byCountry('KR'),
    JP: byCountry('JP'),
    RU: byCountry('RU'),
    SW: SW_TRANSMITTERS.length,
    totalStations: ALL_BROADCAST_STATIONS.length,
    totalTransmitters: ALL_TRANSMITTERS.length,
    totalFrequencies: getAllNormalizedFrequencies().length,
  };
}
