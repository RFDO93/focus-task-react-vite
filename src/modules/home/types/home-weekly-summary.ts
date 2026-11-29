import type { WeeklyStatDay } from '@modules/tasks/types'

export interface HomeWeeklySummary {
  completed: number
  total: number
  percent: number
  /** Día con más tareas completadas, o null si no hay ninguna. */
  bestDay: WeeklyStatDay | null
  /** Mayor total diario, para escalar las barras. */
  maxTotal: number
}
