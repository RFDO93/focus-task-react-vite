import type { Task, TaskProgress } from '@modules/tasks/types'
import { getWeeklyStats } from './util-get-weekly-stats'

/** Progreso acumulado de lunes a domingo de la semana actual. */
export function getWeekProgress(tasks: readonly Task[], todayKey: string): TaskProgress {
  const days = getWeeklyStats(tasks, todayKey)
  const completed = days.reduce((sum, day) => sum + day.completed, 0)
  const total = days.reduce((sum, day) => sum + day.total, 0)
  return { completed, total, percent: total > 0 ? Math.round((completed / total) * 100) : 0 }
}
