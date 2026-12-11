import type { CustomMapEntry } from '@/src/types';
import type {
  MapCategoryId,
  MapRole,
  MapTileProvider,
  ValidationStatus,
} from './tileMetadata';

import { OSM_PROVIDERS } from '@/src/maps/providers/osm';
import { VWORLD_PROVIDERS } from '@/src/maps/providers/vworld';
import { GOOGLE_PROVIDERS } from '@/src/maps/providers/google';
import { GSI_PROVIDERS } from '@/src/maps/providers/gsi';
import { ESRI_PROVIDERS } from '@/src/maps/providers/esri';
import { USGS_PROVIDERS } from '@/src/maps/providers/usgs';
import { CARTO_PROVIDERS } from '@/src/maps/providers/carto';
import { STADIA_PROVIDERS } from '@/src/maps/providers/stadia';
import { MAPBOX_PROVIDERS } from '@/src/maps/providers/mapbox';
import { MAPTILER_PROVIDERS } from '@/src/maps/providers/maptiler';
import { THUNDERFOREST_PROVIDERS } from '@/src/maps/providers/thunderforest';
import { NASA_GIBS_PROVIDERS } from '@/src/maps/providers/nasa-gibs';
import { LINZ_PROVIDERS } from '@/src/maps/providers/linz';
import { OPENSEAMAP_PROVIDERS } from '@/src/maps/providers/openseamap';
import { OPENRAILWAYMAP_PROVIDERS } from '@/src/maps/providers/openrailwaymap';
import { RAINVIEWER_PROVIDERS } from '@/src/maps/providers/rainviewer';
import { OPENWEATHER_PROVIDERS } from '@/src/maps/providers/openweather';
import { HERE_PROVIDERS } from '@/src/maps/providers/here';
import { AZURE_MAPS_PROVIDERS } from '@/src/maps/providers/azure-maps';
import { GEOAPIFY_PROVIDERS } from '@/src/maps/providers/geoapify';
import { JAWG_PROVIDERS } from '@/src/maps/providers/jawg';
import { KR_PUBLIC_PROVIDERS } from '@/src/maps/providers/kr-public';

export const DEFAULT_BASE_MAP_ID = 'osm-dark';

export const BUILTIN_MAP_PROVIDERS: MapTileProvider[] = [
  ...OSM_PROVIDERS,
  ...VWORLD_PROVIDERS,
  ...ESRI_PROVIDERS,
  ...GSI_PROVIDERS,
  ...USGS_PROVIDERS,
  ...NASA_GIBS_PROVIDERS,
  ...OPENSEAMAP_PROVIDERS,
  ...OPENRAILWAYMAP_PROVIDERS,
  ...RAINVIEWER_PROVIDERS,
  ...KR_PUBLIC_PROVIDERS,
  ...GOOGLE_PROVIDERS,
  ...CARTO_PROVIDERS,
  ...STADIA_PROVIDERS,
  ...MAPBOX_PROVIDERS,
  ...MAPTILER_PROVIDERS,
  ...THUNDERFOREST_PROVIDERS,
  ...LINZ_PROVIDERS,
  ...OPENWEATHER_PROVIDERS,
  ...HERE_PROVIDERS,
  ...AZURE_MAPS_PROVIDERS,
  ...GEOAPIFY_PROVIDERS,
  ...JAWG_PROVIDERS,
];

export function customEntryToProvider(entry: CustomMapEntry, idx: number): MapTileProvider {
  const protocol = entry.protocol || (entry.tms ? 'tms' : 'xyz');
  const isTms = protocol === 'tms' || Boolean(entry.tms);
  const categoryIds: MapCategoryId[] =
    entry.categoryIds && entry.categoryIds.length > 0
      ? entry.categoryIds
      : ['custom-experimental'];
  const role: MapRole = entry.role || (entry.isOverlay ? 'overlay' : 'base');

  return {
    id: entry.id || `custom-${idx}-${entry.name}`,
    provider: entry.provider?.trim() || 'Custom User',
    name: entry.name,
    description: entry.description || `Custom ${protocol.toUpperCase()} tile layer`,
    protocol,
    url: entry.url,
    categoryIds: Array.from(new Set([...categoryIds, 'custom-experimental'])),
    tags: ['custom', protocol, role],
    role,
    minZoom: entry.minZoom ?? 0,
    maxZoom: entry.maxZoom ?? 19,
    tileSize: 256,
    format: entry.format || 'image/png',
    projection: entry.projection || 'EPSG:3857',
    coordinateOrder: entry.coordinateOrder || (isTms ? 'z/x/tmsY' : 'z/x/y'),
    yAxis: entry.yAxis || (isTms ? 'bottom-origin' : 'top-origin'),
    tms: isTms,
    crossOrigin: false,
    coverage: ['Custom'],
    requiresApiKey: Boolean(entry.requiresApiKey),
    attribution: entry.attribution || '&copy; Custom Tile Layer',
    validationStatus: entry.validationStatus || 'unverified',
    defaultOpacity: role === 'overlay' ? 0.8 : 1,
    wmsLayers: entry.wmsLayers,
    enabled: true,
  };
}

