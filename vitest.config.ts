import { defineConfig } from 'vitest/config'

// Unit tests for plain TypeScript logic (dates, prices). They run in Node, without a browser.
export default defineConfig({
  resolve: {
    // Read the "@/..." paths from tsconfig.json, the same way Next.js does.
    tsconfigPaths: true,
  },
  test: {
    include: ['src/**/*.test.ts', 'workers/**/*.test.ts'],
    environment: 'node',
  },
})
