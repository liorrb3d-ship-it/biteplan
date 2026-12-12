import { useId, useState } from 'react'
import { ICONS } from '../icons/registry'
import { iconKey } from '../icons/resolve'
import { ICON_CHOICES } from '../utils/icons'
import IconBadge from './IconBadge'

interface Props {
  value: string
  onChange: (icon: string) => void
  /** Icon keys to offer (defaults to the food set). */
  choices?: string[]
}

/** Icon field for edit forms: the current themed icon opens a grid of the app's matching icon set. */
export default function IconPicker({ value, onChange, choices = ICON_CHOICES }: Props) {
  const [open, setOpen] = useState(false)
  const labelId = useId()
  const current = iconKey(value)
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
        className="flex size-10 items-center justify-center rounded-xl ring-emerald-500 hover:ring-2"
      >
        <IconBadge icon={value} size="md" />
      </button>
      {open && (
        <div className="mt-1 w-full max-w-sm rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
          <div role="listbox" aria-label="אייקונים" className="grid grid-cols-7 gap-1 sm:grid-cols-9">
            {choices.map((icon) => (
              <button
                key={icon}
                type="button"
                role="option"
                aria-selected={icon === current}
                aria-label={ICONS[icon]?.label ?? icon}
                title={ICONS[icon]?.label}
                onClick={() => pick(icon)}
                className={`flex aspect-square items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 ${
                  icon === current ? 'bg-emerald-50 ring-2 ring-emerald-500 dark:bg-emerald-950/50' : ''
                }`}
              >
                <IconBadge icon={icon} size="md" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
