import type { Observation, Priority, TaskRepeat } from './task'

export type TaskFormMode = 'create' | 'edit'

export interface TaskFormSubtask {
  id: string
  title: string
  completed: boolean
  note: string
  /** Solo se editan desde el detalle; el formulario las conserva. */
  observations?: Observation[]
}

export interface TaskFormValues {
  title: string
  description: string
  /** Ids de categorías (máx. `TASK_CATEGORY_LIMIT`); vacío = sin categoría. */
  categories: string[]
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
