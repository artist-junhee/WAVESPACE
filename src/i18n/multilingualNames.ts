import type { CountryCode } from '@/src/radio/stationTypes';
import type { StationRecord } from '@/src/types';

export interface MultilingualName {
  originalName: string;
  originalLanguage: 'ko' | 'en' | 'ja' | 'ru' | 'zh' | 'other';
  ko?: string;
  en?: string;
  ja?: string;
  zhCN?: string;
  zhTW?: string;
  ru?: string;
  aliases?: string[];
}

export type PrimaryLocale = 'ko' | 'en' | 'ja' | 'zhCN' | 'zhTW' | 'ru';

export function mapAppLangToLocale(lang: string): PrimaryLocale {
  if (lang === 'KR' || lang === 'KP') return 'ko';
  if (lang === 'JP') return 'ja';
  if (lang === 'CN') return 'zhCN';
  if (lang === 'TW') return 'zhTW';
  if (lang === 'RU') return 'ru';
  return 'en';
}

const COUNTRY_NAMES: Record<string, Record<PrimaryLocale, string>> = {
  KR: { ko: '대한민국', en: 'South Korea', ja: '大韓民国', zhCN: '韩国', zhTW: '南韓', ru: 'Южная Корея' },
  JP: { ko: '일본', en: 'Japan', ja: '日本', zhCN: '日本', zhTW: '日本', ru: 'Япония' },
  RU: { ko: '러시아', en: 'Russia', ja: 'ロシア', zhCN: '俄罗斯', zhTW: '俄羅斯', ru: 'Россия' },
  TW: { ko: '대만', en: 'Taiwan', ja: '台湾', zhCN: '中国台湾', zhTW: '臺灣', ru: 'Тайвань' },
  CN: { ko: '중국', en: 'China', ja: '中国', zhCN: '中国', zhTW: '中國', ru: 'Китай' },
  UZ: { ko: '우즈베키스탄', en: 'Uzbekistan', ja: 'ウズベキスタン', zhCN: '乌兹别克斯坦', zhTW: '烏茲別克', ru: 'Узбекистан' },
  GB: { ko: '영국', en: 'United Kingdom', ja: 'イギリス', zhCN: '英国', zhTW: '英國', ru: 'Великобритания' },
  FR: { ko: '프랑스', en: 'France', ja: 'フランス', zhCN: '法国', zhTW: '法國', ru: 'Франция' },
  US: { ko: '미국', en: 'United States', ja: 'アメリカ合衆国', zhCN: '美国', zhTW: '美國', ru: 'США' },
  // Europe (New Global Facilities)
  DE: { ko: '독일', en: 'Germany', ja: 'ドイツ', zhCN: '德国', zhTW: '德國', ru: 'Германия' },
  AT: { ko: '오스트리아', en: 'Austria', ja: 'オーストリア', zhCN: '奥地利', zhTW: '奧地利', ru: 'Австрия' },
  CH: { ko: '스위스', en: 'Switzerland', ja: 'スイス', zhCN: '瑞士', zhTW: '瑞士', ru: 'Швейцария' },
  IT: { ko: '이탈리아', en: 'Italy', ja: 'イタリア', zhCN: '意大利', zhTW: '義大利', ru: 'Италия' },
  ES: { ko: '스페인', en: 'Spain', ja: 'スペイン', zhCN: '西班牙', zhTW: '西班牙', ru: 'Испания' },
  NL: { ko: '네덜란드', en: 'Netherlands', ja: 'オランダ', zhCN: '荷兰', zhTW: '荷蘭', ru: 'Нидерланды' },
  BE: { ko: '벨기에', en: 'Belgium', ja: 'ベルギー', zhCN: '比利时', zhTW: '比利時', ru: 'Бельгия' },
  DK: { ko: '덴마크', en: 'Denmark', ja: 'デンマーク', zhCN: '丹麦', zhTW: '丹麥', ru: 'Дания' },
  SE: { ko: '스웨덴', en: 'Sweden', ja: 'スウェーデン', zhCN: '瑞典', zhTW: '瑞典', ru: 'Швеция' },
  NO: { ko: '노르웨이', en: 'Norway', ja: 'ノルウェー', zhCN: '挪威', zhTW: '挪威', ru: 'Норвегия' },
  FI: { ko: '핀란드', en: 'Finland', ja: 'フィンランド', zhCN: '芬兰', zhTW: '芬蘭', ru: 'Финляндия' },
  PL: { ko: '폴란드', en: 'Poland', ja: 'ポーランド', zhCN: '波兰', zhTW: '波蘭', ru: 'Польша' },
  CZ: { ko: '체코', en: 'Czechia', ja: 'チェコ', zhCN: '捷克', zhTW: '捷克', ru: 'Чехия' },
  RO: { ko: '루마니아', en: 'Romania', ja: 'ルーマニア', zhCN: '罗马尼亚', zhTW: '羅馬尼亞', ru: 'Румыния' },
  HU: { ko: '헝가리', en: 'Hungary', ja: 'ハンガリー', zhCN: '匈牙利', zhTW: '匈牙利', ru: 'Венгрия' },
  UA: { ko: '우크라이나', en: 'Ukraine', ja: 'ウクライナ', zhCN: '乌克兰', zhTW: '烏克蘭', ru: 'Украина' },
  LU: { ko: '룩셈부르크', en: 'Luxembourg', ja: 'ルクセンブルク', zhCN: '卢森堡', zhTW: '盧森堡', ru: 'Люксембург' },
  IE: { ko: '아일랜드', en: 'Ireland', ja: 'アイルランド', zhCN: '爱尔兰', zhTW: '愛爾蘭', ru: 'Ирландия' },
  IS: { ko: '아이슬란드', en: 'Iceland', ja: 'アイスランド', zhCN: '冰岛', zhTW: '冰島', ru: 'Исландия' },
  BG: { ko: '불가리아', en: 'Bulgaria', ja: 'ブルガリア', zhCN: '保加利亚', zhTW: '保加利亞', ru: 'Болгария' },
  GR: { ko: '그리스', en: 'Greece', ja: 'ギリシャ', zhCN: '希腊', zhTW: '希臘', ru: 'Греция' },
  HR: { ko: '크로아티아', en: 'Croatia', ja: 'クロアチア', zhCN: '克罗地亚', zhTW: '克羅埃西亞', ru: 'Хорватия' },
  SK: { ko: '슬로바키아', en: 'Slovakia', ja: 'スロバキア', zhCN: '斯洛伐克', zhTW: '斯洛伐克', ru: 'Словакия' },
  SI: { ko: '슬로베니아', en: 'Slovenia', ja: 'スロベニア', zhCN: '斯洛文尼亚', zhTW: '斯洛維尼亞', ru: 'Словения' },
  PT: { ko: '포르투갈', en: 'Portugal', ja: 'ポルトガル', zhCN: '葡萄牙', zhTW: '葡萄牙', ru: 'Португалия' },
  RS: { ko: '세르비아', en: 'Serbia', ja: 'セルビア', zhCN: '塞尔维亚', zhTW: '塞爾維亞', ru: 'Сербия' },
  BA: { ko: '보스니아 헤르체고비나', en: 'Bosnia & Herzegovina', ja: 'ボスニア・ヘルツェゴビナ', zhCN: '波黑', zhTW: '波士尼亞與赫塞哥維納', ru: 'Босния и Герцеговина' },
  BY: { ko: '벨라루스', en: 'Belarus', ja: 'ベラルーシ', zhCN: '白俄罗斯', zhTW: '白俄羅斯', ru: 'Беларусь' },
  MT: { ko: '몰타', en: 'Malta', ja: 'マルタ', zhCN: '马耳他', zhTW: '馬爾他', ru: 'Мальта' },
  MC: { ko: '모나코', en: 'Monaco', ja: 'モナコ', zhCN: '摩纳哥', zhTW: '摩納哥', ru: 'Монако' },
  MK: { ko: '북마케도니아', en: 'North Macedonia', ja: '北マケドニア', zhCN: '北马其顿', zhTW: '北馬其頓', ru: 'Северная Македония' },
  // Asia
  HK: { ko: '홍콩', en: 'Hong Kong', ja: '香港', zhCN: '中国香港', zhTW: '香港', ru: 'Гонконг' },
  MN: { ko: '몽골', en: 'Mongolia', ja: 'モンゴル', zhCN: '蒙古', zhTW: '蒙古', ru: 'Монголия' },
  IN: { ko: '인도', en: 'India', ja: 'インド', zhCN: '印度', zhTW: '印度', ru: 'Индия' },
  ID: { ko: '인도네시아', en: 'Indonesia', ja: 'インドネシア', zhCN: '印度尼西亚', zhTW: '印尼', ru: 'Индонезия' },
  PH: { ko: '필리핀', en: 'Philippines', ja: 'フィリピン', zhCN: '菲律宾', zhTW: '菲律賓', ru: 'Филиппины' },
  TH: { ko: '태국', en: 'Thailand', ja: 'タイ', zhCN: '泰国', zhTW: '泰國', ru: 'Таиланд' },
  VN: { ko: '베트남', en: 'Vietnam', ja: 'ベトナム', zhCN: '越南', zhTW: '越南', ru: 'Вьетнам' },
  MY: { ko: '말레이시아', en: 'Malaysia', ja: 'マレーシア', zhCN: '马来西亚', zhTW: '馬來西亞', ru: 'Малайзия' },
  SG: { ko: '싱가포르', en: 'Singapore', ja: 'シンガポール', zhCN: '新加坡', zhTW: '新加坡', ru: 'Сингапур' },
  LK: { ko: '스리랑카', en: 'Sri Lanka', ja: 'スリランカ', zhCN: '斯里兰卡', zhTW: '斯里蘭卡', ru: 'Шри-Ланка' },
  // North & South America
  CA: { ko: '캐나다', en: 'Canada', ja: 'カナダ', zhCN: '加拿大', zhTW: '加拿大', ru: 'Канада' },
  MX: { ko: '멕시코', en: 'Mexico', ja: 'メキシコ', zhCN: '墨西哥', zhTW: '墨西哥', ru: 'Мексика' },
  CU: { ko: '쿠바', en: 'Cuba', ja: 'キューバ', zhCN: '古巴', zhTW: '古巴', ru: 'Куба' },
  AG: { ko: '앤티가 바부다', en: 'Antigua & Barbuda', ja: 'アンティグア・バーブーダ', zhCN: '安提瓜和巴布达', zhTW: '安地卡及巴布達', ru: 'Антигуа и Барбуда' },
  BR: { ko: '브라질', en: 'Brazil', ja: 'ブラジル', zhCN: '巴西', zhTW: '巴西', ru: 'Бразилия' },
  AR: { ko: '아르헨티나', en: 'Argentina', ja: 'アルゼンチン', zhCN: '阿根廷', zhTW: '阿根廷', ru: 'Аргентина' },
  CL: { ko: '칠레', en: 'Chile', ja: 'チリ', zhCN: '智利', zhTW: '智利', ru: 'Чили' },
  PE: { ko: '페루', en: 'Peru', ja: 'ペルー', zhCN: '秘鲁', zhTW: '秘魯', ru: 'Перу' },
  EC: { ko: '에콰도르', en: 'Ecuador', ja: 'エクアドル', zhCN: '厄瓜多尔', zhTW: '厄瓜多', ru: 'Эквадор' },
  // Oceania
  AU: { ko: '호주', en: 'Australia', ja: 'オーストラリア', zhCN: '澳大利亚', zhTW: '澳洲', ru: 'Австралия' },
  NZ: { ko: '뉴질랜드', en: 'New Zealand', ja: 'ニュージーランド', zhCN: '新西兰', zhTW: '紐西蘭', ru: 'Новая Зеландия' },
  // Africa
  ZA: { ko: '남아프리카공화국', en: 'South Africa', ja: '南アフリカ', zhCN: '南非', zhTW: '南非', ru: 'ЮАР' },
  EG: { ko: '이집트', en: 'Egypt', ja: 'エジプト', zhCN: '埃及', zhTW: '埃及', ru: 'Египет' },
  MA: { ko: '모로코', en: 'Morocco', ja: 'モロッコ', zhCN: '摩洛哥', zhTW: '摩洛哥', ru: 'Марокко' },
  KE: { ko: '케냐', en: 'Kenya', ja: 'ケニア', zhCN: '肯尼亚', zhTW: '肯亞', ru: 'Кения' },
  NG: { ko: '나이지리아', en: 'Nigeria', ja: 'ナイジェリア', zhCN: '尼日利亚', zhTW: '奈及利亞', ru: 'Нигерия' },
  DZ: { ko: '알제리', en: 'Algeria', ja: 'アルジェリア', zhCN: '阿尔及利亚', zhTW: '阿爾及利亞', ru: 'Алжир' },
  MG: { ko: '마다가스카르', en: 'Madagascar', ja: 'マダガスカル', zhCN: '马达加斯加', zhTW: '馬達加斯加', ru: 'Мадагаскар' },
  RW: { ko: '르완다', en: 'Rwanda', ja: 'ルワンダ', zhCN: '卢旺达', zhTW: '盧安達', ru: 'Руанда' },
  OTHER: { ko: '기타', en: 'Other', ja: 'その他', zhCN: '其他', zhTW: '其他', ru: 'Другие' },
};

