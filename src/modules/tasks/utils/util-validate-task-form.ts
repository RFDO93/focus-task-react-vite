import { TASK_TITLE_MAX_LENGTH } from '@modules/tasks/constants'
import type { TaskFormErrors, TaskFormMode, TaskFormValues } from '@modules/tasks/types'

/** Título obligatorio (máx. 120) y, al crear, fecha no anterior a hoy. */
export function validateTaskForm(values: TaskFormValues, mode: TaskFormMode, todayKey: string): TaskFormErrors {
  const errors: TaskFormErrors = {}
  const title = values.title.trim()
  if (!title) errors.title = 'El título es obligatorio'
  else if (title.length > TASK_TITLE_MAX_LENGTH) errors.title = `Máximo ${TASK_TITLE_MAX_LENGTH} caracteres`
  if (mode === 'create' && values.dueDate && values.dueDate < todayKey) {
    errors.dueDate = 'La fecha no puede ser anterior a hoy'
  }
  return errors
}
