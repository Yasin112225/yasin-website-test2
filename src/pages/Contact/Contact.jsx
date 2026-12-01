import PageHeader from '../../components/common/PageHeader'
import ContactForm from '../../components/forms/ContactForm'
import Reveal from '../../animations/Reveal'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { contactPage } from '../../data/company'
import { offices, socials } from '../../data/site'

export default function Contact() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'تماس — یاسین' : 'Contact — YASIN', description: loc(contactPage.lede) })

  return (
    <>
      <PageHeader
        eyebrow={loc(contactPage.eyebrow)}
        title={loc(contactPage.title)}
        lede={loc(contactPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.contact') }]}
      />

      <section className="shell section-tight">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="eyebrow">{loc({ en: 'Send a message', fa: 'ارسال پیام' })}</h2>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="eyebrow">{t('label.contactDetails')}</h2>

            <ul className="mt-4 border-t border-line">
              {contactPage.direct.map((item) => (
                <li key={item.value} className="border-b border-line py-3">
                  <p className="font-body text-[0.75rem] text-muted">{loc(item.label)}</p>
                  <a
                    href={item.href}
                    className="mt-1 inline-block font-body text-[0.9375rem] text-paper transition-colors duration-200 hover:text-mist"
                    dir={item.href.startsWith('mailto') || item.href.startsWith('tel') ? 'ltr' : undefined}
                  >
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-4 font-body text-[0.8125rem] leading-[1.7] text-mist">{loc(contactPage.responseNote)}</p>

            <div className="mt-6 rounded-card border border-line bg-ink-raised p-4">
              <p className="font-body text-[0.8125rem] leading-[1.7] text-mist">{loc(contactPage.mapNote)}</p>
              <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
                {offices.map((office) => (
                  <li key={office.timezone} className="flex items-baseline justify-between gap-3 font-body text-[0.8125rem]">
                    <span className="text-mist">
                      {loc(office.city)}, {loc(office.country)}
                    </span>
                    <span className="text-[0.75rem] text-muted" dir="ltr">
                      {office.timezone}
                    </span>
                  </li>
                ))}
              </ul>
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

            <p className="mt-6 border-t border-line pt-4 font-body text-[0.75rem] leading-relaxed text-muted">
              {loc({
                en: 'YASIN is a fictional company in this build. Email addresses and phone numbers are placeholders.',
                fa: 'یاسین در این نسخه شرکتی خیالی است. نشانی‌های ایمیل و شماره تلفن جایگزین هستند.',
              })}
            </p>
          </aside>
        </div>

        <Reveal className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-3" y={10}>
          {[
            {
              title: { en: 'New business', fa: 'همکاری تازه' },
              text: { en: 'A new system, a rebuild, or a platform licence.', fa: 'یک سیستم تازه، بازسازی یا لایسنس پلتفرم.' },
            },
            {
              title: { en: 'Careers', fa: 'فرصت‌های شغلی' },
              text: { en: 'Write to us about the work, not just the role.', fa: 'درباره کار بنویسید، نه فقط موقعیت شغلی.' },
            },
            {
              title: { en: 'Press', fa: 'رسانه' },
              text: { en: 'Interviews, briefings and image requests.', fa: 'مصاحبه، نشست خبری و درخواست تصویر.' },
            },
          ].map((item) => (
            <div key={item.title.en}>
              <p className="font-display text-[0.9375rem] font-semibold text-paper">{loc(item.title)}</p>
              <p className="mt-1 font-body text-[0.8125rem] leading-relaxed text-mist">{loc(item.text)}</p>
            </div>
          ))}
        </Reveal>
      </section>
    </>
  )
}
