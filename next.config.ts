import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Do not advertise the framework in every response.
  poweredByHeader: false,
  // Pin the project root. Without it Turbopack picks up an unrelated package-lock.json in the home folder.
  turbopack: {
    root: import.meta.dirname,
  },
  // The images are already resized WebP files. Serving them as they are keeps the Cloudflare
  // deploy free of an image optimisation service; revisit when the real photos arrive.
  images: {
    unoptimized: true,
  },
  // Only norbil.me may be indexed. Every other host (the workers.dev test address, localhost)
  // gets "noindex", so a test copy can never compete with the live site in Google.
  async headers() {
    return [
      {
        source: '/:path*',
        missing: [{ type: 'host', value: 'norbil\\.me' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ]
  },
  // The old site's car pages were /vozila/<id>. Google knows them, so they move permanently
  // to /cars/<id>. Next.js keeps the query string (?from=...&loc=...) on the redirect.
  // 301 rather than Next's default 308, matching what the old URLs had before.
  async redirects() {
    return [
      {
        source: '/vozila/:id',
        destination: '/cars/:id',
        statusCode: 301,
      },
    ]
  },
  experimental: {
    // One 404 page for unmatched URLs, needed because the site has three root layouts.
    globalNotFound: true,
  },
}

export default nextConfig
