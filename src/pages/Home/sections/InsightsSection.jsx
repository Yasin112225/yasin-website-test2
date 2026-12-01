import ArticleCard from '../../../components/news/ArticleCard'
import SectionHeader from '../../../components/common/SectionHeader'
import Button from '../../../components/common/Button'
import Reveal from '../../../animations/Reveal'
import { useLang } from '../../../i18n/LanguageContext'
import { insightsSection } from '../../../data/home'
import { articles } from '../../../data/articles'

export default function InsightsSection() {
  const { loc, p } = useLang()

  return (
    <section className="border-b border-line bg-ink-raised">
      <div className="shell section">
        <SectionHeader
          eyebrow={loc(insightsSection.eyebrow)}
          title={loc(insightsSection.heading)}
          lede={loc(insightsSection.lede)}
          action={
            <Button to={p(insightsSection.cta.to)} variant="outline">
              {loc(insightsSection.cta.label)}
            </Button>
          }
        />

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {articles.slice(0, 3).map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.04} y={14}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
