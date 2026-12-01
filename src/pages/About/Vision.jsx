import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Reveal from '../../animations/Reveal'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { visionPage } from '../../data/company'

export default function Vision() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'چشم‌انداز — یاسین' : 'Vision — YASIN', description: loc(visionPage.lede) })

  return (
    <>
      <PageHeader
        eyebrow={loc(visionPage.eyebrow)}
        title={loc(visionPage.title)}
        lede={loc(visionPage.lede)}
        breadcrumbs={[
          { label: t('nav.home'), to: p('/') },
          { label: t('nav.about'), to: p('/about') },
          { label: t('nav.vision') },
        ]}
      />

      <section className="shell section-tight">
        <figure>
          <div className="overflow-hidden rounded-card border border-line">
            <img
              src={visionPage.image}
              alt=""
              width="1184"
              height="880"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 max-w-2xl font-body text-[0.875rem] leading-[1.75] text-muted">
            {loc({
              en: 'Legibility is not a dashboard. It is the property of a system whose behaviour can be explained after the fact.',
              fa: 'قابل فهم بودن یک داشبورد نیست؛ ویژگی سیستمی است که رفتارش پس از واقعه قابل توضیح باشد.',
            })}
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-line">
        <div className="shell section-tight">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <h2 className="eyebrow">{loc({ en: 'Four commitments', fa: 'چهار تعهد' })}</h2>
            </div>
            <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
              {visionPage.pillars.map((pillar, index) => (
                <Reveal key={pillar.n} delay={index * 0.03} y={10}>
                  <div className="border-t border-line pt-4">
                    <h3 className="font-display text-[1rem] font-semibold text-paper">{loc(pillar.title)}</h3>
                    <p className="mt-1.5 font-body text-[0.875rem] leading-[1.75] text-mist">{loc(pillar.text)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink-raised p-7 sm:flex-row sm:items-center">
            <p className="max-w-lg font-display text-[1.0625rem] leading-snug text-paper">
              {loc({ en: 'The mission is how the vision becomes a system.', fa: 'مأموریت، راه تبدیل چشم‌انداز به سیستم است.' })}
            </p>
            <Link to={p('/mission')} className="link-arrow group shrink-0">
              {t('nav.mission')}
              <ArrowRight
                size={14}
                strokeWidth={1.75}
                className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
