import { PointerSensor, TouchSensor, KeyboardSensor, useSensor, useSensors } from '@dnd-kit/core'
import type { PointerEvent as ReactPointerEvent } from 'react'

/**
 * Mouse/pen: drag starts after a short move (no hold needed).
 * Touch: only from the grip handle, which has touch-action: none, so the page cannot scroll it away.
 * Elsewhere on the card, touch falls through to TouchSensor (long-press), so normal scrolling still works.
 */
export class HandlePointerSensor extends PointerSensor {
  static activators = [
    {
      eventName: 'onPointerDown' as const,
      handler: ({ nativeEvent: e }: ReactPointerEvent) => {
        if (!e.isPrimary || e.button !== 0) return false
        if (e.pointerType !== 'touch') return true
        return !!(e.target as Element | null)?.closest('[data-drag-handle]')
      },
    },
  ]
}

export function usePlannerSensors() {
  return useSensors(
    useSensor(HandlePointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 8 } }),
    useSensor(KeyboardSensor),
  )
}

/** When the last drag ended, so the click that may follow a drop does not open a meal. */
export const dragClock = { endedAt: 0 }

/** Gentler auto-scroll: only very close to the edge, so the drop target stays under the finger. */
export const AUTO_SCROLL = { threshold: { x: 0, y: 0.08 }, acceleration: 4 }
