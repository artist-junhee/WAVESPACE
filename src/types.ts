import type {
  ActiveOverlayLayer,
  ApiKeyMap,
  MapCategoryId,
  MapRole,
  MapTileProvider,
  TileProtocol,
  ValidationStatus,
} from '@/src/maps/registry/tileMetadata';
import type {
  CoordinateAccuracy,
  CountryCode,
  RadioFrequency,
  VerificationStatus,
} from '@/src/radio/stationTypes';
import type {
  GlobalFacilityLocalizedLabels,
  TransmitterFacilityDetails,
  WorldContinent,
} from '@/src/radio/globalFacilityTypes';

export type {
  ActiveOverlayLayer,
  ApiKeyMap,
  ApiKeyName,
  MapCategoryId,
  MapRole,
  MapTileProvider,
  TileProtocol,
  ValidationStatus,
} from '@/src/maps/registry/tileMetadata';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface RadioStation {
  id: string;
  name: string;
  type: string; // SW, MW, LW, VHF/UHF, AM/MW, FM, etc.
  frequency?: string;
  power?: string;
  location: Coordinates;
  logoUrl?: string;
  description?: string;
  createdAt: number;
}

export interface CalculationResult {
  id: string;
  p1: Coordinates;
  p2: Coordinates;
  p1Label?: string;
  p2Label?: string;
  distanceKm: number;
  distanceMiles: number;
  bearing: number;
  backBearing?: number;
  timestamp: number;
}

export interface AppTheme {
  primaryColor: string;
  lineColor: string;
  fontFamily: string;
  customFontUrl?: string;
}

export type DistanceUnit = 'km' | 'mi' | 'nm';

export type MapClickMode = 'auto' | 'set_p1' | 'set_p2' | 'inspect';

export type StationDataset =
  | 'kr'
  | 'kr_low_power'
  | 'jp'
  | 'ru'
  | 'shortwave'
  | 'global_facilities'
  | 'personal';

export interface StationRecord {
  id: string;
  dataset: StationDataset;
  name: string;
  country: string;
  countryCode?: CountryCode | string;
  continent?: WorldContinent;
  originalName?: string;
  englishName?: string;
  localizedName?: string;
  multilingualLabels?: GlobalFacilityLocalizedLabels;
  region: string;
  subRegion?: string;
  category?: 'domestic' | 'overseas';
  bandType: string;
  frequency?: string;
  power?: string;
  address?: string;
  transmitterLocality?: string;
  description?: string;
  logoUrl?: string;
  callsigns?: string[];
  frequencies?: RadioFrequency[];
  connectedStations?: string[];
  facilityDetails?: TransmitterFacilityDetails;
  coordinateAccuracy?: CoordinateAccuracy;
  coordinateSource?: string;
  verificationStatus?: VerificationStatus;
  sourceUrls?: string[];
  sourceLabel: string;
  location: Coordinates;
  displayLocation: Coordinates;
  hasCoLocatedPeers: boolean;
  coLocatedCount: number;
  isUserStation: boolean;
  rawUserStationId?: string;
}

/** Backward-compatible alias */
export type MapProvider = MapTileProvider;

export interface CustomMapEntry {
  id?: string;
  name: string;
  provider?: string;
  description?: string;
  url: string;
  attribution: string;
  tms?: boolean;
  protocol?: TileProtocol;
  categoryIds?: MapCategoryId[];
  role?: MapRole;
  isOverlay?: boolean;
  minZoom?: number;
  maxZoom?: number;
  coordinateOrder?: string;
  yAxis?: 'top-origin' | 'bottom-origin';
  projection?: string;
  format?: string;
  requiresApiKey?: boolean;
  wmsLayers?: string;
  validationStatus?: ValidationStatus;
}

export interface DxReceptionLog {
  id: string;
  receivedAt: string; // ISO string
  frequency: string;
  mode: string;
  stationName: string;
  stationId?: string;
  rxLocation: Coordinates;
  txLocation: Coordinates;
  rxLabel?: string;
  txLabel?: string;
  distanceKm: number;
  bearing: number;
  backBearing: number;
  sinpo?: string;
  signalResult?: string;
  memo?: string;
  createdAt: number;
}

export interface MapOverlayOptions {
  showStations: boolean;
  visibleDatasets: Record<StationDataset, boolean>;
  showGreatCircle: boolean;
  showAzimuthGrid: boolean;
  showDistanceOnExport: boolean;
  showLongPath: boolean;
}

export interface UserSettings {
  lang: string;
  theme: AppTheme;
  distanceUnit: DistanceUnit;
  activeProviderId: string;
  activeOverlays: ActiveOverlayLayer[];
  favoriteMapIds: string[];
  recentMapIds: string[];
  gibsDate: string; // 'default' or 'YYYY-MM-DD'
  mapOptions: MapOverlayOptions;
  apiKeys: ApiKeyMap;
  /** Legacy v2 fields kept optional for smooth migration */
  vworldApiKey?: string;
  stadiaApiKey?: string;
}

export interface WavespaceBackupPayload {
  app: 'WAVESPACE';
  schemaVersion: number;
  exportedAt: string;
  settings: Partial<UserSettings>;
  stations: RadioStation[];
  favorites: string[];
  history: CalculationResult[];
  dxLogs: DxReceptionLog[];
  customMaps: CustomMapEntry[];
}

export type ToastLevel = 'info' | 'success' | 'warning' | 'error';

export interface ToastMessage {
  id: string;
  level: ToastLevel;
  title: string;
  detail?: string;
}
