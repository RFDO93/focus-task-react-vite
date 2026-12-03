import type { CategoryId } from '@modules/categories/types'

export type Priority = 'high' | 'medium' | 'low'

export type TaskRepeat = 'none' | 'daily' | 'weekly' | 'monthly'

export interface Subtask {
  id: string
  title: string
  completed: boolean
}

export interface Task {
  id: string
  title: string
  description: string
  /** Id de una categoría del usuario, o null = sin categoría. */
  category: CategoryId | null
  priority: Priority
  /** `YYYY-MM-DD` en hora local, o null si no tiene fecha. */
  dueDate: string | null
  /** `HH:mm`, o null. */
  dueTime: string | null
  completed: boolean
  /** ISO 8601. */
  completedAt: string | null
  subtasks: Subtask[]
  /** Minutos de antelación del recordatorio, o null si no hay. */
  reminder: number | null
  repeat: TaskRepeat
  archived: boolean
  /** ISO 8601. */
  createdAt: string
  /** ISO 8601. */
  updatedAt: string
}
