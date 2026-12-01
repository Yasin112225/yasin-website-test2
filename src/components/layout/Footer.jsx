import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import { brand, nav, offices, socials, footerNote } from '../../data/site'
import { localePath } from '../../lib/utils'
import Logo from '../common/Logo'
import NewsletterForm from '../forms/NewsletterForm'

const legalLinks = [
  { key: 'nav.privacy', to: '/privacy', fallback: { en: 'Privacy Policy', fa: 'حریم خصوصی' } },
  { key: 'nav.terms', to: '/terms', fallback: { en: 'Terms & Conditions', fa: 'شرایط استفاده' } },
]

const companyLinks = [
  { key: 'nav.about', to: '/about' },
  { key: 'nav.vision', to: '/vision' },
  { key: 'nav.team', to: '/team' },
  { key: 'nav.careers', to: '/careers' },
  { key: 'nav.faq', to: '/faq' },
]

const navigateLinks = [
  { key: 'nav.products', to: '/products' },
  { key: 'nav.platforms', to: '/platforms' },
  { key: 'nav.services', to: '/services' },
  { key: 'nav.insights', to: '/insights' },
  { key: 'nav.contact', to: '/contact' },
]

function FooterColumn({ label, links, t, p }) {
  return (
    <div>
      <p className="eyebrow">{label}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={p(link.to)} className="link-quiet">
              {t(link.key)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const { t, p, loc, lang } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-line bg-ink">
      <div className="shell">
        <div className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm font-body text-[0.9375rem] leading-[1.8] text-mist">
              {t('footer.tagline')}
            </p>

            <div className="mt-9 max-w-sm">
              <p className="eyebrow">{t('footer.newsletter')}</p>
              <NewsletterForm className="mt-3" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            <FooterColumn label={t('footer.navigate')} links={navigateLinks} t={t} p={p} />
            <FooterColumn label={t('footer.company')} links={companyLinks} t={t} p={p} />
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow">{t('footer.contact')}</p>
            <ul className="mt-4 space-y-2.5 font-body text-[0.875rem]">
              <li>
                <a href={`mailto:${brand.email}`} className="link transition-colors duration-200">
                  {brand.email}
                </a>
              </li>
              <li>
                <a href={brand.phoneHref} className="link-quiet" dir="ltr">
                  {brand.phone}
                </a>
              </li>
            </ul>

            <ul className="mt-6 space-y-2 border-t border-line pt-4">
              {offices.map((office) => (
                <li key={office.timezone} className="flex items-baseline justify-between gap-3 font-body text-[0.8125rem]">
                  <span className="text-mist">
                    {loc(office.city)}, {loc(office.country)}
                  </span>
                  <span className="shrink-0 text-[0.6875rem] text-muted" dir="ltr">
                    {office.timezone}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-body text-[0.8125rem] text-muted transition-colors duration-200 hover:text-paper"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-line py-6">
          <p className="max-w-3xl font-body text-[0.75rem] leading-relaxed text-muted">{loc(footerNote)}</p>

          <div className="mt-5 flex flex-col gap-4 font-body text-[0.75rem] text-muted lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {year} {brand.name}. {t('footer.rights')}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <Link key={link.to} to={p(link.to)} className="transition-colors duration-200 hover:text-paper">
                  {t(link.key) === link.key ? loc(link.fallback) : t(link.key)}
                </Link>
              ))}
              <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2" aria-label={t('nav.language')}>
                <Link
                  to={localePath('en', '/')}
                  hrefLang="en"
                  className={lang === 'en' ? 'text-paper' : 'transition-colors duration-200 hover:text-paper'}
                >
                  English
                </Link>
                <span className="text-[#3f3f3f]" aria-hidden="true">
                  /
                </span>
                <Link
                  to={localePath('fa', '/')}
                  hrefLang="fa"
                  className={lang === 'fa' ? 'text-paper' : 'transition-colors duration-200 hover:text-paper'}
                >
                  فارسی
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
