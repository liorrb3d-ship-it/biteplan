import type { ReactNode } from 'react'
import { ACCENT } from '../tones'

const F = 'bp-fill'
const JAR = 'M6.6 7h10.8a1.6 1.6 0 0 1 1.6 1.6V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8.6A1.6 1.6 0 0 1 6.6 7z'

/** Nuts, spreads, sweets and drinks, drawn on a 24 grid. */
export const PANTRY: Record<string, ReactNode> = {
  nuts: (
    <>
      <path className={F} d="M12 3.4c3.6 2 5.6 5.4 5.6 9.4 0 4.4-2.6 7.6-5.6 7.6s-5.6-3.2-5.6-7.6c0-4 2-7.4 5.6-9.4z" />
      <path d="M12 6.4v11M9.4 10.2c1.6.8 3.6.8 5.2 0M9.2 14.4c1.8.8 3.8.8 5.6 0" strokeWidth={1.2} />
    </>
  ),
  jar: (
    <>
      <rect x="6" y="3" width="12" height="4" rx="1.2" />
      <path className={F} d={JAR} />
      <rect x="8" y="11" width="8" height="5.4" rx="1" className={ACCENT.white} strokeWidth={1.2} />
    </>
  ),
  honey: (
    <>
      <rect x="6" y="3" width="12" height="4" rx="1.2" />
      <path className={F} d={JAR} />
      <path className={ACCENT.yolk} strokeWidth={1.2} d="M12 10.4l2.4 1.4v2.8L12 16l-2.4-1.4v-2.8z" />
    </>
  ),
  oil: (
    <>
      <path className={F} d="M10 2.6h4v3.2l1.6 2.6v11.6a1.4 1.4 0 0 1-1.4 1.4H9.8a1.4 1.4 0 0 1-1.4-1.4V8.4L10 5.8z" />
      <path className={ACCENT.yolk} strokeWidth={1.2} d="M12 11.4c-1 1.3-1.7 2.3-1.7 3.1a1.7 1.7 0 0 0 3.4 0c0-.8-.7-1.8-1.7-3.1z" />
    </>
  ),
  chocolate: (
    <>
      <rect className={F} x="5.4" y="3" width="13.2" height="18" rx="2" />
      <path d="M5.4 9h13.2M5.4 15h13.2M12 3v18" strokeWidth={1.3} />
    </>
  ),
  bar: (
    <>
      <rect className={F} x="2.8" y="8" width="18.4" height="8" rx="2" />
      <path d="M6.6 8v8M17.4 8v8" strokeWidth={1.3} />
      <path d="M10 11.2h.01M12.2 13h.01M14 11h.01" strokeWidth={2} />
    </>
  ),
  seeds: (
    <>
      <path d="M12 21v-7" />
      <path className={F} d="M12 14c0-3.4-2.2-5.6-6-5.6 0 3.4 2.2 5.6 6 5.6zM12 12.4c0-3.4 2-6.6 6-6.6 0 3.6-2 6.6-6 6.6z" />
    </>
  ),
  herb: (
    <>
      <path className={F} d="M5 19C5 10.6 10.4 4.6 19.4 4.6 19.4 13 14 19 5 19z" />
      <path d="M5 19 14.6 9.4M9.4 14.6V11M12 12h3.2" strokeWidth={1.3} />
    </>
  ),
  water: (
    <>
      <path className={F} d="M5.4 4h13.2l-1.6 15.4a1.8 1.8 0 0 1-1.8 1.6H8.8A1.8 1.8 0 0 1 7 19.4z" />
      <path className={ACCENT.white} strokeWidth={1.2} d="M12 9.4c-1.2 1.6-2 2.7-2 3.7a2 2 0 0 0 4 0c0-1-.8-2.1-2-3.7z" />
    </>
  ),
  coffee: (
    <>
      <path className={F} d="M4 9h12v5.4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M16 10.4h1.4a2.6 2.6 0 0 1 0 5.2H16M7.4 6.4c0-1 .8-1.4.8-2.4M11.4 6.4c0-1 .8-1.4.8-2.4" />
    </>
  ),
  tea: (
    <>
      <path className={F} d="M4 9h12v5.4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M16 10.4h1.4a2.6 2.6 0 0 1 0 5.2H16M10 9V5.2l2.4-1.4" strokeWidth={1.4} />
      <path className={ACCENT.leaf} stroke="none" d="M12.2 3.4c1.6-.9 3.4-.6 4.4.8-1.6 1-3.4.7-4.4-.8z" />
    </>
  ),
  juice: (
    <>
      <path className={F} d="M6 8h12l-1.4 12a1.6 1.6 0 0 1-1.6 1.4H9a1.6 1.6 0 0 1-1.6-1.4z" />
      <path d="M13 8l2-5.4h2.6M6.6 12.4h10.8" />
    </>
  ),
}
