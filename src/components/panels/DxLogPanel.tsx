import React, { useMemo, useState } from 'react';
import {
  Download,
  MapPin,
  Plus,
  Radio,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type { DistanceUnit, DxReceptionLog } from '@/src/types';
import type { TranslationDict } from '@/src/i18n';
import {
  bearingToCompass,
  formatDistanceValue,
  unitLabel,
} from '@/src/lib/utils';

interface DxLogPanelProps {
  logs: DxReceptionLog[];
  distanceUnit: DistanceUnit;
  onNewLog: () => void;
  onPlotLog: (log: DxReceptionLog) => void;
  onDeleteLog: (id: string) => void;
  onExportCsv: () => void;
  t: TranslationDict;
}

export const DxLogPanel: React.FC<DxLogPanelProps> = ({
  logs,
  distanceUnit,
  onNewLog,
  onPlotLog,
  onDeleteLog,
  onExportCsv,
  t,
}) => {
  const [query, setQuery] = useState('');
  const [modeFilter, setModeFilter] = useState('all');

  const stats = useMemo(() => {
    const maxDist = logs.reduce((acc, l) => Math.max(acc, l.distanceKm), 0);
    const uniqueStations = new Set(logs.map((l) => l.stationName.toLowerCase())).size;
    return { total: logs.length, maxDist, uniqueStations };
  }, [logs]);

  const modes = useMemo(
    () => Array.from(new Set(logs.map((l) => l.mode))).sort(),
    [logs]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return logs.filter((l) => {
      if (modeFilter !== 'all' && l.mode !== modeFilter) return false;
      if (!q) return true;
      return (
        l.stationName.toLowerCase().includes(q) ||
        l.frequency.toLowerCase().includes(q) ||
        (l.memo && l.memo.toLowerCase().includes(q)) ||
        (l.sinpo && l.sinpo.toLowerCase().includes(q))
      );
    });
  }, [logs, query, modeFilter]);

  return (
    <div className="space-y-4">
      {/* Analytics Summary Strip (strictly computed from logged receptions) */}
      <div className="grid grid-cols-3 gap-2">
        <div className="p-2.5 bg-white/[0.03] border border-white/8 rounded-xl text-center">
          <div className="text-[10px] text-zinc-500">{t.dx_log_total}</div>
          <div className="text-base font-black text-white font-mono tabular-nums mt-0.5">
            {stats.total}
          </div>
        </div>
        <div className="p-2.5 bg-white/[0.03] border border-white/8 rounded-xl text-center">
          <div className="text-[10px] text-zinc-500">{t.dx_log_max_dist}</div>
          <div className="text-base font-black text-orange-400 font-mono tabular-nums mt-0.5">
            {stats.maxDist > 0
              ? `${formatDistanceValue(stats.maxDist, distanceUnit, 0)}`
              : '—'}
            {stats.maxDist > 0 && (
              <span className="text-[9px] ml-0.5">{unitLabel(distanceUnit)}</span>
            )}
          </div>
        </div>
        <div className="p-2.5 bg-white/[0.03] border border-white/8 rounded-xl text-center">
          <div className="text-[10px] text-zinc-500">{t.dx_log_unique}</div>
          <div className="text-base font-black text-emerald-400 font-mono tabular-nums mt-0.5">
            {stats.uniqueStations}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={onNewLog}
          className="flex-1 py-2.5 px-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-orange-500/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {t.dx_log_new}
        </button>
        {logs.length > 0 && (
          <button
            onClick={onExportCsv}
            title={t.export_csv}
            className="py-2.5 px-3 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" />
            CSV
          </button>
        )}
      </div>

      {/* Search & Mode Filter */}
      {logs.length > 0 && (
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-black/60 border border-white/10 rounded-xl flex items-center px-2.5">
            <Search className="w-3.5 h-3.5 text-zinc-500 mr-1.5" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.station_search_placeholder}
              className="bg-transparent py-1.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none w-full"
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-zinc-500 hover:text-white cursor-pointer">
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
          {modes.length > 1 && (
            <select
              value={modeFilter}
              onChange={(e) => setModeFilter(e.target.value)}
              className="bg-black/60 border border-white/10 rounded-xl px-2 py-1.5 text-[11px] text-zinc-300"
            >
              <option value="all">{t.all_filter}</option>
              {modes.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* Logbook Entries */}
      {filtered.length === 0 ? (
        <div className="py-10 px-4 text-center border border-dashed border-white/10 rounded-2xl space-y-2">
          <Radio className="w-6 h-6 text-zinc-600 mx-auto" />
          <p className="text-xs text-zinc-500 leading-relaxed">{t.dx_log_empty}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((log) => (
            <div
              key={log.id}
              className="p-3 bg-white/[0.03] border border-white/8 hover:border-orange-500/30 rounded-xl space-y-2 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                      {t.measured_log_badge}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {new Date(log.receivedAt).toLocaleString()}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white mt-1 truncate">{log.stationName}</h4>
                </div>
                <button
                  onClick={() => onDeleteLog(log.id)}
                  className="p-1 text-zinc-600 hover:text-red-400 cursor-pointer shrink-0"
                  aria-label="Delete log"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                {log.frequency && (
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 font-bold">
                    {log.frequency}
                  </span>
                )}
                <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300">{log.mode}</span>
                {log.sinpo && (
                  <span className="px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-300">
                    SINPO {log.sinpo}
                  </span>
                )}
                {log.signalResult && (
                  <span className="px-1.5 py-0.5 rounded bg-white/8 text-zinc-300">
                    {log.signalResult}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono bg-black/40 px-2.5 py-1.5 rounded-lg">
                <span className="text-orange-300 font-bold tabular-nums">
                  {formatDistanceValue(log.distanceKm, distanceUnit, 1)} {unitLabel(distanceUnit)}
                </span>
                <span className="text-zinc-400 tabular-nums">
                  Az {log.bearing.toFixed(1)}° ({bearingToCompass(log.bearing)})
                </span>
              </div>

              {log.memo && (
                <p className="text-[11px] text-zinc-400 leading-relaxed whitespace-pre-wrap">
                  {log.memo}
                </p>
              )}

              <button
                onClick={() => onPlotLog(log)}
                className="w-full py-1.5 bg-white/5 hover:bg-orange-500/15 hover:text-orange-300 border border-white/8 rounded-lg text-[10px] font-bold text-zinc-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <MapPin className="w-3 h-3" />
                {t.dx_plot_map}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
