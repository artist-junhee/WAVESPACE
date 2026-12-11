import type { ApiKeyMap, MapTileProvider } from '@/src/maps/registry/tileMetadata';
import { isProviderAuthConfigured, resolveApiKey } from '@/src/maps/services/apiKeyService';
import type { RainViewerMetadata } from './rainviewerService';

export interface TileResolutionContext {
  apiKeys: ApiKeyMap;
  appLang: string;
  gibsDate: string; // 'default' or 'YYYY-MM-DD'
  rainviewerMeta: RainViewerMetadata | null;
  rainviewerFrameIndex: number;
  googleSessions: Record<string, string>; // mapType -> session token
}

export type ResolvedTileLayer =
  | {
      status: 'ready';
      url: string;
      subdomains?: string[];
      tms: boolean;
      isWms: boolean;
      wmsLayers?: string;
    }
  | { status: 'auth-required'; apiKeyName?: string }
  | { status: 'loading-dynamic'; reason: string }
  | { status: 'unsupported'; reason: string };

function mapProviderLang(service: 'google' | 'here' | 'jawg', appLang: string): string {
  const base: Record<string, string> = {
    KR: 'ko',
    KP: 'ko',
    EN: 'en',
    JP: 'ja',
    CN: 'zh-CN',
    TW: 'zh-TW',
    ES: 'es',
    FR: 'fr',
    IT: 'it',
    DE: 'de',
    RU: 'ru',
    ID: 'id',
    HI: 'hi',
    PH: 'fil',
    VN: 'vi',
    AR: 'ar',
    PT: 'pt',
  };
  const code = base[appLang] || 'en';
  if (service === 'here' || service === 'jawg') {
    if (code === 'zh-CN' || code === 'zh-TW') return 'zh';
  }
  return code;
}

/**
 * Protocol-aware tile URL resolver supporting XYZ, TMS, WMTS, WMS, ArcGIS REST,
 * Custom REST (Azure Maps / RainViewer / Google Official), language params, and time frames.
 */
export function resolveMapTileLayer(
  provider: MapTileProvider,
  ctx: TileResolutionContext
): ResolvedTileLayer {
  if (provider.protocol === 'vector-tile') {
    return {
      status: 'unsupported',
      reason: 'Vector Tile (PBF) requires a WebGL vector renderer (MapLibre); kept as metadata reference.',
    };
  }

  if (provider.format === 'text/plain') {
    return {
      status: 'unsupported',
      reason: 'Text DEM (.txt) is a numeric CSV dataset for elevation parsers, not an image map tile.',
    };
  }

  if (provider.requiresApiKey && !isProviderAuthConfigured(provider, ctx.apiKeys)) {
    return { status: 'auth-required', apiKeyName: provider.apiKeyName };
  }

  let url = provider.url;

  // 1. Official Google Map Tiles API v1 session token injection
  if (provider.googleMapType) {
    const token = ctx.googleSessions[provider.googleMapType];
    if (!token) {
      return { status: 'loading-dynamic', reason: 'Creating Google Map Tiles session...' };
    }
    url = url.replace('{session}', encodeURIComponent(token));
  }

  // 2. RainViewer dynamic host + frame path injection
  if (provider.supportsTime === 'rainviewer-frame') {
    if (!ctx.rainviewerMeta) {
      return { status: 'loading-dynamic', reason: 'Loading RainViewer radar frames...' };
    }
    url = url.replace('{host}', ctx.rainviewerMeta.host);
    if (url.includes('{path}')) {
      const frames = [...ctx.rainviewerMeta.past, ...ctx.rainviewerMeta.nowcast];
      if (frames.length === 0) {
        return { status: 'loading-dynamic', reason: 'No RainViewer radar frames available.' };
      }
      const clampedIdx = Math.max(0, Math.min(frames.length - 1, ctx.rainviewerFrameIndex));
      url = url.replace('{path}', frames[clampedIdx].path);
    }
  }

  // 3. NASA GIBS {time} date injection
  if (url.includes('{time}')) {
    const timeVal = /^\d{4}-\d{2}-\d{2}$/.test(ctx.gibsDate) ? ctx.gibsDate : 'default';
    url = url.replace('{time}', timeVal);
  }

  // 4. API key injection (path/query)
  const key = resolveApiKey(provider.apiKeyName, ctx.apiKeys);
  if (url.includes('{apikey}')) {
    url = url.replace('{apikey}', encodeURIComponent(key));
  }
  if (url.includes('{apikey_query}')) {
    url = url.replace('{apikey_query}', key ? `?api_key=${encodeURIComponent(key)}` : '');
  }

  // 5. Language parameter injection (only for providers that officially support it)
  if (provider.supportsLanguage && url.includes('{lang}')) {
    url = url.replace('{lang}', encodeURIComponent(mapProviderLang(provider.supportsLanguage, ctx.appLang)));
  }

  const isTms = provider.protocol === 'tms' || Boolean(provider.tms) || provider.yAxis === 'bottom-origin';
  const isWms = provider.protocol === 'wms';

  return {
    status: 'ready',
    url,
    subdomains: provider.subdomains,
    tms: isTms,
    isWms,
    wmsLayers: provider.wmsLayers,
  };
}
