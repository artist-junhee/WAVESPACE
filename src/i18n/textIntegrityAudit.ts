import { TRANSLATIONS } from '@/src/i18n';
import { KP_FULL, KP_OFFICIAL_GUIDE_SECTIONS } from '@/src/i18n/kpCultural';
import { ALL_BROADCAST_STATIONS, ALL_TRANSMITTERS } from '@/src/radio/radioRegistry';
import { MAP_CATEGORIES } from '@/src/maps/registry/mapCategories';
import { BUILTIN_MAP_PROVIDERS } from '@/src/maps/registry/mapRegistry';
import { STATION_MULTILINGUAL_MAP } from '@/src/i18n/multilingualNames';
import { GLOBAL_TRANSMITTER_FACILITIES } from '@/src/global_facilities';
import { SUPPLEMENTAL_FREQUENCIES_BY_ID } from '@/src/radio/supplementalFrequencies';
import {
  GLOBAL_ADMIN_TOPONYMS,
  JP_CITY_TOPONYMS,
  KR_SIGUNGU_TOPONYMS,
  RU_CITY_TOPONYMS,
} from '@/src/i18n/addressGazetteer';
import { resolveLocalizedAddress } from '@/src/i18n/addressLocalization';
import { buildStationCatalog } from '@/src/services/stationCatalog';

export interface TextAuditFinding {
  severity: 'error' | 'warning';
  category:
    | 'encoding'
    | 'non_nfc'
    | 'control_char'
    | 'mojibake'
    | 'punctuation'
    | 'whitespace'
    | 'missing_translation'
    | 'script_mixing'
    | 'known_typo';
  location: string;
  sample: string;
  message: string;
}

export interface TextIntegrityReport {
  ok: boolean;
  checkedStrings: number;
  errorCount: number;
  warningCount: number;
  findings: TextAuditFinding[];
}

const MOJIBAKE_RE = /Ã[\x80-\xBF]|â€[™œ "˜”]|ï»¿|\uFFFD/;
const CTRL_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;
const KNOWN_TYPO_RE = /후국오카|후국쓰|요다 \(Yoda\)|Enbets\)|전남광주|오키니와현|도치기현 타카사키시|도쿠노시마조|오치조히라야마카미/;

// Strictly distinct Traditional-only characters (never valid in Mainland zh-CN)
const TRAD_ONLY_RE = /[體網線圖國電廣頻臺點測錄檢設資匯簡儲關閉選擇鍵離敗錯誤訊號發繼數據]/;
// Strictly distinct Simplified-only characters (never valid in Taiwan zh-TW)
const SIMP_ONLY_RE = /[体网线图区国电广频点测录检设资汇简储关闭选择键离败错误讯号发继数据]/;

function checkString(
  val: string,
  location: string,
  findings: TextAuditFinding[],
  opts?: { checkScript?: 'zhCN' | 'zhTW' }
) {
  if (val.includes('\uFFFD')) {
    findings.push({
      severity: 'error',
      category: 'encoding',
      location,
      sample: val.slice(0, 80),
      message: 'Unicode replacement character (U+FFFD) detected',
    });
  }
  if (CTRL_RE.test(val)) {
    findings.push({
      severity: 'error',
      category: 'control_char',
      location,
      sample: val.slice(0, 80),
      message: 'Non-printable control character detected',
    });
  }
  if (MOJIBAKE_RE.test(val)) {
    findings.push({
      severity: 'error',
      category: 'mojibake',
      location,
      sample: val.slice(0, 80),
      message: 'Potential UTF-8/Latin-1 mojibake pattern detected',
    });
  }
  if (val.normalize('NFC') !== val) {
    findings.push({
      severity: 'warning',
      category: 'non_nfc',
      location,
      sample: val.slice(0, 80),
      message: 'String is not in Unicode NFC form',
    });
  }
  if (KNOWN_TYPO_RE.test(val)) {
    findings.push({
      severity: 'error',
      category: 'known_typo',
      location,
      sample: val.slice(0, 80),
      message: 'Known corrupted/typo display string detected',
    });
  }
  const openP = (val.match(/\(/g) || []).length;
  const closeP = (val.match(/\)/g) || []).length;
  if (openP !== closeP) {
    findings.push({
      severity: 'error',
      category: 'punctuation',
      location,
      sample: val.slice(0, 80),
      message: 'Unbalanced parentheses detected',
    });
  }
  if (/\s{2,}/.test(val)) {
    findings.push({
      severity: 'warning',
      category: 'whitespace',
      location,
      sample: val.slice(0, 80),
      message: 'Consecutive redundant spaces detected',
    });
  }
  if (opts?.checkScript === 'zhCN' && TRAD_ONLY_RE.test(val)) {
    findings.push({
      severity: 'error',
      category: 'script_mixing',
      location,
      sample: val.slice(0, 80),
      message: 'Traditional Chinese character detected in Simplified Chinese (zh-CN) text',
    });
  }
  if (opts?.checkScript === 'zhTW' && SIMP_ONLY_RE.test(val)) {
    findings.push({
      severity: 'error',
      category: 'script_mixing',
      location,
      sample: val.slice(0, 80),
      message: 'Simplified Chinese character detected in Traditional Chinese (zh-TW) text',
    });
  }
}

