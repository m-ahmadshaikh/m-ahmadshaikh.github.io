import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  timeout: 120_000,
  use: {
    baseURL: process.env.PREVIEW_URL || 'http://127.0.0.1:4330',
    viewport: { width: 1440, height: 900 },
  },
});