export interface GoogleTileSession {
  session: string;
  expiry: number; // epoch ms
  tileWidth: number;
  tileHeight: number;
  imageFormat: string;
}

const sessionCache = new Map<string, GoogleTileSession>();

function mapLangToGoogle(appLang: string): string {
  const map: Record<string, string> = {
    KR: 'ko',
    KP: 'ko',
    EN: 'en',
    JP: 'ja',
    CN: 'zh-CN',
    TW: 'zh-TW',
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
  };
  return map[appLang] || 'en';
}

/**
 * Creates or returns a cached session token from the official Google Map Tiles API v1.
 * Reference: https://developers.google.com/maps/documentation/tile/session_tokens
 */
export async function getOrCreateGoogleTileSession(
  apiKey: string,
  mapType: 'roadmap' | 'satellite' | 'terrain',
  appLang: string
): Promise<{ ok: true; session: GoogleTileSession } | { ok: false; error: string }> {
  const language = mapLangToGoogle(appLang);
  const region = appLang === 'KR' ? 'KR' : appLang === 'JP' ? 'JP' : 'US';
  const cacheKey = `${mapType}:${language}:${apiKey.slice(-6)}`;
  const cached = sessionCache.get(cacheKey);
  if (cached && cached.expiry > Date.now() + 60_000) {
    return { ok: true, session: cached };
  }

  try {
    const resp = await fetch(
      `https://tile.googleapis.com/v1/createSession?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mapType,
          language,
          region,
          scale: 'scaleFactor1x',
        }),
      }
    );

    if (!resp.ok) {
      return { ok: false, error: `Google Map Tiles session failed (HTTP ${resp.status})` };
    }

    const data = (await resp.json()) as {
      session?: string;
      expiry?: string;
      tileWidth?: number;
      tileHeight?: number;
      imageFormat?: string;
    };

    if (!data.session) {
      return { ok: false, error: 'Google createSession returned no session token' };
    }

    const parsed: GoogleTileSession = {
      session: data.session,
      expiry: data.expiry ? Number(data.expiry) * 1000 : Date.now() + 3600_000,
      tileWidth: data.tileWidth || 256,
      tileHeight: data.tileHeight || 256,
      imageFormat: data.imageFormat || 'png',
    };
    sessionCache.set(cacheKey, parsed);
    return { ok: true, session: parsed };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error creating Google tile session',
    };
  }
}
