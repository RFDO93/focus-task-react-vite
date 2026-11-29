import type { Category, Priority, TaskRepeat } from './task'

/** POST /tasks — body. */
export interface CreateTaskRequest {
  title: string
  description?: string
  category: Category
  priority: Priority
  dueDate?: string | null
  dueTime?: string | null
  subtasks?: { title: string; completed?: boolean }[]
  reminder?: number | null
  repeat?: TaskRepeat
}