export function inferCountryCode(countryLabel: string, explicit?: CountryCode | string): string | undefined {
  if (explicit && COUNTRY_NAMES[explicit]) return explicit;
  if (countryLabel.includes('대한민국') || countryLabel.includes('KR')) return 'KR';
  if (countryLabel.includes('일본') || countryLabel.includes('Japan') || countryLabel.includes('JP')) return 'JP';
  if (countryLabel.includes('러시아') || countryLabel.includes('RU')) return 'RU';
  if (countryLabel.includes('대만') || countryLabel.includes('Taiwan')) return 'TW';
  if (countryLabel.includes('중국')) return 'CN';
  if (countryLabel.includes('우즈베키스탄')) return 'UZ';
  if (countryLabel.includes('영국')) return 'GB';
  if (countryLabel.includes('프랑스')) return 'FR';
  if (countryLabel.includes('미국')) return 'US';
  return explicit;
}

/**
 * Authentic DPRK geographic country orthography (조선말대사전 / DPRK official atlas spellings).
 * Applied strictly when lang === 'KP'; never alters South Korean (KR) or other locales.
 */
const KP_COUNTRY_NAMES: Record<string, string> = {
  KR: '한국',
  JP: '일본',
  RU: '로씨야',
  TW: '대만',
  CN: '중국',
  UZ: '우즈베끼스딴',
  GB: '영국',
  FR: '프랑스',
  US: '미국',
  DE: '도이췰란드',
  AT: '오스트리아',
  CH: '스위스',
  IT: '이딸리아',
  ES: '에스빠냐',
  NL: '네데를란드',
  BE: '벨기끄',
  DK: '단마르크',
  SE: '스웨리예',
  NO: '노르웨이',
  FI: '핀란드',
  PL: '뽈스까',
  CZ: '체스꼬',
  RO: '로므니아',
  HU: '웽그리아',
  UA: '우크라이나',
  LU: '룩셈부르그',
  IE: '아일랜드',
  IS: '이슬란드',
  BG: '벌가리아',
  GR: '그리스',
  HR: '크로아찌아',
  SK: '슬로벤스꼬',
  SI: '슬로베니아',
  PT: '뽀르뚜갈',
  RS: '세르비아',
  BA: '보스니아-헤르쩨고비나',
  BY: '벨라루씨',
  MT: '말따',
  MC: '모나꼬',
  MK: '북마케도니아',
  HK: '향항',
  MN: '몽골',
  IN: '인디아',
  ID: '인도네시아',
  PH: '필리핀',
  TH: '타이',
  VN: '윁남',
  MY: '말레이시아',
  SG: '싱가포르',
  LK: '스리랑까',
  CA: '카나다',
  MX: '메히꼬',
  CU: '꾸바',
  AG: '안띠가 바부다',
  BR: '브라질',
  AR: '아르헨띠나',
  CL: '칠레',
  PE: '뻬루',
  EC: '에콰도르',
  AU: '오스트랄리아',
  NZ: '뉴질랜드',
  ZA: '남아프리카',
  EG: '애급',
  MA: '마로끄',
  KE: '케니아',
  NG: '나이제리아',
  DZ: '알제리',
  MG: '마다까스까르',
  RW: '르완다',
  OTHER: '기타',
};

