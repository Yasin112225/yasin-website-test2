import Breadcrumbs from '../../components/common/Breadcrumbs'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { formatDate, slugify } from '../../lib/utils'

/** Shared legal document renderer used by Privacy and Terms. */
export default function LegalPage({ document }) {
  const { t, p, loc, lang } = useLang()
  useDocumentMeta({ title: `${loc(document.title)} — YASIN`, description: loc(document.intro) })

  return (
    <div className="pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3rem)]">
      <div className="shell">
        <Breadcrumbs items={[{ label: t('nav.home'), to: p('/') }, { label: loc(document.title) }]} className="mb-8" />

        <div className="grid gap-6 border-b border-line pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">{loc(document.eyebrow)}</p>
            <h1 className="display-1 mt-3 max-w-[22ch]">{loc(document.title)}</h1>
          </div>
          <div className="lg:col-span-3 lg:col-start-10">
            <p className="font-body text-[0.75rem] text-muted">{t('misc.updated')}</p>
            <p className="mt-1 font-body text-[0.875rem] text-mist">{formatDate(document.updated, lang)}</p>
          </div>
        </div>
      </div>

      <div className="shell grid gap-10 pb-20 pt-8 lg:grid-cols-12 lg:gap-10">
        <aside className="lg:col-span-3">
          <nav aria-label={loc(document.title)} className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <p className="eyebrow">{loc({ en: 'Contents', fa: 'فهرست' })}</p>
            <ol className="mt-3 space-y-1.5">
              {document.sections.map((section, index) => (
                <li key={section.h.en}>
                  <a
                    href={`#${slugify(section.h.en)}`}
                    className="flex gap-2.5 font-body text-[0.8125rem] leading-snug text-muted transition-colors duration-200 hover:text-paper"
                  >
                    <span className="tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                    {loc(section.h)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="legal-prose lg:col-span-7 lg:col-start-5">
          <p className="border-s-2 border-accent ps-4 font-body text-[1rem] leading-[1.8] text-mist">
            {loc(document.intro)}
          </p>

          {document.sections.map((section) => (
            <section key={section.h.en} id={slugify(section.h.en)} className="scroll-mt-28">
              <h2>{loc(section.h)}</h2>
              <p>{loc(section.p)}</p>
            </section>
          ))}

          <div className="mt-10 border-t border-line pt-5">
            <p className="font-body text-[0.875rem] text-mist">
              {loc({ en: 'Questions about this document?', fa: 'پرسشی درباره این سند دارید؟' })}{' '}
              <a href="mailto:hello@yasin.example" className="text-paper underline decoration-[#5a5a5a] underline-offset-4">
                hello@yasin.example
              </a>
            </p>
          </div>
        </article>
      </div>
    </div>
  )
}
