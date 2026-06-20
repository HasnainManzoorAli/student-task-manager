import { useState, useEffect } from 'react'

/**
 * Syncs a piece of state with localStorage so data survives page reloads.
 * Falls back to initialValue if nothing is stored yet, or if stored
 * data is corrupted / unavailable (e.g. private browsing mode).
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Error writing localStorage key "${key}":`, error)
    }
  }, [key, value])

  return [value, setValue]
}
