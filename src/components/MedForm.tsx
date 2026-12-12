import { useState, type FormEvent } from 'react'
import type { MedDraft } from '../hooks/useMeds'
import { MED_ICONS, MED_TIMES, type MedTime } from '../utils/meds'
import { Glyph } from './IconBadge'
import IconPicker from './IconPicker'

interface Props {
  initial?: MedDraft
  submitLabel: string
  onSave: (draft: MedDraft) => void
  onCancel?: () => void
}

const INPUT = 'w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-600 dark:bg-slate-900'
const CHIP = 'inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm ring-1 transition-colors'

/** Add / edit one medication or supplement: name, optional dose or note, optional time of day, icon. */
export default function MedForm({ initial, submitLabel, onSave, onCancel }: Props) {
  const [name, setName] = useState(initial?.name ?? '')
  const [dose, setDose] = useState(initial?.dose ?? '')
  const [time, setTime] = useState<MedTime | undefined>(initial?.time)
  const [icon, setIcon] = useState(initial?.icon ?? 'pill')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    const draft: MedDraft = { name: name.trim(), icon, dose: dose.trim() || undefined, time }
    onSave(draft)
    if (!initial) {
      setName('')
      setDose('')
      setTime(undefined)
      setIcon('pill')
    }
  }

  return (
    <form onSubmit={submit} className="space-y-2 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200 dark:bg-slate-800/60 dark:ring-slate-700">
      <div className="flex items-end gap-2">
        <IconPicker value={icon} onChange={setIcon} choices={MED_ICONS} />
        <label className="flex min-w-0 flex-1 flex-col gap-0.5 text-xs text-slate-600 dark:text-slate-300">
          שם
          <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="למשל ויטמין D" className={INPUT} />
        </label>
      </div>
      <label className="flex flex-col gap-0.5 text-xs text-slate-600 dark:text-slate-300">
        מינון / הערה (לא חובה)
        <input value={dose} onChange={(e) => setDose(e.target.value)} placeholder='למשל 1000mg או "עם האוכל"' className={INPUT} />
      </label>
      <fieldset className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
        <legend className="mb-1">שעה ביום (לא חובה)</legend>
        {MED_TIMES.map(([k, label, icon]) => {
          const on = time === k
          return (
            <button
              key={k}
              type="button"
              aria-pressed={on}
              onClick={() => setTime(on ? undefined : k)}
              className={`${CHIP} ${on ? 'bg-emerald-600 text-white ring-emerald-600' : 'bg-white text-slate-700 ring-slate-300 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-600'}`}
            >
              <Glyph icon={icon} className="size-4" toned={!on} /> {label}
            </button>
          )
        })}
      </fieldset>
      <div className="flex gap-2 pt-1">
        <button type="submit" disabled={!name.trim()} className="rounded-lg bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-40">
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-lg px-3 py-1.5 text-sm text-slate-600 ring-1 ring-slate-300 dark:text-slate-300 dark:ring-slate-600">
            ביטול
          </button>
        )}
      </div>
    </form>
  )
}
