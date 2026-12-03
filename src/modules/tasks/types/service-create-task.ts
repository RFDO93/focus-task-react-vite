import type { Priority, TaskRepeat } from './task'

/** POST /tasks — body. */
export interface CreateTaskRequest {
  title: string
  description?: string
  /** Ids de categorías (máx. 5); vacío o ausente = sin categoría. */
  categories?: string[]
  priority: Priority
  dueDate?: string | null
  dueTime?: string | null
  subtasks?: { title: string; completed?: boolean; note?: string }[]
  reminder?: number | null
  repeat?: TaskRepeat
}
