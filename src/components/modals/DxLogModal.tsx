import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import type { Coordinates, DistanceUnit, DxReceptionLog, StationRecord } from '@/src/types';
import { formatFrequencyKhz, type RadioFrequency } from '@/src/radio/stationTypes';
import type { TranslationDict } from '@/src/i18n';
import {
  bearingToCompass,
  calculateBackBearing,
  calculateBearing,
  calculateDistance,
  formatDistanceValue,
  isValidCoordinates,
  unitLabel,
} from '@/src/lib/utils';

interface DxLogModalProps {
  rxCoords: Coordinates | null;
  txCoords: Coordinates | null;
  rxLabel?: string;
  txLabel?: string;
  prefillStation?: StationRecord | null;
  prefillFrequency?: RadioFrequency | null;
  distanceUnit: DistanceUnit;
  onSave: (log: Omit<DxReceptionLog, 'id' | 'createdAt'>) => void;
  onClose: () => void;
  t: TranslationDict;
}

export const DxLogModal: React.FC<DxLogModalProps> = ({
  rxCoords,
  txCoords,
  rxLabel,
  txLabel,
  prefillStation,
  prefillFrequency,
  distanceUnit,
  onSave,
  onClose,
  t,
}) => {
  const defaultTx = prefillStation?.location || txCoords;
  const defaultRx = rxCoords || { lat: 37.5665, lng: 126.978 };

  const [stationName, setStationName] = useState(
    prefillFrequency
      ? `${prefillFrequency.stationName}${prefillStation ? ` (${prefillStation.name})` : ''}`
      : prefillStation?.name || txLabel || ''
  );
  const [frequency, setFrequency] = useState(
    prefillFrequency
      ? formatFrequencyKhz(prefillFrequency.valueKhz, prefillFrequency.band)
      : prefillStation?.frequency || ''
  );
  const [mode, setMode] = useState(() => {
    const band = prefillFrequency?.band || prefillStation?.bandType || '';
    if (band.includes('SW')) return 'SW';
    if (band.includes('AM') || band.includes('MW')) return 'AM/MW';
    if (band.includes('LW')) return 'LW';
    return 'FM';
  });
  const [receivedAt, setReceivedAt] = useState(() => {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 16);
  });
  const [sinpo, setSinpo] = useState('44444');
  const [signalResult, setSignalResult] = useState('');
  const [memo, setMemo] = useState('');
  const [rxLat, setRxLat] = useState(String(defaultRx.lat.toFixed(5)));
  const [rxLng, setRxLng] = useState(String(defaultRx.lng.toFixed(5)));
  const [txLat, setTxLat] = useState(defaultTx ? String(defaultTx.lat.toFixed(5)) : '');
  const [txLng, setTxLng] = useState(defaultTx ? String(defaultTx.lng.toFixed(5)) : '');
  const [error, setError] = useState<string | null>(null);

  const parsedRxLat = parseFloat(rxLat);
  const parsedRxLng = parseFloat(rxLng);
  const parsedTxLat = parseFloat(txLat);
  const parsedTxLng = parseFloat(txLng);
  const coordsOk =
    isValidCoordinates(parsedRxLat, parsedRxLng) && isValidCoordinates(parsedTxLat, parsedTxLng);

  const liveDist = coordsOk
    ? calculateDistance(parsedRxLat, parsedRxLng, parsedTxLat, parsedTxLng)
    : null;
  const liveBearing = coordsOk
    ? calculateBearing(parsedRxLat, parsedRxLng, parsedTxLat, parsedTxLng)
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coordsOk || liveDist === null || liveBearing === null) {
      setError(t.invalid_coords);
      return;
    }
    setError(null);
    const backBearing = calculateBackBearing(parsedRxLat, parsedRxLng, parsedTxLat, parsedTxLng);
    onSave({
      receivedAt: new Date(receivedAt).toISOString(),
      stationName: stationName.trim() || 'DX Reception',
      stationId: prefillStation?.id,
      frequency: frequency.trim(),
      mode,
      rxLocation: { lat: parsedRxLat, lng: parsedRxLng },
      txLocation: { lat: parsedTxLat, lng: parsedTxLng },
      rxLabel,
      txLabel: prefillStation?.name || txLabel,
      distanceKm: liveDist,
      bearing: liveBearing,
      backBearing,
      sinpo: sinpo.trim() || undefined,
      signalResult: signalResult.trim() || undefined,
      memo: memo.trim() || undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <motion.form
        onSubmit={handleSubmit}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative bg-[#111115] border border-white/12 rounded-3xl p-6 w-full max-w-md space-y-4 shadow-2xl max-h-[88vh] overflow-y-auto ws-scroll"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-white italic">{t.dx_log_new}</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-zinc-500 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {liveDist !== null && liveBearing !== null && (
          <div className="p-3 bg-orange-500/10 border border-orange-500/25 rounded-xl flex items-center justify-between text-xs font-mono">
            <span className="text-orange-300 font-bold tabular-nums">
              {formatDistanceValue(liveDist, distanceUnit, 2)} {unitLabel(distanceUnit)}
            </span>
            <span className="text-emerald-300 tabular-nums">
              Az {liveBearing.toFixed(1)}° ({bearingToCompass(liveBearing)})
            </span>
          </div>
        )}

        <div className="space-y-3 text-xs">
          <div>
            <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
              {t.station_name}
            </label>
            <input
              required
              value={stationName}
              onChange={(e) => setStationName(e.target.value)}
              placeholder="e.g. NHK Radio 1 / KBS World"
              className="w-full px-3 py-2 bg-black/70 border border-white/10 rounded-xl text-white focus:outline-none focus:border-orange-500/60"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
                {t.frequency_label}
              </label>
              <input
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                placeholder="e.g. 9770 kHz / 88.5 MHz"
                className="w-full px-3 py-2 bg-black/70 border border-white/10 rounded-xl text-white font-mono focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
                {t.dx_mode}
              </label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full px-3 py-2 bg-black/70 border border-white/10 rounded-xl text-white focus:outline-none"
              >
                <option value="FM">FM</option>
                <option value="AM/MW">AM / MW</option>
                <option value="SW">Shortwave (SW)</option>
                <option value="SSB">SSB / CW</option>
                <option value="LW">Longwave (LW)</option>
                <option value="VHF/UHF">VHF / UHF</option>
                <option value="DRM">DRM / Digital</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
                {t.dx_received_at}
              </label>
              <input
                type="datetime-local"
                value={receivedAt}
                onChange={(e) => setReceivedAt(e.target.value)}
                className="w-full px-2.5 py-2 bg-black/70 border border-white/10 rounded-xl text-white font-mono text-[11px] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
                {t.dx_sinpo}
              </label>
              <input
                value={sinpo}
                maxLength={5}
                onChange={(e) => setSinpo(e.target.value)}
                placeholder="45444"
                className="w-full px-3 py-2 bg-black/70 border border-white/10 rounded-xl text-white font-mono focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
              {t.dx_signal_result}
            </label>
            <input
              value={signalResult}
              onChange={(e) => setSignalResult(e.target.value)}
              placeholder="e.g. Clear ID, Sporadic-E, Slight QSB"
              className="w-full px-3 py-2 bg-black/70 border border-white/10 rounded-xl text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-orange-400 block mb-1">RX (A) Lat / Lng</label>
              <div className="grid grid-cols-2 gap-1">
                <input
                  type="number"
                  step="any"
                  value={rxLat}
                  onChange={(e) => setRxLat(e.target.value)}
                  className="px-2 py-1.5 bg-black/70 border border-white/10 rounded-lg text-[11px] font-mono text-white"
                />
                <input
                  type="number"
                  step="any"
                  value={rxLng}
                  onChange={(e) => setRxLng(e.target.value)}
                  className="px-2 py-1.5 bg-black/70 border border-white/10 rounded-lg text-[11px] font-mono text-white"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] text-emerald-400 block mb-1">TX (B) Lat / Lng</label>
              <div className="grid grid-cols-2 gap-1">
                <input
                  type="number"
                  step="any"
                  value={txLat}
                  onChange={(e) => setTxLat(e.target.value)}
                  className="px-2 py-1.5 bg-black/70 border border-white/10 rounded-lg text-[11px] font-mono text-white"
                />
                <input
                  type="number"
                  step="any"
                  value={txLng}
                  onChange={(e) => setTxLng(e.target.value)}
                  className="px-2 py-1.5 bg-black/70 border border-white/10 rounded-lg text-[11px] font-mono text-white"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
              {t.dx_memo}
            </label>
            <textarea
              rows={2}
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="e.g. TEF6686 + 5-el Yagi, QRM minimal"
              className="w-full px-3 py-2 bg-black/70 border border-white/10 rounded-xl text-white focus:outline-none resize-none"
            />
          </div>

          {error && <p className="text-xs text-red-400">{error}</p>}
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="py-3 bg-white/5 hover:bg-white/10 rounded-xl font-bold text-xs text-zinc-400 cursor-pointer"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            className="py-3 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-xl shadow-lg shadow-orange-500/20 text-xs cursor-pointer"
          >
            {t.confirm}
          </button>
        </div>
      </motion.form>
    </div>
  );
};
