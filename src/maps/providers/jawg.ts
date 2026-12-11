import type { MapCategoryId, MapRole, MapTileProvider } from '@/src/maps/registry/tileMetadata';

const JAWG_ATTR =
  '&copy; <a href="https://www.jawg.io/" target="_blank">Jawg</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>';
const JAWG_DOCS = 'https://www.jawg.io/docs/docs/apidocs/maps/dynamic-maps/';

const styles: Array<{
  id: string;
  styleId: string;
  name: string;
  categoryIds: MapCategoryId[];
  role: MapRole;
}> = [
  { id: 'jawg-streets', styleId: 'jawg-streets', name: 'Jawg Streets', categoryIds: ['base-maps'], role: 'base' },
  { id: 'jawg-dark', styleId: 'jawg-dark', name: 'Jawg Dark', categoryIds: ['base-maps'], role: 'base' },
  { id: 'jawg-light', styleId: 'jawg-light', name: 'Jawg Light', categoryIds: ['base-maps'], role: 'base' },
  { id: 'jawg-sunny', styleId: 'jawg-sunny', name: 'Jawg Sunny', categoryIds: ['base-maps'], role: 'base' },
  { id: 'jawg-terrain', styleId: 'jawg-terrain', name: 'Jawg Terrain', categoryIds: ['terrain-topography', 'hillshade-slope'], role: 'terrain' },
];

export const JAWG_PROVIDERS: MapTileProvider[] = styles.map((s) => ({
  id: s.id,
  provider: 'Jawg Maps',
  name: s.name,
  description: `${s.name} — Jawg 다국어 지원 래스터 타일 (JAWG_ACCESS_TOKEN 필요)`,
  protocol: 'xyz',
  url: `https://tile.jawg.io/${s.styleId}/{z}/{x}/{y}{r}.png?access-token={apikey}&lang={lang}`,
  categoryIds: s.categoryIds,
  tags: ['jawg', s.styleId, 'global'],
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
  apiKeyName: 'JAWG_ACCESS_TOKEN',
  attribution: JAWG_ATTR,
  officialDocumentation: JAWG_DOCS,
  validationStatus: 'authentication-required',
  supportsLanguage: 'jawg',
  enabled: true,
}));
