import type { MapTileProvider } from '@/src/maps/registry/tileMetadata';

const CARTO_ATTR =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions" target="_blank">CARTO</a>';
const CARTO_DOCS = 'https://docs.carto.com/';

const specs: Array<{ id: string; style: string; name: string; desc: string }> = [
  { id: 'carto-voyager', style: 'voyager', name: 'CARTO Voyager', desc: 'CARTO 컬러풀 도로 기본지도 (CARTO_KEY 필요)' },
  { id: 'carto-voyager-nolabels', style: 'voyager_nolabels', name: 'CARTO Voyager (No Labels)', desc: '라벨 없는 CARTO Voyager 배경지도' },
  { id: 'carto-voyager-labels-under', style: 'voyager_labels_under', name: 'CARTO Voyager (Labels Under)', desc: '도로 아래 라벨 배치 CARTO Voyager' },
  { id: 'carto-positron', style: 'light_all', name: 'CARTO Positron Light', desc: '밝은 미니멀 CARTO Positron 지도' },
  { id: 'carto-positron-nolabels', style: 'light_nolabels', name: 'CARTO Positron (No Labels)', desc: '라벨 없는 밝은 CARTO Positron' },
  { id: 'carto-dark-matter', style: 'dark_all', name: 'Dark Matter (CARTO)', desc: 'CARTO 다크 테마 기본지도 (미인증 시 워터마크 표시 — CARTO_KEY 설정 필요)' },
  { id: 'carto-dark-nolabels', style: 'dark_nolabels', name: 'CARTO Dark Matter (No Labels)', desc: '라벨 없는 CARTO Dark Matter' },
];

export const CARTO_PROVIDERS: MapTileProvider[] = specs.map((s) => ({
  id: s.id,
  provider: 'CARTO',
  name: s.name,
  description: s.desc,
  protocol: 'xyz',
  url: `https://basemaps.cartocdn.com/rastertiles/${s.style}/{z}/{x}/{y}.png?key={apikey}`,
  categoryIds: ['base-maps'],
  tags: ['carto', 'basemap', s.style],
  role: 'base',
  minZoom: 0,
  maxZoom: 20,
  tileSize: 256,
  format: 'image/png',
  projection: 'EPSG:3857',
  coordinateOrder: 'z/x/y',
  yAxis: 'top-origin',
  crossOrigin: true,
  coverage: ['Global'],
  pricingNote: 'freemium-key',
  requiresApiKey: true,
  apiKeyName: 'CARTO_KEY',
  attribution: CARTO_ATTR,
  officialDocumentation: CARTO_DOCS,
  termsNote: 'Unauthenticated requests return CARTO API Key Required watermark tiles.',
  validationStatus: 'authentication-required',
  enabled: true,
}));
