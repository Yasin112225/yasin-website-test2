import { motion, useReducedMotion } from 'framer-motion'
import { useLocation } from 'react-router-dom'

/** Short cross-fade between routes; never delays content. */
export default function PageTransition({ children }) {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()

  return (
    <motion.div
      key={pathname}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
