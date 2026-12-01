import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'

/** Editorial list row: preview, name, one line of description, one link. */
export default function PlatformRow({ platform, index }) {
  const { p, loc } = useLang()
  const isFirst = index === 0

  return (
    <Link
      to={p(`/platforms/${platform.slug}`)}
      className="group grid grid-cols-12 items-center gap-x-4 gap-y-3 border-b border-line py-5 transition-colors duration-200"
    >
      <div className="col-span-12 flex items-center gap-4 sm:col-span-4">
        <img
          src={platform.image}
          alt=""
          aria-hidden="true"
          width="112"
          height="80"
          loading={isFirst ? 'eager' : 'lazy'}
          className="h-12 w-16 shrink-0 rounded-[4px] border border-line object-cover"
        />
        <div className="min-w-0">
          <h3 className="font-display text-[1.0625rem] font-semibold leading-tight text-paper">
            {platform.name}
          </h3>
          <p className="mt-1 font-body text-[0.8125rem] text-muted">{loc(platform.kicker)}</p>
        </div>
      </div>

      <p className="col-span-10 max-w-lg font-body text-[0.875rem] leading-[1.7] text-mist sm:col-span-6">
        {loc(platform.headline)}
      </p>

      <div className="col-span-2 flex justify-end sm:col-span-2">
        <ArrowRight
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          className="text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-paper rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
        />
      </div>
    </Link>
  )
}