export function runTextIntegrityAudit(): TextIntegrityReport {
  const findings: TextAuditFinding[] = [];
  let checkedStrings = 0;

  // 1. Audit all i18n dictionaries across all languages
  const primaryLangs = ['KR', 'EN', 'JP', 'CN', 'TW'] as const;
  const enDict = TRANSLATIONS.EN;
  const enKeys = Object.keys(enDict) as Array<keyof typeof enDict>;

  for (const [langCode, dict] of Object.entries(TRANSLATIONS)) {
    for (const key of enKeys) {
      const val = dict[key];
      checkedStrings++;
      if (!val || typeof val !== 'string' || val.trim() === '') {
        findings.push({
          severity: 'error',
          category: 'missing_translation',
          location: `i18n.${langCode}.${key}`,
          sample: '',
          message: `Empty or missing translation for ${langCode}.${key}`,
        });
        continue;
      }
      const scriptCheck =
        langCode === 'CN' ? 'zhCN' : langCode === 'TW' ? 'zhTW' : undefined;
      checkString(val, `i18n.${langCode}.${key}`, findings, { checkScript: scriptCheck });
    }
  }

  // Ensure primary non-English languages (KR, JP, CN, TW) have real localization (not accidental EN copy for translatable strings)
  const allowSameAsEn = new Set([
    'title',
    'qth_grid',
    'dx_sinpo',
    'vworld_key_label',
    'stadia_key_label',
    'export_geojson',
    'export_csv',
    'export_png',
    'tile_url_placeholder',
  ]);
  for (const lang of primaryLangs) {
    if (lang === 'EN') continue;
    const dict = TRANSLATIONS[lang];
    for (const key of enKeys) {
      if (allowSameAsEn.has(key)) continue;
      if (dict[key] === enDict[key] && /[a-zA-Z]{4,}/.test(dict[key])) {
        findings.push({
          severity: 'warning',
          category: 'missing_translation',
          location: `i18n.${lang}.${key}`,
          sample: dict[key],
          message: `Primary language ${lang} key '${key}' still equals English base text`,
        });
      }
    }
  }

  // 2. Audit Multilingual Station Map
  for (const [id, entry] of Object.entries(STATION_MULTILINGUAL_MAP)) {
    checkedStrings++;
    checkString(entry.originalName, `multilingual.${id}.originalName`, findings);
    if (entry.ko) { checkedStrings++; checkString(entry.ko, `multilingual.${id}.ko`, findings); }
    if (entry.en) { checkedStrings++; checkString(entry.en, `multilingual.${id}.en`, findings); }
    if (entry.ja) { checkedStrings++; checkString(entry.ja, `multilingual.${id}.ja`, findings); }
    if (entry.zhCN) { checkedStrings++; checkString(entry.zhCN, `multilingual.${id}.zhCN`, findings, { checkScript: 'zhCN' }); }
    if (entry.zhTW) { checkedStrings++; checkString(entry.zhTW, `multilingual.${id}.zhTW`, findings, { checkScript: 'zhTW' }); }
  }

  // 3. Audit Radio Broadcast Stations & Transmitters
  for (const st of ALL_BROADCAST_STATIONS) {
    checkedStrings++;
    checkString(st.originalName, `station.${st.id}.originalName`, findings);
    if (st.localizedName) { checkedStrings++; checkString(st.localizedName, `station.${st.id}.localizedName`, findings); }
    if (st.englishName) { checkedStrings++; checkString(st.englishName, `station.${st.id}.englishName`, findings); }
  }
  for (const tx of ALL_TRANSMITTERS) {
    checkedStrings++;
    checkString(tx.originalName, `transmitter.${tx.id}.originalName`, findings);
    if (tx.localizedName) { checkedStrings++; checkString(tx.localizedName, `transmitter.${tx.id}.localizedName`, findings); }
    if (tx.transmitterAddress) { checkedStrings++; checkString(tx.transmitterAddress, `transmitter.${tx.id}.address`, findings); }
    if (tx.transmitterLocality) { checkedStrings++; checkString(tx.transmitterLocality, `transmitter.${tx.id}.locality`, findings); }
  }

  // 4. Audit Map Categories & Map Providers
  for (const cat of MAP_CATEGORIES) {
    checkedStrings += 7;
    checkString(cat.labelKo, `mapCategory.${cat.id}.ko`, findings);
    checkString(cat.labelKp, `mapCategory.${cat.id}.kp`, findings);
    checkString(cat.descriptionKp, `mapCategory.${cat.id}.descKp`, findings);
    checkString(cat.labelEn, `mapCategory.${cat.id}.en`, findings);
    checkString(cat.labelJa, `mapCategory.${cat.id}.ja`, findings);
    checkString(cat.labelZhCn, `mapCategory.${cat.id}.zhCN`, findings, { checkScript: 'zhCN' });
    checkString(cat.labelZhTw, `mapCategory.${cat.id}.zhTW`, findings, { checkScript: 'zhTW' });
  }
  for (const prov of BUILTIN_MAP_PROVIDERS) {
    checkedStrings++;
    checkString(prov.name, `mapProvider.${prov.id}.name`, findings);
    if (prov.description) { checkedStrings++; checkString(prov.description, `mapProvider.${prov.id}.description`, findings); }
  }

  // 5. Audit Global Transmitter Facilities (DE / AT / Worldwide)
  for (const fac of GLOBAL_TRANSMITTER_FACILITIES) {
    checkedStrings += 2;
    checkString(fac.originalName, `globalFacility.${fac.id}.originalName`, findings);
    checkString(fac.englishName, `globalFacility.${fac.id}.englishName`, findings);
    if (fac.localizedNames?.ko) {
      checkedStrings++;
      checkString(fac.localizedNames.ko, `globalFacility.${fac.id}.ko`, findings);
    }
    if (fac.localizedNames?.en) {
      checkedStrings++;
      checkString(fac.localizedNames.en, `globalFacility.${fac.id}.en`, findings);
    }
    if (fac.localizedNames?.ja) {
      checkedStrings++;
      checkString(fac.localizedNames.ja, `globalFacility.${fac.id}.ja`, findings);
    }
    if (fac.localizedNames?.zhCN) {
      checkedStrings++;
      checkString(fac.localizedNames.zhCN, `globalFacility.${fac.id}.zhCN`, findings, { checkScript: 'zhCN' });
    }
    if (fac.localizedNames?.zhTW) {
      checkedStrings++;
      checkString(fac.localizedNames.zhTW, `globalFacility.${fac.id}.zhTW`, findings, { checkScript: 'zhTW' });
    }
    if (fac.address) {
      checkedStrings++;
      checkString(fac.address, `globalFacility.${fac.id}.address`, findings);
    }
    if (fac.locality) {
      checkedStrings++;
      checkString(fac.locality, `globalFacility.${fac.id}.locality`, findings);
    }
    if (fac.details.structureType) {
      checkedStrings++;
      checkString(fac.details.structureType, `globalFacility.${fac.id}.structureType`, findings);
    }
    if (fac.details.antennaType) {
      checkedStrings++;
      checkString(fac.details.antennaType, `globalFacility.${fac.id}.antennaType`, findings);
    }
    if (fac.details.operator) {
      checkedStrings++;
      checkString(fac.details.operator, `globalFacility.${fac.id}.operator`, findings);
    }
    if (fac.details.owner) {
      checkedStrings++;
      checkString(fac.details.owner, `globalFacility.${fac.id}.owner`, findings);
    }
    if (fac.details.facilityDescription) {
      checkedStrings++;
      checkString(fac.details.facilityDescription, `globalFacility.${fac.id}.description`, findings);
    }
    if (fac.frequencies) {
      for (const fq of fac.frequencies) {
        checkedStrings++;
        checkString(fq.stationName, `globalFacility.${fac.id}.freq.${fq.id}.stationName`, findings);
      }
    }
  }

  // 6. Audit Supplemental Verified Frequencies (KR Low-Power, JP, Shortwave)
  for (const [txId, list] of Object.entries(SUPPLEMENTAL_FREQUENCIES_BY_ID)) {
    for (const fq of list) {
      checkedStrings++;
      checkString(fq.stationName, `supplementalFreq.${txId}.${fq.id}.stationName`, findings);
      if (fq.stationOriginalName) {
        checkedStrings++;
        checkString(fq.stationOriginalName, `supplementalFreq.${txId}.${fq.id}.originalName`, findings);
      }
    }
  }

  // 7. Audit Independent DPRK Cultural Korean (KP) Orthography & Completeness
  const KP_SK_LEAK_RE = /되었습니다|됐습니다|데이터베이스|오류|업데이트|프로그램|다운로드|업로드|클립보드|레이더|홈페이지|괴뢰|앞잡이|하세요/;
  const kpKeys = Object.keys(KP_FULL) as Array<keyof typeof enDict>;
  for (const key of enKeys) {
    const val = KP_FULL[key];
    checkedStrings++;
    if (!val || typeof val !== 'string' || val.trim() === '') {
      findings.push({
        severity: 'error',
        category: 'missing_translation',
        location: `kpCultural.${key}`,
        sample: '',
        message: `Missing independent KP translation for '${key}'`,
      });
      continue;
    }
    if (KP_SK_LEAK_RE.test(val)) {
      findings.push({
        severity: 'error',
        category: 'known_typo',
        location: `kpCultural.${key}`,
        sample: val.slice(0, 80),
        message: `Non-DPRK South Korean / meme phrasing detected in KP string '${key}'`,
      });
    }
  }
  if (kpKeys.length < enKeys.length) {
    findings.push({
      severity: 'error',
      category: 'missing_translation',
      location: 'kpCultural',
      sample: `${kpKeys.length}/${enKeys.length}`,
      message: 'KP_FULL does not independently cover all TranslationDict keys',
    });
  }
  for (const sec of KP_OFFICIAL_GUIDE_SECTIONS) {
    checkedStrings += 2;
    checkString(sec.title, `kpGuide.${sec.id}.title`, findings);
    checkString(sec.body, `kpGuide.${sec.id}.body`, findings);
    if (KP_SK_LEAK_RE.test(`${sec.title} ${sec.body}`)) {
      findings.push({
        severity: 'error',
        category: 'known_typo',
        location: `kpGuide.${sec.id}`,
        sample: sec.body.slice(0, 80),
        message: `Non-DPRK phrasing detected in KP guide section '${sec.id}'`,
      });
    }
  }

  // 8. Audit Multilingual Address Gazetteer (626 toponyms) & All 980 Localized Station Addresses (6 Locales)
  const gazetteerGroups: Array<[string, Record<string, { ko?: string; kp?: string; en?: string; ja?: string; zhCN?: string; zhTW?: string }>]> = [
    ['krSigungu', KR_SIGUNGU_TOPONYMS],
    ['jpCity', JP_CITY_TOPONYMS],
    ['ruCity', RU_CITY_TOPONYMS],
    ['globalAdmin', GLOBAL_ADMIN_TOPONYMS],
  ];
  for (const [groupName, table] of gazetteerGroups) {
    for (const [key, entry] of Object.entries(table)) {
      if (entry.ko) { checkedStrings++; checkString(entry.ko, `addrGaz.${groupName}.${key}.ko`, findings); }
      if (entry.kp) { checkedStrings++; checkString(entry.kp, `addrGaz.${groupName}.${key}.kp`, findings); }
      if (entry.en) { checkedStrings++; checkString(entry.en, `addrGaz.${groupName}.${key}.en`, findings); }
      if (entry.ja) { checkedStrings++; checkString(entry.ja, `addrGaz.${groupName}.${key}.ja`, findings); }
      if (entry.zhCN) { checkedStrings++; checkString(entry.zhCN, `addrGaz.${groupName}.${key}.zhCN`, findings, { checkScript: 'zhCN' }); }
      if (entry.zhTW) { checkedStrings++; checkString(entry.zhTW, `addrGaz.${groupName}.${key}.zhTW`, findings, { checkScript: 'zhTW' }); }
    }
  }

  const allStations = buildStationCatalog([]);
  const auditLangs: Array<{ code: string; script?: 'zhCN' | 'zhTW' }> = [
    { code: 'KR' },
    { code: 'KP' },
    { code: 'EN' },
    { code: 'JP' },
    { code: 'CN', script: 'zhCN' },
    { code: 'TW', script: 'zhTW' },
  ];
  for (const st of allStations) {
    for (const l of auditLangs) {
      const resolved = resolveLocalizedAddress(st, l.code);
      if (resolved.displayAddress) {
        checkedStrings++;
        // Check pure localized address; skip script check only on preserved verbatim Korean street tail in KR sites
        const scriptOpt =
          l.script && st.dataset !== 'kr' && st.dataset !== 'kr_low_power'
            ? { checkScript: l.script }
            : undefined;
        checkString(resolved.displayAddress, `addrResolved.${st.id}.${l.code}`, findings, scriptOpt);
      }
      if (resolved.displaySubRegion) {
        checkedStrings++;
        checkString(
          resolved.displaySubRegion,
          `addrSubRegion.${st.id}.${l.code}`,
          findings,
          l.script ? { checkScript: l.script } : undefined
        );
      }
    }
  }

  const errorCount = findings.filter((f) => f.severity === 'error').length;
  const warningCount = findings.filter((f) => f.severity === 'warning').length;
  return {
    ok: errorCount === 0,
    checkedStrings,
    errorCount,
    warningCount,
    findings,
  };
}
