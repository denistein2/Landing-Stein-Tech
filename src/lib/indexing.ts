// Only the public production host may opt in by default. A deliberate opt-out wins.
// Production is Vercel (VERCEL_ENV) or Netlify (CONTEXT); the host check keeps previews out either way.
export function allowIndexing(env: Record<string, string | undefined>, host: string | null, buildMode = 'unknown') {
  if (buildMode === 'blocked') return false
  const production = (env.CONTEXT ?? env.VERCEL_ENV ?? buildMode) === 'production'
  if (!production || host !== 'steintechnology.com.br') return false
  if (env.SITE_URL && !/^https:\/\/steintechnology\.com\.br\/?$/.test(env.SITE_URL)) return false
  return env.SITE_INDEXABLE === undefined || env.SITE_INDEXABLE === 'true'
}
