import { parseDateKey } from '@core/utils'

/** Elige un elemento estable para cada día (`YYYY-MM-DD`). */
export function pickDailyItem<T>(items: readonly T[], dateKey: string): T {
  const dayNumber = Math.floor(parseDateKey(dateKey).getTime() / 86_400_000)
  return items[((dayNumber % items.length) + items.length) % items.length]
}