const KP_REGION_NAMES: Record<string, string> = {
  '프리모리예 지방(연해주)': '프리모리예 지방 (련해주)',
  '유대인 자치주': '유태인 자치주',
  '중앙 연방관구 (모스크바 · 공식 RTRS)': '중앙 련방관구 (모스크바 · 공식 RTRS)',
  '북서 연방관구 (상트페테르부르크 · 공식 RTRS)': '북서 련방관구 (쌍뜨-뻬떼르부르그 · 공식 RTRS)',
  'Domestic (KR)': '조선반도 남부 단파송신소',
  'Personal': '개인 보관목록',
  'Germany (DE)': '도이췰란드 (DE)',
  'Austria (AT)': '오스트리아 (AT)',
  'Europe (Other)': '기타 유럽',
  'Europe': '유럽',
  'Asia': '아시아',
  'North America': '북아메리카',
  'South America': '남아메리카',
  'Oceania': '대양주',
  'Africa': '아프리카',
  'AFN/Military Relay': 'AFN·군용 중계소',
};

export function getLocalizedCountryName(
  countryLabel: string,
  lang: string,
  countryCode?: CountryCode | string
): string {
  const locale = mapAppLangToLocale(lang);
  if (countryLabel === 'Personal DB') {
    if (lang === 'KP') return '개인 보관 자료기지';
    const map: Record<PrimaryLocale, string> = {
      ko: '개인 저장 DB',
      en: 'Personal DB',
      ja: '個人保存DB',
      zhCN: '个人电台库',
      zhTW: '個人電臺庫',
      ru: 'Личная БД',
    };
    return map[locale];
  }
  const code = inferCountryCode(countryLabel, countryCode);
  if (lang === 'KP' && code && KP_COUNTRY_NAMES[code]) {
    return `${KP_COUNTRY_NAMES[code]} (${code})`;
  }
  if (code && COUNTRY_NAMES[code]) {
    return `${COUNTRY_NAMES[code][locale]} (${code})`;
  }
  return countryLabel;
}

const REGION_NAMES: Record<string, Record<PrimaryLocale, string>> = {
  // KR Main Regions
  '수도권': { ko: '수도권', en: 'Seoul Metropolitan', ja: '首都圏', zhCN: '首都圈', zhTW: '首都圈', ru: 'Столичный регион' },
  '강원권': { ko: '강원권', en: 'Gangwon', ja: '江原圏', zhCN: '江原道', zhTW: '江原道', ru: 'Канвондо' },
  '충청권': { ko: '충청권', en: 'Chungcheong', ja: '忠清圏', zhCN: '忠清道', zhTW: '忠清道', ru: 'Чхунчхон' },
  '전라권': { ko: '전라권', en: 'Jeolla', ja: '全羅圏', zhCN: '全罗道', zhTW: '全羅道', ru: 'Чолла' },
  '경상권': { ko: '경상권', en: 'Gyeongsang', ja: '慶尚圏', zhCN: '庆尚道', zhTW: '慶尚道', ru: 'Кёнсан' },
  '제주권': { ko: '제주권', en: 'Jeju', ja: '済州圏', zhCN: '济州道', zhTW: '濟州道', ru: 'Чеджу' },

  // KR Low-Power & Community FM Regions
  'Seoul, Gyeonggi & Gangwon': {
    ko: '수도권 · 강원',
    en: 'Seoul, Gyeonggi & Gangwon',
    ja: '首都圏・江原',
    zhCN: '首都圈与江原',
    zhTW: '首都圈與江原',
    ru: 'Сеул, Кёнги и Канвон',
  },
  'Chungcheong & Sejong': {
    ko: '충청 · 세종',
    en: 'Chungcheong & Sejong',
    ja: '忠清・世宗',
    zhCN: '忠清与世宗',
    zhTW: '忠清與世宗',
    ru: 'Чхунчхон и Седжон',
  },
  'Gyeongsang': {
    ko: '경상권',
    en: 'Gyeongsang',
    ja: '慶尚圏',
    zhCN: '庆尚道',
    zhTW: '慶尚道',
    ru: 'Кёнсан',
  },
  'Jeolla & Jeju': {
    ko: '전라 · 제주',
    en: 'Jeolla & Jeju',
    ja: '全羅・済州',
    zhCN: '全罗与济州',
    zhTW: '全羅與濟州',
    ru: 'Чолла и Чеджу',
  },
  'AFN/Military Relay': {
    ko: 'AFN · 주한미군 중계소',
    en: 'AFN / Military Relays',
    ja: 'AFN・軍用中継局',
    zhCN: 'AFN / 军用中继台',
    zhTW: 'AFN / 軍用中繼臺',
    ru: 'AFN / Военные ретрансляторы',
  },

  // Japan Regions
  'Hokkaido': { ko: '홋카이도', en: 'Hokkaido', ja: '北海道', zhCN: '北海道', zhTW: '北海道', ru: 'Хоккайдо' },
  'Tohoku': { ko: '도호쿠', en: 'Tohoku', ja: '東北', zhCN: '东北地区', zhTW: '東北地區', ru: 'Тохоку' },
  'Kanto & Chubu': { ko: '간토 · 주부', en: 'Kanto & Chubu', ja: '関東・中部', zhCN: '关东与中部', zhTW: '關東與中部', ru: 'Канто и Тюбу' },
  'Kinki & Kyushu': { ko: '긴키 · 규슈', en: 'Kinki & Kyushu', ja: '近畿・九州', zhCN: '近畿与九州', zhTW: '近畿與九州', ru: 'Кинки и Кюсю' },
  'Islands': { ko: '규슈 도서 · 오키나와', en: 'Kyushu Islands & Okinawa', ja: '離島・沖縄', zhCN: '离岛与冲绳', zhTW: '離島與沖繩', ru: 'Острова и Окинава' },

  // Russia Regions
  '프리모리예 지방(연해주)': {
    ko: '프리모리예 지방 (연해주)',
    en: 'Primorsky Krai',
    ja: '沿海地方 (プリモリエ)',
    zhCN: '滨海边疆区',
    zhTW: '濱海邊疆區',
    ru: 'Приморский край',
  },
  '하바롭스크 지방': {
    ko: '하바롭스크 지방',
    en: 'Khabarovsk Krai',
    ja: 'ハバロフスク地方',
    zhCN: '哈巴罗夫斯克边疆区',
    zhTW: '哈巴羅夫斯克邊疆區',
    ru: 'Хабаровский край',
  },
  '사할린주': {
    ko: '사할린주',
    en: 'Sakhalin Oblast',
    ja: 'サハリン州',
    zhCN: '萨哈林州',
    zhTW: '庫頁島（薩哈林州）',
    ru: 'Сахалинская область',
  },
  '아무르주': {
    ko: '아무르주',
    en: 'Amur Oblast',
    ja: 'アムール州',
    zhCN: '阿穆尔州',
    zhTW: '阿穆爾州',
    ru: 'Амурская область',
  },
  '유대인 자치주': {
    ko: '유대인 자치주',
    en: 'Jewish Autonomous Oblast',
    ja: 'ユダヤ自治州',
    zhCN: '犹太自治州',
    zhTW: '猶太自治州',
    ru: 'Еврейская автономная область',
  },
  '자바이칼 지방': {
    ko: '자바이칼 지방',
    en: 'Zabaykalsky Krai',
    ja: 'ザバイカリエ地方',
    zhCN: '外贝加尔边疆区',
    zhTW: '外貝加爾邊疆區',
    ru: 'Забайкальский край',
  },
  '중앙 연방관구 (모스크바 · 공식 RTRS)': {
    ko: '중앙 연방관구 (모스크바 · 공식 RTRS)',
    en: 'Central Federal District (Moscow · RTRS)',
    ja: '中央連邦管区 (モスクワ・RTRS公式)',
    zhCN: '中央联邦管区（莫斯科 · RTRS官方）',
    zhTW: '中央聯邦管區（莫斯科 · RTRS官方）',
    ru: 'Центральный ФО (Москва · РТРС)',
  },
  '북서 연방관구 (상트페테르부르크 · 공식 RTRS)': {
    ko: '북서 연방관구 (상트페테르부르크 · 공식 RTRS)',
    en: 'Northwestern Federal District (St. Petersburg · RTRS)',
    ja: '北西連邦管区 (サンクトペテルブルク・RTRS公式)',
    zhCN: '西北联邦管区（圣彼得堡 · RTRS官方）',
    zhTW: '西北聯邦管區（聖彼得堡 · RTRS官方）',
    ru: 'Северо-Западный ФО (Санкт-Петербург · РТРС)',
  },

  // Shortwave & Personal
  'Domestic (KR)': { ko: '대한민국 국내 송신소', en: 'Korea Domestic TX', ja: '韓国国内送信所', zhCN: '韩国国内发射台', zhTW: '南韓國內發射臺', ru: 'Южная Корея (внутр.)' },
  'Personal': { ko: '개인 저장목록', en: 'Personal', ja: '個人保存', zhCN: '个人收藏', zhTW: '個人儲存', ru: 'Личные' },
  // Global Continents & Sub-groups
  'Germany (DE)': { ko: '독일 (DE)', en: 'Germany (DE)', ja: 'ドイツ (DE)', zhCN: '德国 (DE)', zhTW: '德國 (DE)', ru: 'Германия (DE)' },
  'Austria (AT)': { ko: '오스트리아 (AT)', en: 'Austria (AT)', ja: 'オーストリア (AT)', zhCN: '奥地利 (AT)', zhTW: '奧地利 (AT)', ru: 'Австрия (AT)' },
  'Europe (Other)': { ko: '기타 유럽', en: 'Other Europe', ja: 'その他ヨーロッパ', zhCN: '其他欧洲', zhTW: '其他歐洲', ru: 'Прочая Европа' },
  'Europe': { ko: '유럽', en: 'Europe', ja: 'ヨーロッパ', zhCN: '欧洲', zhTW: '歐洲', ru: 'Европа' },
  'Asia': { ko: '아시아', en: 'Asia', ja: 'アジア', zhCN: '亚洲', zhTW: '亞洲', ru: 'Азия' },
  'North America': { ko: '북미', en: 'North America', ja: '北アメリカ', zhCN: '北美洲', zhTW: '北美洲', ru: 'Северная Америка' },
  'South America': { ko: '남미', en: 'South America', ja: '南アメリカ', zhCN: '南美洲', zhTW: '南美洲', ru: 'Южная Америка' },
  'Oceania': { ko: '오세아니아', en: 'Oceania', ja: 'オセアニア', zhCN: '大洋洲', zhTW: '大洋洲', ru: 'Океания' },
  'Africa': { ko: '아프리카', en: 'Africa', ja: 'アフリカ', zhCN: '非洲', zhTW: '非洲', ru: 'Африка' },
};

