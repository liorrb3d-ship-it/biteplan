import {
  Bone, Brain, Flame, Smile, Cannabis, Cherry, Cigarette, Cookie, Croissant, Droplet, Dumbbell, FlaskConical, Heart, IceCreamBowl, Moon, Pill,
  PillBottle, Popcorn, Sun, Sunrise, Syringe, Tablets, Zap, type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { GRAINS } from './glyphs/grains'
import { PANTRY } from './glyphs/pantry'
import { PRODUCE } from './glyphs/produce'
import { PROTEIN } from './glyphs/protein'
import type { Tone } from './tones'

export interface IconDef {
  label: string
  tone: Tone
  /** Custom duotone glyph (24 grid) … */
  g?: ReactNode
  /** … or a lucide icon drawn in the same stroke style. */
  lucide?: LucideIcon
}

const G = { ...PRODUCE, ...PROTEIN, ...GRAINS, ...PANTRY }
const def = (label: string, tone: Tone, glyph: string | LucideIcon): IconDef =>
  typeof glyph === 'string' ? { label, tone, g: G[glyph] } : { label, tone, lucide: glyph }

/** Every themed icon, by key. Keys are what recipes, ingredients, meds and planned meals store. */
export const ICONS: Record<string, IconDef> = {
  egg: def('ביצה', 'amber', 'egg'),
  'boiled-egg': def('ביצה קשה', 'amber', 'boiled-egg'),
  omelet: def('חביתה', 'orange', 'omelet'),
  chicken: def('עוף', 'orange', 'chicken'),
  meat: def('בשר', 'rose', 'meat'),
  fish: def('דג', 'sky', 'fish'),
  tuna: def('טונה', 'sky', 'tuna'),
  beans: def('קטניות', 'orange', 'beans'),
  milk: def('חלב', 'sky', 'milk'),
  yogurt: def('יוגורט', 'sky', 'yogurt'),
  cottage: def("קוטג'", 'sky', 'cottage'),
  cheese: def('גבינה', 'amber', 'cheese'),
  shake: def('שייק חלבון', 'violet', 'shake'),
  scoop: def('אבקה', 'violet', 'scoop'),
  avocado: def('אבוקדו', 'lime', 'avocado'),
  tomato: def('עגבניה', 'rose', 'tomato'),
  cucumber: def('מלפפון', 'emerald', 'cucumber'),
  apple: def('תפוח', 'rose', 'apple'),
  'green-apple': def('תפוח ירוק', 'lime', 'apple'),
  banana: def('בננה', 'amber', 'banana'),
  dates: def('תמרים', 'orange', 'dates'),
  berries: def('פירות יער', 'violet', 'berries'),
  cherry: def('דובדבן / חמוציות', 'rose', Cherry),
  lemon: def('לימון', 'amber', 'lemon'),
  carrot: def('גזר', 'orange', 'carrot'),
  broccoli: def('ברוקולי', 'emerald', 'broccoli'),
  pepper: def('פלפל', 'rose', 'pepper'),
  onion: def('בצל', 'violet', 'onion'),
  garlic: def('שום', 'slate', 'garlic'),
  potato: def('תפוח אדמה', 'amber', 'potato'),
  corn: def('תירס', 'amber', 'corn'),
  peas: def('אפונה / שעועית ירוקה', 'emerald', 'peas'),
  herb: def('עלים / תבלין', 'emerald', 'herb'),
  seeds: def('זרעים', 'lime', 'seeds'),
  bread: def('לחם', 'amber', 'bread'),
  pita: def('פיתה', 'amber', 'pita'),
  croissant: def('מאפה', 'amber', Croissant),
  'rice-cakes': def('פריכיות', 'amber', 'rice-cakes'),
  rice: def('אורז', 'slate', 'rice'),
  pasta: def('פסטה', 'amber', 'pasta'),
  oats: def('דייסה / גרנולה', 'amber', 'oats'),
  grain: def('דגנים', 'amber', 'grain'),
  salad: def('סלט', 'emerald', 'salad'),
  sandwich: def('כריך', 'amber', 'sandwich'),
  wrap: def('טורטייה', 'orange', 'wrap'),
  pot: def('תבשיל', 'orange', 'pot'),
  soup: def('מרק', 'orange', 'soup'),
  plate: def('ארוחה', 'emerald', 'plate'),
  nuts: def('אגוזים', 'amber', 'nuts'),
  bar: def('חטיף', 'amber', 'bar'),
  chocolate: def('שוקולד', 'orange', 'chocolate'),
  cookie: def('עוגייה', 'amber', Cookie),
  popcorn: def('נישנוש', 'amber', Popcorn),
  dessert: def('קינוח', 'rose', IceCreamBowl),
  jar: def('צנצנת / רוטב', 'orange', 'jar'),
  honey: def('דבש / סילאן', 'amber', 'honey'),
  oil: def('שמן', 'lime', 'oil'),
  water: def('מים', 'sky', 'water'),
  coffee: def('קפה', 'orange', 'coffee'),
  tea: def('תה', 'emerald', 'tea'),
  juice: def('מיץ', 'orange', 'juice'),
  pill: def('כדור', 'violet', Pill),
  tablets: def('טבליות', 'sky', Tablets),
  'pill-bottle': def('בקבוקון', 'teal', PillBottle),
  syringe: def('זריקה', 'rose', Syringe),
  flask: def('תמיסה', 'violet', FlaskConical),
  sun: def('ויטמין D', 'amber', Sun),
  moon: def('לילה', 'violet', Moon),
  bone: def('עצמות / סידן', 'slate', Bone),
  dumbbell: def('כוח / קריאטין', 'emerald', Dumbbell),
  brain: def('מוח', 'violet', Brain),
  heart: def('לב', 'rose', Heart),
  drop: def('דם / טיפות', 'rose', Droplet),
  zap: def('אנרגיה', 'amber', Zap),
  flame: def('קלוריות', 'orange', Flame),
  mood: def('תחושה', 'amber', Smile),
  sunrise: def('בוקר', 'amber', Sunrise),
  cigarette: def('סיגריה', 'slate', Cigarette),
  cannabis: def('וויד', 'lime', Cannabis),
}

/** Food icons offered in the recipe / ingredient picker, grouped loosely by kind. */
export const FOOD_ICON_KEYS = [
  'egg', 'boiled-egg', 'omelet', 'chicken', 'meat', 'fish', 'tuna', 'beans', 'milk', 'yogurt', 'cottage', 'cheese', 'shake', 'scoop',
  'avocado', 'tomato', 'cucumber', 'pepper', 'carrot', 'broccoli', 'onion', 'garlic', 'potato', 'corn', 'peas', 'herb', 'salad',
  'apple', 'green-apple', 'banana', 'dates', 'berries', 'cherry', 'lemon', 'nuts', 'seeds', 'bar', 'rice-cakes', 'popcorn', 'cookie',
  'chocolate', 'dessert', 'bread', 'pita', 'croissant', 'sandwich', 'wrap', 'rice', 'pasta', 'oats', 'grain', 'pot', 'soup', 'plate',
  'jar', 'honey', 'oil', 'water', 'coffee', 'tea', 'juice',
]

/** Icons offered for medications and supplements. */
export const MED_ICON_KEYS = [
  'pill', 'tablets', 'pill-bottle', 'syringe', 'flask', 'scoop', 'dumbbell', 'herb', 'fish', 'sun', 'lemon', 'bone', 'brain', 'heart',
  'drop', 'moon', 'milk', 'tea', 'jar',
]
