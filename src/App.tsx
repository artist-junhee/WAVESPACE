/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  BookOpen,
  BookmarkPlus,
  Camera,
  Globe2,
  Layers,
  Map as MapIcon,
  Radio,
  Route,
  Settings,
  X,
  Zap,
} from 'lucide-react';

import {
  bearingToCompass,
  calculateBackBearing,
  calculateBearing,
  calculateDistance,
  cn,
  formatCoords,
  formatDistanceValue,
  latLngToMaidenhead,
  unitLabel,
} from '@/src/lib/utils';
import type { RadioFrequency } from '@/src/radio/stationTypes';
import type {
  CalculationResult,
  Coordinates,
  CustomMapEntry,
  DxReceptionLog,
  MapClickMode,
  MapOverlayOptions,
  MapTileProvider,
  RadioStation,
  StationDataset,
  StationRecord,
  ToastLevel,
  ToastMessage,
  UserSettings,
} from '@/src/types';
import {
  BUILTIN_MAP_PROVIDERS,
  DEFAULT_BASE_MAP_ID,
  buildAllMapProviders,
} from '@/src/maps/registry/mapRegistry';
import { resolveMapTileLayer } from '@/src/maps/adapters/urlAdapter';
import {
  fetchRainViewerMetadata,
  type RainViewerMetadata,
} from '@/src/maps/adapters/rainviewerService';
import { getOrCreateGoogleTileSession } from '@/src/maps/adapters/googleSessionAdapter';
import { resolveApiKey } from '@/src/maps/services/apiKeyService';
import { LANGUAGES, getTranslations } from '@/src/i18n';
import { resolveStationDisplay } from '@/src/i18n/multilingualNames';
import {
  DEFAULT_THEME,
  STORAGE_KEYS,
  buildBackupPayload,
  hydratePersistedState,
  parseBackupJson,
  safeSaveJson,
} from '@/src/services/storage';
import { buildStationCatalog } from '@/src/services/stationCatalog';
import { resolveLocationQuery } from '@/src/services/geocoding';
import {
  downloadTextFile,
  exportDxLogsToCsv,
  exportGeoJsonPathAndStations,
  exportMapSnapshotPng,
} from '@/src/services/mapExport';

import { WaveMap, type RenderableOverlay } from '@/src/components/map/WaveMap';
import { MapControls } from '@/src/components/map/MapControls';
import { StationInspector } from '@/src/components/map/StationInspector';
import { TimeOverlayControls } from '@/src/components/map/TimeOverlayControls';
import { DxPathPanel } from '@/src/components/panels/DxPathPanel';
import { StationsPanel } from '@/src/components/panels/StationsPanel';
import { DxLogPanel } from '@/src/components/panels/DxLogPanel';
import { SettingsModal } from '@/src/components/modals/SettingsModal';
import { SaveStationModal } from '@/src/components/modals/SaveStationModal';
import { DxLogModal } from '@/src/components/modals/DxLogModal';
import { ToastContainer } from '@/src/components/ToastContainer';

type WorkspaceTab = 'path' | 'stations' | 'log';

