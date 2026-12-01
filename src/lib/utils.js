/** Tiny class-name joiner — keeps conditional class logic readable. */
export function cn(...parts) {
  return parts.filter(Boolean).join(' ')
}

export const LANGS = ['en', 'fa']
export const DEFAULT_LANG = 'en'
export const LANG_STORAGE_KEY = 'yasin.lang'

export function isLang(value) {
  return LANGS.includes(value)
}

/** Build a localized route, e.g. localePath('fa', '/products') -> '/fa/products' */
export function localePath(lang, path = '/') {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  return `/${lang}${clean}`
}

/**
 * Replace the locale segment of a pathname while preserving the rest.
 * Used by the language switcher so users keep their place on the site.
 */
export function switchLocalePath(pathname, nextLang) {
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length === 0) return `/${nextLang}`
  if (isLang(segments[0])) {
    segments[0] = nextLang
  } else {
    segments.unshift(nextLang)
  }
  return `/${segments.join('/')}`
}

/** Resolve a possibly-bilingual field {en, fa} or plain string. */
export function pick(value, lang) {
  if (value == null) return ''
  if (typeof value === 'string' || typeof value === 'number') return value
  if (Array.isArray(value)) return value.map((entry) => pick(entry, lang))
  return value[lang] ?? value.en ?? ''
}

export function formatPrice(price, lang, period) {
  const amount = new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US', {
    maximumFractionDigits: 0,
  }).format(price)

  if (lang === 'fa') {
    const unit = `دلار`
    return period === 'mo' ? `${amount} ${unit} / ماه` : `${amount} ${unit}`
  }
  const prefix = `$${amount}`
  return period === 'mo' ? `${prefix} /mo` : prefix
}

export function formatDate(iso, lang) {
  try {
    return new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
