import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'

export default function Logo({ className = '', onClick }) {
  const { p, isFa } = useLang()

  return (
    <Link
      to={p('/')}
      onClick={onClick}
      aria-label="YASIN — home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span
        className="block h-3 w-3 shrink-0 rounded-[2px] bg-accent transition-colors duration-200 group-hover:bg-accent-soft"
        aria-hidden="true"
      />
      <span className="font-display text-[1rem] font-extrabold leading-none tracking-[0.26em] text-paper" dir="ltr">
        YASIN
      </span>
      {isFa ? <span className="sr-only">یاسین</span> : null}
    </Link>
  )
}
