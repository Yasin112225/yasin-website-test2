import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Reveal from '../../animations/Reveal'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { teamPage } from '../../data/company'

export default function Team() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'تیم — یاسین' : 'Team — YASIN', description: loc(teamPage.lede) })

  return (
    <>
      <PageHeader
        eyebrow={loc(teamPage.eyebrow)}
        title={loc(teamPage.title)}
        lede={loc(teamPage.lede)}
        breadcrumbs={[
          { label: t('nav.home'), to: p('/') },
          { label: t('nav.about'), to: p('/about') },
          { label: t('nav.team') },
        ]}
      />

      <section className="shell section-tight">
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamPage.practices.map((practice, index) => (
            <Reveal key={practice.id} delay={(index % 3) * 0.03} y={10}>
              <article className="h-full rounded-card border border-line bg-ink-raised p-5">
                <h2 className="font-display text-[1rem] font-semibold text-paper">{loc(practice.name)}</h2>
                <p className="mt-1 font-body text-[0.75rem] text-muted">{loc(practice.focus)}</p>
                <p className="mt-3 font-body text-[0.875rem] leading-[1.75] text-mist">{loc(practice.text)}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 max-w-xl border-s-2 border-line ps-4 font-body text-[0.8125rem] leading-relaxed text-muted">
          {loc(teamPage.note)}
        </p>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink-raised p-7 sm:flex-row sm:items-center">
          <p className="max-w-lg font-display text-[1.0625rem] leading-snug text-paper">
            {loc({ en: 'We hire for judgement, not for a stack.', fa: 'ما برای قضاوت استخدام می‌کنیم، نه برای فهرست فناوری.' })}
          </p>
          <Button to={p('/careers')} variant="primary">
            {t('nav.careers')}
          </Button>
        </div>
      </section>
    </>
  )
}
