// DDD without zeros, then a nine-digit mobile or an eight-digit landline.
const brazilian = /^55[1-9]{2}(9\d{8}|[2-5]\d{7})$/

// A number without a country code is interpreted as a Brazilian DDD + subscriber.
export function commercialNumber(value?: string) {
  const raw = value?.trim()
  if (!raw || !/^\+?[\d ().-]+$/.test(raw)) return
  const digits = raw.replace(/\D/g, '')
  if (brazilian.test(digits)) return digits
  if (!raw.startsWith('+')) return brazilian.test('55' + digits) ? '55' + digits : undefined
  if (!digits.startsWith('55') && /^[1-9]\d{9,14}$/.test(digits)) return digits
}
