import type { ReactNode } from 'react'
import { ACCENT } from '../tones'

/** Tinted body fill (follows the badge tone). */
const F = 'bp-fill'

/** Fruit and vegetables, drawn on a 24 grid (outline = currentColor, body = tone tint, accents fixed). */
export const PRODUCE: Record<string, ReactNode> = {
  avocado: (
    <>
      <path className={F} d="M12 2.5c-2.6 0-4 2.6-4.6 5.2C6.6 10.9 5 12.6 5 15.5a7 7 0 0 0 14 0c0-2.9-1.6-4.6-2.4-7.8C16 5.1 14.6 2.5 12 2.5z" />
      <circle cx="12" cy="15.3" r="2.7" className={ACCENT.pit} />
    </>
  ),
  tomato: (
    <>
      <path className={F} d="M12 7.2c4.6 0 8 2.6 8 6.6 0 4.1-3.6 6.7-8 6.7s-8-2.6-8-6.7c0-4 3.4-6.6 8-6.6z" />
      <path className={ACCENT.leafStroke} d="M12 7.2V3.8M12 7.2 9.4 5.2M12 7.2l2.6-2M12 7.2l-3.6 1.1M12 7.2l3.6 1.1" />
    </>
  ),
  cucumber: (
    <>
      <path className={F} d="M5.4 18.6a2.7 2.7 0 0 1 0-3.8l9.4-9.4a2.7 2.7 0 1 1 3.8 3.8l-9.4 9.4a2.7 2.7 0 0 1-3.8 0z" />
      <path d="M9.3 13.9h.01M12 11.2h.01M14.7 8.5h.01" strokeWidth={2.4} />
    </>
  ),
  apple: (
    <>
      <path className={F} d="M12 7.4c-1.6-1.3-4.6-1.8-6.5.2C3.4 9.9 3.8 14.6 6.3 18c1.4 1.9 3 2.8 4.3 2.2.9-.4 1.9-.4 2.8 0 1.3.6 2.9-.3 4.3-2.2 2.5-3.4 2.9-8.1.8-10.4-1.9-2-4.9-1.5-6.5-.2z" />
      <path d="M12 7.4c0-2 .7-3.4 2-4.4" />
      <path className={ACCENT.leaf} stroke="none" d="M13.2 5.4c.6-1.7 2.2-2.5 4-2.2-.4 1.7-2 2.6-4 2.2z" />
    </>
  ),
  banana: (
    <>
      <path className={F} d="M4 13.5c2.8 3.4 9.8 4 14.3-.9 1.7-1.9 2.4-4.6 2.2-7.4l-1.6-.9c-.4 3-1.6 5.3-3.6 6.8-3 2.4-7.6 2.7-11.3 2.4z" />
      <path d="M18.9 4.3 18.4 3" />
    </>
  ),
  dates: (
    <>
      <ellipse className={F} cx="9" cy="13.5" rx="3.2" ry="6" transform="rotate(-22 9 13.5)" />
      <ellipse className={F} cx="15.4" cy="11" rx="3" ry="5.6" transform="rotate(24 15.4 11)" />
      <path d="M7.3 9.6c.6 1.6.8 3.2.6 5M14.1 7.4c.1 1.7.5 3.2 1.4 4.6" strokeWidth={1.2} />
    </>
  ),
  berries: (
    <>
      <circle className={F} cx="8" cy="15" r="3.6" />
      <circle className={F} cx="15.6" cy="15.4" r="3.6" />
      <circle className={F} cx="12" cy="9" r="3.6" />
      <path d="M11.2 8.4h1.6M7.2 14.4h1.6M14.8 14.8h1.6" strokeWidth={1.4} />
    </>
  ),
  carrot: (
    <>
      <path className={F} d="M16.4 7.6 4.2 19.8c-.4.4 0 1 .5.7l10-6.6a3.9 3.9 0 0 0 1.7-6.3z" />
      <path className={ACCENT.leafStroke} d="M16.4 7.6c.4-2 1.6-3.5 3.6-4.1M16.4 7.6c1.3-.7 3-.8 4.6-.1M16.4 7.6c.3-1.5-.1-3-1.2-4.3" />
      <path d="M9.8 13.8l1.3 1.3M12.4 11.4l1.2 1.2" strokeWidth={1.3} />
    </>
  ),
  broccoli: (
    <>
      <path className={F} d="M7.4 12.5a3.4 3.4 0 0 1-.6-6.7 4 4 0 0 1 7.3-1.6 3.5 3.5 0 0 1 4.6 4.4 3 3 0 0 1-1.5 3.9z" />
      <path d="M9.6 12.5 10.2 21h3.6l.6-8.5M12 12.5v4.5" />
    </>
  ),
  pepper: (
    <>
      <path className={F} d="M12 6.4c-4 0-6.6 2.5-6.6 6.6 0 4 2.1 8 4.6 8 1 0 1.4-.7 2-.7s1 .7 2 .7c2.5 0 4.6-4 4.6-8 0-4.1-2.6-6.6-6.6-6.6z" />
      <path className={ACCENT.leafStroke} d="M12 6.4c0-1.6.6-2.7 2.2-3.4" />
      <path d="M12 9.6v9" strokeWidth={1.2} />
    </>
  ),
  onion: (
    <>
      <path className={F} d="M12 3c.5 2 4 3.5 5.5 6.5C19.3 13.1 17.7 19 12 19S4.7 13.1 6.5 9.5C8 6.5 11.5 5 12 3z" />
      <path d="M12 6.5c-1.8 2-2.7 6.3-1.6 12.4M12 6.5c1.8 2 2.7 6.3 1.6 12.4M10.5 19.2 10 21M13.5 19.2l.5 1.8" strokeWidth={1.3} />
    </>
  ),
  garlic: (
    <>
      <path className={F} d="M12 3c0 2.5 6.6 4.5 6.6 10A6.3 6.3 0 0 1 12 19.4 6.3 6.3 0 0 1 5.4 13C5.4 7.5 12 5.5 12 3z" />
      <path d="M12 8c-1.6 2.2-2.2 6.4 0 11.4M12 8c1.6 2.2 2.2 6.4 0 11.4" strokeWidth={1.3} />
    </>
  ),
  potato: (
    <>
      <path className={F} d="M6.5 7.5C8.5 4.6 13 3.6 16.3 5.4c3.4 1.9 4.4 6 2.8 9.4-1.6 3.6-5.4 5.3-9 4.6C6.5 18.8 4 16.4 4.2 12.8c.1-2 1-3.8 2.3-5.3z" />
      <path d="M9 10h.01M14.5 9h.01M12.5 14.5h.01M16 13h.01" strokeWidth={2.2} />
    </>
  ),
  corn: (
    <>
      <path className={F} d="M12 2.6c2.2 0 3.5 3 3.5 7.4s-1.3 7-3.5 7-3.5-2.6-3.5-7 1.3-7.4 3.5-7.4z" />
      <path d="M10.1 7h3.8M9.7 10h4.6M10.1 13h3.8" strokeWidth={1.3} />
      <path className={ACCENT.leaf} d="M12 21.4c-3 0-6-3-6.5-8 2.5.5 4.5 2 6.5 4.6 2-2.6 4-4.1 6.5-4.6-.5 5-3.5 8-6.5 8z" />
    </>
  ),
  peas: (
    <>
      <path className={F} d="M3.6 15.6C6 9.1 11.5 5.1 19.6 4.4c-.6 8-4.5 13.6-11 16-2.6 1-6-2-5-4.8z" />
      <circle cx="8" cy="15.6" r="1.6" className={ACCENT.leaf} />
      <circle cx="11" cy="12.6" r="1.6" className={ACCENT.leaf} />
      <circle cx="14" cy="9.6" r="1.6" className={ACCENT.leaf} />
    </>
  ),
  lemon: (
    <>
      <path className={F} d="M4.6 15.8c-1.4-3.4.2-8 3.9-10.2 3.4-2 7.6-1.7 10 .3l1.5-.6.1 1.6c1.6 2.8.6 7-2.4 9.6-3.2 2.8-7.6 3.2-10.4 1.4l-1.5.4z" />
      <path d="M8.6 9.4c1.3-1.2 3-1.8 4.6-1.7" strokeWidth={1.3} />
    </>
  ),
}
