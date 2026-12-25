import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

// Every page is prerendered at build time and nothing is revalidated, so the prerendered
// HTML is read straight from the Worker's static assets: no R2 bucket, no KV, no extra cost.
// When the admin adds data that changes without a rebuild (R2), this needs a real cache.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  // Serve a cached page without starting the Next.js server. Keeps CPU time per request low
  // (the free plan allows 10 ms).
  enableCacheInterception: true,
})
