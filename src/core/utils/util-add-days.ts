import { parseDateKey } from './util-parse-date-key'
import { toDateKey } from './util-to-date-key'

/** Suma (o resta) días a una fecha `YYYY-MM-DD`. */
export function addDays(dateKey: string, days: number): string {
  const date = parseDateKey(dateKey)
  date.setDate(date.getDate() + days)
  return toDateKey(date)
}
