import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../lib/utils'

const variants = {
  primary: 'btn-primary',
  solid: 'btn-solid',
  outline: 'btn-outline',
  ghost: 'btn-ghost',
}

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  icon = true,
  className,
  disabled = false,
  type = 'button',
  onClick,
  ...rest
}) {
  const classes = cn('btn', variants[variant], disabled && 'btn-disabled', className)

  const inner = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className="inline-flex rtl:-scale-x-100" aria-hidden="true">
          <ArrowRight size={15} strokeWidth={1.75} data-nudge />
        </span>
      ) : null}
    </>
  )

  if (to && !disabled) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {inner}
      </Link>
    )
  }

  if (href && !disabled) {
    const external = href.startsWith('http')
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        {...rest}
      >
        {inner}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick} {...rest}>
      {inner}
    </button>
  )
}
