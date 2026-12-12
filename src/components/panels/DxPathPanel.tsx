import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpDown,
  BookmarkPlus,
  Camera,
  ChevronDown,
  Compass,
  Copy,
  Database,
  Download,
  Loader2,
  Locate,
  MapPin,
  Maximize2,
  Search,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import type {
  CalculationResult,
  Coordinates,
  DistanceUnit,
  MapClickMode,
  StationRecord,
} from '@/src/types';
import type { TranslationDict } from '@/src/i18n';
import {
  getMultilingualSearchTokens,
  resolveStationDisplay,
} from '@/src/i18n/multilingualNames';
import {
  getLocalizedAddressSearchTokens,
  resolveLocalizedAddress,
} from '@/src/i18n/addressLocalization';
import {
  bearingToCompass,
  calculateBackBearing,
  calculateLongPath,
  calculateMidpoint,
  cn,
  formatCoords,
  formatDistanceValue,
  isValidCoordinates,
  latLngToMaidenhead,
  unitLabel,
} from '@/src/lib/utils';

interface DxPathPanelProps {
  p1: Coordinates | null;
  p2: Coordinates | null;
  p1Label?: string;
  p2Label?: string;
  onSetP1: (c: Coordinates | null, label?: string) => void;
  onSetP2: (c: Coordinates | null, label?: string) => void;
  onSwapPoints: () => void;
  onUseGpsForP1: () => void;
  isLocating: boolean;
  onSearchQuery: (query: string, target: 'p1' | 'p2') => Promise<void>;
  searchingTarget: 'p1' | 'p2' | null;
  clickMode: MapClickMode;
  onClickModeChange: (m: MapClickMode) => void;
  result: CalculationResult | null;
  distanceUnit: DistanceUnit;
  onChangeUnit: (u: DistanceUnit) => void;
  showLongPath: boolean;
  onToggleLongPath: () => void;
  history: CalculationResult[];
  onSelectHistory: (h: CalculationResult) => void;
  onDeleteHistoryItem: (id: string) => void;
  onClearHistory: () => void;
  onOpenSaveStation: () => void;
  onOpenLogDx: () => void;
  onExportPng: () => void;
  onExportGeoJson: () => void;
  onFitPath: () => void;
  onCopyText: (text: string) => void;
  catalog: StationRecord[];
  onFocusCoords: (c: Coordinates, zoom?: number) => void;
  lang: string;
  t: TranslationDict;
}

