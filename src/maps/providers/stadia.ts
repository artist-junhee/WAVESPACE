import type { MapCategoryId, MapRole, MapTileProvider } from '@/src/maps/registry/tileMetadata';

const STADIA_ATTR =
  '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; OpenStreetMap contributors';
const STAMEN_ATTR =
  '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; OpenStreetMap contributors';
const STADIA_DOCS = 'https://docs.stadiamaps.com/map-styles/';

const specs: Array<{
  id: string;
  style: string;
  ext: 'png' | 'jpg';
  name: string;
  categoryIds: MapCategoryId[];
  role: MapRole;
  maxZoom: number;
  isStamen?: boolean;
}> = [
  { id: 'stadia-alidade-smooth', style: 'alidade_smooth', ext: 'png', name: 'Stadia Alidade Smooth', categoryIds: ['base-maps'], role: 'base', maxZoom: 20 },
  { id: 'stadia-alidade-smooth-dark', style: 'alidade_smooth_dark', ext: 'png', name: 'Stadia Alidade Smooth Dark', categoryIds: ['base-maps'], role: 'base', maxZoom: 20 },
  { id: 'stadia-alidade-bright', style: 'alidade_bright', ext: 'png', name: 'Stadia Alidade Bright', categoryIds: ['base-maps'], role: 'base', maxZoom: 20 },
  { id: 'stadia-alidade-satellite', style: 'alidade_satellite', ext: 'jpg', name: 'Stadia Alidade Satellite', categoryIds: ['satellite-aerial'], role: 'imagery', maxZoom: 20 },
  { id: 'stadia-outdoors', style: 'outdoors', ext: 'png', name: 'Stadia Outdoors', categoryIds: ['outdoor-cycling', 'terrain-topography'], role: 'terrain', maxZoom: 20 },
  { id: 'stamen-toner', style: 'stamen_toner', ext: 'png', name: 'Stamen Toner', categoryIds: ['base-maps'], role: 'base', maxZoom: 20, isStamen: true },
  { id: 'stamen-terrain', style: 'stamen_terrain', ext: 'png', name: 'Stamen Terrain', categoryIds: ['terrain-topography'], role: 'terrain', maxZoom: 18, isStamen: true },
  { id: 'stamen-watercolor', style: 'stamen_watercolor', ext: 'jpg', name: 'Stamen Watercolor', categoryIds: ['base-maps'], role: 'base', maxZoom: 16, isStamen: true },
  { id: 'stadia-osm-bright', style: 'osm_bright', ext: 'png', name: 'Stadia OSM Bright', categoryIds: ['base-maps'], role: 'base', maxZoom: 20 },
];

export const STADIA_PROVIDERS: MapTileProvider[] = specs.map((s) => ({
  id: s.id,
  provider: 'Stadia Maps',
  name: s.name,
  description: `${s.name} — Stadia Maps 공식 래스터 타일 (로컬호스트 무료 / 배포 시 STADIA_API_KEY 필요)`,
  protocol: 'xyz',
  url: `https://tiles.stadiamaps.com/tiles/${s.style}/{z}/{x}/{y}{r}.${s.ext}{apikey_query}`,
  categoryIds: s.categoryIds,
  tags: ['stadia', s.isStamen ? 'stamen' : 'alidade', s.style],
  role: s.role,
  minZoom: 0,
  maxZoom: s.maxZoom,
  tileSize: 256,
  format: s.ext === 'jpg' ? 'image/jpeg' : 'image/png',
  projection: 'EPSG:3857',
  coordinateOrder: 'z/x/y',
  yAxis: 'top-origin',
  crossOrigin: true,
  coverage: ['Global'],
  pricingNote: 'freemium-key',
  requiresApiKey: true,
  apiKeyName: 'STADIA_API_KEY',
  attribution: s.isStamen ? STAMEN_ATTR : STADIA_ATTR,
  officialDocumentation: STADIA_DOCS,
  validationStatus: 'authentication-required',
  httpProbeStatus: 401,
  enabled: true,
}));
