import type { CoordinateAccuracy, RadioFrequency, VerificationStatus } from '@/src/radio/stationTypes';

export type GlobalFacilityType =
  | 'broadcast-tower'
  | 'radio-mast'
  | 'shortwave-transmitter'
  | 'mediumwave-transmitter'
  | 'longwave-transmitter'
  | 'fm-broadcast-transmitter'
  | 'international-broadcast-facility'
  | 'television-broadcast-tower'
  | 'combined-broadcast-tower'
  | 'historical-transmitter'
  | 'other-broadcast-facility';

export type FacilityOperatingStatus = 'active' | 'inactive' | 'historical' | 'unknown';

export type WorldContinent =
  | 'Europe'
  | 'Asia'
  | 'North America'
  | 'South America'
  | 'Oceania'
  | 'Africa';

/**
 * Supplemental facility engineering & structural attributes (Section 9).
 * Deliberately excludes frequency fields and avoids duplicating base StationRecord fields.
 */
export interface TransmitterFacilityDetails {
  formerNames?: string[];
  facilityType?: GlobalFacilityType;
  structureHeightMeters?: number;
  antennaHeightMeters?: number;
  elevationMeters?: number;
  antennaType?: string;
  structureType?: string;
  operator?: string;
  owner?: string;
  yearBuilt?: number;
  yearOperational?: number;
  yearDecommissioned?: number;
  operatingStatus?: FacilityOperatingStatus;
  facilityDescription?: string;
  imageUrls?: string[];
  officialWebsite?: string;
  relatedFacilityIds?: string[];
  wikidataId?: string;
  sourceLanguage?: string;
}

export interface GlobalFacilityLocalizedLabels {
  ko?: string;
  en?: string;
  ja?: string;
  zhCN?: string;
  zhTW?: string;
  de?: string;
}

/**
 * Dedicated record structure for non-duplicate international broadcast transmitter facilities
 * (Germany, Austria, Europe, Asia, Americas, Oceania, Africa).
 * Includes verified normalized broadcast frequencies (kHz) when confirmed from authoritative sources.
 */
export interface GlobalTransmitterFacility {
  id: string;
  countryCode: string;
  continent: WorldContinent;
  region: string;
  originalName: string;
  englishName: string;
  localizedNames?: GlobalFacilityLocalizedLabels;
  address?: string;
  locality?: string;
  lat: number;
  lng: number;
  coordinateAccuracy: CoordinateAccuracy;
  coordinateSource: string;
  verificationStatus: VerificationStatus;
  sourceUrls: string[];
  frequencies?: RadioFrequency[];
  details: TransmitterFacilityDetails;
}
