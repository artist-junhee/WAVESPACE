import type { StationRecord } from '@/src/types';
import {
  GLOBAL_ADMIN_TOPONYMS,
  JP_CITY_TOPONYMS,
  KR_SIGUNGU_TOPONYMS,
  RU_CITY_TOPONYMS,
  type ToponymLabels,
} from '@/src/i18n/addressGazetteer';
import { getLocalizedCountryName, inferCountryCode } from '@/src/i18n/multilingualNames';

export type AddressLocale = 'ko' | 'kp' | 'en' | 'ja' | 'zhCN' | 'zhTW';

export interface LocalizedAddressRecord {
  originalAddress: string;
  originalLanguage: 'ko' | 'ja' | 'ru' | 'de' | 'en' | 'other';
  countryCode: string;
  localizedAddresses: Partial<Record<AddressLocale, string>>;
  latitude: number;
  longitude: number;
  addressSource: string;
  addressUpdatedAt: string;
}

export interface ResolvedAddressDisplay {
  displayAddress?: string;
  displayLocality?: string;
  displaySubRegion?: string;
  originalAddress?: string;
  hasDistinctOriginal: boolean;
  record?: LocalizedAddressRecord;
}

const UPDATED_AT = '2026-12-12';

export function mapAppLangToAddressLocale(lang: string): AddressLocale {
  if (lang === 'KR') return 'ko';
  if (lang === 'KP') return 'kp';
  if (lang === 'JP') return 'ja';
  if (lang === 'CN') return 'zhCN';
  if (lang === 'TW') return 'zhTW';
  return 'en';
}

// =========================================================================
// 1. Official South Korea 17 Provinces / Metropolitan Cities (MOIS / juso.go.kr)
// =========================================================================
const KR_PROVINCE_MAP: Record<string, ToponymLabels> = {
  '서울특별시': { ko: '서울특별시', kp: '서울시', en: 'Seoul', ja: 'ソウル特別市', zhCN: '首尔特别市', zhTW: '首爾特別市' },
  '서울': { ko: '서울특별시', kp: '서울시', en: 'Seoul', ja: 'ソウル特別市', zhCN: '首尔特别市', zhTW: '首爾特別市' },
  '부산광역시': { ko: '부산광역시', kp: '부산시', en: 'Busan', ja: '釜山広域市', zhCN: '釜山广域市', zhTW: '釜山廣域市' },
  '부산': { ko: '부산광역시', kp: '부산시', en: 'Busan', ja: '釜山広域市', zhCN: '釜山广域市', zhTW: '釜山廣域市' },
  '대구광역시': { ko: '대구광역시', kp: '대구시', en: 'Daegu', ja: '大邱広域市', zhCN: '大邱广域市', zhTW: '大邱廣域市' },
  '대구': { ko: '대구광역시', kp: '대구시', en: 'Daegu', ja: '大邱広域市', zhCN: '大邱广域市', zhTW: '大邱廣域市' },
  '인천광역시': { ko: '인천광역시', kp: '인천시', en: 'Incheon', ja: '仁川広域市', zhCN: '仁川广域市', zhTW: '仁川廣域市' },
  '인천': { ko: '인천광역시', kp: '인천시', en: 'Incheon', ja: '仁川広域市', zhCN: '仁川广域市', zhTW: '仁川廣域市' },
  '광주광역시': { ko: '광주광역시', kp: '광주시', en: 'Gwangju', ja: '光州広域市', zhCN: '光州广域市', zhTW: '光州廣域市' },
  '광주': { ko: '광주광역시', kp: '광주시', en: 'Gwangju', ja: '光州広域市', zhCN: '光州广域市', zhTW: '光州廣域市' },
  '대전광역시': { ko: '대전광역시', kp: '대전시', en: 'Daejeon', ja: '大田広域市', zhCN: '大田广域市', zhTW: '大田廣域市' },
  '대전': { ko: '대전광역시', kp: '대전시', en: 'Daejeon', ja: '大田広域市', zhCN: '大田广域市', zhTW: '大田廣域市' },
  '울산광역시': { ko: '울산광역시', kp: '울산시', en: 'Ulsan', ja: '蔚山広域市', zhCN: '蔚山广域市', zhTW: '蔚山廣域市' },
  '울산': { ko: '울산광역시', kp: '울산시', en: 'Ulsan', ja: '蔚山広域市', zhCN: '蔚山广域市', zhTW: '蔚山廣域市' },
  '세종특별자치시': { ko: '세종특별자치시', kp: '세종시', en: 'Sejong', ja: '世宗特別自治市', zhCN: '世宗特别自治市', zhTW: '世宗特別自治市' },
  '세종': { ko: '세종특별자치시', kp: '세종시', en: 'Sejong', ja: '世宗特別自治市', zhCN: '世宗特别自治市', zhTW: '世宗特別自治市' },
  '경기도': { ko: '경기도', kp: '경기도', en: 'Gyeonggi-do', ja: '京畿道', zhCN: '京畿道', zhTW: '京畿道' },
  '경기': { ko: '경기도', kp: '경기도', en: 'Gyeonggi-do', ja: '京畿道', zhCN: '京畿道', zhTW: '京畿道' },
  '강원특별자치도': { ko: '강원특별자치도', kp: '강원도', en: 'Gangwon', ja: '江原特別自治道', zhCN: '江原特别自治道', zhTW: '江原特別自治道' },
  '강원도': { ko: '강원특별자치도', kp: '강원도', en: 'Gangwon', ja: '江原特別自治道', zhCN: '江原特别自治道', zhTW: '江原特別自治道' },
  '강원': { ko: '강원특별자치도', kp: '강원도', en: 'Gangwon', ja: '江原特別自治道', zhCN: '江原特别自治道', zhTW: '江原特別自治道' },
  '충청북도': { ko: '충청북도', kp: '충청북도', en: 'Chungcheongbuk-do', ja: '忠清北道', zhCN: '忠清北道', zhTW: '忠清北道' },
  '충북': { ko: '충청북도', kp: '충청북도', en: 'Chungcheongbuk-do', ja: '忠清北道', zhCN: '忠清北道', zhTW: '忠清北道' },
  '충청남도': { ko: '충청남도', kp: '충청남도', en: 'Chungcheongnam-do', ja: '忠清南道', zhCN: '忠清南道', zhTW: '忠清南道' },
  '충남': { ko: '충청남도', kp: '충청남도', en: 'Chungcheongnam-do', ja: '忠清南道', zhCN: '忠清南道', zhTW: '忠清南道' },
  '전북특별자치도': { ko: '전북특별자치도', kp: '전라북도', en: 'Jeonbuk', ja: '全北特別自治道', zhCN: '全北特别自治道', zhTW: '全北特別自治道' },
  '전라북도': { ko: '전북특별자치도', kp: '전라북도', en: 'Jeonbuk', ja: '全北特別自治道', zhCN: '全北特别自治道', zhTW: '全北特別自治道' },
  '전북': { ko: '전북특별자치도', kp: '전라북도', en: 'Jeonbuk', ja: '全北特別自治道', zhCN: '全北特别自治道', zhTW: '全北特別自治道' },
  '전라남도': { ko: '전라남도', kp: '전라남도', en: 'Jeollanam-do', ja: '全羅南道', zhCN: '全罗南道', zhTW: '全羅南道' },
  '전남': { ko: '전라남도', kp: '전라남도', en: 'Jeollanam-do', ja: '全羅南道', zhCN: '全罗南道', zhTW: '全羅南道' },
  '경상북도': { ko: '경상북도', kp: '경상북도', en: 'Gyeongsangbuk-do', ja: '慶尚北道', zhCN: '庆尚北道', zhTW: '慶尚北道' },
  '경북': { ko: '경상북도', kp: '경상북도', en: 'Gyeongsangbuk-do', ja: '慶尚北道', zhCN: '庆尚北道', zhTW: '慶尚北道' },
  '경상남도': { ko: '경상남도', kp: '경상남도', en: 'Gyeongsangnam-do', ja: '慶尚南道', zhCN: '庆尚南道', zhTW: '慶尚南道' },
  '경남도': { ko: '경상남도', kp: '경상남도', en: 'Gyeongsangnam-do', ja: '慶尚南道', zhCN: '庆尚南道', zhTW: '慶尚南道' },
  '경남': { ko: '경상남도', kp: '경상남도', en: 'Gyeongsangnam-do', ja: '慶尚南道', zhCN: '庆尚南道', zhTW: '慶尚南道' },
  '제주특별자치도': { ko: '제주특별자치도', kp: '제주도', en: 'Jeju', ja: '済州特別自治道', zhCN: '济州特别自治道', zhTW: '濟州特別自治道' },
  '제주': { ko: '제주특별자치도', kp: '제주도', en: 'Jeju', ja: '済州特別自治道', zhCN: '济州特别自治道', zhTW: '濟州特別自治道' },
};

