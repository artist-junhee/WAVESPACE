import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      chunkSizeWarningLimit: 1850,
      rollupOptions: {
        output: {
          manualChunks: {
            leaflet: ['leaflet', 'react-leaflet'],
            motion: ['motion'],
            icons: ['lucide-react'],
            'i18n-data': [
              './src/i18n.ts',
              './src/i18n/kpCultural.ts',
              './src/i18n/multilingualNames.ts',
              './src/i18n/addressGazetteer.ts',
              './src/i18n/addressLocalization.ts',
            ],
            'map-registry': [
              './src/maps/registry/mapRegistry.ts',
              './src/maps/registry/mapCategories.ts',
            ],
            'radio-db-kr': ['./src/radio/krRadioData.ts', './src/radio/supplementalFrequencies.ts'],
            'radio-db-jp': ['./src/radio/jpRadioData.ts'],
            'radio-db-ru': ['./src/radio/ruRadioData.ts', './src/ru_stations.ts'],
            'global-facilities': ['./src/global_facilities.ts'],
          },
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
