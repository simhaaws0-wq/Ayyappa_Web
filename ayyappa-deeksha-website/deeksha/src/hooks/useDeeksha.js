import { useEffect, useState } from 'react'
import useStorage from './useStorage.js'
import { DEFAULT_START, TOTAL_DAYS } from '../data/journey.js'

export const parseDate = (s) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const dateKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
export const formatDate = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

// Compares calendar dates only, so time of day never shifts the count
const daysBetween = (a, b) =>
  Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000)

export function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(id)
  }, [])
  return now
}

export default function useDeeksha() {
  const [startDate, setStartDate] = useStorage('deeksha.start', DEFAULT_START)
  const now = useNow()
  const start = parseDate(startDate)
  const elapsed = daysBetween(start, now)
  const notStarted = elapsed < 0
  const finished = elapsed >= TOTAL_DAYS
  const currentDay = notStarted ? 0 : Math.min(TOTAL_DAYS, elapsed + 1)
  const completed = notStarted ? 0 : Math.min(TOTAL_DAYS, elapsed)
  const remaining = TOTAL_DAYS - currentDay
  const percent = Math.round((completed / TOTAL_DAYS) * 100)
  return { startDate, setStartDate, start, now, notStarted, finished, currentDay, completed, remaining, percent }
}
