import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Reveal from '../../animations/Reveal'
import Button from '../../components/common/Button'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { platforms } from '../../data/platforms'

export default function Platforms() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({
    title: isFa ? 'پلتفرم‌ها — یاسین' : 'Platforms — YASIN',
    description: isFa
      ? 'اطلس، لجر، اوربیت و سیگنال: چهار پلتفرم دیجیتال یاسین برای داده، پول، شبکه‌های عمومی و دستگاه‌های متصل.'
      : 'Atlas, Ledger, Orbit and Signal — four digital platforms for data, money, public networks and connected devices.',
  })

  return (
    <>
      <PageHeader
        eyebrow={isFa ? 'پلتفرم‌های دیجیتال' : 'Digital platforms'}
        title={isFa ? 'چهار سیستم، یک منطق عملیاتی.' : 'Four systems. One operating logic.'}
        lede={
          isFa
            ? 'پلتفرم‌های ما محصولاتی مستقل‌اند: داده، پول، شبکه‌های عمومی و دستگاه‌های متصل. آن‌ها استانداردهای معماری را به اشتراک می‌گذارند، نه قابلیت‌ها را.'
            : 'Our platforms are products in their own right: data, money, public networks and connected devices. They share architecture standards, not features.'
        }
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.platforms') }]}
      />

      <section className="shell section-tight">
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {platforms.map((platform, index) => (
            <Reveal key={platform.slug} delay={(index % 2) * 0.04} y={14}>
              <article className="flex h-full flex-col">
                <Link
                  to={p(`/platforms/${platform.slug}`)}
                  className="block overflow-hidden rounded-card border border-line bg-ink-surface"
                >
                  <div className="aspect-[16/10]">
                    <img
                      src={platform.image}
                      alt=""
                      width="1200"
                      height="750"
                      loading={index > 1 ? 'lazy' : 'eager'}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.02]"
                    />
                  </div>
                </Link>

                <div className="mt-4 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-body text-[0.75rem] text-muted">{loc(platform.kicker)}</p>
                    <span className="inline-flex items-center gap-1.5 font-body text-[0.75rem] text-mist">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" aria-hidden="true" />
                      {loc(platform.status)}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-[1.375rem] font-semibold leading-snug text-paper">
                    <Link to={p(`/platforms/${platform.slug}`)} className="transition-colors duration-200 hover:text-mist">
                      {platform.name}
                    </Link>
                  </h2>

                  <p className="mt-2 max-w-md font-body text-[0.9375rem] leading-[1.75] text-mist">{loc(platform.intro)}</p>

                  <Link to={p(`/platforms/${platform.slug}`)} className="link-arrow group mt-5 self-start">
                    {t('action.visitPlatform')}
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

        <div className="mt-14 flex flex-col justify-between gap-6 border-t border-line pt-8 lg:flex-row lg:items-center">
          <p className="max-w-lg font-body text-[0.9375rem] leading-[1.75] text-mist">
            {loc({
              en: 'Each platform has its own availability, documentation and commercial terms. Talk to the team if you need a technical walkthrough.',
              fa: 'هر پلتفرم دسترس‌پذیری، مستندات و شرایط تجاری خود را دارد. برای معرفی فنی با تیم گفت‌وگو کنید.',
            })}
          </p>
          <Button to={p('/contact')} variant="outline">
            {t('action.contactSales')}
          </Button>
        </div>
      </section>
    </>
  )
}
