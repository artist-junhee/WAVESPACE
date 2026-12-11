import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet marker icons in Vite production bundles
// @ts-ignore
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
// @ts-ignore
import markerIcon from 'leaflet/dist/images/marker-icon.png';
// @ts-ignore
import shadowIcon from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: shadowIcon,
});

// Re-export central global map registry for backward compatibility
export {
  BUILTIN_MAP_PROVIDERS as MAP_PROVIDERS,
  DEFAULT_BASE_MAP_ID as DEFAULT_PROVIDER_ID,
} from '@/src/maps/registry/mapRegistry';
