import { lazy, useEffect } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { LanguageProvider, readStoredLanguage } from '../i18n/LanguageContext'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home/Home'
import { isLang } from '../lib/utils'

const Products = lazy(() => import('../pages/Products/Products'))
const ProductDetail = lazy(() => import('../pages/Products/ProductDetail'))
const Platforms = lazy(() => import('../pages/Platforms/Platforms'))
const PlatformDetail = lazy(() => import('../pages/Platforms/PlatformDetail'))
const News = lazy(() => import('../pages/News/News'))
const Article = lazy(() => import('../pages/News/Article'))
const Services = lazy(() => import('../pages/Services/Services'))
const ServiceDetail = lazy(() => import('../pages/Services/ServiceDetail'))
const About = lazy(() => import('../pages/About/About'))
const Vision = lazy(() => import('../pages/About/Vision'))
const Mission = lazy(() => import('../pages/About/Mission'))
const Team = lazy(() => import('../pages/About/Team'))
const Careers = lazy(() => import('../pages/About/Careers'))
const Contact = lazy(() => import('../pages/Contact/Contact'))
const Cooperation = lazy(() => import('../pages/Contact/Cooperation'))
const FAQ = lazy(() => import('../pages/Contact/FAQ'))
const Cart = lazy(() => import('../pages/Cart/Cart'))
const Checkout = lazy(() => import('../pages/Cart/Checkout'))
const Privacy = lazy(() => import('../pages/Legal/Privacy'))
const Terms = lazy(() => import('../pages/Legal/Terms'))
const NotFound = lazy(() => import('../pages/NotFound'))

function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function LocaleGate() {
  const { lang } = useParams()
  if (!isLang(lang)) return <Navigate to={`/${readStoredLanguage()}`} replace />
  return (
    <LanguageProvider lang={lang}>
      <Outlet />
    </LanguageProvider>
  )
}

export default function AppRoutes() {
  return (
    <>
      <ScrollManager />
      <Routes>
          <Route path="/" element={<Navigate to={`/${readStoredLanguage()}`} replace />} />
          <Route path="/:lang" element={<LocaleGate />}>
            <Route element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="products" element={<Products />} />
              <Route path="products/:slug" element={<ProductDetail />} />
              <Route path="platforms" element={<Platforms />} />
              <Route path="platforms/:slug" element={<PlatformDetail />} />
              <Route path="insights" element={<News />} />
              <Route path="insights/:slug" element={<Article />} />
              <Route path="services" element={<Services />} />
              <Route path="services/:slug" element={<ServiceDetail />} />
              <Route path="about" element={<About />} />
              <Route path="vision" element={<Vision />} />
              <Route path="mission" element={<Mission />} />
              <Route path="team" element={<Team />} />
              <Route path="careers" element={<Careers />} />
              <Route path="contact" element={<Contact />} />
              <Route path="cooperation" element={<Cooperation />} />
              <Route path="faq" element={<FAQ />} />
              <Route path="cart" element={<Cart />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to={`/${readStoredLanguage()}`} replace />} />
      </Routes>
    </>
  )
}
