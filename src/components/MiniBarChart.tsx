import { useState } from 'react'
import { formatDay } from '../utils/dates'
import { shortDate } from '../utils/history'
import { average, BAR_FILL, fmt1, type CounterDef } from '../utils/trackers'
import IconBadge from './IconBadge'

interface Props {
  title: string
  icon: string
  unit: string
  color: CounterDef<string>['color']
  dates: string[]
  values: number[]
  goal?: number
  /** Daily ceiling (e.g. smoking): dashed line, bars above it turn red, caption counts days within it. */
  limit?: number
  /** Extra text after a day's value (e.g. volume). */
  extra?: (value: number) => string
  /** Optional per-day totals (e.g. items scheduled): drawn as a pale bar behind each value, read as "value/total". */
  totals?: number[]
  /** Average over days with a value only (days with nothing logged are left out). */
  skipEmpty?: boolean
}

const W = 320
const H = 112
const TOP = 8
const BOTTOM = 18
const PLOT = H - TOP - BOTTOM

/**
 * One series as daily bars (small multiples keep one scale per chart). RTL: the newest day is on the left.
 * Tap a day to read its value; an optional dashed line marks the daily goal. A hidden table is the text alternative.
 */
export default function MiniBarChart({ title, icon, unit, color, dates, values, goal, limit, extra, totals, skipEmpty }: Props) {
  const n = dates.length
  const [picked, setPicked] = useState<number | null>(null)
  const sel = picked !== null && picked < n ? picked : n - 1
  const max = Math.max(1, goal ?? 0, limit ?? 0, ...values, ...(totals ?? [])) * 1.1
  const step = W / Math.max(n, 1)
  const gap = n > 40 ? 0.5 : 2
  const barW = Math.max(1, step - gap)
  const x = (i: number) => W - (i + 1) * step + gap / 2
  const y = (v: number) => TOP + PLOT - (v / max) * PLOT
  const avg = average(skipEmpty ? values.filter((v) => v > 0) : values)
  const daysMet = goal ? values.filter((v) => v >= goal).length : 0
  const daysWithin = limit !== undefined ? values.filter((v) => v <= limit).length : 0
  const line = goal || limit
  const sumT = totals?.reduce((a, b) => a + b, 0) ?? 0
  const sumV = values.reduce((a, b) => a + b, 0)
  const fullDays = totals ? totals.filter((t, i) => t > 0 && values[i] >= t).length : 0
  const tracked = totals ? totals.filter((t) => t > 0).length : 0
  const read = (i: number) => (totals ? `${values[i] ?? 0}/${totals[i] ?? 0}` : `${fmt1(values[i] ?? 0)}`) + (extra && !totals ? ` ${unit} • ${extra(values[i] ?? 0)}` : '')

  return (
    <figure className="rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm">
        <span className="font-semibold">
          <span className="inline-flex items-center gap-1.5"><IconBadge icon={icon} size="xs" /> {title}</span>
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {totals
            ? `${sumT ? Math.round((sumV / sumT) * 100) : 0}% נלקחו · ימים מלאים ${fullDays}/${tracked}`
            : `ממוצע ${fmt1(avg)} · שיא ${fmt1(Math.max(0, ...values))}`}
          {goal ? ` · יעד ${goal} · הושג ב-${daysMet}/${n} ימים` : ''}
          {limit !== undefined ? ` · מגבלה ${fmt1(limit)} · בתוך המגבלה ${daysWithin}/${n} ימים` : ''}
        </span>
      </figcaption>
      <p className="mt-1 text-sm" aria-live="polite">
        <span className="text-slate-500 dark:text-slate-400">{formatDay(dates[sel])}: </span>
        <span className="font-semibold tabular-nums">
          {read(sel)}{extra ? '' : ` ${unit}`}
        </span>
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} direction="ltr" className="mt-1 h-auto w-full touch-manipulation" role="img" aria-label={`${title}, ${n} ימים`}>
        <line x1={0} x2={W} y1={TOP + PLOT} y2={TOP + PLOT} className="stroke-slate-200 dark:stroke-slate-700" strokeWidth={1} />
        {values.map((v, i) => {
          const h = Math.max(v > 0 ? 2 : 0, TOP + PLOT - y(v))
          return (
            <g key={dates[i]} onClick={() => setPicked(i)} className="cursor-pointer">
              <rect x={x(i) - gap / 2} y={0} width={step} height={H} className="fill-transparent" />
              {i === sel && <rect x={x(i) - gap / 2} y={TOP} width={step} height={PLOT} className="fill-slate-100 dark:fill-slate-800" />}
              {totals?.[i] ? (
                <rect x={x(i)} y={y(totals[i])} width={barW} height={TOP + PLOT - y(totals[i])} rx={Math.min(4, barW / 2)} className="fill-slate-200 dark:fill-slate-700" />
              ) : null}
              <rect x={x(i)} y={TOP + PLOT - h} width={barW} height={h} rx={Math.min(4, barW / 2)} className={limit !== undefined && v > limit ? 'fill-rose-500' : BAR_FILL[color]} />
              <title>{`${formatDay(dates[i])}: ${read(i)}${extra ? '' : ` ${unit}`}`}</title>
            </g>
          )
        })}
        {line !== undefined && (line > 0 || limit !== undefined) ? (
          <line x1={0} x2={W} y1={y(line)} y2={y(line)} strokeDasharray="4 3" strokeWidth={1.5} className="pointer-events-none stroke-slate-500 dark:stroke-slate-300" />
        ) : null}
        {goal ? (
          <text x={W - 2} y={Math.max(9, y(goal) - 3)} textAnchor="end" fontSize={9} fontWeight={600} className="pointer-events-none fill-slate-600 dark:fill-slate-300">
            {`יעד ${goal}`}
          </text>
        ) : null}
        <text x={W - 2} y={H - 4} textAnchor="end" fontSize={10} className="fill-slate-500 dark:fill-slate-400">
          {shortDate(dates[0])}
        </text>
        <text x={2} y={H - 4} textAnchor="start" fontSize={10} className="fill-slate-500 dark:fill-slate-400">
          {shortDate(dates[n - 1])}
        </text>
      </svg>
      <table className="sr-only">
        <caption>{title}</caption>
        <tbody>
          {dates.map((d, i) => (
            <tr key={d}>
              <th scope="row">{formatDay(d)}</th>
              <td>{`${read(i)}${extra ? '' : ` ${unit}`}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
