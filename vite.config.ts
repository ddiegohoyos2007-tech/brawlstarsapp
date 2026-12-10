import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// BASE_PATH permite publicar en GitHub Pages (p. ej. /brawlstarsapp/).
// Para Capacitor (iOS/Android) se usa './' por defecto.
const base = process.env.BASE_PATH ?? './';

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png', 'icons/*.svg', 'data/*.json'],
      manifest: {
        name: 'Brawl Meta Picks',
        short_name: 'Meta Picks',
        description: 'Mapas competitivos, mejores picks y counters. Datos de Brawlify.',
        lang: 'es',
        theme_color: '#14102b',
        background_color: '#14102b',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '.',
        scope: '.',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,json}'],
        runtimeCaching: [
          {
            // Datos en vivo de Brawlify: red primero, caché si no hay conexión.
            urlPattern: /^https:\/\/api\.brawlify\.com\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'brawlify-api',
              networkTimeoutSeconds: 8,
              expiration: { maxEntries: 400, maxAgeSeconds: 60 * 60 * 24 * 7 }
            }
          },
          {
            // Imágenes de brawlers y mapas.
            urlPattern: /^https:\/\/cdn\.brawlify\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'brawlify-cdn',
              expiration: { maxEntries: 800, maxAgeSeconds: 60 * 60 * 24 * 30 }
            }
          }
        ]
      }
    })
  ]
});
