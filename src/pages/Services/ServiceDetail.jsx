import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Button from '../../components/common/Button'
import Reveal from '../../animations/Reveal'
import { EmptyState, ErrorState } from '../../components/common/States'
import useApiResource from '../../hooks/useApiResource'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { serviceApi } from '../../services/api'
import { services } from '../../data/services'

export default function ServiceDetail() {
  const { slug } = useParams()
  const { t, p, loc, isFa } = useLang()
  const { data: service, loading, error } = useApiResource((signal) => serviceApi.getService(slug, { signal }), [slug])

  useDocumentMeta({
    title: service ? `${loc(service.title)} — YASIN` : isFa ? 'خدمت — یاسین' : 'Service — YASIN',
    description: service ? loc(service.short) : undefined,
    image: service?.image,
  })

  if (loading) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <span className="h-6 w-6 animate-spin rounded-full border border-line border-t-accent" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="shell py-24">
        <ErrorState title={t('state.error')} text={error.message} />
      </div>
    )
  }

  if (!service) {
    return (
      <div className="shell py-24">
        <EmptyState title={t('state.notFoundTitle')} action={<Button to={p('/services')}>{t('nav.services')}</Button>} />
      </div>
    )
  }

  const others = services.filter((item) => item.slug !== service.slug)

  return (
    <>
      <div className="border-b border-line pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3rem)]">
        <div className="shell pb-12">
          <Breadcrumbs
            items={[
              { label: t('nav.home'), to: p('/') },
              { label: t('nav.services'), to: p('/services') },
              { label: loc(service.title) },
            ]}
            className="mb-8"
          />

          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow">{loc({ en: 'Service', fa: 'خدمت' })}</p>
              <h1 className="display-1 mt-3 max-w-[20ch]">{loc(service.title)}</h1>
              <p className="lede mt-4 max-w-xl">{loc(service.short)}</p>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
              <div className="rounded-card border border-line bg-ink-raised p-5">
                <p className="eyebrow">{loc({ en: 'Engagement', fa: 'نحوه همکاری' })}</p>
                <p className="mt-2 font-body text-[0.875rem] leading-[1.7] text-mist">
                  {loc({
                    en: 'Scoped after a paid discovery sprint. Fixed proposal, paired team, your repository.',
                    fa: 'پس از یک اسپرینت کشف هزینه‌بردار تعیین دامنه می‌شود. پیشنهاد ثابت، تیم زوجی، مخزن خودتان.',
                  })}
                </p>
                <Button to={p('/contact')} variant="outline" className="mt-4 w-full">
                  {t('action.startConversation')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shell section-tight">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-card border border-line bg-ink-surface">
              <img
                src={service.image}
                alt=""
                width="1248"
                height="832"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-7 border-t border-line pt-5">
              <p className="eyebrow">{t('label.stack')}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {service.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-[3px] border border-line px-2.5 py-1 font-body text-[0.75rem] text-mist"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-display text-[clamp(1.125rem,1.8vw,1.375rem)] leading-[1.55] text-paper">
              {loc(service.intro)}
            </p>

            <div className="mt-8">
              <p className="eyebrow">{t('label.capabilities')}</p>
              <ul className="mt-3 border-t border-line">
                {service.capabilities.map((capability) => (
                  <li key={capability.en} className="flex items-start gap-2.5 border-b border-line py-2.5">
                    <Check size={13} className="mt-1 shrink-0 text-accent-soft" aria-hidden="true" />
                    <span className="font-body text-[0.875rem] leading-[1.7] text-mist">{loc(capability)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <section className="border-y border-line bg-ink-raised">
        <div className="shell section-tight">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <h2 className="eyebrow">{t('label.process')}</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:col-start-5 lg:grid-cols-4">
              {service.process.map((step, stepIndex) => (
                <Reveal key={step.title.en} delay={stepIndex * 0.03} y={10}>
                  <div className="border-t border-line pt-4">
                    <span className="font-body text-[0.75rem] tabular-nums text-muted">
                      {String(stepIndex + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-1.5 font-display text-[0.9375rem] font-semibold text-paper">{loc(step.title)}</h3>
                    <p className="mt-1.5 font-body text-[0.8125rem] leading-[1.7] text-mist">{loc(step.text)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell section-tight">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="eyebrow">{t('label.deliverables')}</h2>
            <p className="display-3 mt-3 max-w-[16ch]">
              {loc({ en: 'What leaves the studio.', fa: 'آنچه از استودیو بیرون می‌آید.' })}
            </p>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6">
            {service.deliverables.map((deliverable) => (
              <li key={deliverable.en} className="border-t border-line py-3.5 last:border-b">
                <span className="font-display text-[1rem] font-medium text-paper">{loc(deliverable)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink-raised p-7 sm:flex-row sm:items-center sm:p-9">
          <p className="max-w-xl font-display text-[1.125rem] leading-snug text-paper">
            {loc({ en: 'Have a system in mind? Start with the constraint.', fa: 'سیستمی در ذهن دارید؟ با محدودیت شروع کنید.' })}
          </p>
          <Button to={p('/contact')} variant="primary">
            {t('action.startConversation')}
          </Button>
        </div>

        <div className="mt-12">
          <h2 className="eyebrow">{t('nav.services')}</h2>
          <div className="mt-4 grid gap-x-8 border-t border-line sm:grid-cols-2">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={p(`/services/${item.slug}`)}
                className="group flex items-center justify-between gap-4 border-b border-line py-4"
              >
                <span className="font-display text-[1rem] font-medium text-paper">{loc(item.title)}</span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.75}
                  className="shrink-0 text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-paper rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
