import { Minus, Plus } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'

export default function QuantityStepper({ value, onChange, min = 1, max = 10, size = 'md', label }) {
  const { t, lang } = useLang()
  const compact = size === 'sm'
  const formatted = new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(value)
  const box = compact ? 'h-8 w-8' : 'h-10 w-10'

  return (
    <div
      className={`inline-flex items-center rounded-control border border-line ${compact ? 'h-8' : 'h-10'}`}
      role="group"
      aria-label={label ?? t('label.quantity')}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`${t('label.quantity')} −`}
        className={`${box} grid place-items-center text-mist transition-colors duration-200 hover:text-paper disabled:cursor-not-allowed disabled:text-[#3a3a3a]`}
      >
        <Minus size={compact ? 12 : 14} />
      </button>
      <span
        className={`grid place-items-center tabular-nums text-paper ${compact ? 'w-8 text-xs' : 'w-9 text-sm'}`}
        aria-live="polite"
      >
        {formatted}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`${t('label.quantity')} +`}
        className={`${box} grid place-items-center text-mist transition-colors duration-200 hover:text-paper disabled:cursor-not-allowed disabled:text-[#3a3a3a]`}
      >
        <Plus size={compact ? 12 : 14} />
      </button>
    </div>
  )
}
