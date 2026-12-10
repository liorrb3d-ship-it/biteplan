/** Dates are ISO strings (YYYY-MM-DD) in Israel time, so "today" flips at local midnight. */
export const TIME_ZONE = 'Asia/Jerusalem'

const ISO_RE = /^\d{4}-\d{2}-\d{2}$/

/** Today's date in Israel time. */
export const todayISO = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(now)

const toUTC = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

/** True for a real calendar date in YYYY-MM-DD form. */
export const isISODate = (s: string) => ISO_RE.test(s) && toUTC(s).toISOString().startsWith(s)

/** ISO date `n` days after `iso` (calendar math, no DST issues). */
export const addDaysISO = (iso: string, n: number) => {
  const d = toUTC(iso)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

const WEEKDAYS = ['יום א׳', 'יום ב׳', 'יום ג׳', 'יום ד׳', 'יום ה׳', 'יום ו׳', 'יום שבת']

/** "יום ה׳, 10/12" */
export const formatDay = (iso: string) => {
  const d = toUTC(iso)
  return `${WEEKDAYS[d.getUTCDay()]}, ${d.getUTCDate()}/${d.getUTCMonth() + 1}`
}

const RELATIVE = ['היום', 'מחר', 'מחרתיים']

/** "היום" / "מחר" / "מחרתיים" / "" relative to today. */
export const relativeDay = (iso: string, today: string) =>
  RELATIVE[[0, 1, 2].findIndex((n) => addDaysISO(today, n) === iso)] ?? ''

/** Day header: "היום • יום ה׳, 10/12", "מחר • יום ו׳, 11/12", "מחרתיים • יום שבת, 12/12". */
export const dayHeader = (iso: string, today: string) => {
  const rel = relativeDay(iso, today)
  return rel ? `${rel} • ${formatDay(iso)}` : formatDay(iso)
}

/** "היום" / "אתמול" / "יום ה׳, 10/12" for tracker dates. */
export const trackerDayLabel = (iso: string, today: string) =>
  iso === today ? `היום • ${formatDay(iso)}` : iso === addDaysISO(today, -1) ? `אתמול • ${formatDay(iso)}` : formatDay(iso)

/** The `n` dates ending on `end`, oldest first. */
export const lastDays = (end: string, n: number) => Array.from({ length: n }, (_, i) => addDaysISO(end, i - n + 1))
