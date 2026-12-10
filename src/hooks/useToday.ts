import { useEffect, useState } from 'react'
import { todayISO } from '../utils/dates'

/** Today's ISO date; re-checks every 30 s and when the app returns to the foreground, so midnight rolls over. */
export function useToday() {
  const [today, setToday] = useState(todayISO)

  useEffect(() => {
    const check = () => setToday(todayISO())
    const id = window.setInterval(check, 30_000)
    document.addEventListener('visibilitychange', check)
    window.addEventListener('focus', check)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', check)
      window.removeEventListener('focus', check)
    }
  }, [])

  return today
}
