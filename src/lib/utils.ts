import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Coordinates, DistanceUnit } from '@/src/types';

export const EARTH_RADIUS_KM = 6371.0088;
export const EARTH_CIRCUMFERENCE_KM = 2 * Math.PI * EARTH_RADIUS_KM;
const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isValidCoordinates(lat: number, lng: number): boolean {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

/**
 * Haversine great-circle distance in kilometers (WGS-84 mean Earth radius).
 * Preserves exact original function signature for full compatibility.
 */
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * DEG_TO_RAD;
  const dLon = (lon2 - lon1) * DEG_TO_RAD;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * DEG_TO_RAD) *
      Math.cos(lat2 * DEG_TO_RAD) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
  return R * c;
}

/**
 * Initial forward azimuth (bearing) from point 1 to point 2 in degrees [0, 360).
 */
export function calculateBearing(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const φ1 = lat1 * DEG_TO_RAD;
  const φ2 = lat2 * DEG_TO_RAD;
  const Δλ = (lon2 - lon1) * DEG_TO_RAD;

  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  const θ = Math.atan2(y, x);
  return (θ * RAD_TO_DEG + 360) % 360;
}

/**
 * True spherical reciprocal (back) azimuth from point 2 back to point 1 in degrees [0, 360).
 */
export function calculateBackBearing(lat1: number, lon1: number, lat2: number, lon2: number): number {
  return calculateBearing(lat2, lon2, lat1, lon1);
}

/**
 * Spherical great-circle midpoint between two coordinates.
 */
export function calculateMidpoint(lat1: number, lon1: number, lat2: number, lon2: number): Coordinates {
  const φ1 = lat1 * DEG_TO_RAD;
  const λ1 = lon1 * DEG_TO_RAD;
  const φ2 = lat2 * DEG_TO_RAD;
  const Δλ = (lon2 - lon1) * DEG_TO_RAD;

  const bx = Math.cos(φ2) * Math.cos(Δλ);
  const by = Math.cos(φ2) * Math.sin(Δλ);

  const φ3 = Math.atan2(
    Math.sin(φ1) + Math.sin(φ2),
    Math.sqrt((Math.cos(φ1) + bx) ** 2 + by ** 2)
  );
  const λ3 = λ1 + Math.atan2(by, Math.cos(φ1) + bx);

  const normLng = (((λ3 * RAD_TO_DEG) + 540) % 360) - 180;
  return { lat: φ3 * RAD_TO_DEG, lng: normLng };
}

/**
 * Spherical forward destination point given start coord, bearing (deg), and distance (km).
 */
export function destinationPoint(
  lat: number,
  lng: number,
  bearingDeg: number,
  distanceKm: number
): Coordinates {
  const δ = distanceKm / EARTH_RADIUS_KM;
  const θ = bearingDeg * DEG_TO_RAD;
  const φ1 = lat * DEG_TO_RAD;
  const λ1 = lng * DEG_TO_RAD;

  const sinφ2 = Math.sin(φ1) * Math.cos(δ) + Math.cos(φ1) * Math.sin(δ) * Math.cos(θ);
  const φ2 = Math.asin(Math.max(-1, Math.min(1, sinφ2)));
  const y = Math.sin(θ) * Math.sin(δ) * Math.cos(φ1);
  const x = Math.cos(δ) - Math.sin(φ1) * Math.sin(φ2);
  const λ2 = λ1 + Math.atan2(y, x);

  const normLng = (((λ2 * RAD_TO_DEG) + 540) % 360) - 180;
  return { lat: φ2 * RAD_TO_DEG, lng: normLng };
}

/**
 * Generates curved great-circle geodesic polyline segments split cleanly at the antimeridian (±180°).
 */
