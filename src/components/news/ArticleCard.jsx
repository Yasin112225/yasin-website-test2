import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import { articleCategories } from '../../data/articles'
import { formatDate } from '../../lib/utils'

const categoryMap = Object.fromEntries(articleCategories.map((category) => [category.id, category.label]))

export default function ArticleCard({ article, variant = 'default' }) {
  const { p, loc, lang } = useLang()
  const categoryLabel = loc(categoryMap[article.category] ?? article.category)

  return (
    <article className="group flex h-full flex-col">
      <Link
        to={p(`/insights/${article.slug}`)}
        className="block overflow-hidden rounded-card border border-line bg-ink-surface"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="aspect-[4/3]">
          <img
            src={article.cover}
            alt=""
            width="1200"
            height="900"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-body text-[0.75rem] text-muted">
          <span className="text-mist">{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
        </p>

        <h3
          className={`mt-2 font-display font-semibold leading-snug text-paper ${
            variant === 'featured' ? 'text-[1.375rem]' : 'text-[1.0625rem]'
          }`}
        >
          <Link to={p(`/insights/${article.slug}`)} className="transition-colors duration-200 hover:text-mist">
            {loc(article.title)}
          </Link>
        </h3>

        {variant === 'featured' ? (
          <p className="mt-3 max-w-xl font-body text-[0.9375rem] leading-[1.75] text-mist">{loc(article.excerpt)}</p>
        ) : null}
      </div>
    </article>
  )
}
