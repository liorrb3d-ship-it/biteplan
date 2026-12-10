interface Props {
  label: string
  current: number
  target: number
  barClass: string
  /** Unit shown after the numbers, e.g. "גרם" or 'קק"ל'. */
  unit?: string
}

/** Live progress bar toward a daily target, with the amount remaining. */
export default function MacroProgress({ label, current, target, barClass, unit = 'גרם' }: Props) {
  const pct = target > 0 ? Math.min(100, (current / target) * 100) : 0
  const missing = Math.max(0, Math.round((target - current) * 10) / 10)
  const done = target > 0 && missing === 0

  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span>
          <span className="font-semibold">{label}</span> {current} / {target} {unit}
        </span>
        <span className={done ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
          {done ? 'הגעת ליעד!' : `נותרו ${missing} ${unit}`}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div className={`h-full rounded-full transition-all ${barClass}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
