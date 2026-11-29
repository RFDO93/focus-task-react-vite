import type { TaskStatusFilter } from './task-filters'

export interface TaskProgress {
  completed: number
  total: number
  /** 0–100, redondeado. */
  percent: number
}

export interface WeeklyStatDay {
  dateKey: string
  /** Inicial del día: L, M, X… */
  label: string
  completed: number
  total: number
  isToday: boolean
  isFuture: boolean
}

export type TaskStatusCounts = Record<TaskStatusFilter, number>
