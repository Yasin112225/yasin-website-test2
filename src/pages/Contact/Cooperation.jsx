import PageHeader from '../../components/common/PageHeader'
import ContactForm from '../../components/forms/ContactForm'
import Reveal from '../../animations/Reveal'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { cooperationPage } from '../../data/company'

export default function Cooperation() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({
    title: isFa ? 'همکاری تجاری — یاسین' : 'Business Cooperation — YASIN',
    description: loc(cooperationPage.lede),
  })

  return (
    <>
      <PageHeader
        eyebrow={loc(cooperationPage.eyebrow)}
        title={loc(cooperationPage.title)}
        lede={loc(cooperationPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.cooperation') }]}
      />

      <section className="shell section-tight">
        <h2 className="eyebrow">{t('label.engagement')}</h2>
        <div className="mt-4 border-t border-line">
          {cooperationPage.models.map((model, index) => (
            <Reveal key={model.n} delay={index * 0.03} y={8}>
              <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
                <div>
                  <h3 className="font-display text-[1rem] font-semibold text-paper">{loc(model.title)}</h3>
                  <p className="mt-1.5 max-w-2xl font-body text-[0.875rem] leading-[1.75] text-mist">{loc(model.text)}</p>
                </div>
                <p className="font-body text-[0.8125rem] text-muted sm:text-end">{loc(model.meta)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-ink-raised">
        <div className="shell section-tight">
          <h2 className="display-3">{loc({ en: 'From first note to first release', fa: 'از نخستین یادداشت تا نخستین انتشار' })}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cooperationPage.steps.map((step, index) => (
              <Reveal key={step.n} delay={index * 0.03} y={8}>
                <div className="border-t border-line pt-4">
                  <span className="font-body text-[0.75rem] tabular-nums text-muted">{step.n}</span>
                  <h3 className="mt-1.5 font-display text-[0.9375rem] font-semibold text-paper">{loc(step.title)}</h3>
                  <p className="mt-1.5 font-body text-[0.8125rem] leading-[1.7] text-mist">{loc(step.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section-tight">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="eyebrow">{loc({ en: 'Inquiry', fa: 'درخواست' })}</h2>
            <p className="display-3 mt-3">{loc({ en: 'Tell us about the system.', fa: 'از سیستم بگویید.' })}</p>
            <p className="mt-3 max-w-md font-body text-[0.9375rem] leading-[1.8] text-mist">
              {loc({
                en: 'Which platform or service is relevant, who the system is for, and the constraint that worries you most. A few sentences are enough to start.',
                fa: 'کدام پلتفرم یا خدمت مرتبط است، سیستم برای چه کسی است و کدام محدودیت بیشتر نگران‌تان می‌کند. چند جمله برای شروع کافی است.',
              })}
            </p>
            <p className="mt-4 max-w-md border-s-2 border-line ps-4 font-body text-[0.8125rem] leading-relaxed text-muted">
              {loc(cooperationPage.note)}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm defaultInquiry="partnership" compact />
          </div>
        </div>
      </section>
    </>
  )
}
