import type { FrequencyBand, RadioFrequency } from '@/src/radio/stationTypes';

const VERIFIED_DATE = '2026-12-12';

function makeFreq(
  txId: string,
  idx: number,
  valueKhz: number,
  band: FrequencyBand,
  stationName: string,
  opts: {
    stationOriginalName?: string;
    callsign?: string;
    powerKw?: number;
    powerDisplay?: string;
    status?: RadioFrequency['status'];
    sourceUrls: string[];
  }
): RadioFrequency {
  return {
    id: `${txId}:sf${idx}`,
    valueKhz,
    band,
    transmitterId: txId,
    stationId: `${txId}:st:${idx}`,
    stationName,
    ...(opts.stationOriginalName ? { stationOriginalName: opts.stationOriginalName } : {}),
    ...(opts.callsign ? { callsign: opts.callsign } : {}),
    ...(opts.powerKw !== undefined ? { transmitterPowerKw: opts.powerKw } : {}),
    ...(opts.powerDisplay ? { powerDisplay: opts.powerDisplay } : {}),
    status: opts.status || 'active',
    sourceUrls: opts.sourceUrls,
    verifiedDate: VERIFIED_DATE,
  };
}

const KR_COMM_SRC = [
  'https://namu.wiki/w/%EA%B3%B5%EB%8F%99%EC%B2%B4%EB%9D%BC%EB%94%94%EC%98%A4',
  'https://ko.wikipedia.org/wiki/%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD%EC%9D%98_%EA%B3%B5%EB%8F%99%EC%B2%B4%EB%9D%BC%EB%94%94%EC%98%A4',
];

/**
 * Authoritative web-verified frequencies filling gaps in:
 * - kr_low_power_stations.ts (21 verified sites; 4 license-returned/unopened sites krlp:6,8,9,33 intentionally left unverified)
 * - jp_stations.ts (all 3 missing sites: jp:23 Imakane, jp:31 Kurihira/Shobu-Kuki, jp:34 Moriya)
 * - shortwave_stations.ts (all 16 domestic & international HF/SW/MW transmitter hubs)
 *
 * Legacy source files remain 100% untouched; these records attach cleanly via legacyId in stationCatalog.ts.
 */
