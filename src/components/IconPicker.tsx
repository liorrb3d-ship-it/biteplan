import { useId, useState } from 'react'
import { ICON_CHOICES, firstGlyph } from '../utils/icons'

interface Props {
  value: string
  onChange: (icon: string) => void
  /** Emoji grid to offer (defaults to the food set). */
  choices?: string[]
}

/** Icon field for edit forms: current icon button opens a curated emoji grid plus a custom emoji input. */
export default function IconPicker({ value, onChange, choices = ICON_CHOICES }: Props) {
  const [open, setOpen] = useState(false)
  const [custom, setCustom] = useState('')
  const labelId = useId()
  const pick = (icon: string) => {
    onChange(icon)
    setOpen(false)
  }
  return (
    <div className="flex flex-col gap-0.5 text-xs text-slate-600 dark:text-slate-300">
      <span id={labelId}>אייקון</span>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-labelledby={labelId}
        title="בחירת אייקון"
        className="flex size-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-xl dark:border-slate-600 dark:bg-slate-900"
      >
        {value}
      </button>
      {open && (
        <div className="mt-1 w-full max-w-sm rounded-xl bg-white p-2 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
          <div role="listbox" aria-label="אייקונים" className="grid grid-cols-8 gap-1 sm:grid-cols-10">
            {choices.map((icon) => (
              <button
                key={icon}
                type="button"
                role="option"
                aria-selected={icon === value}
                onClick={() => pick(icon)}
                className={`flex aspect-square items-center justify-center rounded-lg text-xl hover:bg-slate-100 dark:hover:bg-slate-800 ${
                  icon === value ? 'bg-emerald-100 ring-1 ring-emerald-500 dark:bg-emerald-900/50' : ''
                }`}
              >
                {icon}
              </button>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <input
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder="אימוג'י אחר"
              aria-label="אימוג'י מותאם"
              className="h-9 w-28 rounded-lg border border-slate-300 bg-white px-2 text-center text-lg dark:border-slate-600 dark:bg-slate-800"
            />
            <button
              type="button"
              disabled={!firstGlyph(custom)}
              onClick={() => pick(firstGlyph(custom))}
              className="h-9 rounded-lg bg-emerald-600 px-3 text-sm font-medium text-white disabled:opacity-40"
            >
              השתמש
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
