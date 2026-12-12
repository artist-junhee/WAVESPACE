import type { Coordinates, StationRecord } from '@/src/types';
import { getMultilingualSearchTokens, resolveStationDisplay } from '@/src/i18n/multilingualNames';
import { getLocalizedAddressSearchTokens } from '@/src/i18n/addressLocalization';
import { parseCoordinateString } from '@/src/lib/utils';

export interface SearchLocationResult {
  coords: Coordinates;
  label: string;
  source: 'coordinates' | 'station' | 'nominatim';
  stationId?: string;
}

export interface SearchError {
  code: 'empty' | 'not_found' | 'rate_limited' | 'timeout' | 'network_error';
  message: string;
}

export type GeocodeOutcome =
  | { ok: true; result: SearchLocationResult }
  | { ok: false; error: SearchError };

/**
 * Resolves user input in priority order:
 * 1. Direct decimal or DMS coordinates (instant, offline)
 * 2. Exact / best built-in or personal station match (optional fast match if exact)
 * 3. OpenStreetMap Nominatim geocoding API with timeout and structured error handling
 */
export async function resolveLocationQuery(
  rawQuery: string,
  catalog: StationRecord[],
  signal?: AbortSignal,
  lang = 'KR'
): Promise<GeocodeOutcome> {
  const query = rawQuery.trim();
  if (!query) {
    return { ok: false, error: { code: 'empty', message: 'Empty query' } };
  }

  // 1. Direct coordinate parsing (e.g. "37.5665, 126.9780" or DMS)
  const parsedCoords = parseCoordinateString(query);
  if (parsedCoords) {
    return {
      ok: true,
      result: {
        coords: parsedCoords,
        label: `${parsedCoords.lat.toFixed(4)}, ${parsedCoords.lng.toFixed(4)}`,
        source: 'coordinates',
      },
    };
  }

  // 2. Check exact station name / multilingual alias match locally first
  const lower = query.normalize('NFC').toLowerCase().replace(/후국오카/g, '후쿠오카').replace(/후국쓰/g, '후쿠쓰');
  const exactStation = catalog.find(
    (s) =>
      s.name.toLowerCase() === lower ||
      s.originalName?.toLowerCase() === lower ||
      s.englishName?.toLowerCase() === lower
  );
  if (exactStation) {
    return {
      ok: true,
      result: {
        coords: exactStation.location,
        label: resolveStationDisplay(exactStation, lang).primaryName,
        source: 'station',
        stationId: exactStation.id,
      },
    };
  }

  // 3. OpenStreetMap Nominatim Geocoding with 8-second timeout
  const timeoutController = new AbortController();
  const timer = window.setTimeout(() => timeoutController.abort(), 8000);

  const onExternalAbort = () => timeoutController.abort();
  signal?.addEventListener('abort', onExternalAbort);

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`;
    const resp = await fetch(url, {
      signal: timeoutController.signal,
      headers: {
        Accept: 'application/json',
      },
    });

    if (resp.status === 429) {
      return {
        ok: false,
        error: { code: 'rate_limited', message: 'Geocoding rate limit reached. Please retry shortly.' },
      };
    }

    if (!resp.ok) {
      return {
        ok: false,
        error: { code: 'network_error', message: `Geocoding request failed (HTTP ${resp.status})` },
      };
    }

    const data = (await resp.json()) as Array<{ lat: string; lon: string; display_name?: string }>;
    if (!Array.isArray(data) || data.length === 0) {
      // Fallback: check partial local station match (including multilingual & localized address tokens) before reporting not_found
      const partialStation = catalog.find(
        (s) =>
          s.name.toLowerCase().includes(lower) ||
          (s.address && s.address.toLowerCase().includes(lower)) ||
          getMultilingualSearchTokens(s).toLowerCase().includes(lower) ||
          getLocalizedAddressSearchTokens(s).toLowerCase().includes(lower)
      );
      if (partialStation) {
        return {
          ok: true,
          result: {
            coords: partialStation.location,
            label: resolveStationDisplay(partialStation, lang).primaryName,
            source: 'station',
            stationId: partialStation.id,
          },
        };
      }
      return { ok: false, error: { code: 'not_found', message: 'Location not found' } };
    }

    const lat = parseFloat(data[0].lat);
    const lng = parseFloat(data[0].lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return { ok: false, error: { code: 'not_found', message: 'Invalid coordinates returned' } };
    }

    return {
      ok: true,
      result: {
        coords: { lat, lng },
        label: data[0].display_name?.split(',').slice(0, 2).join(', ') || query,
        source: 'nominatim',
      },
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return { ok: false, error: { code: 'timeout', message: 'Search request timed out' } };
    }
    // Offline fallback to partial local station match (including localized address tokens)
    const partialStation = catalog.find(
      (s) =>
        s.name.toLowerCase().includes(lower) ||
        getMultilingualSearchTokens(s).toLowerCase().includes(lower) ||
        getLocalizedAddressSearchTokens(s).toLowerCase().includes(lower)
    );
    if (partialStation) {
      return {
        ok: true,
        result: {
          coords: partialStation.location,
          label: resolveStationDisplay(partialStation, lang).primaryName,
          source: 'station',
          stationId: partialStation.id,
        },
      };
    }
    return {
      ok: false,
      error: {
        code: 'network_error',
        message: err instanceof Error ? err.message : 'Network error during search',
      },
    };
  } finally {
    window.clearTimeout(timer);
    signal?.removeEventListener('abort', onExternalAbort);
  }
}
