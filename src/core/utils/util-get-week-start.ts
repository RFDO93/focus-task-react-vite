import { addDays } from './util-add-days'
import { parseDateKey } from './util-parse-date-key'

/** Lunes de la semana de `dateKey`. */
export function getWeekStart(dateKey: string): string {
  const weekday = parseDateKey(dateKey).getDay() // 0 = domingo
  return addDays(dateKey, weekday === 0 ? -6 : 1 - weekday)
}
