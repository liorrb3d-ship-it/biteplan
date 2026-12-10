import {
  DndContext,
  DragOverlay,
  pointerWithin,
  rectIntersection,
  type CollisionDetection,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { useState, type ReactNode } from 'react'
import type { MealRef } from '../hooks/usePlans'
import type { DayPlan, MealType, PlannedMeal } from '../types'
import { AUTO_SCROLL, dragClock, usePlannerSensors } from '../utils/dndSensors'
import { MealCardBody } from './MealCard'

/** Drag payload of a recipe card: a new meal to add where it is dropped. */
export interface NewMealDrag {
  newMeal: Omit<PlannedMeal, 'id'>
}
type DragData = MealRef | NewMealDrag

interface Props {
  getDay: (date: string) => DayPlan
  onMove: (from: MealRef, to: MealRef) => void
  onAdd: (date: string, slot: MealType, meal: Omit<PlannedMeal, 'id'>) => void
  children: ReactNode
}

/** Prefer a meal card under the pointer (swap) over its slot (move). */
const collision: CollisionDetection = (args) => {
  const hits = args.pointerCoordinates ? pointerWithin(args) : rectIntersection(args)
  return hits.filter((h) => String(h.id).startsWith('meal:')).slice(0, 1).concat(hits)
}

/**
 * One drag context for the whole page, so meals can be moved/swapped inside the planner
 * and recipe cards can be dragged from the recipe list straight into a meal slot.
 */
export default function PlannerDnd({ getDay, onMove, onAdd, children }: Props) {
  const [active, setActive] = useState<Omit<PlannedMeal, 'id'> | null>(null)
  const sensors = usePlannerSensors()

  const onDragStart = ({ active: a }: DragStartEvent) => {
    const data = a.data.current as DragData
    if ('newMeal' in data) setActive(data.newMeal)
    else setActive(getDay(data.date).meals[data.slot].find((m) => m.id === data.mealId) ?? null)
    navigator.vibrate?.(30)
  }

  const onDragEnd = ({ active: a, over }: DragEndEvent) => {
    setActive(null)
    dragClock.endedAt = Date.now()
    const from = a.data.current as DragData | undefined
    const to = over?.data.current as MealRef | undefined
    if (!from || !to) return
    if ('newMeal' in from) onAdd(to.date, to.slot, from.newMeal)
    else onMove(from, to)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collision}
      autoScroll={AUTO_SCROLL}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragCancel={() => {
        setActive(null)
        dragClock.endedAt = Date.now()
      }}
    >
      {children}
      <DragOverlay dropAnimation={{ duration: 150, easing: 'ease-out' }} className="cursor-grabbing">
        {active && <MealCardBody meal={{ ...active, id: 'overlay' }} dragging />}
      </DragOverlay>
    </DndContext>
  )
}
