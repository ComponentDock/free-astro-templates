import { useEffect, useState } from 'react'

const DAY_MS = 86_400_000
const HOUR_MS = 3_600_000
const MINUTE_MS = 60_000
const SECOND_MS = 1_000

/* Rolling sale deadline: always ~2 days, 14 hours, 36 minutes, 48 seconds
   away (matching the reference demo's initial countdown of 02:14:36:48) so
   the countdown is always live on the deployed demo. Module-scope so the
   prerender and the browser-side hydration compute the same window from the
   same anchor (no hydration mismatch). */
const SALE_DEADLINE = Date.now() + 2 * DAY_MS + 14 * HOUR_MS + 36 * MINUTE_MS + 48 * SECOND_MS

interface CountdownProps {
  deadline?: number
}

export function Countdown({ deadline = SALE_DEADLINE }: CountdownProps) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const diff = Math.max(0, deadline - now)
  const days = Math.floor(diff / DAY_MS)
  const hours = Math.floor((diff % DAY_MS) / HOUR_MS)
  const minutes = Math.floor((diff % HOUR_MS) / MINUTE_MS)
  const seconds = Math.floor((diff % MINUTE_MS) / SECOND_MS)

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ]

  return (
    <div id="sale-countdown" className="mt-10 flex items-center justify-center gap-3 sm:gap-4">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex h-16 w-16 flex-col items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm"
        >
          <span className="font-display text-2xl font-bold tabular-nums text-white">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="text-xs font-medium text-white/80">{unit.label}</span>
        </div>
      ))}
    </div>
  )
}

export default Countdown
