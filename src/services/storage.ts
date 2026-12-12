import type {
  ActiveOverlayLayer,
  ApiKeyMap,
  AppTheme,
  CalculationResult,
  CustomMapEntry,
  DistanceUnit,
  DxReceptionLog,
  MapCategoryId,
  MapOverlayOptions,
  MapRole,
  RadioStation,
  TileProtocol,
  UserSettings,
  WavespaceBackupPayload,
} from '@/src/types';
import { DEFAULT_PROVIDER_ID } from '@/src/constants';
import { isValidCoordinates, isValidHttpUrl, isValidTileUrl } from '@/src/lib/utils';

export const SCHEMA_VERSION = 3;

export const STORAGE_KEYS = {
  // Original v1 keys — preserved verbatim for 100% backward compatibility
  HISTORY: 'wavespace-history',
  STATIONS: 'wavespace-stations',
  CUSTOM_MAPS: 'wavespace-custom-maps',
  // Extended v2/v3 keys
  SCHEMA_VERSION: 'wavespace-schema-version',
  SETTINGS: 'wavespace-settings',
  FAVORITES: 'wavespace-favorites',
  DX_LOGS: 'wavespace-dx-logs',
} as const;

export const DEFAULT_THEME: AppTheme = {
  primaryColor: '#F27D26',
  lineColor: '#00FF88',
  fontFamily: '"Pretendard Variable", Pretendard, sans-serif',
};

export const DEFAULT_MAP_OPTIONS: MapOverlayOptions = {
  showStations: true,
  visibleDatasets: {
    kr: true,
    kr_low_power: true,
    jp: true,
    ru: true,
    shortwave: true,
    global_facilities: true,
    personal: true,
  },
  showGreatCircle: true,
  showAzimuthGrid: false,
  showDistanceOnExport: true,
  showLongPath: false,
};

export const DEFAULT_SETTINGS: UserSettings = {
  lang: 'KR',
  theme: DEFAULT_THEME,
  distanceUnit: 'km',
  activeProviderId: DEFAULT_PROVIDER_ID,
  activeOverlays: [],
  favoriteMapIds: ['osm-dark', 'vworld-base', 'gsi-std', 'esri-satellite'],
  recentMapIds: ['osm-dark'],
  gibsDate: 'default',
  mapOptions: DEFAULT_MAP_OPTIONS,
  apiKeys: {},
};

export interface StorageLoadResult<T> {
  data: T;
  corrupted: boolean;
}

function safeReadRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSaveJson(key: string, value: unknown): { ok: boolean; error?: string } {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Storage write failed';
    return { ok: false, error: message };
  }
}

function backupCorruptKey(key: string, raw: string) {
  try {
    window.localStorage.setItem(`${key}-corrupt-backup`, raw);
  } catch {
    // Ignore quota failure when backing up corrupt blob
  }
}

function safeParseJson<T>(key: string, fallback: T): StorageLoadResult<T> {
  const raw = safeReadRaw(key);
  if (!raw) return { data: fallback, corrupted: false };
  try {
    const parsed = JSON.parse(raw) as T;
    return { data: parsed, corrupted: false };
  } catch {
    backupCorruptKey(key, raw);
    return { data: fallback, corrupted: true };
  }
}

