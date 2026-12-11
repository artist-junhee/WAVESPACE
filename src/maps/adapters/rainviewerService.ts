export interface RainViewerFrame {
  time: number; // Unix seconds
  path: string;
}

export interface RainViewerMetadata {
  host: string;
  generated: number;
  past: RainViewerFrame[];
  nowcast: RainViewerFrame[];
}

const RAINVIEWER_API = 'https://api.rainviewer.com/public/weather-maps.json';
let cachedMeta: { fetchedAt: number; data: RainViewerMetadata } | null = null;

/**
 * Fetches live RainViewer weather-maps.json metadata (cached 5 minutes to respect rate limits).
 */
export async function fetchRainViewerMetadata(
  force = false
): Promise<{ ok: true; data: RainViewerMetadata } | { ok: false; error: string }> {
  if (!force && cachedMeta && Date.now() - cachedMeta.fetchedAt < 5 * 60 * 1000) {
    return { ok: true, data: cachedMeta.data };
  }

  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), 8000);
  try {
    const resp = await fetch(RAINVIEWER_API, { signal: ctrl.signal });
    if (!resp.ok) {
      return { ok: false, error: `RainViewer API HTTP ${resp.status}` };
    }
    const json = (await resp.json()) as {
      host?: string;
      generated?: number;
      radar?: { past?: RainViewerFrame[]; nowcast?: RainViewerFrame[] };
    };
    if (!json.host) {
      return { ok: false, error: 'RainViewer response missing host' };
    }
    const data: RainViewerMetadata = {
      host: json.host,
      generated: json.generated || Math.floor(Date.now() / 1000),
      past: Array.isArray(json.radar?.past) ? json.radar!.past : [],
      nowcast: Array.isArray(json.radar?.nowcast) ? json.radar!.nowcast : [],
    };
    cachedMeta = { fetchedAt: Date.now(), data };
    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'RainViewer metadata fetch failed',
    };
  } finally {
    window.clearTimeout(timer);
  }
}
