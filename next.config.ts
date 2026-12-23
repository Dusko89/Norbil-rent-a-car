import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Do not advertise the framework in every response.
  poweredByHeader: false,
  // Pin the project root. Without it Turbopack picks up an unrelated package-lock.json in the home folder.
  turbopack: {
    root: import.meta.dirname,
  },
}

export default nextConfig
