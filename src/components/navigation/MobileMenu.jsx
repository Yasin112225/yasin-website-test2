import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { nav } from '../../data/site'
import Logo from '../common/Logo'
import LanguageSwitcher from './LanguageSwitcher'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'

const secondaryLinks = [
  { key: 'nav.about', to: '/about' },
  { key: 'nav.team', to: '/team' },
  { key: 'nav.careers', to: '/careers' },
  { key: 'nav.faq', to: '/faq' },
  { key: 'nav.cooperation', to: '/cooperation' },
  { key: 'nav.contact', to: '/contact' },
]

export default function MobileMenu({ open, onClose }) {
  const { t, p } = useLang()
  const closeRef = useRef(null)
  const reduce = useReducedMotion()
  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const focusTimer = setTimeout(() => closeRef.current?.focus(), 60)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement) previous.focus?.()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.menu')}
          className="fixed inset-0 z-[72] flex flex-col overflow-y-auto bg-ink lg:hidden"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-5 sm:px-8">
            <Logo onClick={onClose} />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t('nav.close')}
              className="grid h-9 w-9 place-items-center rounded-control border border-line text-paper transition-colors duration-200 hover:border-[#4a4a4a]"
            >
              <X size={17} strokeWidth={1.7} />
            </button>
          </div>

          <nav aria-label={t('nav.menu')} className="flex-1 px-5 pb-10 pt-2 sm:px-8">
            <ul>
              {nav.primary.map((link) => (
                <li key={link.to} className="border-b border-line">
                  <Link
                    to={p(link.to)}
                    onClick={onClose}
                    className="block py-4 font-display text-[1.25rem] font-semibold text-paper transition-colors duration-200"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
              {secondaryLinks.map((link) => (
                <Link
                  key={link.to}
                  to={p(link.to)}
                  onClick={onClose}
                  className="link-quiet py-1"
                >
                  {t(link.key)}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
              <LanguageSwitcher />
              <Link
                to={p('/contact')}
                onClick={onClose}
                className="inline-flex h-9 items-center rounded-control bg-accent px-4 font-body text-[0.8125rem] font-semibold text-paper"
              >
                {t('action.startConversation')}
              </Link>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
