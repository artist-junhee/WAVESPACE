export const RADIO_SOURCE_URLS = {
  NAMU_KR: 'https://namu.wiki/w/%EB%9D%BC%EB%94%94%EC%98%A4%20%EC%A3%BC%ED%8C%8C%EC%88%98/%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD',
  NAMU_JP: 'https://namu.wiki/w/%EB%9D%BC%EB%94%94%EC%98%A4%20%EC%A3%BC%ED%8C%8C%EC%88%98/%EC%9D%BC%EB%B3%B8',
  NAMU_RU: 'https://namu.wiki/w/%EB%9D%BC%EB%94%94%EC%98%A4%20%EC%A3%BC%ED%8C%8C%EC%88%98/%EB%9F%AC%EC%8B%9C%EC%95%84',
  KR_OFFICIAL_KBS: 'https://radio.kbs.co.kr/',
  KR_OFFICIAL_RRA: 'https://www.rra.go.kr/',
  JP_OFFICIAL_MIC: 'https://www.tele.soumu.go.jp/',
  JP_OFFICIAL_NHK: 'https://www.nhk.or.jp/radio/',
  RU_OFFICIAL_RTRS: 'https://rtrs.ru/',
  WAVESPACE_LEGACY: 'WAVESPACE Built-in Station DB',
} as const;

export interface RadioSourceMeta {
  countryCode: 'KR' | 'JP' | 'RU';
  primarySourceUrl: string;
  primarySourceTitle: string;
  lastObservedRevision: string;
  officialReferenceUrls: string[];
  notes: string;
}

export const RADIO_SOURCES_META: RadioSourceMeta[] = [
  {
    countryCode: 'KR',
    primarySourceUrl: RADIO_SOURCE_URLS.NAMU_KR,
    primarySourceTitle: '나무위키: 라디오 주파수/대한민국',
    lastObservedRevision: '2026-12-02',
    officialReferenceUrls: [RADIO_SOURCE_URLS.KR_OFFICIAL_KBS, RADIO_SOURCE_URLS.KR_OFFICIAL_RRA],
    notes: '기존 kr_stations.ts(42) 및 kr_low_power_stations.ts(38) 좌표를 우선 교차검증하고, 신규 산악·지역 송중계소 도로명 주소와 주파수·호출부호·출력을 통합.',
  },
  {
    countryCode: 'JP',
    primarySourceUrl: RADIO_SOURCE_URLS.NAMU_JP,
    primarySourceTitle: '나무위키: 라디오 주파수/일본',
    lastObservedRevision: '2026-11-14',
    officialReferenceUrls: [RADIO_SOURCE_URLS.JP_OFFICIAL_MIC, RADIO_SOURCE_URLS.JP_OFFICIAL_NHK],
    notes: '기존 jp_stations.ts(65) 보존 + 일본어 원문 명칭(한자/가나)·영문·한국어 병기. 도호쿠 일부(이와테·아키타) 및 주코쿠·시코쿠는 원문 문서 미작성 상태로 기록.',
  },
  {
    countryCode: 'RU',
    primarySourceUrl: RADIO_SOURCE_URLS.NAMU_RU,
    primarySourceTitle: '나무위키: 라디오 주파수/러시아',
    lastObservedRevision: '2026-06-19',
    officialReferenceUrls: [RADIO_SOURCE_URLS.RU_OFFICIAL_RTRS],
    notes: '원문 극동 연방관구 42개 도시(프리모리예·아무르·유대인자치주·자바이칼·사할린·하바롭스크) 전체 수록 + 러시아어 키릴 원문·영문·한국어 병기 + 모스크바 오스탄키노·상트페테르부르크 공식 거점 별도 구분 추가.',
  },
];