export function generateGreatCircleSegments(
  p1: Coordinates,
  p2: Coordinates,
  steps = 96
): [number, number][][] {
  const φ1 = p1.lat * DEG_TO_RAD;
  const λ1 = p1.lng * DEG_TO_RAD;
  const φ2 = p2.lat * DEG_TO_RAD;
  const λ2 = p2.lng * DEG_TO_RAD;

  const d =
    2 *
    Math.asin(
      Math.min(
        1,
        Math.sqrt(
          Math.sin((φ2 - φ1) / 2) ** 2 +
            Math.cos(φ1) * Math.cos(φ2) * Math.sin((λ2 - λ1) / 2) ** 2
        )
      )
    );

  if (!Number.isFinite(d) || d < 1e-6) {
    return [[[p1.lat, p1.lng], [p2.lat, p2.lng]]];
  }

  const sinD = Math.sin(d);
  const points: [number, number][] = [];

  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const A = Math.sin((1 - f) * d) / sinD;
    const B = Math.sin(f * d) / sinD;

    const x = A * Math.cos(φ1) * Math.cos(λ1) + B * Math.cos(φ2) * Math.cos(λ2);
    const y = A * Math.cos(φ1) * Math.sin(λ1) + B * Math.cos(φ2) * Math.sin(λ2);
    const z = A * Math.sin(φ1) + B * Math.sin(φ2);

    const lat = Math.atan2(z, Math.sqrt(x * x + y * y)) * RAD_TO_DEG;
    const lng = Math.atan2(y, x) * RAD_TO_DEG;
    points.push([lat, lng]);
  }

  // Split polyline segments where longitude jumps across the ±180° antimeridian
  const segments: [number, number][][] = [];
  let current: [number, number][] = [points[0]];

  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    if (Math.abs(curr[1] - prev[1]) > 180) {
      if (current.length > 0) segments.push(current);
      current = [curr];
    } else {
      current.push(curr);
    }
  }
  if (current.length > 0) segments.push(current);
  return segments;
}

/**
 * Complementary theoretical Long-Path geodesic values.
 */
export function calculateLongPath(distanceKm: number, forwardBearing: number) {
  return {
    distanceKm: Math.max(0, EARTH_CIRCUMFERENCE_KM - distanceKm),
    bearing: (forwardBearing + 180) % 360,
  };
}

const COMPASS_16 = [
  'N', 'NNE', 'NE', 'ENE',
  'E', 'ESE', 'SE', 'SSE',
  'S', 'SSW', 'SW', 'WSW',
  'W', 'WNW', 'NW', 'NNW',
] as const;

export function bearingToCompass(bearing: number): string {
  const normalized = ((bearing % 360) + 360) % 360;
  const idx = Math.round(normalized / 22.5) % 16;
  return COMPASS_16[idx];
}

/**
 * Converts WGS-84 coordinates into standard 6-character Maidenhead QTH Grid Locator.
 */
export function latLngToMaidenhead(lat: number, lng: number): string {
  if (!isValidCoordinates(lat, lng)) return '------';
  const clampedLat = Math.max(-89.9999, Math.min(89.9999, lat));
  const adjLng = lng + 180;
  const adjLat = clampedLat + 90;

  const fieldLng = Math.floor(adjLng / 20);
  const fieldLat = Math.floor(adjLat / 10);
  const squareLng = Math.floor((adjLng % 20) / 2);
  const squareLat = Math.floor(adjLat % 10);
  const subLng = Math.floor(((adjLng % 2) / 2) * 24);
  const subLat = Math.floor((adjLat % 1) * 24);

  const A = 'A'.charCodeAt(0);
  const a = 'a'.charCodeAt(0);
  return (
    String.fromCharCode(A + fieldLng) +
    String.fromCharCode(A + fieldLat) +
    String(squareLng) +
    String(squareLat) +
    String.fromCharCode(a + subLng) +
    String.fromCharCode(a + subLat)
  );
}

export function convertDistance(km: number, unit: DistanceUnit): number {
  if (unit === 'mi') return km * 0.62137119;
  if (unit === 'nm') return km * 0.5399568;
  return km;
}

