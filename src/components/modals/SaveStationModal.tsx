import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import type { Coordinates, RadioStation } from '@/src/types';
import type { TranslationDict } from '@/src/i18n';
import { isValidCoordinates, isValidHttpUrl } from '@/src/lib/utils';

interface SaveStationModalProps {
  initialCoords: Coordinates | null;
  editingStation: RadioStation | null;
  onSave: (station: Omit<RadioStation, 'id' | 'createdAt'>, existingId?: string) => void;
  onClose: () => void;
  t: TranslationDict;
}

export const SaveStationModal: React.FC<SaveStationModalProps> = ({
  initialCoords,
  editingStation,
  onSave,
  onClose,
  t,
}) => {
  const [name, setName] = useState(editingStation?.name || '');
  const [type, setType] = useState(editingStation?.type || 'VHF/UHF');
  const [frequency, setFrequency] = useState(editingStation?.frequency || '');
  const [power, setPower] = useState(editingStation?.power || '');
  const [latStr, setLatStr] = useState(
    editingStation ? String(editingStation.location.lat) : initialCoords ? String(initialCoords.lat.toFixed(6)) : ''
  );
  const [lngStr, setLngStr] = useState(
    editingStation ? String(editingStation.location.lng) : initialCoords ? String(initialCoords.lng.toFixed(6)) : ''
  );
  const [logoUrl, setLogoUrl] = useState(editingStation?.logoUrl || '');
  const [description, setDescription] = useState(editingStation?.description || '');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lat = parseFloat(latStr);
    const lng = parseFloat(lngStr);
    if (!isValidCoordinates(lat, lng)) {
      setError(t.invalid_coords);
      return;
    }
    if (logoUrl.trim() && !isValidHttpUrl(logoUrl)) {
      setError('Logo URL must start with http:// or https://');
      return;
    }
    setError(null);
    onSave(
      {
        name: name.trim() || `Station ${lat.toFixed(2)}, ${lng.toFixed(2)}`,
        type,
        frequency: frequency.trim() || undefined,
        power: power.trim() || undefined,
        location: { lat, lng },
        logoUrl: logoUrl.trim() || undefined,
        description: description.trim() || undefined,
      },
      editingStation?.id
    );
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
          <h2 className="text-lg font-black text-white italic">
            {editingStation ? t.edit_station : t.save_db}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-zinc-500 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
              {t.station_name}
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.station_name}
              className="w-full px-3 py-2.5 bg-black/70 border border-white/10 focus:border-orange-500/60 rounded-xl text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
                {t.service_type}
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3 py-2.5 bg-black/70 border border-white/10 rounded-xl text-white focus:outline-none"
              >
                <option value="Shortwave (SW)">Shortwave (SW)</option>
                <option value="Mediumwave (MW)">Mediumwave (MW)</option>
                <option value="FM">FM Broadcast</option>
                <option value="VHF/UHF">VHF/UHF</option>
                <option value="Longwave (LW)">Longwave (LW)</option>
                <option value="RELAY">Relay / Translator</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
                {t.frequency_label}
              </label>
              <input
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                placeholder="e.g. 95.9 MHz / 9770 kHz"
                className="w-full px-3 py-2.5 bg-black/70 border border-white/10 rounded-xl text-white font-mono focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
                {t.lat_placeholder}
              </label>
              <input
                type="number"
                step="any"
                required
                value={latStr}
                onChange={(e) => setLatStr(e.target.value)}
                className="w-full px-3 py-2.5 bg-black/70 border border-white/10 rounded-xl text-white font-mono focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
                {t.lng_placeholder}
              </label>
              <input
                type="number"
                step="any"
                required
                value={lngStr}
                onChange={(e) => setLngStr(e.target.value)}
                className="w-full px-3 py-2.5 bg-black/70 border border-white/10 rounded-xl text-white font-mono focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
                {t.power_label}
              </label>
              <input
                value={power}
                onChange={(e) => setPower(e.target.value)}
                placeholder="e.g. 10kW"
                className="w-full px-3 py-2.5 bg-black/70 border border-white/10 rounded-xl text-white font-mono focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
                {t.logo_url_label}
              </label>
              <input
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2.5 bg-black/70 border border-white/10 rounded-xl text-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-semibold text-zinc-400 block mb-1">
              {t.notes_label}
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
