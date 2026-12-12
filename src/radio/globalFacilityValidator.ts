import { GLOBAL_TRANSMITTER_FACILITIES } from '@/src/global_facilities';
import type { GlobalFacilityType } from '@/src/radio/globalFacilityTypes';
import { KR_STATIONS } from '@/src/kr_stations';
import { KR_LOW_POWER_STATIONS } from '@/src/kr_low_power_stations';
import { JP_STATIONS } from '@/src/jp_stations';
import { SHORTWAVE_STATIONS } from '@/src/shortwave_stations';
import { RU_STATIONS } from '@/src/ru_stations';
import { calculateDistance, isValidCoordinates } from '@/src/lib/utils';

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
  countriesCount: number;
  errors: string[];
  warnings: string[];
}

export function validateGlobalFacilities(): GlobalFacilityValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const seenIds = new Set<string>();
  const countries = new Set<string>();

  // Collect all existing Phase 1–3 coordinates for collision verification
  const existingCoords: Array<{ label: string; lat: number; lng: number }> = [
    ...KR_STATIONS.map((s) => ({ label: `kr:${s.name}`, lat: s.lat, lng: s.lng })),
    ...KR_LOW_POWER_STATIONS.map((s) => ({ label: `krlp:${s.name}`, lat: s.lat, lng: s.lng })),
    ...JP_STATIONS.map((s) => ({ label: `jp:${s.name}`, lat: s.lat, lng: s.lng })),
    ...SHORTWAVE_STATIONS.map((s) => ({ label: `sw:${s.name}`, lat: s.lat, lng: s.lng })),
    ...RU_STATIONS.map((s) => ({ label: `ru:${s.englishName}`, lat: s.lat, lng: s.lng })),
  ];

  for (const fac of GLOBAL_TRANSMITTER_FACILITIES) {
    // 1. Unique ID check
    if (!fac.id || !fac.id.startsWith('gf-')) {
      errors.push(`Invalid facility ID prefix: ${fac.id}`);
    } else if (seenIds.has(fac.id)) {
      errors.push(`Duplicate global facility ID: ${fac.id}`);
    }
    seenIds.add(fac.id);

    // 2. Scope check: must NOT duplicate Phase 3 countries (KR / JP / RU)
    if (FORBIDDEN_COUNTRY_CODES.has(fac.countryCode)) {
      errors.push(`Forbidden Phase 3 country code in global_facilities: ${fac.id} (${fac.countryCode})`);
    }
    countries.add(fac.countryCode);

    // 3. Strictly NO frequency fields allowed anywhere on record or details
    const keys = [...Object.keys(fac), ...Object.keys(fac.details || {})];
    for (const k of keys) {
      if (/freq|mhz|khz|erp/i.test(k)) {
        errors.push(`Forbidden frequency/ERP key '${k}' found on global facility ${fac.id}`);
      }
    }
    if (
      fac.details.facilityDescription &&
      /\b\d+(?:[.,]\d+)?\s*(?:kHz|MHz|GHz)\b/i.test(fac.details.facilityDescription)
    ) {
      errors.push(`Frequency value leaked into description of ${fac.id}`);
    }

    // 4. Coordinate range check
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

    // 5. Facility type taxonomy check
    if (fac.details.facilityType && !VALID_FACILITY_TYPES.has(fac.details.facilityType)) {
      errors.push(`Invalid facilityType '${fac.details.facilityType}' on ${fac.id}`);
    }

    // 6. Structure height, antenna height, and elevation sanity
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

    // 7. Original Wikipedia URL check
    if (!fac.sourceUrls || fac.sourceUrls.length === 0) {
      errors.push(`Missing sourceUrls on ${fac.id}`);
    } else {
      for (const u of fac.sourceUrls) {
        if (!/^https:\/\/[a-z]{2}\.wikipedia\.org\//i.test(u)) {
          warnings.push(`Non-Wikipedia source URL on ${fac.id}: ${u}`);
        }
      }
    }
  }

  return {
    ok: errors.length === 0,
    totalFacilities: GLOBAL_TRANSMITTER_FACILITIES.length,
    countriesCount: countries.size,
    errors,
    warnings,
  };
}
