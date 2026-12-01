import SectionHeader from '../../../components/common/SectionHeader'
import Button from '../../../components/common/Button'
import ProductCard from '../../../components/products/ProductCard'
import Reveal from '../../../animations/Reveal'
import { useLang } from '../../../i18n/LanguageContext'
import { featuredSection } from '../../../data/home'
import { featuredProducts } from '../../../data/products'

export default function FeaturedProducts() {
  const { loc, p } = useLang()

  return (
    <section className="border-b border-line">
      <div className="shell section">
        <SectionHeader
          eyebrow={loc(featuredSection.eyebrow)}
          title={loc(featuredSection.heading)}
          lede={loc(featuredSection.lede)}
          action={
            <Button to={p(featuredSection.cta.to)} variant="outline">
              {loc(featuredSection.cta.label)}
            </Button>
          }
        />

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {featuredProducts.slice(0, 3).map((product, index) => (
            <Reveal key={product.id} delay={index * 0.04} y={14}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
