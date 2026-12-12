export type CountryCode = 'KR' | 'JP' | 'RU' | 'TW' | 'CN' | 'UZ' | 'GB' | 'FR' | 'US' | 'OTHER';

export type VerificationStatus = 'verified' | 'partially-verified' | 'unverified';

export type CoordinateAccuracy = 'exact' | 'approximate' | 'regional' | 'unknown';

export type FrequencyBand = 'FM' | 'AM' | 'MW' | 'LW' | 'SW' | 'OTHER';

export type BroadcastStatus = 'active' | 'inactive' | 'historical' | 'unknown';

export interface RadioFrequency {
  id: string;
  /** Normalized internal frequency in kHz (e.g. FM 89.1 MHz = 89100 kHz, AM 711 kHz = 711 kHz) */
  valueKhz: number;
  band: FrequencyBand;
  broadcastType?: string;
  transmitterId: string;
  stationId: string;
  stationName: string;
  stationOriginalName?: string;
  callsign?: string;
  transmitterPowerKw?: number;
  powerDisplay?: string;
  directional?: boolean;
  status: BroadcastStatus;
  sourceUrls: string[];
  verifiedDate?: string;
}

export interface RadioBroadcastStation {
  id: string;
  countryCode: CountryCode;
  originalName: string;
  englishName?: string;
  localizedName?: string;
  callsign?: string;
  abbreviation?: string;
  stationAddress?: string;
  studioAddress?: string;
  stationType?: string;
  transmitterIds: string[];
  sourceUrls: string[];
  verificationStatus: VerificationStatus;
}

export interface RadioTransmitter {
  id: string;
  stationIds: string[];
  countryCode: CountryCode;
  region: string;
  subRegion?: string;
  originalName: string;
  englishName?: string;
  localizedName?: string;
  transmitterAddress?: string;
  transmitterLocality?: string;
  latitude?: number;
  longitude?: number;
  coordinateSource?: string;
  coordinateAccuracy: CoordinateAccuracy;
  frequencies: RadioFrequency[];
  transmitterPowerKw?: number;
  isLowPower?: boolean;
  isInternationalShortwave?: boolean;
  legacyDataset?: 'kr' | 'kr_low_power' | 'jp' | 'shortwave' | 'ru';
  sourceUrls: string[];
  verificationStatus: VerificationStatus;
}

export function formatFrequencyKhz(valueKhz: number, band: FrequencyBand): string {
  if (band === 'FM' || valueKhz >= 64000) {
    const mhz = valueKhz / 1000;
    const formatted = Number.isInteger(mhz * 10) ? mhz.toFixed(1) : mhz.toFixed(2);
    return `${formatted} MHz`;
  }
  return `${valueKhz.toLocaleString('en-US')} kHz`;
}
