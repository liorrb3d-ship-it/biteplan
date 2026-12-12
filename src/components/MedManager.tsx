import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { MedDraft } from '../hooks/useMeds'
import { MED_TIME_LABEL, type MedItem } from '../utils/meds'
import MedForm from './MedForm'
import MedPresets from './MedPresets'
import IconBadge from './IconBadge'

interface Props {
  /** Items still on the list (not deleted). */
  items: MedItem[]
  onAdd: (draft: MedDraft) => void
  onUpdate: (id: string, draft: MedDraft) => void
  onRemove: (id: string) => void
}

const ICON_BTN = 'flex size-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'

/** "ניהול הרשימה": add, edit and delete items. Deleting keeps past days in history. */
export default function MedManager({ items, onAdd, onUpdate, onRemove }: Props) {
  const [editing, setEditing] = useState<string | null>(null)
  const [confirming, setConfirming] = useState<string | null>(null)

  return (
    <section aria-label="ניהול תרופות ותוספים" className="space-y-2 rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <h3 className="font-semibold">ניהול הרשימה</h3>
      {items.length > 0 && (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {items.map((m) =>
            editing === m.id ? (
              <li key={m.id} className="py-2">
                <MedForm
                  initial={m}
                  submitLabel="שמירה"
                  onSave={(d) => {
                    onUpdate(m.id, d)
                    setEditing(null)
                  }}
                  onCancel={() => setEditing(null)}
                />
              </li>
            ) : (
              <li key={m.id} className="flex items-center gap-2 py-2">
                <IconBadge icon={m.icon} size="md" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{m.name}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{[m.dose, m.time && MED_TIME_LABEL[m.time]].filter(Boolean).join(' · ') || '—'}</span>
                </span>
                {confirming === m.id ? (
                  <span className="flex items-center gap-1 text-sm">
                    <button
                      type="button"
                      onClick={() => {
                        onRemove(m.id)
                        setConfirming(null)
                      }}
                      className="rounded-lg bg-red-600 px-2.5 py-1 font-medium text-white"
                    >
                      מחיקה
                    </button>
                    <button type="button" onClick={() => setConfirming(null)} className="rounded-lg px-2 py-1 ring-1 ring-slate-300 dark:ring-slate-600">
                      ביטול
                    </button>
                  </span>
                ) : (
                  <>
                    <button type="button" onClick={() => setEditing(m.id)} className={ICON_BTN} aria-label={`עריכת ${m.name}`}>
                      <Pencil className="size-4" />
                    </button>
                    <button type="button" onClick={() => setConfirming(m.id)} className={ICON_BTN} aria-label={`מחיקת ${m.name}`}>
                      <Trash2 className="size-4" />
                    </button>
                  </>
                )}
              </li>
            ),
          )}
        </ul>
      )}
      <p className="text-xs text-slate-500 dark:text-slate-400">מחיקה מסירה מהרשימה מהיום והלאה. ימים קודמים נשמרים בהיסטוריה.</p>
      <MedPresets names={items.map((m) => m.name)} onAdd={onAdd} />
      <MedForm submitLabel="הוספה" onSave={onAdd} />
    </section>
  )
}