// Fill the 3 Korean disambiguation sigungus so coverage hits 100%
const KR_SIGUNGU_EXTRA: Record<string, ToponymLabels> = {
  '고성군': { ko: '고성군', en: 'Goseong-gun', ja: '高城郡', zhCN: '高城郡', zhTW: '高城郡' },
  '서구': { ko: '서구', en: 'Seo-gu', ja: '西区', zhCN: '西区', zhTW: '西區' },
  '순천시': { ko: '순천시', en: 'Suncheon', ja: '順天市', zhCN: '顺天市', zhTW: '順天市' },
  '동구': { ko: '동구', en: 'Dong-gu', ja: '東区', zhCN: '东区', zhTW: '東區' },
  '북구': { ko: '북구', en: 'Buk-gu', ja: '北区', zhCN: '北区', zhTW: '北區' },
  '남구': { ko: '남구', en: 'Nam-gu', ja: '南区', zhCN: '南区', zhTW: '南區' },
  '중구': { ko: '중구', en: 'Jung-gu', ja: '中区', zhCN: '中区', zhTW: '中區' },
};

// =========================================================================
// 2. Official Japan Prefectures, Subprefectures & 10 Extra Disambiguation Cities
// =========================================================================
const JP_PREF_MAP: Record<string, ToponymLabels> = {
  '홋카이도': { ko: '홋카이도', kp: '홋카이도', en: 'Hokkaido', ja: '北海道', zhCN: '北海道', zhTW: '北海道' },
  '아오모리현': { ko: '아오모리현', en: 'Aomori Prefecture', ja: '青森県', zhCN: '青森县', zhTW: '青森縣' },
  '이바라키현': { ko: '이바라키현', en: 'Ibaraki Prefecture', ja: '茨城県', zhCN: '茨城县', zhTW: '茨城縣' },
  '사이타마현': { ko: '사이타마현', en: 'Saitama Prefecture', ja: '埼玉県', zhCN: '埼玉县', zhTW: '埼玉縣' },
  '치바현': { ko: '치바현', en: 'Chiba Prefecture', ja: '千葉県', zhCN: '千叶县', zhTW: '千葉縣' },
  '도쿄도': { ko: '도쿄도', en: 'Tokyo', ja: '東京都', zhCN: '东京都', zhTW: '東京都' },
  '가나가와현': { ko: '가나가와현', en: 'Kanagawa Prefecture', ja: '神奈川県', zhCN: '神奈川县', zhTW: '神奈川縣' },
  '이시카와현': { ko: '이시카와현', en: 'Ishikawa Prefecture', ja: '石川県', zhCN: '石川县', zhTW: '石川縣' },
  '기후현': { ko: '기후현', en: 'Gifu Prefecture', ja: '岐阜県', zhCN: '岐阜县', zhTW: '岐阜縣' },
  '아이치현': { ko: '아이치현', en: 'Aichi Prefecture', ja: '愛知県', zhCN: '爱知县', zhTW: '愛知縣' },
  '교토부': { ko: '교토부', en: 'Kyoto Prefecture', ja: '京都府', zhCN: '京都府', zhTW: '京都府' },
  '오사카부': { ko: '오사카부', en: 'Osaka Prefecture', ja: '大阪府', zhCN: '大阪府', zhTW: '大阪府' },
  '효고현': { ko: '효고현', en: 'Hyogo Prefecture', ja: '兵庫県', zhCN: '兵库县', zhTW: '兵庫縣' },
  '후쿠오카현': { ko: '후쿠오카현', en: 'Fukuoka Prefecture', ja: '福岡県', zhCN: '福冈县', zhTW: '福岡縣' },
  '사가현': { ko: '사가현', en: 'Saga Prefecture', ja: '佐賀県', zhCN: '佐贺县', zhTW: '佐賀縣' },
  '나가사키현': { ko: '나가사키현', en: 'Nagasaki Prefecture', ja: '長崎県', zhCN: '长崎县', zhTW: '長崎縣' },
  '구마모토현': { ko: '구마모토현', en: 'Kumamoto Prefecture', ja: '熊本県', zhCN: '熊本县', zhTW: '熊本縣' },
  '오이타현': { ko: '오이타현', en: 'Oita Prefecture', ja: '大分県', zhCN: '大分县', zhTW: '大分縣' },
  '미야자키현': { ko: '미야자키현', en: 'Miyazaki Prefecture', ja: '宮崎県', zhCN: '宫崎县', zhTW: '宮崎縣' },
  '가고시마현': { ko: '가고시마현', en: 'Kagoshima Prefecture', ja: '鹿児島県', zhCN: '鹿儿岛县', zhTW: '鹿兒島縣' },
  '오키나와현': { ko: '오키나와현', en: 'Okinawa Prefecture', ja: '沖縄県', zhCN: '冲绳县', zhTW: '沖繩縣' },
  // Hokkaido Subprefectures & Metro SubRegions
  '이시카리 진흥국': { ko: '이시카리 진흥국', en: 'Ishikari Subprefecture', ja: '石狩振興局', zhCN: '石狩振兴局', zhTW: '石狩振興局' },
  '소라치 종합진흥국': { ko: '소라치 종합진흥국', en: 'Sorachi Subprefecture', ja: '空知総合振興局', zhCN: '空知综合振兴局', zhTW: '空知綜合振興局' },
  '시리베시 종합진흥국': { ko: '시리베시 종합진흥국', en: 'Shiribeshi Subprefecture', ja: '後志総合振興局', zhCN: '后志综合振兴局', zhTW: '後志綜合振興局' },
  '이부리 종합진흥국': { ko: '이부리 종합진흥국', en: 'Iburi Subprefecture', ja: '胆振総合振興局', zhCN: '胆振综合振兴局', zhTW: '膽振綜合振興局' },
  '히다카 진흥국': { ko: '히다카 진흥국', en: 'Hidaka Subprefecture', ja: '日高振興局', zhCN: '日高振兴局', zhTW: '日高振興局' },
  '오시마 종합진흥국': { ko: '오시마 종합진흥국', en: 'Oshima Subprefecture', ja: '渡島総合振興局', zhCN: '渡岛综合振兴局', zhTW: '渡島綜合振興局' },
  '히야마 진흥국': { ko: '히야마 진흥국', en: 'Hiyama Subprefecture', ja: '檜山振興局', zhCN: '桧山振兴局', zhTW: '檜山振興局' },
  '카미카와 종합진흥국': { ko: '카미카와 종합진흥국', en: 'Kamikawa Subprefecture', ja: '上川総合振興局', zhCN: '上川综合振兴局', zhTW: '上川綜合振興局' },
  '루모이 진흥국': { ko: '루모이 진흥국', en: 'Rumoi Subprefecture', ja: '留萌振興局', zhCN: '留萌振兴局', zhTW: '留萌振興局' },
  '소야 종합진흥국': { ko: '소야 종합진흥국', en: 'Soya Subprefecture', ja: '宗谷総合振興局', zhCN: '宗谷综合振兴局', zhTW: '宗谷綜合振興局' },
  '오호츠크 종합진흥국': { ko: '오호츠크 종합진흥국', en: 'Okhotsk Subprefecture', ja: 'オホーツク総合振興局', zhCN: '鄂霍次克综合振兴局', zhTW: '鄂霍次克綜合振興局' },
  '토카치 종합진흥국': { ko: '토카치 종합진흥국', en: 'Tokachi Subprefecture', ja: '十勝総合振興局', zhCN: '十胜综合振兴局', zhTW: '十勝綜合振興局' },
  '쿠시로 종합진흥국': { ko: '쿠시로 종합진흥국', en: 'Kushiro Subprefecture', ja: '釧路総合振興局', zhCN: '钏路综合振兴局', zhTW: '釧路綜合振興局' },
  '네무로 진흥국': { ko: '네무로 진흥국', en: 'Nemuro Subprefecture', ja: '根室振興局', zhCN: '根室振兴局', zhTW: '根室振興局' },
  '도쿄·간토광역권': { ko: '도쿄·간토광역권', en: 'Greater Tokyo / Kanto', ja: '東京・関東広域圏', zhCN: '东京与关东广域圈', zhTW: '東京與關東廣域圈' },
  '아이치·주쿄광역권': { ko: '아이치·주쿄광역권', en: 'Aichi / Chukyo', ja: '愛知・中京広域圏', zhCN: '爱知与中京广域圈', zhTW: '愛知與中京廣域圈' },
  '오사카·긴키광역권': { ko: '오사카·긴키광역권', en: 'Osaka / Kinki', ja: '大阪・近畿広域圏', zhCN: '大阪与近畿广域圈', zhTW: '大阪與近畿廣域圈' },
  '간토 지방': { ko: '간토 지방', en: 'Kanto Region', ja: '関東地方', zhCN: '关东地方', zhTW: '關東地方' },
  '규슈, 오키나와 지방': { ko: '규슈·오키나와 지방', en: 'Kyushu & Okinawa', ja: '九州・沖縄地方', zhCN: '九州与冲绳地方', zhTW: '九州與沖繩地方' },
  '긴키 지방': { ko: '긴키 지방', en: 'Kinki Region', ja: '近畿地方', zhCN: '近畿地方', zhTW: '近畿地方' },
  '도호쿠 지방': { ko: '도호쿠 지방', en: 'Tohoku Region', ja: '東北地方', zhCN: '东北地方', zhTW: '東北地方' },
  '주부 지방': { ko: '주부 지방', en: 'Chubu Region', ja: '中部地方', zhCN: '中部地方', zhTW: '中部地方' },
};

