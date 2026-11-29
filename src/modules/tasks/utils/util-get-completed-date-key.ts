import { toDateKey } from '@core/utils'
import type { Task } from '@modules/tasks/types'

/** Día local en que se completó la tarea, o null. */
export function getCompletedDateKey(task: Task): string | null {
  return task.completed && task.completedAt ? toDateKey(new Date(task.completedAt)) : null
}
