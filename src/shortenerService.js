import { generateShortcode } from './helpers'

const STORAGE_KEY = 'url_shortener_mappings_v1'

function loadAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch (e) {
    return {}
  }
}

function saveAll(map) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
}

export function createShort(originalUrl, { customShortcode = '', validityMinutes = 30 } = {}) {
  const all = loadAll()

  // validate uniqueness if custom shortcode provided
  if (customShortcode) {
    if (all[customShortcode]) {
      throw new Error('SHORTCODE_TAKEN')
    }
    // simple validation
    if (!/^[a-zA-Z0-9_-]{3,20}$/.test(customShortcode)) {
      throw new Error('INVALID_SHORTCODE')
    }
  }

  // generate until unique
  let shortcode = customShortcode || generateShortcode(6)
  while (!customShortcode && all[shortcode]) {
    shortcode = generateShortcode(6)
  }

  const now = Date.now()
  const expiry = now + (Number(validityMinutes) || 30) * 60 * 1000

  all[shortcode] = {
    shortcode,
    originalUrl,
    createdAt: now,
    expiry,
    clicks: 0
  }

  saveAll(all)
  return all[shortcode]
}

export function getByShortcode(shortcode) {
  const all = loadAll()
  return all[shortcode] || null
}

export function incrementClick(shortcode) {
  const all = loadAll()
  const rec = all[shortcode]
  if (!rec) return null
  rec.clicks = (rec.clicks || 0) + 1
  all[shortcode] = rec
  saveAll(all)
  return rec
}

export function listAll() {
  const all = loadAll()
  // return array sorted by createdAt desc
  return Object.values(all).sort((a, b) => b.createdAt - a.createdAt)
}

export function deleteShortcode(shortcode) {
  const all = loadAll()
  delete all[shortcode]
  saveAll(all)
}
