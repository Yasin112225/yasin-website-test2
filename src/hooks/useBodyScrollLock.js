import { useEffect } from 'react'

/** Locks page scroll while a drawer or menu is open, compensating for scrollbar width. */
export default function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const { body, documentElement } = document
    const previousOverflow = body.style.overflow
    const previousPadding = body.style.paddingInlineEnd
    const scrollbar = window.innerWidth - documentElement.clientWidth

    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingInlineEnd = `${scrollbar}px`

    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingInlineEnd = previousPadding
    }
  }, [locked])
}
