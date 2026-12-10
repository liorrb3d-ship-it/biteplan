import { Download, Upload } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { applyBackup, downloadBackup, parseBackup } from '../utils/backup'

const BTN =
  'flex min-h-9 items-center gap-1 rounded-lg px-2 text-sm font-medium text-slate-700 dark:text-slate-200 ring-1 ring-slate-300 dark:ring-slate-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-800 dark:hover:text-emerald-200'

type Pending = { data: Record<string, unknown>; exportedAt?: string }

/** Header buttons: "ייצוא גיבוי" downloads a .json file, "ייבוא גיבוי" restores one (file picker works on phones). */
export default function BackupControls() {
  const fileRef = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<Pending | null>(null)
  const [msg, setMsg] = useState<string | null>(null)

  useEffect(() => {
    if (!msg) return
    const id = window.setTimeout(() => setMsg(null), 2500)
    return () => window.clearTimeout(id)
  }, [msg])

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = '' // allow picking the same file again
    if (!file) return
    const parsed = parseBackup(await file.text())
    if (parsed) setPending(parsed)
    else setMsg('הקובץ אינו גיבוי של BitePlan')
  }

  const confirm = () => {
    if (!pending) return
    applyBackup(pending.data)
    setPending(null)
    setMsg('הגיבוי שוחזר')
  }

  const when = pending?.exportedAt ? new Date(pending.exportedAt).toLocaleDateString('he-IL') : null

  return (
    <div className="flex items-center gap-1.5">
      <button type="button" onClick={() => { downloadBackup(); setMsg('קובץ הגיבוי נשמר') }} className={BTN} title="ייצוא גיבוי לקובץ JSON">
        <Download className="size-4" aria-hidden /> ייצוא<span className="hidden sm:inline"> גיבוי</span>
      </button>
      <button type="button" onClick={() => fileRef.current?.click()} className={BTN} title="ייבוא גיבוי מקובץ JSON">
        <Upload className="size-4" aria-hidden /> ייבוא<span className="hidden sm:inline"> גיבוי</span>
      </button>
      <input ref={fileRef} type="file" accept=".json,application/json,text/plain" onChange={onFile} className="hidden" />
      {pending && (
        <div role="dialog" aria-label="ייבוא גיבוי" className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 dark:bg-black/60 p-4">
          <div className="w-full max-w-sm space-y-3 rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-xl">
            <h2 className="text-lg font-bold">ייבוא גיבוי</h2>
            <p className="text-sm text-slate-700 dark:text-slate-200">
              {when ? `גיבוי מ-${when}. ` : ''}המתכונים, המצרכים, היעדים ותוכניות הארוחות במכשיר הזה יוחלפו בנתוני הגיבוי.
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={confirm} className="min-h-10 flex-1 rounded-lg bg-emerald-700 font-medium text-white hover:bg-emerald-800">
                ייבא
              </button>
              <button type="button" onClick={() => setPending(null)} className="min-h-10 flex-1 rounded-lg ring-1 ring-slate-300 dark:ring-slate-600 hover:bg-slate-50 dark:hover:bg-slate-950">
                ביטול
              </button>
            </div>
          </div>
        </div>
      )}
      {msg && (
        <div role="status" className="fixed inset-x-0 bottom-20 z-50 mx-auto w-fit rounded-full bg-slate-800 dark:bg-slate-700 px-4 py-2 text-sm text-white shadow-lg md:bottom-6">
          {msg}
        </div>
      )}
    </div>
  )
}
