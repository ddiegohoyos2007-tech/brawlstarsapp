import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.metapicks.brawl',
  appName: 'Brawl Meta Picks',
  webDir: 'dist',
  backgroundColor: '#14102b',
  plugins: {
    // Hace las peticiones HTTP de forma nativa: evita bloqueos CORS
    // al consultar api.brawlify.com desde la app de iOS/Android.
    CapacitorHttp: { enabled: true }
  }
};

export default config;
