import type L from 'leaflet';
import type {
  Coordinates,
  DistanceUnit,
  DxReceptionLog,
  StationRecord,
} from '@/src/types';
import {
  bearingToCompass,
  calculateBackBearing,
  calculateBearing,
  calculateDistance,
  formatDistanceValue,
  generateGreatCircleSegments,
  latLngToMaidenhead,
  unitLabel,
} from '@/src/lib/utils';
import { getDatasetColor } from '@/src/services/stationCatalog';
import {
  buildFullLocalizedAddressRecord,
  resolveLocalizedAddress,
} from '@/src/i18n/addressLocalization';

export interface MapSnapshotOptions {
  map: L.Map;
  container: HTMLElement;
  p1: Coordinates | null;
  p2: Coordinates | null;
  p1Label?: string;
  p2Label?: string;
  lineColor: string;
  primaryColor: string;
  distanceUnit: DistanceUnit;
  showDistanceOnExport: boolean;
  showGreatCircle: boolean;
  visibleStations: StationRecord[];
  providerName: string;
  tileFilter?: string;
}

export interface MapSnapshotResult {
  ok: boolean;
  corsRestrictedTiles: boolean;
  drawnTileCount: number;
  skippedTileCount: number;
  error?: string;
}

/**
 * High-DPI Canvas map & DX telemetry snapshot compositor.
 * Unlike html2canvas, it natively supports Tailwind v4 OKLCH pages (zero CSS parse crashes)
 * and gracefully handles CORS-restricted basemap tiles without failing the export.
 */
