import PageHeader from '../../components/common/PageHeader'
import Accordion from '../../components/common/Accordion'
import Button from '../../components/common/Button'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { faqPage } from '../../data/company'

export default function FAQ() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'پرسش‌های متداول — یاسین' : 'FAQ — YASIN', description: loc(faqPage.lede) })

  const items = faqPage.items.map((item, index) => ({
    id: `faq-${index}`,
    question: loc(item.q),
    answer: loc(item.a),
  }))

  return (
    <>
      <PageHeader
        eyebrow={loc(faqPage.eyebrow)}
        title={loc(faqPage.title)}
        lede={loc(faqPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.faq') }]}
      />

      <section className="shell section-tight">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Accordion items={items} defaultOpen={0} />
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <h2 className="eyebrow">{loc({ en: 'Still unresolved', fa: 'هنوز بی‌پاسخ' })}</h2>
              <p className="mt-3 font-body text-[0.875rem] leading-[1.75] text-mist">
                {loc({
                  en: 'Write to us directly. A specific question gets a specific answer faster than a general deck.',
                  fa: 'مستقیم بنویسید. یک پرسش مشخص سریع‌تر از یک ارائه کلی پاسخ می‌گیرد.',
                })}
              </p>
              <Button to={p('/contact')} variant="outline" className="mt-5 w-full">
                {t('action.getInTouch')}
              </Button>
              <a href="mailto:hello@yasin.example" className="link-quiet mt-4 inline-block font-body text-[0.8125rem]">
                hello@yasin.example
              </a>
            </div>
          </aside>
        </div>

        <div className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
          {[
            { key: 'nav.services', to: '/services', text: { en: 'How we work with clients.', fa: 'شیوه کار ما با مشتریان.' } },
            { key: 'nav.cooperation', to: '/cooperation', text: { en: 'Licensing and partnerships.', fa: 'لایسنس و شراکت.' } },
            { key: 'nav.about', to: '/about', text: { en: 'The company and its principles.', fa: 'شرکت و اصول آن.' } },
          ].map((link) => (
            <div key={link.to}>
              <Button to={p(link.to)} variant="ghost" icon>
                {t(link.key)}
              </Button>
              <p className="mt-1 font-body text-[0.8125rem] text-muted">{loc(link.text)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
