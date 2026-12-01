import { Link } from 'react-router-dom'
import { ArrowLeft, Trash2 } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Button from '../../components/common/Button'
import QuantityStepper from '../../components/common/QuantityStepper'
import { EmptyState } from '../../components/common/States'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { useCart } from '../../contexts/CartContext'
import { formatPrice } from '../../lib/utils'

export default function Cart() {
  const { t, p, loc, lang, isFa } = useLang()
  const { items, count, subtotal, shipping, total, setQuantity, removeItem, clearCart, isEmpty } = useCart()
  const numberFormat = new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US')

  useDocumentMeta({ title: isFa ? 'سبد خرید — یاسین' : 'Cart — YASIN', description: t('cart.title') })

  return (
    <div className="pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3rem)]">
      <div className="shell pb-20">
        <Breadcrumbs items={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.cart') }]} className="mb-8" />

        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <h1 className="display-1">{t('cart.title')}</h1>
          <p className="pb-1 font-body text-[0.875rem] text-muted">
            {numberFormat.format(count)} {t('label.items')}
          </p>
        </div>

        {isEmpty ? (
          <div className="mt-10">
            <EmptyState
              title={t('cart.emptyTitle')}
              text={t('cart.emptyText')}
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  <Button to={p('/products')} variant="primary">
                    {t('action.browseStore')}
                  </Button>
                  <Button to={p('/platforms')} variant="outline">
                    {t('nav.platforms')}
                  </Button>
                </div>
              }
            />
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="hidden grid-cols-[1fr_9rem_7rem] gap-6 border-b border-line pb-2.5 font-body text-[0.75rem] text-muted sm:grid">
                <span>{isFa ? 'محصول' : 'Item'}</span>
                <span className="text-center">{t('label.quantity')}</span>
                <span className="text-end">{t('label.total')}</span>
              </div>

              <ul className="divide-y divide-line">
                {items.map((item) => (
                  <li key={item.id} className="grid gap-4 py-5 sm:grid-cols-[1fr_9rem_7rem] sm:items-center">
                    <div className="flex gap-3.5">
                      <Link
                        to={p(`/products/${item.product.slug}`)}
                        className="block h-24 w-20 shrink-0 overflow-hidden rounded-[4px] border border-line bg-ink-surface"
                      >
                        <img
                          src={item.product.image}
                          alt=""
                          width="80"
                          height="96"
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="min-w-0">
                        <Link
                          to={p(`/products/${item.product.slug}`)}
                          className="font-body text-[0.9375rem] font-medium text-paper transition-colors duration-200 hover:text-mist"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-1 font-body text-[0.75rem] text-muted">
                          {t(`type.${item.product.type}.short`)} · {loc(item.product.family)}
                        </p>
                        <p className="mt-0.5 font-body text-[0.75rem] text-muted">
                          {formatPrice(item.product.price, lang, item.product.period)}
                        </p>
                        <p className="mt-1.5 font-body text-[0.8125rem] text-paper sm:hidden">
                          {formatPrice(item.lineTotal, lang, item.product.period)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-center">
                      {item.product.type === 'subscription' ? (
                        <span className="font-body text-[0.75rem] text-muted">
                          {t('misc.selected')}: {numberFormat.format(item.quantity)}
                        </span>
                      ) : (
                        <QuantityStepper
                          value={item.quantity}
                          onChange={(next) => setQuantity(item.id, next)}
                          size="sm"
                          max={99}
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-muted transition-colors duration-200 hover:text-paper sm:hidden"
                        aria-label={`${t('action.remove')} — ${item.product.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="hidden items-center justify-end gap-3 sm:flex">
                      <span className="font-body text-[0.875rem] tabular-nums text-paper">
                        {formatPrice(item.lineTotal, lang, item.product.period)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-muted transition-colors duration-200 hover:text-paper"
                        aria-label={`${t('action.remove')} — ${item.product.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
                <Link to={p('/products')} className="group inline-flex items-center gap-2 font-body text-[0.8125rem] text-mist hover:text-paper">
                  <ArrowLeft size={14} className="transition-transform duration-200 group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5" />
                  {t('action.continueShopping')}
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="font-body text-[0.8125rem] text-muted transition-colors duration-200 hover:text-paper"
                >
                  {t('action.clearAll')}
                </button>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="card sticky top-[calc(var(--header-h)+1.5rem)] p-6">
                <h2 className="font-display text-[1rem] font-semibold">{t('checkout.summary')}</h2>

                <dl className="mt-5 space-y-2.5 border-b border-line pb-4 font-body text-[0.875rem]">
                  <div className="flex justify-between text-mist">
                    <dt>{t('label.subtotal')}</dt>
                    <dd className="tabular-nums text-paper">{formatPrice(subtotal, lang)}</dd>
                  </div>
                  <div className="flex justify-between text-mist">
                    <dt>{t('label.shipping')}</dt>
                    <dd className="tabular-nums text-paper">
                      {shipping === 0 ? t('label.free') : formatPrice(shipping, lang)}
                    </dd>
                  </div>
                </dl>

                <div className="flex items-baseline justify-between py-4">
                  <span className="font-body text-[0.875rem] font-medium text-paper">{t('label.total')}</span>
                  <span className="font-display text-[1.375rem] font-semibold tabular-nums text-paper">
                    {formatPrice(total, lang)}
                  </span>
                </div>

                <Button to={p('/checkout')} variant="primary" className="w-full">
                  {t('action.checkout')}
                </Button>

                <p className="mt-4 font-body text-[0.75rem] leading-relaxed text-muted">{t('cart.shippingNote')}</p>
                <p className="mt-3 border-t border-line pt-3 font-body text-[0.6875rem] leading-relaxed text-muted">
                  {t('cart.prototypeNote')}
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
