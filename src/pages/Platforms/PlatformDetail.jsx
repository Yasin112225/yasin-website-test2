import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, ExternalLink } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Button from '../../components/common/Button'
import PlatformScreens from '../../components/platforms/PlatformScreens'
import Reveal from '../../animations/Reveal'
import { EmptyState, ErrorState } from '../../components/common/States'
import useApiResource from '../../hooks/useApiResource'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { platformApi } from '../../services/api'
import { platforms } from '../../data/platforms'

export default function PlatformDetail() {
  const { slug } = useParams()
  const { t, p, loc, isFa } = useLang()
  const { data: platform, loading, error } = useApiResource((signal) => platformApi.getPlatform(slug, { signal }), [slug])

  useDocumentMeta({
    title: platform ? `${platform.name} — YASIN` : isFa ? 'پلتفرم — یاسین' : 'Platform — YASIN',
    description: platform ? loc(platform.intro) : undefined,
    image: platform?.image,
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

  if (!platform) {
    return (
      <div className="shell py-24">
        <EmptyState title={t('state.notFoundTitle')} action={<Button to={p('/platforms')}>{t('nav.platforms')}</Button>} />
      </div>
    )
  }

  const others = platforms.filter((item) => item.slug !== platform.slug)

  return (
    <>
      {/* 1 — Introduction */}
      <section className="border-b border-line pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3rem)]">
        <div className="shell pb-12 sm:pb-16">
          <Breadcrumbs
            items={[
              { label: t('nav.home'), to: p('/') },
              { label: t('nav.platforms'), to: p('/platforms') },
              { label: platform.name },
            ]}
            className="mb-8"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-body text-[0.8125rem] text-muted">
                {loc(platform.kicker)} · {loc(platform.status)}
              </p>
              <h1 className="display-1 mt-3">{platform.name}</h1>
              <p className="mt-4 max-w-xl font-display text-[1.25rem] leading-snug text-paper">
                {loc(platform.headline)}
              </p>
              <p className="body-text mt-4 max-w-xl">{loc(platform.intro)}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Button to={p('/contact')} variant="primary">
                  {t('action.contactSales')}
                </Button>
                <a href={platform.externalUrl} className="link-arrow group" onClick={(event) => event.preventDefault()} aria-disabled="true">
                  {loc({ en: 'Open platform', fa: 'باز کردن پلتفرم' })}
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <img
                src={platform.image}
                alt=""
                width="1248"
                height="780"
                className="aspect-[16/10] w-full rounded-card border border-line object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Purpose */}
      <section className="border-b border-line bg-ink-raised">
        <div className="shell section-tight">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <h2 className="eyebrow">{loc({ en: 'Purpose', fa: 'هدف' })}</h2>
            </div>
            <Reveal className="lg:col-span-8 lg:col-start-5" y={12}>
              <p className="font-display text-[clamp(1.125rem,1.8vw,1.4375rem)] leading-[1.55] text-paper">
                {loc(platform.purpose)}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3 — Capabilities */}
      <section className="border-b border-line">
        <div className="shell section-tight">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <h2 className="eyebrow">{loc({ en: 'Capabilities', fa: 'قابلیت‌ها' })}</h2>
            </div>
            <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
              {platform.features.map((feature) => (
                <Reveal key={feature.title.en} y={10}>
                  <div className="border-t border-line pt-4">
                    <h3 className="font-display text-[1rem] font-semibold text-paper">{loc(feature.title)}</h3>
                    <p className="mt-1.5 font-body text-[0.875rem] leading-[1.75] text-mist">{loc(feature.text)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 — Interface preview */}
      <section className="border-b border-line bg-ink-raised">
        <div className="shell section-tight">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="eyebrow">{loc({ en: 'Product interface', fa: 'رابط محصول' })}</h2>
              <p className="display-3 mt-3">{loc({ en: 'What it looks like in use.', fa: 'در استفاده واقعی چه می‌بینید.' })}</p>
            </div>
            <p className="max-w-xs font-body text-[0.75rem] leading-relaxed text-muted">
              {loc({
                en: 'Interface mockups built for this presentation. Real screens may differ.',
                fa: 'نمایه‌های رابط که برای این ارائه ساخته شده‌اند. صفحات واقعی ممکن است متفاوت باشند.',
              })}
            </p>
          </div>

          <div className="mt-8">
            <PlatformScreens platform={platform} />
          </div>
        </div>
      </section>

      {/* 5 — Architecture */}
      <section className="border-b border-line">
        <div className="shell section-tight">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <h2 className="eyebrow">{loc({ en: 'Architecture', fa: 'معماری فنی' })}</h2>
              <p className="display-3 mt-3 max-w-[18ch]">
                {loc({ en: 'Decisions we can defend.', fa: 'تصمیم‌هایی که می‌توانیم از آن‌ها دفاع کنیم.' })}
              </p>
              <p className="mt-4 max-w-sm font-body text-[0.875rem] leading-[1.75] text-mist">
                {loc({
                  en: 'Architecture notes are a summary, not a specification. Full technical documentation is shared under NDA with design partners.',
                  fa: 'یادداشت‌های معماری خلاصه‌اند، نه مشخصات کامل. مستندات فنی کامل تحت NDA با شرکای طراحی به اشتراک گذاشته می‌شود.',
                })}
              </p>
            </div>

            <ul className="lg:col-span-7 lg:col-start-6">
              {platform.architecture.map((item) => (
                <li key={item.en} className="flex gap-3 border-t border-line py-4 last:border-b">
                  <Check size={14} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden="true" />
                  <span className="font-body text-[0.9375rem] leading-[1.75] text-mist">{loc(item)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5b — Why it matters */}
      <section className="border-b border-line bg-ink-raised">
        <div className="shell section-tight">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <h2 className="eyebrow">{loc({ en: 'Why it matters', fa: 'چرا اهمیت دارد' })}</h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="grid gap-6 sm:grid-cols-3">
                {platform.benefits.map((benefit) => (
                  <div key={benefit.title.en} className="border-t border-line pt-4">
                    <h3 className="font-display text-[0.9375rem] font-semibold text-paper">{loc(benefit.title)}</h3>
                    <p className="mt-1.5 font-body text-[0.8125rem] leading-[1.7] text-mist">{loc(benefit.text)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 — CTA */}
      <section className="shell section-tight">
        <div className="rounded-card border border-line bg-ink-raised p-7 sm:p-10">
          <p className="eyebrow">{platform.name}</p>
          <p className="mt-3 max-w-2xl font-display text-[clamp(1.125rem,1.8vw,1.4375rem)] leading-[1.5] text-paper">
            {loc(platform.cta)}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button to={p('/contact')} variant="primary">
              {t('action.contactSales')}
            </Button>
            <Button to={p('/platforms')} variant="outline" icon={false}>
              {t('nav.platforms')}
            </Button>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="eyebrow">{t('nav.platforms')}</h2>
          <div className="mt-4 border-t border-line">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={p(`/platforms/${item.slug}`)}
                className="group flex items-center justify-between gap-4 border-b border-line py-4"
              >
                <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-display text-[1rem] font-semibold text-paper">{item.name}</span>
                  <span className="font-body text-[0.8125rem] text-muted">{loc(item.kicker)}</span>
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-paper rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