const JP_CITY_EXTRA: Record<string, ToponymLabels> = {
  '니시오모테시': { ko: '니시오모테시', en: 'Nishinoomote', ja: '西之表市', zhCN: '西之表市', zhTW: '西之表市' },
  '마츠마에초': { ko: '마츠마에초', en: 'Matsumae', ja: '松前町', zhCN: '松前町', zhTW: '松前町' },
  '미사토초': { ko: '미사토초', en: 'Misato', ja: '美里町', zhCN: '美里町', zhTW: '美里町' },
  '사카이시': { ko: '사카이시', en: 'Sakai', ja: '堺市', zhCN: '堺市', zhTW: '堺市' },
  '쓰시마시': { ko: '쓰시마시', en: 'Tsushima', ja: '対馬市', zhCN: '对马市', zhTW: '對馬市' },
  '카미카와초': { ko: '카미카와초', en: 'Kamikawa', ja: '上川町', zhCN: '上川町', zhTW: '上川町' },
  '코시시': { ko: '코시시', en: 'Koshi', ja: '合志市', zhCN: '合志市', zhTW: '合志市' },
  '토다시': { ko: '토다시', en: 'Toda', ja: '戸田市', zhCN: '户田市', zhTW: '戶田市' },
  '토야코초': { ko: '토야코초', en: 'Toyako', ja: '洞爺湖町', zhCN: '洞爷湖町', zhTW: '洞爺湖町' },
  '호쿠토시': { ko: '호쿠토시', en: 'Hokuto', ja: '北斗市', zhCN: '北斗市', zhTW: '北斗市' },
};

// =========================================================================
// 3. Official Russia Federal Subjects
// =========================================================================
const RU_REGION_MAP: Record<string, ToponymLabels> = {
  '프리모리예 지방': { ko: '프리모리예 지방', kp: '프리모리예 지방 (련해주)', en: 'Primorsky Krai', ja: '沿海地方', zhCN: '滨海边疆区', zhTW: '濱海邊疆區', ru: 'Приморский край' },
  '프리모리예 지방(연해주)': { ko: '프리모리예 지방 (연해주)', kp: '프리모리예 지방 (련해주)', en: 'Primorsky Krai', ja: '沿海地方', zhCN: '滨海边疆区', zhTW: '濱海邊疆區', ru: 'Приморский край' },
  '하바롭스크 지방': { ko: '하바롭스크 지방', kp: '하바롭스크 지방', en: 'Khabarovsk Krai', ja: 'ハバロフスク地方', zhCN: '哈巴罗夫斯克边疆区', zhTW: '哈巴羅夫斯克邊疆區', ru: 'Хабаровский край' },
  '사할린주': { ko: '사할린주', kp: '사할린주', en: 'Sakhalin Oblast', ja: 'サハリン州', zhCN: '萨哈林州', zhTW: '庫頁島（薩哈林州）', ru: 'Сахалинская область' },
  '아무르주': { ko: '아무르주', kp: '아무르주', en: 'Amur Oblast', ja: 'アムール州', zhCN: '阿穆尔州', zhTW: '阿穆爾州', ru: 'Амурская область' },
  '유대인 자치주': { ko: '유대인 자치주', kp: '유태인 자치주', en: 'Jewish Autonomous Oblast', ja: 'ユダヤ自治州', zhCN: '犹太自治州', zhTW: '猶太自治州', ru: 'Еврейская автономная область' },
  '자바이칼 지방': { ko: '자바이칼 지방', kp: '자바이칼 지방', en: 'Zabaykalsky Krai', ja: 'ザバイカリエ地方', zhCN: '外贝加尔边疆区', zhTW: '外貝加爾邊疆區', ru: 'Забайкальский край' },
  '아르셰니예프': { ko: '아르셰니예프', kp: '아르쎄니예브', en: 'Arsenyev', ja: 'アルセニエフ', zhCN: '阿尔谢尼耶夫', zhTW: '阿爾謝尼耶夫', ru: 'Арсеньев' },
  '시마놉스크': { ko: '시마놉스크', kp: '시마놉스크', en: 'Shimanovsk', ja: 'シマノフスク', zhCN: '希马诺夫斯克', zhTW: '希馬諾夫斯克', ru: 'Шимановск' },
  '홈스크': { ko: '홈스크', kp: '홀름스크', en: 'Kholmsk', ja: 'ホルムスク', zhCN: '霍尔姆斯克', zhTW: '霍爾姆斯克', ru: 'Холмск' },
  '오하': { ko: '오하', kp: '오하', en: 'Okha', ja: 'オハ', zhCN: '奥哈', zhTW: '奧哈', ru: 'Оха' },
  '모스크바 오스탄키노': { ko: '모스크바 오스탄키노', kp: '모스크바 오스딴끼노', en: 'Ostankino, Moscow', ja: 'モスクワ オスタンキノ', zhCN: '莫斯科 奥斯坦金诺', zhTW: '莫斯科 奧斯坦金諾', ru: 'Москва, Останкино' },
  '상트페테르부르크 RTRS': { ko: '상트페테르부르크 RTRS', kp: '쌍뜨-뻬떼르부르그 RTRS', en: 'Saint Petersburg (RTRS)', ja: 'サンクトペテルブルク (RTRS)', zhCN: '圣彼得堡 (RTRS)', zhTW: '聖彼得堡 (RTRS)', ru: 'Санкт-Петербург (РТРС)' },
};

