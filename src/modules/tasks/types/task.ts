import type { CategoryId } from '@modules/categories/types'

export type Priority = 'high' | 'medium' | 'low'

export type TaskRepeat = 'none' | 'daily' | 'weekly' | 'monthly'

/** Observación fechada de una tarea o subtarea. */
export interface Observation {
  id: string
  text: string
  /** ISO 8601. */
  createdAt: string
}

export interface Subtask {
  id: string
  title: string
  completed: boolean
  /** Nota/comentario opcional; cadena vacía = sin nota. */
  note: string
  observations: Observation[]
}

export interface Task {
  id: string
  title: string
  description: string
  /** Ids de categorías del usuario (máx. `TASK_CATEGORY_LIMIT`, sin repetir). `[]` = sin categoría. */
  categories: CategoryId[]
  priority: Priority
  /** `YYYY-MM-DD` en hora local, o null si no tiene fecha. */
  dueDate: string | null
  /** `HH:mm`, o null. */
  dueTime: string | null
  completed: boolean
  /** ISO 8601. */
  completedAt: string | null
  subtasks: Subtask[]
  observations: Observation[]
  /** Minutos de antelación del recordatorio, o null si no hay. */
  reminder: number | null
  repeat: TaskRepeat
  archived: boolean
  /** ISO 8601. */
  createdAt: string
  /** ISO 8601. */
  updatedAt: string
}
