import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Reveal from '../../animations/Reveal'
import Button from '../../components/common/Button'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { services } from '../../data/services'

export default function Services() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({
    title: isFa ? 'خدمات — یاسین' : 'Services — YASIN',
    description: isFa
      ? 'طراحی محصول، مهندسی نرم‌افزار، سیستم‌های مالی، زیرساخت وب۳ و پلتفرم‌های داده.'
      : 'Product design, software engineering, financial systems, Web3 infrastructure and applied data platforms.',
  })

  return (
    <>
      <PageHeader
        eyebrow={isFa ? 'خدمات' : 'Services'}
        title={isFa ? 'سیستم‌هایی می‌سازیم که سال‌ها می‌مانند.' : 'We build systems that stay.'}
        lede={
          isFa
            ? 'هر سال با تعداد محدودی سازمان کار می‌کنیم. دامنه همکاری حول سیستمی تعریف می‌شود که ارزش مالکیت داشته باشد — نه حول تعداد صفحه‌ها.'
            : 'We work with a small number of organisations each year. Engagements are scoped around a system worth owning, not a number of screens.'
        }
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.services') }]}
        meta={
          <>
            <div>
              <dt className="eyebrow text-[0.66rem]">{loc({ en: 'Disciplines', fa: 'تخصص' })}</dt>
              <dd className="mt-1.5 font-body text-[0.875rem] text-paper">{loc({ en: 'Five practices', fa: 'پنج حوزه' })}</dd>
            </div>
            <div>
              <dt className="eyebrow text-[0.66rem]">{loc({ en: 'Engagement', fa: 'شروع همکاری' })}</dt>
              <dd className="mt-1.5 font-body text-[0.875rem] text-paper">
                {loc({ en: 'After discovery', fa: 'پس از مرحله کشف' })}
              </dd>
            </div>
          </>
        }
      />

      <div className="shell section-tight">
        <div className="space-y-10 lg:space-y-14">
          {services.map((service, index) => (
            <Reveal key={service.slug} y={14}>
              <article className="grid gap-7 border-t border-line pt-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                  <Link
                    to={p(`/services/${service.slug}`)}
                    className="block overflow-hidden rounded-card border border-line bg-ink-surface"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <div className="aspect-[16/11]">
                      <img
                        src={service.image}
                        alt=""
                        width="1200"
                        height="825"
                        loading={index > 1 ? 'lazy' : 'eager'}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.02]"
                      />
                    </div>
                  </Link>
                </div>

                <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
                  <h2 className="font-display text-[clamp(1.25rem,2vw,1.5rem)] font-semibold leading-snug text-paper">
                    <Link to={p(`/services/${service.slug}`)} className="transition-colors duration-200 hover:text-mist">
                      {loc(service.title)}
                    </Link>
                  </h2>

                  <p className="mt-3 max-w-lg font-body text-[0.9375rem] leading-[1.75] text-mist">{loc(service.short)}</p>

                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                    {service.capabilities.slice(0, 3).map((capability) => (
                      <li key={capability.en} className="font-body text-[0.8125rem] text-muted">
                        {loc(capability)}
                      </li>
                    ))}
                  </ul>

                  <Link to={p(`/services/${service.slug}`)} className="link-arrow group mt-5 self-start">
                    {t('action.learnMore')}
                    <ArrowRight
                      size={14}
                      strokeWidth={1.75}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink-raised p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="eyebrow">{loc({ en: 'Next step', fa: 'گام بعدی' })}</p>
            <p className="mt-2 max-w-xl font-display text-[1.125rem] leading-snug text-paper">
              {loc({
                en: 'Tell us what keeps not working. We will tell you whether we are the right studio for it.',
                fa: 'بگویید چه چیزی پیوسته درست کار نمی‌کند. می‌گوییم آیا استودیوی مناسبی برای آن هستیم یا نه.',
              })}
            </p>
          </div>
          <Button to={p('/contact')} variant="primary">
            {t('action.requestProposal')}
          </Button>
        </div>
      </div>
    </>
  )
}
