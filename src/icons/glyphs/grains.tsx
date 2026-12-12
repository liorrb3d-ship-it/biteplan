import type { ReactNode } from 'react'
import { ACCENT } from '../tones'

const F = 'bp-fill'
const BOWL = 'M3.4 11.6h17.2a8.6 8.6 0 0 1-17.2 0z'

/** Breads, grains, bowls and plated meals, drawn on a 24 grid. */
export const GRAINS: Record<string, ReactNode> = {
  bread: (
    <>
      <path className={F} d="M6 20V11.4A4.6 4.6 0 0 1 8 3h8a4.6 4.6 0 0 1 2 8.4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z" />
      <path d="M9 9.5c1.8.7 4.2.7 6 0" strokeWidth={1.3} />
    </>
  ),
  pita: (
    <>
      <ellipse className={F} cx="12" cy="12" rx="9" ry="6.2" />
      <path d="M6.2 12.6c1.8 1.4 3.8 2 5.8 2s4-.6 5.8-2" strokeWidth={1.3} />
    </>
  ),
  'rice-cakes': (
    <>
      <ellipse className={F} cx="12" cy="7.6" rx="7.6" ry="3" />
      <path className={F} d="M4.4 7.6v2.8c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3V7.6" />
      <path d="M4.4 13.6v2.8c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3v-2.8" />
      <path d="M9.4 7.2h.01M12 8.4h.01M14.6 7.2h.01M12 6.2h.01" strokeWidth={2} />
    </>
  ),
  rice: (
    <>
      <path className={ACCENT.white} d="M5.4 11.6c.6-3.4 3.4-5.8 6.6-5.8s6 2.4 6.6 5.8" />
      <path className={F} d={BOWL} />
      <path d="M9.6 8.6h.01M12.4 7.8h.01M14.4 9.4h.01" strokeWidth={1.8} />
    </>
  ),
  pasta: (
    <>
      <path className={F} d={BOWL} />
      <path d="M7.4 11.6c0-2 1.6-2.2 1.6-4.2S10.4 5 10.4 3M11.6 11.6c0-2 1.6-2.2 1.6-4.2s1.4-2.4 1.4-4.4M15.8 11.6c0-1.6 1.2-1.8 1.2-3.4" />
    </>
  ),
  oats: (
    <>
      <path className={F} d={BOWL} />
      <ellipse className={ACCENT.cream} cx="8" cy="8.8" rx="1.8" ry="1" transform="rotate(-20 8 8.8)" />
      <ellipse className={ACCENT.cream} cx="12" cy="7.6" rx="1.8" ry="1" />
      <ellipse className={ACCENT.cream} cx="16" cy="8.8" rx="1.8" ry="1" transform="rotate(20 16 8.8)" />
    </>
  ),
  grain: (
    <>
      <path d="M12 21V8" />
      <path className={F} d="M12 8c-2.2-.6-3.2-2.4-3-4.8 2.2.4 3.2 2.2 3 4.8zM12 8c2.2-.6 3.2-2.4 3-4.8-2.2.4-3.2 2.2-3 4.8zM12 13c-2.4-.6-3.6-2.4-3.4-5 2.4.4 3.6 2.4 3.4 5zM12 13c2.4-.6 3.6-2.4 3.4-5-2.4.4-3.6 2.4-3.4 5zM12 18c-2.4-.6-3.6-2.4-3.4-5 2.4.4 3.6 2.4 3.4 5zM12 18c2.4-.6 3.6-2.4 3.4-5-2.4.4-3.6 2.4-3.4 5z" />
    </>
  ),
  salad: (
    <>
      <path className={ACCENT.leaf} d="M6.2 11.6c-.6-2.6 1-4.6 3.4-4.4.8-2 3.6-2.6 5-.8 2-.6 3.8 1 3.4 3.2.6.4 1 1.2.8 2" strokeWidth={1.3} />
      <path className={F} d={BOWL} />
      <circle cx="13.6" cy="9.4" r="1.3" className="fill-rose-400 dark:fill-rose-300" stroke="none" />
    </>
  ),
  plate: (
    <>
      <circle className={F} cx="12" cy="12" r="8.6" />
      <circle cx="12" cy="12" r="5" />
    </>
  ),
  sandwich: (
    <>
      <path className={F} d="M3.4 9.6 12 4.6l8.6 5z" />
      <path className={ACCENT.leaf} d="M3.4 12.2c1.4-.8 2.8.8 4.3 0s2.9.8 4.3 0 2.9.8 4.3 0 2.9.8 4.3 0" strokeWidth={1.3} />
      <path className={F} d="M3.4 14.6h17.2v3.2a1.4 1.4 0 0 1-1.4 1.4H4.8a1.4 1.4 0 0 1-1.4-1.4z" />
      <path d="M3.4 9.6h17.2" />
    </>
  ),
  wrap: (
    <>
      <path className={F} d="M5.2 18.8 15.4 4.6a3 3 0 0 1 4.6 3.8L8.2 20.6a1.9 1.9 0 0 1-3-1.8z" />
      <path className={ACCENT.leaf} d="M15.4 4.6c1-.9 2.6-1 3.8-.2-.6 1.2-.4 2.6.8 4" strokeWidth={1.2} />
      <path d="M9.8 12.8l2.6 2.2M12.4 9.2l2.4 2" strokeWidth={1.2} />
    </>
  ),
  pot: (
    <>
      <path className={F} d="M4 10h16v7.4a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" />
      <path d="M2.4 10h19.2M2.4 12.6H4M20 12.6h1.6M9 6.8c0-1 .8-1.4.8-2.4M12 6.8c0-1 .8-1.4.8-2.4M15 6.8c0-1 .8-1.4.8-2.4" />
    </>
  ),
  soup: (
    <>
      <path className={F} d={BOWL} />
      <path d="M8.6 8.6c0-1.2 1-1.6 1-2.8M12 8.6c0-1.2 1-1.6 1-2.8M15.4 8.6c0-1.2 1-1.6 1-2.8" />
    </>
  ),
}
