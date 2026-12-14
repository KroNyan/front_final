import { useEffect, useState } from 'react'

// Works like useState, but the value is also saved in localStorage.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initialValue : JSON.parse(saved)
    } catch {
      // Broken JSON or storage is blocked: start with the initial value.
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage is full or blocked: the app still works, it just won't remember.
    }
  }, [key, value])

  return [value, setValue]
}
