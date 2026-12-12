import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Info,
  Plus,
  Search,
  Star,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import type {
  Coordinates,
  DistanceUnit,
  StationDataset,
  StationRecord,
} from '@/src/types';
import type { TranslationDict } from '@/src/i18n';
import {
  getLocalizedRegionName,
  resolveStationDisplay,
} from '@/src/i18n/multilingualNames';
import { resolveLocalizedAddress } from '@/src/i18n/addressLocalization';
import {
  calculateDistance,
  cn,
  formatDistanceValue,
  unitLabel,
} from '@/src/lib/utils';
import { filterStations, getDatasetColor } from '@/src/services/stationCatalog';

interface StationsPanelProps {
  catalog: StationRecord[];
  favoritesSet: Set<string>;
  onToggleFavorite: (stationId: string) => void;
  onSelectStationAsTx: (station: StationRecord) => void;
  onInspectStation: (station: StationRecord) => void;
  onAddPersonalStation: () => void;
  onDeletePersonalStation: (rawId: string) => void;
  referencePoint: Coordinates | null;
  distanceUnit: DistanceUnit;
  lang: string;
  t: TranslationDict;
}

type DatasetTab = 'all' | 'favorites' | StationDataset;

export const StationsPanel: React.FC<StationsPanelProps> = ({
  catalog,
  favoritesSet,
  onToggleFavorite,
  onSelectStationAsTx,
  onInspectStation,
  onAddPersonalStation,
  onDeletePersonalStation,
  referencePoint,
  distanceUnit,
  lang,
  t,
}) => {
  const [activeTab, setActiveTab] = useState<DatasetTab>('kr');
  const [searchText, setSearchText] = useState('');
  const [bandFilter, setBandFilter] = useState('all');
  const [sortByNearest, setSortByNearest] = useState(false);

  // Accordion states for classic regional navigation
  const [openKrRegion, setOpenKrRegion] = useState<string | null>('수도권');
  const [openLowPowerSub, setOpenLowPowerSub] = useState<string | null>('Seoul, Gyeonggi & Gangwon');
  const [openJpRegion, setOpenJpRegion] = useState<string | null>('Hokkaido');
  const [openRuRegion, setOpenRuRegion] = useState<string | null>('프리모리예 지방(연해주)');
  const [openGlobalRegion, setOpenGlobalRegion] = useState<string | null>('Germany (DE)');
  const [openSwCategory, setOpenSwCategory] = useState<string | null>('domestic');

  const counts = useMemo(
    () => ({
      all: catalog.length,
      favorites: catalog.filter((s) => favoritesSet.has(s.id)).length,
      personal: catalog.filter((s) => s.dataset === 'personal').length,
      kr: catalog.filter((s) => s.dataset === 'kr').length,
      kr_low_power: catalog.filter((s) => s.dataset === 'kr_low_power').length,
      jp: catalog.filter((s) => s.dataset === 'jp').length,
      ru: catalog.filter((s) => s.dataset === 'ru').length,
      global_facilities: catalog.filter((s) => s.dataset === 'global_facilities').length,
      shortwave: catalog.filter((s) => s.dataset === 'shortwave').length,
    }),
    [catalog, favoritesSet]
  );

  const availableBands = useMemo(() => {
    const scope =
      activeTab === 'all'
        ? catalog
        : activeTab === 'favorites'
          ? catalog.filter((s) => favoritesSet.has(s.id))
          : catalog.filter((s) => s.dataset === activeTab);
    return Array.from(new Set(scope.map((s) => s.bandType))).sort();
  }, [catalog, activeTab, favoritesSet]);

  const effectiveDatasetFilter = useMemo<DatasetTab>(() => {
    if (searchText.trim().length > 0 && activeTab !== 'favorites' && activeTab !== 'personal') {
      return 'all';
    }
    return activeTab;
  }, [searchText, activeTab]);

  const filtered = useMemo(
    () =>
      filterStations(catalog, {
        text: searchText,
        dataset: effectiveDatasetFilter,
        bandType: bandFilter,
        favoritesSet,
        sortByDistanceFrom: sortByNearest && referencePoint ? referencePoint : null,
      }),
    [catalog, searchText, effectiveDatasetFilter, bandFilter, favoritesSet, sortByNearest, referencePoint]
  );

  const tabs: { id: DatasetTab; label: string; count: number; color: string }[] = [
    { id: 'all', label: t.all_datasets, count: counts.all, color: 'text-zinc-200 bg-white/10' },
    { id: 'favorites', label: `★ ${t.favorites}`, count: counts.favorites, color: 'text-amber-300 bg-amber-500/15' },
    { id: 'personal', label: t.personal_db, count: counts.personal, color: 'text-orange-300 bg-orange-500/15' },
    { id: 'kr', label: t.kr_db, count: counts.kr, color: 'text-sky-300 bg-sky-500/15' },
    { id: 'kr_low_power', label: t.db_low_power, count: counts.kr_low_power, color: 'text-purple-300 bg-purple-500/15' },
    { id: 'jp', label: t.jp_db, count: counts.jp, color: 'text-rose-300 bg-rose-500/15' },
    { id: 'ru', label: t.ru_db, count: counts.ru, color: 'text-emerald-300 bg-emerald-500/15' },
    { id: 'global_facilities', label: t.global_facilities_db, count: counts.global_facilities, color: 'text-teal-300 bg-teal-500/15' },
    { id: 'shortwave', label: t.db_shortwave, count: counts.shortwave, color: 'text-amber-300 bg-amber-500/15' },
  ];

  const isFlatMode =
    searchText.trim().length > 0 ||
    bandFilter !== 'all' ||
    sortByNearest ||
    activeTab === 'all' ||
    activeTab === 'favorites' ||
    activeTab === 'personal';

  const renderStationCard = (st: StationRecord) => {
    const isFav = favoritesSet.has(st.id);
    const dsColor = getDatasetColor(st.dataset);
    const disp = resolveStationDisplay(st, lang);
    const addr = resolveLocalizedAddress(st, lang);
    const cardAddress = addr.displayAddress || addr.displayLocality;
    const dist = referencePoint
      ? calculateDistance(referencePoint.lat, referencePoint.lng, st.location.lat, st.location.lng)
      : null;

    return (
      <div
        key={st.id}
        onClick={() => onSelectStationAsTx(st)}
        className="p-2.5 bg-white/[0.03] hover:bg-white/[0.06] border border-white/6 hover:border-orange-500/35 rounded-xl transition-all cursor-pointer group"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: dsColor }}
              />
              <p className="text-xs font-bold text-white truncate">{disp.primaryName}</p>
            </div>
            {disp.secondaryName && (
              <p className="text-[10px] text-zinc-400 truncate mt-0.5">{disp.secondaryName}</p>
            )}
            <div className="flex flex-wrap items-center gap-1.5 mt-1">
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/6 text-zinc-300">
                {st.bandType}
              </span>
              {st.frequencies && st.frequencies.length > 0 && (
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-orange-500/15 text-orange-300">
                  {st.frequencies.length} {t.tx_channels}
                </span>
              )}
              {st.frequency && (
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300">
                  {st.frequency}
                </span>
              )}
              {st.power && (
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-300">
                  {st.power}
                </span>
              )}
              {st.facilityDetails?.structureHeightMeters && (
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-300 tabular-nums">
                  {st.facilityDetails.structureHeightMeters}m
                </span>
              )}
              {st.facilityDetails?.elevationMeters !== undefined && (
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 tabular-nums">
                  {st.facilityDetails.elevationMeters}m ASL
                </span>
              )}
              {dist !== null && (
                <span className="text-[9px] font-mono text-emerald-400 tabular-nums">
                  {formatDistanceValue(dist, distanceUnit, 1)} {unitLabel(distanceUnit)}
                </span>
              )}
            </div>
            {cardAddress && (
              <p className="text-[10px] text-zinc-500 truncate mt-1">
                {cardAddress}
              </p>
            )}
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(st.id);
              }}
              aria-label="Toggle favorite"
              className={cn(
                'p-1.5 rounded-lg transition-colors cursor-pointer',
                isFav ? 'text-amber-400' : 'text-zinc-600 hover:text-amber-300'
              )}
            >
              <Star className={cn('w-3.5 h-3.5', isFav && 'fill-amber-400')} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onInspectStation(st);
              }}
              aria-label="Inspect station"
              className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
            </button>
            {st.isUserStation && st.rawUserStationId && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeletePersonalStation(st.rawUserStationId!);
                }}
                aria-label="Delete station"
                className="p-1.5 rounded-lg text-zinc-600 hover:text-red-400 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const krRegionDefs = [
    { key: '수도권', label: t.reg_seoul },
    { key: '강원권', label: t.reg_gangwon },
    { key: '충청권', label: t.reg_chungcheong },
    { key: '전라권', label: t.reg_jeolla },
    { key: '경상권', label: t.reg_gyeongsang },
    { key: '제주권', label: t.reg_jeju },
  ];

  const lowPowerRegions = [
    'Seoul, Gyeonggi & Gangwon',
    'Chungcheong & Sejong',
    'Gyeongsang',
    'Jeolla & Jeju',
    'AFN/Military Relay',
  ];

  const jpRegions = ['Hokkaido', 'Tohoku', 'Kanto & Chubu', 'Kinki & Kyushu', 'Islands'];

  const ruRegions = useMemo(() => {
    const order = [
      '프리모리예 지방(연해주)',
      '하바롭스크 지방',
      '사할린주',
      '아무르주',
      '유대인 자치주',
      '자바이칼 지방',
      '중앙 연방관구 (모스크바 · 공식 RTRS)',
      '북서 연방관구 (상트페테르부르크 · 공식 RTRS)',
    ];
    const present = new Set(
      catalog.filter((s) => s.dataset === 'ru').map((s) => s.region)
    );
    return [
      ...order.filter((r) => present.has(r)),
      ...Array.from(present).filter((r) => !order.includes(r)),
    ];
  }, [catalog]);

  const globalFacilityRegions = useMemo(() => {
    const order = [
      'Germany (DE)',
      'Austria (AT)',
      'Europe (Other)',
      'Asia',
      'North America',
      'South America',
      'Oceania',
      'Africa',
    ];
    const present = new Set(
      catalog.filter((s) => s.dataset === 'global_facilities').map((s) => s.region)
    );
    return [
      ...order.filter((r) => present.has(r)),
      ...Array.from(present).filter((r) => !order.includes(r)),
    ];
  }, [catalog]);

  return (
    <div className="space-y-3.5">
      {/* Search & Add Personal CTA */}
      <div className="flex items-center gap-2">
        <div className="flex-1 bg-black/60 border border-white/10 focus-within:border-orange-500/60 rounded-xl flex items-center px-3 transition-colors">
          <Search className="w-3.5 h-3.5 text-zinc-500 mr-2 shrink-0" />
          <input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder={t.station_search_placeholder}
            className="bg-transparent py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none w-full"
          />
          {searchText && (
            <button
              onClick={() => setSearchText('')}
              className="text-zinc-500 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <button
          onClick={onAddPersonalStation}
          title={t.add_personal_station}
          className="px-2.5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-[11px] font-bold flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Dataset Pills */}
      <div className="flex flex-wrap gap-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setBandFilter('all');
            }}
            className={cn(
              'px-2 py-1 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer border',
              activeTab === tab.id
                ? `${tab.color} border-white/15`
                : 'bg-white/[0.03] border-transparent text-zinc-500 hover:text-zinc-300'
            )}
          >
            <span>{tab.label}</span>
            <span className="opacity-70 font-mono">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Band filter & Nearest Sort */}
      <div className="flex items-center gap-2">
        <select
          value={bandFilter}
          onChange={(e) => setBandFilter(e.target.value)}
          className="flex-1 bg-black/50 border border-white/10 rounded-lg px-2.5 py-1.5 text-[11px] text-zinc-300 focus:outline-none focus:border-orange-500/50"
        >
          <option value="all">
            {t.filter_band}: {t.all_filter}
          </option>
          {availableBands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <button
          onClick={() => setSortByNearest((v) => !v)}
          disabled={!referencePoint}
          title={!referencePoint ? t.transmitter : t.sort_nearest}
          className={cn(
            'px-2.5 py-1.5 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap',
            sortByNearest && referencePoint
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-black/50 border-white/10 text-zinc-400 hover:text-zinc-200'
          )}
        >
          {sortByNearest && referencePoint ? t.sort_nearest : t.sort_default}
        </button>
      </div>

      {/* Station Results / Accordions */}
      {filtered.length === 0 ? (
        <div className="py-10 text-center space-y-2 border border-dashed border-white/10 rounded-2xl">
          <p className="text-xs text-zinc-500">
            {activeTab === 'personal' ? t.no_personal_stations : t.no_stations_found}
          </p>
          {activeTab === 'personal' && (
            <button
              onClick={onAddPersonalStation}
              className="px-3 py-1.5 bg-orange-500/15 border border-orange-500/30 text-orange-300 rounded-lg text-[11px] font-bold cursor-pointer"
            >
              + {t.add_personal_station}
            </button>
          )}
        </div>
      ) : isFlatMode ? (
        <div className="space-y-1.5">{filtered.map(renderStationCard)}</div>
      ) : activeTab === 'kr' ? (
        <div className="space-y-2">
          {krRegionDefs.map((reg) => {
            const list = filtered.filter((s) => s.region === reg.key);
            const isOpen = openKrRegion === reg.key;
            return (
              <div key={reg.key} className="space-y-1.5">
                <button
                  onClick={() => setOpenKrRegion(isOpen ? null : reg.key)}
                  className="w-full px-3 py-2 bg-white/[0.04] hover:bg-white/[0.07] border border-white/6 rounded-xl flex items-center justify-between cursor-pointer"
                >
                  <span className="text-xs font-bold text-zinc-200">
                    {reg.label}{' '}
                    <span className="text-[10px] font-mono text-zinc-500">({list.length})</span>
                  </span>
                  <Plus
                    className={cn(
                      'w-3.5 h-3.5 text-zinc-500 transition-transform',
                      isOpen && 'rotate-45 text-sky-400'
                    )}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-1.5 space-y-1.5"
                    >
                      {list.map(renderStationCard)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      ) : activeTab === 'kr_low_power' ? (
        <div className="space-y-2">
          {lowPowerRegions.map((sub) => {
            const list = filtered.filter((s) => s.region === sub);
            const isOpen = openLowPowerSub === sub;
            return (
              <div key={sub} className="space-y-1.5">
                <button
                  onClick={() => setOpenLowPowerSub(isOpen ? null : sub)}
                  className="w-full px-3 py-2 bg-purple-500/[0.08] hover:bg-purple-500/[0.14] border border-purple-500/20 rounded-xl flex items-center justify-between cursor-pointer"
                >
                  <span className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                    <Zap className="w-3 h-3 shrink-0" />
                    <span className="truncate">{getLocalizedRegionName(sub, lang)}</span>{' '}
                    <span className="text-[10px] font-mono opacity-70">({list.length})</span>
                  </span>
                  <Plus
                    className={cn(
                      'w-3.5 h-3.5 text-purple-400 transition-transform',
                      isOpen && 'rotate-45'
                    )}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-1.5 space-y-1.5"
                    >
                      {list.map(renderStationCard)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      ) : activeTab === 'jp' ? (
        <div className="space-y-2">
          {jpRegions.map((reg) => {
            const list = filtered.filter((s) => s.region === reg);
            const isOpen = openJpRegion === reg;
            return (
              <div key={reg} className="space-y-1.5">
                <button
                  onClick={() => setOpenJpRegion(isOpen ? null : reg)}
                  className="w-full px-3 py-2 bg-white/[0.04] hover:bg-white/[0.07] border border-white/6 rounded-xl flex items-center justify-between cursor-pointer"
                >
                  <span className="text-xs font-bold text-zinc-200">
                    {getLocalizedRegionName(reg, lang)}{' '}
                    <span className="text-[10px] font-mono text-zinc-500">({list.length})</span>
                  </span>
                  <Plus
                    className={cn(
                      'w-3.5 h-3.5 text-zinc-500 transition-transform',
                      isOpen && 'rotate-45 text-rose-400'
                    )}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-1.5 space-y-1.5"
                    >
                      {list.map(renderStationCard)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      ) : activeTab === 'ru' ? (
        <div className="space-y-2">
          {ruRegions.map((reg) => {
            const list = filtered.filter((s) => s.region === reg);
            const isOpen = openRuRegion === reg;
            return (
              <div key={reg} className="space-y-1.5">
                <button
                  onClick={() => setOpenRuRegion(isOpen ? null : reg)}
                  className="w-full px-3 py-2 bg-emerald-500/[0.08] hover:bg-emerald-500/[0.14] border border-emerald-500/20 rounded-xl flex items-center justify-between cursor-pointer"
                >
                  <span className="text-xs font-bold text-emerald-300 text-left">
                    {getLocalizedRegionName(reg, lang)}{' '}
                    <span className="text-[10px] font-mono opacity-75">({list.length})</span>
                  </span>
                  <Plus
                    className={cn(
                      'w-3.5 h-3.5 text-emerald-400 transition-transform shrink-0',
                      isOpen && 'rotate-45'
                    )}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-1.5 space-y-1.5"
                    >
                      {list.map(renderStationCard)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      ) : activeTab === 'global_facilities' ? (
        <div className="space-y-2">
          {globalFacilityRegions.map((reg) => {
            const list = filtered.filter((s) => s.region === reg);
            const isOpen = openGlobalRegion === reg;
            return (
              <div key={reg} className="space-y-1.5">
                <button
                  onClick={() => setOpenGlobalRegion(isOpen ? null : reg)}
                  className="w-full px-3 py-2 bg-teal-500/[0.08] hover:bg-teal-500/[0.14] border border-teal-500/20 rounded-xl flex items-center justify-between cursor-pointer"
                >
                  <span className="text-xs font-bold text-teal-300 text-left">
                    {getLocalizedRegionName(reg, lang)}{' '}
                    <span className="text-[10px] font-mono opacity-75">({list.length})</span>
                  </span>
                  <Plus
                    className={cn(
                      'w-3.5 h-3.5 text-teal-400 transition-transform shrink-0',
                      isOpen && 'rotate-45'
                    )}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-1.5 space-y-1.5"
                    >
                      {list.map(renderStationCard)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      ) : (
        /* Shortwave Domestic + Overseas Grouped by Country */
        <div className="space-y-2">
          {(
            [
              { key: 'domestic', label: t.domestic_sw },
              { key: 'overseas', label: t.overseas_sw },
            ] as const
          ).map((cat) => {
            const list = filtered.filter((s) => s.category === cat.key);
            const isOpen = openSwCategory === cat.key;
            return (
              <div key={cat.key} className="space-y-1.5">
                <button
                  onClick={() => setOpenSwCategory(isOpen ? null : cat.key)}
                  className="w-full px-3 py-2 bg-amber-500/[0.08] hover:bg-amber-500/[0.14] border border-amber-500/20 rounded-xl flex items-center justify-between cursor-pointer"
                >
                  <span className="text-xs font-bold text-amber-300">
                    {cat.label}{' '}
                    <span className="text-[10px] font-mono opacity-75">({list.length})</span>
                  </span>
                  <Plus
                    className={cn(
                      'w-3.5 h-3.5 text-amber-400 transition-transform',
                      isOpen && 'rotate-45'
                    )}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-1.5 space-y-1.5"
                    >
                      {list.map(renderStationCard)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
