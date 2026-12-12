import { resolveIcon } from '../icons/resolve'
import { TONE_BADGE, TONE_TEXT } from '../icons/tones'

const STROKE = 1.75

const BOX = {
  xs: 'size-5 rounded-md',
  sm: 'size-7 rounded-lg',
  md: 'size-9 rounded-xl',
  lg: 'size-12 rounded-2xl',
} as const
const INNER = { xs: 'size-3.5', sm: 'size-[18px]', md: 'size-[22px]', lg: 'size-7' } as const
const TEXT = { xs: 'text-[11px]', sm: 'text-sm', md: 'text-lg', lg: 'text-2xl' } as const

export type IconSize = keyof typeof BOX

/** The bare themed glyph (no badge), colored by its tone unless `className` sets a color. */
export function Glyph({ icon, className = 'size-4', toned = true }: { icon?: string; className?: string; toned?: boolean }) {
  const d = resolveIcon(icon)
  if (!d) return icon ? <span aria-hidden className="leading-none">{icon}</span> : null
  const cls = `${className} shrink-0 ${toned ? TONE_TEXT[d.tone] : ''}`
  if (d.lucide) {
    const L = d.lucide
    return <L aria-hidden className={cls} strokeWidth={STROKE} fill="currentColor" fillOpacity={0.14} />
  }
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round">
      {d.g}
    </svg>
  )
}

interface Props {
  icon?: string
  size?: IconSize
  className?: string
  /** Accessible name; badges are decorative by default. */
  label?: string
}

/** A themed icon inside a soft tinted rounded badge with a subtle border (food, drinks, meds…). */
export default function IconBadge({ icon, size = 'sm', className = '', label }: Props) {
  const d = resolveIcon(icon)
  const tone = TONE_BADGE[d?.tone ?? 'slate']
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-flex shrink-0 items-center justify-center border ${BOX[size]} ${tone} ${className}`}
    >
      {d ? <Glyph icon={icon} className={INNER[size]} toned={false} /> : <span className={`leading-none ${TEXT[size]}`}>{icon}</span>}
    </span>
  )
}