export function getLocalizedRegionName(regionKey: string, lang: string): string {
  if (lang === 'KP') {
    if (KP_REGION_NAMES[regionKey]) return KP_REGION_NAMES[regionKey];
    const kpCode = inferCountryCode(regionKey);
    if (kpCode && KP_COUNTRY_NAMES[kpCode]) return KP_COUNTRY_NAMES[kpCode];
  }
  const locale = mapAppLangToLocale(lang);
  if (REGION_NAMES[regionKey]) return REGION_NAMES[regionKey][locale];
  const code = inferCountryCode(regionKey);
  if (code && COUNTRY_NAMES[code]) return COUNTRY_NAMES[code][locale];
  return regionKey;
}

/**
 * Verified Multilingual Name Catalog keyed by stable StationRecord ID.
 * Original scripts are always preserved; unverified obscure local relays never receive fabricated translations.
 */
export const STATION_MULTILINGUAL_MAP: Record<string, MultilingualName> = {
  // ===== KR MAIN TRANSMITTERS (kr:0 .. kr:41) =====
  'kr:0': { originalName: '남양 송신소 (KBS)', originalLanguage: 'ko', ko: '남양 송신소 (KBS)', en: 'Namyang TX (KBS)', ja: '南陽送信所 (KBS)', zhCN: '南阳发射台 (KBS)', zhTW: '南陽發射臺 (KBS)' },
  'kr:1': { originalName: '소래 송신소 (KBS)', originalLanguage: 'ko', ko: '소래 송신소 (KBS)', en: 'Sorae TX (KBS)', ja: '蘇萊送信所 (KBS)', zhCN: '苏莱发射台 (KBS)', zhTW: '蘇萊發射臺 (KBS)' },
  'kr:2': { originalName: '능곡 송신소 (CBS)', originalLanguage: 'ko', ko: '능곡 송신소 (CBS)', en: 'Neunggok TX (CBS)', ja: '陵谷送信所 (CBS)', zhCN: '陵谷发射台 (CBS)', zhTW: '陵谷發射臺 (CBS)' },
  'kr:3': { originalName: '당진 송신소 (KBS)', originalLanguage: 'ko', ko: '당진 송신소 (KBS)', en: 'Dangjin TX (KBS)', ja: '唐津送信所 (KBS)', zhCN: '唐津发射台 (KBS)', zhTW: '唐津發射臺 (KBS)' },
  'kr:4': { originalName: '화성 송신소 (KBS)', originalLanguage: 'ko', ko: '화성 송신소 (KBS)', en: 'Hwaseong TX (KBS)', ja: '華城送信所 (KBS)', zhCN: '华城发射台 (KBS)', zhTW: '華城發射臺 (KBS)' },
  'kr:5': { originalName: '김제 송신소 (KBS)', originalLanguage: 'ko', ko: '김제 송신소 (KBS)', en: 'Gimje TX (KBS)', ja: '金堤送信所 (KBS)', zhCN: '金堤发射台 (KBS)', zhTW: '金堤發射臺 (KBS)' },
  'kr:6': { originalName: '대부도 송신소 (FEBC)', originalLanguage: 'ko', ko: '대부도 송신소 (FEBC)', en: 'Daebudo TX (FEBC)', ja: '大阜島送信所 (FEBC)', zhCN: '大阜岛发射台 (FEBC)', zhTW: '大阜島發射臺 (FEBC)' },
  'kr:7': { originalName: '관악산 송신소', originalLanguage: 'ko', ko: '관악산 송신소', en: 'Mt. Gwanaksan TX (Seoul)', ja: '冠岳山送信所', zhCN: '冠岳山发射台', zhTW: '冠岳山發射臺', aliases: ['관악산', 'Gwanaksan'] },
  'kr:8': { originalName: '용문산 송신소', originalLanguage: 'ko', ko: '용문산 송신소', en: 'Mt. Yongmunsan TX', ja: '龍門山送信所', zhCN: '龙门山发射台', zhTW: '龍門山發射臺' },
  'kr:9': { originalName: '남산 (N서울타워)', originalLanguage: 'ko', ko: '남산 (N서울타워)', en: 'Namsan (N Seoul Tower)', ja: '南山 (Nソウルタワー)', zhCN: '南山（N首尔塔）', zhTW: '南山（N首爾塔）', aliases: ['N Seoul Tower', '남산'] },
  'kr:10': { originalName: '수봉산 중계소', originalLanguage: 'ko', ko: '수봉산 중계소', en: 'Mt. Subongsan Relay (Incheon)', ja: '寿鳳山中継所', zhCN: '寿凤山中继台', zhTW: '壽鳳山中繼臺' },
  'kr:11': { originalName: '광교산 중계소', originalLanguage: 'ko', ko: '광교산 중계소', en: 'Mt. Gwanggyosan Relay (Suwon)', ja: '光教山中継所', zhCN: '光教山中继台', zhTW: '光教山中繼臺' },
  'kr:12': { originalName: '백령도 중계소', originalLanguage: 'ko', ko: '백령도 중계소', en: 'Baengnyeongdo Relay', ja: '白翎島中継所', zhCN: '白翎岛中继台', zhTW: '白翎島中繼臺' },
  'kr:13': { originalName: '대룡산 송신소', originalLanguage: 'ko', ko: '대룡산 송신소', en: 'Mt. Daeryongsan TX (Chuncheon)', ja: '大龍山送信所', zhCN: '大龙山发射台', zhTW: '大龍山發射臺' },
  'kr:14': { originalName: '괘방산 송신소', originalLanguage: 'ko', ko: '괘방산 송신소', en: 'Mt. Gwaebangsan TX (Gangneung)', ja: '掛膀山送信所', zhCN: '挂膀山发射台', zhTW: '掛膀山發射臺' },
  'kr:15': { originalName: '태기산 중계소', originalLanguage: 'ko', ko: '태기산 중계소', en: 'Mt. Taegisan Relay', ja: '泰岐山中継所', zhCN: '泰岐山中继台', zhTW: '泰岐山中繼臺' },
  'kr:16': { originalName: '백운산 송신소', originalLanguage: 'ko', ko: '백운산 송신소', en: 'Mt. Baegunsan TX (Wonju)', ja: '白雲山送信所 (原州)', zhCN: '白云山发射台（原州）', zhTW: '白雲山發射臺（原州）' },
  'kr:17': { originalName: '경포 송신소', originalLanguage: 'ko', ko: '경포 송신소', en: 'Gyeongpo TX (Gangneung)', ja: '鏡浦送信所', zhCN: '镜浦发射台', zhTW: '鏡浦發射臺' },
  'kr:18': { originalName: '함백산 중계소', originalLanguage: 'ko', ko: '함백산 중계소', en: 'Mt. Hambaeksan Relay (Taebaek)', ja: '咸白山中継所', zhCN: '咸白山中继台', zhTW: '咸白山中繼臺' },
  'kr:19': { originalName: '식장산 송신소', originalLanguage: 'ko', ko: '식장산 송신소', en: 'Mt. Sikjangsan TX (Daejeon)', ja: '食蔵山送信所 (大田)', zhCN: '食藏山发射台（大田）', zhTW: '食藏山發射臺（大田）' },
  'kr:20': { originalName: '계룡산 송신소', originalLanguage: 'ko', ko: '계룡산 송신소', en: 'Mt. Gyeryongsan TX', ja: '鶏龍山送信所', zhCN: '鸡龙山发射台', zhTW: '雞龍山發射臺' },
  'kr:21': { originalName: '우암산 송신소', originalLanguage: 'ko', ko: '우암산 송신소', en: 'Mt. Uamsan TX (Cheongju)', ja: '牛岩山送信所 (清州)', zhCN: '牛岩山发射台（清州）', zhTW: '牛岩山發射臺（清州）' },
  'kr:22': { originalName: '가섭산 중계소', originalLanguage: 'ko', ko: '가섭산 중계소', en: 'Mt. Gaseopsan Relay (Chungju)', ja: '迦葉山中継所', zhCN: '迦叶山中继台', zhTW: '迦葉山中繼臺' },
  'kr:23': { originalName: '흑성산 중계소', originalLanguage: 'ko', ko: '흑성산 중계소', en: 'Mt. Heukseongsan Relay (Cheonan)', ja: '黒城山中継所', zhCN: '黑城山中继台', zhTW: '黑城山中繼臺' },
  'kr:24': { originalName: '원효봉 중계소', originalLanguage: 'ko', ko: '원효봉 중계소', en: 'Wonhyobong Relay (Seosan)', ja: '元暁峰中継所', zhCN: '元晓峰中继台', zhTW: '元曉峰中繼臺' },
  'kr:25': { originalName: '모악산 송신소', originalLanguage: 'ko', ko: '모악산 송신소', en: 'Mt. Moaksan TX (Jeonju)', ja: '母岳山送信所 (全州)', zhCN: '母岳山发射台（全州）', zhTW: '母岳山發射臺（全州）' },
  'kr:26': { originalName: '무등산 송신소', originalLanguage: 'ko', ko: '무등산 송신소', en: 'Mt. Mudeungsan TX (Gwangju)', ja: '無等山送信所 (光州)', zhCN: '无等山发射台（光州）', zhTW: '無等山發射臺（光州）' },
  'kr:27': { originalName: '대둔산 중계소', originalLanguage: 'ko', ko: '대둔산 중계소', en: 'Mt. Daedunsan Relay (Haenam)', ja: '大芚山中継所 (海南)', zhCN: '大芚山中继台（海南）', zhTW: '大芚山中繼臺（海南）' },
  'kr:28': { originalName: '양을산 중계소', originalLanguage: 'ko', ko: '양을산 중계소', en: 'Mt. Yangeulsan Relay (Mokpo)', ja: '陽乙山中継所 (木浦)', zhCN: '阳乙山中继台（木浦）', zhTW: '陽乙山中繼臺（木浦）' },
  'kr:29': { originalName: '구봉산 중계소', originalLanguage: 'ko', ko: '구봉산 중계소', en: 'Mt. Gubongsan Relay (Yeosu)', ja: '九鳳山中継所 (麗水)', zhCN: '九凤山中继台（丽水）', zhTW: '九鳳山中繼臺（麗水）' },
  'kr:30': { originalName: '노고단 중계소', originalLanguage: 'ko', ko: '노고단 중계소', en: 'Nogodan Relay (Jirisan)', ja: '老姑壇中継所 (智異山)', zhCN: '老姑坛中继台（智异山）', zhTW: '老姑壇中繼臺（智異山）' },
  'kr:31': { originalName: '황령산 송신소', originalLanguage: 'ko', ko: '황령산 송신소', en: 'Mt. Hwangnyeongsan TX (Busan)', ja: '荒嶺山送信所 (釜山)', zhCN: '荒岭山发射台（釜山）', zhTW: '荒嶺山發射臺（釜山）' },
  'kr:32': { originalName: '팔공산 송신소', originalLanguage: 'ko', ko: '팔공산 송신소', en: 'Mt. Palgongsan TX (Daegu)', ja: '八公山送信所 (大邱)', zhCN: '八公山发射台（大邱）', zhTW: '八公山發射臺（大邱）' },
  'kr:33': { originalName: '무룡산 송신소', originalLanguage: 'ko', ko: '무룡산 송신소', en: 'Mt. Muryongsan TX (Ulsan)', ja: '舞龍山送信所 (蔚山)', zhCN: '舞龙山发射台（蔚山）', zhTW: '舞龍山發射臺（蔚山）' },
  'kr:34': { originalName: '불모산 송신소', originalLanguage: 'ko', ko: '불모산 송신소', en: 'Mt. Bulmosan TX (Changwon)', ja: '仏母山送信所 (昌原)', zhCN: '佛母山发射台（昌原）', zhTW: '佛母山發射臺（昌原）' },
  'kr:35': { originalName: '망진산 중계소', originalLanguage: 'ko', ko: '망진산 중계소', en: 'Mt. Mangjinsan Relay (Jinju)', ja: '望晋山中継所 (晋州)', zhCN: '望晋山中继台（晋州）', zhTW: '望晉山中繼臺（晉州）' },
  'kr:36': { originalName: '학가산 중계소', originalLanguage: 'ko', ko: '학가산 중계소', en: 'Mt. Hakgasan Relay (Andong)', ja: '鶴駕山中継所 (安東)', zhCN: '鹤驾山中继台（安东）', zhTW: '鶴駕山中繼臺（安東）' },
  'kr:37': { originalName: '봉래산 중계소', originalLanguage: 'ko', ko: '봉래산 중계소', en: 'Mt. Bongnaesan Relay (Busan)', ja: '蓬莱山中継所 (釜山)', zhCN: '蓬莱山中继台（釜山）', zhTW: '蓬萊山中繼臺（釜山）' },
  'kr:38': { originalName: '견월악 송신소', originalLanguage: 'ko', ko: '견월악 송신소', en: 'Gyeonworak TX (Jeju)', ja: '犬月岳送信所 (済州)', zhCN: '犬月岳发射台（济州）', zhTW: '犬月岳發射臺（濟州）' },
  'kr:39': { originalName: '삼매봉 중계소', originalLanguage: 'ko', ko: '삼매봉 중계소', en: 'Sammaebong Relay (Seogwipo)', ja: '三梅峰中継所 (西帰浦)', zhCN: '三梅峰中继台（西归浦）', zhTW: '三梅峰中繼臺（西歸浦）' },
  'kr:40': { originalName: '금악 중계소', originalLanguage: 'ko', ko: '금악 중계소', en: 'Geumak Relay (Jeju)', ja: '今岳中継所 (済州)', zhCN: '今岳中继台（济州）', zhTW: '今岳中繼臺（濟州）' },
  'kr:41': { originalName: '광해악 중계소', originalLanguage: 'ko', ko: '광해악 중계소', en: 'Gwanghaeak Relay (Jeju)', ja: '広海岳中継所 (済州)', zhCN: '广海岳中继台（济州）', zhTW: '廣海岳中繼臺（濟州）' },

  // ===== JAPAN LEGACY KEY SITES (jp:0 .. jp:64) =====
  'jp:0': { originalName: '江別ラジオ放送所', originalLanguage: 'ja', ko: '에베츠 (Ebetsu)', en: 'Ebetsu Radio TX (Hokkaido)', ja: '江別ラジオ放送所', zhCN: '江别广播发射台', zhTW: '江別廣播發射臺' },
  'jp:1': { originalName: '手稲山送信所', originalLanguage: 'ja', ko: '테이네 산 (Teine)', en: 'Mt. Teine TX (Sapporo)', ja: '手稲山送信所 (札幌)', zhCN: '手稻山发射台（札幌）', zhTW: '手稻山發射臺（札幌）' },
  'jp:2': { originalName: '札幌大通送信所', originalLanguage: 'ja', ko: '삿포로 오도리', en: 'Sapporo Odori TX', ja: '札幌大通送信所', zhCN: '札幌大通发射台', zhTW: '札幌大通發射臺' },
  'jp:18': { originalName: '函館山送信所', originalLanguage: 'ja', ko: '하코다테야마', en: 'Mt. Hakodate TX', ja: '函館山送信所', zhCN: '函馆山发射台', zhTW: '函館山發射臺' },
  'jp:28': { originalName: '遠別中継局', originalLanguage: 'ja', ko: '엔베츠 (Enbetsu)', en: 'Enbetsu Relay (Hokkaido)', ja: '遠別中継局', zhCN: '远别中继台', zhTW: '遠別中繼臺', aliases: ['Enbets', '엔베츠 (Enbets)'] },
  'jp:30': { originalName: '木更津送信所', originalLanguage: 'ja', ko: '키사라즈 (Kisarazu)', en: 'Kisarazu TX (Chiba)', ja: '木更津送信所', zhCN: '木更津发射台', zhTW: '木更津發射臺' },
  'jp:31': { originalName: 'NHK菖蒲久喜ラジオ放送所', originalLanguage: 'ja', ko: '쿠리히라 (쇼부쿠키)', en: 'Shobu-Kuki / Kurihira Radio TX', ja: '菖蒲久喜ラジオ放送所', zhCN: '菖蒲久喜广播发射台', zhTW: '菖蒲久喜廣播發射臺' },
  'jp:32': { originalName: '東京スカイツリー', originalLanguage: 'ja', ko: '도쿄 스카이트리', en: 'Tokyo Skytree', ja: '東京スカイツリー', zhCN: '东京晴空塔', zhTW: '東京晴空塔', aliases: ['Tokyo Skytree', '東京スカイツリー'] },
  'jp:33': { originalName: 'TBSラジオ戸田送信所', originalLanguage: 'ja', ko: '토다 (Toda)', en: 'Toda Radio TX (Saitama)', ja: '戸田送信所 (埼玉)', zhCN: '户田发射台（埼玉）', zhTW: '戶田發射臺（埼玉）', aliases: ['요다', 'Yoda', '요다 (Yoda)'] },
  'jp:34': { originalName: '守谷送信所', originalLanguage: 'ja', ko: '모리야 (Moriya)', en: 'Moriya TX (Ibaraki)', ja: '守谷送信所 (茨城)', zhCN: '守谷发射台（茨城）', zhTW: '守谷發射臺（茨城）' },
  'jp:35': { originalName: '野々市送信所', originalLanguage: 'ja', ko: '노노이치 (Nonoichi)', en: 'Nonoichi TX (Ishikawa)', ja: '野々市送信所 (石川)', zhCN: '野野市发射台（石川）', zhTW: '野野市發射臺（石川）' },
  'jp:41': { originalName: '美原送信所', originalLanguage: 'ja', ko: '미하라 (Mihara)', en: 'Mihara TX (Osaka)', ja: '美原送信所 (大阪)', zhCN: '美原发射台（大阪）', zhTW: '美原發射臺（大阪）' },
  'jp:42': { originalName: '羽曳野送信所', originalLanguage: 'ja', ko: '하비키노 (Habikino)', en: 'Habikino TX (Osaka)', ja: '羽曳野送信所 (大阪)', zhCN: '羽曳野发射台（大阪）', zhTW: '羽曳野發射臺（大阪）' },
  'jp:43': { originalName: '高石送信所', originalLanguage: 'ja', ko: '다카이시 (Takaishi)', en: 'Takaishi TX (Osaka)', ja: '高石送信所 (大阪)', zhCN: '高石发射台（大阪）', zhTW: '高石發射臺（大阪）' },
  'jp:44': { originalName: '生駒山送信所', originalLanguage: 'ja', ko: '이코마산 (Ikoma)', en: 'Mt. Ikoma TX (Osaka)', ja: '生駒山送信所', zhCN: '生驹山发射台', zhTW: '生駒山發射臺' },
  'jp:45': { originalName: '小塩山送信所', originalLanguage: 'ja', ko: '오시오산 (Oshio)', en: 'Mt. Oshio TX (Kyoto)', ja: '小塩山送信所 (京都)', zhCN: '小盐山发射台（京都）', zhTW: '小鹽山發射臺（京都）' },
  'jp:46': { originalName: '福岡タワー', originalLanguage: 'ja', ko: '후쿠오카 타워', en: 'Fukuoka Tower', ja: '福岡タワー', zhCN: '福冈塔', zhTW: '福岡塔', aliases: ['후국오카 타워', '후국오카', 'Fukuoka Tower'] },
  'jp:47': { originalName: '皿倉山送信所', originalLanguage: 'ja', ko: '사라쿠라산', en: 'Mt. Sarakura TX (Kitakyushu)', ja: '皿倉山送信所 (北九州)', zhCN: '皿仓山发射台（北九州）', zhTW: '皿倉山發射臺（北九州）', aliases: ['야하타', '후국오카'] },
  'jp:48': { originalName: '糸島中継局', originalLanguage: 'ja', ko: '이토시마 (Itoshima)', en: 'Itoshima Relay (Fukuoka)', ja: '糸島中継局', zhCN: '糸岛中继台', zhTW: '糸島中繼臺' },
  'jp:49': { originalName: '宗像中継局', originalLanguage: 'ja', ko: '무나가타 (Munakata)', en: 'Munakata Relay (Fukuoka)', ja: '宗像中継局', zhCN: '宗像中继台', zhTW: '宗像中繼臺', aliases: ['후국쓰'] },
  'jp:50': { originalName: '行橋中継局', originalLanguage: 'ja', ko: '유쿠하시 (Yukuhashi)', en: 'Yukuhashi Relay (Fukuoka)', ja: '行橋中継局', zhCN: '行桥中继台', zhTW: '行橋中繼臺' },
  'jp:51': { originalName: '門司中継局', originalLanguage: 'ja', ko: '모지 (Moji)', en: 'Moji Relay (Kitakyushu)', ja: '門司中継局', zhCN: '门司中继台', zhTW: '門司中繼臺' },
  'jp:53': { originalName: '大牟田中継局', originalLanguage: 'ja', ko: '오무타 (Omuta)', en: 'Omuta Relay (Fukuoka)', ja: '大牟田中継局', zhCN: '大牟田中继台', zhTW: '大牟田中繼臺' },

  // ===== RUSSIA KEY SITES (ru-tx-*) =====
  'ru-tx-vladivostok': { originalName: 'Владивосток (РТРС Орлиное гнездо)', originalLanguage: 'ru', ko: '블라디보스토크 송신소', en: 'Vladivostok (RTRS Orlinoye Gnezdo)', ja: 'ウラジオストク送信所 (RTRS)', zhCN: '符拉迪沃斯托克发射台（RTRS）', zhTW: '海參崴（符拉迪沃斯托克）發射臺', ru: 'Владивосток (РТРС Орлиное гнездо)', aliases: ['海参崴', '海參崴', 'Vladivostok'] },
  'ru-tx-khabarovsk': { originalName: 'Хабаровск (РТРС)', originalLanguage: 'ru', ko: '하바롭스크 송신소', en: 'Khabarovsk (RTRS)', ja: 'ハバロフスク送信所 (RTRS)', zhCN: '哈巴罗夫斯克发射台（RTRS）', zhTW: '伯力（哈巴羅夫斯克）發射臺', ru: 'Хабаровск (РТРС)', aliases: ['伯力', 'Khabarovsk'] },
  'ru-tx-yuzhno-sakhalinsk': { originalName: 'Южно-Сахалинск (РТРС)', originalLanguage: 'ru', ko: '유즈노사할린스크 송신소', en: 'Yuzhno-Sakhalinsk (RTRS)', ja: 'ユジノサハリンスク送信所 (RTRS)', zhCN: '南萨哈林斯克发射台（RTRS）', zhTW: '南薩哈林斯克（豐原）發射臺', ru: 'Южно-Сахалинск (РТРС)' },
  'ru-tx-blagoveshchensk': { originalName: 'Благовещенск (РТРС)', originalLanguage: 'ru', ko: '블라고베셴스크 송신소', en: 'Blagoveshchensk (RTRS)', ja: 'ブラゴヴェシチェンスク送信所', zhCN: '布拉戈维申斯克发射台', zhTW: '海蘭泡（布拉戈維申斯克）發射臺', ru: 'Благовещенск (РТРС)', aliases: ['海兰泡', '海蘭泡'] },
  'ru-tx-chita': { originalName: 'Чита (РТРС)', originalLanguage: 'ru', ko: '치타 송신소', en: 'Chita (RTRS)', ja: 'チタ送信所', zhCN: '赤塔发射台', zhTW: '赤塔發射臺', ru: 'Чита (РТРС)' },
  'ru-tx-nakhodka': { originalName: 'Находка', originalLanguage: 'ru', ko: '나홋카 송신소', en: 'Nakhodka TX', ja: 'ナホトカ送信所', zhCN: '纳霍德卡发射台', zhTW: '納霍德卡發射臺', ru: 'Находка' },
  'ru-tx-ussuriysk': { originalName: 'Уссурийск', originalLanguage: 'ru', ko: '우수리스크 송신소', en: 'Ussuriysk TX', ja: 'ウスリースク送信所', zhCN: '乌苏里斯克发射台', zhTW: '雙城子（烏蘇里斯克）發射臺', ru: 'Уссурийск', aliases: ['双城子', '雙城子'] },
  'ru-tx-komsomolsk-on-amur': { originalName: 'Комсомольск-на-Амуре', originalLanguage: 'ru', ko: '콤소몰스크나아무레 송신소', en: 'Komsomolsk-on-Amur TX', ja: 'コムソモリスク・ナ・アムーレ送信所', zhCN: '阿穆尔河畔共青城发射台', zhTW: '共青城（阿穆爾河畔）發射臺', ru: 'Комсомольск-на-Амуре' },
  'ru-tx-birobidzhan': { originalName: 'Биробиджан', originalLanguage: 'ru', ko: '비로비잔 송신소', en: 'Birobidzhan TX', ja: 'ビロビジャン送信所', zhCN: '比罗比詹发射台', zhTW: '比羅比詹發射臺', ru: 'Биробиджан' },
  'ru-tx-moscow-ostankino': { originalName: 'Останкинская телебашня (Москва, РТРС)', originalLanguage: 'ru', ko: '모스크바 오스탄키노 타워 (RTRS)', en: 'Ostankino Tower (Moscow · RTRS)', ja: 'モスクワ・オスタンキノタワー (RTRS)', zhCN: '莫斯科奥斯坦金诺电视塔（RTRS）', zhTW: '莫斯科奧斯坦金諾電視塔（RTRS）', ru: 'Останкинская телебашня (Москва, РТРС)' },
  'ru-tx-spb-rtrs': { originalName: 'Санкт-Петербургская телебашня (РТРС)', originalLanguage: 'ru', ko: '상트페테르부르크 RTRS 송신탑', en: 'Saint Petersburg TV Tower (RTRS)', ja: 'サンクトペテルブルク RTRS 送信塔', zhCN: '圣彼得堡电视塔（RTRS）', zhTW: '聖彼得堡電視塔（RTRS）', ru: 'Санкт-Петербургская телебашня (РТРС)' },

  // ===== SHORTWAVE TRANSMITTERS (sw:0 .. sw:15) =====
  'sw:0': { originalName: '김제 송신소', originalLanguage: 'ko', ko: '김제 송신소', en: 'Gimje Shortwave TX (KBS)', ja: '金堤短波送信所 (KBS)', zhCN: '金堤短波发射台（KBS）', zhTW: '金堤短波發射臺（KBS）' },
  'sw:1': { originalName: '화성 송신소', originalLanguage: 'ko', ko: '화성 송신소', en: 'Hwaseong Shortwave TX (KBS)', ja: '華城短波送信所 (KBS)', zhCN: '华城短波发射台（KBS）', zhTW: '華城短波發射臺（KBS）' },
  'sw:2': { originalName: '고양 송신소', originalLanguage: 'ko', ko: '고양 송신소', en: 'Goyang Shortwave TX', ja: '高陽短波送信所', zhCN: '高阳短波发射台', zhTW: '高陽短波發射臺' },
  'sw:3': { originalName: '노원 송신소', originalLanguage: 'ko', ko: '노원 송신소', en: 'Nowon Shortwave TX (Seoul)', ja: '蘆原短波送信所', zhCN: '芦原短波发射台', zhTW: '蘆原短波發射臺' },
  'sw:4': { originalName: '대전 송신소', originalLanguage: 'ko', ko: '대전 송신소 (HLA 표준시)', en: 'Daejeon Standard Time TX (HLA/KRISS)', ja: '大田標準時送信所 (HLA)', zhCN: '大田标准时发射台（HLA）', zhTW: '大田標準時發射臺（HLA）' },
  'sw:5': { originalName: '김천 송신소', originalLanguage: 'ko', ko: '김천 송신소 (기상청)', en: 'Gimcheon Weather Radio TX (KMA)', ja: '金泉気象通信所 (KMA)', zhCN: '金泉气象通信台（KMA）', zhTW: '金泉氣象通信臺（KMA）' },
  'sw:6': { originalName: 'KDDI八俣送信所', originalLanguage: 'ja', ko: '야마타 (Yamata) 송신소', en: 'KDDI Yamata Shortwave TX (Japan)', ja: 'KDDI八俣送信所', zhCN: 'KDDI八俣短波发射台', zhTW: 'KDDI八俣短波發射臺' },
  'sw:7': { originalName: '根室送信所', originalLanguage: 'ja', ko: '네무로 (Nemuro) 송신소', en: 'Nemuro Shortwave TX (Japan)', ja: '根室送信所', zhCN: '根室短波发射台', zhTW: '根室短波發射臺' },
  'sw:8': { originalName: '長柄送信所', originalLanguage: 'ja', ko: '나가라 (Nagara) 송신소', en: 'Nagara Shortwave TX (Radio Nikkei)', ja: '長柄送信所 (ラジオNIKKEI)', zhCN: '长柄短波发射台', zhTW: '長柄短波發射臺' },
  'sw:9': { originalName: '淡水發射臺', originalLanguage: 'zh', ko: '단수이 (Tamsui) 송신소', en: 'Tamsui Shortwave TX (RTI)', ja: '淡水送信所 (台湾)', zhCN: '淡水短波发射台', zhTW: '淡水短波發射臺（中央廣播電臺）' },
  'sw:10': { originalName: '褒忠發射臺', originalLanguage: 'zh', ko: '바오중 (Baozhong) 송신소', en: 'Baozhong Shortwave TX (RTI)', ja: '褒忠送信所 (台湾)', zhCN: '褒忠短波发射台', zhTW: '褒忠短波發射臺（中央廣播電臺）' },
  'sw:11': { originalName: 'Tashkent Shortwave Relay', originalLanguage: 'en', ko: '타슈켄트 (Tashkent) 송신소', en: 'Tashkent Shortwave Relay (Uzbekistan)', ja: 'タシュケント短波送信所', zhCN: '塔什干短波发射台', zhTW: '塔什干短波發射臺' },
  'sw:12': { originalName: '北京房山短波发射台', originalLanguage: 'zh', ko: '베이징 (Beijing) 송신소', en: 'Beijing Fangshan Shortwave TX (CRI)', ja: '北京短波送信所 (CRI)', zhCN: '北京房山短波发射台', zhTW: '北京房山短波發射臺' },
  'sw:13': { originalName: 'Woofferton Transmitting Station', originalLanguage: 'en', ko: '우퍼턴 (Woofferton) 송신소', en: 'Woofferton Transmitting Station (UK)', ja: 'ウーファートン送信所 (英国)', zhCN: '伍弗顿短波发射台（英国）', zhTW: '伍弗頓短波發射臺（英國）' },
  'sw:14': { originalName: 'Centre émetteur d’Issoudun', originalLanguage: 'other', ko: '이쑤덩 (Issoudun) 송신소', en: 'Issoudun Shortwave Center (France)', ja: 'イスーダン送信所 (フランス)', zhCN: '伊苏丹短波发射中心（法国）', zhTW: '伊蘇丹短波發射中心（法國）' },
  'sw:15': { originalName: 'Edward R. Murrow Transmitting Station (Greenville)', originalLanguage: 'en', ko: '그린빌 (Greenville) 송신소', en: 'Greenville Transmitting Station (US)', ja: 'グリーンビル送信所 (米国)', zhCN: '格林维尔短波发射台（美国）', zhTW: '格林維爾短波發射臺（美國）' },
};

