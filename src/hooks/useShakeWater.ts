import { useEffect, useRef } from 'react'
import type { DayPlan, Ingredient } from '../types'
import { shakeCups, syncShakeWater } from '../utils/shakeWater'

/** Keeps the drinks log in step with planned protein shakes and reports each change (in cups). */
export function useShakeWater(plans: Record<string, DayPlan>, ingredients: Ingredient[], today: string, onChange: (cups: number) => void) {
  const notify = useRef(onChange)
  useEffect(() => {
    notify.current = onChange
  })
  const want = JSON.stringify(shakeCups(plans, ingredients))
  useEffect(() => {
    const delta = syncShakeWater(JSON.parse(want), today)
    if (delta) notify.current(delta)
  }, [want, today])
}
