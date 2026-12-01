import { AlertCircle, RotateCcw } from 'lucide-react'
import Button from './Button'

export function Skeleton({ className = '' }) {
  return <div className={`animate-pulse rounded-card bg-[#151515] ${className}`} aria-hidden="true" />
}

export function ProductGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index}>
          <Skeleton className="aspect-[4/5] w-full" />
          <Skeleton className="mt-4 h-3 w-20" />
          <Skeleton className="mt-3 h-5 w-2/3" />
          <Skeleton className="mt-3 h-3 w-1/3" />
        </div>
      ))}
    </div>
  )
}

export function ArticleGridSkeleton({ count = 3 }) {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index}>
          <Skeleton className="aspect-[4/3] w-full" />
          <Skeleton className="mt-4 h-3 w-20" />
          <Skeleton className="mt-3 h-5 w-5/6" />
          <Skeleton className="mt-2 h-5 w-2/3" />
        </div>
      ))}
    </div>
  )
}

export function DetailSkeleton() {
  return (
    <div className="shell grid gap-10 py-20 lg:grid-cols-2">
      <Skeleton className="aspect-square w-full" />
      <div>
        <Skeleton className="h-3 w-24" />
        <Skeleton className="mt-6 h-12 w-3/4" />
        <Skeleton className="mt-6 h-4 w-full" />
        <Skeleton className="mt-3 h-4 w-5/6" />
        <Skeleton className="mt-10 h-11 w-40" />
      </div>
    </div>
  )
}

export function EmptyState({ title, text, action, icon = true }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-line bg-ink-raised px-6 py-16 text-center">
      {icon ? (
        <span className="mb-5 grid h-10 w-10 place-items-center rounded-full border border-line text-muted">
          <AlertCircle size={17} strokeWidth={1.6} />
        </span>
      ) : null}
      <h3 className="display-3">{title}</h3>
      {text ? <p className="mt-2.5 max-w-md font-body text-[0.9375rem] leading-relaxed text-mist">{text}</p> : null}
      {action ? <div className="mt-7">{action}</div> : null}
    </div>
  )
}

export function ErrorState({ title, text, onRetry, retryLabel = 'Try again' }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-line bg-ink-raised px-6 py-14 text-center">
      <span className="mb-4 text-accent-soft">
        <AlertCircle size={22} strokeWidth={1.6} />
      </span>
      <p className="text-[1.0625rem] text-paper">{title}</p>
      {text ? <p className="mt-2 max-w-sm font-body text-[0.875rem] text-mist">{text}</p> : null}
      {onRetry ? (
        <Button variant="outline" className="mt-6" onClick={onRetry} icon={false}>
          <span className="inline-flex items-center gap-2">
            <RotateCcw size={14} />
            {retryLabel}
          </span>
        </Button>
      ) : null}
    </div>
  )
}
