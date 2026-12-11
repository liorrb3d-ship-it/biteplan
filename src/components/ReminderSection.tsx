import type { ReactNode } from 'react'

interface Props {
  title: string
  on: boolean
  onToggle: (on: boolean) => void
  children: ReactNode
}

/** One reminder kind: a title with an on/off switch, then its times (dimmed when off). */
export default function ReminderSection({ title, on, onToggle, children }: Props) {
  return (
    <section className="space-y-2 rounded-xl p-3 ring-1 ring-slate-200 dark:ring-slate-700">
      <label className="flex cursor-pointer items-center justify-between gap-2">
        <h3 className="font-semibold">{title}</h3>
        <input type="checkbox" checked={on} onChange={(e) => onToggle(e.target.checked)} className="size-5 accent-emerald-600" />
      </label>
      <div className={on ? '' : 'pointer-events-none opacity-40'} aria-disabled={!on}>
        {children}
      </div>
    </section>
  )
}