export interface ResolvedStationDisplay {
  primaryName: string;
  secondaryName?: string;
  englishName?: string;
  localizedCountry: string;
  localizedRegion: string;
}

/**
 * Resolves the accurate, locale-appropriate display name for any station/transmitter
 * while always preserving original native script and never fabricating unverified translations.
 */
export function resolveStationDisplay(
  station: StationRecord,
  lang: string
): ResolvedStationDisplay {
  const locale = mapAppLangToLocale(lang);
  const ml = STATION_MULTILINGUAL_MAP[station.id];
  const localizedCountry = getLocalizedCountryName(station.country, lang, station.countryCode);
  const localizedRegion = getLocalizedRegionName(station.region, lang);

  const nativeOriginal = ml?.originalName || station.originalName || station.name;
  let primaryName = station.name;

  if (ml) {
    if (locale === 'ko') primaryName = ml.ko || station.name;
    else if (locale === 'en') primaryName = ml.en || station.englishName || nativeOriginal;
    else if (locale === 'ja') primaryName = ml.ja || (station.countryCode === 'JP' ? nativeOriginal : ml.en || nativeOriginal);
    else if (locale === 'zhCN') primaryName = ml.zhCN || ml.en || nativeOriginal;
    else if (locale === 'zhTW') primaryName = ml.zhTW || ml.en || nativeOriginal;
    else if (locale === 'ru') primaryName = ml.ru || (station.countryCode === 'RU' ? nativeOriginal : ml.en || nativeOriginal);
  } else if (station.multilingualLabels) {
    const lbl = station.multilingualLabels;
    if (locale === 'ko') primaryName = lbl.ko || lbl.en || nativeOriginal;
    else if (locale === 'en') primaryName = lbl.en || nativeOriginal;
    else if (locale === 'ja') primaryName = lbl.ja || lbl.en || nativeOriginal;
    else if (locale === 'zhCN') primaryName = lbl.zhCN || lbl.en || nativeOriginal;
    else if (locale === 'zhTW') primaryName = lbl.zhTW || lbl.en || nativeOriginal;
    else primaryName = lbl.en || nativeOriginal;
  } else if (station.multilingualLabels) {
    const lbl = station.multilingualLabels;
    if (locale === 'ko') primaryName = lbl.ko || lbl.en || nativeOriginal;
    else if (locale === 'en') primaryName = lbl.en || nativeOriginal;
    else if (locale === 'ja') primaryName = lbl.ja || lbl.en || nativeOriginal;
    else if (locale === 'zhCN') primaryName = lbl.zhCN || lbl.en || nativeOriginal;
    else if (locale === 'zhTW') primaryName = lbl.zhTW || lbl.en || nativeOriginal;
    else primaryName = lbl.en || nativeOriginal;
  } else {
    // Dynamic resolution for newly added KR/JP/RU transmitters without fabricating unverified translations
    if (locale === 'ko') {
      primaryName = station.localizedName || station.name;
    } else if (locale === 'ja') {
      primaryName =
        station.countryCode === 'JP' && station.originalName
          ? station.originalName
          : station.englishName || station.originalName || station.name;
    } else if (locale === 'ru') {
      primaryName =
        station.countryCode === 'RU' && station.originalName
          ? station.originalName
          : station.englishName || station.originalName || station.name;
    } else if (locale === 'en') {
      primaryName = station.englishName || station.originalName || station.name;
    } else {
      // zhCN / zhTW: use verified englishName or original script cleanly rather than raw Korean for foreign sites
      primaryName =
        station.countryCode === 'JP' && station.originalName
          ? station.originalName
          : station.englishName || station.originalName || station.name;
    }
  }

  const secondaryName =
    nativeOriginal && nativeOriginal.trim() !== primaryName.trim() ? nativeOriginal : undefined;

  const enVal = ml?.en || station.englishName;
  const englishName =
    enVal && enVal.trim() !== primaryName.trim() && enVal.trim() !== secondaryName?.trim()
      ? enVal
      : undefined;

  return {
    primaryName,
    secondaryName,
    englishName,
    localizedCountry,
    localizedRegion,
  };
}

