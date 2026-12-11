import { shortDate } from '../utils/history'

interface Props {
  /** Oldest first. */
  dates: string[]
  /** null = no entry that day. */
  values: (number | null)[]
  min: number
  max: number
  /** Tailwind stroke / fill classes for the series. */
  stroke: string
  fill: string
  picked: number
  onPick: (i: number) => void
  label: string
  height?: number
  /** Gridline values, labelled on the right edge. */
  ticks?: number[]
  /** Show first/last date under the plot. */
  showDates?: boolean
}

const W = 320
const LEFT = 6
const RIGHT = 30

/**
 * One series as a 2px line through the days that have a value (gaps are bridged), with a dot per entry.
 * RTL like the bar charts: the newest day is on the left. Tap or hover a day to pick it (crosshair).
 */
export default function LineChart({ dates, values, min, max, stroke, fill, picked, onPick, label, height = 120, ticks = [], showDates = true }: Props) {
  const n = dates.length
  const top = 8
  const bottom = showDates ? 18 : 6
  const plot = height - top - bottom
  const step = (W - LEFT - RIGHT) / Math.max(n - 1, 1)
  const x = (i: number) => W - RIGHT - i * step
  const y = (v: number) => top + plot - ((v - min) / (max - min || 1)) * plot
  const pts = values.flatMap((v, i) => (v === null ? [] : [[x(i), y(v)] as const]))
  const d = pts.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`).join('')
  const dot = n > 45 ? 2 : 4

  return (
    <svg viewBox={`0 0 ${W} ${height}`} direction="ltr" className="h-auto w-full touch-manipulation" role="img" aria-label={label}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={LEFT} x2={W - RIGHT} y1={y(t)} y2={y(t)} strokeWidth={1} className="stroke-slate-200 dark:stroke-slate-700" />
          <text x={W - 2} y={y(t) + 3.5} textAnchor="end" fontSize={10} className="fill-slate-500 dark:fill-slate-400">
            {t}
          </text>
        </g>
      ))}
      {picked >= 0 && picked < n && <line x1={x(picked)} x2={x(picked)} y1={top} y2={top + plot} strokeWidth={1} className="stroke-slate-400 dark:stroke-slate-500" />}
      {d && <path d={d} fill="none" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" className={stroke} />}
      {values.map((v, i) =>
        v === null ? null : (
          <circle key={dates[i]} cx={x(i)} cy={y(v)} r={i === picked ? dot + 1.5 : dot} strokeWidth={2} className={`${fill} stroke-white dark:stroke-slate-900`} />
        ),
      )}
      {dates.map((dt, i) => (
        <rect key={dt} x={x(i) - step / 2} y={0} width={Math.max(step, 4)} height={height} className="cursor-pointer fill-transparent" onClick={() => onPick(i)} onMouseEnter={() => onPick(i)} />
      ))}
      {showDates && n > 0 && (
        <>
          <text x={W - RIGHT} y={height - 4} textAnchor="end" fontSize={10} className="fill-slate-500 dark:fill-slate-400">
            {shortDate(dates[0])}
          </text>
          <text x={LEFT} y={height - 4} textAnchor="start" fontSize={10} className="fill-slate-500 dark:fill-slate-400">
            {shortDate(dates[n - 1])}
          </text>
        </>
      )}
    </svg>
  )
}
