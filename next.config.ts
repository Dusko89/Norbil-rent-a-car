import type { NextConfig } from 'next'

// What a page may load and where it may send data. Turnstile (the check on the request form) is the
// only outside service; a new one, for example analytics, must be added here.
// There is no script-src: Next.js writes small inline scripts into every page, and allowing them
// safely needs a new code per visit, which would stop the pages from being ready-made files.
const TURNSTILE = 'https://challenges.cloudflare.com'
const CONTENT_SECURITY_POLICY = [
  `connect-src 'self' ${TURNSTILE}`,
  `frame-src ${TURNSTILE}`,
  // blob: is the postcard the guest writes.
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

// Sent with every page. Files in public/ and _next/static do not pass through here; their headers
// are in public/_headers.
const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: CONTENT_SECURITY_POLICY },
  // Always https, for a year after a visit.
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // The same as frame-ancestors, for old browsers.
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
]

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
  // Security headers for all, and "noindex" for every host except norbil.me (the workers.dev test
  // address, localhost), so a test copy can never compete with the live site in Google.
  async headers() {
    return [
      { source: '/:path*', headers: SECURITY_HEADERS },
      {
        source: '/:path*',
        missing: [{ type: 'host', value: 'norbil\\.me' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ]
  },
  // One address for the site: www moves to norbil.me. The car rule comes first, so an old www link
  // needs one step, not two.
  //
  // The old site's car pages were /vozila/<id>. Google knows them, so they move permanently
  // to /cars/<id>. Next.js keeps the query string (?from=...&loc=...) on the redirect.
  // 301 rather than Next's default 308, matching what the old URLs had before.
  async redirects() {
    const www = [{ type: 'host' as const, value: 'www\\.norbil\\.me' }]
    return [
      { source: '/vozila/:id', has: www, destination: 'https://norbil.me/cars/:id', statusCode: 301 },
      { source: '/:path*', has: www, destination: 'https://norbil.me/:path*', statusCode: 301 },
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
