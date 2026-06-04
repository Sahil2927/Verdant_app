import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.verdant.app',
  appName: 'Verdant',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
