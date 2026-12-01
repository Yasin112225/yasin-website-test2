import PlatformRow from '../../../components/platforms/PlatformRow'
import SectionHeader from '../../../components/common/SectionHeader'
import Button from '../../../components/common/Button'
import Reveal from '../../../animations/Reveal'
import { useLang } from '../../../i18n/LanguageContext'
import { platformsSection } from '../../../data/home'
import { platforms } from '../../../data/platforms'

export default function PlatformsSection() {
  const { loc, p } = useLang()

  return (
    <section className="border-b border-line bg-ink-raised">
      <div className="shell section">
        <SectionHeader
          eyebrow={loc(platformsSection.eyebrow)}
          title={loc(platformsSection.heading)}
          lede={loc(platformsSection.lede)}
          action={
            <Button to={p(platformsSection.cta.to)} variant="outline">
              {loc(platformsSection.cta.label)}
            </Button>
          }
        />

        <div className="mt-10 border-t border-line lg:mt-12">
          {platforms.map((platform, index) => (
            <Reveal key={platform.slug} delay={index * 0.03} y={10}>
              <PlatformRow platform={platform} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
