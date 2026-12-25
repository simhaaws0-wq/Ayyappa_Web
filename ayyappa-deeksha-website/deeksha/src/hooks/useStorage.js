import { useCallback, useEffect, useState } from 'react'

export default function useStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initial : JSON.parse(saved)
    } catch {
      return initial
    }
  })
  const [error, setError] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      setError(false)
    } catch {
      setError(true)
    }
  }, [key, value])

  return [value, useCallback(setValue, []), error]
}
