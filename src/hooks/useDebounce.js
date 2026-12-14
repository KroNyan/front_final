import { useEffect, useState } from 'react'

// Returns the value only after it has not changed for `delay` milliseconds.
export function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    // A new value cancels the previous timer.
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
