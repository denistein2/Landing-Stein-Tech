import type { NextConfig } from 'next'
import { PHASE_PRODUCTION_BUILD } from 'next/constants'
import { assertCommercialChannel } from './src/lib/release'

const headers = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'X-DNS-Prefetch-Control', value: 'off' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
]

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
    return [
      { source: '/((?!demos/).*)', headers: [...headers, { key: 'X-Frame-Options', value: 'DENY' }] },
      // Only the portal itself may frame its demos.
      { source: '/demos/:path*', headers: [...headers, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }] },
    ]
  },
}

export default function nextConfig(phase: string) {
  if (phase === PHASE_PRODUCTION_BUILD) assertCommercialChannel(process.env)
  return config
}