// =========================================================================
// 4. Verified Complete 6-Language Curated Addresses for All 16 Shortwave Sites & 2 RTRS Russia Hubs
// =========================================================================
const EXACT_SITE_ADDRESSES: Record<string, {
  originalLanguage: LocalizedAddressRecord['originalLanguage'];
  source: string;
  localized: Record<AddressLocale, string>;
}> = {
  'sw:0': {
    originalLanguage: 'ko',
    source: 'KBS / MOIS Official Korean Address',
    localized: {
      ko: '전북특별자치도 김제시 신곡2길 35-88 (신곡동 338-1)',
      kp: '전라북도 김제시 신곡2길 35-88 (신곡동 338-1)',
      en: '35-88 Singok 2-gil (Singok-dong), Gimje, Jeonbuk, South Korea',
      ja: '大韓民国 全北特別自治道 金堤市 新谷2キル 35-88',
      zhCN: '韩国 全北特别自治道 金堤市 新谷2街 35-88',
      zhTW: '南韓 全北特別自治道 金堤市 新谷2街 35-88',
    },
  },
  'sw:1': {
    originalLanguage: 'ko',
    source: 'KBS / MOIS Official Korean Address',
    localized: {
      ko: '경기도 화성시 마도면 두곡리 113',
      kp: '경기도 화성시 마도면 두곡리 113',
      en: '113 Dugok-ri, Mado-myeon, Hwaseong, Gyeonggi-do, South Korea',
      ja: '大韓民国 京畿道 華城市 麻道面 斗谷里 113',
      zhCN: '韩国 京畿道 华城市 麻道面 斗谷里 113',
      zhTW: '南韓 京畿道 華城市 麻道面 斗谷里 113',
    },
  },
  'sw:2': {
    originalLanguage: 'ko',
    source: 'WAVESPACE Built-in Shortwave DB',
    localized: {
      ko: '경기도 고양시 덕양구 일대',
      kp: '경기도 고양시 덕양구 일대',
      en: 'Deogyang-gu, Goyang, Gyeonggi-do, South Korea',
      ja: '大韓民国 京畿道 高陽市 徳陽区 一帯',
      zhCN: '韩国 京畿道 高阳市 德阳区 一带',
      zhTW: '南韓 京畿道 高陽市 德陽區 一帶',
    },
  },
  'sw:3': {
    originalLanguage: 'ko',
    source: 'WAVESPACE Built-in Shortwave DB',
    localized: {
      ko: '서울특별시 노원구 일대',
      kp: '서울시 노원구 일대',
      en: 'Nowon-gu, Seoul, South Korea',
      ja: '大韓民国 ソウル特別市 蘆原区 一帯',
      zhCN: '韩国 首尔特别市 芦原区 一带',
      zhTW: '南韓 首爾特別市 蘆原區 一帶',
    },
  },
  'sw:4': {
    originalLanguage: 'ko',
    source: 'KRISS Official Address (kriss.re.kr)',
    localized: {
      ko: '대전광역시 유성구 가정로 267 (한국표준과학연구원)',
      kp: '대전시 유성구 가정로 267 (한국표준과학연구원)',
      en: '267 Gajeong-ro (KRISS), Yuseong-gu, Daejeon, South Korea',
      ja: '大韓民国 大田広域市 儒城区 柯亭路 267（韓国標準科学研究院）',
      zhCN: '韩国 大田广域市 儒城区 柯亭路 267（韩国标准科学研究院）',
      zhTW: '南韓 大田廣域市 儒城區 柯亭路 267（韓國標準科學研究院）',
    },
  },
  'sw:5': {
    originalLanguage: 'ko',
    source: 'KMA Official Address (weather.go.kr)',
    localized: {
      ko: '경상북도 김천시 혁신8로 147-50 (기상청기상통신소)',
      kp: '경상북도 김천시 혁신8로 147-50 (기상통신소)',
      en: '147-50 Hyeoksin 8-ro (KMA Comm. Station), Gimcheon, Gyeongsangbuk-do, South Korea',
      ja: '大韓民国 慶尚北道 金泉市 革新8路 147-50（気象庁気象通信所）',
      zhCN: '韩国 庆尚北道 金泉市 革新8路 147-50（气象厅气象通信所）',
      zhTW: '南韓 慶尚北道 金泉市 革新8路 147-50（氣象廳氣象通信所）',
    },
  },
  'sw:6': {
    originalLanguage: 'ko',
    source: 'KDDI Yamata Official Address (ja.wikipedia / KDDI)',
    localized: {
      ko: '일본 이바라키현 고가시 아자야마타 4428 (KDDI)',
      kp: '일본 이바라키현 고가시 야마타 4428 (KDDI)',
      en: '4428 Yamata (KDDI), Koga, Ibaraki Prefecture, Japan',
      ja: '日本 茨城県 古河市 八俣 4428（KDDI）',
      zhCN: '日本 茨城县 古河市 八俣 4428（KDDI）',
      zhTW: '日本 茨城縣 古河市 八俣 4428（KDDI）',
    },
  },
  'sw:7': {
    originalLanguage: 'ko',
    source: 'Radio Nikkei Nemuro Official Address',
    localized: {
      ko: '일본 홋카이도 네무로시 히가시와다 261',
      kp: '일본 홋카이도 네무로시 히가시와다 261',
      en: '261 Higashiwada, Nemuro, Hokkaido, Japan',
      ja: '日本 北海道 根室市 東和田 261',
      zhCN: '日本 北海道 根室市 东和田 261',
      zhTW: '日本 北海道 根室市 東和田 261',
    },
  },
  'sw:8': {
    originalLanguage: 'ko',
    source: 'Radio Nikkei Nagara Official Address',
    localized: {
      ko: '일본 치바현 쵸세이군 나가라마치 야마노고 31',
      kp: '일본 지바현 쵸세이군 나가라마치 야마노고 31',
      en: '31 Yamanogo, Nagara, Chosei District, Chiba Prefecture, Japan',
      ja: '日本 千葉県 長生郡 長柄町 山之郷 31',
      zhCN: '日本 千叶县 长生郡 长柄町 山之乡 31',
      zhTW: '日本 千葉縣 長生郡 長柄町 山之鄉 31',
    },
  },
  'sw:9': {
    originalLanguage: 'ko',
    source: 'RTI Tamsui Official Address',
    localized: {
      ko: '대만 신베이시 단수이구 중정로2단 55-1호',
      kp: '대만 신베이시 단수이구 중정로2단 55-1호',
      en: 'No. 55-1, Sec. 2, Zhongzheng Rd., Tamsui District, New Taipei City, Taiwan',
      ja: '台湾 新北市 淡水区 中正路二段 55-1号',
      zhCN: '中国台湾 新北市 淡水区 中正路二段 55-1号',
      zhTW: '臺灣 新北市 淡水區 中正路二段 55-1號',
    },
  },
  'sw:10': {
    originalLanguage: 'ko',
    source: 'RTI Baozhong Official Address',
    localized: {
      ko: '대만 윈린현 바오중향',
      kp: '대만 윈린현 바오중향',
      en: 'Baozhong Township, Yunlin County, Taiwan',
      ja: '台湾 雲林県 褒忠郷',
      zhCN: '中国台湾 云林县 褒忠乡',
      zhTW: '臺灣 雲林縣 褒忠鄉',
    },
  },
  'sw:11': {
    originalLanguage: 'ko',
    source: 'RRTM Tashkent Transmitting Station',
    localized: {
      ko: '우즈베키스탄 타슈켄트주',
      kp: '우즈베끼스딴 따슈껜뜨주',
      en: 'Tashkent Region, Uzbekistan',
      ja: 'ウズベキスタン タシュケント州',
      zhCN: '乌兹别克斯坦 塔什干州',
      zhTW: '烏茲別克 塔什干州',
    },
  },
  'sw:12': {
    originalLanguage: 'ko',
    source: 'CRI Beijing Fangshan Transmitting Site',
    localized: {
      ko: '중국 베이징시 팡산구',
      kp: '중국 베이징시 팡산구',
      en: 'Fangshan District, Beijing, China',
      ja: '中国 北京市 房山区',
      zhCN: '中国 北京市 房山区',
      zhTW: '中國 北京市 房山區',
    },
  },
  'sw:13': {
    originalLanguage: 'ko',
    source: 'Encompass / BBC Woofferton Transmitting Station',
    localized: {
      ko: '영국 잉글랜드 웨스트미들랜즈 슈롭셔주 우퍼턴',
      kp: '영국 잉글랜드 웨스트미들랜즈 슈롭셔주 우퍼턴',
      en: 'Woofferton, Shropshire, West Midlands, England, United Kingdom',
      ja: 'イギリス イングランド ウェスト・ミッドランズ シュロップシャー ウーファートン',
      zhCN: '英国 英格兰 西米德兰兹 什罗普郡 伍弗顿',
      zhTW: '英國 英格蘭 西密德蘭 什羅普郡 伍弗頓',
    },
  },
  'sw:14': {
    originalLanguage: 'ko',
    source: 'TDF Issoudun Shortwave Transmitting Station',
    localized: {
      ko: '프랑스 상트르발드루아르 앵드르주 이쑤덩',
      kp: '프랑스 상트르발드루아르 앵드르주 이쑤덩',
      en: 'Issoudun, Indre, Centre-Val de Loire, France',
      ja: 'フランス サントル＝ヴァル・ド・ロワール地域圏 アンドル県 イスーダン',
      zhCN: '法国 中央-卢瓦尔河谷大区 安德尔省 伊苏丹',
      zhTW: '法國 中央-羅亞爾河谷大區 安德爾省 伊蘇丹',
    },
  },
  'sw:15': {
    originalLanguage: 'ko',
    source: 'USAGM / VOA Edward R. Murrow Transmitting Station (Site B)',
    localized: {
      ko: '미국 노스캐롤라이나주 피트군 그린빌',
      kp: '미국 노스캐롤라이나주 피트군 그린빌',
      en: 'Greenville, Pitt County, North Carolina, United States',
      ja: 'アメリカ合衆国 ノースカロライナ州 ピット郡 グリーンビル',
      zhCN: '美国 北卡罗来纳州 皮特县 格林维尔',
      zhTW: '美國 北卡羅萊納州 皮特郡 格林維爾',
    },
  },
  'ru-tx-moscow-ostankino': {
    originalLanguage: 'ru',
    source: 'RTRS Official Moscow Ostankino Address (rtrs.ru)',
    localized: {
      ko: '러시아 모스크바 아카데미카 코롤료바 거리 15-2 (오스탄키노)',
      kp: '로씨야 모스크바 아까데미까 꼬롤료바 거리 15-2 (오스딴끼노)',
      en: '15 Bldg. 2 Akademika Korolyova St. (Ostankino), Moscow, Russia',
      ja: 'ロシア モスクワ アカデミカ・コロリョーヴァ通り 15-2（オスタンキノ）',
      zhCN: '俄罗斯 莫斯科 科罗廖夫院士街 15号2栋（奥斯坦金诺）',
      zhTW: '俄羅斯 莫斯科 科羅廖夫院士街 15號2棟（奧斯坦金諾）',
    },
  },
  'ru-tx-spb-rtrs': {
    originalLanguage: 'ru',
    source: 'RTRS Official St. Petersburg TV Tower Address (rtrs.ru)',
    localized: {
      ko: '러시아 상트페테르부르크 아카데미카 파블로바 거리 3',
      kp: '로씨야 쌍뜨-뻬떼르부르그 아까데미까 빠블로바 거리 3',
      en: '3 Akademika Pavlova St., Petrogradsky District, Saint Petersburg, Russia',
      ja: 'ロシア サンクトペテルブルク アカデミカ・パヴロヴァ通り 3',
      zhCN: '俄罗斯 圣彼得堡 巴甫洛夫院士街 3号',
      zhTW: '俄羅斯 聖彼得堡 巴甫洛夫院士街 3號',
    },
  },
};

