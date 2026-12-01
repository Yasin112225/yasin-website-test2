import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Boxes, Layers, Wrench } from 'lucide-react'
import Reveal from '../../../animations/Reveal'
import SectionHeader from '../../../components/common/SectionHeader'
import { useLang } from '../../../i18n/LanguageContext'
import { businessAreas } from '../../../data/home'

const icons = {
  products: Boxes,
  platforms: Layers,
  services: Wrench,
  insights: BookOpen,
}

export default function BusinessAreas() {
  const { loc, p } = useLang()

  return (
    <section className="border-b border-line bg-ink-raised">
      <div className="shell section">
        <SectionHeader
          eyebrow={loc(businessAreas.eyebrow)}
          title={loc(businessAreas.heading)}
          lede={loc(businessAreas.lede)}
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {businessAreas.items.map((item, index) => {
            const Icon = icons[item.icon] ?? Boxes
            return (
              <Reveal key={item.id} delay={index * 0.04} y={12}>
                <Link
                  to={p(item.to)}
                  className="group flex h-full flex-col rounded-card border border-line bg-ink p-5 transition-colors duration-200 hover:border-[#3d3d3d]"
                >
                  <Icon size={20} strokeWidth={1.6} className="text-mist" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-[1.0625rem] font-semibold text-paper">{loc(item.title)}</h3>
                  <p className="mt-2 flex-1 font-body text-[0.875rem] leading-[1.7] text-mist">{loc(item.text)}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-body text-[0.8125rem] font-medium text-paper">
                    {loc({ en: 'Explore', fa: 'مشاهده' })}
                    <ArrowRight
                      size={13}
                      strokeWidth={1.75}
                      className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
