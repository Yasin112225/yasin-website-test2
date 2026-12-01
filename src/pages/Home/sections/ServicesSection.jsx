import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../../../animations/Reveal'
import Button from '../../../components/common/Button'
import { useLang } from '../../../i18n/LanguageContext'
import { servicesSection } from '../../../data/home'
import { services } from '../../../data/services'

export default function ServicesSection() {
  const { loc, p } = useLang()

  return (
    <section className="border-b border-line">
      <div className="shell section">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">{loc(servicesSection.eyebrow)}</p>
            <Reveal y={12}>
              <h2 className="display-2 mt-4 max-w-[20ch]">{loc(servicesSection.heading)}</h2>
            </Reveal>
            <Reveal delay={0.06} y={12}>
              <p className="lede mt-5 max-w-md">{loc(servicesSection.lede)}</p>
            </Reveal>
            <Reveal delay={0.1} y={12}>
              <Button to={p(servicesSection.cta.to)} variant="outline" className="mt-8">
                {loc(servicesSection.cta.label)}
              </Button>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border-t border-line">
              {services.map((service, index) => (
                <Reveal key={service.slug} delay={index * 0.03} y={10}>
                  <Link
                    to={p(`/services/${service.slug}`)}
                    className="group flex items-start justify-between gap-6 border-b border-line py-5 transition-colors duration-200"
                  >
                    <span className="min-w-0">
                      <span className="block font-display text-[1.0625rem] font-semibold text-paper sm:text-[1.125rem]">
                        {loc(service.title)}
                      </span>
                      <span className="mt-1.5 block max-w-lg font-body text-[0.875rem] leading-[1.7] text-mist">
                        {loc(service.short)}
                      </span>
                    </span>
                    <ArrowRight
                      size={15}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-paper rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                    />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
