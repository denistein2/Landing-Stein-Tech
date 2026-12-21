import type { NextConfig } from 'next'

const config: NextConfig = {
  poweredByHeader: false,
  // Netlify supplies CONTEXT at build time, not necessarily in the Next server function.
  // Only a public flag is inlined. Credentials and contact settings stay server-side.
  env: {
    STEIN_BUILD_INDEX_MODE: process.env.CONTEXT === 'production'
      ? (process.env.SITE_INDEXABLE === undefined || process.env.SITE_INDEXABLE === 'true' ? 'production' : 'blocked')
      : (process.env.CONTEXT ? 'blocked' : 'unknown'),
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'X-DNS-Prefetch-Control', value: 'off' },
        { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
      ],
    }]
  },
}

export default config
