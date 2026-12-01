import { useEffect, useMemo, useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import ProductCard from '../../components/products/ProductCard'
import { EmptyState, ErrorState, ProductGridSkeleton } from '../../components/common/States'
import Button from '../../components/common/Button'
import useApiResource from '../../hooks/useApiResource'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { catalogApi } from '../../services/api'
import { productCategories, productTypes, products } from '../../data/products'
import { cn, formatPrice } from '../../lib/utils'

const MAX_PRICE = 3000
const SORTS = ['featured', 'newest', 'price-asc', 'price-desc']

export default function Products() {
  const { t, loc, isFa, lang } = useLang()
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [type, setType] = useState('all')
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE)
  const [sort, setSort] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useBodyScrollLock(filtersOpen)
  useDocumentMeta({
    title: isFa ? 'محصولات — یاسین' : 'Products — YASIN',
    description: t('meta.home'),
  })

  useEffect(() => {
    const timer = setTimeout(() => setQuery(search), 220)
    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    if (!filtersOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setFiltersOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [filtersOpen])

  const { data, loading, error } = useApiResource(
    (signal) => catalogApi.listProducts({ search: query, category, type, maxPrice, sort, signal }),
    [query, category, type, maxPrice, sort, attempt],
  )

  const results = data ?? []
  const activeFilters = useMemo(() => {
    let count = 0
    if (category !== 'all') count += 1
    if (type !== 'all') count += 1
    if (maxPrice < MAX_PRICE) count += 1
    return count
  }, [category, type, maxPrice])

  const reset = () => {
    setCategory('all')
    setType('all')
    setMaxPrice(MAX_PRICE)
    setSort('featured')
    setSearch('')
    setQuery('')
  }

  const filters = (
    <div className="space-y-7">
      <div>
        <label htmlFor="product-search" className="field-label">
          {t('label.search')}
        </label>
        <div className="relative">
          <input
            id="product-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t('search.productsPlaceholder')}
            className="field pe-7 text-sm"
          />
          {search ? (
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setQuery('')
              }}
              className="absolute end-0 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-paper"
              aria-label={t('action.clearAll')}
            >
              <X size={14} />
            </button>
          ) : null}
        </div>
      </div>

      <fieldset>
        <legend className="field-label">{t('label.type')}</legend>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setType('all')}
            className={cn('chip', type === 'all' && 'chip-active')}
            aria-pressed={type === 'all'}
          >
            {t('action.all')}
          </button>
          {productTypes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setType(item.id)}
              aria-pressed={type === item.id}
              className={cn('chip', type === item.id && 'chip-active')}
            >
              {t(item.labelKey)}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="field-label">{t('label.category')}</legend>
        <ul className="mt-2 border-t border-line">
          <li>
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={cn(
                'flex w-full items-center justify-between border-b border-line py-2.5 text-start font-body text-[0.875rem] transition-colors duration-200',
                category === 'all' ? 'text-paper' : 'text-mist hover:text-paper',
              )}
            >
              {t('action.all')}
              <span className="text-[0.75rem] tabular-nums text-muted">
                {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(products.length)}
              </span>
            </button>
          </li>
          {productCategories.map((item) => {
            const count = products.filter((product) => product.category === item.id).length
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setCategory(item.id)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 border-b border-line py-2.5 text-start font-body text-[0.875rem] transition-colors duration-200',
                    category === item.id ? 'text-paper' : 'text-mist hover:text-paper',
                  )}
                >
                  <span>{loc(item.label)}</span>
                  <span className="text-[0.75rem] tabular-nums text-muted">
                    {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(count)}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </fieldset>

      <div>
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="price-range" className="field-label mb-0">
            {t('label.priceRange')}
          </label>
          <span className="font-body text-[0.8125rem] tabular-nums text-paper">
            {maxPrice >= MAX_PRICE ? t('action.all') : `≤ ${formatPrice(maxPrice, lang)}`}
          </span>
        </div>
        <input
          id="price-range"
          type="range"
          min="0"
          max={MAX_PRICE}
          step="50"
          value={maxPrice}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
          className="mt-4 h-1 w-full cursor-pointer appearance-none rounded-full bg-line accent-[#9E0300]"
          aria-valuetext={formatPrice(maxPrice, lang)}
        />
        <div className="mt-2 flex justify-between font-body text-[0.75rem] text-muted" dir="ltr">
          <span>$0</span>
          <span>${MAX_PRICE}</span>
        </div>
      </div>

      <button type="button" onClick={reset} className="link-quiet">
        {t('action.reset')}
      </button>
    </div>
  )

  return (
    <>
      <PageHeader
        eyebrow={isFa ? 'فروشگاه' : 'Store'}
        title={isFa ? 'محصولات یاسین' : 'YASIN products'}
        lede={
          isFa
            ? 'کاتالوگی کوچک از سخت‌افزار، نرم‌افزار و خدمات دیجیتال؛ طراحی‌شده در یک استودیو و فروخته‌شده به‌صورت مستقیم.'
            : 'A small catalog of hardware, software and digital services — designed in one studio, sold directly, supported by the people who built them.'
        }
        breadcrumbs={[{ label: t('nav.home'), to: `/${isFa ? 'fa' : 'en'}` }, { label: t('nav.products') }]}
        meta={
          <>
            <div>
              <dt className="eyebrow text-[0.66rem]">{t('label.products')}</dt>
              <dd className="mt-1.5 font-body text-[0.875rem] tabular-nums text-paper">
                {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(products.length)}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-[0.66rem]">{t('label.type')}</dt>
              <dd className="mt-1.5 font-body text-[0.875rem] text-paper">
                {isFa ? 'فیزیکی · دیجیتال · اشتراک · خدمت' : 'Physical · Digital · Subscription · Service'}
              </dd>
            </div>
          </>
        }
      />

      <div className="shell section-tight">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-[calc(var(--header-h)+1.5rem)]">
              <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
                <p className="eyebrow">{t('label.filters')}</p>
                {activeFilters > 0 ? (
                  <span className="rounded-[3px] bg-accent px-1.5 py-0.5 font-body text-[0.6875rem] font-semibold text-paper">
                    {activeFilters}
                  </span>
                ) : null}
              </div>
              {filters}
            </div>
          </aside>

          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
              <p className="font-body text-[0.8125rem] text-muted" aria-live="polite">
                {loading ? (
                  <span>{t('state.loading')}…</span>
                ) : (
                  <>
                    <span className="text-paper">
                      {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(results.length)}
                    </span>{' '}
                    {t('label.results')}
                    {query ? <span className="text-muted"> · “{query}”</span> : null}
                  </>
                )}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-control border border-line px-3 font-body text-[0.8125rem] text-paper lg:hidden"
                >
                  <SlidersHorizontal size={13} />
                  {t('label.filters')}
                  {activeFilters > 0 ? (
                    <span className="rounded-[3px] bg-accent px-1.5 text-[0.6875rem]">{activeFilters}</span>
                  ) : null}
                </button>

                <label htmlFor="sort" className="sr-only">
                  {t('label.sortBy')}
                </label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="h-9 rounded-control border border-line bg-ink px-2.5 font-body text-[0.8125rem] text-mist transition-colors duration-200 focus:border-[#4a4a4a] focus:outline-none"
                >
                  {SORTS.map((value) => (
                    <option key={value} value={value}>
                      {t(`sort.${value}`)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {activeFilters > 0 ? (
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {category !== 'all' ? (
                  <button type="button" onClick={() => setCategory('all')} className="chip chip-active gap-1.5 py-1">
                    {loc(productCategories.find((c) => c.id === category)?.label)}
                    <X size={11} />
                  </button>
                ) : null}
                {type !== 'all' ? (
                  <button type="button" onClick={() => setType('all')} className="chip chip-active gap-1.5 py-1">
                    {t(`type.${type}.short`)}
                    <X size={11} />
                  </button>
                ) : null}
                {maxPrice < MAX_PRICE ? (
                  <button type="button" onClick={() => setMaxPrice(MAX_PRICE)} className="chip chip-active gap-1.5 py-1">
                    ≤ {formatPrice(maxPrice, lang)}
                    <X size={11} />
                  </button>
                ) : null}
              </div>
            ) : null}

            <div className="mt-8">
              {loading ? <ProductGridSkeleton count={6} /> : null}

              {!loading && error ? (
                <ErrorState
                  title={t('state.error')}
                  text={error.message}
                  onRetry={() => setAttempt((value) => value + 1)}
                  retryLabel={t('action.retry')}
                />
              ) : null}

              {!loading && !error && results.length === 0 ? (
                <EmptyState
                  title={t('state.emptyTitle')}
                  text={t('state.emptyProducts')}
                  action={
                    <Button variant="outline" onClick={reset} icon={false}>
                      {t('action.reset')}
                    </Button>
                  }
                />
              ) : null}

              {!loading && !error && results.length > 0 ? (
                <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                  {results.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {filtersOpen ? (
        <div className="fixed inset-0 z-[77] lg:hidden" role="dialog" aria-modal="true" aria-label={t('label.filters')}>
          <button
            type="button"
            onClick={() => setFiltersOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/70"
            aria-label={t('nav.close')}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-[10px] border-t border-line bg-ink px-5 pb-8 pt-5">
            <div className="mb-6 flex items-center justify-between">
              <p className="font-display text-[1rem] font-semibold">{t('label.filters')}</p>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label={t('nav.close')}
                className="grid h-9 w-9 place-items-center rounded-control border border-line text-paper"
              >
                <X size={16} />
              </button>
            </div>
            {filters}
            <Button variant="primary" onClick={() => setFiltersOpen(false)} className="mt-8 w-full" icon={false}>
              {t('action.apply')}
            </Button>
          </div>
        </div>
      ) : null}
    </>
  )
}
