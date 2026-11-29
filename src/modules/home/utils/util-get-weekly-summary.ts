import type { HomeWeeklySummary } from '@modules/home/types'
import type { WeeklyStatDay } from '@modules/tasks/types'

export function getWeeklySummary(days: readonly WeeklyStatDay[]): HomeWeeklySummary {
  const completed = days.reduce((sum, day) => sum + day.completed, 0)
  const total = days.reduce((sum, day) => sum + day.total, 0)
  const bestDay = days.reduce<WeeklyStatDay | null>(
    (best, day) => (day.completed > (best?.completed ?? 0) ? day : best),
    null,
  )
  return {
    completed,
    total,
    percent: total > 0 ? Math.round((completed / total) * 100) : 0,
    bestDay,
    maxTotal: Math.max(1, ...days.map((day) => day.total)),
  }
}
