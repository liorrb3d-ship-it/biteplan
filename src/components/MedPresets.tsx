import { Plus } from 'lucide-react'
import type { MedDraft } from '../hooks/useMeds'
import { MED_PRESETS } from '../utils/meds'
import { Glyph } from './IconBadge'

interface Props {
  /** Names already on the list; their chips are hidden. */
  names: string[]
  onAdd: (draft: MedDraft) => void
}

/** One-tap preset supplements ("קריאטין", "מגנזיום"). Added items stay editable and deletable. */
export default function MedPresets({ names, onAdd }: Props) {
  const taken = new Set(names.map((n) => n.trim()))
  const left = MED_PRESETS.filter((p) => !taken.has(p.name))
  if (!left.length) return null
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
      <span>הוספה מהירה:</span>
      {left.map((p) => (
        <button
          key={p.name}
          type="button"
          onClick={() => onAdd({ name: p.name, dose: p.dose, icon: p.icon })}
          aria-label={`הוספת ${p.name} (${p.dose})`}
          className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-sm text-emerald-800 ring-1 ring-emerald-200 transition-colors hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-200 dark:ring-emerald-800 dark:hover:bg-emerald-900/60"
        >
          <Plus className="size-3.5" aria-hidden />
          <Glyph icon={p.icon} className="size-4" /> {p.name}
          <span className="text-xs text-emerald-700/80 dark:text-emerald-300/80">· {p.dose}</span>
        </button>
      ))}
    </div>
  )
}