export function unitLabel(unit: DistanceUnit): string {
  if (unit === 'mi') return 'MI';
  if (unit === 'nm') return 'NM';
  return 'KM';
}

export function formatDistanceValue(km: number, unit: DistanceUnit, decimals = 2): string {
  return convertDistance(km, unit).toFixed(decimals);
}

export function formatCoords(lat: number, lng: number, precision = 5): string {
  return `${lat.toFixed(precision)}, ${lng.toFixed(precision)}`;
}

/**
 * Parses coordinate inputs in decimal degrees (e.g. "37.5665, 126.9780", "37.5665N 126.9780E")
 * or DMS (e.g. `37°33'59"N 126°58'41"E`). Returns null if input is not coordinates.
 */
export function parseCoordinateString(raw: string): Coordinates | null {
  const input = raw.trim();
  if (!input) return null;

  // 1. Decimal degrees with optional N/S/E/W suffixes
  const decRegex =
    /^([+-]?\d{1,2}(?:\.\d+)?)\s*°?\s*([NSns])?[\s,;]+([+-]?\d{1,3}(?:\.\d+)?)\s*°?\s*([EWew])?$/;
  const decMatch = input.match(decRegex);
  if (decMatch) {
    let lat = parseFloat(decMatch[1]);
    let lng = parseFloat(decMatch[3]);
    if (decMatch[2]?.toUpperCase() === 'S') lat = -Math.abs(lat);
    if (decMatch[2]?.toUpperCase() === 'N') lat = Math.abs(lat);
    if (decMatch[4]?.toUpperCase() === 'W') lng = -Math.abs(lng);
    if (decMatch[4]?.toUpperCase() === 'E') lng = Math.abs(lng);
    if (isValidCoordinates(lat, lng)) return { lat, lng };
  }

  // 2. DMS format: 37°33'59.4"N 126°58'41.0"E
  const dmsRegex =
    /^(\d{1,2})[°d\s]+(\d{1,2})['m\s]+(\d{1,2}(?:\.\d+)?)["s\s]*([NSns])[\s,;]+(\d{1,3})[°d\s]+(\d{1,2})['m\s]+(\d{1,2}(?:\.\d+)?)["s\s]*([EWew])$/;
  const dmsMatch = input.match(dmsRegex);
  if (dmsMatch) {
    let lat = parseInt(dmsMatch[1], 10) + parseInt(dmsMatch[2], 10) / 60 + parseFloat(dmsMatch[3]) / 3600;
    let lng = parseInt(dmsMatch[5], 10) + parseInt(dmsMatch[6], 10) / 60 + parseFloat(dmsMatch[7]) / 3600;
    if (dmsMatch[4].toUpperCase() === 'S') lat = -lat;
    if (dmsMatch[8].toUpperCase() === 'W') lng = -lng;
    if (isValidCoordinates(lat, lng)) return { lat, lng };
  }

  return null;
}

export function isValidHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isValidTileUrl(url: string): boolean {
  const trimmed = url.trim();
  // Temporarily replace tile template placeholders to validate base URL structure
  const probe = trimmed
    .replace(/\{s\}/gi, 'a')
    .replace(/\{z\}/gi, '1')
    .replace(/\{x\}/gi, '1')
    .replace(/\{y\}/gi, '1')
    .replace(/\{-y\}/gi, '1')
    .replace(/\{r\}/gi, '');
  if (!isValidHttpUrl(probe)) return false;
  return /\{z\}/i.test(trimmed) && /\{x\}/i.test(trimmed) && /\{-?y\}/i.test(trimmed);
}

export function sanitizeCssFontName(filename: string): string {
  const base = filename.replace(/\.[^/.]+$/, '');
  const clean = base.replace(/[^a-zA-Z0-9가-힣_\-\s]/g, '').trim();
  return clean.slice(0, 48) || 'WavespaceCustomFont';
}
