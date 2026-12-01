import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'

/**
 * Navigation rather than a toggle: the target language lives in the URL, so
 * every page keeps a shareable address in both languages.
 */
export default function LanguageSwitcher({ className = '' }) {
  const { lang, switcherHref, t } = useLang()
  const nextLabel = lang === 'en' ? 'فارسی' : 'EN'

  return (
    <Link
      to={switcherHref}
      hrefLang={lang === 'en' ? 'fa' : 'en'}
      aria-label={t('misc.languageSwitch')}
      className={`inline-flex h-9 items-center rounded-control border border-line px-3 font-body text-[0.8125rem] text-mist transition-colors duration-200 hover:border-[#4a4a4a] hover:text-paper ${className}`}
    >
      {nextLabel}
    </Link>
  )
}
