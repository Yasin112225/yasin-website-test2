import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, ShoppingBag } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { useCart } from '../../contexts/CartContext'
import { nav } from '../../data/site'
import { cn } from '../../lib/utils'
import Logo from '../common/Logo'
import LanguageSwitcher from '../navigation/LanguageSwitcher'
import MobileMenu from '../navigation/MobileMenu'

/**
 * Stable, understated header: one row, five links, one CTA.
 * It never hides on scroll — the page moves, the chrome does not.
 */
export default function Header() {
  const { t, p } = useLang()
  const { count, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[60] border-b transition-colors duration-200',
          scrolled ? 'border-line bg-ink/92 backdrop-blur-md' : 'border-line/60 bg-ink/80 backdrop-blur-md',
        )}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <div className="flex items-center gap-8 lg:gap-10">
            <Logo />
            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
              {nav.primary.map((link) => (
                <NavLink
                  key={link.to}
                  to={p(link.to)}
                  className={({ isActive }) =>
                    cn(
                      'relative py-1 font-body text-[0.875rem] transition-colors duration-200',
                      isActive ? 'text-paper' : 'text-mist hover:text-paper',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {t(link.key)}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute -bottom-1 start-0 h-[2px] w-full rounded-full bg-accent transition-opacity duration-200',
                          isActive ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher className="hidden sm:inline-flex" />

            <button
              type="button"
              onClick={openCart}
              className="relative grid h-9 w-9 place-items-center rounded-control border border-line text-paper transition-colors duration-200 hover:border-[#4a4a4a]"
              aria-label={`${t('nav.cart')}${count ? ` (${count})` : ''}`}
            >
              <ShoppingBag size={16} strokeWidth={1.6} />
              {count > 0 ? (
                <span className="absolute -end-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 font-body text-[0.6rem] font-semibold tabular-nums text-paper">
                  {count > 9 ? '9+' : count}
                </span>
              ) : null}
            </button>

            <Link
              to={p('/contact')}
              className="hidden h-9 items-center rounded-control bg-accent px-4 font-body text-[0.8125rem] font-semibold text-paper transition-colors duration-200 hover:bg-accent-soft sm:inline-flex"
            >
              {t('nav.contact')}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t('misc.openMenu')}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-9 w-9 place-items-center rounded-control border border-line text-paper transition-colors duration-200 hover:border-[#4a4a4a] lg:hidden"
            >
              <Menu size={18} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
