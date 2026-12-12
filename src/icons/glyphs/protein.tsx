import type { ReactNode } from 'react'
import { ACCENT } from '../tones'

const F = 'bp-fill'

/** Eggs, meat, fish and dairy, drawn on a 24 grid. */
export const PROTEIN: Record<string, ReactNode> = {
  egg: (
    <>
      <path className={F} d="M12 2.8c-3.6 0-6.5 5.3-6.5 9.8a6.5 6.5 0 0 0 13 0c0-4.5-2.9-9.8-6.5-9.8z" />
      <circle cx="12" cy="13.4" r="2.9" className={ACCENT.yolk} />
    </>
  ),
  omelet: (
    <>
      <circle className={F} cx="10.2" cy="13.6" r="7.2" />
      <path d="M15.4 8.6 21 3" strokeWidth={2.4} />
      <path className={ACCENT.white} strokeWidth={1.3} d="M6.6 13.4c-.4-2.2 1.3-4 3.3-3.6 1.2-1 3.2-.6 3.7 1.1 1.4.8 1.3 3.2-.3 4-.6 1.8-3 2.3-4.3 1.1-1.6.2-2.8-1-2.4-2.6z" />
      <circle cx="10.2" cy="13" r="1.6" className={ACCENT.yolk} stroke="none" />
    </>
  ),
  'boiled-egg': (
    <>
      <path className={F} d="M12 2.8c-3.6 0-6.5 5.3-6.5 9.8a6.5 6.5 0 0 0 13 0c0-4.5-2.9-9.8-6.5-9.8z" />
      <path className={ACCENT.white} strokeWidth={1.2} d="M12 8.4c-2.3 0-3.8 2.1-3.8 4.6a3.8 3.8 0 0 0 7.6 0c0-2.5-1.5-4.6-3.8-4.6z" />
      <circle cx="12" cy="13.3" r="2" className={ACCENT.yolk} stroke="none" />
    </>
  ),
  chicken: (
    <>
      <path className={F} d="M14.4 14.6c3.4-.3 6.4-3 6.4-6.6a5 5 0 0 0-8.6-3.5c-2.1 2.1-2.6 5.3-1.6 7.6z" />
      <path d="M10.6 12.1 6.4 16.3a2.1 2.1 0 1 0-1.4 3.5 2.1 2.1 0 1 0 3.5-1.4l4.2-4.2" />
      <path className={ACCENT.white} stroke="none" d="M14.6 6.4c.8-.7 2-.8 2.8-.2" />
      <path d="M14.6 6.6c.8-.6 1.8-.7 2.6-.3" strokeWidth={1.3} />
    </>
  ),
  meat: (
    <>
      <path className={F} d="M4.2 13.5C3 9.4 6 4.8 11 4.2c4.6-.6 8.4 2 8.8 5.8.3 3.2-1.7 5.6-4.6 6.3-1.8.4-2.8 1.3-3.6 2.6-1.4 2.2-4.2 2.4-5.6.6-.8-1-1.4-2.6-1.8-6z" />
      <circle cx="13.2" cy="10.4" r="2.2" className={ACCENT.cream} />
    </>
  ),
  fish: (
    <>
      <path className={F} d="M3.5 12c2.6-3.6 6.2-5.4 9.6-5.4 3.2 0 5.4 2.4 6.4 5.4-1 3-3.2 5.4-6.4 5.4-3.4 0-7-1.8-9.6-5.4z" />
      <path d="M19.5 12 22 9v6zM15.6 10.3h.01" />
      <path d="M8.6 9.2c.8 1.8.8 3.8 0 5.6" strokeWidth={1.3} />
    </>
  ),
  tuna: (
    <>
      <ellipse className={F} cx="12" cy="8.2" rx="8" ry="3" />
      <path d="M4 8.2v7.4c0 1.7 3.6 3 8 3s8-1.3 8-3V8.2" />
      <path d="M9 14.3c1.5-1.4 3.5-1.4 5 0-1.5 1.4-3.5 1.4-5 0zM14 14.3l1.6-1.1v2.2z" strokeWidth={1.3} />
    </>
  ),
  milk: (
    <>
      <path className={F} d="M8 2.8h8v2.6l1.6 3v11.4a1.4 1.4 0 0 1-1.4 1.4H7.8a1.4 1.4 0 0 1-1.4-1.4V8.4l1.6-3z" />
      <path d="M6.4 8.4h11.2M8 5.4h8" strokeWidth={1.3} />
      <path className={ACCENT.white} strokeWidth={1.2} d="M9.2 12.5h5.6v4.6H9.2z" />
    </>
  ),
  yogurt: (
    <>
      <path className={F} d="M5.4 8h13.2l-1.4 11.4a1.8 1.8 0 0 1-1.8 1.6H8.6a1.8 1.8 0 0 1-1.8-1.6z" />
      <rect x="4" y="4.8" width="16" height="3.2" rx="1.2" />
      <path d="M8 13h8" strokeWidth={1.3} />
    </>
  ),
  cottage: (
    <>
      <path className={F} d="M4.6 10h14.8l-1.2 8.4a2 2 0 0 1-2 1.7H7.8a2 2 0 0 1-2-1.7z" />
      <rect x="3.4" y="6.6" width="17.2" height="3.4" rx="1.7" />
      <path d="M9 14h.01M12 15.4h.01M15 14h.01M10.5 17h.01M13.5 17h.01" strokeWidth={2} />
    </>
  ),
  cheese: (
    <>
      <path className={F} d="M3 18V11.2L16.6 4.6 21 11.2V18a1.2 1.2 0 0 1-1.2 1.2H4.2A1.2 1.2 0 0 1 3 18z" />
      <path d="M3 11.2h18" />
      <circle cx="8" cy="15" r="1.3" className={ACCENT.white} />
      <circle cx="14.4" cy="14.4" r="1" className={ACCENT.white} />
      <circle cx="17.6" cy="16.6" r=".9" className={ACCENT.white} />
    </>
  ),
  shake: (
    <>
      <path d="M8.4 2.8h7.2v3.4H8.4z" />
      <path className={F} d="M7.4 6.2h9.2l-1 13.6a1.5 1.5 0 0 1-1.5 1.4H9.9a1.5 1.5 0 0 1-1.5-1.4z" />
      <path d="M7.8 11h8.4" strokeWidth={1.3} />
      <path d="M12.6 13l-1.6 2.6h2.1l-1.6 2.6" strokeWidth={1.4} />
    </>
  ),
  scoop: (
    <>
      <path className={F} d="M2.8 11.2h11a5.5 5.5 0 0 1-11 0z" />
      <path className={ACCENT.cream} d="M3.6 11.2c.4-2 2-3.2 3.7-3.2s3.3 1.2 3.7 3.2" />
      <path d="M13.8 12 21 8.8" strokeWidth={2.2} />
    </>
  ),
  beans: (
    <>
      <path className={F} d="M9.5 4.2c3-1.3 6 .2 6.7 2.5.6 1.9-.8 3-.6 4.6.2 1.8 2.6 2.6 2.4 5.3-.2 3-3.3 4.6-6.6 4-4.3-.8-7-4.8-6.8-9 .2-3.4 2.2-6 4.9-7.4z" />
      <path d="M9.6 10.6c1 1.6 2.6 2.4 4.2 2.4" strokeWidth={1.3} />
    </>
  ),
}