export const DxPathPanel: React.FC<DxPathPanelProps> = ({
  p1,
  p2,
  p1Label,
  p2Label,
  onSetP1,
  onSetP2,
  onSwapPoints,
  onUseGpsForP1,
  isLocating,
  onSearchQuery,
  searchingTarget,
  clickMode,
  onClickModeChange,
  result,
  distanceUnit,
  onChangeUnit,
  showLongPath,
  onToggleLongPath,
  history,
  onSelectHistory,
  onDeleteHistoryItem,
  onClearHistory,
  onOpenSaveStation,
  onOpenLogDx,
  onExportPng,
  onExportGeoJson,
  onFitPath,
  onCopyText,
  catalog,
  onFocusCoords,
  lang,
  t,
}) => {
  const [searchP1, setSearchP1] = useState('');
  const [searchP2, setSearchP2] = useState('');
  const [showDirectCoords, setShowDirectCoords] = useState(false);
  const [manualLat, setManualLat] = useState('');
  const [manualLng, setManualLng] = useState('');
  const [coordError, setCoordError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<'p1' | 'p2' | null>(null);

  const matchQuickStation = (raw: string) => {
    const q = raw.normalize('NFC').trim().toLowerCase().replace(/후국오카/g, '후쿠오카');
    if (q.length < 2) return [];
    return catalog
      .filter((s) => {
        const hay = `${s.name} ${s.originalName || ''} ${s.englishName || ''} ${getMultilingualSearchTokens(s)} ${getLocalizedAddressSearchTokens(s)}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 5);
  };

  const suggestionsP1 = useMemo(() => matchQuickStation(searchP1), [searchP1, catalog]);
  const suggestionsP2 = useMemo(() => matchQuickStation(searchP2), [searchP2, catalog]);

  const applyManualCoords = (target: 'p1' | 'p2') => {
    const lat = parseFloat(manualLat);
    const lng = parseFloat(manualLng);
    if (!isValidCoordinates(lat, lng)) {
      setCoordError(t.invalid_coords);
      return;
    }
    setCoordError(null);
    const coords = { lat, lng };
    if (target === 'p1') onSetP1(coords);
    else onSetP2(coords);
    onFocusCoords(coords, 12);
  };

  const backBearing = result
    ? result.backBearing ??
      calculateBackBearing(result.p1.lat, result.p1.lng, result.p2.lat, result.p2.lng)
    : null;
  const midpoint = result
    ? calculateMidpoint(result.p1.lat, result.p1.lng, result.p2.lat, result.p2.lng)
    : null;
  const longPath = result ? calculateLongPath(result.distanceKm, result.bearing) : null;

  return (
    <div className="space-y-5">
      {/* Map Click Behavior Selector */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            {t.click_mode}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1 bg-black/50 p-1 rounded-xl border border-white/5">
          {(
            [
              { id: 'auto', label: t.click_mode_auto },
              { id: 'set_p1', label: t.click_mode_p1 },
              { id: 'set_p2', label: t.click_mode_p2 },
              { id: 'inspect', label: t.click_mode_inspect },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              onClick={() => onClickModeChange(m.id)}
              className={cn(
                'py-1.5 px-1 rounded-lg text-[10px] font-bold transition-all truncate cursor-pointer',
                clickMode === m.id
                  ? 'bg-orange-500 text-white shadow'
                  : 'text-zinc-400 hover:text-zinc-200'
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Point A: Receiver */}
      <section className="space-y-2 relative">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-orange-400 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5" />
            {t.transmitter}
          </label>
          <div className="flex items-center gap-2">
            <button
              onClick={onUseGpsForP1}
              disabled={isLocating}
              className="text-[10px] font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer disabled:opacity-50"
            >
              {isLocating ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Locate className="w-3 h-3" />
              )}
              {t.use_gps}
            </button>
            {p1 && (
              <button
                onClick={() => onSetP1(null)}
                className="text-[10px] text-zinc-500 hover:text-red-400 font-semibold cursor-pointer"
              >
                {t.reset}
              </button>
            )}
          </div>
        </div>

        <div className="relative">
          <div className="bg-black/60 border border-white/10 focus-within:border-orange-500/60 rounded-xl flex items-center px-3 transition-colors">
            <input
              placeholder={t.search_placeholder}
              className="bg-transparent py-2.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none w-full"
              value={searchP1}
              onFocus={() => setFocusedField('p1')}
              onBlur={() => window.setTimeout(() => setFocusedField(null), 160)}
              onChange={(e) => setSearchP1(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onSearchQuery(searchP1, 'p1');
              }}
            />
            {searchP1 && (
              <button
                onClick={() => setSearchP1('')}
                className="text-zinc-600 hover:text-zinc-300 mr-1.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={() => onSearchQuery(searchP1, 'p1')}
              disabled={searchingTarget === 'p1'}
              className="text-zinc-400 hover:text-orange-400 transition-colors cursor-pointer"
              aria-label="Search Point A"
            >
              {searchingTarget === 'p1' ? (
                <Loader2 className="w-4 h-4 animate-spin text-orange-400" />
              ) : (
                <Search className="w-4 h-4" />
              )}
            </button>
          </div>

          {focusedField === 'p1' && suggestionsP1.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-[#141419] border border-white/15 rounded-xl shadow-2xl z-30 overflow-hidden">
              {suggestionsP1.map((st) => {
                const disp = resolveStationDisplay(st, lang);
                const addr = resolveLocalizedAddress(st, lang);
                const locHint = addr.displayAddress || addr.displayLocality || addr.displaySubRegion;
                return (
                  <button
                    key={st.id}
                    onMouseDown={() => {
                      onSetP1(st.location, disp.primaryName);
                      onFocusCoords(st.location, 12);
                      setSearchP1(disp.primaryName);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-orange-500/15 flex items-center justify-between gap-2 border-b border-white/5 last:border-b-0 cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-white truncate">{disp.primaryName}</div>
                      {locHint && (
                        <div className="text-[10px] text-zinc-500 truncate">{locHint}</div>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 shrink-0">{st.bandType}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between px-3 py-2 bg-orange-500/[0.06] border border-orange-500/20 rounded-xl gap-2">
          <div className="min-w-0">
            {p1Label && (
              <div className="text-[11px] font-bold text-white truncate">{p1Label}</div>
            )}
            <div className="text-[11px] font-mono text-orange-300 tabular-nums">
              {p1 ? `${formatCoords(p1.lat, p1.lng, 5)} · ${latLngToMaidenhead(p1.lat, p1.lng)}` : '---'}
            </div>
          </div>
          {p1 && (
            <button
              onClick={() => onCopyText(formatCoords(p1.lat, p1.lng, 6))}
              title={t.copy_coords}
              className="text-zinc-400 hover:text-white p-1 rounded cursor-pointer shrink-0"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </section>

      {/* Swap Button */}
      <div className="flex justify-center -my-2">
        <button
          onClick={onSwapPoints}
          disabled={!p1 && !p2}
          className="px-3 py-1 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 rounded-full text-[10px] font-bold text-zinc-300 flex items-center gap-1.5 transition-colors disabled:opacity-40 cursor-pointer"
        >
          <ArrowUpDown className="w-3 h-3 text-orange-400" />
          {t.swap_points}
        </button>
      </div>

      {/* Point B: Transmitter */}
      <section className="space-y-2 relative">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-emerald-400 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            {t.receiver}
          </label>
          {p2 && (
            <button
              onClick={() => onSetP2(null)}
              className="text-[10px] text-zinc-500 hover:text-red-400 font-semibold cursor-pointer"
            >
              {t.reset}
            </button>
          )}
        </div>

        <div className="relative">
          <div className="bg-black/60 border border-white/10 focus-within:border-emerald-500/60 rounded-xl flex items-center px-3 transition-colors">
            <input
              placeholder={t.search_placeholder}
              className="bg-transparent py-2.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none w-full"
              value={searchP2}
              onFocus={() => setFocusedField('p2')}
              onBlur={() => window.setTimeout(() => setFocusedField(null), 160)}
              onChange={(e) => setSearchP2(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onSearchQuery(searchP2, 'p2');
              }}
            />
            {searchP2 && (
              <button
                onClick={() => setSearchP2('')}
                className="text-zinc-600 hover:text-zinc-300 mr-1.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={() => onSearchQuery(searchP2, 'p2')}
              disabled={searchingTarget === 'p2'}
              className="text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
              aria-label="Search Point B"
            >
              {searchingTarget === 'p2' ? (
                <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
              ) : (
                <Search className="w-4 h-4" />
              )}
            </button>
          </div>

          {focusedField === 'p2' && suggestionsP2.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-[#141419] border border-white/15 rounded-xl shadow-2xl z-30 overflow-hidden">
              {suggestionsP2.map((st) => {
                const disp = resolveStationDisplay(st, lang);
                const addr = resolveLocalizedAddress(st, lang);
                const locHint = addr.displayAddress || addr.displayLocality || addr.displaySubRegion;
                return (
                  <button
                    key={st.id}
                    onMouseDown={() => {
                      onSetP2(st.location, disp.primaryName);
                      onFocusCoords(st.location, 12);
                      setSearchP2(disp.primaryName);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-emerald-500/15 flex items-center justify-between gap-2 border-b border-white/5 last:border-b-0 cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-white truncate">{disp.primaryName}</div>
                      {locHint && (
                        <div className="text-[10px] text-zinc-500 truncate">{locHint}</div>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 shrink-0">{st.bandType}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between px-3 py-2 bg-emerald-500/[0.06] border border-emerald-500/20 rounded-xl gap-2">
          <div className="min-w-0">
            {p2Label && (
              <div className="text-[11px] font-bold text-white truncate">{p2Label}</div>
            )}
            <div className="text-[11px] font-mono text-emerald-300 tabular-nums">
              {p2 ? `${formatCoords(p2.lat, p2.lng, 5)} · ${latLngToMaidenhead(p2.lat, p2.lng)}` : '---'}
            </div>
          </div>
          {p2 && (
            <button
              onClick={() => onCopyText(formatCoords(p2.lat, p2.lng, 6))}
              title={t.copy_coords}
              className="text-zinc-400 hover:text-white p-1 rounded cursor-pointer shrink-0"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </section>

      {/* Collapsible Direct Coordinate Input */}
      <div className="border border-white/8 rounded-xl overflow-hidden bg-white/[0.02]">
        <button
          onClick={() => setShowDirectCoords((v) => !v)}
          className="w-full px-3 py-2 flex items-center justify-between text-[11px] font-semibold text-zinc-400 hover:text-zinc-200 cursor-pointer"
        >
          <span>{t.direct_coords}</span>
          <ChevronDown
            className={cn('w-3.5 h-3.5 transition-transform', showDirectCoords && 'rotate-180')}
          />
        </button>
        {showDirectCoords && (
          <div className="p-3 pt-1 space-y-2 border-t border-white/5">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                step="any"
                placeholder={t.lat_placeholder}
                value={manualLat}
                onChange={(e) => setManualLat(e.target.value)}
                className="bg-black/70 border border-white/10 rounded-lg px-2.5 py-2 text-xs font-mono text-white focus:outline-none focus:border-orange-500/60"
              />
              <input
                type="number"
                step="any"
                placeholder={t.lng_placeholder}
                value={manualLng}
                onChange={(e) => setManualLng(e.target.value)}
                className="bg-black/70 border border-white/10 rounded-lg px-2.5 py-2 text-xs font-mono text-white focus:outline-none focus:border-orange-500/60"
              />
            </div>
            {coordError && <p className="text-[10px] text-red-400">{coordError}</p>}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => applyManualCoords('p1')}
                className="py-1.5 bg-orange-500/15 hover:bg-orange-500/25 border border-orange-500/30 text-orange-300 rounded-lg text-[10px] font-bold cursor-pointer"
              >
                {t.set_as_rx}
              </button>
              <button
                onClick={() => applyManualCoords('p2')}
                className="py-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 rounded-lg text-[10px] font-bold cursor-pointer"
              >
                {t.set_as_tx}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Geodesic Telemetry Results Card */}
      {result && backBearing !== null && midpoint && longPath && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-b from-orange-500/[0.08] to-black/50 border border-orange-500/25 rounded-2xl p-4 space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-orange-500/15 text-orange-300 border border-orange-500/25">
              {t.theoretical_calc_badge}
            </span>
            <div className="flex items-center gap-0.5 bg-black/60 p-0.5 rounded-lg border border-white/10">
              {(['km', 'mi', 'nm'] as DistanceUnit[]).map((u) => (
                <button
                  key={u}
                  onClick={() => onChangeUnit(u)}
                  className={cn(
                    'px-1.5 py-0.5 text-[9px] font-mono font-bold rounded transition-colors cursor-pointer uppercase',
                    distanceUnit === u ? 'bg-orange-500 text-white' : 'text-zinc-500 hover:text-zinc-300'
                  )}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-black/40 border border-white/5 rounded-xl p-2.5">
              <p className="text-[10px] text-zinc-500 font-semibold">{t.distance}</p>
              <p className="text-xl font-black text-white font-mono tabular-nums mt-0.5">
                {formatDistanceValue(result.distanceKm, distanceUnit, 2)}
                <span className="text-[10px] ml-1 text-orange-400">{unitLabel(distanceUnit)}</span>
              </p>
            </div>

            <div className="bg-black/40 border border-white/5 rounded-xl p-2.5">
              <p className="text-[10px] text-zinc-500 font-semibold">{t.bearing}</p>
              <p className="text-xl font-black text-white font-mono tabular-nums mt-0.5">
                {result.bearing.toFixed(1)}°
                <span className="text-[10px] ml-1 text-emerald-400">
                  {bearingToCompass(result.bearing)}
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="px-2.5 py-1.5 bg-black/40 rounded-lg border border-white/5 flex items-center justify-between">
              <span className="text-zinc-500">{t.back_bearing}</span>
              <span className="font-mono font-bold text-zinc-200 tabular-nums">
                {backBearing.toFixed(1)}° {bearingToCompass(backBearing)}
              </span>
            </div>
            <div className="px-2.5 py-1.5 bg-black/40 rounded-lg border border-white/5 flex items-center justify-between">
              <span className="text-zinc-500">{t.midpoint}</span>
              <span className="font-mono font-bold text-amber-300">
                {latLngToMaidenhead(midpoint.lat, midpoint.lng)}
              </span>
            </div>
          </div>

          <button
            onClick={onToggleLongPath}
            className="w-full text-[10px] text-zinc-400 hover:text-zinc-200 flex items-center justify-between px-2 py-1 rounded-lg bg-white/[0.03] cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              <Compass className="w-3 h-3 text-amber-400" />
              {t.long_path}
            </span>
            <span className="font-mono tabular-nums text-zinc-300">
              {showLongPath
                ? `${formatDistanceValue(longPath.distanceKm, distanceUnit, 0)} ${unitLabel(distanceUnit)} · ${longPath.bearing.toFixed(1)}°`
                : '▸'}
            </span>
          </button>

          {/* Primary Actions */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={onOpenLogDx}
              className="py-2 px-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-orange-500/20 cursor-pointer"
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              {t.log_dx_btn}
            </button>
            <button
              onClick={onOpenSaveStation}
              className="py-2 px-3 bg-white/8 hover:bg-white/14 border border-white/10 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Database className="w-3.5 h-3.5 text-orange-400" />
              {t.save_db}
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            <button
              onClick={onFitPath}
              title={t.fit_path}
              className="py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] text-zinc-300 flex items-center justify-center gap-1 cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" />
            </button>
            <button
              onClick={onExportPng}
              title={t.export_png}
              className="py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] text-zinc-300 flex items-center justify-center gap-1 cursor-pointer"
            >
              <Camera className="w-3 h-3" />
            </button>
            <button
              onClick={onExportGeoJson}
              title={t.export_geojson}
              className="py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] text-zinc-300 flex items-center justify-center gap-1 cursor-pointer"
            >
              <Download className="w-3 h-3" />
            </button>
            <button
              onClick={() =>
                onCopyText(
                  `${formatDistanceValue(result.distanceKm, distanceUnit, 2)} ${unitLabel(distanceUnit)} | Az ${result.bearing.toFixed(1)}° (${bearingToCompass(result.bearing)}) | Back ${backBearing.toFixed(1)}°`
                )
              }
              title={t.copy_coords}
              className="py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] text-zinc-300 flex items-center justify-center gap-1 cursor-pointer"
            >
              <Copy className="w-3 h-3" />
            </button>
          </div>
        </motion.div>
      )}

      {/* Recent Calculation History */}
      {history.length > 0 && (
        <section className="space-y-2.5 pt-3 border-t border-white/8">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              {t.recent_history} ({history.length})
            </span>
            <button
              onClick={onClearHistory}
              className="text-[10px] text-zinc-500 hover:text-red-400 font-semibold cursor-pointer"
            >
              {t.clear_all}
            </button>
          </div>
          <div className="space-y-1.5">
            {history.slice(0, 12).map((h) => (
              <div
                key={h.id}
                onClick={() => onSelectHistory(h)}
                className="p-2.5 bg-white/[0.03] hover:bg-white/[0.06] border border-white/6 hover:border-orange-500/30 rounded-xl flex items-center justify-between gap-2 transition-all cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white font-mono tabular-nums">
                      {formatDistanceValue(h.distanceKm, distanceUnit, 2)} {unitLabel(distanceUnit)}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400">
                      {h.bearing.toFixed(1)}° {bearingToCompass(h.bearing)}
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-500 truncate mt-0.5">
                    {h.p1Label || latLngToMaidenhead(h.p1.lat, h.p1.lng)} →{' '}
                    {h.p2Label || latLngToMaidenhead(h.p2.lat, h.p2.lng)}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteHistoryItem(h.id);
                  }}
                  aria-label="Delete history item"
                  className="opacity-0 group-hover:opacity-100 p-1 text-zinc-600 hover:text-red-400 transition-opacity cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