export const SUPPLEMENTAL_FREQUENCIES_BY_ID: Record<string, RadioFrequency[]> = {
  // =========================================================================
  // 1. South Korea Low-Power Community FM & Relays (21 verified sites)
  // =========================================================================
  'krlp:4': [
    makeFreq('krlp:4', 1, 105700, 'FM', 'GO구리FM', {
      callsign: 'HLMA-LFM1009',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:5': [
    makeFreq('krlp:5', 1, 96300, 'FM', '수원공동체라디오 (수원FM)', {
      callsign: 'HLMA-LFM1007',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:10': [
    makeFreq('krlp:10', 1, 99100, 'FM', '영월FM공동체라디오', {
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: ['https://www.ywcf.or.kr/', ...KR_COMM_SRC],
    }),
  ],
  'krlp:11': [
    makeFreq('krlp:11', 1, 100500, 'FM', '공동체라디오태백FM', {
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:16': [
    makeFreq('krlp:16', 1, 98900, 'FM', '세종FM', {
      callsign: 'HLMA-LFM5003',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:17': [
    makeFreq('krlp:17', 1, 104900, 'FM', '금강FM', {
      callsign: 'HLMA-LFM5001',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:18': [
    makeFreq('krlp:18', 1, 104900, 'FM', '옥천FM', {
      callsign: 'HLMA-LFM5501',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:19': [
    makeFreq('krlp:19', 1, 93700, 'FM', '대전생활문화방송 (한밭FM)', {
      callsign: 'HLMA-LFM5002',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:20': [
    makeFreq('krlp:20', 1, 88100, 'FM', 'KBS대전 제1라디오 (원효봉)', {
      powerKw: 0.25,
      powerDisplay: '250W',
      sourceUrls: ['https://ko.wikipedia.org/wiki/%EC%9B%90%ED%9A%A8%EB%B4%89_%EC%A4%91%EA%B3%84%EC%86%8C'],
    }),
    makeFreq('krlp:20', 2, 91300, 'FM', '대전MBC 표준FM (원효봉)', {
      powerKw: 0.5,
      powerDisplay: '500W',
      sourceUrls: ['https://ko.wikipedia.org/wiki/%EC%9B%90%ED%9A%A8%EB%B4%89_%EC%A4%91%EA%B3%84%EC%86%8C'],
    }),
    makeFreq('krlp:20', 3, 96500, 'FM', 'TJB 파워FM (원효봉)', {
      powerKw: 0.5,
      powerDisplay: '500W',
      sourceUrls: ['https://ko.wikipedia.org/wiki/%EC%9B%90%ED%9A%A8%EB%B4%89_%EC%A4%91%EA%B3%84%EC%86%8C'],
    }),
  ],
  'krlp:21': [
    makeFreq('krlp:21', 1, 89100, 'FM', '성서공동체FM (SCN)', {
      callsign: 'HLMA-LFM6002',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:22': [
    makeFreq('krlp:22', 1, 104500, 'FM', '대구동구FM', {
      callsign: 'HLMA-LFM6003',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:23': [
    makeFreq('krlp:23', 1, 104500, 'FM', '와글사회적협동조합 (대구동구FM)', {
      callsign: 'HLMA-LFM6003',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:24': [
    makeFreq('krlp:24', 1, 89100, 'FM', '영주FM', {
      callsign: 'HLMA-LFM6001',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:25': [
    makeFreq('krlp:25', 1, 92700, 'FM', '성주FM', {
      callsign: 'HLMA-LFM6005',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:26': [
    makeFreq('krlp:26', 1, 93900, 'FM', '상주FM (한국문화나눔)', {
      callsign: 'HLMA-LFM6004',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:27': [
    makeFreq('krlp:27', 1, 91900, 'FM', '남해FM', {
      callsign: 'HLMA-LFM2002',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:28': [
    makeFreq('krlp:28', 1, 106300, 'FM', '연제FM', {
      callsign: 'HLMA-LFM2001',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:29': [
    makeFreq('krlp:29', 1, 88900, 'FM', '광주시민방송 (광주FM)', {
      callsign: 'HLMA-LFM3001',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:31': [
    makeFreq('krlp:31', 1, 92500, 'FM', '순천미디어네트워크 (순천만FM)', {
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:32': [
    makeFreq('krlp:32', 1, 93500, 'FM', '전주공동체라디오 (전주FM)', {
      callsign: 'HLMA-LFM7001',
      powerKw: 0.01,
      powerDisplay: '10W',
      sourceUrls: KR_COMM_SRC,
    }),
  ],
  'krlp:36': [
    makeFreq('krlp:36', 1, 88500, 'FM', 'AFN Eagle (Camp Red Cloud)', {
      status: 'historical',
      sourceUrls: ['https://namu.wiki/w/AFN%20Korea'],
    }),
    makeFreq('krlp:36', 2, 1161, 'AM', 'AFN The Eagle AM (Camp Red Cloud)', {
      powerKw: 0.25,
      powerDisplay: '250W',
      status: 'historical',
      sourceUrls: ['https://namu.wiki/w/AFN%20Korea'],
    }),
  ],

  // =========================================================================
  // 2. Japan Missing Legacy Sites (3/3 verified)
  // =========================================================================
  'jp:23': [
    makeFreq('jp:23', 1, 1161, 'AM', 'NHK 하코다테 제1라디오 (이마카네)', {
      stationOriginalName: 'NHK函館ラジオ第1放送 (今金中継局)',
      powerKw: 0.1,
      powerDisplay: '100W',
      sourceUrls: ['https://ja.wikipedia.org/wiki/%E4%BB%8A%E9%87%91%E3%83%A9%E3%82%B8%E3%82%AA%E4%B8%AD%E7%B6%99%E5%B1%80'],
    }),
    makeFreq('jp:23', 2, 1539, 'AM', 'NHK 하코다테 제2라디오 (이마카네)', {
      stationOriginalName: 'NHK函館ラジオ第2放送 (今金中継局)',
      powerKw: 0.1,
      powerDisplay: '100W',
      status: 'historical',
      sourceUrls: ['https://ja.wikipedia.org/wiki/%E4%BB%8A%E9%87%91%E3%83%A9%E3%82%B8%E3%82%AA%E4%B8%AD%E7%B6%99%E5%B1%80'],
    }),
  ],
  'jp:31': [
    makeFreq('jp:31', 1, 594, 'AM', 'NHK 도쿄 제1라디오 (쇼부쿠키)', {
      stationOriginalName: 'NHK東京ラジオ第1放送 (菖蒲久喜)',
      callsign: 'JOAK',
      powerKw: 300,
      powerDisplay: '300 kW',
      sourceUrls: ['https://ja.wikipedia.org/wiki/NHK%E8%8F%96%E8%92%B2%E4%B9%85%E5%96%9C%E3%83%A9%E3%82%B8%E3%82%AA%E6%94%BE%E9%80%81%E6%89%80'],
    }),
    makeFreq('jp:31', 2, 693, 'AM', 'NHK 도쿄 제2라디오 (쇼부쿠키)', {
      stationOriginalName: 'NHK東京ラジオ第2放送 (菖蒲久喜)',
      callsign: 'JOAB',
      powerKw: 500,
      powerDisplay: '500 kW',
      status: 'historical',
      sourceUrls: ['https://ja.wikipedia.org/wiki/NHK%E8%8F%96%E8%92%B2%E4%B9%85%E5%96%9C%E3%83%A9%E3%82%B8%E3%82%AA%E6%94%BE%E9%80%81%E6%89%80'],
    }),
  ],
  'jp:34': [
    makeFreq('jp:34', 1, 88100, 'FM', 'LuckyFM 이바라키방송 (모리야 보완중계국)', {
      stationOriginalName: 'LuckyFM茨城放送 (守谷FM補完中継局)',
      powerKw: 0.02,
      powerDisplay: '20W',
      sourceUrls: ['https://ja.wikipedia.org/wiki/%E8%8C%A8%E5%9F%8E%E6%94%BE%E9%80%81'],
    }),
    makeFreq('jp:34', 2, 855, 'AM', '라디오 키랏토 (쓰쿠바 엑스포 85)', {
      stationOriginalName: 'ラジオきらっと (科学万博つくば85)',
      callsign: 'JO2C',
      powerKw: 1,
      powerDisplay: '1 kW',
      status: 'historical',
      sourceUrls: ['https://ja.wikipedia.org/wiki/%E3%83%A9%E3%82%B8%E3%82%AA%E3%81%8D%E3%82%89%E3%81%A3%E3%81%A8'],
    }),
  ],

  // =========================================================================
  // 3. Shortwave Transmitters (All 16 sw:0..15 verified from authoritative sources)
  // =========================================================================
  'sw:0': [
    makeFreq('sw:0', 1, 9515, 'SW', 'KBS 월드라디오 (김제)', {
      stationOriginalName: 'KBS World Radio (Gimje)',
      powerKw: 250,
      powerDisplay: '250 kW',
      sourceUrls: ['https://world.kbs.co.kr/', 'https://ko.wikipedia.org/wiki/KBS_%EA%B9%80%EC%A0%9C%EC%86%A1%EC%8B%A0%EC%86%8C'],
    }),
    makeFreq('sw:0', 2, 9570, 'SW', 'KBS 월드라디오 (김제)', {
      stationOriginalName: 'KBS World Radio (Gimje)',
      powerKw: 250,
      powerDisplay: '250 kW',
      sourceUrls: ['https://world.kbs.co.kr/', 'https://ko.wikipedia.org/wiki/KBS_%EA%B9%80%EC%A0%9C%EC%86%A1%EC%8B%A0%EC%86%8C'],
    }),
    makeFreq('sw:0', 3, 9770, 'SW', 'KBS 월드라디오 (김제)', {
      stationOriginalName: 'KBS World Radio (Gimje)',
      powerKw: 250,
      powerDisplay: '250 kW',
      sourceUrls: ['https://world.kbs.co.kr/', 'https://ko.wikipedia.org/wiki/KBS_%EA%B9%80%EC%A0%9C%EC%86%A1%EC%8B%A0%EC%86%8C'],
    }),
    makeFreq('sw:0', 4, 11810, 'SW', 'KBS 월드라디오 (김제)', {
      stationOriginalName: 'KBS World Radio (Gimje)',
      powerKw: 250,
      powerDisplay: '250 kW',
      sourceUrls: ['https://world.kbs.co.kr/', 'https://ko.wikipedia.org/wiki/KBS_%EA%B9%80%EC%A0%9C%EC%86%A1%EC%8B%A0%EC%86%8C'],
    }),
  ],
  'sw:1': [
    makeFreq('sw:1', 1, 6015, 'SW', 'KBS 한민족방송 제1방송 (화성)', {
      stationOriginalName: 'KBS Hanminjok Radio (Hwaseong)',
      callsign: 'HLK2',
      powerKw: 100,
      powerDisplay: '100 kW',
      sourceUrls: ['https://ko.wikipedia.org/wiki/KBS_%ED%95%9C%EB%AF%BC%EC%A1%B1%EB%B0%A9%EC%86%A1'],
    }),
    makeFreq('sw:1', 2, 603, 'AM', 'KBS 해피FM 중파 (남양/화성)', {
      stationOriginalName: 'KBS Happy FM AM (Namyang)',
      powerKw: 500,
      powerDisplay: '500 kW',
      sourceUrls: ['https://ko.wikipedia.org/wiki/KBS_%EB%82%A8%EC%96%91%EC%86%A1%EC%8B%A0%EC%86%8C'],
    }),
  ],
  'sw:2': [
    makeFreq('sw:2', 1, 3985, 'SW', '희망의 메아리 (수도권 단파 송출망)', {
      stationOriginalName: 'Voice of Hope (VOH)',
      status: 'unknown',
      sourceUrls: ['https://namu.wiki/w/%ED%9D%AC%EB%A7%9D%EC%9D%98%20%EB%A9%94%EC%95%84%EB%A6%AC'],
    }),
    makeFreq('sw:2', 2, 4885, 'SW', '희망의 메아리 (수도권 단파 송출망)', {
      stationOriginalName: 'Voice of Hope (VOH)',
      status: 'unknown',
      sourceUrls: ['https://namu.wiki/w/%ED%9D%AC%EB%A7%9D%EC%9D%98%20%EB%A9%94%EC%95%84%EB%A6%AC'],
    }),
    makeFreq('sw:2', 3, 6250, 'SW', '희망의 메아리 (수도권 단파 송출망)', {
      stationOriginalName: 'Voice of Hope (VOH)',
      status: 'unknown',
      sourceUrls: ['https://namu.wiki/w/%ED%9D%AC%EB%A7%9D%EC%9D%98%20%EB%A9%94%EC%95%84%EB%A6%AC'],
    }),
  ],
  'sw:3': [
    makeFreq('sw:3', 1, 5995, 'SW', '희망의 메아리 (노원권 단파 송출망)', {
      stationOriginalName: 'Voice of Hope (VOH)',
      status: 'unknown',
      sourceUrls: ['https://namu.wiki/w/%ED%9D%AC%EB%A7%9D%EC%9D%98%20%EB%A9%94%EC%95%84%EB%A6%AC'],
    }),
    makeFreq('sw:3', 2, 6350, 'SW', '희망의 메아리 (노원권 단파 송출망)', {
      stationOriginalName: 'Voice of Hope (VOH)',
      status: 'unknown',
      sourceUrls: ['https://namu.wiki/w/%ED%9D%AC%EB%A7%9D%EC%9D%98%20%EB%A9%94%EC%95%84%EB%A6%AC'],
    }),
  ],
  'sw:4': [
    makeFreq('sw:4', 1, 5000, 'SW', 'KRISS 대한민국 표준주파수국 (HLA)', {
      stationOriginalName: 'KRISS Standard Frequency & Time Signal HLA',
      callsign: 'HLA',
      powerKw: 2,
      powerDisplay: '2 kW',
      sourceUrls: ['https://www.kriss.re.kr/', 'https://ko.wikipedia.org/wiki/HLA'],
    }),
  ],
  'sw:5': [
    makeFreq('sw:5', 1, 3585, 'SW', '기상청 해양기상 무선팩스 (WE-FAX)', {
      stationOriginalName: 'KMA Weather Facsimile HLL2',
      callsign: 'HLL2',
      sourceUrls: ['https://www.weather.go.kr/', 'https://www.law.go.kr/'],
    }),
    makeFreq('sw:5', 2, 5857.5, 'SW', '기상청 해양기상 방송·팩스 (HLL2)', {
      stationOriginalName: 'KMA Marine Weather Broadcast & FAX HLL2',
      callsign: 'HLL2',
      sourceUrls: ['https://www.weather.go.kr/', 'https://www.law.go.kr/'],
    }),
    makeFreq('sw:5', 3, 7433.5, 'SW', '기상청 해양기상 무선팩스 (WE-FAX)', {
      stationOriginalName: 'KMA Weather Facsimile HLL2',
      callsign: 'HLL2',
      sourceUrls: ['https://www.weather.go.kr/', 'https://www.law.go.kr/'],
    }),
    makeFreq('sw:5', 4, 9165, 'SW', '기상청 해양기상 무선팩스 (WE-FAX)', {
      stationOriginalName: 'KMA Weather Facsimile HLL2',
      callsign: 'HLL2',
      sourceUrls: ['https://www.weather.go.kr/', 'https://www.law.go.kr/'],
    }),
    makeFreq('sw:5', 5, 13570, 'SW', '기상청 해양기상 무선팩스 (WE-FAX)', {
      stationOriginalName: 'KMA Weather Facsimile HLL2',
      callsign: 'HLL2',
      sourceUrls: ['https://www.weather.go.kr/', 'https://www.law.go.kr/'],
    }),
  ],
  'sw:6': [
    makeFreq('sw:6', 1, 5985, 'SW', 'NHK 월드 라디오 일본 (야마타)', {
      stationOriginalName: 'NHK WORLD-JAPAN (KDDI八俣送信所)',
      powerKw: 300,
      powerDisplay: '300 kW',
      sourceUrls: ['https://www3.nhk.or.jp/nhkworld/', 'https://ja.wikipedia.org/wiki/KDDI%E5%85%AB%E4%BF%A3%E9%80%81%E4%BF%A1%E6%89%80'],
    }),
    makeFreq('sw:6', 2, 6190, 'SW', 'NHK 월드 라디오 일본 (야마타)', {
      stationOriginalName: 'NHK WORLD-JAPAN (KDDI八俣送信所)',
      powerKw: 300,
      powerDisplay: '300 kW',
      sourceUrls: ['https://www3.nhk.or.jp/nhkworld/', 'https://ja.wikipedia.org/wiki/KDDI%E5%85%AB%E4%BF%A3%E9%80%81%E4%BF%A1%E6%89%80'],
    }),
    makeFreq('sw:6', 3, 9560, 'SW', 'NHK 월드 라디오 일본 (야마타)', {
      stationOriginalName: 'NHK WORLD-JAPAN (KDDI八俣送信所)',
      powerKw: 300,
      powerDisplay: '300 kW',
      sourceUrls: ['https://www3.nhk.or.jp/nhkworld/', 'https://ja.wikipedia.org/wiki/KDDI%E5%85%AB%E4%BF%A3%E9%80%81%E4%BF%A1%E6%89%80'],
    }),
    makeFreq('sw:6', 4, 11815, 'SW', 'NHK 월드 라디오 일본 (야마타)', {
      stationOriginalName: 'NHK WORLD-JAPAN (KDDI八俣送信所)',
      powerKw: 300,
      powerDisplay: '300 kW',
      sourceUrls: ['https://www3.nhk.or.jp/nhkworld/', 'https://ja.wikipedia.org/wiki/KDDI%E5%85%AB%E4%BF%A3%E9%80%81%E4%BF%A1%E6%89%80'],
    }),
    makeFreq('sw:6', 5, 17560, 'SW', 'NHK 월드 라디오 일본 (야마타)', {
      stationOriginalName: 'NHK WORLD-JAPAN (KDDI八俣送信所)',
      powerKw: 300,
      powerDisplay: '300 kW',
      sourceUrls: ['https://www3.nhk.or.jp/nhkworld/', 'https://ja.wikipedia.org/wiki/KDDI%E5%85%AB%E4%BF%A3%E9%80%81%E4%BF%A1%E6%89%80'],
    }),
  ],
  'sw:7': [
    makeFreq('sw:7', 1, 3925, 'SW', '라디오 닛케이 제1방송 (네무로)', {
      stationOriginalName: 'ラジオNIKKEI第1 (根室送信所)',
      callsign: 'JOZ4',
      powerKw: 10,
      powerDisplay: '10 kW',
      sourceUrls: ['https://www.radionikkei.jp/', 'https://ja.wikipedia.org/wiki/%E6%97%A5%E7%B5%8C%E3%83%A9%E3%82%B8%E3%82%AA%E6%94%BE%E9%80%81'],
    }),
  ],
  'sw:8': [
    makeFreq('sw:8', 1, 3945, 'SW', '라디오 닛케이 제2방송 (나가라)', {
      stationOriginalName: 'ラジオNIKKEI第2 (長柄送信所)',
      callsign: 'JOZ5',
      powerKw: 10,
      powerDisplay: '10 kW',
      sourceUrls: ['https://www.radionikkei.jp/', 'https://ja.wikipedia.org/wiki/%E6%97%A5%E7%B5%8C%E3%83%A9%E3%82%B8%E3%82%AA%E6%94%BE%E9%80%81'],
    }),
    makeFreq('sw:8', 2, 6055, 'SW', '라디오 닛케이 제1방송 (나가라)', {
      stationOriginalName: 'ラジオNIKKEI第1 (長柄送信所)',
      callsign: 'JOZ2',
      powerKw: 50,
      powerDisplay: '50 kW',
      sourceUrls: ['https://www.radionikkei.jp/', 'https://ja.wikipedia.org/wiki/%E6%97%A5%E7%B5%8C%E3%83%A9%E3%82%B8%E3%82%AA%E6%94%BE%E9%80%81'],
    }),
    makeFreq('sw:8', 3, 6115, 'SW', '라디오 닛케이 제2방송 (나가라)', {
      stationOriginalName: 'ラジオNIKKEI第2 (長柄送信所)',
      callsign: 'JOZ6',
      powerKw: 50,
      powerDisplay: '50 kW',
      sourceUrls: ['https://www.radionikkei.jp/', 'https://ja.wikipedia.org/wiki/%E6%97%A5%E7%B5%8C%E3%83%A9%E3%82%B8%E3%82%AA%E6%94%BE%E9%80%81'],
    }),
    makeFreq('sw:8', 4, 9595, 'SW', '라디오 닛케이 제1방송 (나가라)', {
      stationOriginalName: 'ラジオNIKKEI第1 (長柄送信所)',
      callsign: 'JOZ3',
      powerKw: 50,
      powerDisplay: '50 kW',
      sourceUrls: ['https://www.radionikkei.jp/', 'https://ja.wikipedia.org/wiki/%E6%97%A5%E7%B5%8C%E3%83%A9%E3%82%B8%E3%82%AA%E6%94%BE%E9%80%81'],
    }),
    makeFreq('sw:8', 5, 9760, 'SW', '라디오 닛케이 제2방송 (나가라)', {
      stationOriginalName: 'ラジオNIKKEI第2 (長柄送信所)',
      callsign: 'JOZ7',
      powerKw: 50,
      powerDisplay: '50 kW',
      sourceUrls: ['https://www.radionikkei.jp/', 'https://ja.wikipedia.org/wiki/%E6%97%A5%E7%B5%8C%E3%83%A9%E3%82%B8%E3%82%AA%E6%94%BE%E9%80%81'],
    }),
  ],
  'sw:9': [
    makeFreq('sw:9', 1, 6180, 'SW', '타이완국제방송 RTI (단수이)', {
      stationOriginalName: 'Radio Taiwan International (淡水)',
      powerKw: 100,
      powerDisplay: '100 kW',
      sourceUrls: ['https://www.rti.org.tw/', 'https://en.wikipedia.org/wiki/Radio_Taiwan_International'],
    }),
    makeFreq('sw:9', 2, 9545, 'SW', '타이완국제방송 RTI (단수이)', {
      stationOriginalName: 'Radio Taiwan International (淡水)',
      powerKw: 100,
      powerDisplay: '100 kW',
      sourceUrls: ['https://www.rti.org.tw/', 'https://en.wikipedia.org/wiki/Radio_Taiwan_International'],
    }),
    makeFreq('sw:9', 3, 11850, 'SW', '타이완국제방송 RTI (단수이)', {
      stationOriginalName: 'Radio Taiwan International (淡水)',
      powerKw: 100,
      powerDisplay: '100 kW',
      sourceUrls: ['https://www.rti.org.tw/', 'https://en.wikipedia.org/wiki/Radio_Taiwan_International'],
    }),
    makeFreq('sw:9', 4, 15145, 'SW', '타이완국제방송 RTI (단수이)', {
      stationOriginalName: 'Radio Taiwan International (淡水)',
      powerKw: 100,
      powerDisplay: '100 kW',
      sourceUrls: ['https://www.rti.org.tw/', 'https://en.wikipedia.org/wiki/Radio_Taiwan_International'],
    }),
  ],
  'sw:10': [
    makeFreq('sw:10', 1, 9405, 'SW', '타이완국제방송 RTI (바오중)', {
      stationOriginalName: 'Radio Taiwan International (褒忠)',
      powerKw: 100,
      powerDisplay: '100 kW',
      sourceUrls: ['https://www.rti.org.tw/', 'https://en.wikipedia.org/wiki/Radio_Taiwan_International'],
    }),
    makeFreq('sw:10', 2, 9715, 'SW', '타이완국제방송 RTI 한국어 (바오중)', {
      stationOriginalName: 'Radio Taiwan International (褒忠)',
      powerKw: 100,
      powerDisplay: '100 kW',
      sourceUrls: ['https://www.rti.org.tw/', 'https://en.wikipedia.org/wiki/Radio_Taiwan_International'],
    }),
    makeFreq('sw:10', 3, 9740, 'SW', '타이완국제방송 RTI (바오중)', {
      stationOriginalName: 'Radio Taiwan International (褒忠)',
      powerKw: 100,
      powerDisplay: '100 kW',
      sourceUrls: ['https://www.rti.org.tw/', 'https://en.wikipedia.org/wiki/Radio_Taiwan_International'],
    }),
    makeFreq('sw:10', 4, 11600, 'SW', '타이완국제방송 RTI (바오중)', {
      stationOriginalName: 'Radio Taiwan International (褒忠)',
      powerKw: 100,
      powerDisplay: '100 kW',
      sourceUrls: ['https://www.rti.org.tw/', 'https://en.wikipedia.org/wiki/Radio_Taiwan_International'],
    }),
  ],
  'sw:11': [
    makeFreq('sw:11', 1, 7470, 'SW', '타슈켄트 단파 중계국 (RRTM)', {
      stationOriginalName: 'RRTM Tashkent Shortwave Relay',
      powerKw: 100,
      powerDisplay: '100 kW',
      sourceUrls: ['https://www.hfcc.org/'],
    }),
    makeFreq('sw:11', 2, 9340, 'SW', '타슈켄트 단파 중계국 (RRTM)', {
      stationOriginalName: 'RRTM Tashkent Shortwave Relay',
      powerKw: 100,
      powerDisplay: '100 kW',
      sourceUrls: ['https://www.hfcc.org/'],
    }),
  ],
  'sw:12': [
    makeFreq('sw:12', 1, 5965, 'SW', '중국국제방송 CRI (베이징 팡산)', {
      stationOriginalName: 'China Radio International (北京房山)',
      powerKw: 500,
      powerDisplay: '500 kW',
      sourceUrls: ['https://en.wikipedia.org/wiki/China_Radio_International'],
    }),
  ],
  'sw:13': [
    makeFreq('sw:13', 1, 7445, 'SW', 'BBC 월드 서비스 / Encompass (우퍼턴)', {
      stationOriginalName: 'BBC World Service / Encompass (Woofferton)',
      powerKw: 250,
      powerDisplay: '250 kW',
      sourceUrls: ['https://en.wikipedia.org/wiki/Woofferton_transmitting_station'],
    }),
  ],
  'sw:14': [
    makeFreq('sw:14', 1, 17850, 'SW', '프랑스국제방송 RFI / TDF (이쑤덩)', {
      stationOriginalName: 'Radio France Internationale / TDF (Issoudun)',
      powerKw: 500,
      powerDisplay: '500 kW',
      sourceUrls: ['https://en.wikipedia.org/wiki/Issoudun_shortwave_transmitter'],
    }),
  ],
  'sw:15': [
    makeFreq('sw:15', 1, 11930, 'SW', '미국의 소리 VOA (그린빌 Site B)', {
      stationOriginalName: 'Voice of America / IBB (Greenville Site B)',
      powerKw: 250,
      powerDisplay: '250 kW',
      status: 'historical',
      sourceUrls: ['https://en.wikipedia.org/wiki/Edward_R._Murrow_Transmitting_Station'],
    }),
    makeFreq('sw:15', 2, 13605, 'SW', '미국의 소리 VOA (그린빌 Site B)', {
      stationOriginalName: 'Voice of America / IBB (Greenville Site B)',
      powerKw: 250,
      powerDisplay: '250 kW',
      status: 'historical',
      sourceUrls: ['https://en.wikipedia.org/wiki/Edward_R._Murrow_Transmitting_Station'],
    }),
    makeFreq('sw:15', 3, 17680, 'SW', '미국의 소리 VOA (그린빌 Site B)', {
      stationOriginalName: 'Voice of America / IBB (Greenville Site B)',
      powerKw: 250,
      powerDisplay: '250 kW',
      status: 'historical',
      sourceUrls: ['https://en.wikipedia.org/wiki/Edward_R._Murrow_Transmitting_Station'],
    }),
  ],
};
