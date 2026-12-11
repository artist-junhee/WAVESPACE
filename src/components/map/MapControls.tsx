import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  Camera,
  Layers,
  Loader2,
  Locate,
  Maximize2,
  Menu,
  Minus,
  Navigation,
  Plus,
  Settings,
  X,
} from 'lucide-react';
import type {
  ActiveOverlayLayer,
  ApiKeyMap,
  CustomMapEntry,
  MapOverlayOptions,
  MapTileProvider,
  StationDataset,
} from '@/src/types';
import type { TranslationDict } from '@/src/i18n';
import { cn } from '@/src/lib/utils';
import { MapCatalogDrawer } from './MapCatalogDrawer';

interface MapControlsProps {
  isMobile: boolean;
  lang: string;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  allProviders: MapTileProvider[];
  activeProvider: MapTileProvider;
  activeOverlays: ActiveOverlayLayer[];
  overlayErrors: Record<string, boolean>;
  favoriteMapIds: string[];
  recentMapIds: string[];
  apiKeys: ApiKeyMap;
  onSelectProvider: (provider: MapTileProvider) => void;
  onToggleOverlay: (provider: MapTileProvider) => void;
  onToggleOverlayVisible: (providerId: string) => void;
  onSetOverlayOpacity: (providerId: string, opacity: number) => void;
  onMoveOverlay: (providerId: string, dir: 'up' | 'down') => void;
  onClearOverlays: () => void;
  onToggleFavoriteMap: (providerId: string) => void;
  onAddCustomMap: (entry: CustomMapEntry) => void;
  mapOptions: MapOverlayOptions;
  onUpdateMapOptions: (patch: Partial<MapOverlayOptions>) => void;
  onToggleDataset: (ds: StationDataset) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitPath: () => void;
  hasPath: boolean;
  onLocate: () => void;
  isLocating: boolean;
  isTracking: boolean;
  onToggleTracking: () => void;
  onExportPng: () => void;
  isCapturing: boolean;
  onOpenSettings: () => void;
  t: TranslationDict;
}

