import Breadcrumbs from './Breadcrumbs'
import Reveal from '../../animations/Reveal'

/**
 * Interior page masthead. Consistent across every page: breadcrumbs, label,
 * one title, one lede. No ghost typography, no glow, no grid overlays.
 */
export default function PageHeader({ eyebrow, title, lede, breadcrumbs, meta, children }) {
  return (
    <header className="border-b border-line pt-[calc(var(--header-h)+2.5rem)] sm:pt-[calc(var(--header-h)+4rem)]">
      <div className="shell pb-12 sm:pb-16">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} className="mb-8" /> : null}

        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            {eyebrow ? (
              <Reveal y={8} duration={0.35}>
                <p className="eyebrow">{eyebrow}</p>
              </Reveal>
            ) : null}
            <Reveal delay={0.03} y={14} duration={0.45}>
              <h1 className="display-1 mt-4 max-w-[22ch]">{title}</h1>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            {lede ? (
              <Reveal delay={0.08} y={12} duration={0.45}>
                <p className="lede max-w-md">{lede}</p>
              </Reveal>
            ) : null}
            {meta ? (
              <Reveal delay={0.12} y={10} duration={0.45}>
                <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-5">{meta}</dl>
              </Reveal>
            ) : null}
          </div>
        </div>

        {children}
      </div>
    </header>
  )
}

export function MetaItem({ label, value }) {
  return (
    <div>
      <dt className="eyebrow text-[0.66rem]">{label}</dt>
      <dd className="mt-1.5 font-body text-[0.875rem] text-paper">{value}</dd>
    </div>
  )
}
