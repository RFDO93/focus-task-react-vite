import type { Task, TaskProgress } from '@modules/tasks/types'
import { getCompletedDateKey } from './util-get-completed-date-key'

/** Progreso de un día: tareas con fecha ese día más las completadas ese día. */
export function getTaskProgress(tasks: readonly Task[], dateKey: string): TaskProgress {
  const ofDay = tasks.filter(
    (task) => !task.archived && (task.dueDate === dateKey || getCompletedDateKey(task) === dateKey),
  )
  const completed = ofDay.filter((task) => task.completed).length
  const total = ofDay.length
  return { completed, total, percent: total > 0 ? Math.round((completed / total) * 100) : 0 }
}
