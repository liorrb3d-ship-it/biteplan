import { Annoyed, Frown, Laugh, Meh, Smile } from 'lucide-react'

const FACES = [Frown, Annoyed, Meh, Smile, Laugh]
const TONES = [
  'text-rose-500 dark:text-rose-400',
  'text-orange-500 dark:text-orange-400',
  'text-amber-500 dark:text-amber-400',
  'text-lime-600 dark:text-lime-400',
  'text-emerald-600 dark:text-emerald-400',
]

/** Themed face for a 1–5 rating (replaces the old emoji faces). */
export default function ScaleFace({ value, className = 'size-5' }: { value: number; className?: string }) {
  const i = Math.min(5, Math.max(1, Math.round(value))) - 1
  const Face = FACES[i]
  return <Face aria-hidden className={`inline-block shrink-0 align-[-0.2em] ${TONES[i]} ${className}`} strokeWidth={1.75} fill="currentColor" fillOpacity={0.14} />
}
