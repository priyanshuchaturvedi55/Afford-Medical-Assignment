export function isValidUrl(value) {
  try {
    // ensure protocol present
    const url = new URL(value)
    return ['http:', 'https:'].includes(url.protocol)
  } catch (e) {
    return false
  }
}

export function generateShortcode(length = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let s = ''
  for (let i = 0; i < length; i++) {
    s += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return s
}

export function formatExpiry(ts) {
  return new Date(ts).toString()
}
