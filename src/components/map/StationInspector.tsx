import React from 'react';
import { motion } from 'motion/react';
import {
  BookmarkPlus,
  Copy,
  Edit3,
  Info,
  MapPin,
  Radio,
  Star,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import type { Coordinates, DistanceUnit, StationRecord } from '@/src/types';
import type { TranslationDict } from '@/src/i18n';
import {
  bearingToCompass,
  calculateBearing,
  calculateDistance,
  cn,
  formatCoords,
  formatDistanceValue,
  latLngToMaidenhead,
  unitLabel,
} from '@/src/lib/utils';
import { getDatasetColor } from '@/src/services/stationCatalog';

interface StationInspectorProps {
  station: StationRecord;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
  onSetAsRx: (station: StationRecord) => void;
  onSetAsTx: (station: StationRecord) => void;
  onLogDx: (station: StationRecord) => void;
  onEditUserStation?: (station: StationRecord) => void;
  onDeleteUserStation?: (rawId: string) => void;
  onCopyCoords: (coords: Coordinates) => void;
  referencePoint: Coordinates | null;
  distanceUnit: DistanceUnit;
  t: TranslationDict;
  isMobile: boolean;
}

export const StationInspector: React.FC<StationInspectorProps> = ({
  station,
  isFavorite,
  onToggleFavorite,
  onClose,
  onSetAsRx,
  onSetAsTx,
  onLogDx,
  onEditUserStation,
  onDeleteUserStation,
  onCopyCoords,
  referencePoint,
  distanceUnit,
  t,
  isMobile,
}) => {
  const datasetColor = getDatasetColor(station.dataset);
  const qth = latLngToMaidenhead(station.location.lat, station.location.lng);

  const liveDistanceKm = referencePoint
    ? calculateDistance(
        referencePoint.lat,
        referencePoint.lng,
        station.location.lat,
        station.location.lng
      )
    : null;
  const liveBearing = referencePoint
    ? calculateBearing(
        referencePoint.lat,
        referencePoint.lng,
        station.location.lat,
        station.location.lng
      )
    : null;

  return (
    <motion.aside
      initial={isMobile ? { y: '100%' } : { x: 24, opacity: 0 }}
      animate={isMobile ? { y: 0 } : { x: 0, opacity: 1 }}
      exit={isMobile ? { y: '100%' } : { x: 24, opacity: 0 }}
      transition={{ type: 'spring', damping: 28, stiffness: 300 }}
      className={cn(
        'bg-[#111115]/96 backdrop-blur-2xl border border-white/12 shadow-2xl z-[980] flex flex-col overflow-hidden',
        isMobile
          ? 'fixed inset-x-0 bottom-16 max-h-[60vh] rounded-t-3xl border-b-0'
          : 'absolute top-4 right-16 w-80 max-h-[calc(100%-6.5rem)] rounded-2xl'
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-start justify-between gap-2">
        <div className="flex items-start gap-3 min-w-0">
          {station.logoUrl ? (
            <img
              src={station.logoUrl}
              alt={station.name}
              className="w-9 h-9 rounded-xl object-cover bg-black border border-white/10 shrink-0"
            />
          ) : (
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-white/10"
              style={{ backgroundColor: `${datasetColor}1f`, color: datasetColor }}
            >
              <Radio className="w-4 h-4" />
            </div>
          )}
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-white leading-snug break-words">
              {station.name}
            </h3>
            <div className="flex flex-wrap items-center gap-1.5 mt-1">
              <span
                className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
                style={{ backgroundColor: `${datasetColor}22`, color: datasetColor }}
              >
                {station.bandType}
              </span>
              <span className="text-[10px] text-zinc-400">{station.country}</span>
              <span className="text-[10px] text-zinc-500">· {station.region}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => onToggleFavorite(station.id)}
            title={t.favorites}
            aria-label={t.favorites}
            className={cn(
              'p-1.5 rounded-lg transition-colors cursor-pointer',
              isFavorite
                ? 'text-amber-400 bg-amber-500/15'
                : 'text-zinc-500 hover:text-amber-300 hover:bg-white/5'
            )}
          >
            <Star className={cn('w-4 h-4', isFavorite && 'fill-amber-400')} />
          </button>
          <button
            onClick={onClose}
            aria-label="Close inspector"
            className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Body — only verified fields shown (never fabricated) */}
      <div className="p-4 overflow-y-auto ws-scroll space-y-3 text-xs">
        {liveDistanceKm !== null && liveBearing !== null && (
          <div className="p-2.5 bg-orange-500/10 border border-orange-500/25 rounded-xl flex items-center justify-between">
            <div>
              <div className="text-[10px] text-orange-300/80 font-semibold">
                {t.distance} ({t.theoretical_calc_badge})
              </div>
              <div className="text-base font-black text-white tabular-nums font-mono">
                {formatDistanceValue(liveDistanceKm, distanceUnit, 2)}{' '}
                <span className="text-[11px] text-orange-400">{unitLabel(distanceUnit)}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-zinc-400">{t.bearing}</div>
              <div className="text-sm font-bold text-emerald-400 font-mono tabular-nums">
                {liveBearing.toFixed(1)}° {bearingToCompass(liveBearing)}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <div className="p-2.5 bg-black/40 border border-white/5 rounded-xl">
            <div className="text-[10px] text-zinc-500 uppercase">WGS-84</div>
            <div className="font-mono text-[11px] text-zinc-200 mt-0.5 tabular-nums">
              {formatCoords(station.location.lat, station.location.lng, 4)}
            </div>
          </div>
          <div className="p-2.5 bg-black/40 border border-white/5 rounded-xl">
            <div className="text-[10px] text-zinc-500 uppercase">{t.qth_grid}</div>
            <div className="font-mono text-[11px] font-bold text-orange-400 mt-0.5">{qth}</div>
          </div>
        </div>

        {(station.frequency || station.power) && (
          <div className="grid grid-cols-2 gap-2">
            {station.frequency && (
              <div className="p-2.5 bg-black/40 border border-white/5 rounded-xl">
                <div className="text-[10px] text-zinc-500">{t.frequency_label}</div>
                <div className="font-mono font-bold text-amber-300 mt-0.5">{station.frequency}</div>
              </div>
            )}
            {station.power && (
              <div className="p-2.5 bg-black/40 border border-white/5 rounded-xl">
                <div className="text-[10px] text-zinc-500">{t.power_label}</div>
                <div className="font-mono font-bold text-purple-300 mt-0.5">{station.power}</div>
              </div>
            )}
          </div>
        )}

        {station.address && (
          <div className="p-2.5 bg-black/40 border border-white/5 rounded-xl">
            <div className="text-[10px] text-zinc-500">{t.address_label}</div>
            <div className="text-zinc-200 mt-0.5 leading-relaxed">{station.address}</div>
          </div>
        )}

        {station.description && (
          <div className="p-2.5 bg-black/40 border border-white/5 rounded-xl">
            <div className="text-[10px] text-zinc-500">{t.notes_label}</div>
            <div className="text-zinc-300 mt-0.5 leading-relaxed whitespace-pre-wrap">
              {station.description}
            </div>
          </div>
        )}

        {station.hasCoLocatedPeers && (
          <div className="flex items-start gap-2 px-2.5 py-2 bg-sky-500/10 border border-sky-500/20 rounded-xl text-[11px] text-sky-300">
            <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>{t.co_located_notice}</span>
          </div>
        )}

        <div className="text-[10px] text-zinc-500 px-1 flex items-center justify-between gap-2">
          <span>{t.source_label}</span>
          <span className="font-mono text-zinc-400 truncate">{station.sourceLabel}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-3 border-t border-white/10 bg-black/30 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onSetAsTx(station)}
            className="py-2 px-2.5 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5" />
            {t.set_as_tx}
          </button>
          <button
            onClick={() => onSetAsRx(station)}
            className="py-2 px-2.5 bg-orange-500/15 hover:bg-orange-500/25 border border-orange-500/35 text-orange-300 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Target className="w-3.5 h-3.5" />
            {t.set_as_rx}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onLogDx(station)}
            className="flex-1 py-2 px-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <BookmarkPlus className="w-3.5 h-3.5" />
            {t.log_dx_btn}
          </button>
          <button
            onClick={() => onCopyCoords(station.location)}
            title={t.copy_coords}
            className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 rounded-xl transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          {station.isUserStation && station.rawUserStationId && onEditUserStation && (
            <button
              onClick={() => onEditUserStation(station)}
              title={t.edit_station}
              className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 text-sky-300 rounded-xl transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          )}
          {station.isUserStation && station.rawUserStationId && onDeleteUserStation && (
            <button
              onClick={() => onDeleteUserStation(station.rawUserStationId!)}
              title={t.dx_delete_confirm}
              className="p-2 bg-white/5 hover:bg-red-500/20 border border-white/10 text-red-400 rounded-xl transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  );
};
