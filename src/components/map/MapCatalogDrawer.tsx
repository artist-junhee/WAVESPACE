import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Camera,
  Check,
  Clock,
  Compass,
  Crosshair,
  Eye,
  EyeOff,
  FlaskConical,
  KeyRound,
  Layers,
  Loader2,
  Plus,
  Radio,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type {
  ActiveOverlayLayer,
  ApiKeyMap,
  CustomMapEntry,
  MapCategoryId,
  MapOverlayOptions,
  MapRole,
  MapTileProvider,
  StationDataset,
  TileProtocol,
  ValidationStatus,
} from '@/src/types';
import type { TranslationDict } from '@/src/i18n';
import { MAP_CATEGORIES, getCategoryLabel } from '@/src/maps/registry/mapCategories';
import {
  filterMapProviders,
  getUniqueProviderNames,
  isBaseCapable,
  isOverlayCapable,
} from '@/src/maps/registry/mapRegistry';
import { isProviderAuthConfigured } from '@/src/maps/services/apiKeyService';
import {
  fetchTileJsonMetadata,
  testCustomTileUrl,
  type TileUrlTestResult,
} from '@/src/maps/services/tileValidation';
import { cn, isValidHttpUrl, isValidTileUrl } from '@/src/lib/utils';

interface MapCatalogDrawerProps {
  isMobile: boolean;
  lang: string;
  allProviders: MapTileProvider[];
  activeProvider: MapTileProvider;
  activeOverlays: ActiveOverlayLayer[];
  overlayErrors: Record<string, boolean>;
  favoriteMapIds: string[];
  recentMapIds: string[];
  apiKeys: ApiKeyMap;
  mapOptions: MapOverlayOptions;
  onSelectBaseMap: (provider: MapTileProvider) => void;
  onToggleOverlay: (provider: MapTileProvider) => void;
  onToggleOverlayVisible: (providerId: string) => void;
  onSetOverlayOpacity: (providerId: string, opacity: number) => void;
  onMoveOverlay: (providerId: string, dir: 'up' | 'down') => void;
  onClearOverlays: () => void;
  onToggleFavoriteMap: (providerId: string) => void;
  onUpdateMapOptions: (patch: Partial<MapOverlayOptions>) => void;
  onToggleDataset: (ds: StationDataset) => void;
  onAddCustomMap: (entry: CustomMapEntry) => void;
  onOpenSettings: () => void;
  onClose: () => void;
  t: TranslationDict;
}

const DATASET_META: { id: StationDataset; color: string; labelKey: keyof TranslationDict }[] = [
  { id: 'kr', color: '#38BDF8', labelKey: 'kr_db' },
  { id: 'kr_low_power', color: '#A855F7', labelKey: 'db_low_power' },
  { id: 'jp', color: '#FB7185', labelKey: 'jp_db' },
  { id: 'ru', color: '#22C55E', labelKey: 'ru_db' },
  { id: 'global_facilities', color: '#14B8A6', labelKey: 'global_facilities_db' },
  { id: 'shortwave', color: '#F59E0B', labelKey: 'db_shortwave' },
  { id: 'personal', color: '#F27D26', labelKey: 'personal_db' },
];

