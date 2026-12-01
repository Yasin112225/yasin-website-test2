import { motion, useReducedMotion } from 'framer-motion'

/**
 * Restrained scroll reveal: a short opacity/translate fade, once per element.
 * Collapses to a plain wrapper under prefers-reduced-motion.
 */
export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 14,
  duration = 0.45,
  once = true,
  amount = 0.2,
  className,
  ...rest
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  const MotionTag = motion[as] ?? motion.div

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

export function RevealGroup({ children, className, stagger = 0.05, delayChildren = 0.03, ...rest }) {
  const reduce = useReducedMotion()
  if (reduce) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    )
  }
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ visible: { transition: { staggerChildren: stagger, delayChildren } } }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({ children, className, y = 12, ...rest }) {
  const reduce = useReducedMotion()
  if (reduce) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    )
  }
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