export default function App() {
  const [hydrated] = useState(() => hydratePersistedState());

  const [settings, setSettings] = useState<UserSettings>(hydrated.settings);
  const [stations, setStations] = useState<RadioStation[]>(hydrated.stations);
  const [history, setHistory] = useState<CalculationResult[]>(hydrated.history);
  const [customMaps, setCustomMaps] = useState<CustomMapEntry[]>(hydrated.customMaps);
  const [favorites, setFavorites] = useState<string[]>(hydrated.favorites);
  const [dxLogs, setDxLogs] = useState<DxReceptionLog[]>(hydrated.dxLogs);

  const t = useMemo(() => getTranslations(settings.lang), [settings.lang]);
  const isRtl = settings.lang === 'AR';

  // Responsive viewport state
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const isMobile = viewportWidth < 768;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024;

  // Navigation & overlay state
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('path');
  const [mobileSheetTab, setMobileSheetTab] = useState<WorkspaceTab | null>(null);

  // DX measurement state
  const [p1, setP1] = useState<Coordinates | null>(null);
  const [p2, setP2] = useState<Coordinates | null>(null);
  const [p1Label, setP1Label] = useState<string | undefined>(undefined);
  const [p2Label, setP2Label] = useState<string | undefined>(undefined);
  const [clickMode, setClickMode] = useState<MapClickMode>('auto');
  const [selectedStation, setSelectedStation] = useState<StationRecord | null>(null);

  // Modals & async statuses
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [saveModalTarget, setSaveModalTarget] = useState<{
    open: boolean;
    coords: Coordinates | null;
    editing: RadioStation | null;
  }>({ open: false, coords: null, editing: null });
  const [dxLogModalState, setDxLogModalState] = useState<{
    open: boolean;
    prefillStation: StationRecord | null;
    prefillFrequency?: RadioFrequency | null;
  }>({ open: false, prefillStation: null, prefillFrequency: null });

  const [searchingTarget, setSearchingTarget] = useState<'p1' | 'p2' | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isTrackingLocation, setIsTrackingLocation] = useState(false);
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [tileHealth, setTileHealth] = useState<
    'ok' | 'error' | 'auth_required' | 'loading' | 'unsupported'
  >('ok');
  const [overlayErrors, setOverlayErrors] = useState<Record<string, boolean>>({});
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Dynamic map adapter state (RainViewer live frames + Google Official session tokens)
  const [rainviewerMeta, setRainviewerMeta] = useState<RainViewerMetadata | null>(null);
  const [rainviewerFrameIndex, setRainviewerFrameIndex] = useState(0);
  const [isRadarPlaying, setIsRadarPlaying] = useState(false);
  const [googleSessions, setGoogleSessions] = useState<Record<string, string>>({});

  const mapRef = useRef<L.Map | null>(null);
  const mapStageRef = useRef<HTMLDivElement>(null);
  const watchIdRef = useRef<number | null>(null);
  const searchAbortRef = useRef<AbortController | null>(null);

  const pushToast = useCallback((level: ToastLevel, title: string, detail?: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, level, title, detail }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  useEffect(() => {
    if (hydrated.corruptedKeys.length > 0) {
      pushToast('warning', t.storage_recovered, hydrated.corruptedKeys.join(', '));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync HTML lang & data-language attribute (activates scoped ko-KP visual profile cleanly)
  useEffect(() => {
    const htmlLangMap: Record<string, string> = {
      KR: 'ko',
      KP: 'ko-KP',
      EN: 'en',
      JP: 'ja',
      CN: 'zh-Hans',
      TW: 'zh-Hant',
      ES: 'es',
      FR: 'fr',
      IT: 'it',
      DE: 'de',
      RU: 'ru',
      ID: 'id',
      HI: 'hi',
      PH: 'fil',
      VN: 'vi',
      AR: 'ar',
      PT: 'pt',
      LA: 'la',
    };
    const dataLangMap: Record<string, string> = {
      KR: 'ko-KR',
      KP: 'ko-KP',
      EN: 'en',
      JP: 'ja',
      CN: 'zh-CN',
      TW: 'zh-TW',
    };
    document.documentElement.lang = htmlLangMap[settings.lang] || 'en';
    document.documentElement.dataset.language = dataLangMap[settings.lang] || htmlLangMap[settings.lang] || 'en';
  }, [settings.lang]);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      searchAbortRef.current?.abort();
    };
  }, []);

  // Persist state safely
  useEffect(() => {
    const res = safeSaveJson(STORAGE_KEYS.SETTINGS, settings);
    if (!res.ok) {
      pushToast(
        'error',
        settings.lang === 'KP' ? '체계설정을 보관할수 없습니다' : 'Failed to persist settings',
        res.error
      );
    }
  }, [settings, pushToast]);

  useEffect(() => {
    const res = safeSaveJson(STORAGE_KEYS.STATIONS, stations);
    if (!res.ok) {
      pushToast(
        'error',
        settings.lang === 'KP'
          ? '개인 방송국 목록을 보관할수 없습니다'
          : 'Failed to persist personal stations',
        res.error
      );
    }
  }, [stations, pushToast, settings.lang]);

  useEffect(() => {
    safeSaveJson(STORAGE_KEYS.HISTORY, history);
  }, [history]);

  useEffect(() => {
    safeSaveJson(STORAGE_KEYS.CUSTOM_MAPS, customMaps);
  }, [customMaps]);

  useEffect(() => {
    safeSaveJson(STORAGE_KEYS.FAVORITES, favorites);
  }, [favorites]);

  useEffect(() => {
    safeSaveJson(STORAGE_KEYS.DX_LOGS, dxLogs);
  }, [dxLogs]);

  // Global Map Registry (22 built-in providers + user custom maps)
  const allProviders = useMemo(() => buildAllMapProviders(customMaps), [customMaps]);

  const activeProvider = useMemo(() => {
    return (
      allProviders.find((p) => p.id === settings.activeProviderId) ||
      BUILTIN_MAP_PROVIDERS.find((p) => p.id === DEFAULT_BASE_MAP_ID) ||
      BUILTIN_MAP_PROVIDERS[0]
    );
  }, [allProviders, settings.activeProviderId]);

  const activeOverlayProviders = useMemo(() => {
    return settings.activeOverlays
      .map((ov) => {
        const prov = allProviders.find((p) => p.id === ov.providerId);
        return prov ? { ov, prov } : null;
      })
      .filter((x): x is { ov: (typeof settings.activeOverlays)[number]; prov: MapTileProvider } => x !== null);
  }, [settings.activeOverlays, allProviders]);

  const needsRainViewer = useMemo(
    () =>
      activeProvider.supportsTime === 'rainviewer-frame' ||
      activeOverlayProviders.some(({ prov }) => prov.supportsTime === 'rainviewer-frame'),
    [activeProvider, activeOverlayProviders]
  );

  const needsGibsDate = useMemo(
    () =>
      activeProvider.supportsTime === 'gibs-date' ||
      activeOverlayProviders.some(({ prov }) => prov.supportsTime === 'gibs-date'),
    [activeProvider, activeOverlayProviders]
  );

  // Fetch RainViewer live metadata when needed
  const loadRainViewer = useCallback(
    async (force = false) => {
      const res = await fetchRainViewerMetadata(force);
      if ('data' in res) {
        setRainviewerMeta(res.data);
        const total = res.data.past.length + res.data.nowcast.length;
        if (total > 0) setRainviewerFrameIndex(Math.max(0, res.data.past.length - 1));
      } else {
        pushToast('warning', 'RainViewer unavailable', res.error);
      }
    },
    [pushToast]
  );

  useEffect(() => {
    if (needsRainViewer && !rainviewerMeta) {
      loadRainViewer(false);
    }
    if (!needsRainViewer && isRadarPlaying) {
      setIsRadarPlaying(false);
    }
  }, [needsRainViewer, rainviewerMeta, isRadarPlaying, loadRainViewer]);

  // RainViewer playback animation timer
  useEffect(() => {
    if (!isRadarPlaying || !rainviewerMeta) return;
    const total = rainviewerMeta.past.length + rainviewerMeta.nowcast.length;
    if (total <= 1) return;
    const id = window.setInterval(() => {
      setRainviewerFrameIndex((prev) => (prev + 1) % total);
    }, 800);
    return () => window.clearInterval(id);
  }, [isRadarPlaying, rainviewerMeta]);

  // Official Google Map Tiles API v1 session creation when selected & key present
  useEffect(() => {
    const mapTypes = new Set<'roadmap' | 'satellite' | 'terrain'>();
    if (activeProvider.googleMapType) mapTypes.add(activeProvider.googleMapType);
    activeOverlayProviders.forEach(({ prov }) => {
      if (prov.googleMapType) mapTypes.add(prov.googleMapType);
    });
    if (mapTypes.size === 0) return;

    const key = resolveApiKey('GOOGLE_MAPS_API_KEY', settings.apiKeys);
    if (!key) return;

    mapTypes.forEach((mt) => {
      getOrCreateGoogleTileSession(key, mt, settings.lang).then((res) => {
        if ('session' in res) {
          setGoogleSessions((prev) => ({ ...prev, [mt]: res.session.session }));
        } else {
          pushToast('error', 'Google Map Tiles API', res.error);
        }
      });
    });
  }, [activeProvider, activeOverlayProviders, settings.apiKeys, settings.lang, pushToast]);

  // Protocol-aware tile URL resolution
  const resolutionContext = useMemo(
    () => ({
      apiKeys: settings.apiKeys,
      appLang: settings.lang,
      gibsDate: settings.gibsDate || 'default',
      rainviewerMeta,
      rainviewerFrameIndex,
      googleSessions,
    }),
    [
      settings.apiKeys,
      settings.lang,
      settings.gibsDate,
      rainviewerMeta,
      rainviewerFrameIndex,
      googleSessions,
    ]
  );

  const resolvedBaseLayer = useMemo(
    () => resolveMapTileLayer(activeProvider, resolutionContext),
    [activeProvider, resolutionContext]
  );

  const renderableOverlays = useMemo<RenderableOverlay[]>(
    () =>
      activeOverlayProviders.map(({ ov, prov }) => ({
        provider: prov,
        resolved: resolveMapTileLayer(prov, resolutionContext),
        visible: ov.visible,
        opacity: ov.opacity,
      })),
    [activeOverlayProviders, resolutionContext]
  );

  // Unified validated 161+ station catalog
  const catalog = useMemo(() => buildStationCatalog(stations), [stations]);
  const favoritesSet = useMemo(() => new Set(favorites), [favorites]);

  const visibleStations = useMemo(() => {
    if (!settings.mapOptions.showStations) return [];
    const vis = settings.mapOptions.visibleDatasets;
    return catalog.filter((st) => vis[st.dataset]);
  }, [catalog, settings.mapOptions.showStations, settings.mapOptions.visibleDatasets]);

  // Geodesic calculation result
  const result = useMemo<CalculationResult | null>(() => {
    if (!p1 || !p2) return null;
    const distKm = calculateDistance(p1.lat, p1.lng, p2.lat, p2.lng);
    const bearing = calculateBearing(p1.lat, p1.lng, p2.lat, p2.lng);
    const backBearing = calculateBackBearing(p1.lat, p1.lng, p2.lat, p2.lng);
    return {
      id: `${p1.lat.toFixed(5)}-${p1.lng.toFixed(5)}-${p2.lat.toFixed(5)}-${p2.lng.toFixed(5)}`,
      p1,
      p2,
      p1Label,
      p2Label,
      distanceKm: distKm,
      distanceMiles: distKm * 0.621371,
      bearing,
      backBearing,
      timestamp: Date.now(),
    };
  }, [p1, p2, p1Label, p2Label]);

  useEffect(() => {
    if (!result) return;
    setHistory((prev) => {
      if (prev[0]?.id === result.id) return prev;
      const filtered = prev.filter((item) => item.id !== result.id);
      return [result, ...filtered].slice(0, 50);
    });
  }, [result]);

  // Settings & Map Layer Callbacks
  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateMapOptions = useCallback((patch: Partial<MapOverlayOptions>) => {
    setSettings((prev) => ({
      ...prev,
      mapOptions: { ...prev.mapOptions, ...patch },
    }));
  }, []);

  const toggleDatasetVisibility = useCallback((ds: StationDataset) => {
    setSettings((prev) => ({
      ...prev,
      mapOptions: {
        ...prev.mapOptions,
        visibleDatasets: {
          ...prev.mapOptions.visibleDatasets,
          [ds]: !prev.mapOptions.visibleDatasets[ds],
        },
      },
    }));
  }, []);

  const handleSelectBaseMap = useCallback((provider: MapTileProvider) => {
    setSettings((prev) => ({
      ...prev,
      activeProviderId: provider.id,
      recentMapIds: [provider.id, ...prev.recentMapIds.filter((id) => id !== provider.id)].slice(0, 12),
    }));
  }, []);

  const handleToggleOverlay = useCallback((provider: MapTileProvider) => {
    setSettings((prev) => {
      const exists = prev.activeOverlays.some((o) => o.providerId === provider.id);
      const nextOverlays = exists
        ? prev.activeOverlays.filter((o) => o.providerId !== provider.id)
        : [
            ...prev.activeOverlays,
            {
              providerId: provider.id,
              visible: true,
              opacity: provider.defaultOpacity ?? 0.75,
            },
          ];
      return {
        ...prev,
        activeOverlays: nextOverlays,
        recentMapIds: [provider.id, ...prev.recentMapIds.filter((id) => id !== provider.id)].slice(0, 12),
      };
    });
  }, []);

  const handleToggleOverlayVisible = useCallback((providerId: string) => {
    setSettings((prev) => ({
      ...prev,
      activeOverlays: prev.activeOverlays.map((o) =>
        o.providerId === providerId ? { ...o, visible: !o.visible } : o
      ),
    }));
  }, []);

  const handleSetOverlayOpacity = useCallback((providerId: string, opacity: number) => {
    setSettings((prev) => ({
      ...prev,
      activeOverlays: prev.activeOverlays.map((o) =>
        o.providerId === providerId ? { ...o, opacity } : o
      ),
    }));
  }, []);

  const handleMoveOverlay = useCallback((providerId: string, dir: 'up' | 'down') => {
    setSettings((prev) => {
      const idx = prev.activeOverlays.findIndex((o) => o.providerId === providerId);
      if (idx < 0) return prev;
      const target = dir === 'up' ? idx - 1 : idx + 1;
      if (target < 0 || target >= prev.activeOverlays.length) return prev;
      const next = [...prev.activeOverlays];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return { ...prev, activeOverlays: next };
    });
  }, []);

  const handleClearOverlays = useCallback(() => {
    setSettings((prev) => ({ ...prev, activeOverlays: [] }));
    setOverlayErrors({});
  }, []);

  const handleToggleFavoriteMap = useCallback((providerId: string) => {
    setSettings((prev) => ({
      ...prev,
      favoriteMapIds: prev.favoriteMapIds.includes(providerId)
        ? prev.favoriteMapIds.filter((id) => id !== providerId)
        : [providerId, ...prev.favoriteMapIds],
    }));
  }, []);

  const handleOverlayError = useCallback((providerId: string, hasError: boolean) => {
    setOverlayErrors((prev) => {
      if (prev[providerId] === hasError) return prev;
      return { ...prev, [providerId]: hasError };
    });
  }, []);

  // DX Coordinate & Station Callbacks
  const handleSetP1 = useCallback((coords: Coordinates | null, label?: string) => {
    setP1(coords);
    setP1Label(coords ? label : undefined);
  }, []);

  const handleSetP2 = useCallback((coords: Coordinates | null, label?: string) => {
    setP2(coords);
    setP2Label(coords ? label : undefined);
  }, []);

  const handleSwapPoints = useCallback(() => {
    setP1(p2);
    setP2(p1);
    setP1Label(p2Label);
    setP2Label(p1Label);
  }, [p1, p2, p1Label, p2Label]);

  const focusCoords = useCallback((coords: Coordinates, zoom = 12) => {
    mapRef.current?.flyTo([coords.lat, coords.lng], zoom, { duration: 0.8 });
  }, []);

  const fitActivePath = useCallback(() => {
    if (!p1 || !p2 || !mapRef.current) return;
    const bounds = L.latLngBounds([p1.lat, p1.lng], [p2.lat, p2.lng]);
    mapRef.current.fitBounds(bounds, { padding: [64, 64], maxZoom: 14 });
  }, [p1, p2]);

  const copyToClipboard = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        pushToast('success', t.copied_toast, text);
      } catch {
        pushToast('error', 'Clipboard unavailable');
      }
    },
    [pushToast, t.copied_toast]
  );

  const handleSearchQuery = useCallback(
    async (query: string, target: 'p1' | 'p2') => {
      if (!query.trim()) return;
      searchAbortRef.current?.abort();
      const controller = new AbortController();
      searchAbortRef.current = controller;
      setSearchingTarget(target);

      const outcome = await resolveLocationQuery(query, catalog, controller.signal, settings.lang);
      setSearchingTarget(null);

      if ('error' in outcome) {
        if (outcome.error.code === 'not_found') {
          pushToast('warning', t.search_not_found, query);
        } else if (outcome.error.code !== 'empty') {
          pushToast('error', t.search_error, outcome.error.message);
        }
        return;
      }

      const { coords, label } = outcome.result;
      if (target === 'p1') handleSetP1(coords, label);
      else handleSetP2(coords, label);
      focusCoords(coords, 12);
    },
    [catalog, focusCoords, handleSetP1, handleSetP2, pushToast, settings.lang, t.search_error, t.search_not_found]
  );

  const locateUser = useCallback(
    (setAsPointA: boolean) => {
      if (!navigator.geolocation) {
        pushToast('error', t.gps_unsupported);
        return;
      }
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsLocating(false);
          const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setUserLocation(coords);
          if (setAsPointA) handleSetP1(coords, 'GPS');
          focusCoords(coords, 14);
        },
        (err) => {
          setIsLocating(false);
          pushToast('error', t.gps_denied, err.message);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    },
    [focusCoords, handleSetP1, pushToast, t.gps_denied, t.gps_unsupported]
  );

  const toggleTracking = useCallback(() => {
    if (isTrackingLocation) {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
      setIsTrackingLocation(false);
      pushToast('info', t.tracking_off);
      return;
    }

    if (!navigator.geolocation) {
      pushToast('error', t.gps_unsupported);
      return;
    }

    setIsTrackingLocation(true);
    pushToast('info', t.tracking_on);
    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      (err) => {
        setIsTrackingLocation(false);
        if (watchIdRef.current !== null) {
          navigator.geolocation.clearWatch(watchIdRef.current);
          watchIdRef.current = null;
        }
        pushToast('error', t.gps_denied, err.message);
      },
      { enableHighAccuracy: true, maximumAge: 5000 }
    );
  }, [isTrackingLocation, pushToast, t.gps_denied, t.gps_unsupported, t.tracking_off, t.tracking_on]);

  const toggleFavorite = useCallback((stationId: string) => {
    setFavorites((prev) =>
      prev.includes(stationId) ? prev.filter((id) => id !== stationId) : [...prev, stationId]
    );
  }, []);

  const handleSelectStationOnMap = useCallback((st: StationRecord) => {
    setSelectedStation(st);
  }, []);

  const handleStationAsTx = useCallback(
    (st: StationRecord) => {
      const disp = resolveStationDisplay(st, settings.lang);
      handleSetP2(st.location, disp.primaryName);
      setSelectedStation(st);
      if (p1 && mapRef.current) {
        const bounds = L.latLngBounds([p1.lat, p1.lng], [st.location.lat, st.location.lng]);
        mapRef.current.fitBounds(bounds, { padding: [70, 70], maxZoom: 13 });
      } else {
        focusCoords(st.location, st.dataset === 'shortwave' ? 8 : 12);
      }
      if (isMobile) setMobileSheetTab(null);
    },
    [focusCoords, handleSetP2, isMobile, p1, settings.lang]
  );

  const handleStationAsRx = useCallback(
    (st: StationRecord) => {
      const disp = resolveStationDisplay(st, settings.lang);
      handleSetP1(st.location, disp.primaryName);
      focusCoords(st.location, 12);
      if (isMobile) setMobileSheetTab(null);
    },
    [focusCoords, handleSetP1, isMobile, settings.lang]
  );

  const handleSavePersonalStation = useCallback(
    (data: Omit<RadioStation, 'id' | 'createdAt'>, existingId?: string) => {
      if (existingId) {
        setStations((prev) => prev.map((s) => (s.id === existingId ? { ...s, ...data } : s)));
      } else {
        const created: RadioStation = {
          ...data,
          id: `st-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          createdAt: Date.now(),
        };
        setStations((prev) => [created, ...prev]);
      }
      setSaveModalTarget({ open: false, coords: null, editing: null });
      pushToast('success', t.save_db, data.name);
    },
    [pushToast, t.save_db]
  );

  const handleDeletePersonalStation = useCallback((rawId: string) => {
    setStations((prev) => prev.filter((s) => s.id !== rawId));
    setFavorites((prev) => prev.filter((id) => id !== `user:${rawId}`));
    setSelectedStation((prev) => (prev?.rawUserStationId === rawId ? null : prev));
  }, []);

  const handleSaveDxLog = useCallback(
    (entry: Omit<DxReceptionLog, 'id' | 'createdAt'>) => {
      const created: DxReceptionLog = {
        ...entry,
        id: `dx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: Date.now(),
      };
      setDxLogs((prev) => [created, ...prev]);
      setDxLogModalState({ open: false, prefillStation: null });
      pushToast('success', t.dx_log_new, `${entry.stationName} (${entry.frequency || entry.mode})`);
    },
    [pushToast, t.dx_log_new]
  );

  const handlePlotDxLog = useCallback(
    (log: DxReceptionLog) => {
      handleSetP1(log.rxLocation, log.rxLabel || 'RX');
      handleSetP2(log.txLocation, log.stationName);
      if (mapRef.current) {
        const bounds = L.latLngBounds(
          [log.rxLocation.lat, log.rxLocation.lng],
          [log.txLocation.lat, log.txLocation.lng]
        );
        mapRef.current.fitBounds(bounds, { padding: [70, 70], maxZoom: 13 });
      }
      if (isMobile) setMobileSheetTab(null);
    },
    [handleSetP1, handleSetP2, isMobile]
  );

  const handleExportPng = useCallback(async () => {
    if (!mapRef.current || !mapStageRef.current || isCapturing) return;
    setIsCapturing(true);
    const res = await exportMapSnapshotPng({
      map: mapRef.current,
      container: mapStageRef.current,
      p1,
      p2,
      p1Label,
      p2Label,
      lineColor: settings.theme.lineColor,
      primaryColor: settings.theme.primaryColor,
      distanceUnit: settings.distanceUnit,
      showDistanceOnExport: settings.mapOptions.showDistanceOnExport,
      showGreatCircle: settings.mapOptions.showGreatCircle,
      visibleStations,
      providerName: activeProvider.name,
      tileFilter: activeProvider.tileFilter,
    });
    setIsCapturing(false);

    if (!res.ok) {
      pushToast('error', 'Export failed', res.error);
    } else if (res.corsRestrictedTiles) {
      pushToast('warning', t.export_success, t.export_cors_notice);
    } else {
      pushToast('success', t.export_success);
    }
  }, [
    activeProvider.name,
    activeProvider.tileFilter,
    isCapturing,
    p1,
    p1Label,
    p2,
    p2Label,
    pushToast,
    settings.distanceUnit,
    settings.mapOptions.showDistanceOnExport,
    settings.mapOptions.showGreatCircle,
    settings.theme.lineColor,
    settings.theme.primaryColor,
    t.export_cors_notice,
    t.export_success,
    visibleStations,
  ]);

  const handleExportGeoJson = useCallback(() => {
    exportGeoJsonPathAndStations(p1, p2, visibleStations, settings.lang);
    pushToast('success', t.export_geojson);
  }, [p1, p2, pushToast, settings.lang, t.export_geojson, visibleStations]);

  const handleExportBackup = useCallback(() => {
    const payload = buildBackupPayload({
      settings,
      stations,
      favorites,
      history,
      dxLogs,
      customMaps,
    });
    downloadTextFile(
      `wavespace-backup-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    pushToast('success', t.export_backup);
  }, [customMaps, dxLogs, favorites, history, pushToast, settings, stations, t.export_backup]);

  const handleImportBackup = useCallback(
    (jsonText: string) => {
      const parsed = parseBackupJson(jsonText);
      if (!parsed.valid) {
        pushToast('error', t.backup_invalid, parsed.error);
        return;
      }
      setStations(parsed.stations);
      setFavorites(parsed.favorites);
      setHistory(parsed.history);
      setDxLogs(parsed.dxLogs);
      setCustomMaps(parsed.customMaps);
      if (parsed.settings) {
        setSettings((prev) => ({
          ...prev,
          ...parsed.settings,
          theme: { ...prev.theme, ...(parsed.settings?.theme || {}) },
          mapOptions: {
            ...prev.mapOptions,
            ...(parsed.settings?.mapOptions || {}),
            visibleDatasets: {
              ...prev.mapOptions.visibleDatasets,
              ...(parsed.settings?.mapOptions?.visibleDatasets || {}),
            },
          },
        }));
      }
      pushToast(
        'success',
        t.backup_restored,
        `${parsed.stations.length} stations · ${parsed.dxLogs.length} DX logs · ${parsed.history.length} history`
      );
    },
    [pushToast, t.backup_invalid, t.backup_restored]
  );

  const renderPanelContent = (tab: WorkspaceTab) => {
    if (tab === 'path') {
      return (
        <DxPathPanel
          p1={p1}
          p2={p2}
          p1Label={p1Label}
          p2Label={p2Label}
          onSetP1={handleSetP1}
          onSetP2={handleSetP2}
          onSwapPoints={handleSwapPoints}
          onUseGpsForP1={() => locateUser(true)}
          isLocating={isLocating}
          onSearchQuery={handleSearchQuery}
          searchingTarget={searchingTarget}
          clickMode={clickMode}
          onClickModeChange={setClickMode}
          result={result}
          distanceUnit={settings.distanceUnit}
          onChangeUnit={(u) => updateSettings({ distanceUnit: u })}
          showLongPath={settings.mapOptions.showLongPath}
          onToggleLongPath={() =>
            updateMapOptions({ showLongPath: !settings.mapOptions.showLongPath })
          }
          history={history}
          onSelectHistory={(h) => {
            handleSetP1(h.p1, h.p1Label);
            handleSetP2(h.p2, h.p2Label);
            if (mapRef.current) {
              const bounds = L.latLngBounds([h.p1.lat, h.p1.lng], [h.p2.lat, h.p2.lng]);
              mapRef.current.fitBounds(bounds, { padding: [64, 64], maxZoom: 13 });
            }
            if (isMobile) setMobileSheetTab(null);
          }}
          onDeleteHistoryItem={(id) => setHistory((prev) => prev.filter((item) => item.id !== id))}
          onClearHistory={() => setHistory([])}
          onOpenSaveStation={() =>
            setSaveModalTarget({ open: true, coords: p2 || p1, editing: null })
          }
          onOpenLogDx={() => setDxLogModalState({ open: true, prefillStation: null })}
          onExportPng={handleExportPng}
          onExportGeoJson={handleExportGeoJson}
          onFitPath={fitActivePath}
          onCopyText={copyToClipboard}
          catalog={catalog}
          onFocusCoords={focusCoords}
          lang={settings.lang}
          t={t}
        />
      );
    }

    if (tab === 'stations') {
      return (
        <StationsPanel
          catalog={catalog}
          favoritesSet={favoritesSet}
          onToggleFavorite={toggleFavorite}
          onSelectStationAsTx={handleStationAsTx}
          onInspectStation={(st) => {
            setSelectedStation(st);
            focusCoords(st.location, st.dataset === 'shortwave' ? 7 : 12);
            if (isMobile) setMobileSheetTab(null);
          }}
          onAddPersonalStation={() =>
            setSaveModalTarget({ open: true, coords: p2 || p1, editing: null })
          }
          onDeletePersonalStation={handleDeletePersonalStation}
          referencePoint={p1 || userLocation}
          distanceUnit={settings.distanceUnit}
          lang={settings.lang}
          t={t}
        />
      );
    }

    return (
      <DxLogPanel
        logs={dxLogs}
        distanceUnit={settings.distanceUnit}
        onNewLog={() => setDxLogModalState({ open: true, prefillStation: null })}
        onPlotLog={handlePlotDxLog}
        onDeleteLog={(id) => setDxLogs((prev) => prev.filter((l) => l.id !== id))}
        onExportCsv={() => {
          exportDxLogsToCsv(dxLogs);
          pushToast('success', t.export_csv);
        }}
        t={t}
      />
    );
  };

  const navTabs: {
    id: WorkspaceTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'path', label: t.tab_dx_path, icon: Route },
    { id: 'stations', label: t.tab_stations, icon: Radio, badge: catalog.length },
    { id: 'log', label: t.tab_dx_log, icon: BookOpen, badge: dxLogs.length || undefined },
  ];

  const hasCustomFont =
    Boolean(settings.theme.fontFamily) &&
    settings.theme.fontFamily !== DEFAULT_THEME.fontFamily;

  return (
    <div
      className="flex h-screen w-screen bg-[#09090b] text-zinc-200 overflow-hidden relative select-none"
      style={hasCustomFont ? { fontFamily: settings.theme.fontFamily } : undefined}
    >
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Tablet Sidebar Backdrop */}
      <AnimatePresence>
        {isTablet && isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[960]"
          />
        )}
      </AnimatePresence>

      {/* Desktop & Tablet Workspace Sidebar */}
      <AnimatePresence initial={false}>
        {!isMobile && isSidebarOpen && (
          <motion.aside
            dir={isRtl ? 'rtl' : 'ltr'}
            initial={{ x: -360, opacity: 0.7 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -360, opacity: 0.7 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className={cn(
              'bg-[#111115] border-r border-white/10 flex flex-col z-[970] shadow-2xl shrink-0 select-text',
              isTablet ? 'fixed inset-y-0 left-0 w-[340px]' : 'w-[360px] relative'
            )}
          >
            {/* Brand Header */}
            <div className="px-4 pt-4 pb-3 border-b border-white/8 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-orange-500/25 shrink-0">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h1 className="font-black text-white tracking-tight text-lg italic leading-none">
                      {t.title}
                    </h1>
                    <p className="text-[10px] text-zinc-500 truncate mt-0.5">{t.subtitle}</p>
                  </div>
                </div>

                {/* Compact Language Selector */}
                <div className="flex items-center gap-1 bg-black/50 border border-white/10 rounded-lg px-2 py-1 shrink-0">
                  <Globe2 className="w-3 h-3 text-zinc-500" />
                  <select
                    aria-label={t.language}
                    value={settings.lang}
                    onChange={(e) => updateSettings({ lang: e.target.value })}
                    className="bg-transparent text-[11px] font-semibold text-zinc-300 focus:outline-none cursor-pointer max-w-[92px]"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l.code} value={l.code} className="bg-[#111115] text-zinc-200">
                        {l.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dedicated Official Cultural Korean Banner — rendered ONLY in KP mode */}
              {settings.lang === 'KP' && (
                <div className="kp-official-banner rounded-md px-2.5 py-1.5 flex items-center justify-between gap-2 text-[10px]">
                  <span className="font-bold tracking-wide truncate">
                    ★ 문화어 공식 전산체계
                  </span>
                  <button
                    onClick={() => setSettingsOpen(true)}
                    className="text-[10px] font-bold underline decoration-[#C7A45A] text-[#C7A45A] hover:text-white shrink-0 cursor-pointer"
                  >
                    리용 안내서
                  </button>
                </div>
              )}

              {/* 3-Tab Workspace Navigation */}
              <div className="grid grid-cols-3 gap-1 bg-black/50 p-1 rounded-xl border border-white/6">
                {navTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        'py-2 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer whitespace-nowrap',
                        active
                          ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                      )}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{tab.label}</span>
                      {tab.id === 'log' && tab.badge !== undefined && (
                        <span
                          className={cn(
                            'text-[9px] font-mono px-1 rounded',
                            active ? 'bg-black/25 text-white' : 'bg-white/8 text-zinc-400'
                          )}
                        >
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Workspace Tab Body */}
            <div className="flex-1 overflow-y-auto ws-scroll p-4">
              {renderPanelContent(activeTab)}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-white/8 bg-black/25 flex items-center justify-between gap-2">
              <button
                onClick={() => setSettingsOpen(true)}
                className="flex-1 py-2.5 bg-white/[0.05] hover:bg-white/[0.1] border border-white/8 rounded-xl text-xs font-bold flex items-center justify-center gap-2 text-zinc-200 transition-colors cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5 text-orange-400" />
                {t.config}
              </button>
              <button
                onClick={handleExportPng}
                disabled={isCapturing}
                title={t.export_png}
                className="py-2.5 px-3 bg-white/[0.05] hover:bg-white/[0.1] border border-white/8 rounded-xl text-zinc-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Map Stage */}
      <main
        className={cn('flex-1 relative bg-[#09090b] overflow-hidden', isMobile && 'pb-16')}
        ref={mapStageRef}
        dir="ltr"
      >
        <WaveMap
          mapRef={mapRef}
          activeProvider={activeProvider}
          resolvedBaseLayer={resolvedBaseLayer}
          activeOverlays={renderableOverlays}
          p1={p1}
          p2={p2}
          p1Label={p1Label}
          p2Label={p2Label}
          onP1Change={handleSetP1}
          onP2Change={handleSetP2}
          clickMode={clickMode}
          lineColor={settings.theme.lineColor}
          primaryColor={settings.theme.primaryColor}
          userLocation={userLocation}
          mapOptions={settings.mapOptions}
          visibleStations={visibleStations}
          selectedStationId={selectedStation?.id || null}
          favoritesSet={favoritesSet}
          onSelectStation={handleSelectStationOnMap}
          onTileHealthChange={setTileHealth}
          onOverlayError={handleOverlayError}
          lang={settings.lang}
          t={t}
          isMobile={isMobile}
        />

        {/* Mobile Compact Top Header Bar */}
        {isMobile && (
          <div className="absolute top-3 inset-x-3 z-[920] flex items-center justify-between gap-2 pointer-events-none">
            <div className="pointer-events-auto bg-[#111115]/92 backdrop-blur-xl border border-white/12 rounded-2xl px-3 py-2 flex items-center gap-2 shadow-xl max-w-[65%]">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shrink-0">
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-black text-white italic leading-none">{t.title}</div>
                <div className="text-[10px] font-mono text-zinc-400 truncate mt-0.5">
                  {result
                    ? `${formatDistanceValue(result.distanceKm, settings.distanceUnit, 1)} ${unitLabel(settings.distanceUnit)} · ${result.bearing.toFixed(0)}°`
                    : activeProvider.name}
                </div>
              </div>
            </div>

            <div className="pointer-events-auto flex items-center gap-1.5">
              <button
                onClick={handleExportPng}
                disabled={isCapturing}
                aria-label={t.export_png}
                className="w-9 h-9 bg-[#111115]/92 backdrop-blur-xl border border-white/12 rounded-xl flex items-center justify-center text-zinc-200 shadow-lg cursor-pointer"
              >
                <Camera className="w-4 h-4" />
              </button>
              <select
                aria-label={t.language}
                value={settings.lang}
                onChange={(e) => updateSettings({ lang: e.target.value })}
                className="h-9 bg-[#111115]/92 backdrop-blur-xl border border-white/12 rounded-xl px-2.5 py-0 text-[11px] font-bold text-zinc-200 shadow-lg leading-9"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-[#111115]">
                    {l.code}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Desktop Top-Left Status & Active Provider Pill */}
        {!isMobile && (
          <div className="absolute top-4 left-4 z-[900] flex flex-col gap-2 max-w-md pointer-events-none">
            <div className="pointer-events-auto inline-flex items-center gap-2 bg-[#111115]/88 backdrop-blur-xl border border-white/10 rounded-xl px-3 py-1.5 text-[11px] shadow-lg self-start">
              <span
                className={cn(
                  'w-2 h-2 rounded-full shrink-0',
                  tileHealth === 'ok'
                    ? 'bg-emerald-400'
                    : tileHealth === 'loading'
                      ? 'bg-sky-400 animate-pulse'
                      : 'bg-amber-400'
                )}
              />
              <span className="font-bold text-zinc-200">{activeProvider.name}</span>
              <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-white/8 text-zinc-400">
                {activeProvider.protocol}
              </span>
              {settings.activeOverlays.length > 0 && (
                <>
                  <span className="text-white/15">|</span>
                  <span className="text-sky-300 font-mono flex items-center gap-1">
                    <Layers className="w-3 h-3" />+{settings.activeOverlays.length}
                  </span>
                </>
              )}
              <span className="text-white/15">|</span>
              <span className="text-zinc-400 font-mono">
                {visibleStations.length} {t.tab_stations}
              </span>
            </div>

            {/* Tile Auth / Error Recovery Banner */}
            {(tileHealth === 'auth_required' ||
              tileHealth === 'error' ||
              tileHealth === 'unsupported') && (
              <div className="pointer-events-auto bg-[#161214]/96 backdrop-blur-xl border border-amber-500/40 rounded-2xl p-3 shadow-2xl space-y-2">
                <div className="flex items-start gap-2 text-xs text-amber-200">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    {tileHealth === 'auth_required'
                      ? `${t.provider_auth_needed} (${activeProvider.apiKeyName || 'API_KEY'})`
                      : tileHealth === 'unsupported'
                        ? resolvedBaseLayer.status === 'unsupported'
                          ? resolvedBaseLayer.reason
                          : 'Unsupported tile format for raster view.'
                        : t.provider_tile_error}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {tileHealth === 'auth_required' && (
                    <button
                      onClick={() => setSettingsOpen(true)}
                      className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 rounded-lg text-[11px] font-bold cursor-pointer"
                    >
                      {t.config}
                    </button>
                  )}
                  <button
                    onClick={() => updateSettings({ activeProviderId: DEFAULT_BASE_MAP_ID })}
                    className="px-2.5 py-1 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-[11px] font-bold cursor-pointer"
                  >
                    {t.fallback_to_default}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Dynamic Time Controls for RainViewer Radar & NASA GIBS Date */}
        <TimeOverlayControls
          showRainViewer={needsRainViewer}
          rainviewerMeta={rainviewerMeta}
          rainviewerFrameIndex={rainviewerFrameIndex}
          isRadarPlaying={isRadarPlaying}
          onFrameIndexChange={setRainviewerFrameIndex}
          onToggleRadarPlay={() => setIsRadarPlaying((p) => !p)}
          onRefreshRainViewer={() => loadRainViewer(true)}
          showGibsDate={needsGibsDate}
          gibsDate={settings.gibsDate || 'default'}
          onGibsDateChange={(d) => updateSettings({ gibsDate: d })}
          t={t}
          isMobile={isMobile}
        />

        {/* Right Floating Map Controls & Global Map Catalog Explorer */}
        <MapControls
          isMobile={isMobile}
          lang={settings.lang}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((v) => !v)}
          allProviders={allProviders}
          activeProvider={activeProvider}
          activeOverlays={settings.activeOverlays}
          overlayErrors={overlayErrors}
          favoriteMapIds={settings.favoriteMapIds}
          recentMapIds={settings.recentMapIds}
          apiKeys={settings.apiKeys}
          onSelectProvider={handleSelectBaseMap}
          onToggleOverlay={handleToggleOverlay}
          onToggleOverlayVisible={handleToggleOverlayVisible}
          onSetOverlayOpacity={handleSetOverlayOpacity}
          onMoveOverlay={handleMoveOverlay}
          onClearOverlays={handleClearOverlays}
          onToggleFavoriteMap={handleToggleFavoriteMap}
          onAddCustomMap={(entry) => setCustomMaps((prev) => [...prev, entry])}
          mapOptions={settings.mapOptions}
          onUpdateMapOptions={updateMapOptions}
          onToggleDataset={toggleDatasetVisibility}
          onZoomIn={() => mapRef.current?.zoomIn()}
          onZoomOut={() => mapRef.current?.zoomOut()}
          onFitPath={fitActivePath}
          hasPath={Boolean(p1 && p2)}
          onLocate={() => locateUser(false)}
          isLocating={isLocating}
          isTracking={isTrackingLocation}
          onToggleTracking={toggleTracking}
          onExportPng={handleExportPng}
          isCapturing={isCapturing}
          onOpenSettings={() => setSettingsOpen(true)}
          t={t}
        />

        {/* Desktop Floating Telemetry HUD */}
        {result && !isMobile && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[880] bg-[#111115]/92 backdrop-blur-2xl border border-white/12 rounded-2xl px-5 py-3 shadow-2xl flex items-center gap-5 whitespace-nowrap">
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="w-1 h-8 bg-orange-500 rounded-full" />
              <div>
                <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">
                  {t.distance}
                </p>
                <p className="text-lg font-black text-white font-mono tabular-nums leading-tight">
                  {formatDistanceValue(result.distanceKm, settings.distanceUnit, 2)}{' '}
                  <span className="text-xs text-orange-400">
                    {unitLabel(settings.distanceUnit)}
                  </span>
                </p>
              </div>
            </div>

            <div className="h-7 w-px bg-white/10 shrink-0" />

            <div className="shrink-0">
              <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">
                {t.bearing}
              </p>
              <p className="text-lg font-black text-emerald-400 font-mono tabular-nums leading-tight">
                {result.bearing.toFixed(1)}°{' '}
                <span className="text-xs text-zinc-300">{bearingToCompass(result.bearing)}</span>
              </p>
            </div>

            <div className="h-7 w-px bg-white/10 shrink-0" />

            <div className="shrink-0">
              <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">
                {t.back_bearing}
              </p>
              <p className="text-sm font-bold text-zinc-200 font-mono tabular-nums leading-tight mt-0.5">
                {(
                  result.backBearing ??
                  calculateBackBearing(result.p1.lat, result.p1.lng, result.p2.lat, result.p2.lng)
                ).toFixed(1)}
                °
              </p>
            </div>

            <div className="h-7 w-px bg-white/10 hidden xl:block shrink-0" />

            <div className="hidden xl:block shrink-0">
              <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">
                {t.qth_grid}
              </p>
              <p className="text-xs font-mono font-bold text-amber-300 mt-0.5">
                {latLngToMaidenhead(result.p1.lat, result.p1.lng)} →{' '}
                {latLngToMaidenhead(result.p2.lat, result.p2.lng)}
              </p>
            </div>

            <button
              onClick={() => setDxLogModalState({ open: true, prefillStation: null })}
              className="ml-1 px-3.5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <BookmarkPlus className="w-3.5 h-3.5 shrink-0" />
              {t.log_dx_btn}
            </button>
          </div>
        )}

        {/* Station Inspector Drawer */}
        <AnimatePresence>
          {selectedStation && (
            <StationInspector
              station={selectedStation}
              isFavorite={favoritesSet.has(selectedStation.id)}
              onToggleFavorite={toggleFavorite}
              onClose={() => setSelectedStation(null)}
              onSetAsRx={handleStationAsRx}
              onSetAsTx={handleStationAsTx}
              onLogDx={(st, freq) =>
                setDxLogModalState({
                  open: true,
                  prefillStation: st,
                  prefillFrequency: freq || null,
                })
              }
              onEditUserStation={(st) => {
                const raw = stations.find((item) => item.id === st.rawUserStationId) || null;
                if (raw) {
                  setSaveModalTarget({ open: true, coords: raw.location, editing: raw });
                }
              }}
              onDeleteUserStation={handleDeletePersonalStation}
              onCopyCoords={(c) => copyToClipboard(formatCoords(c.lat, c.lng, 6))}
              referencePoint={p1 || userLocation}
              distanceUnit={settings.distanceUnit}
              lang={settings.lang}
              t={t}
              isMobile={isMobile}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Mobile Slide-up Workspace Bottom Sheet */}
      <AnimatePresence>
        {isMobile && mobileSheetTab && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSheetTab(null)}
              className="fixed inset-0 bg-black/55 z-[975]"
            />
            <motion.section
              dir={isRtl ? 'rtl' : 'ltr'}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed inset-x-0 bottom-16 max-h-[72vh] bg-[#111115] border-t border-white/15 rounded-t-3xl z-[985] flex flex-col shadow-2xl select-text"
            >
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <span className="text-xs font-black text-white uppercase tracking-wider">
                  {mobileSheetTab === 'path'
                    ? t.tab_dx_path
                    : mobileSheetTab === 'stations'
                      ? t.tab_stations
                      : t.tab_dx_log}
                </span>
                <button
                  onClick={() => setMobileSheetTab(null)}
                  aria-label="Close panel"
                  className="p-1 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto ws-scroll p-4">
                {renderPanelContent(mobileSheetTab)}
              </div>
            </motion.section>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation Bar */}
      {isMobile && (
        <nav className="fixed inset-x-0 bottom-0 h-16 pb-safe bg-[#111115]/96 backdrop-blur-xl border-t border-white/10 z-[990] grid grid-cols-5 items-center px-1">
          <button
            onClick={() => setMobileSheetTab(null)}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-bold cursor-pointer',
              mobileSheetTab === null ? 'text-orange-400' : 'text-zinc-500'
            )}
          >
            <MapIcon className="w-4 h-4" />
            <span>{t.tab_map}</span>
          </button>

          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const active = mobileSheetTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setMobileSheetTab(active ? null : tab.id)}
                className={cn(
                  'flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-bold cursor-pointer',
                  active ? 'text-orange-400' : 'text-zinc-500'
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="truncate max-w-[64px]">{tab.label}</span>
              </button>
            );
          })}

          <button
            onClick={() => setSettingsOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-bold text-zinc-500 hover:text-zinc-200 cursor-pointer"
          >
            <Settings className="w-4 h-4" />
            <span>{t.config}</span>
          </button>
        </nav>
      )}

      {/* Modals */}
      <AnimatePresence>
        {isSettingsOpen && (
          <SettingsModal
            settings={settings}
            onUpdateSettings={updateSettings}
            customMaps={customMaps}
            onAddCustomMap={(entry) => setCustomMaps((prev) => [...prev, entry])}
            onRemoveCustomMap={(idx) => {
              const removed = customMaps[idx];
              setCustomMaps((prev) => prev.filter((_, i) => i !== idx));
              if (removed?.id && settings.activeProviderId === removed.id) {
                updateSettings({ activeProviderId: DEFAULT_BASE_MAP_ID });
              }
            }}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onClose={() => setSettingsOpen(false)}
            t={t}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {saveModalTarget.open && (
          <SaveStationModal
            initialCoords={saveModalTarget.coords}
            editingStation={saveModalTarget.editing}
            onSave={handleSavePersonalStation}
            onClose={() => setSaveModalTarget({ open: false, coords: null, editing: null })}
            t={t}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {dxLogModalState.open && (
          <DxLogModal
            rxCoords={p1 || userLocation}
            txCoords={p2}
            rxLabel={p1Label}
            txLabel={p2Label}
            prefillStation={dxLogModalState.prefillStation}
            prefillFrequency={dxLogModalState.prefillFrequency}
            distanceUnit={settings.distanceUnit}
            onSave={handleSaveDxLog}
            onClose={() =>
              setDxLogModalState({ open: false, prefillStation: null, prefillFrequency: null })
            }
            t={t}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
