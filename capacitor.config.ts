import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.habbit.app',
  appName: 'Habbit',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
