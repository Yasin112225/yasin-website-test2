import Hero from './sections/Hero'
import CompanyIntro from './sections/CompanyIntro'
import BusinessAreas from './sections/BusinessAreas'
import FeaturedProducts from './sections/FeaturedProducts'
import PlatformsSection from './sections/PlatformsSection'
import ServicesSection from './sections/ServicesSection'
import InsightsSection from './sections/InsightsSection'
import CtaSection from './sections/CtaSection'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'

export default function Home() {
  const { t, isFa } = useLang()
  useDocumentMeta({
    title: isFa ? 'یاسین — فناوری، محصولات و پلتفرم‌ها' : 'YASIN — Technology, Products & Platforms',
    description: t('meta.home'),
    image: '/images/hero-atmos.jpg',
  })

  return (
    <>
      <Hero />
      <CompanyIntro />
      <BusinessAreas />
      <FeaturedProducts />
      <PlatformsSection />
      <ServicesSection />
      <InsightsSection />
      <CtaSection />
    </>
  )
}
