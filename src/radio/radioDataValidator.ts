import {
  ALL_BROADCAST_STATIONS,
  ALL_TRANSMITTERS,
  STATION_BY_ID,
  TRANSMITTER_BY_ID,
} from '@/src/radio/radioRegistry';
import type { CountryCode, RadioFrequency } from '@/src/radio/stationTypes';

export interface RadioValidationIssue {
  severity: 'error' | 'warning';
  code: string;
  entityId: string;
  message: string;
}

export interface RadioValidationReport {
  ok: boolean;
  errorCount: number;
  warningCount: number;
  issues: RadioValidationIssue[];
}

const VALID_COUNTRY_CODES = new Set<CountryCode>([
  'KR',
  'JP',
  'RU',
  'TW',
  'CN',
  'UZ',
  'GB',
  'FR',
  'US',
  'OTHER',
]);

function isValidFreqRange(f: RadioFrequency): boolean {
  if (!Number.isFinite(f.valueKhz) || f.valueKhz <= 0) return false;
  if (f.band === 'FM') return f.valueKhz >= 64000 && f.valueKhz <= 108500;
  if (f.band === 'AM' || f.band === 'MW') return f.valueKhz >= 520 && f.valueKhz <= 1720;
  if (f.band === 'LW') return f.valueKhz >= 140 && f.valueKhz <= 300;
  if (f.band === 'SW') return f.valueKhz >= 2300 && f.valueKhz <= 30000;
  return true;
}

export function validateRadioRegistry(): RadioValidationReport {
  const issues: RadioValidationIssue[] = [];
  const stationIds = new Set<string>();
  const txIds = new Set<string>();
  const freqIds = new Set<string>();

  for (const st of ALL_BROADCAST_STATIONS) {
    if (stationIds.has(st.id)) {
      issues.push({
        severity: 'error',
        code: 'DUPLICATE_STATION_ID',
        entityId: st.id,
        message: `Duplicate station ID: ${st.id}`,
      });
    }
    stationIds.add(st.id);

    if (!VALID_COUNTRY_CODES.has(st.countryCode)) {
      issues.push({
        severity: 'error',
        code: 'INVALID_COUNTRY_CODE',
        entityId: st.id,
        message: `Invalid country code ${st.countryCode}`,
      });
    }

    for (const tid of st.transmitterIds) {
      if (!TRANSMITTER_BY_ID.has(tid)) {
        issues.push({
          severity: 'error',
          code: 'BROKEN_STATION_TX_LINK',
          entityId: st.id,
          message: `Station ${st.id} references missing transmitter ${tid}`,
        });
      }
    }
  }

  for (const tx of ALL_TRANSMITTERS) {
    if (txIds.has(tx.id)) {
      issues.push({
        severity: 'error',
        code: 'DUPLICATE_TX_ID',
        entityId: tx.id,
        message: `Duplicate transmitter ID: ${tx.id}`,
      });
    }
    txIds.add(tx.id);

    if (!VALID_COUNTRY_CODES.has(tx.countryCode)) {
      issues.push({
        severity: 'error',
        code: 'INVALID_COUNTRY_CODE',
        entityId: tx.id,
        message: `Invalid country code ${tx.countryCode}`,
      });
    }

    if (typeof tx.latitude === 'number' || typeof tx.longitude === 'number') {
      const latOk = typeof tx.latitude === 'number' && tx.latitude >= -90 && tx.latitude <= 90;
      const lngOk = typeof tx.longitude === 'number' && tx.longitude >= -180 && tx.longitude <= 180;
      if (!latOk || !lngOk) {
        issues.push({
          severity: 'error',
          code: 'INVALID_COORDS',
          entityId: tx.id,
          message: `Invalid coordinates (${tx.latitude}, ${tx.longitude})`,
        });
      }
    } else if (tx.coordinateAccuracy !== 'unknown') {
      issues.push({
        severity: 'error',
        code: 'ACCURACY_MISMATCH',
        entityId: tx.id,
        message: `Missing coordinates must have coordinateAccuracy='unknown'`,
      });
    }

    for (const sid of tx.stationIds) {
      if (!STATION_BY_ID.has(sid)) {
        issues.push({
          severity: 'error',
          code: 'BROKEN_TX_STATION_LINK',
          entityId: tx.id,
          message: `Transmitter ${tx.id} references missing station ${sid}`,
        });
      }
    }

    for (const f of tx.frequencies) {
      if (freqIds.has(f.id)) {
        issues.push({
          severity: 'error',
          code: 'DUPLICATE_FREQ_ID',
          entityId: f.id,
          message: `Duplicate frequency ID: ${f.id}`,
        });
      }
      freqIds.add(f.id);

      if (!isValidFreqRange(f)) {
        issues.push({
          severity: 'error',
          code: 'INVALID_FREQ_RANGE',
          entityId: f.id,
          message: `Out-of-range frequency ${f.valueKhz} kHz for band ${f.band}`,
        });
      }
    }
  }

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  return { ok: errorCount === 0, errorCount, warningCount, issues };
}
