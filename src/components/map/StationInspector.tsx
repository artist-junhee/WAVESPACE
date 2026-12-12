import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  BookmarkPlus,
  Building2,
  Copy,
  Edit3,
  ExternalLink,
  Globe,
  Info,
  MapPin,
  Mountain,
  Radio,
  RadioTower,
  ShieldCheck,
  Star,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import type { Coordinates, DistanceUnit, StationRecord } from '@/src/types';
import { formatFrequencyKhz, type RadioFrequency } from '@/src/radio/stationTypes';
import type { TranslationDict } from '@/src/i18n';
import { resolveStationDisplay } from '@/src/i18n/multilingualNames';
import { resolveLocalizedAddress } from '@/src/i18n/addressLocalization';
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
  onLogDx: (station: StationRecord, freq?: RadioFrequency) => void;
  onEditUserStation?: (station: StationRecord) => void;
  onDeleteUserStation?: (rawId: string) => void;
  onCopyCoords: (coords: Coordinates) => void;
  referencePoint: Coordinates | null;
  distanceUnit: DistanceUnit;
  lang: string;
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
  lang,
  t,
  isMobile,
}) => {
  const [freqBandTab, setFreqBandTab] = useState<'ALL' | 'FM' | 'AM' | 'LW' | 'SW'>('ALL');
  const [photoBroken, setPhotoBroken] = useState(false);
  useEffect(() => {
    setPhotoBroken(false);
    setFreqBandTab('ALL');
  }, [station.id]);
  const datasetColor = getDatasetColor(station.dataset);
  const qth = latLngToMaidenhead(station.location.lat, station.location.lng);
  const disp = resolveStationDisplay(station, lang);
  const addr = resolveLocalizedAddress(station, lang);
  const fd = station.facilityDetails;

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

  const allFreqs = station.frequencies || [];
  const availableBandTabs = useMemo(() => {
    const present: Array<'FM' | 'AM' | 'LW' | 'SW'> = [];
    if (allFreqs.some((f) => f.band === 'FM')) present.push('FM');
    if (allFreqs.some((f) => f.band === 'AM' || f.band === 'MW')) present.push('AM');
    if (allFreqs.some((f) => f.band === 'LW')) present.push('LW');
    if (allFreqs.some((f) => f.band === 'SW')) present.push('SW');
    return present;
  }, [allFreqs]);

  const shownFreqs = useMemo(() => {
    if (freqBandTab === 'FM') return allFreqs.filter((f) => f.band === 'FM');
    if (freqBandTab === 'AM') return allFreqs.filter((f) => f.band === 'AM' || f.band === 'MW');
    if (freqBandTab === 'LW') return allFreqs.filter((f) => f.band === 'LW');
    if (freqBandTab === 'SW') return allFreqs.filter((f) => f.band === 'SW');
    return allFreqs;
  }, [allFreqs, freqBandTab]);

  const accuracyBadge = (() => {
    switch (station.coordinateAccuracy) {
      case 'exact':
        return { label: t.accuracy_exact, cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' };
      case 'approximate':
        return { label: t.accuracy_approximate, cls: 'bg-sky-500/15 text-sky-300 border-sky-500/30' };
      case 'regional':
        return { label: t.accuracy_regional, cls: 'bg-amber-500/15 text-amber-300 border-amber-500/30' };
      case 'unknown':
        return { label: t.accuracy_unknown, cls: 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30' };
      default:
        return null;
    }
  })();

  const verificationBadge = (() => {
    switch (station.verificationStatus) {
      case 'verified':
        return { label: t.ver_verified, cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' };
      case 'partially-verified':
        return { label: t.ver_partial, cls: 'bg-sky-500/15 text-sky-300 border-sky-500/30' };
      case 'unverified':
        return { label: t.ver_unverified, cls: 'bg-amber-500/15 text-amber-300 border-amber-500/30' };
      default:
        return null;
    }
  })();

  const operatingStatusBadge = (() => {
    switch (fd?.operatingStatus) {
      case 'active':
        return { label: t.status_active, cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' };
      case 'inactive':
        return { label: t.status_inactive, cls: 'bg-amber-500/15 text-amber-300 border-amber-500/30' };
      case 'historical':
        return { label: t.status_historical, cls: 'bg-zinc-500/20 text-zinc-300 border-zinc-500/35' };
      case 'unknown':
        return { label: t.status_unknown, cls: 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30' };
      default:
        return null;
    }
  })();

  const formatFacilityTypeLabel = (ft?: string): string | undefined => {
    if (!ft) return undefined;
    return ft
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  };

  return (
    <motion.aside
      initial={isMobile ? { y: '100%' } : { x: 24, opacity: 0 }}
      animate={isMobile ? { y: 0 } : { x: 0, opacity: 1 }}
      exit={isMobile ? { y: '100%' } : { x: 24, opacity: 0 }}
      transition={{ type: 'spring', damping: 28, stiffness: 300 }}
      className={cn(
        'bg-[#111115]/96 backdrop-blur-2xl border border-white/12 shadow-2xl z-[980] flex flex-col overflow-hidden',
        isMobile
          ? 'fixed inset-x-0 bottom-16 max-h-[68vh] rounded-t-3xl border-b-0 z-[1010]'
          : 'absolute top-4 right-16 w-[360px] max-h-[calc(100%-6.5rem)] rounded-2xl'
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
              {disp.primaryName}
            </h3>
            {disp.secondaryName && (
              <p className="text-[11px] text-zinc-300 font-medium leading-snug mt-0.5 break-words">
                {disp.secondaryName}
              </p>
            )}
            {disp.englishName && (
              <p className="text-[10px] text-zinc-500 font-mono leading-snug break-words">
                {disp.englishName}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
              <span
                className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
                style={{ backgroundColor: `${datasetColor}22`, color: datasetColor }}
              >
                {station.bandType}
              </span>
              {allFreqs.length > 0 && (
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-orange-500/15 text-orange-300">
                  {allFreqs.length} {t.tx_channels}
                </span>
              )}
              <span className="text-[10px] text-zinc-400">{disp.localizedCountry}</span>
              {(() => {
                const subText =
                  addr.displaySubRegion && addr.displaySubRegion !== disp.localizedCountry
                    ? addr.displaySubRegion
                    : disp.localizedRegion !== disp.localizedCountry
                      ? disp.localizedRegion
                      : undefined;
                return subText ? (
                  <span className="text-[10px] text-zinc-500">· {subText}</span>
                ) : null;
              })()}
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

        {/* Verification & Coordinate Accuracy Metadata */}
        {(accuracyBadge || verificationBadge || operatingStatusBadge) && (
          <div className="flex flex-wrap items-center gap-1.5">
            {operatingStatusBadge && (
              <span
                className={cn(
                  'inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-semibold',
                  operatingStatusBadge.cls
                )}
              >
                <RadioTower className="w-3 h-3" />
                {operatingStatusBadge.label}
              </span>
            )}
            {verificationBadge && (
              <span
                className={cn(
                  'inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-semibold',
                  verificationBadge.cls
                )}
              >
                <ShieldCheck className="w-3 h-3" />
                {verificationBadge.label}
              </span>
            )}
            {accuracyBadge && (
              <span
                className={cn(
                  'inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-semibold',
                  accuracyBadge.cls
                )}
              >
                <MapPin className="w-3 h-3" />
                {accuracyBadge.label}
              </span>
            )}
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

        {(station.frequency || station.power) && allFreqs.length === 0 && (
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

        {addr.displayAddress && (
          <div className="p-2.5 bg-black/40 border border-white/5 rounded-xl space-y-1">
            <div className="text-[10px] text-zinc-500">{t.address_label}</div>
            <div className="text-zinc-200 leading-relaxed">{addr.displayAddress}</div>
            {addr.hasDistinctOriginal && addr.originalAddress && (
              <div className="text-[10px] text-zinc-500 leading-snug pt-1 border-t border-white/5 break-words">
                <span className="text-zinc-600">{t.original_address_label}: </span>
                <span>{addr.originalAddress}</span>
              </div>
            )}
          </div>
        )}

        {addr.displayLocality && addr.displayLocality !== addr.displayAddress && (
          <div className="p-2.5 bg-black/40 border border-white/5 rounded-xl">
            <div className="text-[10px] text-zinc-500">{t.tx_locality}</div>
            <div className="text-zinc-300 mt-0.5 leading-relaxed">
              {addr.displayLocality}
            </div>
          </div>
        )}

        {station.callsigns && station.callsigns.length > 0 && (
          <div className="p-2.5 bg-black/40 border border-white/5 rounded-xl">
            <div className="text-[10px] text-zinc-500 mb-1">{t.callsign_label}</div>
            <div className="flex flex-wrap gap-1">
              {station.callsigns.slice(0, 12).map((cs) => (
                <span
                  key={cs}
                  className="px-1.5 py-0.5 rounded bg-white/8 text-[10px] font-mono text-zinc-200"
                >
                  {cs}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Full Per-Transmitter Normalized Frequency Schedule (ALL datasets: KR / JP / RU / SW / Global) */}
        {allFreqs.length > 0 ? (
          <div className="bg-black/45 border border-white/8 rounded-xl overflow-hidden">
            <div className="px-2.5 py-2 border-b border-white/8 flex items-center justify-between gap-2 bg-white/[0.02]">
              <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">
                {t.tx_frequencies} ({allFreqs.length})
              </span>
              {availableBandTabs.length > 1 && (
                <div className="flex items-center gap-1">
                  {(['ALL', ...availableBandTabs] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setFreqBandTab(tab)}
                      className={cn(
                        'px-1.5 py-0.5 rounded text-[9px] font-mono font-bold cursor-pointer',
                        freqBandTab === tab
                          ? 'bg-orange-500 text-white'
                          : 'bg-white/6 text-zinc-400 hover:text-white'
                      )}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="divide-y divide-white/6 max-h-56 overflow-y-auto ws-scroll">
              {shownFreqs.map((f) => (
                <div
                  key={f.id}
                  className="px-2.5 py-2 hover:bg-white/[0.04] transition-colors flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={cn(
                          'text-[9px] font-mono font-bold px-1 py-0.2 rounded',
                          f.band === 'FM'
                            ? 'bg-purple-500/20 text-purple-300'
                            : f.band === 'SW'
                              ? 'bg-amber-500/20 text-amber-300'
                              : f.band === 'LW'
                                ? 'bg-cyan-500/20 text-cyan-300'
                                : 'bg-sky-500/20 text-sky-300'
                        )}
                      >
                        {f.band}
                      </span>
                      <span className="font-mono font-black text-amber-300 text-[11px] tabular-nums">
                        {formatFrequencyKhz(f.valueKhz, f.band)}
                      </span>
                      {f.powerDisplay && (
                        <span className="text-[9px] font-mono text-zinc-400">
                          {f.powerDisplay}
                        </span>
                      )}
                      {f.callsign && (
                        <span className="text-[9px] font-mono text-emerald-400/90">
                          {f.callsign}
                        </span>
                      )}
                      {f.status === 'historical' && (
                        <span className="text-[9px] font-medium px-1 py-0.2 rounded bg-zinc-700/60 text-zinc-300">
                          {t.freq_status_historical}
                        </span>
                      )}
                      {f.status === 'unknown' && (
                        <span className="text-[9px] font-medium px-1 py-0.2 rounded bg-amber-500/15 text-amber-300">
                          {t.status_unknown}
                        </span>
                      )}
                    </div>
                    {(() => {
                      const isKo = lang === 'KR' || lang === 'KP';
                      const primarySt = isKo
                        ? f.stationName
                        : f.stationOriginalName || f.stationName;
                      const secondarySt = isKo
                        ? f.stationOriginalName && f.stationOriginalName !== f.stationName
                          ? f.stationOriginalName
                          : undefined
                        : f.stationOriginalName &&
                            f.stationName !== f.stationOriginalName &&
                            !/[가-힣]/.test(f.stationName)
                          ? f.stationName
                          : undefined;
                      return (
                        <>
                          <div className="text-[11px] text-zinc-100 font-medium truncate mt-0.5">
                            {primarySt}
                          </div>
                          {secondarySt && (
                            <div className="text-[10px] text-zinc-500 truncate">{secondarySt}</div>
                          )}
                        </>
                      );
                    })()}
                  </div>

                  <button
                    onClick={() => onLogDx(station, f)}
                    title={`${t.log_dx_btn}: ${formatFrequencyKhz(f.valueKhz, f.band)}`}
                    className="px-2 py-1 rounded-lg bg-orange-500/15 hover:bg-orange-500/30 border border-orange-500/30 text-orange-300 text-[10px] font-bold shrink-0 cursor-pointer"
                  >
                    {t.log_this_freq}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : !station.frequency && !station.isUserStation ? (
          <div className="px-2.5 py-2 bg-black/35 border border-white/8 rounded-xl flex items-center justify-between gap-2 text-[11px]">
            <span className="text-zinc-400">{t.tx_frequencies}</span>
            <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 text-[10px] font-medium">
              {t.freq_unverified_notice}
            </span>
          </div>
        ) : null}

        {station.description && (
          <div className="p-2.5 bg-black/40 border border-white/5 rounded-xl">
            <div className="text-[10px] text-zinc-500">{t.notes_label}</div>
            <div className="text-zinc-300 mt-0.5 leading-relaxed whitespace-pre-wrap">
              {station.description}
            </div>
          </div>
        )}

        {/* Optional Global Transmitter Facility Engineering Details (ONLY populated attributes) */}
        {fd && (
          <div className="bg-black/45 border border-teal-500/20 rounded-xl overflow-hidden space-y-2.5 p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-teal-300 uppercase tracking-wider">
              <RadioTower className="w-3.5 h-3.5 shrink-0" />
              <span>{t.facility_details_title}</span>
            </div>

            {fd.imageUrls && fd.imageUrls.length > 0 && !photoBroken && (
              <div className="rounded-lg overflow-hidden border border-white/10 bg-black/60">
                <img
                  src={fd.imageUrls[0]}
                  alt={disp.primaryName}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoBroken(true)}
                  className="w-full h-36 object-cover"
                />
              </div>
            )}

            {(fd.structureHeightMeters !== undefined ||
              fd.antennaHeightMeters !== undefined ||
              fd.elevationMeters !== undefined) && (
              <div className="grid grid-cols-2 gap-2">
                {fd.structureHeightMeters !== undefined && (
                  <div className="p-2 bg-black/40 border border-white/5 rounded-lg">
                    <div className="text-[10px] text-zinc-500 flex items-center gap-1">
                      <RadioTower className="w-3 h-3 text-teal-400" />
                      <span>{t.tower_height_label}</span>
                    </div>
                    <div className="font-mono font-bold text-teal-300 mt-0.5 tabular-nums">
                      {fd.structureHeightMeters.toLocaleString()} m
                    </div>
                  </div>
                )}
                {fd.antennaHeightMeters !== undefined && (
                  <div className="p-2 bg-black/40 border border-white/5 rounded-lg">
                    <div className="text-[10px] text-zinc-500">{t.antenna_height_label}</div>
                    <div className="font-mono font-bold text-cyan-300 mt-0.5 tabular-nums">
                      {fd.antennaHeightMeters.toLocaleString()} m
                    </div>
                  </div>
                )}
                {fd.elevationMeters !== undefined && (
                  <div className="p-2 bg-black/40 border border-white/5 rounded-lg">
                    <div className="text-[10px] text-zinc-500 flex items-center gap-1">
                      <Mountain className="w-3 h-3 text-sky-400" />
                      <span>{t.elevation_label}</span>
                    </div>
                    <div className="font-mono font-bold text-sky-300 mt-0.5 tabular-nums">
                      {fd.elevationMeters.toLocaleString()} m ASL
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="space-y-1.5 text-[11px]">
              {fd.facilityType && (
                <div className="flex items-start justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">{t.facility_type_label}</span>
                  <span className="text-zinc-200 font-medium text-right">
                    {formatFacilityTypeLabel(fd.facilityType)}
                  </span>
                </div>
              )}
              {fd.structureType && (
                <div className="flex items-start justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">{t.structure_type_label}</span>
                  <span className="text-zinc-200 text-right break-words">{fd.structureType}</span>
                </div>
              )}
              {fd.antennaType && (
                <div className="flex items-start justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">{t.antenna_type_label}</span>
                  <span className="text-zinc-200 text-right break-words">{fd.antennaType}</span>
                </div>
              )}
              {fd.operator && (
                <div className="flex items-start justify-between gap-2">
                  <span className="text-zinc-500 shrink-0 flex items-center gap-1">
                    <Building2 className="w-3 h-3" />
                    {t.operator_label}
                  </span>
                  <span className="text-zinc-200 text-right break-words">{fd.operator}</span>
                </div>
              )}
              {fd.owner && fd.owner !== fd.operator && (
                <div className="flex items-start justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">{t.owner_label}</span>
                  <span className="text-zinc-200 text-right break-words">{fd.owner}</span>
                </div>
              )}
              {fd.yearBuilt && (
                <div className="flex items-start justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">{t.year_built_label}</span>
                  <span className="text-zinc-200 font-mono tabular-nums">{fd.yearBuilt}</span>
                </div>
              )}
              {fd.yearOperational && fd.yearOperational !== fd.yearBuilt && (
                <div className="flex items-start justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">{t.year_operational_label}</span>
                  <span className="text-zinc-200 font-mono tabular-nums">{fd.yearOperational}</span>
                </div>
              )}
              {fd.yearDecommissioned && (
                <div className="flex items-start justify-between gap-2">
                  <span className="text-zinc-500 shrink-0">{t.year_decommissioned_label}</span>
                  <span className="text-amber-300 font-mono tabular-nums">
                    {fd.yearDecommissioned}
                  </span>
                </div>
              )}
              {fd.formerNames && fd.formerNames.length > 0 && (
                <div className="pt-1 border-t border-white/6">
                  <div className="text-[10px] text-zinc-500">{t.former_names_label}</div>
                  <div className="text-zinc-300 text-[11px] mt-0.5 break-words">
                    {fd.formerNames.join(' · ')}
                  </div>
                </div>
              )}
            </div>

            {fd.facilityDescription && (
              <p className="text-[11px] text-zinc-300 leading-relaxed pt-1.5 border-t border-white/6">
                {fd.facilityDescription}
              </p>
            )}

            {fd.officialWebsite && (
              <a
                href={fd.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] text-teal-400 hover:text-teal-300 underline pt-0.5"
              >
                <Globe className="w-3 h-3" />
                {t.official_website_label}
              </a>
            )}
          </div>
        )}

        {station.hasCoLocatedPeers && (
          <div className="flex items-start gap-2 px-2.5 py-2 bg-sky-500/10 border border-sky-500/20 rounded-xl text-[11px] text-sky-300">
            <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>{t.co_located_notice}</span>
          </div>
        )}

        {/* Source Attribution & Clickable Reference Links */}
        <div className="p-2.5 bg-black/30 border border-white/5 rounded-xl space-y-1">
          <div className="flex items-center justify-between gap-2 text-[10px] text-zinc-500">
            <span>{t.source_label}</span>
            <span className="font-mono text-zinc-400 truncate">{station.sourceLabel}</span>
          </div>
          {station.coordinateSource && (
            <div className="text-[10px] text-zinc-500 font-mono truncate">
              Coord: {station.coordinateSource}
            </div>
          )}
          {station.sourceUrls && station.sourceUrls.some((u) => u.startsWith('http')) && (
            <div className="flex flex-wrap gap-2 pt-1">
              {station.sourceUrls
                .filter((u) => u.startsWith('http'))
                .map((url) => {
                  const label = url.includes('namu.wiki')
                    ? 'Namu Wiki'
                    : url.includes('rtrs.ru')
                      ? 'RTRS Official'
                      : url.includes('nist.gov')
                        ? 'NIST Official'
                        : url.includes('nrc.canada.ca')
                          ? 'NRC Canada'
                          : url.includes('kriss.re.kr')
                            ? 'KRISS Official'
                            : url.includes('weather.go.kr') || url.includes('law.go.kr')
                              ? 'KMA Official'
                              : url.includes('world.kbs.co.kr')
                                ? 'KBS World'
                                : url.includes('nhk.or.jp')
                                  ? 'NHK World'
                                  : url.includes('radionikkei.jp')
                                    ? 'Radio Nikkei'
                                    : url.includes('rti.org.tw')
                                      ? 'RTI Official'
                                      : url.includes('ofca.gov.hk')
                                        ? 'OFCA HK'
                                        : url.includes('wrmi.net')
                                          ? 'WRMI Official'
                                          : url.includes('grimeton.org')
                                            ? 'Grimeton SAQ'
                                            : url.includes('hfcc.org')
                                              ? 'HFCC'
                                              : url.includes('de.wikipedia.org')
                                                ? 'Wikipedia (DE)'
                                                : url.includes('en.wikipedia.org')
                                                  ? 'Wikipedia (EN)'
                                                  : url.includes('ja.wikipedia.org')
                                                    ? 'Wikipedia (JA)'
                                                    : url.includes('ko.wikipedia.org')
                                                      ? 'Wikipedia (KO)'
                                                      : url.includes('worldradiomap.com') || url.includes('radiomap.eu')
                                                        ? 'RadioMap'
                                                        : 'Reference';
                  return (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] text-sky-400 hover:text-sky-300 underline"
                    >
                      <ExternalLink className="w-3 h-3" />
                      {label}
                    </a>
                  );
                })}
            </div>
          )}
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
