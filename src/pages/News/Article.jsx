import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Link2, Linkedin, Twitter } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import ArticleCard from '../../components/news/ArticleCard'
import Reveal from '../../animations/Reveal'
import Button from '../../components/common/Button'
import { EmptyState, ErrorState } from '../../components/common/States'
import useApiResource from '../../hooks/useApiResource'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { editorialApi } from '../../services/api'
import { articleCategories } from '../../data/articles'
import { formatDate } from '../../lib/utils'

export default function Article() {
  const { slug } = useParams()
  const { t, p, loc, lang, isFa } = useLang()
  const [copied, setCopied] = useState(false)

  const { data: article, loading, error } = useApiResource((signal) => editorialApi.getArticle(slug, { signal }), [slug])
  const { data: related } = useApiResource(
    (signal) => (slug ? editorialApi.getRelatedArticles(slug, 3, { signal }) : Promise.resolve([])),
    [slug],
  )

  useDocumentMeta({
    title: article ? `${loc(article.title)} — YASIN` : isFa ? 'بینش — یاسین' : 'Insight — YASIN',
    description: article ? loc(article.excerpt) : undefined,
    type: 'article',
    image: article?.cover,
  })

  const pageUrl = typeof window !== 'undefined' ? window.location.href : ''

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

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

  if (!article) {
    return (
      <div className="shell py-24">
        <EmptyState
          title={t('state.notFoundTitle')}
          text={t('state.emptyArticles')}
          action={<Button to={p('/insights')}>{t('nav.insights')}</Button>}
        />
      </div>
    )
  }

  const category = articleCategories.find((item) => item.id === article.category)
  const shareOnX = `https://x.com/intent/tweet?text=${encodeURIComponent(loc(article.title))}&url=${encodeURIComponent(pageUrl)}`
  const shareOnLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`

  return (
    <article>
      <div className="border-b border-line pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3rem)]">
        <div className="shell">
          <Breadcrumbs
            items={[
              { label: t('nav.home'), to: p('/') },
              { label: t('nav.insights'), to: p('/insights') },
              { label: loc(category?.label) },
            ]}
            className="mb-8"
          />

          <div className="max-w-3xl">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-body text-[0.8125rem] text-muted">
              <span className="text-mist">{loc(category?.label)}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
              <span aria-hidden="true">·</span>
              <span>
                {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(article.readTime)} {t('label.minRead')}
              </span>
            </p>

            <h1 className="display-1 mt-4">{loc(article.title)}</h1>

            <p className="lede mt-5">{loc(article.excerpt)}</p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line py-4">
              <p className="font-body text-[0.8125rem] text-muted">
                <span>{t('label.author')} </span>
                <span className="text-paper">{loc(article.author)}</span>
              </p>

              <div className="flex items-center gap-2">
                <a
                  href={shareOnX}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Share on X"
                  className="grid h-9 w-9 place-items-center rounded-control border border-line text-mist transition-colors duration-200 hover:border-[#4a4a4a] hover:text-paper"
                >
                  <Twitter size={14} />
                </a>
                <a
                  href={shareOnLinkedIn}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Share on LinkedIn"
                  className="grid h-9 w-9 place-items-center rounded-control border border-line text-mist transition-colors duration-200 hover:border-[#4a4a4a] hover:text-paper"
                >
                  <Linkedin size={14} />
                </a>
                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex h-9 items-center gap-1.5 rounded-control border border-line px-3 font-body text-[0.8125rem] text-mist transition-colors duration-200 hover:border-[#4a4a4a] hover:text-paper"
                >
                  {copied ? <Check size={13} className="text-accent-soft" /> : <Link2 size={13} />}
                  {copied ? t('action.copied') : t('action.copyLink')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shell mt-8">
        <div className="overflow-hidden rounded-card border border-line bg-ink-surface">
          <img
            src={article.cover}
            alt=""
            width="1600"
            height="900"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      </div>

      <div className="shell section-tight">
        <div className="mx-auto max-w-3xl">
          {article.body.map((block, index) => {
            if (block.type === 'h2') {
              return (
                <Reveal key={index} y={10}>
                  <h2 className="mt-10 mb-3 font-display text-[clamp(1.3rem,2vw,1.5rem)] font-semibold leading-snug text-paper first:mt-0">
                    {loc(block.text)}
                  </h2>
                </Reveal>
              )
            }
            if (block.type === 'quote') {
              return (
                <Reveal key={index} y={10}>
                  <blockquote className="my-8 border-s-2 border-accent ps-5 font-display text-[1.25rem] leading-[1.55] text-paper">
                    {loc(block.text)}
                  </blockquote>
                </Reveal>
              )
            }
            return (
              <Reveal key={index} y={8}>
                <p className="mb-5 font-body text-[1rem] leading-[1.85] text-mist">{loc(block.text)}</p>
              </Reveal>
            )
          })}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <Link to={p('/insights')} className="link-arrow group">
              <ArrowLeft size={14} className="transition-transform duration-200 group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5" />
              {t('nav.insights')}
            </Link>
            <p className="font-body text-[0.8125rem] text-muted">{loc(article.author)} · YASIN</p>
          </div>

          <p className="mt-8 rounded-card border border-line bg-ink-raised p-4 font-body text-[0.75rem] leading-relaxed text-muted">
            {loc({
              en: 'This article is demonstration content written for the YASIN frontend build. It does not describe real clients, systems or results.',
              fa: 'این مقاله محتوای نمایشی است که برای نسخه فرانت‌اند یاسین نوشته شده است. مشتریان، سیستم‌ها یا نتایج واقعی را توصیف نمی‌کند.',
            })}
          </p>
        </div>
      </div>

      {related?.length ? (
        <section className="border-t border-line bg-ink-raised">
          <div className="shell section-tight">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-3">
              <h2 className="display-3">{t('label.relatedArticles')}</h2>
              <Link to={p('/insights')} className="link-arrow">
                {t('action.viewAll')}
              </Link>
            </div>
            <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  )
}