export async function exportMapSnapshotPng(opts: MapSnapshotOptions): Promise<MapSnapshotResult> {
  const { map, container, p1, p2, lineColor, distanceUnit, showDistanceOnExport, showGreatCircle } = opts;

  try {
    const rect = container.getBoundingClientRect();
    const width = Math.max(320, Math.round(rect.width));
    const height = Math.max(240, Math.round(rect.height));
    const dpr = Math.min(2, window.devicePixelRatio || 2);

    const canvas = document.createElement('canvas');
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return { ok: false, corsRestrictedTiles: false, drawnTileCount: 0, skippedTileCount: 0, error: 'Canvas context unavailable' };
    }

    ctx.scale(dpr, dpr);

    // 1. Dark cartographic base
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, width, height);

    // 2. Composite all loaded Leaflet tile images positioned relative to map container
    let drawnTileCount = 0;
    let skippedTileCount = 0;
    const tileImgs = container.querySelectorAll<HTMLImageElement>('img.leaflet-tile-loaded');

    ctx.save();
    if (opts.tileFilter) {
      ctx.filter = opts.tileFilter;
    }
    tileImgs.forEach((img) => {
      if (!img.complete || img.naturalWidth === 0) return;
      const imgRect = img.getBoundingClientRect();
      const x = imgRect.left - rect.left;
      const y = imgRect.top - rect.top;
      const w = imgRect.width;
      const h = imgRect.height;

      // Test taint safety by drawing onto a tiny offscreen probe first
      try {
        const probe = document.createElement('canvas');
        probe.width = 1;
        probe.height = 1;
        const pCtx = probe.getContext('2d');
        if (pCtx) {
          pCtx.drawImage(img, 0, 0, 1, 1);
          pCtx.getImageData(0, 0, 1, 1); // throws SecurityError if tainted
        }
        ctx.drawImage(img, x, y, w, h);
        drawnTileCount++;
      } catch {
        skippedTileCount++;
      }
    });
    ctx.restore();

    // If basemap tiles were blocked by provider CORS, draw a crisp technical coordinate graticule
    const corsRestrictedTiles = skippedTileCount > 0 && drawnTileCount === 0;
    if (corsRestrictedTiles) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 64) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += 64) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }
    }

    // 3. Draw visible station dots inside viewport
    opts.visibleStations.forEach((st) => {
      const pt = map.latLngToContainerPoint([st.displayLocation.lat, st.displayLocation.lng]);
      if (pt.x < -10 || pt.x > width + 10 || pt.y < -10 || pt.y > height + 10) return;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = getDatasetColor(st.dataset);
      ctx.fill();
      ctx.strokeStyle = 'rgba(9,9,11,0.9)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    // 4. Draw DX path (great-circle or direct)
    if (p1 && p2) {
      const segments = showGreatCircle
        ? generateGreatCircleSegments(p1, p2, 96)
        : [[[p1.lat, p1.lng], [p2.lat, p2.lng]] as [number, number][]];

      ctx.save();
      ctx.strokeStyle = lineColor || '#00FF88';
      ctx.lineWidth = 2.75;
      ctx.setLineDash([8, 6]);
      ctx.shadowColor = lineColor || '#00FF88';
      ctx.shadowBlur = 8;

      segments.forEach((seg) => {
        if (seg.length < 2) return;
        ctx.beginPath();
        seg.forEach(([lat, lng], idx) => {
          const pt = map.latLngToContainerPoint([lat, lng]);
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();
      });
      ctx.restore();
    }

    // 5. Draw Point A (Receiver) & Point B (Transmitter) markers
    const drawEndpoint = (coord: Coordinates, fill: string, tag: string) => {
      const pt = map.latLngToContainerPoint([coord.lat, coord.lng]);
      ctx.save();
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 9, 0, Math.PI * 2);
      ctx.fillStyle = `${fill}33`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Tag pill
      ctx.font = 'bold 11px Pretendard, system-ui, sans-serif';
      const tw = ctx.measureText(tag).width + 14;
      const bx = pt.x + 12;
      const by = pt.y - 12;
      ctx.fillStyle = 'rgba(12, 12, 16, 0.9)';
      ctx.strokeStyle = fill;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, tw, 22, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillText(tag, bx + 7, by + 15);
      ctx.restore();
    };

    if (p1) drawEndpoint(p1, '#F27D26', opts.p1Label ? `RX (A): ${opts.p1Label}` : `RX (A) ${latLngToMaidenhead(p1.lat, p1.lng)}`);
    if (p2) drawEndpoint(p2, '#10B981', opts.p2Label ? `TX (B): ${opts.p2Label}` : `TX (B) ${latLngToMaidenhead(p2.lat, p2.lng)}`);

    // 6. Header branding badge
    ctx.save();
    ctx.fillStyle = 'rgba(12, 12, 16, 0.88)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(18, 18, 255, 50, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F27D26';
    ctx.font = '900 italic 15px Pretendard, system-ui, sans-serif';
    ctx.fillText('WAVESPACE', 32, 39);
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '600 10px monospace';
    ctx.fillText(`${opts.providerName} · ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`, 32, 56);
    ctx.restore();

    // 7. Telemetry bottom bar (when enabled and both points present)
    if (showDistanceOnExport && p1 && p2) {
      const distKm = calculateDistance(p1.lat, p1.lng, p2.lat, p2.lng);
      const fwd = calculateBearing(p1.lat, p1.lng, p2.lat, p2.lng);
      const rev = calculateBackBearing(p1.lat, p1.lng, p2.lat, p2.lng);
      const distStr = `${formatDistanceValue(distKm, distanceUnit, 2)} ${unitLabel(distanceUnit)}`;
      const barW = Math.min(width - 36, 520);
      const barH = 62;
      const bx = (width - barW) / 2;
      const by = height - barH - 20;

      ctx.save();
      ctx.fillStyle = 'rgba(12, 12, 16, 0.92)';
      ctx.strokeStyle = 'rgba(242, 125, 38, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, barW, barH, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#71717a';
      ctx.font = 'bold 9px system-ui, sans-serif';
      ctx.fillText('GEODESIC DISTANCE', bx + 20, by + 22);
      ctx.fillText('FORWARD AZIMUTH', bx + 195, by + 22);
      ctx.fillText('BACK AZIMUTH', bx + 365, by + 22);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 18px monospace';
      ctx.fillText(distStr, bx + 20, by + 46);
      ctx.fillStyle = '#F27D26';
      ctx.fillText(`${fwd.toFixed(1)}° ${bearingToCompass(fwd)}`, bx + 195, by + 46);
      ctx.fillStyle = '#10B981';
      ctx.fillText(`${rev.toFixed(1)}° ${bearingToCompass(rev)}`, bx + 365, by + 46);
      ctx.restore();
    }

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `wavespace-dx-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.png`;
    link.href = dataUrl;
    link.click();

    return { ok: true, corsRestrictedTiles, drawnTileCount, skippedTileCount };
  } catch (err) {
    return {
      ok: false,
      corsRestrictedTiles: false,
      drawnTileCount: 0,
      skippedTileCount: 0,
      error: err instanceof Error ? err.message : 'Export failed',
    };
  }
}

export function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function csvEscape(val: string | number | undefined): string {
  const s = val === undefined || val === null ? '' : String(val);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function exportDxLogsToCsv(logs: DxReceptionLog[]) {
  const headers = [
    'ID',
    'ReceivedAtUTC',
    'StationName',
    'Frequency',
    'Mode',
    'SINPO',
    'SignalResult',
    'DistanceKm',
    'ForwardBearingDeg',
    'BackBearingDeg',
    'RxLat',
    'RxLng',
    'TxLat',
    'TxLng',
    'Memo',
  ];
  const rows = logs.map((l) =>
    [
      l.id,
      l.receivedAt,
      l.stationName,
      l.frequency,
      l.mode,
      l.sinpo || '',
      l.signalResult || '',
      l.distanceKm.toFixed(2),
      l.bearing.toFixed(1),
      l.backBearing.toFixed(1),
      l.rxLocation.lat.toFixed(6),
      l.rxLocation.lng.toFixed(6),
      l.txLocation.lat.toFixed(6),
      l.txLocation.lng.toFixed(6),
      l.memo || '',
    ]
      .map(csvEscape)
      .join(',')
  );
  // UTF-8 BOM so Korean/Japanese characters open cleanly in Microsoft Excel
  const csv = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  downloadTextFile(`wavespace-dx-logs-${Date.now()}.csv`, csv, 'text/csv;charset=utf-8');
}

export function exportGeoJsonPathAndStations(
  p1: Coordinates | null,
  p2: Coordinates | null,
  stations: StationRecord[],
  lang = 'KR'
) {
  const features: Array<Record<string, unknown>> = [];

  if (p1) {
    features.push({
      type: 'Feature',
      properties: { role: 'receiver_point_a', qth: latLngToMaidenhead(p1.lat, p1.lng) },
      geometry: { type: 'Point', coordinates: [p1.lng, p1.lat] },
    });
  }
  if (p2) {
    features.push({
      type: 'Feature',
      properties: { role: 'transmitter_point_b', qth: latLngToMaidenhead(p2.lat, p2.lng) },
      geometry: { type: 'Point', coordinates: [p2.lng, p2.lat] },
    });
  }
  if (p1 && p2) {
    const segs = generateGreatCircleSegments(p1, p2, 64);
    features.push({
      type: 'Feature',
      properties: {
        role: 'geodesic_dx_path',
        distanceKm: Number(calculateDistance(p1.lat, p1.lng, p2.lat, p2.lng).toFixed(3)),
        forwardBearingDeg: Number(calculateBearing(p1.lat, p1.lng, p2.lat, p2.lng).toFixed(2)),
        backBearingDeg: Number(calculateBackBearing(p1.lat, p1.lng, p2.lat, p2.lng).toFixed(2)),
      },
      geometry:
        segs.length === 1
          ? { type: 'LineString', coordinates: segs[0].map(([lat, lng]) => [lng, lat]) }
          : {
              type: 'MultiLineString',
              coordinates: segs.map((seg) => seg.map(([lat, lng]) => [lng, lat])),
            },
    });
  }

  stations.forEach((st) => {
    const addr = resolveLocalizedAddress(st, lang);
    const fullRecord = buildFullLocalizedAddressRecord(st);
    features.push({
      type: 'Feature',
      properties: {
        id: st.id,
        name: st.name,
        dataset: st.dataset,
        country: st.country,
        region: st.region,
        subRegion: addr.displaySubRegion || st.subRegion || null,
        bandType: st.bandType,
        frequency: st.frequency || null,
        power: st.power || null,
        address: addr.displayAddress || st.address || null,
        originalAddress: fullRecord?.originalAddress || st.address || null,
        originalLanguage: fullRecord?.originalLanguage || null,
        localizedAddresses: fullRecord?.localizedAddresses || null,
        addressSource: fullRecord?.addressSource || null,
        addressUpdatedAt: fullRecord?.addressUpdatedAt || null,
        source: st.sourceLabel,
      },
      geometry: { type: 'Point', coordinates: [st.location.lng, st.location.lat] },
    });
  });

  const geojson = {
    type: 'FeatureCollection',
    name: 'WAVESPACE_Export',
    generatedAt: new Date().toISOString(),
    features,
  };
  downloadTextFile(
    `wavespace-export-${Date.now()}.geojson`,
    JSON.stringify(geojson, null, 2),
    'application/geo+json;charset=utf-8'
  );
}
