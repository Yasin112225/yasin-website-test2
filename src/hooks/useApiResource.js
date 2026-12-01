import { useEffect, useState } from 'react'

/**
 * Runs an async loader with cancellation plus loading / error / empty support.
 * `loader` receives an AbortSignal and should return data (or null for 404).
 */
export default function useApiResource(loader, dependencies = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    setState((previous) => ({ ...previous, loading: true, error: null }))

    Promise.resolve()
      .then(() => loader(controller.signal))
      .then((data) => {
        if (!active) return
        setState({ data, loading: false, error: null })
      })
      .catch((error) => {
        if (!active || error?.name === 'AbortError') return
        setState({ data: null, loading: false, error })
      })

    return () => {
      active = false
      controller.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies)

  return state
}
