// Only the public production host may opt in by default. A deliberate opt-out wins.
export function allowIndexing(env: Record<string, string | undefined>, host: string | null) {
  if (env.VERCEL_ENV !== 'production' || host !== 'steintechnology.com.br') return false
  if (env.SITE_URL && !/^https:\/\/steintechnology\.com\.br\/?$/.test(env.SITE_URL)) return false
  return env.SITE_INDEXABLE === undefined || env.SITE_INDEXABLE === 'true'
}
