import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import { useLang } from '../../i18n/LanguageContext'
import { formatPrice } from '../../lib/utils'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import QuantityStepper from '../common/QuantityStepper'
import Button from '../common/Button'

export default function CartDrawer() {
  const { items, isOpen, closeCart, setQuantity, removeItem, subtotal, shipping, total, isEmpty, count } = useCart()
  const { t, p, isRTL, lang } = useLang()
  const closeRef = useRef(null)
  const reduce = useReducedMotion()
  useBodyScrollLock(isOpen)

  useEffect(() => {
    if (!isOpen) return undefined
    const previous = document.activeElement
    const timer = setTimeout(() => closeRef.current?.focus(), 60)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement) previous.focus?.()
    }
  }, [isOpen, closeCart])

  const offset = isRTL ? '-100%' : '100%'
  const number = (value) => new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(value)

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[78]" role="presentation">
          <motion.button
            type="button"
            aria-label={t('nav.close')}
            onClick={closeCart}
            className="absolute inset-0 h-full w-full cursor-default bg-black/65"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t('cart.title')}
            className="absolute inset-y-0 end-0 flex w-full max-w-[26rem] flex-col border-s border-line bg-ink"
            initial={reduce ? { opacity: 0 } : { x: offset }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: offset }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-display text-[1rem] font-semibold">{t('cart.title')}</h2>
                <span className="font-body text-[0.8125rem] text-muted">{number(count)}</span>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeCart}
                aria-label={t('nav.close')}
                className="grid h-9 w-9 place-items-center rounded-control border border-line text-mist transition-colors duration-200 hover:border-[#4a4a4a] hover:text-paper"
              >
                <X size={16} strokeWidth={1.7} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {isEmpty ? (
                <div className="flex h-full flex-col items-center justify-center px-8 text-center">
                  <span className="mb-5 grid h-12 w-12 place-items-center rounded-full border border-line text-muted">
                    <ShoppingBag size={19} strokeWidth={1.5} />
                  </span>
                  <p className="font-display text-[1.0625rem] font-semibold text-paper">{t('cart.emptyTitle')}</p>
                  <p className="mt-2 max-w-[26ch] font-body text-[0.875rem] leading-relaxed text-mist">{t('cart.emptyText')}</p>
                  <Button to={p('/products')} variant="outline" className="mt-7" onClick={closeCart}>
                    {t('action.browseStore')}
                  </Button>
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-3.5 px-5 py-4">
                      <Link
                        to={p(`/products/${item.product.slug}`)}
                        onClick={closeCart}
                        className="block h-[5.5rem] w-[4.5rem] shrink-0 overflow-hidden rounded-[4px] border border-line bg-ink-surface"
                      >
                        <img
                          src={item.product.image}
                          alt=""
                          width="72"
                          height="88"
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              to={p(`/products/${item.product.slug}`)}
                              onClick={closeCart}
                              className="block truncate font-body text-[0.875rem] font-medium text-paper hover:text-mist"
                            >
                              {item.product.name}
                            </Link>
                            <p className="mt-0.5 font-body text-[0.75rem] text-muted">
                              {t(`type.${item.product.type}.short`)}
                              {item.product.type === 'subscription' ? ` · ${number(item.quantity)}` : ''}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`${t('action.remove')} — ${item.product.name}`}
                            className="mt-0.5 text-muted transition-colors duration-200 hover:text-paper"
                          >
                            <Trash2 size={14} strokeWidth={1.6} />
                          </button>
                        </div>
                        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                          {item.product.type === 'subscription' ? (
                            <span className="text-[0.75rem] text-muted">
                              {formatPrice(item.product.price, lang, 'mo')}
                            </span>
                          ) : (
                            <QuantityStepper
                              value={item.quantity}
                              onChange={(next) => setQuantity(item.id, next)}
                              size="sm"
                              max={item.product.type === 'digital' || item.product.type === 'service' ? 10 : 99}
                            />
                          )}
                          <span className="font-body text-[0.875rem] tabular-nums text-paper">
                            {formatPrice(item.lineTotal, lang, item.product.type === 'subscription' ? 'mo' : undefined)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {!isEmpty ? (
              <div className="border-t border-line px-5 pb-5 pt-4">
                <dl className="space-y-2 font-body text-[0.8125rem]">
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
                  <div className="flex items-baseline justify-between border-t border-line pt-3">
                    <dt className="font-medium text-paper">{t('label.total')}</dt>
                    <dd className="font-display text-[1.125rem] font-semibold tabular-nums text-paper">
                      {formatPrice(total, lang)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-col gap-2">
                  <Button to={p('/checkout')} variant="primary" onClick={closeCart} className="w-full">
                    {t('action.checkout')}
                  </Button>
                  <Button
                    to={p('/products')}
                    variant="outline"
                    onClick={closeCart}
                    icon={false}
                    className="w-full"
                  >
                    {t('action.continueShopping')}
                  </Button>
                </div>

                <p className="mt-3 font-body text-[0.6875rem] leading-relaxed text-muted">{t('cart.prototypeNote')}</p>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