function pickToponym(lbl: ToponymLabels | undefined, locale: AddressLocale, fallback: string): string {
  if (!lbl) return fallback;
  if (locale === 'kp') return lbl.kp || lbl.ko || fallback;
  if (locale === 'ko') return lbl.ko || fallback;
  if (locale === 'en') return lbl.en || fallback;
  if (locale === 'ja') return lbl.ja || lbl.en || fallback;
  if (locale === 'zhCN') return lbl.zhCN || lbl.en || fallback;
  if (locale === 'zhTW') return lbl.zhTW || lbl.en || fallback;
  return fallback;
}

function getCountryOnly(countryCode: string, lang: string): string {
  const full = getLocalizedCountryName(countryCode, lang, countryCode);
  return full.replace(/\s*\([A-Z]{2}\)$/, '').trim();
}

function formatKoreaAddress(rawAddr: string, locale: AddressLocale, lang: string): string {
  const cleaned = rawAddr.trim();
  if (locale === 'ko') return cleaned;
  const parts = cleaned.split(/\s+/);
  const provRaw = parts[0];
  const provMeta = KR_PROVINCE_MAP[provRaw];
  if (!provMeta) return cleaned;

  const provLoc = pickToponym(provMeta, locale, provRaw);
  let consumed = 1;
  const sigunguLocs: string[] = [];

  // Parse up to 2 administrative tiers (e.g., 경기 안양시 동안구 or 서울특별시 관악구)
  for (let step = 0; step < 2 && consumed < parts.length; step++) {
    const token = parts[consumed].replace(/,$/, '');
    const sgMeta = KR_SIGUNGU_TOPONYMS[token] || KR_SIGUNGU_EXTRA[token];
    if (sgMeta) {
      sigunguLocs.push(pickToponym(sgMeta, locale, token));
      consumed++;
    } else {
      break;
    }
  }

  const rawRem = parts.slice(consumed).join(' ').replace(/^일원$|^일대$/, '').trim();
  const remainder = rawRem.replace(/^\(([^()]+)\)$/, '$1').trim();
  const countryLoc = getCountryOnly('KR', lang);

  if (locale === 'kp') {
    return [provLoc, ...sigunguLocs, parts.slice(consumed).join(' ')].filter(Boolean).join(' ').replace(/\s{2,}/g, ' ').trim();
  }
  if (locale === 'en') {
    // Authentic English smallest-to-largest order! Preserve verified original road/dong token cleanly without fake translation
    const enUnits = [...sigunguLocs].reverse();
    const pieces = [...enUnits, provLoc, countryLoc];
    return remainder ? `${pieces.join(', ')} (${remainder})` : pieces.join(', ');
  }
  // JA / ZH-CN / ZH-TW: East Asian largest-to-smallest hierarchical order
  const base = [countryLoc, provLoc, ...sigunguLocs].filter(Boolean).join(' ');
  return remainder ? `${base} (${remainder})` : base;
}

