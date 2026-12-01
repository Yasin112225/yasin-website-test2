import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Reveal from '../../animations/Reveal'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { aboutPage } from '../../data/company'
import { offices, brand, socials } from '../../data/site'

export default function About() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({
    title: isFa ? 'درباره یاسین' : 'About YASIN',
    description: loc(aboutPage.lede),
    image: aboutPage.image,
  })

  return (
    <>
      <PageHeader
        eyebrow={isFa ? 'شرکت' : 'The company'}
        title={loc(aboutPage.title)}
        lede={loc(aboutPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.about') }]}
        meta={
          <>
            <div>
              <dt className="eyebrow text-[0.66rem]">{loc({ en: 'Model', fa: 'مدل' })}</dt>
              <dd className="mt-1.5 font-body text-[0.875rem] text-paper">
                {loc({ en: 'Independent', fa: 'مستقل' })}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-[0.66rem]">{loc({ en: 'Studios', fa: 'دفاتر' })}</dt>
              <dd className="mt-1.5 font-body text-[0.875rem] text-paper">Tehran · Berlin · Dubai</dd>
            </div>
          </>
        }
      />

      <section className="shell section-tight">
        <figure>
          <div className="overflow-hidden rounded-card border border-line">
            <img
              src={aboutPage.image}
              alt={loc({ en: 'The YASIN studio at night', fa: 'استودیوی یاسین در شب' })}
              width="1248"
              height="832"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-2 font-body text-[0.8125rem] text-muted">
            <span>{loc(aboutPage.imageCaption)}</span>
            <span dir="ltr">YASIN / STUDIO</span>
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-line bg-ink-raised">
        <div className="shell section-tight">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <h2 className="eyebrow">{loc({ en: 'Why we exist', fa: 'چرا هستیم' })}</h2>
            </div>
            <div className="space-y-4 lg:col-span-8 lg:col-start-5">
              {aboutPage.story.map((block, index) => (
                <Reveal key={index} delay={index * 0.03} y={10}>
                  <p
                    className={
                      index === 0
                        ? 'font-body text-[1.0625rem] leading-[1.8] text-paper'
                        : 'font-body text-[0.9375rem] leading-[1.85] text-mist'
                    }
                  >
                    {loc(block.text)}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell section-tight">
        <h2 className="eyebrow">{loc({ en: 'Principles', fa: 'اصول' })}</h2>
        <div className="mt-5 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {aboutPage.principles.map((principle, index) => (
            <Reveal key={principle.n} delay={index * 0.03} y={10}>
              <div className="border-t border-line pt-4">
                <h3 className="font-display text-[1rem] font-semibold text-paper">{loc(principle.title)}</h3>
                <p className="mt-1.5 font-body text-[0.875rem] leading-[1.75] text-mist">{loc(principle.text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-ink-raised">
        <div className="shell section-tight">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {aboutPage.numbers.map((item) => (
              <div key={item.label.en}>
                <p className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-none text-paper" dir="ltr">
                  {item.value}
                </p>
                <p className="mt-2 max-w-[16ch] font-body text-[0.8125rem] leading-relaxed text-mist">
                  {loc(item.label)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section-tight">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="eyebrow">{t('label.offices')}</h2>
            <p className="mt-3 max-w-xs font-body text-[0.9375rem] leading-[1.75] text-mist">
              {loc({ en: 'Three studios, one practice. Visits by appointment only.', fa: 'سه دفتر، یک تخصص. بازدید تنها با هماهنگی قبلی.' })}
            </p>
            <a href={`mailto:${brand.email}`} className="link-arrow mt-4 inline-flex">
              {brand.email}
            </a>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-line">
              {offices.map((office) => (
                <div key={office.timezone} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-3.5">
                  <div>
                    <p className="font-display text-[0.9375rem] font-medium text-paper">
                      {loc(office.city)}, <span className="text-mist">{loc(office.country)}</span>
                    </p>
                    <p className="mt-0.5 font-body text-[0.75rem] text-muted">{loc(office.note)}</p>
                  </div>
                  <p className="font-body text-[0.75rem] text-muted" dir="ltr">
                    {office.timezone}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-body text-[0.8125rem] text-muted transition-colors duration-200 hover:text-paper"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink-raised p-7 sm:flex-row sm:items-center sm:p-9">
          <p className="max-w-xl font-display text-[1.125rem] leading-snug text-paper">
            {loc({ en: 'The studio is small on purpose. Come and see how it thinks.', fa: 'استودیو عمداً کوچک است. بیایید ببینید چگونه فکر می‌کند.' })}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button to={p('/team')} variant="outline">
              {t('nav.team')}
            </Button>
            <Button to={p('/careers')} variant="primary">
              {t('nav.careers')}
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
