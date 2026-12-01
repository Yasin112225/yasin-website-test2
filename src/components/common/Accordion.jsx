import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { cn } from '../../lib/utils'

/** Accessible disclosure list. Height transition, one panel at a time. */
export default function Accordion({ items, defaultOpen = 0, allowMultiple = false, className }) {
  const [open, setOpen] = useState(defaultOpen == null ? [] : [defaultOpen])
  const baseId = useId()
  const reduce = useReducedMotion()

  const toggle = (index) => {
    setOpen((current) => {
      if (current.includes(index)) return current.filter((value) => value !== index)
      return allowMultiple ? [...current, index] : [index]
    })
  }

  return (
    <div className={cn('border-t border-line', className)}>
      {items.map((item, index) => {
        const isOpen = open.includes(index)
        const buttonId = `${baseId}-trigger-${index}`
        const panelId = `${baseId}-panel-${index}`

        return (
          <div key={item.id ?? item.question ?? index} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-start justify-between gap-6 py-5 text-start transition-colors duration-200 hover:text-paper"
              >
                <span className="text-[1rem] font-medium leading-snug text-paper sm:text-[1.0625rem]">
                  {item.question}
                </span>
                <span
                  className={cn(
                    'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-control border transition-colors duration-200',
                    isOpen ? 'border-accent bg-accent text-paper' : 'border-line text-mist',
                  )}
                  aria-hidden="true"
                >
                  <Plus size={14} strokeWidth={1.8} className={isOpen ? 'rotate-45' : ''} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.22, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 font-body text-[0.9375rem] leading-[1.8] text-mist">{item.answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
