/** Accent tones for icon badges. Every class is spelled out so Tailwind keeps it. */
export type Tone = 'emerald' | 'lime' | 'amber' | 'orange' | 'rose' | 'sky' | 'teal' | 'violet' | 'slate'

/** Soft tinted badge (background + subtle border) and the glyph color, light and dark. */
export const TONE_BADGE: Record<Tone, string> = {
  emerald: 'bg-emerald-50 border-emerald-200/80 text-emerald-600 dark:bg-emerald-950/50 dark:border-emerald-800/70 dark:text-emerald-400',
  lime: 'bg-lime-50 border-lime-200/80 text-lime-700 dark:bg-lime-950/40 dark:border-lime-800/60 dark:text-lime-400',
  amber: 'bg-amber-50 border-amber-200/80 text-amber-600 dark:bg-amber-950/40 dark:border-amber-800/60 dark:text-amber-400',
  orange: 'bg-orange-50 border-orange-200/80 text-orange-600 dark:bg-orange-950/40 dark:border-orange-800/60 dark:text-orange-400',
  rose: 'bg-rose-50 border-rose-200/80 text-rose-600 dark:bg-rose-950/40 dark:border-rose-800/60 dark:text-rose-400',
  sky: 'bg-sky-50 border-sky-200/80 text-sky-600 dark:bg-sky-950/40 dark:border-sky-800/60 dark:text-sky-400',
  teal: 'bg-teal-50 border-teal-200/80 text-teal-600 dark:bg-teal-950/40 dark:border-teal-800/60 dark:text-teal-400',
  violet: 'bg-violet-50 border-violet-200/80 text-violet-600 dark:bg-violet-950/40 dark:border-violet-800/60 dark:text-violet-400',
  slate: 'bg-slate-100 border-slate-200 text-slate-600 dark:bg-slate-800/70 dark:border-slate-700 dark:text-slate-300',
}

/** Glyph color only (icons inline with text). */
export const TONE_TEXT: Record<Tone, string> = {
  emerald: 'text-emerald-600 dark:text-emerald-400',
  lime: 'text-lime-700 dark:text-lime-400',
  amber: 'text-amber-600 dark:text-amber-400',
  orange: 'text-orange-600 dark:text-orange-400',
  rose: 'text-rose-600 dark:text-rose-400',
  sky: 'text-sky-600 dark:text-sky-400',
  teal: 'text-teal-600 dark:text-teal-400',
  violet: 'text-violet-600 dark:text-violet-400',
  slate: 'text-slate-600 dark:text-slate-300',
}

/** Accent fills used inside glyphs (yolk, stems, pits). */
export const ACCENT = {
  yolk: 'fill-amber-400 dark:fill-amber-300',
  leaf: 'fill-emerald-500/80 dark:fill-emerald-400/80',
  leafStroke: 'stroke-emerald-600 dark:stroke-emerald-400',
  pit: 'fill-amber-800/70 dark:fill-amber-600/80',
  white: 'fill-white dark:fill-slate-100',
  cream: 'fill-amber-50 dark:fill-amber-100/90',
}
