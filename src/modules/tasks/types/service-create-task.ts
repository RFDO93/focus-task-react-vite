import type { Priority, TaskRepeat } from './task'

/** POST /tasks — body. */
export interface CreateTaskRequest {
  title: string
  description?: string
  /** Id de categoría, o null/ausente = sin categoría. */
  category?: string | null
  priority: Priority
  dueDate?: string | null
  dueTime?: string | null
  subtasks?: { title: string; completed?: boolean }[]
  reminder?: number | null
  repeat?: TaskRepeat
}
