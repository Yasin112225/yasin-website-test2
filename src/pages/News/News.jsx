import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search, X } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import ArticleCard from '../../components/news/ArticleCard'
import Reveal from '../../animations/Reveal'
import Button from '../../components/common/Button'
import { ArticleGridSkeleton, EmptyState, ErrorState, Skeleton } from '../../components/common/States'
import useApiResource from '../../hooks/useApiResource'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { editorialApi } from '../../services/api'
import { articleCategories } from '../../data/articles'
import { cn, formatDate } from '../../lib/utils'

export default function News() {
  const { t, p, loc, lang, isFa } = useLang()
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [attempt, setAttempt] = useState(0)

  useDocumentMeta({
    title: isFa ? 'بینش‌ها — یاسین' : 'Insights — YASIN',
    description: isFa
      ? 'یادداشت‌های مهندسی، طراحی، فین‌تک و وب۳ از استودیوی یاسین.'
      : 'Essays and notes on engineering, design, fintech and Web3 from the YASIN studio.',
  })

  useEffect(() => {
    const timer = setTimeout(() => setQuery(search), 240)
    return () => clearTimeout(timer)
  }, [search])

  const { data, loading, error } = useApiResource(
    (signal) => editorialApi.listArticles({ search: query, category, signal }),
    [query, category, attempt],
  )

  const results = data ?? []
  const showFeatured = category === 'all' && !query
  const featured = showFeatured ? results.find((article) => article.featured) : null
  const rest = featured ? results.filter((article) => article.slug !== featured.slug) : results

  const reset = () => {
    setSearch('')
    setQuery('')
    setCategory('all')
  }

  return (
    <>
      <PageHeader
        eyebrow={isFa ? 'بینش‌ها' : 'Insights'}
        title={isFa ? 'یادداشت‌هایی از دل کار.' : 'Notes from inside the work.'}
        lede={
          isFa
            ? 'درباره مهندسی، طراحی، پول و زیرساخت می‌نویسیم — آن‌گونه که در عمل با آن‌ها روبه‌رو می‌شویم.'
            : 'We write about engineering, design, money and infrastructure as we meet them in practice — not as they are described in a pitch.'
        }
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.insights') }]}
      />

      <div className="shell section-tight">
        <div className="flex flex-col gap-5 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={cn('chip shrink-0', category === 'all' && 'chip-active')}
              aria-pressed={category === 'all'}
            >
              {t('action.all')}
            </button>
            {articleCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                aria-pressed={category === item.id}
                className={cn('chip shrink-0', category === item.id && 'chip-active')}
              >
                {loc(item.label)}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <label htmlFor="insight-search" className="sr-only">
              {t('search.insights')}
            </label>
            <Search size={14} className="pointer-events-none absolute start-0 top-1/2 -translate-y-1/2 text-muted" />
            <input
              id="insight-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t('search.insightsPlaceholder')}
              className="field ps-5 text-sm"
            />
            {search ? (
              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setQuery('')
                }}
                aria-label={t('action.clearAll')}
                className="absolute end-0 top-1/2 -translate-y-1/2 text-muted hover:text-paper"
              >
                <X size={15} />
              </button>
            ) : null}
          </div>
        </div>

        {loading ? (
          <div className="mt-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Skeleton className="aspect-[16/10] w-full" />
                <Skeleton className="mt-5 h-3 w-24" />
                <Skeleton className="mt-4 h-8 w-5/6" />
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <ArticleGridSkeleton count={2} />
              </div>
            </div>
          </div>
        ) : null}

        {!loading && error ? (
          <div className="mt-10">
            <ErrorState title={t('state.error')} text={error.message} onRetry={() => setAttempt((n) => n + 1)} retryLabel={t('action.retry')} />
          </div>
        ) : null}

        {!loading && !error && results.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title={t('state.emptyTitle')}
              text={t('state.emptyArticles')}
              action={
                <Button variant="outline" icon={false} onClick={reset}>
                  {t('action.reset')}
                </Button>
              }
            />
          </div>
        ) : null}

        {!loading && !error && results.length > 0 ? (
          <>
            {featured ? (
              <section className="mt-10 border-b border-line pb-10">
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                  <Reveal className="lg:col-span-7" y={12}>
                    <Link
                      to={p(`/insights/${featured.slug}`)}
                      className="block overflow-hidden rounded-card border border-line bg-ink-surface"
                    >
                      <div className="aspect-[16/10]">
                        <img
                          src={featured.cover}
                          alt=""
                          width="1200"
                          height="750"
                          loading="eager"
                          className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.02]"
                        />
                      </div>
                    </Link>
                  </Reveal>

                  <div className="flex flex-col justify-center lg:col-span-5">
                    <Reveal delay={0.05} y={12}>
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-body text-[0.75rem] text-muted">
                        <span className="text-mist">{loc(articleCategories.find((c) => c.id === featured.category)?.label)}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={featured.date}>{formatDate(featured.date, lang)}</time>
                      </p>
                      <h2 className="mt-3 font-display text-[clamp(1.5rem,2.6vw,2.125rem)] font-semibold leading-[1.2] text-paper">
                        <Link to={p(`/insights/${featured.slug}`)} className="transition-colors duration-200 hover:text-mist">
                          {loc(featured.title)}
                        </Link>
                      </h2>
                      <p className="mt-3 max-w-lg font-body text-[0.9375rem] leading-[1.75] text-mist">
                        {loc(featured.excerpt)}
                      </p>
                      <Link to={p(`/insights/${featured.slug}`)} className="link-arrow group mt-5 self-start">
                        {t('action.readMore')}
                        <ArrowRight
                          size={14}
                          strokeWidth={1.75}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </Reveal>
                  </div>
                </div>
              </section>
            ) : null}

            <section className="mt-10">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
                <p className="eyebrow">
                  {featured ? (isFa ? 'مقالات دیگر' : 'More from the journal') : t('nav.insights')}
                </p>
                <p className="font-body text-[0.75rem] text-muted" aria-live="polite">
                  {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(rest.length)} {t('label.results')}
                </p>
              </div>

              <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((article, index) => (
                  <Reveal key={article.slug} delay={(index % 3) * 0.04} y={12}>
                    <ArticleCard article={article} />
                  </Reveal>
                ))}
              </div>
            </section>
          </>
        ) : null}
      </div>
    </>
  )
}
