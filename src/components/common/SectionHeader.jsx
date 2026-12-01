import Reveal from '../../animations/Reveal'
import { cn } from '../../lib/utils'

/**
 * Section masthead: small label, heading, optional lede and one action.
 * Single focal point — the heading — with everything else subordinate.
 */
export default function SectionHeader({ eyebrow, title, lede, action, className, titleClassName }) {
  return (
    <div className={cn('border-t border-line pt-8', className)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}

      <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <Reveal className="lg:col-span-7" y={12}>
          <h2 className={cn('display-2 max-w-[24ch]', titleClassName)}>{title}</h2>
        </Reveal>

        {lede || action ? (
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.06} y={12}>
            {lede ? <p className="lede max-w-md">{lede}</p> : null}
            {action ? <div className="mt-6">{action}</div> : null}
          </Reveal>
        ) : null}
      </div>
    </div>
  )
}