/**
 * Returns all searchable multilingual tokens (original + ko + en + ja + zhCN + zhTW + ru + aliases)
 * for a given StationRecord so search works across EVERY language regardless of active UI language.
 */
export function getMultilingualSearchTokens(station: StationRecord): string {
  const ml = STATION_MULTILINGUAL_MAP[station.id];
  const parts: string[] = [];
  if (ml) {
    parts.push(
      ml.originalName,
      ml.ko || '',
      ml.en || '',
      ml.ja || '',
      ml.zhCN || '',
      ml.zhTW || '',
      ml.ru || '',
      ...(ml.aliases || [])
    );
  }
  if (station.multilingualLabels) {
    parts.push(...Object.values(station.multilingualLabels).filter((v): v is string => Boolean(v)));
  }
  if (station.facilityDetails) {
    const fd = station.facilityDetails;
    if (fd.formerNames?.length) parts.push(...fd.formerNames);
    if (fd.operator) parts.push(fd.operator);
    if (fd.owner) parts.push(fd.owner);
    if (fd.facilityType) parts.push(fd.facilityType);
    if (fd.structureType) parts.push(fd.structureType);
  }
  const regionMap = REGION_NAMES[station.region];
  if (regionMap) {
    parts.push(...Object.values(regionMap));
  }
  const code = inferCountryCode(station.country, station.countryCode);
  if (code && COUNTRY_NAMES[code]) {
    parts.push(...Object.values(COUNTRY_NAMES[code]));
  }
  return parts.filter(Boolean).join(' ');
}
