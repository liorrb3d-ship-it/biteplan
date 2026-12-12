interface Props {
  label: string
  /** Planned total for the day. */
  current: number
  /** Eaten so far (meals marked "היה טעים"); drawn solid over the paler planned bar. */
  eaten?: number
  target: number
  barClass: string
  /** Paler fill for the planned part (when `eaten` is given). */
  plannedClass?: string
  /** Unit shown after the numbers, e.g. "גרם" or 'קק"ל'. */
  unit?: string
}

const pct = (v: number, t: number) => `${t > 0 ? Math.min(100, (v / t) * 100) : 0}%`

/** Live progress toward a daily target: eaten (solid) and planned (pale), with the amount still missing. */
export default function MacroProgress({ label, current, eaten, target, barClass, plannedClass = 'bg-slate-300 dark:bg-slate-600', unit = 'גרם' }: Props) {
  const base = eaten ?? current
  const missing = Math.max(0, Math.round((target - base) * 10) / 10)
  const done = target > 0 && missing === 0

  return (
    <div>
      <div className="mb-1 flex flex-wrap justify-between gap-x-2 text-sm">
        <span>
          <span className="font-semibold">{label}</span> <span className="text-slate-500 dark:text-slate-400">יעד יומי {target} {unit}</span>
        </span>
        <span className={done ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
          {done ? 'הגעת ליעד!' : `נותרו ${missing} ${unit}`}
        </span>
      </div>
      <div className="relative h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        {eaten !== undefined && <div className={`absolute inset-y-0 start-0 rounded-full transition-all ${plannedClass}`} style={{ width: pct(current, target) }} />}
        <div className={`absolute inset-y-0 start-0 rounded-full transition-all ${barClass}`} style={{ width: pct(base, target) }} />
      </div>
      {eaten !== undefined && (
        <p className="mt-1 flex flex-wrap gap-x-3 text-xs text-slate-600 tabular-nums dark:text-slate-300">
          <span>
            <b className="font-semibold">נאכל בפועל (היה טעים):</b> {eaten} / {target}
          </span>
          <span>
            <b className="font-semibold">מתוכנן:</b> {current} / {target}
          </span>
        </p>
      )}
    </div>
  )
}