export const MapControls: React.FC<MapControlsProps> = ({
  isMobile,
  lang,
  isSidebarOpen,
  onToggleSidebar,
  allProviders,
  activeProvider,
  activeOverlays,
  overlayErrors,
  favoriteMapIds,
  recentMapIds,
  apiKeys,
  onSelectProvider,
  onToggleOverlay,
  onToggleOverlayVisible,
  onSetOverlayOpacity,
  onMoveOverlay,
  onClearOverlays,
  onToggleFavoriteMap,
  onAddCustomMap,
  mapOptions,
  onUpdateMapOptions,
  onToggleDataset,
  onZoomIn,
  onZoomOut,
  onFitPath,
  hasPath,
  onLocate,
  isLocating,
  isTracking,
  onToggleTracking,
  onExportPng,
  isCapturing,
  onOpenSettings,
  t,
}) => {
  const [isLayersOpen, setIsLayersOpen] = useState(false);

  return (
    <div
      className={cn(
        'absolute z-[950] flex flex-col gap-2',
        isMobile ? 'top-16 right-3' : 'top-4 right-4'
      )}
    >
      {/* Desktop Sidebar Toggle */}
      {!isMobile && (
        <button
          onClick={onToggleSidebar}
          title={isSidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
          aria-label="Toggle sidebar"
          className="w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 transition-all active:scale-95 cursor-pointer"
        >
          {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      )}

      {/* Global Map Catalog & Multi-Overlay Explorer Button */}
      <button
        onClick={() => setIsLayersOpen((v) => !v)}
        title={t.map_providers}
        aria-label={t.map_providers}
        className={cn(
          'relative w-10 h-10 bg-[#111115]/92 backdrop-blur-md border rounded-xl flex items-center justify-center shadow-lg transition-all active:scale-95 cursor-pointer',
          isLayersOpen
            ? 'text-orange-400 border-orange-500/50 bg-orange-500/10'
            : 'text-zinc-200 border-white/10 hover:border-white/25 hover:text-white'
        )}
      >
        <Layers className="w-4 h-4" />
        {activeOverlays.length > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-sky-500 text-white text-[9px] font-mono font-black flex items-center justify-center shadow">
            {activeOverlays.length}
          </span>
        )}
      </button>

      {/* Zoom Controls */}
      <div className="flex flex-col bg-[#111115]/92 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-lg">
        <button
          onClick={onZoomIn}
          title="Zoom In"
          aria-label="Zoom In"
          className="w-10 h-9 flex items-center justify-center text-zinc-200 hover:text-white hover:bg-white/5 transition-colors border-b border-white/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          onClick={onZoomOut}
          title="Zoom Out"
          aria-label="Zoom Out"
          className="w-10 h-9 flex items-center justify-center text-zinc-200 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
        >
          <Minus className="w-4 h-4" />
        </button>
      </div>

      {/* Fit Active Path */}
      {hasPath && (
        <button
          onClick={onFitPath}
          title={t.fit_path}
          aria-label={t.fit_path}
          className="w-10 h-10 bg-[#111115]/92 backdrop-blur-md border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 rounded-xl flex items-center justify-center shadow-lg transition-all active:scale-95 cursor-pointer"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      )}

      {/* GPS Locate Once */}
      <button
        onClick={onLocate}
        title={t.use_gps}
        aria-label={t.use_gps}
        disabled={isLocating}
        className="w-10 h-10 bg-[#111115]/92 backdrop-blur-md border border-white/10 hover:border-orange-500/40 text-zinc-200 hover:text-orange-400 rounded-xl flex items-center justify-center shadow-lg transition-all active:scale-95 cursor-pointer disabled:opacity-60"
      >
        {isLocating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Locate className="w-4 h-4" />}
      </button>

      {/* Live GPS Tracking Toggle */}
      <button
        onClick={onToggleTracking}
        title={isTracking ? t.tracking_on : t.tracking_off}
        aria-label="Toggle live GPS tracking"
        className={cn(
          'w-10 h-10 bg-[#111115]/92 backdrop-blur-md border rounded-xl flex items-center justify-center shadow-lg transition-all active:scale-95 cursor-pointer',
          isTracking
            ? 'text-blue-400 border-blue-500/50 bg-blue-500/15 shadow-blue-500/20'
            : 'text-zinc-200 border-white/10 hover:border-white/25'
        )}
      >
        <Navigation className={cn('w-4 h-4', isTracking && 'fill-blue-400/30')} />
      </button>

      {/* Export Map PNG */}
      {!isMobile && (
        <button
          onClick={onExportPng}
          disabled={isCapturing}
          title={t.export_png}
          aria-label={t.export_png}
          className="w-10 h-10 bg-[#111115]/92 backdrop-blur-md border border-white/10 hover:border-orange-500/40 text-zinc-200 hover:text-orange-400 rounded-xl flex items-center justify-center shadow-lg transition-all active:scale-95 cursor-pointer disabled:opacity-60"
        >
          {isCapturing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Camera className="w-4 h-4" />}
        </button>
      )}

      {/* Quick Settings on Desktop */}
      {!isMobile && (
        <button
          onClick={onOpenSettings}
          title={t.config}
          aria-label={t.config}
          className="w-10 h-10 bg-[#111115]/92 backdrop-blur-md border border-white/10 hover:border-white/25 text-zinc-300 hover:text-white rounded-xl flex items-center justify-center shadow-lg transition-all active:scale-95 cursor-pointer"
        >
          <Settings className="w-4 h-4" />
        </button>
      )}

      {/* Category-Based Global Map & Multi-Overlay Explorer */}
      <AnimatePresence>
        {isLayersOpen && (
          <MapCatalogDrawer
            isMobile={isMobile}
            lang={lang}
            allProviders={allProviders}
            activeProvider={activeProvider}
            activeOverlays={activeOverlays}
            overlayErrors={overlayErrors}
            favoriteMapIds={favoriteMapIds}
            recentMapIds={recentMapIds}
            apiKeys={apiKeys}
            mapOptions={mapOptions}
            onSelectBaseMap={(p) => {
              onSelectProvider(p);
            }}
            onToggleOverlay={onToggleOverlay}
            onToggleOverlayVisible={onToggleOverlayVisible}
            onSetOverlayOpacity={onSetOverlayOpacity}
            onMoveOverlay={onMoveOverlay}
            onClearOverlays={onClearOverlays}
            onToggleFavoriteMap={onToggleFavoriteMap}
            onUpdateMapOptions={onUpdateMapOptions}
            onToggleDataset={onToggleDataset}
            onAddCustomMap={onAddCustomMap}
            onOpenSettings={() => {
              setIsLayersOpen(false);
              onOpenSettings();
            }}
            onClose={() => setIsLayersOpen(false)}
            t={t}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
