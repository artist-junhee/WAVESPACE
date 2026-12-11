/**
 * Japan GSI DEM PNG elevation decoder.
 * Official formula from GSI (https://maps.gsi.go.jp/development/demtile.html):
 *   x = R * 65536 + G * 256 + B
 *   if x === 2^23 (8388608) => No Data (NaN)
 *   if x < 2^23  => elevation (m) = x * 0.01
 *   if x > 2^23  => elevation (m) = (x - 2^24) * 0.01
 */
export const GSI_DEM_NODATA = 8388608; // 2^23
const TWO_24 = 16777216; // 2^24

export function decodeGsiDemRgb(r: number, g: number, b: number): number | null {
  const x = r * 65536 + g * 256 + b;
  if (x === GSI_DEM_NODATA) return null;
  if (x < GSI_DEM_NODATA) return x * 0.01;
  return (x - TWO_24) * 0.01;
}

/**
 * Fetches exact terrain elevation (meters) from a GSI DEM PNG tile at given WGS-84 coordinates.
 * Useful for future radio Line-of-Sight / terrain profile elevation sampling over Japan.
 */
export async function sampleGsiDemElevation(
  lat: number,
  lng: number,
  zoom = 14,
  layer: 'dem_png' | 'dem5a_png' | 'dem1a_png' | 'demgm_png' = 'dem_png'
): Promise<number | null> {
  const n = 2 ** zoom;
  const xFloat = ((lng + 180) / 360) * n;
  const rad = (lat * Math.PI) / 180;
  const yFloat = ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * n;

  const tileX = Math.floor(xFloat);
  const tileY = Math.floor(yFloat);
  const pixelX = Math.min(255, Math.max(0, Math.floor((xFloat - tileX) * 256)));
  const pixelY = Math.min(255, Math.max(0, Math.floor((yFloat - tileY) * 256)));

  const url = `https://cyberjapandata.gsi.go.jp/xyz/${layer}/${zoom}/${tileX}/${tileY}.png`;

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0);
        const data = ctx.getImageData(pixelX, pixelY, 1, 1).data;
        resolve(decodeGsiDemRgb(data[0], data[1], data[2]));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}
