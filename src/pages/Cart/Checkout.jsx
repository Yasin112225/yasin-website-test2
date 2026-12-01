import { Link } from 'react-router-dom'
import { ArrowLeft, Lock } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Button from '../../components/common/Button'
import { EmptyState } from '../../components/common/States'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { useCart } from '../../contexts/CartContext'
import { formatPrice } from '../../lib/utils'

export default function Checkout() {
  const { t, p, lang, isFa } = useLang()
  const { items, subtotal, shipping, total, isEmpty, count } = useCart()
  const number = new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US')

  useDocumentMeta({ title: isFa ? 'تسویه حساب — یاسین' : 'Checkout — YASIN', description: t('checkout.prototypeTitle') })

  if (isEmpty) {
    return (
      <div className="shell pb-20 pt-[calc(var(--header-h)+3rem)]">
        <Breadcrumbs items={[{ label: t('nav.home'), to: p('/') }, { label: t('action.checkout') }]} className="mb-8" />
        <h1 className="display-1 mb-10">{t('checkout.title')}</h1>
        <EmptyState
          title={t('cart.emptyTitle')}
          text={t('cart.emptyText')}
          action={<Button to={p('/products')}>{t('action.browseStore')}</Button>}
        />
      </div>
    )
  }

  const fields = [
    { id: 'co-name', label: t('form.name'), autoComplete: 'name', type: 'text', span: true },
    { id: 'co-email', label: t('form.email'), autoComplete: 'email', type: 'email', ltr: true },
    { id: 'co-company', label: t('form.company'), autoComplete: 'organization', type: 'text', optional: true },
    { id: 'co-country', label: isFa ? 'کشور' : 'Country', autoComplete: 'country-name', type: 'text' },
    { id: 'co-city', label: isFa ? 'شهر' : 'City', autoComplete: 'address-level2', type: 'text' },
    { id: 'co-address', label: isFa ? 'نشانی' : 'Address', autoComplete: 'street-address', type: 'text', span: true },
    { id: 'co-postal', label: isFa ? 'کد پستی' : 'Postal code', autoComplete: 'postal-code', type: 'text', ltr: true },
  ]

  return (
    <div className="pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3rem)]">
      <div className="shell pb-20">
        <Breadcrumbs
          items={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.cart'), to: p('/cart') }, { label: t('action.checkout') }]}
          className="mb-8"
        />

        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <h1 className="display-1">{t('checkout.title')}</h1>
          <p className="pb-1 font-body text-[0.875rem] text-muted">
            {number.format(count)} {t('label.items')}
          </p>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-card border border-[#3d2323] bg-[#160d0d] p-4" role="note">
          <Lock size={15} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden="true" />
          <div>
            <p className="font-body text-[0.875rem] font-medium text-paper">{t('checkout.prototypeTitle')}</p>
            <p className="mt-1 max-w-2xl font-body text-[0.8125rem] leading-relaxed text-mist">{t('checkout.notAvailable')}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-10">
          <form className="lg:col-span-7" onSubmit={(event) => event.preventDefault()} aria-describedby="checkout-disabled-note">
            <fieldset>
              <legend className="w-full border-b border-line pb-2.5 font-display text-[1rem] font-semibold text-paper">
                {t('checkout.details')}
              </legend>

              <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {fields.map((field) => (
                  <div key={field.id} className={field.span ? 'sm:col-span-2' : ''}>
                    <label htmlFor={field.id} className="field-label flex items-baseline justify-between gap-2">
                      <span>{field.label}</span>
                      {field.optional ? <span className="text-[0.6875rem] text-muted">{t('form.optional')}</span> : null}
                    </label>
                    <input
                      id={field.id}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      dir={field.ltr ? 'ltr' : undefined}
                      className="field text-sm"
                    />
                  </div>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-10">
              <legend className="w-full border-b border-line pb-2.5 font-display text-[1rem] font-semibold text-paper">
                {isFa ? 'پرداخت' : 'Payment'}
              </legend>
              <div className="mt-5 rounded-card border border-dashed border-line p-6 text-center">
                <span className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-line text-muted">
                  <Lock size={16} strokeWidth={1.5} />
                </span>
                <p className="mt-3 font-body text-[0.875rem] text-mist">
                  {isFa ? 'درگاه پرداختی متصل نیست' : 'No payment provider is connected'}
                </p>
                <p className="mx-auto mt-1.5 max-w-sm font-body text-[0.75rem] leading-relaxed text-muted">
                  {isFa
                    ? 'برای فعال‌سازی این مرحله به درگاه پرداخت، API سفارش و سرویس مالیات نیاز است. تا آن زمان هیچ تراکنشی ممکن نیست.'
                    : 'Activating this step requires a payment gateway, an order API and a tax service. Until then no transaction can occur.'}
                </p>
              </div>
            </fieldset>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button
                variant="primary"
                disabled
                icon={false}
                aria-describedby="checkout-disabled-note"
                title={t('checkout.notAvailable')}
              >
                {t('checkout.placeOrder')}
              </Button>
              <Link to={p('/cart')} className="group inline-flex items-center gap-2 font-body text-[0.8125rem] text-mist hover:text-paper">
                <ArrowLeft size={14} className="transition-transform duration-200 group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5" />
                {t('checkout.backToCart')}
              </Link>
            </div>
            <p id="checkout-disabled-note" className="mt-3 max-w-xl font-body text-[0.75rem] leading-relaxed text-muted">
              {t('cart.prototypeNote')}
            </p>
          </form>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="card sticky top-[calc(var(--header-h)+1.5rem)] p-6">
              <h2 className="font-display text-[1rem] font-semibold">{t('checkout.summary')}</h2>

              <ul className="mt-4 space-y-3.5 border-b border-line pb-4">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-3">
                    <div className="h-16 w-[3.25rem] shrink-0 overflow-hidden rounded-[4px] border border-line bg-ink-surface">
                      <img src={item.product.image} alt="" width="52" height="64" loading="lazy" className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-body text-[0.8125rem] text-paper">{item.product.name}</p>
                      <p className="mt-0.5 font-body text-[0.6875rem] text-muted">
                        {t(`type.${item.product.type}.short`)}
                        {item.quantity > 1 ? ` × ${number.format(item.quantity)}` : ''}
                      </p>
                    </div>
                    <p className="shrink-0 font-body text-[0.75rem] tabular-nums text-mist">
                      {formatPrice(item.lineTotal, lang, item.product.period)}
                    </p>
                  </li>
                ))}
              </ul>

              <dl className="mt-4 space-y-2 font-body text-[0.8125rem]">
                <div className="flex justify-between text-mist">
                  <dt>{t('label.subtotal')}</dt>
                  <dd className="tabular-nums text-paper">{formatPrice(subtotal, lang)}</dd>
                </div>
                <div className="flex justify-between text-mist">
                  <dt>{t('label.shipping')}</dt>
                  <dd className="tabular-nums text-paper">{shipping === 0 ? t('label.free') : formatPrice(shipping, lang)}</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-line pt-3">
                  <dt className="font-medium text-paper">{t('label.total')}</dt>
                  <dd className="font-display text-[1.25rem] font-semibold tabular-nums text-paper">
                    {formatPrice(total, lang)}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 border-t border-line pt-3 font-body text-[0.6875rem] leading-relaxed text-muted">
                {isFa
                  ? 'این صفحه یک نمونه رابط کاربری است. هیچ سفارشی ثبت نمی‌شود و مبلغی دریافت نمی‌گردد.'
                  : 'This page is an interface prototype. No order is created and no payment is taken.'}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
