import type { ApiKeyMap, ApiKeyName, MapTileProvider } from '@/src/maps/registry/tileMetadata';

export interface ApiKeyDescriptor {
  key: ApiKeyName;
  envVar: string;
  label: string;
  provider: string;
  docsUrl: string;
  isPublicClientKey: boolean;
}

export const API_KEY_DESCRIPTORS: ApiKeyDescriptor[] = [
  {
    key: 'VWORLD_API_KEY',
    envVar: 'VITE_VWORLD_API_KEY',
    label: 'VWorld API Key (KR)',
    provider: 'VWorld',
    docsUrl: 'https://www.vworld.kr/dev/v4api.do',
    isPublicClientKey: true,
  },
  {
    key: 'GOOGLE_MAPS_API_KEY',
    envVar: 'VITE_GOOGLE_MAPS_API_KEY',
    label: 'Google Maps Map Tiles API Key',
    provider: 'Google Maps (Official)',
    docsUrl: 'https://developers.google.com/maps/documentation/tile/overview',
    isPublicClientKey: true,
  },
  {
    key: 'CARTO_KEY',
    envVar: 'VITE_CARTO_KEY',
    label: 'CARTO Basemaps Key',
    provider: 'CARTO',
    docsUrl: 'https://docs.carto.com/',
    isPublicClientKey: true,
  },
  {
    key: 'STADIA_API_KEY',
    envVar: 'VITE_STADIA_API_KEY',
    label: 'Stadia Maps API Key',
    provider: 'Stadia Maps',
    docsUrl: 'https://docs.stadiamaps.com/authentication/',
    isPublicClientKey: true,
  },
  {
    key: 'MAPBOX_ACCESS_TOKEN',
    envVar: 'VITE_MAPBOX_ACCESS_TOKEN',
    label: 'Mapbox Access Token',
    provider: 'Mapbox',
    docsUrl: 'https://docs.mapbox.com/api/maps/raster-tiles/',
    isPublicClientKey: true,
  },
  {
    key: 'MAPTILER_KEY',
    envVar: 'VITE_MAPTILER_KEY',
    label: 'MapTiler Cloud Key',
    provider: 'MapTiler',
    docsUrl: 'https://docs.maptiler.com/cloud/api/tiles/',
    isPublicClientKey: true,
  },
  {
    key: 'THUNDERFOREST_KEY',
    envVar: 'VITE_THUNDERFOREST_KEY',
    label: 'Thunderforest API Key',
    provider: 'Thunderforest',
    docsUrl: 'https://www.thunderforest.com/docs/apikeys/',
    isPublicClientKey: true,
  },
  {
    key: 'LINZ_API_KEY',
    envVar: 'VITE_LINZ_API_KEY',
    label: 'LINZ Basemaps API Key (NZ)',
    provider: 'LINZ',
    docsUrl: 'https://www.linz.govt.nz/guidance/data-service/linz-basemaps-guide/how-use-linz-basemaps-apis',
    isPublicClientKey: true,
  },
  {
    key: 'OPENWEATHER_API_KEY',
    envVar: 'VITE_OPENWEATHER_API_KEY',
    label: 'OpenWeatherMap App ID',
    provider: 'OpenWeatherMap',
    docsUrl: 'https://openweathermap.org/api/weathermaps',
    isPublicClientKey: true,
  },
  {
    key: 'HERE_API_KEY',
    envVar: 'VITE_HERE_API_KEY',
    label: 'HERE Raster Tile API v3 Key',
    provider: 'HERE',
    docsUrl: 'https://docs.here.com/map-rendering/reference/gettile',
    isPublicClientKey: true,
  },
  {
    key: 'AZURE_MAPS_KEY',
    envVar: 'VITE_AZURE_MAPS_KEY',
    label: 'Azure Maps Subscription Key',
    provider: 'Azure Maps',
    docsUrl: 'https://learn.microsoft.com/rest/api/maps/render/get-map-tile',
    isPublicClientKey: true,
  },
  {
    key: 'GEOAPIFY_KEY',
    envVar: 'VITE_GEOAPIFY_KEY',
    label: 'Geoapify API Key',
    provider: 'Geoapify',
    docsUrl: 'https://apidocs.geoapify.com/docs/maps/',
    isPublicClientKey: true,
  },
  {
    key: 'JAWG_ACCESS_TOKEN',
    envVar: 'VITE_JAWG_ACCESS_TOKEN',
    label: 'Jawg Maps Access Token',
    provider: 'Jawg Maps',
    docsUrl: 'https://www.jawg.io/docs/docs/apidocs/maps/dynamic-maps/',
    isPublicClientKey: true,
  },
  {
    key: 'NASA_EARTHDATA_TOKEN',
    envVar: 'VITE_NASA_EARTHDATA_TOKEN',
    label: 'NASA Earthdata Token (Optional)',
    provider: 'NASA GIBS',
    docsUrl: 'https://nasa-gibs.github.io/gibs-api-docs/access-basics/',
    isPublicClientKey: true,
  },
  {
    key: 'GYEONGGI_CLIMATE_API_KEY',
    envVar: 'VITE_GYEONGGI_CLIMATE_API_KEY',
    label: 'Gyeonggi Climate Platform API Key (KR)',
    provider: 'Gyeonggi Climate',
    docsUrl: 'https://climate.gg.go.kr/',
    isPublicClientKey: true,
  },
];

function readEnvKey(key: ApiKeyName): string {
  const env = import.meta.env as Record<string, string | undefined>;
  const val = env?.[`VITE_${key}`];
  return typeof val === 'string' ? val.trim() : '';
}

/**
 * Resolves the effective API key: user local override takes precedence over `.env.local` / build env.
 * Never prints or logs API keys.
 */
export function resolveApiKey(keyName: ApiKeyName | undefined, userKeys?: ApiKeyMap): string {
  if (!keyName) return '';
  const localVal = userKeys?.[keyName]?.trim();
  if (localVal) return localVal;
  return readEnvKey(keyName);
}

export function isEnvKeyConfigured(keyName: ApiKeyName): boolean {
  return readEnvKey(keyName).length > 0;
}

export function isProviderAuthConfigured(provider: MapTileProvider, userKeys?: ApiKeyMap): boolean {
  if (!provider.requiresApiKey) return true;
  if (!provider.apiKeyName) return true;
  if (provider.apiKeyName === 'STADIA_API_KEY') {
    const isLocalhost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
    if (isLocalhost) return true;
  }
  return resolveApiKey(provider.apiKeyName, userKeys).length > 0;
}

export function getAuthStatusLabel(
  provider: MapTileProvider,
  userKeys?: ApiKeyMap
): 'ready' | 'key-required' {
  return isProviderAuthConfigured(provider, userKeys) ? 'ready' : 'key-required';
}
