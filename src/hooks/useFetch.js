import { useCallback, useEffect, useState } from 'react'

// `fetcher(signal)` must be stable (wrap it in useCallback).
export function useFetch(fetcher) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ fetcher: null, attempt: 0, data: null, error: null })

  useEffect(() => {
    const controller = new AbortController()
    const save = (data, error) => {
      if (!controller.signal.aborted) {
        setResult({ fetcher, attempt, data, error })
      }
    }

    fetcher(controller.signal).then(
      (data) => save(data, null),
      (error) => save(null, error),
    )

    // Cancel the old request when the input changes or the page is closed.
    return () => controller.abort()
  }, [fetcher, attempt])

  const reload = useCallback(() => setAttempt((value) => value + 1), [])

  // Until the result matches the current request, we are still loading.
  const loading = result.fetcher !== fetcher || result.attempt !== attempt

  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
    reload,
  }
}
