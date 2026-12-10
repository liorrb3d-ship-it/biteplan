import { Share2 } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { shareText } from '../utils/share'

interface Props {
  /** Builds the text when pressed, so it is always current. */
  getText: () => string
  title: string
  label?: ReactNode
  className?: string
}

const TOASTS = { copied: 'הועתק ללוח', failed: 'לא הצלחנו להעתיק' } as const

/** "שתף תפריט" button: Web Share on phones, clipboard + a short toast elsewhere. */
export default function ShareButton({ getText, title, label, className = '' }: Props) {
  const [toast, setToast] = useState<keyof typeof TOASTS | null>(null)

  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(null), 2000)
    return () => window.clearTimeout(id)
  }, [toast])

  const onClick = async () => {
    const result = await shareText('התפריט שלי', getText())
    if (result === 'copied' || result === 'failed') setToast(result)
  }

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        title={title}
        aria-label={label ? undefined : title}
        className={`flex min-h-9 items-center gap-1 rounded-lg px-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-700 dark:hover:text-emerald-400 ${className}`}
      >
        <Share2 className="size-4" aria-hidden />
        {label}
      </button>
      {toast && (
        <div
          role="status"
          className="fixed inset-x-0 bottom-20 z-50 mx-auto w-fit rounded-full bg-slate-800 dark:bg-slate-700 px-4 py-2 text-sm text-white shadow-lg md:bottom-6"
        >
          {TOASTS[toast]}
        </div>
      )}
    </>
  )
}
