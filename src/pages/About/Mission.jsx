import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Reveal from '../../animations/Reveal'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { missionPage } from '../../data/company'

export default function Mission() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'مأموریت — یاسین' : 'Mission — YASIN', description: loc(missionPage.lede) })

  return (
    <>
      <PageHeader
        eyebrow={loc(missionPage.eyebrow)}
        title={loc(missionPage.title)}
        lede={loc(missionPage.lede)}
        breadcrumbs={[
          { label: t('nav.home'), to: p('/') },
          { label: t('nav.about'), to: p('/about') },
          { label: t('nav.mission') },
        ]}
      />

      <section className="shell section-tight">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-card border border-line">
              <img
                src={missionPage.image}
                alt=""
                width="1392"
                height="1044"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="eyebrow">{loc({ en: 'Operating commitments', fa: 'تعهدات عملیاتی' })}</h2>
            <div className="mt-4 border-t border-line">
              {missionPage.commitments.map((commitment, index) => (
                <Reveal key={commitment.title.en} delay={index * 0.03} y={8}>
                  <div className="border-b border-line py-3.5">
                    <h3 className="font-display text-[0.9375rem] font-semibold text-paper">{loc(commitment.title)}</h3>
                    <p className="mt-1 font-body text-[0.8125rem] leading-[1.7] text-mist">{loc(commitment.text)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Button to={p('/services')} variant="outline" className="mt-6">
              {t('nav.services')}
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ink-raised">
        <div className="shell section-tight">
          <div className="max-w-3xl">
            <p className="font-display text-[clamp(1.25rem,2.2vw,1.75rem)] font-semibold leading-[1.5] text-paper">
              {loc({
                en: 'We measure our work by what still runs two years later — and by whether the team that owns it can explain why.',
                fa: 'کارمان را با آنچه دو سال بعد هنوز اجرا می‌شود می‌سنجیم — و با اینکه تیم مالک آن بتواند توضیح دهد چرا.',
              })}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              <Button to={p('/contact')} variant="primary">
                {t('action.startConversation')}
              </Button>
              <Button to={p('/team')} variant="outline">
                {t('nav.team')}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
