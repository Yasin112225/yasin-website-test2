import { createContext, useCallback, useContext, useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { dictionary } from './dictionary'
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  isLang,
  localePath,
  pick,
  switchLocalePath,
} from '../lib/utils'

const LanguageContext = createContext(null)

export function LanguageProvider({ lang, children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const isRTL = lang === 'fa'

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = isRTL ? 'rtl' : 'ltr'
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      /* storage can be unavailable in private mode — language still works for the session */
    }
  }, [lang, isRTL])

  const t = useCallback(
    (key, fallback) => {
      const entry = dictionary[key]
      if (!entry) return fallback ?? key
      // Dictionary values are [english, persian] tuples — index, never `pick`,
      // which is for content objects that carry their own translations.
      const value = Array.isArray(entry) ? entry[lang === 'fa' ? 1 : 0] : pick(entry, lang)
      return value || fallback || key
    },
    [lang],
  )

  /** Localize a data field: loc(product.name) */
  const loc = useCallback((value) => pick(value, lang), [lang])

  /** Build a route inside the active locale: p('/products') */
  const p = useCallback((path = '/') => localePath(lang, path), [lang])

  const otherLang = otherLanguage(lang)
  const switcherHref = switchLocalePath(location.pathname, otherLang)

  const switchLanguage = useCallback(
    (next) => {
      if (!isLang(next) || next === lang) return
      const target = switchLocalePath(location.pathname, next)
      navigate(`${target}${location.search}${location.hash}`)
    },
    [lang, location.hash, location.search, location.pathname, navigate],
  )

  const value = useMemo(
    () => ({
      lang,
      dir: isRTL ? 'rtl' : 'ltr',
      isRTL,
      isFa: lang === 'fa',
      t,
      loc,
      p,
      otherLang,
      switcherHref,
      switchLanguage,
    }),
    [lang, isRTL, t, loc, p, otherLang, switcherHref, switchLanguage],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}

export function otherLanguage(lang) {
  return lang === 'fa' ? 'en' : 'fa'
}

export function readStoredLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANG
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY)
    return isLang(stored) ? stored : DEFAULT_LANG
  } catch {
    return DEFAULT_LANG
  }
}