export const MapCatalogDrawer: React.FC<MapCatalogDrawerProps> = ({
  isMobile,
  lang,
  allProviders,
  activeProvider,
  activeOverlays,
  overlayErrors,
  favoriteMapIds,
  recentMapIds,
  apiKeys,
  mapOptions,
  onSelectBaseMap,
  onToggleOverlay,
  onToggleOverlayVisible,
  onSetOverlayOpacity,
  onMoveOverlay,
  onClearOverlays,
  onToggleFavoriteMap,
  onUpdateMapOptions,
  onToggleDataset,
  onAddCustomMap,
  onOpenSettings,
  onClose,
  t,
}) => {
  const [drawerTab, setDrawerTab] = useState<'catalog' | 'active' | 'custom'>('catalog');
  const [selectedCategory, setSelectedCategory] = useState<
    MapCategoryId | 'all' | 'favorites' | 'recent'
  >('all');
  const [searchText, setSearchText] = useState('');
  const [providerFilter, setProviderFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState<'all' | 'base' | 'overlay'>('all');
  const [authFilter, setAuthFilter] = useState<'all' | 'free-no-key' | 'key-required'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ValidationStatus>('all');
  const [includeExperimental, setIncludeExperimental] = useState(false);

  // Custom map builder state
  const [customForm, setCustomForm] = useState({
    name: '',
    provider: '',
    url: '',
    protocol: 'xyz' as TileProtocol,
    categoryId: 'custom-experimental' as MapCategoryId,
    role: 'base' as MapRole,
    minZoom: 0,
    maxZoom: 19,
    attribution: '',
    wmsLayers: '',
    requiresApiKey: false,
  });
  const [tileJsonInput, setTileJsonInput] = useState('');
  const [isTestingUrl, setIsTestingUrl] = useState(false);
  const [testResult, setTestResult] = useState<TileUrlTestResult | null>(null);
  const [customError, setCustomError] = useState<string | null>(null);

  const favoriteSet = useMemo(() => new Set(favoriteMapIds), [favoriteMapIds]);
  const activeOverlayIds = useMemo(
    () => new Set(activeOverlays.map((o) => o.providerId)),
    [activeOverlays]
  );
  const providerNames = useMemo(() => getUniqueProviderNames(allProviders), [allProviders]);

  const filteredProviders = useMemo(
    () =>
      filterMapProviders(allProviders, {
        categoryId: selectedCategory,
        searchText,
        provider: providerFilter,
        roleFilter,
        authFilter,
        statusFilter,
        includeExperimental,
        includeDisabled: statusFilter === 'deprecated' || selectedCategory === 'custom-experimental',
        favoriteIds: favoriteSet,
        recentIds: recentMapIds,
      }),
    [
      allProviders,
      selectedCategory,
      searchText,
      providerFilter,
      roleFilter,
      authFilter,
      statusFilter,
      includeExperimental,
      favoriteSet,
      recentMapIds,
    ]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: allProviders.filter((p) => p.enabled && (!p.experimental || includeExperimental)).length,
      favorites: favoriteMapIds.length,
      recent: recentMapIds.length,
    };
    for (const cat of MAP_CATEGORIES) {
      counts[cat.id] = allProviders.filter(
        (p) =>
          p.categoryIds.includes(cat.id) &&
          (cat.id === 'custom-experimental' || (p.enabled && (!p.experimental || includeExperimental)))
      ).length;
    }
    return counts;
  }, [allProviders, favoriteMapIds.length, recentMapIds.length, includeExperimental]);

  const handleTestCustomUrl = async () => {
    setIsTestingUrl(true);
    setTestResult(null);
    const res = await testCustomTileUrl(customForm.url, customForm.protocol);
    setTestResult(res);
    setIsTestingUrl(false);
  };

  const handleLoadTileJson = async () => {
    if (!tileJsonInput.trim()) return;
    setIsTestingUrl(true);
    const meta = await fetchTileJsonMetadata(tileJsonInput.trim());
    setIsTestingUrl(false);
    if (!meta.ok || !meta.tileUrl) {
      setCustomError(meta.error || 'TileJSON parse failed');
      return;
    }
    setCustomError(null);
    setCustomForm((prev) => ({
      ...prev,
      name: meta.name || prev.name || 'TileJSON Layer',
      url: meta.tileUrl || prev.url,
      minZoom: meta.minZoom ?? prev.minZoom,
      maxZoom: meta.maxZoom ?? prev.maxZoom,
      attribution: meta.attribution || prev.attribution,
    }));
  };

  const handleSaveCustom = () => {
    const name = customForm.name.trim();
    const url = customForm.url.trim();
    if (!name) {
      setCustomError('Map name is required.');
      return;
    }
    if (customForm.protocol === 'wms') {
      if (!isValidHttpUrl(url)) {
        setCustomError('Enter a valid http(s) WMS endpoint URL.');
        return;
      }
    } else if (!isValidTileUrl(url)) {
      setCustomError(t.invalid_tile_url);
      return;
    }

    setCustomError(null);
    onAddCustomMap({
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name,
      provider: customForm.provider.trim() || 'Custom User',
      url,
      protocol: customForm.protocol,
      tms: customForm.protocol === 'tms',
      categoryIds: [customForm.categoryId],
      role: customForm.role,
      isOverlay: customForm.role === 'overlay',
      minZoom: customForm.minZoom,
      maxZoom: customForm.maxZoom,
      attribution: customForm.attribution.trim(),
      wmsLayers: customForm.wmsLayers.trim() || undefined,
      requiresApiKey: customForm.requiresApiKey,
      yAxis: customForm.protocol === 'tms' ? 'bottom-origin' : 'top-origin',
      validationStatus: testResult?.ok ? 'verified' : 'unverified',
    });
    setCustomForm({
      name: '',
      provider: '',
      url: '',
      protocol: 'xyz',
      categoryId: 'custom-experimental',
      role: 'base',
      minZoom: 0,
      maxZoom: 19,
      attribution: '',
      wmsLayers: '',
      requiresApiKey: false,
    });
    setTestResult(null);
    setDrawerTab('catalog');
    setSelectedCategory('custom-experimental');
  };

  const renderStatusPill = (p: MapTileProvider) => {
    if (p.deprecated) {
      return (
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-red-500/15 text-red-300 border border-red-500/30 font-semibold">
          {t.map_status_deprecated}
        </span>
      );
    }
    if (p.experimental) {
      return (
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30 font-semibold">
          {t.map_status_experimental}
        </span>
      );
    }
    if (p.requiresApiKey) {
      const ready = isProviderAuthConfigured(p, apiKeys);
      return ready ? (
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30 font-semibold">
          {t.map_status_key_ok}
        </span>
      ) : (
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
          {t.status_key_required}
        </span>
      );
    }
    if (p.validationStatus === 'verified') {
      return (
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
          {t.ver_verified}
        </span>
      );
    }
    return (
      <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/8 text-zinc-400 border border-white/10 font-semibold">
        {t.ver_unverified}
      </span>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, x: 12 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.96, x: 12 }}
      className={cn(
        'bg-[#101014]/97 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col',
        isMobile
          ? 'fixed inset-x-2 top-16 bottom-20 z-[1100]'
          : 'absolute top-0 right-12 w-[430px] max-h-[82vh] z-[1100]'
      )}
    >
      {/* Top Header */}
      <div className="p-3 border-b border-white/10 flex items-center justify-between gap-2 bg-black/30">
        <div className="grid grid-cols-3 gap-1 flex-1 bg-black/60 p-1 rounded-xl border border-white/6">
          <button
            onClick={() => setDrawerTab('catalog')}
            className={cn(
              'py-1.5 px-2 text-[11px] font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1',
              drawerTab === 'catalog'
                ? 'bg-orange-500 text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            )}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t.map_providers}</span>
          </button>
          <button
            onClick={() => setDrawerTab('active')}
            className={cn(
              'py-1.5 px-2 text-[11px] font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1',
              drawerTab === 'active'
                ? 'bg-orange-500 text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.map_overlays}</span>
            {activeOverlays.length > 0 && (
              <span className="px-1 rounded bg-black/30 text-[9px] font-mono">
                {activeOverlays.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setDrawerTab('custom')}
            className={cn(
              'py-1.5 px-2 text-[11px] font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1',
              drawerTab === 'custom'
                ? 'bg-orange-500 text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            )}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.map_tab_custom}</span>
          </button>
        </div>
        <button
          onClick={onClose}
          aria-label="Close map explorer"
          className="p-1.5 text-zinc-500 hover:text-white rounded-lg cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* TAB 1: GLOBAL CATEGORY MAP CATALOG */}
      {drawerTab === 'catalog' && (
        <div className="flex-1 flex flex-col min-h-0">
          {/* Search + Multi-Filters */}
          <div className="p-3 border-b border-white/8 space-y-2.5 bg-black/20">
            <div className="bg-black/60 border border-white/10 focus-within:border-orange-500/60 rounded-xl flex items-center px-2.5">
              <Search className="w-3.5 h-3.5 text-zinc-500 mr-2 shrink-0" />
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder={t.map_search_placeholder}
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

            {/* Category Horizontal Pills */}
            <div className="flex gap-1.5 overflow-x-auto ws-scroll pb-1">
              <button
                onClick={() => setSelectedCategory('all')}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap border cursor-pointer shrink-0',
                  selectedCategory === 'all'
                    ? 'bg-orange-500 text-white border-orange-500'
                    : 'bg-white/[0.04] text-zinc-400 border-white/8 hover:text-white'
                )}
              >
                {t.all_datasets} ({categoryCounts.all})
              </button>
              <button
                onClick={() => setSelectedCategory('favorites')}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap border cursor-pointer shrink-0 flex items-center gap-1',
                  selectedCategory === 'favorites'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-white/[0.04] text-zinc-400 border-white/8 hover:text-amber-300'
                )}
              >
                <Star className="w-3 h-3" />
                {categoryCounts.favorites}
              </button>
              <button
                onClick={() => setSelectedCategory('recent')}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap border cursor-pointer shrink-0 flex items-center gap-1',
                  selectedCategory === 'recent'
                    ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                    : 'bg-white/[0.04] text-zinc-400 border-white/8 hover:text-sky-300'
                )}
              >
                <Clock className="w-3 h-3" />
                {categoryCounts.recent}
              </button>

              {MAP_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    'px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap border cursor-pointer shrink-0 flex items-center gap-1.5',
                    selectedCategory === cat.id
                      ? 'bg-white/15 text-white border-white/30'
                      : 'bg-white/[0.03] text-zinc-400 border-white/6 hover:text-zinc-200'
                  )}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span>{getCategoryLabel(cat.id, lang)}</span>
                  <span className="font-mono opacity-60">{categoryCounts[cat.id] || 0}</span>
                </button>
              ))}
            </div>

            {/* Compact Filter Row */}
            <div className="grid grid-cols-3 gap-1.5">
              <select
                aria-label="Provider filter"
                value={providerFilter}
                onChange={(e) => setProviderFilter(e.target.value)}
                className="bg-black/60 border border-white/10 rounded-lg px-2 py-1 text-[10px] text-zinc-300"
              >
                <option value="all">
                  {t.map_all_providers} ({providerNames.length})
                </option>
                {providerNames.map((pn) => (
                  <option key={pn} value={pn}>
                    {pn}
                  </option>
                ))}
              </select>

              <select
                aria-label="Role filter"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as 'all' | 'base' | 'overlay')}
                className="bg-black/60 border border-white/10 rounded-lg px-2 py-1 text-[10px] text-zinc-300"
              >
                <option value="all">{t.map_role_all}</option>
                <option value="base">{t.map_role_base}</option>
                <option value="overlay">{t.map_role_overlay}</option>
              </select>

              <select
                aria-label="Auth filter"
                value={authFilter}
                onChange={(e) =>
                  setAuthFilter(e.target.value as 'all' | 'free-no-key' | 'key-required')
                }
                className="bg-black/60 border border-white/10 rounded-lg px-2 py-1 text-[10px] text-zinc-300"
              >
                <option value="all">{t.map_auth_all}</option>
                <option value="free-no-key">{t.map_auth_open}</option>
                <option value="key-required">{t.map_auth_key}</option>
              </select>
            </div>

            <div className="flex items-center justify-between text-[10px] text-zinc-400">
              <div className="flex items-center gap-2">
                <select
                  aria-label="Status filter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | ValidationStatus)}
                  className="bg-black/60 border border-white/10 rounded-md px-1.5 py-0.5 text-[10px] text-zinc-300"
                >
                  <option value="all">{t.map_status_all}</option>
                  <option value="verified">{t.ver_verified}</option>
                  <option value="authentication-required">{t.status_key_required}</option>
                  <option value="experimental">{t.map_status_experimental}</option>
                  <option value="unverified">{t.ver_unverified}</option>
                  <option value="deprecated">{t.map_status_deprecated}</option>
                </select>
                <label className="flex items-center gap-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeExperimental}
                    onChange={(e) => setIncludeExperimental(e.target.checked)}
                    className="accent-purple-500"
                  />
                  <FlaskConical className="w-3 h-3 text-purple-400" />
                  <span>{t.map_exp_label}</span>
                </label>
              </div>
              <span className="font-mono text-zinc-500">
                {filteredProviders.length} {t.map_layers_unit}
              </span>
            </div>
          </div>

          {/* Filtered Provider Cards List */}
          <div className="flex-1 overflow-y-auto ws-scroll p-3 space-y-2">
            {filteredProviders.length === 0 ? (
              <div className="py-10 text-center text-xs text-zinc-500 border border-dashed border-white/10 rounded-xl">
                {t.map_no_match}
              </div>
            ) : (
              filteredProviders.map((p) => {
                const isBaseActive = activeProvider.id === p.id;
                const isOverlayActive = activeOverlayIds.has(p.id);
                const isFav = favoriteSet.has(p.id);
                const canBeBase = isBaseCapable(p);
                const canBeOverlay = isOverlayCapable(p);
                const keyMissing = p.requiresApiKey && !isProviderAuthConfigured(p, apiKeys);

                return (
                  <div
                    key={p.id}
                    className={cn(
                      'p-2.5 rounded-xl border transition-all space-y-2',
                      isBaseActive
                        ? 'bg-orange-500/12 border-orange-500/45'
                        : isOverlayActive
                          ? 'bg-sky-500/10 border-sky-500/40'
                          : 'bg-white/[0.03] border-white/8 hover:border-white/20'
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[11px] font-bold text-white leading-snug">
                            {p.name}
                          </span>
                          {renderStatusPill(p)}
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap mt-1 text-[9px] font-mono text-zinc-400">
                          <span className="text-zinc-300 font-semibold">{p.provider}</span>
                          <span>·</span>
                          <span className="uppercase px-1 py-0.2 bg-white/8 rounded text-zinc-300">
                            {p.protocol}
                          </span>
                          <span>
                            Z{p.minZoom ?? 0}–{p.maxZoom ?? 19}
                          </span>
                          {p.coverage && p.coverage.length > 0 && (
                            <span className="text-zinc-500">{p.coverage[0]}</span>
                          )}
                          {p.isDataTile && (
                            <span className="px-1 rounded bg-purple-500/20 text-purple-300">
                              DEM DATA
                            </span>
                          )}
                        </div>
                        {p.description && (
                          <p className="text-[10px] text-zinc-500 mt-1 leading-snug line-clamp-2">
                            {p.description}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() => onToggleFavoriteMap(p.id)}
                        aria-label="Favorite map"
                        className={cn(
                          'p-1 rounded-lg cursor-pointer shrink-0',
                          isFav ? 'text-amber-400' : 'text-zinc-600 hover:text-amber-300'
                        )}
                      >
                        <Star className={cn('w-3.5 h-3.5', isFav && 'fill-amber-400')} />
                      </button>
                    </div>

                    {/* Action Row */}
                    <div className="flex items-center gap-1.5 pt-0.5">
                      {canBeBase && (
                        <button
                          onClick={() => onSelectBaseMap(p)}
                          disabled={!p.enabled && !p.experimental}
                          className={cn(
                            'flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold transition-colors cursor-pointer flex items-center justify-center gap-1',
                            isBaseActive
                              ? 'bg-orange-500 text-white'
                              : 'bg-white/8 hover:bg-orange-500/25 text-zinc-200'
                          )}
                        >
                          {isBaseActive && <Check className="w-3 h-3" />}
                          <span>{isBaseActive ? t.map_active_base : t.map_set_base}</span>
                        </button>
                      )}

                      {canBeOverlay && p.format !== 'text/plain' && (
                        <button
                          onClick={() => onToggleOverlay(p)}
                          className={cn(
                            'flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold transition-colors cursor-pointer flex items-center justify-center gap-1',
                            isOverlayActive
                              ? 'bg-sky-500 text-white'
                              : 'bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-sky-300'
                          )}
                        >
                          {isOverlayActive ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>{t.map_overlay_on}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3 h-3" />
                              <span>{t.map_overlay_add}</span>
                            </>
                          )}
                        </button>
                      )}

                      {keyMissing && (
                        <button
                          onClick={onOpenSettings}
                          title="Configure API Key"
                          className="py-1.5 px-2 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
                        >
                          <KeyRound className="w-3 h-3" />
                          Key
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 2: ACTIVE LAYERS & MULTI-OVERLAY STACK */}
      {drawerTab === 'active' && (
        <div className="flex-1 overflow-y-auto ws-scroll p-3 space-y-4">
          {/* Active Base Map Summary */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              {t.map_active_base}
            </span>
            <div className="p-3 bg-orange-500/10 border border-orange-500/30 rounded-xl space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white">{activeProvider.name}</span>
                <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-black/40 text-orange-300">
                  {activeProvider.protocol}
                </span>
              </div>
              <div className="text-[10px] font-mono text-zinc-400">
                {activeProvider.provider} · {activeProvider.projection || 'EPSG:3857'} ·{' '}
                {activeProvider.coordinateOrder || 'z/x/y'}
              </div>
            </div>
          </div>

          {/* Active Multi-Overlay Stack */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                {t.map_active_overlays} ({activeOverlays.length})
              </span>
              {activeOverlays.length > 0 && (
                <button
                  onClick={onClearOverlays}
                  className="text-[10px] text-zinc-500 hover:text-red-400 font-semibold cursor-pointer"
                >
                  {t.clear_all}
                </button>
              )}
            </div>

            {activeOverlays.length === 0 ? (
              <div className="p-4 text-center text-[11px] text-zinc-500 border border-dashed border-white/10 rounded-xl">
                {t.map_no_overlays}
              </div>
            ) : (
              <div className="space-y-2">
                {activeOverlays.map((ov, idx) => {
                  const prov = allProviders.find((p) => p.id === ov.providerId);
                  if (!prov) return null;
                  const hasErr = overlayErrors[ov.providerId];
                  return (
                    <div
                      key={ov.providerId}
                      className="p-2.5 bg-white/[0.04] border border-white/10 rounded-xl space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-white truncate">{prov.name}</span>
                            {hasErr && (
                              <AlertTriangle
                                className="w-3.5 h-3.5 text-amber-400 shrink-0"
                                aria-label="Tile load error"
                              />
                            )}
                          </div>
                          <span className="text-[9px] font-mono text-zinc-500">
                            {prov.provider} · {prov.protocol.toUpperCase()}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => onMoveOverlay(ov.providerId, 'up')}
                            disabled={idx === 0}
                            className="p-1 text-zinc-400 hover:text-white disabled:opacity-30 cursor-pointer"
                            title="Move down z-order"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onMoveOverlay(ov.providerId, 'down')}
                            disabled={idx === activeOverlays.length - 1}
                            className="p-1 text-zinc-400 hover:text-white disabled:opacity-30 cursor-pointer"
                            title="Move up z-order"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onToggleOverlayVisible(ov.providerId)}
                            className="p-1 text-zinc-300 hover:text-orange-400 cursor-pointer"
                            title="Toggle visibility"
                          >
                            {ov.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5 text-zinc-600" />}
                          </button>
                          <button
                            onClick={() => onToggleOverlay(prov)}
                            className="p-1 text-zinc-500 hover:text-red-400 cursor-pointer"
                            title="Remove overlay"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-zinc-500 w-14 shrink-0">{t.map_opacity}</span>
                        <input
                          type="range"
                          min={5}
                          max={100}
                          value={Math.round(ov.opacity * 100)}
                          onChange={(e) =>
                            onSetOverlayOpacity(ov.providerId, Number(e.target.value) / 100)
                          }
                          className="flex-1 accent-orange-500 cursor-pointer"
                        />
                        <span className="text-[10px] font-mono text-zinc-300 w-8 text-right tabular-nums">
                          {Math.round(ov.opacity * 100)}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Preserved Station Markers & RF Overlays */}
          <div className="pt-3 border-t border-white/10 space-y-2">
            <label className="flex items-center justify-between px-2.5 py-2 bg-white/[0.04] rounded-xl cursor-pointer">
              <span className="text-xs font-semibold text-zinc-200 flex items-center gap-2">
                <Radio className="w-3.5 h-3.5 text-orange-400" />
                {t.show_station_markers}
              </span>
              <input
                type="checkbox"
                checked={mapOptions.showStations}
                onChange={(e) => onUpdateMapOptions({ showStations: e.target.checked })}
                className="accent-orange-500 w-4 h-4 cursor-pointer"
              />
            </label>

            {mapOptions.showStations && (
              <div className="pl-2 space-y-1">
                {DATASET_META.map((ds) => (
                  <label
                    key={ds.id}
                    className="flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-white/5 cursor-pointer"
                  >
                    <span className="text-[11px] text-zinc-300 flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: ds.color }}
                      />
                      {t[ds.labelKey]}
                    </span>
                    <input
                      type="checkbox"
                      checked={mapOptions.visibleDatasets[ds.id]}
                      onChange={() => onToggleDataset(ds.id)}
                      className="accent-orange-500 w-3.5 h-3.5 cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            )}

            <label className="flex items-center justify-between px-2.5 py-2 bg-white/[0.04] rounded-xl cursor-pointer">
              <span className="text-xs font-semibold text-zinc-200 flex items-center gap-2">
                <Crosshair className="w-3.5 h-3.5 text-emerald-400" />
                {t.show_great_circle}
              </span>
              <input
                type="checkbox"
                checked={mapOptions.showGreatCircle}
                onChange={(e) => onUpdateMapOptions({ showGreatCircle: e.target.checked })}
                className="accent-orange-500 w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between px-2.5 py-2 bg-white/[0.04] rounded-xl cursor-pointer">
              <span className="text-xs font-semibold text-zinc-200 flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                {t.show_azimuth_grid}
              </span>
              <input
                type="checkbox"
                checked={mapOptions.showAzimuthGrid}
                onChange={(e) => onUpdateMapOptions({ showAzimuthGrid: e.target.checked })}
                className="accent-orange-500 w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between px-2.5 py-2 bg-white/[0.04] rounded-xl cursor-pointer">
              <span className="text-xs font-semibold text-zinc-200 flex items-center gap-2">
                <Camera className="w-3.5 h-3.5 text-sky-400" />
                {t.show_distance_export}
              </span>
              <input
                type="checkbox"
                checked={mapOptions.showDistanceOnExport}
                onChange={(e) => onUpdateMapOptions({ showDistanceOnExport: e.target.checked })}
                className="accent-orange-500 w-4 h-4 cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOM TILE URL + LIVE TESTER + TILEJSON */}
      {drawerTab === 'custom' && (
        <div className="flex-1 overflow-y-auto ws-scroll p-3 space-y-3 text-xs">
          {/* TileJSON Auto-Import Helper */}
          <div className="p-2.5 bg-white/[0.03] border border-white/8 rounded-xl space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase">
              {t.map_tilejson_label}
            </label>
            <div className="flex gap-1.5">
              <input
                value={tileJsonInput}
                onChange={(e) => setTileJsonInput(e.target.value)}
                placeholder="https://.../tiles.json"
                className="flex-1 px-2.5 py-1.5 bg-black/60 border border-white/10 rounded-lg text-[11px] font-mono text-white"
              />
              <button
                onClick={handleLoadTileJson}
                disabled={isTestingUrl}
                className="px-2.5 py-1.5 bg-white/10 hover:bg-white/15 rounded-lg text-[10px] font-bold text-zinc-200 cursor-pointer"
              >
                {t.map_fetch}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <input
              value={customForm.name}
              onChange={(e) => setCustomForm({ ...customForm, name: e.target.value })}
              placeholder={t.map_name_placeholder}
              className="w-full px-3 py-2 bg-black/60 border border-white/10 rounded-xl text-white"
            />
            <input
              value={customForm.provider}
              onChange={(e) => setCustomForm({ ...customForm, provider: e.target.value })}
              placeholder={t.map_provider_name_placeholder}
              className="w-full px-3 py-2 bg-black/60 border border-white/10 rounded-xl text-white"
            />
            <input
              value={customForm.url}
              onChange={(e) => setCustomForm({ ...customForm, url: e.target.value })}
              placeholder={t.tile_url_placeholder}
              className="w-full px-3 py-2 bg-black/60 border border-white/10 rounded-xl font-mono text-[11px] text-white"
            />

            <div className="grid grid-cols-2 gap-2">
              <select
                value={customForm.protocol}
                onChange={(e) =>
                  setCustomForm({ ...customForm, protocol: e.target.value as TileProtocol })
                }
                className="bg-black/60 border border-white/10 rounded-xl px-2.5 py-2 text-zinc-200"
              >
                <option value="xyz">XYZ (z/x/y)</option>
                <option value="tms">TMS (Y Inverted)</option>
                <option value="wmts">WMTS</option>
                <option value="arcgis-rest">ArcGIS REST (z/y/x)</option>
                <option value="wms">WMS (GetMap)</option>
                <option value="custom-rest">Custom REST</option>
              </select>

              <select
                value={customForm.role}
                onChange={(e) => setCustomForm({ ...customForm, role: e.target.value as MapRole })}
                className="bg-black/60 border border-white/10 rounded-xl px-2.5 py-2 text-zinc-200"
              >
                <option value="base">{t.map_role_base}</option>
                <option value="overlay">{t.map_overlay_layer_label}</option>
              </select>
            </div>

            {customForm.protocol === 'wms' && (
              <input
                value={customForm.wmsLayers}
                onChange={(e) => setCustomForm({ ...customForm, wmsLayers: e.target.value })}
                placeholder="WMS Layers parameter (e.g. layer_name)"
                className="w-full px-3 py-2 bg-black/60 border border-white/10 rounded-xl font-mono text-[11px] text-white"
              />
            )}

            <div className="grid grid-cols-3 gap-2">
              <select
                value={customForm.categoryId}
                onChange={(e) =>
                  setCustomForm({ ...customForm, categoryId: e.target.value as MapCategoryId })
                }
                className="col-span-1 bg-black/60 border border-white/10 rounded-xl px-2 py-2 text-[10px] text-zinc-200"
              >
                {MAP_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {getCategoryLabel(c.id, lang)}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={0}
                max={22}
                value={customForm.minZoom}
                onChange={(e) => setCustomForm({ ...customForm, minZoom: Number(e.target.value) })}
                placeholder="Min Z"
                className="px-2.5 py-2 bg-black/60 border border-white/10 rounded-xl font-mono text-white"
              />
              <input
                type="number"
                min={0}
                max={24}
                value={customForm.maxZoom}
                onChange={(e) => setCustomForm({ ...customForm, maxZoom: Number(e.target.value) })}
                placeholder="Max Z"
                className="px-2.5 py-2 bg-black/60 border border-white/10 rounded-xl font-mono text-white"
              />
            </div>

            <input
              value={customForm.attribution}
              onChange={(e) => setCustomForm({ ...customForm, attribution: e.target.value })}
              placeholder={t.attribution_placeholder}
              className="w-full px-3 py-2 bg-black/60 border border-white/10 rounded-xl text-white"
            />
          </div>

          {customError && <p className="text-[11px] text-red-400">{customError}</p>}

          {testResult && (
            <div
              className={cn(
                'p-2.5 rounded-xl border text-[11px]',
                testResult.ok
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-red-500/10 border-red-500/30 text-red-300'
              )}
            >
              {testResult.message}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleTestCustomUrl}
              disabled={isTestingUrl || !customForm.url.trim()}
              className="py-2.5 bg-white/8 hover:bg-white/14 border border-white/12 rounded-xl font-bold text-zinc-200 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {isTestingUrl && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {t.map_test_url}
            </button>
            <button
              onClick={handleSaveCustom}
              className="py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold cursor-pointer"
            >
              + {t.add_provider_btn}
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};
