import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Button from '../components/common/Button'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLang } from '../i18n/LanguageContext'
import { notFoundCopy } from '../data/company'

export default function NotFound() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'صفحه پیدا نشد — یاسین' : 'Not found — YASIN' })

  const suggestions = [
    { label: t('nav.products'), to: '/products', note: { en: 'Hardware, software and services', fa: 'سخت‌افزار، نرم‌افزار و خدمات' } },
    { label: t('nav.platforms'), to: '/platforms', note: { en: 'Atlas, Ledger, Orbit, Signal', fa: 'اطلس، لجر، اوربیت، سیگنال' } },
    { label: t('nav.insights'), to: '/insights', note: { en: 'Essays and studio notes', fa: 'مقالات و یادداشت‌های استودیو' } },
    { label: t('nav.contact'), to: '/contact', note: { en: 'Start a conversation', fa: 'شروع گفت‌وگو' } },
  ]

  return (
    <div className="pt-[calc(var(--header-h)+3rem)]">
      <div className="shell pb-20">
        <p className="font-display text-[1.5rem] font-semibold text-muted" dir="ltr">
          404
        </p>
        <h1 className="display-1 mt-3 max-w-[20ch]">{loc(notFoundCopy.title)}</h1>
        <p className="lede mt-4 max-w-xl">{loc(notFoundCopy.text)}</p>
        <Button to={p('/')} variant="primary" className="mt-7">
          {t('action.backHome')}
        </Button>

        <div className="mt-12 border-t border-line">
          {suggestions.map((item) => (
            <Link key={item.to} to={p(item.to)} className="group flex items-center justify-between gap-4 border-b border-line py-4">
              <span>
                <span className="block font-display text-[0.9375rem] font-semibold text-paper">{item.label}</span>
                <span className="mt-0.5 block font-body text-[0.8125rem] text-muted">{loc(item.note)}</span>
              </span>
              <ArrowRight
                size={15}
                strokeWidth={1.75}
                className="shrink-0 text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-paper rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
