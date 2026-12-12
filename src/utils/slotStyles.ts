import type { MealType } from '../types'

/** Classes of a meal slot: container, header text, header buttons and the empty "add" button. */
export const SLOT_STYLE = {
  box: 'bg-slate-50 dark:bg-slate-950 ring-1 ring-slate-200 dark:ring-slate-700',
  head: 'text-slate-700 dark:text-slate-200',
  btn: 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700',
  empty: 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800',
}

/** Themed icon per meal slot. */
export const SLOT_ICON: Record<MealType, string> = {
  breakfast: 'sunrise',
  morningSnack: 'apple',
  lunch: 'pot',
  afternoonSnack: 'cookie',
  dinner: 'moon',
}
