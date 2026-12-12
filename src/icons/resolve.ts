import { EMOJI_ALIAS } from './aliases'
import { ICONS, type IconDef } from './registry'

/** Themed icon for a stored value: an icon key, or an emoji saved by an older version. Unknown values return null. */
export function resolveIcon(value: string | undefined): IconDef | null {
  if (!value) return null
  if (ICONS[value]) return ICONS[value]
  const alias = EMOJI_ALIAS[value.replace(/️/g, '')]
  return alias ? ICONS[alias] : null
}

/** The icon key for a stored value (emoji are mapped to keys), or the value itself when unknown. */
export function iconKey(value: string): string {
  if (ICONS[value]) return value
  return EMOJI_ALIAS[value.replace(/️/g, '')] ?? value
}
