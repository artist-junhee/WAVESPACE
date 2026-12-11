import type { MapCategoryId, MapRole, MapTileProvider } from '@/src/maps/registry/tileMetadata';

const NASA_ATTR =
  'Imagery provided by <a href="https://earthdata.nasa.gov/gibs" target="_blank">NASA GIBS / EOSDIS</a>';
const NASA_DOCS = 'https://nasa-gibs.github.io/gibs-api-docs/access-basics/';

interface GibsSpec {
  id: string;
  layer: string;
  matrixLevel: number;
  ext: 'jpg' | 'png';
  name: string;
  description: string;
  categoryIds: MapCategoryId[];
  tags: string[];
  role: MapRole;
  fixedTime?: string;
  defaultOpacity?: number;
}

const GIBS_SPECS: GibsSpec[] = [
  {
    id: 'nasa-modis-terra',
    layer: 'MODIS_Terra_CorrectedReflectance_TrueColor',
    matrixLevel: 9,
    ext: 'jpg',
    name: 'NASA MODIS Terra True Color',
    description: 'NASA Terra 위성 일별 지구 실사 관측 영상 (날짜 변경 지원)',
    categoryIds: ['satellite-aerial', 'historical-imagery'],
    tags: ['nasa', 'gibs', 'modis', 'terra', 'true-color', 'time'],
    role: 'imagery',
  },
  {
    id: 'nasa-modis-aqua',
    layer: 'MODIS_Aqua_CorrectedReflectance_TrueColor',
    matrixLevel: 9,
    ext: 'jpg',
    name: 'NASA MODIS Aqua True Color',
    description: 'NASA Aqua 위성 일별 지구 실사 관측 영상 (날짜 변경 지원)',
    categoryIds: ['satellite-aerial', 'historical-imagery'],
    tags: ['nasa', 'gibs', 'modis', 'aqua', 'true-color', 'time'],
    role: 'imagery',
  },
  {
    id: 'nasa-viirs-snpp',
    layer: 'VIIRS_SNPP_CorrectedReflectance_TrueColor',
    matrixLevel: 9,
    ext: 'jpg',
    name: 'NASA VIIRS SNPP True Color',
    description: 'Suomi NPP VIIRS 고해상도 지구 실사 위성영상 (날짜 변경 지원)',
    categoryIds: ['satellite-aerial', 'historical-imagery'],
    tags: ['nasa', 'gibs', 'viirs', 'snpp', 'true-color', 'time'],
    role: 'imagery',
  },
  {
    id: 'nasa-viirs-black-marble',
    layer: 'VIIRS_Black_Marble',
    matrixLevel: 8,
    ext: 'png',
    name: 'NASA VIIRS Earth at Night (Black Marble)',
    description: '전 세계 야간 불빛·인구 밀집 지역 지구 관측 영상',
    categoryIds: ['satellite-aerial', 'geomagnetic-geoscience'],
    tags: ['nasa', 'gibs', 'viirs', 'night', 'black-marble'],
    role: 'imagery',
    fixedTime: '2016-01-01',
  },
  {
    id: 'nasa-modis-snow',
    layer: 'MODIS_Terra_NDSI_Snow_Cover',
    matrixLevel: 8,
    ext: 'png',
    name: 'NASA MODIS Snow Cover (적설 분포)',
    description: '전 세계 일별 적설(Snow Cover) 지구 관측 오버레이',
    categoryIds: ['weather-radar', 'geomagnetic-geoscience'],
    tags: ['nasa', 'gibs', 'snow', 'weather', 'overlay'],
    role: 'overlay',
    defaultOpacity: 0.7,
  },
  {
    id: 'nasa-amsr2-seaice',
    layer: 'AMSRU2_Sea_Ice_Concentration_12km',
    matrixLevel: 6,
    ext: 'png',
    name: 'NASA AMSR2 Sea Ice (해빙 농도)',
    description: '극지방 해빙(Sea Ice) 12km 농도 분포 오버레이',
    categoryIds: ['marine-ocean', 'weather-radar'],
    tags: ['nasa', 'gibs', 'sea-ice', 'ocean', 'overlay'],
    role: 'overlay',
    defaultOpacity: 0.75,
  },
  {
    id: 'nasa-modis-lst',
    layer: 'MODIS_Terra_Land_Surface_Temp_Day',
    matrixLevel: 7,
    ext: 'png',
    name: 'NASA MODIS Land Surface Temp (지표 온도)',
    description: '주간 지표면 온도(LST) 열분포 지구 관측 오버레이',
    categoryIds: ['weather-radar', 'geomagnetic-geoscience'],
    tags: ['nasa', 'gibs', 'temperature', 'lst', 'overlay'],
    role: 'overlay',
    defaultOpacity: 0.7,
  },
  {
    id: 'nasa-modis-aerosol',
    layer: 'MODIS_Combined_Value_Added_AOD',
    matrixLevel: 6,
    ext: 'png',
    name: 'NASA MODIS Aerosol Optical Depth (에어로졸)',
    description: '대기 중 미세먼지·황사·에어로졸 광학두께(AOD) 관측 오버레이',
    categoryIds: ['weather-radar', 'geomagnetic-geoscience'],
    tags: ['nasa', 'gibs', 'aerosol', 'atmosphere', 'overlay'],
    role: 'overlay',
    defaultOpacity: 0.7,
  },
  {
    id: 'nasa-modis-cloud',
    layer: 'MODIS_Terra_Cloud_Fraction_Day',
    matrixLevel: 6,
    ext: 'png',
    name: 'NASA MODIS Cloud Fraction (운량)',
    description: '전 세계 주간 구름 덮개(Cloud Fraction) 관측 오버레이',
    categoryIds: ['weather-radar'],
    tags: ['nasa', 'gibs', 'cloud', 'weather', 'overlay'],
    role: 'overlay',
    defaultOpacity: 0.65,
  },
];

export const NASA_GIBS_PROVIDERS: MapTileProvider[] = GIBS_SPECS.map((s) => ({
  id: s.id,
  provider: 'NASA GIBS',
  name: s.name,
  description: s.description,
  protocol: 'wmts',
  url: `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${s.layer}/default/${s.fixedTime || '{time}'}/GoogleMapsCompatible_Level${s.matrixLevel}/{z}/{y}/{x}.${s.ext}`,
  categoryIds: s.categoryIds,
  tags: s.tags,
  role: s.role,
  minZoom: 1,
  maxZoom: s.matrixLevel,
  tileSize: 256,
  format: s.ext === 'jpg' ? 'image/jpeg' : 'image/png',
  projection: 'EPSG:3857',
  coordinateOrder: 'z/y/x',
  yAxis: 'top-origin',
  crossOrigin: true,
  coverage: ['Global'],
  pricingNote: 'open-free',
  requiresApiKey: false,
  attribution: NASA_ATTR,
  attributionUrl: NASA_DOCS,
  officialDocumentation: NASA_DOCS,
  validationStatus: 'verified',
  httpProbeStatus: 200,
  supportsTime: s.fixedTime ? undefined : 'gibs-date',
  defaultOpacity: s.defaultOpacity,
  enabled: true,
}));
