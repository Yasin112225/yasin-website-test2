import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLang } from '../../../i18n/LanguageContext'
import { hero } from '../../../data/home'

/**
 * One headline, one paragraph, one primary action, one visual.
 * No canvas, no parallax layer, no marquee — the content loads immediately.
 */
export default function Hero() {
  const { loc, p } = useLang()

  return (
    <section className="border-b border-line pt-[var(--header-h)]">
      <div className="shell grid items-center gap-10 pb-14 pt-14 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-24">
        <div className="lg:col-span-6">
          <p className="eyebrow">{loc(hero.eyebrow)}</p>

          <h1 className="display-1 mt-5 max-w-[20ch]">
            {loc(hero.headline)}
            <span className="text-accent-soft">.</span>
          </h1>

          <p className="lede mt-6 max-w-xl">{loc(hero.support)}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to={p(hero.primaryCta.to)} className="btn btn-primary">
              {loc(hero.primaryCta.label)}
              <ArrowRight size={15} strokeWidth={1.75} className="rtl:-scale-x-100" aria-hidden="true" />
            </Link>
            <Link to={p(hero.secondaryCta.to)} className="link-arrow group">
              {loc(hero.secondaryCta.label)}
              <ArrowRight
                size={14}
                strokeWidth={1.75}
                className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-6">
            {hero.meta.map((item) => (
              <div key={item.k.en}>
                <dt className="eyebrow text-[0.66rem]">{loc(item.k)}</dt>
                <dd className="mt-1.5 font-body text-[0.875rem] text-paper">{loc(item.v)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <img
            src={hero.image}
            alt={loc(hero.imageAlt)}
            width="1248"
            height="936"
            fetchpriority="high"
            decoding="async"
            className="aspect-[4/3] w-full rounded-card border border-line object-cover"
          />
        </div>
      </div>
    </section>
  )
}
