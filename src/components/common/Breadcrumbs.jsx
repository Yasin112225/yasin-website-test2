import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumbs({ items = [], className = '' }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-body text-[0.8125rem] text-muted">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <Fragment key={`${item.label}-${index}`}>
              <li>
                {last || !item.to ? (
                  <span aria-current={last ? 'page' : undefined} className={last ? 'text-mist' : undefined}>
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.to} className="transition-colors duration-200 hover:text-paper">
                    {item.label}
                  </Link>
                )}
              </li>
              {!last ? (
                <li aria-hidden="true" className="text-[#3d3d3d]">
                  <ChevronRight size={12} className="rtl:-scale-x-100" />
                </li>
              ) : null}
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