function sanitizeStation(raw: unknown): RadioStation | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const loc = r.location as Record<string, unknown> | undefined;
  const lat = typeof loc?.lat === 'number' ? loc.lat : Number(loc?.lat);
  const lng = typeof loc?.lng === 'number' ? loc.lng : Number(loc?.lng);
  if (!isValidCoordinates(lat, lng)) return null;

  const logoUrl =
    typeof r.logoUrl === 'string' && isValidHttpUrl(r.logoUrl) ? r.logoUrl.trim() : undefined;

  return {
    id:
      typeof r.id === 'string' && r.id.trim()
        ? r.id
        : `st-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: typeof r.name === 'string' && r.name.trim() ? r.name.trim() : 'Unnamed Station',
    type: typeof r.type === 'string' && r.type.trim() ? r.type.trim() : 'VHF/UHF',
    frequency: typeof r.frequency === 'string' && r.frequency.trim() ? r.frequency.trim() : undefined,
    power: typeof r.power === 'string' && r.power.trim() ? r.power.trim() : undefined,
    location: { lat, lng },
    logoUrl,
    description:
      typeof r.description === 'string' && r.description.trim() ? r.description.trim() : undefined,
    createdAt:
      typeof r.createdAt === 'number' && Number.isFinite(r.createdAt) ? r.createdAt : Date.now(),
  };
}

function sanitizeHistoryItem(raw: unknown): CalculationResult | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const p1 = r.p1 as Record<string, unknown> | undefined;
  const p2 = r.p2 as Record<string, unknown> | undefined;
  const p1Lat = Number(p1?.lat);
  const p1Lng = Number(p1?.lng);
  const p2Lat = Number(p2?.lat);
  const p2Lng = Number(p2?.lng);
  if (!isValidCoordinates(p1Lat, p1Lng) || !isValidCoordinates(p2Lat, p2Lng)) return null;

  const distanceKm = Number(r.distanceKm);
  const bearing = Number(r.bearing);
  if (!Number.isFinite(distanceKm) || !Number.isFinite(bearing)) return null;

  return {
    id: typeof r.id === 'string' && r.id ? r.id : `${p1Lat}-${p1Lng}-${p2Lat}-${p2Lng}`,
    p1: { lat: p1Lat, lng: p1Lng },
    p2: { lat: p2Lat, lng: p2Lng },
    p1Label: typeof r.p1Label === 'string' ? r.p1Label : undefined,
    p2Label: typeof r.p2Label === 'string' ? r.p2Label : undefined,
    distanceKm,
    distanceMiles: Number.isFinite(Number(r.distanceMiles))
      ? Number(r.distanceMiles)
      : distanceKm * 0.621371,
    bearing,
    backBearing: Number.isFinite(Number(r.backBearing)) ? Number(r.backBearing) : undefined,
    timestamp:
      typeof r.timestamp === 'number' && Number.isFinite(r.timestamp) ? r.timestamp : Date.now(),
  };
}

const VALID_PROTOCOLS: TileProtocol[] = [
  'xyz',
  'tms',
  'wmts',
  'wms',
  'arcgis-rest',
  'custom-rest',
  'tilejson',
  'vector-tile',
];

function sanitizeCustomMap(raw: unknown): CustomMapEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const name = typeof r.name === 'string' ? r.name.trim() : '';
  const url = typeof r.url === 'string' ? r.url.trim() : '';
  const protocol: TileProtocol =
    typeof r.protocol === 'string' && (VALID_PROTOCOLS as string[]).includes(r.protocol)
      ? (r.protocol as TileProtocol)
      : r.tms
        ? 'tms'
        : 'xyz';

  if (!name) return null;
  if (protocol === 'wms') {
    if (!isValidHttpUrl(url)) return null;
  } else if (!isValidTileUrl(url)) {
    return null;
  }

  return {
    id:
      typeof r.id === 'string' && r.id
        ? r.id
        : `custom-${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    provider: typeof r.provider === 'string' ? r.provider.trim() : undefined,
    description: typeof r.description === 'string' ? r.description.trim() : undefined,
    url,
    attribution: typeof r.attribution === 'string' ? r.attribution.trim() : '',
    tms: Boolean(r.tms) || protocol === 'tms',
    protocol,
    categoryIds: Array.isArray(r.categoryIds)
      ? (r.categoryIds.filter((c): c is MapCategoryId => typeof c === 'string') as MapCategoryId[])
      : undefined,
    role: typeof r.role === 'string' ? (r.role as MapRole) : undefined,
    isOverlay: Boolean(r.isOverlay),
    minZoom: typeof r.minZoom === 'number' ? r.minZoom : undefined,
    maxZoom: typeof r.maxZoom === 'number' ? r.maxZoom : undefined,
    coordinateOrder: typeof r.coordinateOrder === 'string' ? r.coordinateOrder : undefined,
    yAxis: r.yAxis === 'bottom-origin' || r.yAxis === 'top-origin' ? r.yAxis : undefined,
    projection: typeof r.projection === 'string' ? r.projection : undefined,
    format: typeof r.format === 'string' ? r.format : undefined,
    requiresApiKey: Boolean(r.requiresApiKey),
    wmsLayers: typeof r.wmsLayers === 'string' ? r.wmsLayers : undefined,
  };
}

