import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../../../animations/Reveal'
import { useLang } from '../../../i18n/LanguageContext'
import { ctaSection } from '../../../data/home'
import { brand } from '../../../data/site'

export default function CtaSection() {
  const { loc, p } = useLang()

  return (
    <section className="relative overflow-hidden bg-ink">
      <img
        src="/images/hero-atmos.jpg"
        alt=""
        aria-hidden="true"
        width="1568"
        height="672"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60"
        aria-hidden="true"
      />

      <div className="shell relative section">
        <div className="max-w-3xl">
          <Reveal y={12}>
            <p className="eyebrow">{loc(ctaSection.eyebrow)}</p>
          </Reveal>

          <Reveal delay={0.04} y={14}>
            <h2 className="display-2 mt-4 max-w-[22ch]">{loc(ctaSection.heading)}</h2>
          </Reveal>

          <Reveal delay={0.08} y={12}>
            <p className="body-text mt-5 max-w-xl">{loc(ctaSection.body)}</p>
          </Reveal>

          <Reveal delay={0.12} y={12}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to={p(ctaSection.primary.to)} className="btn btn-primary">
                {loc(ctaSection.primary.label)}
                <ArrowRight size={15} strokeWidth={1.75} className="rtl:-scale-x-100" aria-hidden="true" />
              </Link>
              <Link to={p(ctaSection.secondary.to)} className="link-arrow group">
                {loc(ctaSection.secondary.label)}
                <ArrowRight
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.16} y={12}>
            <p className="mt-8 border-t border-line pt-5 font-body text-[0.875rem] text-mist">
              {loc({ en: 'Or write directly:', fa: 'یا مستقیم بنویسید:' })}{' '}
              <a href={`mailto:${brand.email}`} className="link text-paper underline decoration-[#4a4a4a] underline-offset-4">
                {brand.email}
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
