export type TileProtocol =
  | 'xyz'
  | 'tms'
  | 'wmts'
  | 'wms'
  | 'arcgis-rest'
  | 'custom-rest'
  | 'tilejson'
  | 'vector-tile';

export type MapRole =
  | 'base'
  | 'overlay'
  | 'imagery'
  | 'terrain'
  | 'elevation-data'
  | 'weather'
  | 'marine'
  | 'transport';

export type ValidationStatus =
  | 'verified'
  | 'unverified'
  | 'experimental'
  | 'restricted'
  | 'deprecated'
  | 'offline'
  | 'authentication-required';

export type MapCategoryId =
  | 'base-maps'
  | 'satellite-aerial'
  | 'terrain-topography'
  | 'elevation-dem'
  | 'hillshade-slope'
  | 'marine-ocean'
  | 'transport-road'
  | 'railway-transit'
  | 'weather-radar'
  | 'geomagnetic-geoscience'
  | 'historical-imagery'
  | 'outdoor-cycling'
  | 'custom-experimental';

export type ApiKeyName =
  | 'VWORLD_API_KEY'
  | 'GOOGLE_MAPS_API_KEY'
  | 'CARTO_KEY'
  | 'MAPBOX_ACCESS_TOKEN'
  | 'MAPTILER_KEY'
  | 'THUNDERFOREST_KEY'
  | 'STADIA_API_KEY'
  | 'LINZ_API_KEY'
  | 'NASA_EARTHDATA_TOKEN'
  | 'OPENWEATHER_API_KEY'
  | 'HERE_API_KEY'
  | 'AZURE_MAPS_KEY'
  | 'GEOAPIFY_KEY'
  | 'JAWG_ACCESS_TOKEN'
  | 'GYEONGGI_CLIMATE_API_KEY';

export type ApiKeyMap = Partial<Record<ApiKeyName, string>>;

export type PricingTier = 'open-free' | 'freemium-key' | 'paid-or-quota' | 'unofficial-check-tos';

export interface MapTileProvider {
  id: string;
  provider: string;
  name: string;
  description?: string;

  protocol: TileProtocol;
  url: string;
  subdomains?: string[];

  categoryIds: MapCategoryId[];
  tags: string[];

  role: MapRole;

  minZoom?: number;
  maxZoom?: number;
  tileSize?: number;
  format?: string;

  projection?: string;
  coordinateOrder?: string;
  yAxis?: 'top-origin' | 'bottom-origin';
  tms?: boolean;
  crossOrigin?: boolean;

  coverage?: string[];
  pricingNote?: PricingTier;

  requiresApiKey: boolean;
  apiKeyName?: ApiKeyName;

  attribution: string;
  attributionUrl?: string;
  officialDocumentation?: string;
  termsNote?: string;

  validationStatus: ValidationStatus;
  httpProbeStatus?: number;
  updatedAt?: string;

  enabled: boolean;
  experimental?: boolean;
  deprecated?: boolean;

  /** Rendering & dynamic adapter options */
  tileFilter?: string;
  defaultOpacity?: number;
  supportsTime?: 'gibs-date' | 'rainviewer-frame';
  supportsLanguage?: 'google' | 'here' | 'jawg';
  googleMapType?: 'roadmap' | 'satellite' | 'terrain';
  wmsLayers?: string;
  tileJsonUrl?: string;
  wmtsCapabilitiesUrl?: string;
  isDataTile?: boolean; // e.g., DEM PNG/TXT raw elevation tiles
  options?: Record<string, unknown>;
}

export interface ActiveOverlayLayer {
  providerId: string;
  visible: boolean;
  opacity: number; // 0..1
}

export interface MapCategoryDefinition {
  id: MapCategoryId;
  labelKo: string;
  labelKp: string;
  labelEn: string;
  labelJa: string;
  labelZhCn: string;
  labelZhTw: string;
  color: string;
  descriptionKo: string;
  descriptionKp: string;
  descriptionEn: string;
}
