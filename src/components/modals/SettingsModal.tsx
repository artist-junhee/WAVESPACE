import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Download,
  KeyRound,
  Layers,
  Loader2,
  Palette,
  RotateCcw,
  ShieldAlert,
  Trash2,
  Type,
  Upload,
  X,
} from 'lucide-react';
import type {
  ApiKeyName,
  CustomMapEntry,
  DistanceUnit,
  TileProtocol,
  UserSettings,
} from '@/src/types';
import type { TranslationDict } from '@/src/i18n';
import { KP_OFFICIAL_GUIDE_SECTIONS } from '@/src/i18n/kpCultural';
import { cn, isValidHttpUrl, isValidTileUrl, sanitizeCssFontName } from '@/src/lib/utils';
import { DEFAULT_THEME } from '@/src/services/storage';
import { API_KEY_DESCRIPTORS, isEnvKeyConfigured } from '@/src/maps/services/apiKeyService';
import { testCustomTileUrl, type TileUrlTestResult } from '@/src/maps/services/tileValidation';

interface SettingsModalProps {
  settings: UserSettings;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  customMaps: CustomMapEntry[];
  onAddCustomMap: (entry: CustomMapEntry) => void;
  onRemoveCustomMap: (index: number) => void;
  onExportBackup: () => void;
  onImportBackup: (jsonText: string) => void;
  onClose: () => void;
  t: TranslationDict;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onUpdateSettings,
  customMaps,
  onAddCustomMap,
  onRemoveCustomMap,
  onExportBackup,
  onImportBackup,
  onClose,
  t,
}) => {
  const [newMap, setNewMap] = useState({
    name: '',
    url: '',
    attribution: '',
    protocol: 'xyz' as TileProtocol,
    isOverlay: false,
  });
  const [mapUrlError, setMapUrlError] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);
  const [testOutcome, setTestOutcome] = useState<TileUrlTestResult | null>(null);
  const [showAllApiKeys, setShowAllApiKeys] = useState(false);
  const [openKpGuideId, setOpenKpGuideId] = useState<string | null>('intro');

  const fontInputRef = useRef<HTMLInputElement>(null);
  const backupInputRef = useRef<HTMLInputElement>(null);

  const handleApiKeyChange = (keyName: ApiKeyName, value: string) => {
    onUpdateSettings({
      apiKeys: {
        ...settings.apiKeys,
        [keyName]: value,
      },
    });
  };

  const handleTestMap = async () => {
    setIsTesting(true);
    setTestOutcome(null);
    const res = await testCustomTileUrl(newMap.url, newMap.protocol);
    setTestOutcome(res);
    setIsTesting(false);
  };

  const handleAddMap = () => {
    const name = newMap.name.trim();
    const url = newMap.url.trim();
    if (!name) {
      setMapUrlError(t.invalid_tile_url);
      return;
    }
    if (newMap.protocol === 'wms') {
      if (!isValidHttpUrl(url)) {
        setMapUrlError(t.invalid_tile_url);
        return;
      }
    } else if (!isValidTileUrl(url)) {
      setMapUrlError(t.invalid_tile_url);
      return;
    }

    setMapUrlError(null);
    onAddCustomMap({
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name,
      url,
      attribution: newMap.attribution.trim(),
      protocol: newMap.protocol,
      tms: newMap.protocol === 'tms',
      role: newMap.isOverlay ? 'overlay' : 'base',
      isOverlay: newMap.isOverlay,
      validationStatus: testOutcome?.ok ? 'verified' : 'unverified',
    });
    setNewMap({ name: '', url: '', attribution: '', protocol: 'xyz', isOverlay: false });
    setTestOutcome(null);
  };

  const handleFontUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 15 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = typeof ev.target?.result === 'string' ? ev.target.result : '';
      if (!dataUrl.startsWith('data:')) return;
      const fontName = sanitizeCssFontName(file.name);
      const styleEl = document.createElement('style');
      styleEl.textContent = `@font-face { font-family: "${fontName}"; src: url("${dataUrl}"); font-display: swap; }`;
      document.head.appendChild(styleEl);
      onUpdateSettings({
        theme: { ...settings.theme, fontFamily: `"${fontName}", sans-serif` },
      });
    };
    reader.readAsDataURL(file);
  };

  const handleBackupFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        onImportBackup(ev.target.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const visibleKeyList = showAllApiKeys ? API_KEY_DESCRIPTORS : API_KEY_DESCRIPTORS.slice(0, 5);

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative bg-[#111115] border border-white/12 rounded-3xl w-full max-w-xl max-h-[88vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-lg font-black text-white tracking-tight italic">{t.config}</h2>
          <button
            onClick={onClose}
            aria-label="Close settings"
            className="p-1.5 text-zinc-500 hover:text-white rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto ws-scroll space-y-6">
          {/* Theme & Units */}
          <section className="space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Palette className="w-3.5 h-3.5 text-orange-400" />
              {t.line_color} / {t.distance_unit}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-semibold text-zinc-500 block mb-1.5">
                  {t.line_color}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={settings.theme.lineColor}
                    onChange={(e) =>
                      onUpdateSettings({
                        theme: { ...settings.theme, lineColor: e.target.value },
                      })
                    }
                    className="w-10 h-10 bg-transparent cursor-pointer rounded-xl border border-white/10"
                  />
                  <input
                    type="text"
                    value={settings.theme.lineColor}
                    onChange={(e) =>
                      onUpdateSettings({
                        theme: { ...settings.theme, lineColor: e.target.value },
                      })
                    }
                    className="flex-1 px-2.5 py-2 bg-black/60 border border-white/10 rounded-xl text-xs font-mono text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-zinc-500 block mb-1.5">
                  {t.distance_unit}
                </label>
                <div className="grid grid-cols-3 gap-1 bg-black/60 p-1 rounded-xl border border-white/10 h-10">
                  {(['km', 'mi', 'nm'] as DistanceUnit[]).map((u) => (
                    <button
                      key={u}
                      onClick={() => onUpdateSettings({ distanceUnit: u })}
                      className={cn(
                        'rounded-lg text-xs font-mono font-bold uppercase cursor-pointer transition-colors',
                        settings.distanceUnit === u
                          ? 'bg-orange-500 text-white'
                          : 'text-zinc-400 hover:text-white'
                      )}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Unified 15-Provider Map API Keys */}
          <section className="space-y-3 pt-4 border-t border-white/8">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                <KeyRound className="w-3.5 h-3.5 text-sky-400" />
                {t.api_keys_section} ({API_KEY_DESCRIPTORS.length})
              </h3>
              <button
                onClick={() => setShowAllApiKeys((v) => !v)}
                className="text-[11px] text-sky-400 hover:text-sky-300 font-semibold cursor-pointer"
              >
                {showAllApiKeys
                  ? t.map_collapse
                  : `${t.map_show_all_keys} (${API_KEY_DESCRIPTORS.length})`}
              </button>
            </div>

            <div className="flex items-start gap-2 p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-[11px] text-amber-200/90 leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{t.api_key_security_note}</span>
            </div>

            <div className="space-y-2.5">
              {visibleKeyList.map((desc) => {
                const envActive = isEnvKeyConfigured(desc.key);
                const localVal = settings.apiKeys?.[desc.key] || '';
                return (
                  <div key={desc.key} className="space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-semibold text-zinc-300">{desc.label}</span>
                      <div className="flex items-center gap-1.5">
                        {localVal.trim() ? (
                          <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono">
                            {t.map_local_override}
                          </span>
                        ) : envActive ? (
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> {t.map_env_configured}
                          </span>
                        ) : (
                          <span className="text-zinc-500 font-mono">{t.map_not_set}</span>
                        )}
                      </div>
                    </div>
                    <input
                      type="password"
                      autoComplete="off"
                      placeholder={
                        envActive
                          ? `Using ${desc.envVar} (enter value to override locally)`
                          : desc.envVar
                      }
                      value={localVal}
                      onChange={(e) => handleApiKeyChange(desc.key, e.target.value)}
                      className="w-full px-3 py-2 bg-black/60 border border-white/10 focus:border-sky-500/60 rounded-xl text-xs font-mono text-white focus:outline-none"
                    />
                  </div>
                );
              })}
            </div>
          </section>

          {/* Custom TMS / XYZ / WMTS / ArcGIS Maps */}
          <section className="space-y-3 pt-4 border-t border-white/8">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-purple-400" />
              {t.add_custom_map}
            </h3>

            <div className="space-y-2">
              <input
                placeholder={t.map_name_placeholder}
                value={newMap.name}
                onChange={(e) => setNewMap({ ...newMap, name: e.target.value })}
                className="w-full px-3 py-2 bg-black/60 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500/60"
              />
              <input
                placeholder={t.tile_url_placeholder}
                value={newMap.url}
                onChange={(e) => setNewMap({ ...newMap, url: e.target.value })}
                className="w-full px-3 py-2 bg-black/60 border border-white/10 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-orange-500/60"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newMap.protocol}
                  onChange={(e) =>
                    setNewMap({ ...newMap, protocol: e.target.value as TileProtocol })
                  }
                  className="bg-black/60 border border-white/10 rounded-xl px-2.5 py-2 text-xs text-zinc-200"
                >
                  <option value="xyz">XYZ (z/x/y)</option>
                  <option value="tms">TMS (Y Inverted)</option>
                  <option value="wmts">WMTS</option>
                  <option value="arcgis-rest">ArcGIS REST</option>
                  <option value="wms">WMS</option>
                  <option value="custom-rest">Custom REST</option>
                </select>
                <label className="flex items-center justify-center gap-2 bg-black/60 border border-white/10 rounded-xl px-2.5 py-2 text-xs text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newMap.isOverlay}
                    onChange={(e) => setNewMap({ ...newMap, isOverlay: e.target.checked })}
                    className="accent-orange-500"
                  />
                  {t.map_overlay_layer_label}
                </label>
              </div>
              <input
                placeholder={t.attribution_placeholder}
                value={newMap.attribution}
                onChange={(e) => setNewMap({ ...newMap, attribution: e.target.value })}
                className="w-full px-3 py-2 bg-black/60 border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />

              {mapUrlError && <p className="text-[11px] text-red-400">{mapUrlError}</p>}
              {testOutcome && (
                <p
                  className={cn(
                    'text-[11px] px-2.5 py-1.5 rounded-lg border',
                    testOutcome.ok
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-red-500/10 border-red-500/30 text-red-300'
                  )}
                >
                  {testOutcome.message}
                </p>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleTestMap}
                  disabled={isTesting || !newMap.url.trim()}
                  className="py-2 bg-white/6 hover:bg-white/12 border border-white/10 text-zinc-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isTesting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {t.map_test_url}
                </button>
                <button
                  onClick={handleAddMap}
                  className="py-2 bg-orange-500/15 hover:bg-orange-500/25 border border-orange-500/30 text-orange-300 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  + {t.add_provider_btn}
                </button>
              </div>
            </div>

            {customMaps.length > 0 && (
              <div className="space-y-1.5">
                {customMaps.map((cm, idx) => (
                  <div
                    key={cm.id || `${cm.name}-${idx}`}
                    className="flex items-center justify-between gap-2 px-3 py-2 bg-white/[0.04] rounded-xl border border-white/8"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">
                        {cm.name}{' '}
                        <span className="text-[9px] font-mono text-zinc-400 uppercase">
                          ({cm.protocol || (cm.tms ? 'tms' : 'xyz')})
                        </span>
                      </p>
                      <p className="text-[10px] font-mono text-zinc-500 truncate">{cm.url}</p>
                    </div>
                    <button
                      onClick={() => onRemoveCustomMap(idx)}
                      className="p-1 text-zinc-500 hover:text-red-400 cursor-pointer shrink-0"
                      aria-label="Remove custom map"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Custom Font */}
          <section className="space-y-2.5 pt-4 border-t border-white/8">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Type className="w-3.5 h-3.5 text-emerald-400" />
              {t.custom_font}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => fontInputRef.current?.click()}
                className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold text-xs text-zinc-200 cursor-pointer"
              >
                {t.select_font_file}
              </button>
              <button
                onClick={() =>
                  onUpdateSettings({
                    theme: { ...settings.theme, fontFamily: DEFAULT_THEME.fontFamily },
                  })
                }
                title={t.reset_font}
                className="px-3 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-zinc-400 hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
            <input
              ref={fontInputRef}
              type="file"
              className="hidden"
              accept=".ttf,.otf,.woff,.woff2"
              onChange={handleFontUpload}
            />
          </section>

          {/* Data Backup & Restore */}
          <section className="space-y-2.5 pt-4 border-t border-white/8">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              {t.backup_section}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={onExportBackup}
                className="py-2.5 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-zinc-200 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                {t.export_backup}
              </button>
              <button
                onClick={() => backupInputRef.current?.click()}
                className="py-2.5 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-zinc-200 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-orange-400" />
                {t.import_backup}
              </button>
            </div>
            <input
              ref={backupInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={handleBackupFile}
            />
          </section>

          {/* Cultural Korean (ko-KP) Official 14-Section System Guide — ONLY in KP mode */}
          {settings.lang === 'KP' && (
            <section className="space-y-2.5 pt-4 border-t border-white/8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[11px] font-bold tracking-wider text-orange-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>★ 문화어 체계 공식 리용 안내서 ({KP_OFFICIAL_GUIDE_SECTIONS.length}항목)</span>
                </h3>
              </div>
              <div className="space-y-1.5">
                {KP_OFFICIAL_GUIDE_SECTIONS.map((sec) => {
                  const isOpen = openKpGuideId === sec.id;
                  return (
                    <div
                      key={sec.id}
                      className="bg-black/40 border border-white/10 rounded-lg overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenKpGuideId(isOpen ? null : sec.id)}
                        className="w-full px-3 py-2 flex items-center justify-between gap-2 text-left text-xs font-bold text-white hover:bg-white/5 cursor-pointer"
                      >
                        <span>{sec.title}</span>
                        <ChevronDown
                          className={cn(
                            'w-3.5 h-3.5 text-orange-400 transition-transform shrink-0',
                            isOpen && 'rotate-180'
                          )}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-3 pb-2.5 text-[11px] text-zinc-300 leading-relaxed border-t border-white/6 pt-2">
                          {sec.body}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-black/30">
          <button
            onClick={onClose}
            className="w-full py-3 bg-orange-500 hover:bg-orange-600 rounded-2xl font-black text-xs tracking-wider uppercase text-white shadow-lg shadow-orange-500/20 cursor-pointer"
          >
            {t.save_close}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
