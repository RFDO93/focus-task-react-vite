import { parseDateKey } from '@core/utils'
import type { Task } from '@modules/tasks/types'

/** Hora por defecto del aviso cuando la tarea tiene fecha pero no hora. */
const DEFAULT_DUE_TIME = '09:00'

/** Momento del recordatorio (ms) = fecha/hora límite − antelación. Null si no aplica. */
export function getReminderTime(task: Task): number | null {
  if (task.reminder === null || !task.dueDate || task.completed || task.archived) return null
  const due = parseDateKey(task.dueDate)
  const [hours, minutes] = (task.dueTime ?? DEFAULT_DUE_TIME).split(':').map(Number)
  due.setHours(hours, minutes, 0, 0)
  return due.getTime() - task.reminder * 60_000
}
