import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  WMSTileLayer,
  Marker,
  Polyline,
  CircleMarker,
  Tooltip,
  useMapEvents,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import type {
  Coordinates,
  MapClickMode,
  MapOverlayOptions,
  MapTileProvider,
  StationRecord,
} from '@/src/types';
import type { ResolvedTileLayer } from '@/src/maps/adapters/urlAdapter';
import {
  calculateMidpoint,
  destinationPoint,
  formatCoords,
  generateGreatCircleSegments,
  latLngToMaidenhead,
} from '@/src/lib/utils';
import { getDatasetColor } from '@/src/services/stationCatalog';
import { resolveStationDisplay } from '@/src/i18n/multilingualNames';
import { resolveLocalizedAddress } from '@/src/i18n/addressLocalization';
import type { TranslationDict } from '@/src/i18n';

export interface RenderableOverlay {
  provider: MapTileProvider;
  resolved: ResolvedTileLayer;
  visible: boolean;
  opacity: number;
}

interface WaveMapProps {
  mapRef: React.MutableRefObject<L.Map | null>;
  activeProvider: MapTileProvider;
  resolvedBaseLayer: ResolvedTileLayer;
  activeOverlays: RenderableOverlay[];
  p1: Coordinates | null;
  p2: Coordinates | null;
  p1Label?: string;
  p2Label?: string;
  onP1Change: (c: Coordinates | null, label?: string) => void;
  onP2Change: (c: Coordinates | null, label?: string) => void;
  clickMode: MapClickMode;
  lineColor: string;
  primaryColor: string;
  userLocation: Coordinates | null;
  mapOptions: MapOverlayOptions;
  visibleStations: StationRecord[];
  selectedStationId: string | null;
  favoritesSet: Set<string>;
  onSelectStation: (station: StationRecord) => void;
  onTileHealthChange: (status: 'ok' | 'error' | 'auth_required' | 'loading' | 'unsupported') => void;
  onOverlayError?: (providerId: string, hasError: boolean) => void;
  lang: string;
  t: TranslationDict;
  isMobile: boolean;
}

