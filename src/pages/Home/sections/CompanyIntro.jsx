import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../../../animations/Reveal'
import { useLang } from '../../../i18n/LanguageContext'
import { intro } from '../../../data/home'

export default function CompanyIntro() {
  const { loc, p } = useLang()

  return (
    <section id="company" className="border-b border-line">
      <div className="shell section">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5" y={14}>
            <img
              src={intro.image}
              alt={loc(intro.imageAlt)}
              width="1248"
              height="936"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-card border border-line object-cover"
            />
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal y={12}>
              <p className="eyebrow">{loc(intro.eyebrow)}</p>
            </Reveal>

            <Reveal delay={0.04} y={12}>
              <h2 className="display-2 mt-4 max-w-[24ch]">{loc(intro.heading)}</h2>
            </Reveal>

            <Reveal delay={0.08} y={12}>
              <p className="body-text mt-5 max-w-xl">{loc(intro.body[0])}</p>
            </Reveal>

            <Reveal delay={0.12} y={12}>
              <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
                {intro.facts.map((fact) => (
                  <div key={fact.k.en}>
                    <dt className="eyebrow text-[0.66rem]">{loc(fact.k)}</dt>
                    <dd className="mt-1.5 font-body text-[0.875rem] text-paper">{loc(fact.v)}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.16} y={12}>
              <Link to={p(intro.cta.to)} className="link-arrow group mt-8">
                {loc(intro.cta.label)}
                <ArrowRight
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
