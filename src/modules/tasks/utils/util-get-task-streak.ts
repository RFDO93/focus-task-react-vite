import { addDays } from '@core/utils'
import type { Task } from '@modules/tasks/types'
import { getCompletedDateKey } from './util-get-completed-date-key'

/**
 * Días seguidos con al menos una tarea completada.
 * Si hoy aún no hay ninguna, la racha sigue viva contando desde ayer.
 */
export function getTaskStreak(tasks: readonly Task[], todayKey: string): number {
  const days = new Set(tasks.map(getCompletedDateKey).filter((key): key is string => key !== null))

  let cursor = days.has(todayKey) ? todayKey : addDays(todayKey, -1)
  let streak = 0
  while (days.has(cursor)) {
    streak += 1
    cursor = addDays(cursor, -1)
  }
  return streak
}
