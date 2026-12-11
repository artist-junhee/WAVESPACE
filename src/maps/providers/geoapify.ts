import type { MapTileProvider } from '@/src/maps/registry/tileMetadata';

const GEOAPIFY_ATTR =
  'Powered by <a href="https://www.geoapify.com/" target="_blank">Geoapify</a> | &copy; OpenMapTiles &copy; OpenStreetMap contributors';
const GEOAPIFY_DOCS = 'https://apidocs.geoapify.com/docs/maps/';

const styles: Array<{ id: string; slug: string; name: string }> = [
  { id: 'geoapify-osm-carto', slug: 'osm-carto', name: 'Geoapify OSM Carto' },
  { id: 'geoapify-osm-bright', slug: 'osm-bright', name: 'Geoapify OSM Bright' },
  { id: 'geoapify-dark-matter', slug: 'dark-matter', name: 'Geoapify Dark Matter' },
  { id: 'geoapify-dark-grey', slug: 'dark-matter-dark-grey', name: 'Geoapify Dark Matter Grey' },
  { id: 'geoapify-positron', slug: 'positron', name: 'Geoapify Positron' },
  { id: 'geoapify-toner', slug: 'toner', name: 'Geoapify Toner' },
  { id: 'geoapify-toner-grey', slug: 'toner-grey', name: 'Geoapify Toner Grey' },
];

export const GEOAPIFY_PROVIDERS: MapTileProvider[] = styles.map((s) => ({
  id: s.id,
  provider: 'Geoapify',
  name: s.name,
  description: `${s.name} — Geoapify 공식 래스터 타일 (GEOAPIFY_KEY 필요, Style JSON 별도 지원)`,
  protocol: 'xyz',
  url: `https://maps.geoapify.com/v1/tile/${s.slug}/{z}/{x}/{y}.png?apiKey={apikey}`,
  categoryIds: ['base-maps'],
  tags: ['geoapify', s.slug, 'global'],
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
  apiKeyName: 'GEOAPIFY_KEY',
  attribution: GEOAPIFY_ATTR,
  officialDocumentation: GEOAPIFY_DOCS,
  validationStatus: 'authentication-required',
  enabled: true,
}));
