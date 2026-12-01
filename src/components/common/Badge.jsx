import { cn } from '../../lib/utils'

const tones = {
  accent: 'bg-accent text-paper',
  outline: 'border border-line text-mist',
  muted: 'bg-ink-surface text-muted',
  paper: 'bg-paper text-ink',
}

export default function Badge({ children, tone = 'outline', dot = false, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[3px] px-2 py-1 font-body text-[0.6875rem] font-medium',
        tones[tone],
        className,
      )}
    >
      {dot ? (
        <span
          className={cn('h-1.5 w-1.5 rounded-full', tone === 'paper' ? 'bg-ink' : 'bg-accent-soft')}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </span>
  )
}