function sanitizeDxLog(raw: unknown): DxReceptionLog | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const rx = r.rxLocation as Record<string, unknown> | undefined;
  const tx = r.txLocation as Record<string, unknown> | undefined;
  const rxLat = Number(rx?.lat);
  const rxLng = Number(rx?.lng);
  const txLat = Number(tx?.lat);
  const txLng = Number(tx?.lng);
  if (!isValidCoordinates(rxLat, rxLng) || !isValidCoordinates(txLat, txLng)) return null;

  return {
    id:
      typeof r.id === 'string' && r.id
        ? r.id
        : `dx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    receivedAt:
      typeof r.receivedAt === 'string' && r.receivedAt ? r.receivedAt : new Date().toISOString(),
    frequency: typeof r.frequency === 'string' ? r.frequency.trim() : '',
    mode: typeof r.mode === 'string' && r.mode.trim() ? r.mode.trim() : 'FM',
    stationName:
      typeof r.stationName === 'string' && r.stationName.trim()
        ? r.stationName.trim()
        : 'Unknown Station',
    stationId: typeof r.stationId === 'string' ? r.stationId : undefined,
    rxLocation: { lat: rxLat, lng: rxLng },
    txLocation: { lat: txLat, lng: txLng },
    rxLabel: typeof r.rxLabel === 'string' ? r.rxLabel : undefined,
    txLabel: typeof r.txLabel === 'string' ? r.txLabel : undefined,
    distanceKm: Number.isFinite(Number(r.distanceKm)) ? Number(r.distanceKm) : 0,
    bearing: Number.isFinite(Number(r.bearing)) ? Number(r.bearing) : 0,
    backBearing: Number.isFinite(Number(r.backBearing)) ? Number(r.backBearing) : 0,
    sinpo: typeof r.sinpo === 'string' ? r.sinpo.trim() : undefined,
    signalResult: typeof r.signalResult === 'string' ? r.signalResult.trim() : undefined,
    memo: typeof r.memo === 'string' ? r.memo.trim() : undefined,
    createdAt:
      typeof r.createdAt === 'number' && Number.isFinite(r.createdAt) ? r.createdAt : Date.now(),
  };
}

function sanitizeOverlays(raw: unknown): ActiveOverlayLayer[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: ActiveOverlayLayer[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const o = item as Record<string, unknown>;
    if (typeof o.providerId !== 'string' || !o.providerId || seen.has(o.providerId)) continue;
    seen.add(o.providerId);
    const op = typeof o.opacity === 'number' && Number.isFinite(o.opacity) ? o.opacity : 0.75;
    out.push({
      providerId: o.providerId,
      visible: o.visible !== false,
      opacity: Math.max(0.05, Math.min(1, op)),
    });
  }
  return out;
}

export interface InitialHydratedState {
  settings: UserSettings;
  stations: RadioStation[];
  history: CalculationResult[];
  customMaps: CustomMapEntry[];
  favorites: string[];
  dxLogs: DxReceptionLog[];
  corruptedKeys: string[];
  migratedFromVersion: number | null;
}

export function hydratePersistedState(): InitialHydratedState {
  const corruptedKeys: string[] = [];

  const prevVersionRaw = safeReadRaw(STORAGE_KEYS.SCHEMA_VERSION);
  const prevVersion = prevVersionRaw ? Number(prevVersionRaw) : 1;
  const migratedFromVersion = prevVersion < SCHEMA_VERSION ? prevVersion : null;

  const stRes = safeParseJson<unknown[]>(STORAGE_KEYS.STATIONS, []);
  if (stRes.corrupted) corruptedKeys.push(STORAGE_KEYS.STATIONS);
  const stations = Array.isArray(stRes.data)
    ? stRes.data.map(sanitizeStation).filter((s): s is RadioStation => s !== null)
    : [];

  const histRes = safeParseJson<unknown[]>(STORAGE_KEYS.HISTORY, []);
  if (histRes.corrupted) corruptedKeys.push(STORAGE_KEYS.HISTORY);
  const history = Array.isArray(histRes.data)
    ? histRes.data
        .map(sanitizeHistoryItem)
        .filter((h): h is CalculationResult => h !== null)
        .slice(0, 50)
    : [];

  const cmRes = safeParseJson<unknown[]>(STORAGE_KEYS.CUSTOM_MAPS, []);
  if (cmRes.corrupted) corruptedKeys.push(STORAGE_KEYS.CUSTOM_MAPS);
  const customMaps = Array.isArray(cmRes.data)
    ? cmRes.data.map(sanitizeCustomMap).filter((c): c is CustomMapEntry => c !== null)
    : [];

  const favRes = safeParseJson<unknown[]>(STORAGE_KEYS.FAVORITES, []);
  if (favRes.corrupted) corruptedKeys.push(STORAGE_KEYS.FAVORITES);
  const favorites = Array.isArray(favRes.data)
    ? Array.from(new Set(favRes.data.filter((x): x is string => typeof x === 'string' && x.length > 0)))
    : [];

  const logRes = safeParseJson<unknown[]>(STORAGE_KEYS.DX_LOGS, []);
  if (logRes.corrupted) corruptedKeys.push(STORAGE_KEYS.DX_LOGS);
  const dxLogs = Array.isArray(logRes.data)
    ? logRes.data.map(sanitizeDxLog).filter((l): l is DxReceptionLog => l !== null)
    : [];

  const setRes = safeParseJson<Partial<UserSettings>>(STORAGE_KEYS.SETTINGS, {});
  if (setRes.corrupted) corruptedKeys.push(STORAGE_KEYS.SETTINGS);
  const rawSet = setRes.data && typeof setRes.data === 'object' ? setRes.data : {};

  const validUnit: DistanceUnit =
    rawSet.distanceUnit === 'mi' || rawSet.distanceUnit === 'nm' || rawSet.distanceUnit === 'km'
      ? rawSet.distanceUnit
      : DEFAULT_SETTINGS.distanceUnit;

  // Migrate v2 vworldApiKey/stadiaApiKey smoothly into unified apiKeys map
  const migratedApiKeys: ApiKeyMap = {
    ...(rawSet.apiKeys && typeof rawSet.apiKeys === 'object' ? rawSet.apiKeys : {}),
  };
  if (typeof rawSet.vworldApiKey === 'string' && rawSet.vworldApiKey.trim() && !migratedApiKeys.VWORLD_API_KEY) {
    migratedApiKeys.VWORLD_API_KEY = rawSet.vworldApiKey.trim();
  }
  if (typeof rawSet.stadiaApiKey === 'string' && rawSet.stadiaApiKey.trim() && !migratedApiKeys.STADIA_API_KEY) {
    migratedApiKeys.STADIA_API_KEY = rawSet.stadiaApiKey.trim();
  }

  const favoriteMapIds = Array.isArray(rawSet.favoriteMapIds)
    ? Array.from(new Set(rawSet.favoriteMapIds.filter((x): x is string => typeof x === 'string')))
    : DEFAULT_SETTINGS.favoriteMapIds;

  const recentMapIds = Array.isArray(rawSet.recentMapIds)
    ? Array.from(new Set(rawSet.recentMapIds.filter((x): x is string => typeof x === 'string'))).slice(0, 12)
    : DEFAULT_SETTINGS.recentMapIds;

  const settings: UserSettings = {
    lang: typeof rawSet.lang === 'string' && rawSet.lang ? rawSet.lang : DEFAULT_SETTINGS.lang,
    theme: {
      primaryColor:
        typeof rawSet.theme?.primaryColor === 'string'
          ? rawSet.theme.primaryColor
          : DEFAULT_THEME.primaryColor,
      lineColor:
        typeof rawSet.theme?.lineColor === 'string'
          ? rawSet.theme.lineColor
          : DEFAULT_THEME.lineColor,
      fontFamily:
        typeof rawSet.theme?.fontFamily === 'string'
          ? rawSet.theme.fontFamily
          : DEFAULT_THEME.fontFamily,
      customFontUrl:
        typeof rawSet.theme?.customFontUrl === 'string' ? rawSet.theme.customFontUrl : undefined,
    },
    distanceUnit: validUnit,
    activeProviderId:
      typeof rawSet.activeProviderId === 'string' && rawSet.activeProviderId
        ? rawSet.activeProviderId
        : DEFAULT_PROVIDER_ID,
    activeOverlays: sanitizeOverlays(rawSet.activeOverlays),
    favoriteMapIds,
    recentMapIds,
    gibsDate: typeof rawSet.gibsDate === 'string' && rawSet.gibsDate ? rawSet.gibsDate : 'default',
    mapOptions: {
      showStations: rawSet.mapOptions?.showStations ?? DEFAULT_MAP_OPTIONS.showStations,
      visibleDatasets: {
        kr: rawSet.mapOptions?.visibleDatasets?.kr ?? true,
        kr_low_power: rawSet.mapOptions?.visibleDatasets?.kr_low_power ?? true,
        jp: rawSet.mapOptions?.visibleDatasets?.jp ?? true,
        ru: rawSet.mapOptions?.visibleDatasets?.ru ?? true,
        shortwave: rawSet.mapOptions?.visibleDatasets?.shortwave ?? true,
        global_facilities: rawSet.mapOptions?.visibleDatasets?.global_facilities ?? true,
        personal: rawSet.mapOptions?.visibleDatasets?.personal ?? true,
      },
      showGreatCircle: rawSet.mapOptions?.showGreatCircle ?? DEFAULT_MAP_OPTIONS.showGreatCircle,
      showAzimuthGrid: rawSet.mapOptions?.showAzimuthGrid ?? DEFAULT_MAP_OPTIONS.showAzimuthGrid,
      showDistanceOnExport:
        rawSet.mapOptions?.showDistanceOnExport ?? DEFAULT_MAP_OPTIONS.showDistanceOnExport,
      showLongPath: rawSet.mapOptions?.showLongPath ?? DEFAULT_MAP_OPTIONS.showLongPath,
    },
    apiKeys: migratedApiKeys,
  };

  safeSaveJson(STORAGE_KEYS.SCHEMA_VERSION, SCHEMA_VERSION);

  return {
    settings,
    stations,
    history,
    customMaps,
    favorites,
    dxLogs,
    corruptedKeys,
    migratedFromVersion,
  };
}

export function buildBackupPayload(params: {
  settings: UserSettings;
  stations: RadioStation[];
  favorites: string[];
  history: CalculationResult[];
  dxLogs: DxReceptionLog[];
  customMaps: CustomMapEntry[];
}): WavespaceBackupPayload {
  // Never export sensitive API keys in backup JSON files
  const { apiKeys: _keys, vworldApiKey: _v, stadiaApiKey: _s, ...safeSettings } = params.settings;
  return {
    app: 'WAVESPACE',
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    settings: safeSettings,
    stations: params.stations,
    favorites: params.favorites,
    history: params.history,
    dxLogs: params.dxLogs,
    customMaps: params.customMaps,
  };
}

export interface ParsedBackupResult {
  valid: boolean;
  error?: string;
  stations: RadioStation[];
  favorites: string[];
  history: CalculationResult[];
  dxLogs: DxReceptionLog[];
  customMaps: CustomMapEntry[];
  settings?: Partial<UserSettings>;
}

export function parseBackupJson(rawText: string): ParsedBackupResult {
  try {
    const obj = JSON.parse(rawText) as Record<string, unknown>;
    if (!obj || typeof obj !== 'object' || obj.app !== 'WAVESPACE') {
      return {
        valid: false,
        error: 'Not a valid WAVESPACE backup file',
        stations: [],
        favorites: [],
        history: [],
        dxLogs: [],
        customMaps: [],
      };
    }
    const stations = Array.isArray(obj.stations)
      ? obj.stations.map(sanitizeStation).filter((s): s is RadioStation => s !== null)
      : [];
    const history = Array.isArray(obj.history)
      ? obj.history.map(sanitizeHistoryItem).filter((h): h is CalculationResult => h !== null)
      : [];
    const customMaps = Array.isArray(obj.customMaps)
      ? obj.customMaps.map(sanitizeCustomMap).filter((c): c is CustomMapEntry => c !== null)
      : [];
    const favorites = Array.isArray(obj.favorites)
      ? Array.from(new Set(obj.favorites.filter((f): f is string => typeof f === 'string')))
      : [];
    const dxLogs = Array.isArray(obj.dxLogs)
      ? obj.dxLogs.map(sanitizeDxLog).filter((d): d is DxReceptionLog => d !== null)
      : [];
    const settings =
      obj.settings && typeof obj.settings === 'object'
        ? (obj.settings as Partial<UserSettings>)
        : undefined;

    return { valid: true, stations, favorites, history, dxLogs, customMaps, settings };
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : 'Failed to parse JSON',
      stations: [],
      favorites: [],
      history: [],
      dxLogs: [],
      customMaps: [],
    };
  }
}
