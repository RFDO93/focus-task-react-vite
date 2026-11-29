import { addDays, getWeekStart } from '@core/utils'
import { LIST_WEEKDAY_LABEL } from '@modules/tasks/constants'
import type { Task, WeeklyStatDay } from '@modules/tasks/types'
import { getTaskProgress } from './util-get-task-progress'

/** Lunes a domingo de la semana actual, para el gráfico "Resumen semanal". */
export function getWeeklyStats(tasks: readonly Task[], todayKey: string): WeeklyStatDay[] {
  const weekStart = getWeekStart(todayKey)

  return LIST_WEEKDAY_LABEL.map((label, index) => {
    const dateKey = addDays(weekStart, index)
    const { completed, total } = getTaskProgress(tasks, dateKey)
    return { dateKey, label, completed, total, isToday: dateKey === todayKey, isFuture: dateKey > todayKey }
  })
}