export function buildAllMapProviders(customMaps: CustomMapEntry[]): MapTileProvider[] {
  const customs = customMaps.map((cm, i) => customEntryToProvider(cm, i));
  return [...BUILTIN_MAP_PROVIDERS, ...customs];
}

export function isOverlayCapable(p: MapTileProvider): boolean {
  return (
    p.role === 'overlay' ||
    p.role === 'weather' ||
    p.role === 'elevation-data' ||
    p.categoryIds.includes('hillshade-slope') ||
    p.categoryIds.includes('marine-ocean') ||
    p.categoryIds.includes('railway-transit') ||
    p.categoryIds.includes('weather-radar') ||
    p.categoryIds.includes('geomagnetic-geoscience')
  );
}

export function isBaseCapable(p: MapTileProvider): boolean {
  return p.role !== 'overlay' && p.role !== 'weather' && p.protocol !== 'vector-tile' && !p.isDataTile;
}

export interface MapFilterOptions {
  categoryId?: MapCategoryId | 'all' | 'favorites' | 'recent';
  searchText?: string;
  provider?: string;
  roleFilter?: 'all' | 'base' | 'overlay';
  authFilter?: 'all' | 'free-no-key' | 'key-required';
  statusFilter?: 'all' | ValidationStatus;
  includeExperimental?: boolean;
  includeDisabled?: boolean;
  favoriteIds?: Set<string>;
  recentIds?: string[];
}

export function filterMapProviders(
  providers: MapTileProvider[],
  opts: MapFilterOptions
): MapTileProvider[] {
  const q = (opts.searchText || '').trim().toLowerCase();

  let list = providers.filter((p) => {
    if (!opts.includeDisabled && !p.enabled) return false;
    if (!opts.includeExperimental && p.experimental && opts.categoryId !== 'custom-experimental' && opts.statusFilter !== 'experimental') {
      return false;
    }

    if (opts.categoryId === 'favorites') {
      if (!opts.favoriteIds?.has(p.id)) return false;
    } else if (opts.categoryId === 'recent') {
      if (!opts.recentIds?.includes(p.id)) return false;
    } else if (opts.categoryId && opts.categoryId !== 'all') {
      if (!p.categoryIds.includes(opts.categoryId)) return false;
    }

    if (opts.provider && opts.provider !== 'all' && p.provider !== opts.provider) {
      return false;
    }

    if (opts.roleFilter === 'base' && !isBaseCapable(p)) return false;
    if (opts.roleFilter === 'overlay' && !isOverlayCapable(p)) return false;

    if (opts.authFilter === 'free-no-key' && p.requiresApiKey) return false;
    if (opts.authFilter === 'key-required' && !p.requiresApiKey) return false;

    if (opts.statusFilter && opts.statusFilter !== 'all' && p.validationStatus !== opts.statusFilter) {
      return false;
    }

    if (q) {
      const hay = [
        p.name,
        p.provider,
        p.description || '',
        p.protocol,
        ...p.tags,
        ...(p.coverage || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });

  if (opts.categoryId === 'recent' && opts.recentIds) {
    const order = new Map(opts.recentIds.map((id, i) => [id, i]));
    list = [...list].sort((a, b) => (order.get(a.id) ?? 999) - (order.get(b.id) ?? 999));
  }

  return list;
}

export function getUniqueProviderNames(providers: MapTileProvider[]): string[] {
  return Array.from(new Set(providers.map((p) => p.provider))).sort((a, b) => a.localeCompare(b));
}
