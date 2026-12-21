// A number without a country code is interpreted as a Brazilian DDD + subscriber.
export function commercialNumber(value?: string) {
  const raw = value?.trim()
  if (!raw || !/^\+?[\d ().-]+$/.test(raw)) return
  const digits = raw.replace(/\D/g, '')
  if (!raw.startsWith('+') && /^[1-9]\d{9,10}$/.test(digits)) return '55' + digits
  if (/^55[1-9]\d{9,10}$/.test(digits) || (raw.startsWith('+') && /^[1-9]\d{9,14}$/.test(digits))) return digits
}
