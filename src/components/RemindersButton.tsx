import { Bell } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { useReminders } from '../hooks/useReminders'
import RemindersPanel from './RemindersPanel'

type Props = ReturnType<typeof useReminders>

/** Header bell that opens the "תזכורות" modal. */
export default function RemindersButton(props: Props) {
  const [open, setOpen] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  useEffect(() => {
    if (!msg) return
    const id = window.setTimeout(() => setMsg(null), 2500)
    return () => window.clearTimeout(id)
  }, [msg])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex size-9 items-center justify-center rounded-lg text-slate-700 ring-1 ring-slate-300 hover:bg-emerald-50 hover:text-emerald-800 dark:text-slate-200 dark:ring-slate-600 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-200"
        title="תזכורות"
        aria-label="תזכורות"
      >
        <Bell className="size-4" />
      </button>
      {open && <RemindersPanel {...props} onClose={() => setOpen(false)} onSaved={() => setMsg('קובץ היומן נשמר')} />}
      {msg && (
        <div role="status" className="fixed inset-x-0 bottom-20 z-[60] mx-auto w-fit rounded-full bg-slate-800 px-4 py-2 text-sm text-white shadow-lg md:bottom-6 dark:bg-slate-700">
          {msg}
        </div>
      )}
    </>
  )
}
