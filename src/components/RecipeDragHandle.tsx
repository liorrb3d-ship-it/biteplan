import { useDraggable } from '@dnd-kit/core'
import { GripVertical } from 'lucide-react'
import type { NewMealDrag } from './PlannerDnd'

interface Props {
  id: string
  data: NewMealDrag
}

/** Grip on a recipe card: drag it onto a meal slot in the planner to add the recipe there. */
export default function RecipeDragHandle({ id, data }: Props) {
  const { setNodeRef, attributes, listeners, isDragging } = useDraggable({ id: `recipe:${id}`, data })
  return (
    <span
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      data-drag-handle
      title="גררו לתכנון הארוחות"
      className={`flex cursor-grab touch-none items-center rounded-lg p-1 ${
        isDragging ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400' : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 ring-1 ring-slate-200 dark:ring-slate-700 hover:text-emerald-700 dark:hover:text-emerald-400'
      }`}
    >
      <GripVertical className="size-4" aria-hidden />
    </span>
  )
}
