import type { Task } from '@modules/tasks/types'
import { getCompletedDateKey } from '@modules/tasks/utils'

/** Tareas de Hoy: con fecha hoy, vencidas sin completar y las completadas hoy (sin archivadas). */
export function selectTodayTasks(tasks: readonly Task[], todayKey: string): Task[] {
  return tasks.filter((task) => {
    if (task.archived) return false
    if (task.dueDate === todayKey) return true
    if (!task.completed && task.dueDate !== null && task.dueDate < todayKey) return true
    return getCompletedDateKey(task) === todayKey
  })
}