function formatJapanAddress(rawAddr: string, locale: AddressLocale, lang: string): string {
  const stripped = rawAddr.replace(/^일본\s+/, '').trim();
  if (locale === 'ko') return rawAddr.trim();
  const parts = stripped.split(/\s+/);
  const prefRaw = parts[0];
  const prefMeta = JP_PREF_MAP[prefRaw];
  const cityRaw = prefMeta ? parts[1]?.replace(/,$/, '') : parts[0]?.replace(/,$/, '');
  const cityMeta = cityRaw ? JP_CITY_TOPONYMS[cityRaw] || JP_CITY_EXTRA[cityRaw] : undefined;

  if (!prefMeta && !cityMeta) return rawAddr.trim();

  const prefLoc = prefMeta ? pickToponym(prefMeta, locale, prefRaw) : undefined;
  const cityLoc = cityMeta ? pickToponym(cityMeta, locale, cityRaw!) : undefined;
  const consumed = (prefMeta ? 1 : 0) + (cityMeta ? 1 : 0);
  const remainder = parts.slice(consumed).join(' ').trim();
  const countryLoc = getCountryOnly('JP', lang);

  if (locale === 'kp') {
    return [countryLoc, prefLoc, cityLoc, remainder].filter(Boolean).join(' ');
  }
  if (locale === 'en') {
    // Authentic English order: City, Prefecture, Japan
    const enParts = [cityLoc, prefLoc, countryLoc].filter(Boolean);
    return enParts.join(', ');
  }
  if (locale === 'ja') {
    // Authentic Japanese address order: 日本 北海道 札幌市... (NEVER reversed into English order!)
    return [countryLoc, prefLoc, cityLoc].filter(Boolean).join(' ');
  }
  // ZH-CN / ZH-TW: East Asian order
  return [countryLoc, prefLoc, cityLoc].filter(Boolean).join(' ');
}

function formatRussiaLocality(rawLoc: string, locale: AddressLocale, lang: string): string {
  const cleaned = rawLoc.replace(/^러시아\s+/, '').trim();
  if (locale === 'ko') return rawLoc.trim();
  const countryLoc = getCountryOnly('RU', lang);

  let regionLoc: string | undefined;
  let rest = cleaned;
  for (const [k, meta] of Object.entries(RU_REGION_MAP)) {
    if (cleaned.startsWith(k)) {
      regionLoc = pickToponym(meta, locale, k);
      rest = cleaned.slice(k.length).trim();
      break;
    }
  }

  // Extract city name (last token or match against RU_CITY_TOPONYMS)
  let cityLoc: string | undefined;
  const tokens = rest.split(/\s+/).filter(Boolean);
  for (let i = tokens.length - 1; i >= 0; i--) {
    const tk = tokens[i];
    if (RU_CITY_TOPONYMS[tk]) {
      cityLoc = pickToponym(RU_CITY_TOPONYMS[tk], locale, tk);
      break;
    }
  }

  if (!regionLoc && !cityLoc) return rawLoc.trim();

  if (locale === 'en') {
    return [cityLoc, regionLoc, countryLoc].filter(Boolean).join(', ');
  }
  return [countryLoc, regionLoc, cityLoc].filter(Boolean).join(' ');
}

function localizeGlobalAdminToken(raw: string | undefined, locale: AddressLocale): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed || /^[A-Z]{2}$/.test(trimmed)) return undefined;
  const meta = GLOBAL_ADMIN_TOPONYMS[trimmed];
  if (meta) return pickToponym(meta, locale, trimmed);
  return trimmed;
}

function formatGlobalAddress(
  station: StationRecord,
  locale: AddressLocale,
  lang: string
): { addr?: string; locality?: string; subRegion?: string } {
  const cc = station.countryCode || 'OTHER';
  const countryLoc = getCountryOnly(cc, lang);
  const subLoc = localizeGlobalAdminToken(station.subRegion, locale);
  const locLoc = localizeGlobalAdminToken(station.transmitterLocality, locale);
  const street = station.address?.trim();

  // Deduplicate locality vs subRegion when identical
  const distinctLoc = locLoc && locLoc !== subLoc ? locLoc : undefined;

  let formatted: string | undefined;
  if (locale === 'en') {
    // Western smallest -> largest order: Street, Locality, State/Province, Country
    const parts = [street, distinctLoc, subLoc, countryLoc].filter(Boolean);
    formatted = parts.join(', ');
  } else {
    // East Asian (KR / KP / JA / ZH-CN / ZH-TW) largest -> smallest hierarchical order
    const parts = [countryLoc, subLoc, distinctLoc, street].filter(Boolean);
    formatted = parts.join(' ');
  }

  return {
    addr: formatted || undefined,
    locality: locLoc || subLoc,
    subRegion: subLoc,
  };
}

function detectOriginalLanguage(station: StationRecord, raw: string): LocalizedAddressRecord['originalLanguage'] {
  if (/[а-яА-ЯёЁ]/.test(raw)) return 'ru';
  if (/[가-힣]/.test(raw)) return 'ko';
  if (/[ぁ-んァ-ン]/.test(raw)) return 'ja';
  if (station.countryCode === 'DE' || station.countryCode === 'AT' || station.countryCode === 'CH') return 'de';
  if (/[a-zA-Z]/.test(raw)) return 'en';
  return 'other';
}

/**
 * Resolves the localized address, locality, and administrative subregion for ANY station
 * according to the currently selected language, strictly preserving the original address
 * and never mutating coordinates.
 */
