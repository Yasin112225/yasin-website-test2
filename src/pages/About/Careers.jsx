import { ArrowRight, Check } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Reveal from '../../animations/Reveal'
import Button from '../../components/common/Button'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { careersPage } from '../../data/company'
import { formatDate } from '../../lib/utils'

export default function Careers() {
  const { t, p, loc, lang, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'فرصت‌های شغلی — یاسین' : 'Careers — YASIN', description: loc(careersPage.lede) })

  return (
    <>
      <PageHeader
        eyebrow={loc(careersPage.eyebrow)}
        title={loc(careersPage.title)}
        lede={loc(careersPage.lede)}
        breadcrumbs={[
          { label: t('nav.home'), to: p('/') },
          { label: t('nav.about'), to: p('/about') },
          { label: t('nav.careers') },
        ]}
        meta={
          <>
            <div>
              <dt className="eyebrow text-[0.66rem]">{loc({ en: 'Open roles', fa: 'موقعیت باز' })}</dt>
              <dd className="mt-1.5 font-body text-[0.875rem] tabular-nums text-paper">
                {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(careersPage.roles.length)}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-[0.66rem]">{loc({ en: 'Working', fa: 'شیوه کار' })}</dt>
              <dd className="mt-1.5 font-body text-[0.875rem] text-paper">{loc({ en: 'Remote-first', fa: 'دورکاری‌محور' })}</dd>
            </div>
          </>
        }
      />

      <section className="shell section-tight">
        <div className="overflow-hidden rounded-card border border-line">
          <img
            src={careersPage.image}
            alt=""
            width="1248"
            height="702"
            loading="lazy"
            className="aspect-[16/7] w-full object-cover"
          />
        </div>
      </section>

      <section className="shell pb-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <h2 className="eyebrow">{loc({ en: 'Working here', fa: 'کار در یاسین' })}</h2>
          </div>
          <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
            {careersPage.culture.map((item, index) => (
              <Reveal key={item.title.en} delay={index * 0.03} y={8}>
                <div className="border-t border-line pt-4">
                  <h3 className="font-display text-[0.9375rem] font-semibold text-paper">{loc(item.title)}</h3>
                  <p className="mt-1.5 font-body text-[0.875rem] leading-[1.75] text-mist">{loc(item.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <ul className="mt-10 grid gap-3 border-y border-line py-5 sm:grid-cols-2 lg:grid-cols-4">
          {careersPage.benefits.map((benefit) => (
            <li key={benefit.en} className="flex items-start gap-2 font-body text-[0.8125rem] text-mist">
              <Check size={13} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden="true" />
              {loc(benefit)}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-ink-raised">
        <div className="shell section-tight">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-3">
            <h2 className="display-3">{loc({ en: 'Open positions', fa: 'موقعیت‌های باز' })}</h2>
            <p className="max-w-sm font-body text-[0.75rem] leading-relaxed text-muted">{loc(careersPage.rolesNote)}</p>
          </div>

          <div className="border-t border-line">
            {careersPage.roles.map((role) => (
              <div key={role.id} className="grid gap-2 border-b border-line py-5 lg:grid-cols-12 lg:items-center lg:gap-6">
                <div className="lg:col-span-5">
                  <h3 className="font-display text-[1rem] font-semibold text-paper">{loc(role.title)}</h3>
                  <p className="mt-1 font-body text-[0.8125rem] text-mist">{loc(role.team)}</p>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-[0.8125rem] text-muted lg:col-span-4">
                  <span>{loc(role.location)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{loc(role.type)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatDate(role.posted, lang)}</span>
                </div>
                <p className="max-w-xl font-body text-[0.8125rem] leading-relaxed text-muted lg:col-span-2 lg:hidden">
                  {loc(role.summary)}
                </p>
                <div className="lg:col-span-3 lg:text-end">
                  <a
                    href={`mailto:hello@yasin.example?subject=${encodeURIComponent(`${role.title.en} — application`)}`}
                    className="link-arrow group"
                    aria-label={`${t('action.inquire')} — ${loc(role.title)}`}
                  >
                    {t('action.inquire')}
                    <ArrowRight
                      size={13}
                      strokeWidth={1.75}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
                <p className="hidden max-w-2xl font-body text-[0.8125rem] leading-relaxed text-muted lg:col-span-11 lg:col-start-2 lg:block">
                  {loc(role.summary)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <p className="max-w-lg font-body text-[0.875rem] leading-relaxed text-mist">{loc(careersPage.cultureCta)}</p>
            <Button href="mailto:hello@yasin.example" variant="outline">
              hello@yasin.example
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
