import { GlassWater } from 'lucide-react'
import { useEffect } from 'react'

/** Short confirmation note above the tab bar; clears itself after a few seconds. */
export default function Toast({ text, onDone }: { text: string; onDone: () => void }) {
  useEffect(() => {
    const id = window.setTimeout(onDone, 3200)
    return () => window.clearTimeout(id)
  }, [text, onDone])
  return (
    <div role="status" className="fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-[60] mx-auto flex w-fit max-w-[90vw] items-center gap-2 rounded-full bg-slate-800 px-4 py-2 text-sm text-white shadow-lg dark:bg-slate-700">
      <GlassWater className="size-4 text-sky-300" strokeWidth={1.75} aria-hidden />
      {text}
    </div>
  )
}