export function resolveLocalizedAddress(
  station: StationRecord,
  lang: string
): ResolvedAddressDisplay {
  const locale = mapAppLangToAddressLocale(lang);
  const originalAddr = station.address || station.transmitterLocality;
  const cc = inferCountryCode(station.country, station.countryCode) || station.countryCode || 'OTHER';

  // 1. Exact curated verified 6-language site addresses (all 16 SW sites + 2 Official RTRS RU hubs)
  const exact = EXACT_SITE_ADDRESSES[station.id];
  if (exact) {
    const displayAddress = exact.localized[locale] || originalAddr;
    return {
      displayAddress,
      displayLocality: undefined,
      displaySubRegion: station.subRegion
        ? localizeSubRegion(station.subRegion, station.dataset, locale)
        : undefined,
      originalAddress: originalAddr,
      hasDistinctOriginal: Boolean(originalAddr && displayAddress && originalAddr.trim() !== displayAddress.trim()),
      record: {
        originalAddress: originalAddr || displayAddress,
        originalLanguage: exact.originalLanguage,
        countryCode: cc,
        localizedAddresses: exact.localized,
        latitude: station.location.lat,
        longitude: station.location.lng,
        addressSource: exact.source,
        addressUpdatedAt: UPDATED_AT,
      },
    };
  }

  // 2. South Korea Main & Low-Power Sites
  if (station.dataset === 'kr' || station.dataset === 'kr_low_power') {
    const displayAddress = station.address ? formatKoreaAddress(station.address, locale, lang) : undefined;
    const displaySubRegion = station.subRegion ? localizeSubRegion(station.subRegion, 'kr', locale) : undefined;
    const displayLocality =
      station.transmitterLocality && station.transmitterLocality !== station.address
        ? localizeSubRegion(station.transmitterLocality, 'kr', locale)
        : undefined;
    return {
      displayAddress,
      displayLocality,
      displaySubRegion,
      originalAddress: station.address,
      hasDistinctOriginal: Boolean(station.address && displayAddress && station.address.trim() !== displayAddress.trim()),
    };
  }

  // 3. Japan Sites (authentic Japanese Kanji order in JA, Hepburn order in EN, Hanzi in CN/TW)
  if (station.dataset === 'jp') {
    const displayAddress = station.address ? formatJapanAddress(station.address, locale, lang) : undefined;
    const displaySubRegion = station.subRegion ? localizeSubRegion(station.subRegion, 'jp', locale) : undefined;
    const displayLocality = station.transmitterLocality
      ? localizeSubRegion(station.transmitterLocality, 'jp', locale)
      : undefined;
    return {
      displayAddress,
      displayLocality,
      displaySubRegion,
      originalAddress: station.address,
      hasDistinctOriginal: Boolean(station.address && displayAddress && station.address.trim() !== displayAddress.trim()),
    };
  }

  // 4. Russia Sites (all 42 Far East + 2 Official RTRS handled above)
  if (station.dataset === 'ru') {
    const baseRaw = station.address || station.transmitterLocality || '';
    const displayAddress = baseRaw ? formatRussiaLocality(baseRaw, locale, lang) : undefined;
    const displaySubRegion = station.subRegion ? localizeSubRegion(station.subRegion, 'ru', locale) : undefined;
    return {
      displayAddress,
      displayLocality: undefined,
      displaySubRegion,
      originalAddress: baseRaw || undefined,
      hasDistinctOriginal: Boolean(baseRaw && displayAddress && baseRaw.trim() !== displayAddress.trim()),
    };
  }

  // 5. Global Transmitter Facilities (489 sites across 50 countries)
  if (station.dataset === 'global_facilities') {
    const g = formatGlobalAddress(station, locale, lang);
    const orig = station.address || station.transmitterLocality || station.subRegion;
    return {
      displayAddress: g.addr,
      displayLocality: g.locality,
      displaySubRegion: g.subRegion,
      originalAddress: orig,
      hasDistinctOriginal: Boolean(orig && g.addr && orig.trim() !== g.addr.trim()),
      record: orig
        ? {
            originalAddress: orig,
            originalLanguage: detectOriginalLanguage(station, orig),
            countryCode: cc,
            localizedAddresses: {
              ko: formatGlobalAddress(station, 'ko', 'KR').addr,
              kp: formatGlobalAddress(station, 'kp', 'KP').addr,
              en: formatGlobalAddress(station, 'en', 'EN').addr,
              ja: formatGlobalAddress(station, 'ja', 'JP').addr,
              zhCN: formatGlobalAddress(station, 'zhCN', 'CN').addr,
              zhTW: formatGlobalAddress(station, 'zhTW', 'TW').addr,
            },
            latitude: station.location.lat,
            longitude: station.location.lng,
            addressSource: station.coordinateSource || 'Wikipedia / Wikidata P131',
            addressUpdatedAt: UPDATED_AT,
          }
        : undefined,
    };
  }

  // 6. Personal User Stations — preserve user-entered address intact
  return {
    displayAddress: station.address,
    displayLocality: station.transmitterLocality,
    displaySubRegion: station.subRegion,
    originalAddress: station.address,
    hasDistinctOriginal: false,
  };
}

