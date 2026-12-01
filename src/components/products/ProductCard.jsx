import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { useCart } from '../../contexts/CartContext'
import { cn, formatPrice } from '../../lib/utils'
import { productCategories } from '../../data/products'

const categoryLabels = Object.fromEntries(productCategories.map((category) => [category.id, category.label]))

export default function ProductCard({ product, className = '' }) {
  const { t, p, loc, lang } = useLang()
  const { addItem } = useCart()

  const onAdd = (event) => {
    event.preventDefault()
    event.stopPropagation()
    addItem(product, 1)
  }

  return (
    <article className={cn('group flex h-full flex-col', className)}>
      <div className="relative overflow-hidden rounded-card border border-line bg-ink-surface">
        <Link to={p(`/products/${product.slug}`)} aria-label={product.name} className="block aspect-[4/5]">
          <img
            src={product.image}
            alt={loc(product.tagline)}
            width="1024"
            height="1280"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </Link>
        {product.badge ? (
          <span className="absolute start-3 top-3 rounded-[3px] bg-ink/85 px-2 py-1 font-body text-[0.6875rem] font-medium text-paper backdrop-blur">
            {loc(product.badge)}
          </span>
        ) : null}
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <p className="font-body text-[0.75rem] text-muted">
          {loc(categoryLabels[product.category] ?? product.family)}
        </p>

        <div className="mt-1 flex items-start justify-between gap-3">
          <h3 className="font-display text-[1rem] font-semibold leading-snug text-paper">
            <Link to={p(`/products/${product.slug}`)} className="transition-colors duration-200 hover:text-mist">
              {product.name}
            </Link>
          </h3>
          <p className="shrink-0 font-body text-[0.875rem] tabular-nums text-paper">
            {formatPrice(product.price, lang, product.period)}
          </p>
        </div>

        <p className="mt-1.5 font-body text-[0.8125rem] leading-[1.6] text-mist">{loc(product.tagline)}</p>

        <button
          type="button"
          onClick={onAdd}
          className="mt-4 inline-flex h-9 items-center justify-center gap-1.5 rounded-control border border-line font-body text-[0.8125rem] text-paper transition-colors duration-200 hover:border-[#4a4a4a] hover:bg-ink-surface"
          aria-label={`${t('action.addToCart')} — ${product.name}`}
        >
          <Plus size={13} strokeWidth={1.9} aria-hidden="true" />
          {t('action.addToCart')}
        </button>
      </div>
    </article>
  )
}