const createEndpointIcon = (color: string, label: string) =>
  L.divIcon({
    className: 'ws-endpoint-icon',
    html: `<div style="position:relative;display:flex;align-items:center;justify-content:center;width:24px;height:24px;">
      <span style="position:absolute;inset:0;border-radius:9999px;background:${color};opacity:0.25;"></span>
      <span style="width:16px;height:16px;border-radius:9999px;background:${color};border:2px solid #ffffff;box-shadow:0 2px 10px rgba(0,0,0,0.65);display:flex;align-items:center;justify-content:center;color:#09090b;font-size:9px;font-weight:900;font-family:monospace;">${label}</span>
    </div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });

const createMidpointIcon = () =>
  L.divIcon({
    className: 'ws-midpoint-icon',
    html: `<div style="width:10px;height:10px;transform:rotate(45deg);background:#09090b;border:2px solid #fbbf24;box-shadow:0 0 8px rgba(251,191,36,0.6);"></div>`,
    iconSize: [10, 10],
    iconAnchor: [5, 5],
  });

const MapBinder: React.FC<{
  mapRef: React.MutableRefObject<L.Map | null>;
  clickMode: MapClickMode;
  p1: Coordinates | null;
  p2: Coordinates | null;
  onP1Change: (c: Coordinates | null, label?: string) => void;
  onP2Change: (c: Coordinates | null, label?: string) => void;
  onCursorMove: (coords: Coordinates | null) => void;
  onZoomChange: (zoom: number) => void;
}> = ({
  mapRef,
  clickMode,
  p1,
  p2,
  onP1Change,
  onP2Change,
  onCursorMove,
  onZoomChange,
}) => {
  const map = useMap();

  useEffect(() => {
    mapRef.current = map;
    onZoomChange(map.getZoom());
  }, [map, mapRef, onZoomChange]);

  useMapEvents({
    click(e) {
      if (clickMode === 'inspect') return;
      const coords = { lat: e.latlng.lat, lng: e.latlng.lng };
      if (clickMode === 'set_p1') {
        onP1Change(coords);
        return;
      }
      if (clickMode === 'set_p2') {
        onP2Change(coords);
        return;
      }
      if (!p1) {
        onP1Change(coords);
      } else if (!p2) {
        onP2Change(coords);
      } else {
        onP1Change(coords);
        onP2Change(null);
      }
    },
    mousemove(e) {
      onCursorMove({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
    mouseout() {
      onCursorMove(null);
    },
    zoomend() {
      onZoomChange(map.getZoom());
    },
  });

  return null;
};

export const WaveMap: React.FC<WaveMapProps> = React.memo(
  ({
    mapRef,
    activeProvider,
    resolvedBaseLayer,
    activeOverlays,
    p1,
    p2,
    p1Label,
    p2Label,
    onP1Change,
    onP2Change,
    clickMode,
    lineColor,
    primaryColor,
    userLocation,
    mapOptions,
    visibleStations,
    selectedStationId,
    favoritesSet,
    onSelectStation,
    onTileHealthChange,
    onOverlayError,
    lang,
    t,
    isMobile,
  }) => {
    const [cursor, setCursor] = useState<Coordinates | null>(null);
    const [zoom, setZoom] = useState(7);
    const tileErrCountRef = useRef(0);
    const tileOkCountRef = useRef(0);

    const resolvedBaseUrl = resolvedBaseLayer.status === 'ready' ? resolvedBaseLayer.url : null;

    useEffect(() => {
      tileErrCountRef.current = 0;
      tileOkCountRef.current = 0;
      if (resolvedBaseLayer.status === 'auth-required') {
        onTileHealthChange('auth_required');
      } else if (resolvedBaseLayer.status === 'loading-dynamic') {
        onTileHealthChange('loading');
      } else if (resolvedBaseLayer.status === 'unsupported') {
        onTileHealthChange('unsupported');
      } else {
        onTileHealthChange('ok');
      }
    }, [activeProvider.id, resolvedBaseLayer.status, resolvedBaseUrl, onTileHealthChange]);

    const rxIcon = useMemo(() => createEndpointIcon(primaryColor || '#F27D26', 'A'), [primaryColor]);
    const txIcon = useMemo(() => createEndpointIcon('#10B981', 'B'), []);
    const midpointIcon = useMemo(() => createMidpointIcon(), []);

    const pathSegments = useMemo(() => {
      if (!p1 || !p2) return [];
      if (mapOptions.showGreatCircle) {
        return generateGreatCircleSegments(p1, p2, 96);
      }
      return [[[p1.lat, p1.lng], [p2.lat, p2.lng]] as [number, number][]];
    }, [p1, p2, mapOptions.showGreatCircle]);

    const midpoint = useMemo(() => {
      if (!p1 || !p2) return null;
      return calculateMidpoint(p1.lat, p1.lng, p2.lat, p2.lng);
    }, [p1, p2]);

    const azimuthRadials = useMemo(() => {
      if (!mapOptions.showAzimuthGrid || !p1) return [];
      const radials: { deg: number; segments: [number, number][][] }[] = [];
      for (let deg = 0; deg < 360; deg += 30) {
        const dest = destinationPoint(p1.lat, p1.lng, deg, 2200);
        radials.push({
          deg,
          segments: generateGreatCircleSegments(p1, dest, 24),
        });
      }
      return radials;
    }, [mapOptions.showAzimuthGrid, p1]);

    const stationRadius = zoom <= 5 ? 4 : zoom <= 8 ? 5.5 : 7;

    const tileEventHandlers = useMemo(
      () => ({
        tileload: () => {
          tileOkCountRef.current += 1;
          if (tileOkCountRef.current === 1) {
            onTileHealthChange('ok');
          }
        },
        tileerror: () => {
          tileErrCountRef.current += 1;
          if (tileErrCountRef.current >= 4 && tileOkCountRef.current === 0) {
            onTileHealthChange('error');
          }
        },
      }),
      [onTileHealthChange]
    );

    return (
      <div className="relative w-full h-full">
        <MapContainer
          center={[36.5, 128.0]}
          zoom={7}
          scrollWheelZoom
          preferCanvas
          zoomControl={false}
          className="w-full h-full"
        >
          {/* Base Map Layer (XYZ / TMS / WMTS / ArcGIS REST / Custom REST / WMS) */}
          {resolvedBaseLayer.status === 'ready' &&
            (resolvedBaseLayer.isWms ? (
              <WMSTileLayer
                key={`base-wms-${activeProvider.id}-${resolvedBaseLayer.url}`}
                url={resolvedBaseLayer.url}
                layers={resolvedBaseLayer.wmsLayers || ''}
                format="image/png"
                transparent={false}
                attribution={activeProvider.attribution}
                maxZoom={activeProvider.maxZoom ?? 19}
                minZoom={activeProvider.minZoom ?? 1}
              />
            ) : (
              <TileLayer
                key={`base-${activeProvider.id}-${resolvedBaseLayer.url}-${resolvedBaseLayer.tms}`}
                url={resolvedBaseLayer.url}
                attribution={activeProvider.attribution || ''}
                tms={resolvedBaseLayer.tms}
                subdomains={resolvedBaseLayer.subdomains || ['a', 'b', 'c']}
                tileSize={activeProvider.tileSize ?? 256}
                maxZoom={activeProvider.maxZoom ?? 19}
                minZoom={activeProvider.minZoom ?? 1}
                className={activeProvider.tileFilter ? 'ws-dark-tile' : undefined}
                crossOrigin={activeProvider.crossOrigin ? 'anonymous' : undefined}
                eventHandlers={tileEventHandlers}
                zIndex={1}
                {...(activeProvider.options || {})}
              />
            ))}

          {/* Multi-Overlay Stack (Seamark, Railway, Hillshade, RainViewer Radar, NASA GIBS, Traffic, Geomagnetic, DEM, etc.) */}
          {activeOverlays.map((ov, idx) => {
            if (!ov.visible || ov.resolved.status !== 'ready') return null;
            const zIndex = 100 + idx * 10;
            if (ov.resolved.isWms) {
              return (
                <WMSTileLayer
                  key={`ov-wms-${ov.provider.id}-${ov.resolved.url}`}
                  url={ov.resolved.url}
                  layers={ov.resolved.wmsLayers || ''}
                  format="image/png"
                  transparent
                  opacity={ov.opacity}
                  attribution={ov.provider.attribution}
                  maxZoom={ov.provider.maxZoom ?? 19}
                  minZoom={ov.provider.minZoom ?? 1}
                  zIndex={zIndex}
                />
              );
            }
            return (
              <TileLayer
                key={`ov-${ov.provider.id}-${ov.resolved.url}-${ov.resolved.tms}`}
                url={ov.resolved.url}
                attribution={ov.provider.attribution || ''}
                tms={ov.resolved.tms}
                subdomains={ov.resolved.subdomains || ['a', 'b', 'c']}
                tileSize={ov.provider.tileSize ?? 256}
                maxZoom={ov.provider.maxZoom ?? 19}
                minZoom={ov.provider.minZoom ?? 1}
                opacity={ov.opacity}
                crossOrigin={ov.provider.crossOrigin ? 'anonymous' : undefined}
                zIndex={zIndex}
                eventHandlers={{
                  tileload: () => onOverlayError?.(ov.provider.id, false),
                  tileerror: () => onOverlayError?.(ov.provider.id, true),
                }}
                {...(ov.provider.options || {})}
              />
            );
          })}

          <MapBinder
            mapRef={mapRef}
            clickMode={clickMode}
            p1={p1}
            p2={p2}
            onP1Change={onP1Change}
            onP2Change={onP2Change}
            onCursorMove={setCursor}
            onZoomChange={setZoom}
          />

          {/* Azimuth Radials */}
          {azimuthRadials.map((r) =>
            r.segments.map((seg, idx) => (
              <Polyline
                key={`az-${r.deg}-${idx}`}
                positions={seg}
                pathOptions={{
                  color: r.deg % 90 === 0 ? '#F27D26' : '#71717a',
                  weight: r.deg % 90 === 0 ? 1.25 : 0.85,
                  opacity: r.deg % 90 === 0 ? 0.5 : 0.28,
                  dashArray: r.deg % 90 === 0 ? undefined : '4, 6',
                }}
                interactive={false}
              />
            ))
          )}

          {/* Built-in & Personal Station Markers */}
          {mapOptions.showStations &&
            visibleStations.map((st) => {
              const isSelected = st.id === selectedStationId;
              const isFav = favoritesSet.has(st.id);
              const fillColor = getDatasetColor(st.dataset);
              const disp = resolveStationDisplay(st, lang);
              const addr = resolveLocalizedAddress(st, lang);
              const tipLoc = addr.displayAddress || addr.displayLocality || addr.displaySubRegion;
              return (
                <CircleMarker
                  key={st.id}
                  center={[st.displayLocation.lat, st.displayLocation.lng]}
                  radius={isSelected ? stationRadius + 3 : isFav ? stationRadius + 1.5 : stationRadius}
                  pathOptions={{
                    fillColor,
                    fillOpacity: isSelected ? 1 : 0.88,
                    color: isSelected ? '#ffffff' : isFav ? '#FACC15' : '#09090b',
                    weight: isSelected ? 2.5 : isFav ? 2 : 1.5,
                  }}
                  eventHandlers={{
                    click: (e) => {
                      L.DomEvent.stopPropagation(e);
                      onSelectStation(st);
                    },
                  }}
                >
                  <Tooltip direction="top" offset={[0, -6]} className="ws-tooltip">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="inline-block w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: fillColor }}
                        />
                        <span className="font-bold text-white">{disp.primaryName}</span>
                      </div>
                      {disp.secondaryName && (
                        <div className="text-[10px] text-zinc-300">{disp.secondaryName}</div>
                      )}
                      {tipLoc && (
                        <div className="text-[10px] text-zinc-400 max-w-[240px] truncate">{tipLoc}</div>
                      )}
                      <div className="text-[10px] text-zinc-400 font-mono">
                        {st.bandType}
                        {st.frequencies && st.frequencies.length > 0
                          ? ` · ${st.frequencies.length} ${t.tx_channels}`
                          : ''}
                        {st.frequency ? ` · ${st.frequency}` : ''}
                        {st.power ? ` · ${st.power}` : ''}
                        {st.facilityDetails?.structureHeightMeters
                          ? ` · ${st.facilityDetails.structureHeightMeters}m`
                          : ''}
                        {st.facilityDetails?.elevationMeters !== undefined
                          ? ` · ${st.facilityDetails.elevationMeters}m ASL`
                          : ''}
                      </div>
                    </div>
                  </Tooltip>
                </CircleMarker>
              );
            })}

          {/* Geodesic RF Path */}
          {pathSegments.map((seg, idx) => (
            <Polyline
              key={`path-${idx}`}
              positions={seg}
              pathOptions={{
                color: lineColor || '#00FF88',
                weight: 3,
                opacity: 0.92,
                dashArray: '8, 6',
              }}
            />
          ))}

          {/* Geodesic Midpoint */}
          {midpoint && (
            <Marker position={[midpoint.lat, midpoint.lng]} icon={midpointIcon} interactive>
              <Tooltip direction="top" offset={[0, -6]} className="ws-tooltip">
                <div className="text-[10px]">
                  <span className="text-amber-400 font-bold">{t.midpoint}</span>
                  <div className="font-mono text-zinc-300">
                    {formatCoords(midpoint.lat, midpoint.lng, 4)} ·{' '}
                    {latLngToMaidenhead(midpoint.lat, midpoint.lng)}
                  </div>
                </div>
              </Tooltip>
            </Marker>
          )}

          {/* RX (Point A) */}
          {p1 && (
            <Marker
              position={[p1.lat, p1.lng]}
              icon={rxIcon}
              draggable
              eventHandlers={{
                dragend: (e) => {
                  const pos = (e.target as L.Marker).getLatLng();
                  onP1Change({ lat: pos.lat, lng: pos.lng });
                },
              }}
            >
              <Tooltip permanent direction="top" offset={[0, -12]} className="ws-tooltip ws-tooltip-rx">
                <span>
                  RX (A){p1Label ? `: ${p1Label}` : ` · ${latLngToMaidenhead(p1.lat, p1.lng)}`}
                </span>
              </Tooltip>
            </Marker>
          )}

          {/* TX (Point B) */}
          {p2 && (
            <Marker
              position={[p2.lat, p2.lng]}
              icon={txIcon}
              draggable
              eventHandlers={{
                dragend: (e) => {
                  const pos = (e.target as L.Marker).getLatLng();
                  onP2Change({ lat: pos.lat, lng: pos.lng });
                },
              }}
            >
              <Tooltip permanent direction="top" offset={[0, -12]} className="ws-tooltip ws-tooltip-tx">
                <span>
                  TX (B){p2Label ? `: ${p2Label}` : ` · ${latLngToMaidenhead(p2.lat, p2.lng)}`}
                </span>
              </Tooltip>
            </Marker>
          )}

          {/* Live GPS Location */}
          {userLocation && (
            <>
              <CircleMarker
                center={[userLocation.lat, userLocation.lng]}
                radius={16}
                pathOptions={{
                  fillColor: '#3B82F6',
                  fillOpacity: 0.18,
                  color: '#3B82F6',
                  weight: 1,
                }}
                interactive={false}
              />
              <CircleMarker
                center={[userLocation.lat, userLocation.lng]}
                radius={7}
                pathOptions={{
                  fillColor: '#3B82F6',
                  fillOpacity: 0.95,
                  color: '#ffffff',
                  weight: 2.5,
                }}
              >
                <Tooltip direction="top" offset={[0, -8]} className="ws-tooltip">
                  {t.you_are_here} ({latLngToMaidenhead(userLocation.lat, userLocation.lng)})
                </Tooltip>
              </CircleMarker>
            </>
          )}
        </MapContainer>

        {/* Bottom-left live coordinate, QTH Grid & zoom telemetry bar */}
        {!isMobile && (
          <div className="absolute bottom-3 left-3 z-[800] pointer-events-none flex items-center gap-2 bg-[#0d0d11]/88 backdrop-blur-md border border-white/10 rounded-xl px-3 py-1.5 text-[11px] font-mono text-zinc-300 shadow-lg">
            <span className="text-zinc-500">Z{zoom}</span>
            <span className="text-white/15">|</span>
            {cursor ? (
              <>
                <span className="tabular-nums">{formatCoords(cursor.lat, cursor.lng, 4)}</span>
                <span className="text-white/15">|</span>
                <span className="text-orange-400 font-bold">
                  {latLngToMaidenhead(cursor.lat, cursor.lng)}
                </span>
              </>
            ) : (
              <span className="text-zinc-500">WGS-84</span>
            )}
          </div>
        )}
      </div>
    );
  }
);
