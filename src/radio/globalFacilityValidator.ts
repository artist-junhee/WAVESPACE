import { GLOBAL_TRANSMITTER_FACILITIES } from '@/src/global_facilities';
import type { GlobalFacilityType } from '@/src/radio/globalFacilityTypes';
import { SUPPLEMENTAL_FREQUENCIES_BY_ID } from '@/src/radio/supplementalFrequencies';
import { KR_STATIONS } from '@/src/kr_stations';
import { KR_LOW_POWER_STATIONS } from '@/src/kr_low_power_stations';
import { JP_STATIONS } from '@/src/jp_stations';
import { SHORTWAVE_STATIONS } from '@/src/shortwave_stations';
import { RU_STATIONS } from '@/src/ru_stations';
import { calculateDistance, isValidCoordinates } from '@/src/lib/utils';
import type { RadioFrequency } from '@/src/radio/stationTypes';

const VALID_FACILITY_TYPES = new Set<GlobalFacilityType>([
  'broadcast-tower',
  'radio-mast',
  'shortwave-transmitter',
  'mediumwave-transmitter',
  'longwave-transmitter',
  'fm-broadcast-transmitter',
  'international-broadcast-facility',
  'television-broadcast-tower',
  'combined-broadcast-tower',
  'historical-transmitter',
  'other-broadcast-facility',
]);

const FORBIDDEN_COUNTRY_CODES = new Set(['KR', 'JP', 'RU']);

export interface GlobalFacilityValidationReport {
  ok: boolean;
  totalFacilities: number;
  withFrequenciesCount: number;
  totalGlobalChannels: number;
  supplementalSitesCount: number;
  supplementalChannelsCount: number;
  countriesCount: number;
  errors: string[];
  warnings: string[];
}

