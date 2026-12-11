import type { TileProtocol } from '@/src/maps/registry/tileMetadata';
import { isValidHttpUrl } from '@/src/lib/utils';

export interface TileUrlTestResult {
  ok: boolean;
  sampleUrl: string;
  width?: number;
  height?: number;
  message: string;
}

/**
 * True TMS Y-axis inversion formula: reverseY = 2^z - 1 - y
 */
export function toTmsY(z: number, y: number): number {
  return Math.pow(2, z) - 1 - y;
}

/**
 * Tests a user-entered custom tile URL live in the browser by loading a real sample tile image
 * (Seoul z=10 x=873 y=397, or TMS-inverted y=626). Works even on non-CORS servers using Image().
 */
export function testCustomTileUrl(
  templateUrl: string,
  protocol: TileProtocol
): Promise<TileUrlTestResult> {
  const trimmed = templateUrl.trim();
  if (!trimmed) {
    return Promise.resolve({ ok: false, sampleUrl: '', message: 'URL is empty.' });
  }

  const z = 10;
  const x = 873; // Seoul
  const y = protocol === 'tms' ? toTmsY(z, 397) : 397;

  const sampleUrl = trimmed
    .replace(/\{s\}/gi, 'a')
    .replace(/\{r\}/gi, '')
    .replace(/\{z\}/gi, String(z))
    .replace(/\{x\}/gi, String(x))
    .replace(/\{y\}/gi, String(y))
    .replace(/\{-y\}/gi, String(toTmsY(z, 397)));

  if (!isValidHttpUrl(sampleUrl)) {
    return Promise.resolve({
      ok: false,
      sampleUrl,
      message: 'URL must start with http:// or https://.',
    });
  }

  return new Promise((resolve) => {
    const img = new Image();
    const timer = window.setTimeout(() => {
      img.src = '';
      resolve({ ok: false, sampleUrl, message: 'Tile request timed out (8s).' });
    }, 8000);

    img.onload = () => {
      window.clearTimeout(timer);
      resolve({
        ok: true,
        sampleUrl,
        width: img.naturalWidth,
        height: img.naturalHeight,
        message: `Loaded sample tile (${img.naturalWidth}×${img.naturalHeight}px).`,
      });
    };

    img.onerror = () => {
      window.clearTimeout(timer);
      resolve({
        ok: false,
        sampleUrl,
        message: 'Sample tile failed to load (check URL, zoom/region coverage, or API key).',
      });
    };

    img.src = sampleUrl;
  });
}

export interface TileJsonSummary {
  ok: boolean;
  name?: string;
  tileUrl?: string;
  minZoom?: number;
  maxZoom?: number;
  attribution?: string;
  format?: string;
  error?: string;
}

/**
 * Fetches and parses a TileJSON metadata document (e.g. MapTiler tiles.json)
 * to auto-populate custom map fields safely.
 */
export async function fetchTileJsonMetadata(tileJsonUrl: string): Promise<TileJsonSummary> {
  if (!isValidHttpUrl(tileJsonUrl)) {
    return { ok: false, error: 'Invalid TileJSON URL' };
  }
  try {
    const resp = await fetch(tileJsonUrl);
    if (!resp.ok) return { ok: false, error: `HTTP ${resp.status}` };
    const data = (await resp.json()) as {
      name?: string;
      tiles?: string[];
      minzoom?: number;
      maxzoom?: number;
      attribution?: string;
      format?: string;
    };
    const firstTile = Array.isArray(data.tiles) ? data.tiles[0] : undefined;
    if (!firstTile) return { ok: false, error: 'TileJSON contains no tiles[] array' };
    return {
      ok: true,
      name: data.name,
      tileUrl: firstTile,
      minZoom: typeof data.minzoom === 'number' ? data.minzoom : 0,
      maxZoom: typeof data.maxzoom === 'number' ? data.maxzoom : 19,
      attribution: data.attribution,
      format: data.format,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'TileJSON fetch failed (CORS or network)',
    };
  }
}