export function localizeSubRegion(
  raw: string,
  dataset: StationRecord['dataset'],
  locale: AddressLocale
): string {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;
  if (dataset === 'jp') {
    if (JP_PREF_MAP[trimmed]) return pickToponym(JP_PREF_MAP[trimmed], locale, trimmed);
    const jpMacroPrefixes = [
      '규슈, 오키나와 지방',
      '간토 지방',
      '긴키 지방',
      '도호쿠 지방',
      '주부 지방',
      '홋카이도',
    ];
    for (const prefix of jpMacroPrefixes) {
      if (trimmed.startsWith(`${prefix} `)) {
        const p1 = pickToponym(JP_PREF_MAP[prefix], locale, prefix);
        const rest = trimmed.slice(prefix.length).trim();
        const p2 = JP_PREF_MAP[rest] ? pickToponym(JP_PREF_MAP[rest], locale, rest) : rest;
        return locale === 'en' ? `${p2}, ${p1}` : `${p1} ${p2}`;
      }
    }
    return trimmed;
  }
  if (dataset === 'ru') {
    if (RU_REGION_MAP[trimmed]) return pickToponym(RU_REGION_MAP[trimmed], locale, trimmed);
    if (RU_CITY_TOPONYMS[trimmed]) return pickToponym(RU_CITY_TOPONYMS[trimmed], locale, trimmed);
    return trimmed;
  }
  if (dataset === 'kr' || dataset === 'kr_low_power') {
    if (KR_PROVINCE_MAP[trimmed]) return pickToponym(KR_PROVINCE_MAP[trimmed], locale, trimmed);
    if (KR_SIGUNGU_TOPONYMS[trimmed]) return pickToponym(KR_SIGUNGU_TOPONYMS[trimmed], locale, trimmed);
    const krSubAliases: Record<string, ToponymLabels> = {
      '수도권': { ko: '수도권', kp: '수도권', en: 'Seoul Metropolitan', ja: '首都圏', zhCN: '首都圈', zhTW: '首都圈' },
      '강원권': { ko: '강원권', kp: '강원권', en: 'Gangwon', ja: '江原圏', zhCN: '江原道', zhTW: '江原道' },
      '충청권': { ko: '충청권', kp: '충청권', en: 'Chungcheong', ja: '忠清圏', zhCN: '忠清道', zhTW: '忠清道' },
      '전라권': { ko: '전라권', kp: '전라권', en: 'Jeolla', ja: '全羅圏', zhCN: '全罗道', zhTW: '全羅道' },
      '경상권': { ko: '경상권', kp: '경상권', en: 'Gyeongsang', ja: '慶尚圏', zhCN: '庆尚道', zhTW: '慶尚道' },
      '제주권': { ko: '제주권', kp: '제주권', en: 'Jeju', ja: '済州圏', zhCN: '济州道', zhTW: '濟州道' },
      '춘천': { ko: '춘천', kp: '춘천', en: 'Chuncheon', ja: '春川', zhCN: '春川', zhTW: '春川' },
      '원주': { ko: '원주', kp: '원주', en: 'Wonju', ja: '原州', zhCN: '原州', zhTW: '原州' },
      '강릉': { ko: '강릉', kp: '강릉', en: 'Gangneung', ja: '江陵', zhCN: '江陵', zhTW: '江陵' },
      '동해·삼척·태백(FM)': { ko: '동해·삼척·태백(FM)', kp: '동해·삼척·태백(FM)', en: 'Donghae / Samcheok / Taebaek (FM)', ja: '東海・三陟・太白 (FM)', zhCN: '东海·三陟·太白 (FM)', zhTW: '東海・三陟・太白 (FM)' },
      '대전': { ko: '대전', kp: '대전', en: 'Daejeon', ja: '大田', zhCN: '大田', zhTW: '大田' },
      '청주': { ko: '청주', kp: '청주', en: 'Cheongju', ja: '清州', zhCN: '清州', zhTW: '清州' },
      '충주': { ko: '충주', kp: '충주', en: 'Chungju', ja: '忠州', zhCN: '忠州', zhTW: '忠州' },
      '충주(FM)': { ko: '충주(FM)', kp: '충주(FM)', en: 'Chungju (FM)', ja: '忠州 (FM)', zhCN: '忠州 (FM)', zhTW: '忠州 (FM)' },
      '전주': { ko: '전주', kp: '전주', en: 'Jeonju', ja: '全州', zhCN: '全州', zhTW: '全州' },
      '남원(FM)': { ko: '남원(FM)', kp: '남원(FM)', en: 'Namwon (FM)', ja: '南原 (FM)', zhCN: '南原 (FM)', zhTW: '南原 (FM)' },
      '광주': { ko: '광주', kp: '광주', en: 'Gwangju', ja: '光州', zhCN: '光州', zhTW: '光州' },
      '목포': { ko: '목포', kp: '목포', en: 'Mokpo', ja: '木浦', zhCN: '木浦', zhTW: '木浦' },
      '여수': { ko: '여수', kp: '여수', en: 'Yeosu', ja: '麗水', zhCN: '丽水', zhTW: '麗水' },
      '여수·순천·광양': { ko: '여수·순천·광양', kp: '여수·순천·광양', en: 'Yeosu / Suncheon / Gwangyang', ja: '麗水・順天・光陽', zhCN: '丽水·顺天·光阳', zhTW: '麗水・順天・光陽' },
      '부산': { ko: '부산', kp: '부산', en: 'Busan', ja: '釜山', zhCN: '釜山', zhTW: '釜山' },
      '울산': { ko: '울산', kp: '울산', en: 'Ulsan', ja: '蔚山', zhCN: '蔚山', zhTW: '蔚山' },
      '창원': { ko: '창원', kp: '창원', en: 'Changwon', ja: '昌原', zhCN: '昌原', zhTW: '昌原' },
      '진주': { ko: '진주', kp: '진주', en: 'Jinju', ja: '晋州', zhCN: '晋州', zhTW: '晉州' },
      '진주·거창': { ko: '진주·거창', kp: '진주·거창', en: 'Jinju / Geochang', ja: '晋州・居昌', zhCN: '晋州·居昌', zhTW: '晉州・居昌' },
      '대구': { ko: '대구', kp: '대구', en: 'Daegu', ja: '大邱', zhCN: '大邱', zhTW: '大邱' },
      '포항': { ko: '포항', kp: '포항', en: 'Pohang', ja: '浦項', zhCN: '浦项', zhTW: '浦項' },
      '안동': { ko: '안동', kp: '안동', en: 'Andong', ja: '安東', zhCN: '安东', zhTW: '安東' },
      '제주': { ko: '제주', kp: '제주', en: 'Jeju', ja: '済州', zhCN: '济州', zhTW: '濟州' },
      '서귀포(FM)': { ko: '서귀포(FM)', kp: '서귀포(FM)', en: 'Seogwipo (FM)', ja: '西帰浦 (FM)', zhCN: '西归浦 (FM)', zhTW: '西歸浦 (FM)' },
    };
    if (krSubAliases[trimmed]) return pickToponym(krSubAliases[trimmed], locale, trimmed);
    // Two-part KR locality strings like "강원권 춘천" or "전라권 여수·순천·광양"
    const parts = trimmed.split(/\s+/);
    if (parts.length === 2 && krSubAliases[parts[0]] && krSubAliases[parts[1]]) {
      const p1 = pickToponym(krSubAliases[parts[0]], locale, parts[0]);
      const p2 = pickToponym(krSubAliases[parts[1]], locale, parts[1]);
      return locale === 'en' ? `${p2}, ${p1}` : `${p1} ${p2}`;
    }
    return trimmed;
  }
  return localizeGlobalAdminToken(trimmed, locale) || trimmed;
}

/**
 * Generates cross-lingual address search tokens across all 6 locales (KR, KP, EN, JP, CN, TW)
 * plus Cyrillic/German originals so users searching in ANY language match the exact DB record.
 */
const SEARCH_TOKEN_CACHE = new Map<string, string>();

export function getLocalizedAddressSearchTokens(station: StationRecord): string {
  const cached = SEARCH_TOKEN_CACHE.get(station.id);
  if (cached !== undefined) return cached;

  const set = new Set<string>();
  const langs: Array<[string, AddressLocale]> = [
    ['KR', 'ko'],
    ['KP', 'kp'],
    ['EN', 'en'],
    ['JP', 'ja'],
    ['CN', 'zhCN'],
    ['TW', 'zhTW'],
  ];

  for (const [appLang] of langs) {
    const res = resolveLocalizedAddress(station, appLang);
    if (res.displayAddress) set.add(res.displayAddress);
    if (res.displaySubRegion) set.add(res.displaySubRegion);
    if (res.displayLocality) set.add(res.displayLocality);
  }
  if (station.address) set.add(station.address);
  if (station.transmitterLocality) set.add(station.transmitterLocality);
  if (station.subRegion) set.add(station.subRegion);

  // Add Russian Cyrillic original city/region tokens when RU
  if (station.dataset === 'ru') {
    const raw = station.transmitterLocality || '';
    for (const [k, meta] of Object.entries(RU_REGION_MAP)) {
      if (raw.includes(k) && meta.ru) set.add(meta.ru);
    }
    for (const [k, meta] of Object.entries(RU_CITY_TOPONYMS)) {
      if (raw.includes(k) && meta.ru) set.add(meta.ru);
    }
  }

  const joined = Array.from(set).join(' ');
  SEARCH_TOKEN_CACHE.set(station.id, joined);
  return joined;
}

/**
 * Builds the complete structured LocalizedAddressRecord for any station across all 6 languages,
 * preserving originalAddress, originalLanguage, coordinates, source, and update timestamp.
 */
export function buildFullLocalizedAddressRecord(
  station: StationRecord
): LocalizedAddressRecord | undefined {
  const originalAddr = station.address || station.transmitterLocality || station.subRegion;
  if (!originalAddr) return undefined;

  const exact = EXACT_SITE_ADDRESSES[station.id];
  const cc = inferCountryCode(station.country, station.countryCode) || station.countryCode || 'OTHER';
  if (exact) {
    return {
      originalAddress: originalAddr,
      originalLanguage: exact.originalLanguage,
      countryCode: cc,
      localizedAddresses: { ...exact.localized },
      latitude: station.location.lat,
      longitude: station.location.lng,
      addressSource: exact.source,
      addressUpdatedAt: UPDATED_AT,
    };
  }

  return {
    originalAddress: originalAddr,
    originalLanguage: detectOriginalLanguage(station, originalAddr),
    countryCode: cc,
    localizedAddresses: {
      ko: resolveLocalizedAddress(station, 'KR').displayAddress,
      kp: resolveLocalizedAddress(station, 'KP').displayAddress,
      en: resolveLocalizedAddress(station, 'EN').displayAddress,
      ja: resolveLocalizedAddress(station, 'JP').displayAddress,
      zhCN: resolveLocalizedAddress(station, 'CN').displayAddress,
      zhTW: resolveLocalizedAddress(station, 'TW').displayAddress,
    },
    latitude: station.location.lat,
    longitude: station.location.lng,
    addressSource: station.coordinateSource || station.sourceLabel,
    addressUpdatedAt: UPDATED_AT,
  };
}
