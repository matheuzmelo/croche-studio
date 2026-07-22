import { useCallback, useEffect, useState } from 'react'

/**
 * Persist a piece of state in localStorage.
 * Works like useState but survives reloads.
 *
 * @param {string} key storage key
 * @param {*} initialValue value (or lazy initializer) used when nothing is stored
 */
export function useLocalStorage(key, initialValue) {
  const readValue = useCallback(() => {
    if (typeof window === 'undefined') {
      return initialValue instanceof Function ? initialValue() : initialValue
    }
    try {
      const item = window.localStorage.getItem(key)
      if (item === null) {
        return initialValue instanceof Function ? initialValue() : initialValue
      }
      return JSON.parse(item)
    } catch (err) {
      console.warn(`useLocalStorage: could not read "${key}"`, err)
      return initialValue instanceof Function ? initialValue() : initialValue
    }
  }, [key, initialValue])

  const [storedValue, setStoredValue] = useState(readValue)

  const setValue = useCallback(
    (value) => {
      setStoredValue((prev) => {
        const next = value instanceof Function ? value(prev) : value
        try {
          window.localStorage.setItem(key, JSON.stringify(next))
        } catch (err) {
          console.warn(`useLocalStorage: could not write "${key}"`, err)
        }
        return next
      })
    },
    [key],
  )

  // Sync across tabs
  useEffect(() => {
    const handler = (e) => {
      if (e.key === key) {
        setStoredValue(readValue())
      }
    }
    window.addEventListener('storage', handler)
    return () => window.removeEventListener('storage', handler)
  }, [key, readValue])

  return [storedValue, setValue]
}
