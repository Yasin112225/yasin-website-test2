import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, ShieldCheck, Truck } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Button from '../../components/common/Button'
import QuantityStepper from '../../components/common/QuantityStepper'
import ProductCard from '../../components/products/ProductCard'
import { DetailSkeleton, EmptyState, ErrorState } from '../../components/common/States'
import useApiResource from '../../hooks/useApiResource'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { useCart } from '../../contexts/CartContext'
import { catalogApi } from '../../services/api'
import { formatPrice } from '../../lib/utils'

export default function ProductDetail() {
  const { slug } = useParams()
  const { t, p, loc, lang, isFa } = useLang()
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)

  const { data: product, loading, error } = useApiResource((signal) => catalogApi.getProduct(slug, { signal }), [slug])
  const { data: related } = useApiResource(
    (signal) => (slug ? catalogApi.getRelatedProducts(slug, 3, { signal }) : Promise.resolve([])),
    [slug],
  )

  useEffect(() => {
    setActiveImage(0)
    setQuantity(1)
  }, [slug])

  useDocumentMeta({
    title: product ? `${product.name} — YASIN` : isFa ? 'محصول — یاسین' : 'Product — YASIN',
    description: product ? loc(product.description) : undefined,
    type: 'product',
    image: product?.image,
  })

  if (loading) return <DetailSkeleton />

  if (error) {
    return (
      <div className="shell py-24">
        <ErrorState title={t('state.error')} text={error.message} />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="shell py-24">
        <EmptyState
          title={t('state.notFoundTitle')}
          text={t('state.emptyProducts')}
          action={<Button to={p('/products')}>{t('action.browseStore')}</Button>}
        />
      </div>
    )
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const isDigital = product.type === 'digital' || product.type === 'subscription' || product.type === 'service'

  return (
    <>
      <div className="border-b border-line pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3rem)]">
        <div className="shell pb-12">
          <Breadcrumbs
            items={[
              { label: t('nav.home'), to: p('/') },
              { label: t('nav.products'), to: p('/products') },
              { label: product.name },
            ]}
            className="mb-8"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-card border border-line bg-ink-surface">
                <img
                  key={gallery[activeImage]}
                  src={gallery[activeImage]}
                  alt={loc(product.tagline)}
                  width="1024"
                  height="1024"
                  className="aspect-square h-full w-full object-cover"
                />
              </div>

              {gallery.length > 1 ? (
                <div className="mt-3 flex gap-2.5">
                  {gallery.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      aria-label={`${product.name} — ${index + 1}`}
                      aria-pressed={activeImage === index}
                      className={`h-16 w-16 overflow-hidden rounded-[4px] border transition-colors duration-200 ${
                        activeImage === index ? 'border-paper' : 'border-line hover:border-[#4a4a4a]'
                      }`}
                    >
                      <img src={image} alt="" width="64" height="64" loading="lazy" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
                <p className="flex flex-wrap items-center gap-2 font-body text-[0.8125rem] text-muted">
                  <span>{loc(product.family)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        product.availability === 'in-stock' ? 'bg-accent-soft' : 'bg-muted'
                      }`}
                      aria-hidden="true"
                    />
                    {t(`availability.${product.availability}`)}
                  </span>
                </p>

                <h1 className="display-1 mt-3">{product.name}</h1>
                <p className="mt-3 font-display text-[1.125rem] leading-snug text-mist">{loc(product.tagline)}</p>

                <p className="mt-6 font-body text-[0.9375rem] leading-[1.85] text-mist">{loc(product.description)}</p>

                <div className="mt-7 flex items-end justify-between gap-4 border-y border-line py-4">
                  <div>
                    <p className="eyebrow text-[0.66rem]">{t('label.price')}</p>
                    <p className="mt-1 font-display text-[1.75rem] font-semibold tabular-nums text-paper">
                      {formatPrice(product.price, lang, product.period)}
                    </p>
                  </div>
                  <p className="max-w-[18ch] text-end font-body text-[0.75rem] leading-relaxed text-muted">
                    {loc(
                      isDigital
                        ? { en: 'Digital delivery to your inbox', fa: 'تحویل دیجیتال به ایمیل شما' }
                        : { en: 'Ships worldwide from the studio', fa: 'ارسال به سراسر جهان از استودیو' },
                    )}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {product.type !== 'subscription' ? (
                    <QuantityStepper value={quantity} onChange={setQuantity} max={10} />
                  ) : null}
                  <Button
                    variant="primary"
                    onClick={() => addItem(product, product.type === 'subscription' ? 1 : quantity)}
                    className="flex-1"
                  >
                    {t('action.addToCart')}
                  </Button>
                </div>

                <ul className="mt-6 space-y-2.5 font-body text-[0.8125rem] leading-relaxed text-mist">
                  <li className="flex items-start gap-2.5">
                    <Check size={14} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden="true" />
                    {loc(
                      isDigital
                        ? { en: 'Immediate access after a future payment integration', fa: 'دسترسی فوری پس از اتصال درگاه پرداخت در آینده' }
                        : { en: 'Two-year warranty and repairable parts', fa: 'دو سال گارانتی و قطعات قابل تعمیر' },
                    )}
                  </li>
                  {isDigital ? (
                    <li className="flex items-start gap-2.5">
                      <ShieldCheck size={14} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden="true" />
                      {loc({ en: 'Licence and invoice issued per team', fa: 'لایسنس و صورتحساب به‌ازای هر تیم صادر می‌شود' })}
                    </li>
                  ) : (
                    <li className="flex items-start gap-2.5">
                      <Truck size={14} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden="true" />
                      {loc({ en: 'Carbon-neutral shipping, tracked', fa: 'ارسال قابل ردیابی با انتشار کربن جبران‌شده' })}
                    </li>
                  )}
                </ul>

                <p className="mt-6 border-t border-line pt-4 font-body text-[0.75rem] leading-relaxed text-muted">
                  {t('cart.prototypeNote')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="shell section-tight">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <h2 className="eyebrow">{t('label.features')}</h2>
          </div>
          <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
            {product.features.map((feature) => (
              <div key={feature.title.en} className="border-t border-line pt-4">
                <h3 className="font-display text-[0.9375rem] font-semibold text-paper">{loc(feature.title)}</h3>
                <p className="mt-1.5 font-body text-[0.875rem] leading-[1.7] text-mist">{loc(feature.text)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <h2 className="eyebrow">{t('label.specs')}</h2>
          </div>
          <div className="lg:col-span-8 lg:col-start-5">
            <dl className="divide-y divide-line">
              {product.specs.map((spec) => (
                <div key={spec.label.en} className="grid grid-cols-2 gap-6 py-3">
                  <dt className="font-body text-[0.875rem] text-muted">{loc(spec.label)}</dt>
                  <dd className="font-body text-[0.875rem] text-paper">{loc(spec.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {related?.length ? (
        <section className="border-t border-line bg-ink-raised">
          <div className="shell section-tight">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
              <h2 className="display-3">{t('label.relatedProducts')}</h2>
              <Link to={p('/products')} className="link-arrow">
                {t('action.viewAllProducts')}
              </Link>
            </div>
            <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
