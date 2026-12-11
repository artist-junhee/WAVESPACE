import type { MapCategoryId, MapRole, MapTileProvider } from '@/src/maps/registry/tileMetadata';

const TF_ATTR =
  'Maps &copy; <a href="https://www.thunderforest.com/" target="_blank">Thunderforest</a>, Data &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>';
const TF_DOCS = 'https://www.thunderforest.com/docs/map-tiles-api/';

const specs: Array<{
  id: string;
  style: string;
  name: string;
  desc: string;
  categoryIds: MapCategoryId[];
  role: MapRole;
}> = [
  { id: 'tf-cycle', style: 'cycle', name: 'Thunderforest OpenCycleMap', desc: '전 세계 자전거 노선·등고선 전문 지도', categoryIds: ['outdoor-cycling'], role: 'base' },
  { id: 'tf-transport', style: 'transport', name: 'Thunderforest Transport', desc: '철도·지하철·버스 대중교통 전문 지도', categoryIds: ['transport-road', 'railway-transit'], role: 'transport' },
  { id: 'tf-transport-dark', style: 'transport-dark', name: 'Thunderforest Transport Dark', desc: '다크 테마 대중교통·철도 노선 지도', categoryIds: ['transport-road', 'railway-transit', 'base-maps'], role: 'transport' },
  { id: 'tf-landscape', style: 'landscape', name: 'Thunderforest Landscape', desc: '등고선·지형·전력선·송신탑 표기 지형도', categoryIds: ['terrain-topography', 'outdoor-cycling'], role: 'terrain' },
  { id: 'tf-outdoors', style: 'outdoors', name: 'Thunderforest Outdoors', desc: '등산·트레킹·야외활동 특화 지형도', categoryIds: ['outdoor-cycling', 'terrain-topography'], role: 'terrain' },
  { id: 'tf-atlas', style: 'atlas', name: 'Thunderforest Atlas', desc: '세계 지도책 스타일 클래식 기본지도', categoryIds: ['base-maps'], role: 'base' },
];

export const THUNDERFOREST_PROVIDERS: MapTileProvider[] = specs.map((s) => ({
  id: s.id,
  provider: 'Thunderforest',
  name: s.name,
  description: s.desc,
  protocol: 'xyz',
  url: `https://tile.thunderforest.com/${s.style}/{z}/{x}/{y}.png?apikey={apikey}`,
  categoryIds: s.categoryIds,
  tags: ['thunderforest', s.style, 'global'],
  role: s.role,
  minZoom: 0,
  maxZoom: 22,
  tileSize: 256,
  format: 'image/png',
  projection: 'EPSG:3857',
  coordinateOrder: 'z/x/y',
  yAxis: 'top-origin',
  crossOrigin: true,
  coverage: ['Global'],
  pricingNote: 'freemium-key',
  requiresApiKey: true,
  apiKeyName: 'THUNDERFOREST_KEY',
  attribution: TF_ATTR,
  officialDocumentation: TF_DOCS,
  validationStatus: 'authentication-required',
  enabled: true,
}));
