import type { Priority, TaskRepeat } from './task'

export type TaskFormMode = 'create' | 'edit'

export interface TaskFormSubtask {
  id: string
  title: string
  completed: boolean
}

export interface TaskFormValues {
  title: string
  description: string
  /** Id de categoría, o null = sin categoría. */
  category: string | null
  priority: Priority
  /** `YYYY-MM-DD` o cadena vacía si no tiene fecha. */
  dueDate: string
  /** `HH:mm` o cadena vacía. */
  dueTime: string
  subtasks: TaskFormSubtask[]
  reminderEnabled: boolean
  /** Minutos de antelación; se usa solo con `reminderEnabled`. */
  reminder: number
  repeat: TaskRepeat
}

export type TaskFormErrors = Partial<Record<'title' | 'dueDate', string>>
