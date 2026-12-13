import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Component/unit tests for web/src — runs under `pnpm --dir web test:web`,
// which the root `pnpm test` (and therefore CI's unit-tests job) chains.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    // globals let @testing-library/react register its auto-cleanup afterEach;
    // without it renders accumulate across tests in a file.
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