function validateFrequencyRecord(
  f: RadioFrequency,
  ownerLabel: string,
  seenFreqIds: Set<string>,
  errors: string[]
) {
  if (!f.id || seenFreqIds.has(f.id)) {
    errors.push(`Duplicate or missing frequency ID '${f.id}' on ${ownerLabel}`);
  }
  seenFreqIds.add(f.id);

  if (typeof f.valueKhz !== 'number' || !Number.isFinite(f.valueKhz) || f.valueKhz <= 0) {
    errors.push(`Invalid valueKhz (${f.valueKhz}) on ${ownerLabel} (${f.id})`);
  } else {
    if (f.band === 'FM' && (f.valueKhz < 65000 || f.valueKhz > 108000)) {
      errors.push(`Out-of-range FM valueKhz (${f.valueKhz}) on ${ownerLabel}`);
    } else if ((f.band === 'AM' || f.band === 'MW') && (f.valueKhz < 520 || f.valueKhz > 1710)) {
      errors.push(`Out-of-range AM/MW valueKhz (${f.valueKhz}) on ${ownerLabel}`);
    } else if (f.band === 'LW' && (f.valueKhz < 14 || f.valueKhz > 285)) {
      errors.push(`Out-of-range LW valueKhz (${f.valueKhz}) on ${ownerLabel}`);
    } else if (f.band === 'SW' && (f.valueKhz < 2300 || f.valueKhz > 26100)) {
      errors.push(`Out-of-range SW valueKhz (${f.valueKhz}) on ${ownerLabel}`);
    }
  }

  if (!f.stationName || f.stationName.trim().length < 2 || f.stationName.includes('|')) {
    errors.push(`Invalid stationName '${f.stationName}' on ${ownerLabel} (${f.id})`);
  }

  if (!f.sourceUrls || f.sourceUrls.length === 0 || !f.sourceUrls.every((u) => /^https?:\/\//i.test(u))) {
    errors.push(`Missing or invalid sourceUrls on frequency ${f.id} (${ownerLabel})`);
  }
}

export function validateGlobalFacilities(): GlobalFacilityValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const seenIds = new Set<string>();
  const seenFreqIds = new Set<string>();
  const countries = new Set<string>();
  let withFrequenciesCount = 0;
  let totalGlobalChannels = 0;

  const existingCoords: Array<{ label: string; lat: number; lng: number }> = [
    ...KR_STATIONS.map((s) => ({ label: `kr:${s.name}`, lat: s.lat, lng: s.lng })),
    ...KR_LOW_POWER_STATIONS.map((s) => ({ label: `krlp:${s.name}`, lat: s.lat, lng: s.lng })),
    ...JP_STATIONS.map((s) => ({ label: `jp:${s.name}`, lat: s.lat, lng: s.lng })),
    ...SHORTWAVE_STATIONS.map((s) => ({ label: `sw:${s.name}`, lat: s.lat, lng: s.lng })),
    ...RU_STATIONS.map((s) => ({ label: `ru:${s.englishName}`, lat: s.lat, lng: s.lng })),
  ];

  for (const fac of GLOBAL_TRANSMITTER_FACILITIES) {
    if (!fac.id || !fac.id.startsWith('gf-')) {
      errors.push(`Invalid facility ID prefix: ${fac.id}`);
    } else if (seenIds.has(fac.id)) {
      errors.push(`Duplicate global facility ID: ${fac.id}`);
    }
    seenIds.add(fac.id);

    if (FORBIDDEN_COUNTRY_CODES.has(fac.countryCode)) {
      errors.push(`Forbidden Phase 3 country code in global_facilities: ${fac.id} (${fac.countryCode})`);
    }
    countries.add(fac.countryCode);

    if (!isValidCoordinates(fac.lat, fac.lng)) {
      errors.push(`Invalid WGS-84 coordinates on ${fac.id}: ${fac.lat}, ${fac.lng}`);
    } else {
      for (const ex of existingCoords) {
        const dist = calculateDistance(fac.lat, fac.lng, ex.lat, ex.lng);
        if (dist <= 2.5) {
          errors.push(
            `Duplicate proximity (${dist.toFixed(2)} km) between ${fac.id} (${fac.originalName}) and existing ${ex.label}`
          );
        }
      }
    }

    if (fac.details.facilityType && !VALID_FACILITY_TYPES.has(fac.details.facilityType)) {
      errors.push(`Invalid facilityType '${fac.details.facilityType}' on ${fac.id}`);
    }

    const h = fac.details.structureHeightMeters;
    const ah = fac.details.antennaHeightMeters;
    const elev = fac.details.elevationMeters;
    if (h !== undefined && (h < 10 || h > 700)) {
      errors.push(`Out-of-range structureHeightMeters (${h}) on ${fac.id}`);
    }
    if (ah !== undefined && (ah < 5 || ah > 700)) {
      errors.push(`Out-of-range antennaHeightMeters (${ah}) on ${fac.id}`);
    }
    if (elev !== undefined && (elev < -50 || elev > 5000)) {
      errors.push(`Out-of-range elevationMeters (${elev}) on ${fac.id}`);
    }

    if (!fac.sourceUrls || fac.sourceUrls.length === 0) {
      errors.push(`Missing sourceUrls on ${fac.id}`);
    } else {
      for (const u of fac.sourceUrls) {
        if (!/^https?:\/\//i.test(u)) {
          errors.push(`Invalid source URL on ${fac.id}: ${u}`);
        }
      }
    }

    // Validate attached broadcast frequencies (restored per latest directive)
    if (fac.frequencies && fac.frequencies.length > 0) {
      withFrequenciesCount++;
      totalGlobalChannels += fac.frequencies.length;
      for (const f of fac.frequencies) {
        validateFrequencyRecord(f, fac.id, seenFreqIds, errors);
      }
    }
  }

  // Validate supplemental frequencies for KR low-power, JP, and Shortwave sites
  let supplementalSitesCount = 0;
  let supplementalChannelsCount = 0;
  for (const [txId, list] of Object.entries(SUPPLEMENTAL_FREQUENCIES_BY_ID)) {
    supplementalSitesCount++;
    for (const f of list) {
      supplementalChannelsCount++;
      validateFrequencyRecord(f, `supplemental:${txId}`, seenFreqIds, errors);
    }
  }

  return {
    ok: errors.length === 0,
    totalFacilities: GLOBAL_TRANSMITTER_FACILITIES.length,
    withFrequenciesCount,
    totalGlobalChannels,
    supplementalSitesCount,
    supplementalChannelsCount,
    countriesCount: countries.size,
    errors,
    warnings,
  };
}
