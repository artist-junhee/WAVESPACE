import type { MapTileProvider } from '@/src/maps/registry/tileMetadata';

const OWM_ATTR = 'Weather data &copy; <a href="https://openweathermap.org/" target="_blank">OpenWeatherMap</a>';
const OWM_DOCS = 'https://openweathermap.org/api/weathermaps';

const layers: Array<{ id: string; layer: string; name: string; desc: string }> = [
  { id: 'owm-clouds', layer: 'clouds_new', name: 'OpenWeather Clouds (구름)', desc: '전 세계 운량 분포 기상 오버레이 (API 키 필요)' },
  { id: 'owm-precipitation', layer: 'precipitation_new', name: 'OpenWeather Precipitation (강수)', desc: '전 세계 강수량 기상 오버레이 (API 키 필요)' },
  { id: 'owm-pressure', layer: 'pressure_new', name: 'OpenWeather Sea Level Pressure (기압)', desc: '해면 기압 등압선·분포 오버레이 (API 키 필요)' },
  { id: 'owm-wind', layer: 'wind_new', name: 'OpenWeather Wind Speed (풍속)', desc: '전 세계 풍속 분포 기상 오버레이 (API 키 필요)' },
  { id: 'owm-temp', layer: 'temp_new', name: 'OpenWeather Temperature (기온)', desc: '전 세계 기온 분포 기상 오버레이 (API 키 필요)' },
];

export const OPENWEATHER_PROVIDERS: MapTileProvider[] = layers.map((l) => ({
  id: l.id,
  provider: 'OpenWeatherMap',
  name: l.name,
  description: l.desc,
  protocol: 'xyz',
  url: `https://tile.openweathermap.org/map/${l.layer}/{z}/{x}/{y}.png?appid={apikey}`,
  categoryIds: ['weather-radar'],
  tags: ['openweather', 'weather', l.layer, 'overlay'],
  role: 'weather',
  minZoom: 0,
  maxZoom: 18,
  tileSize: 256,
  format: 'image/png',
  projection: 'EPSG:3857',
  coordinateOrder: 'z/x/y',
  yAxis: 'top-origin',
  crossOrigin: true,
  coverage: ['Global'],
  pricingNote: 'freemium-key',
  requiresApiKey: true,
  apiKeyName: 'OPENWEATHER_API_KEY',
  attribution: OWM_ATTR,
  officialDocumentation: OWM_DOCS,
  validationStatus: 'authentication-required',
  defaultOpacity: 0.65,
  enabled: true,
}));
