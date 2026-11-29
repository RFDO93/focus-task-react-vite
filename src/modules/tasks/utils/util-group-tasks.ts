import { addDays, getWeekStart } from '@core/utils'
import type { Task, TaskGroup, TaskGroupKey, TaskSort } from '@modules/tasks/types'
import { getTaskStatus } from './util-get-task-status'
import { sortTasks } from './util-sort-tasks'

const GROUP_ORDER: readonly TaskGroupKey[] = ['overdue', 'today', 'this-week', 'later', 'someday', 'completed']

function getGroupKey(task: Task, todayKey: string, weekEndKey: string): TaskGroupKey {
  const status = getTaskStatus(task, todayKey)
  if (status !== 'upcoming') return status
  return task.dueDate && task.dueDate <= weekEndKey ? 'this-week' : 'later'
}

/**
 * Agrupa como la vista Lista (Vencidas, Hoy, Esta semana…). Omite grupos vacíos y archivadas.
 * Con `sort` se ordena cada grupo así; sin él, por fecha (y Completadas por creación).
 */
export function groupTasks(tasks: readonly Task[], todayKey: string, sort?: TaskSort): TaskGroup[] {
  const weekEndKey = addDays(getWeekStart(todayKey), 6)
  const buckets = new Map<TaskGroupKey, Task[]>(GROUP_ORDER.map((key) => [key, []]))

  tasks.forEach((task) => {
    if (!task.archived) buckets.get(getGroupKey(task, todayKey, weekEndKey))?.push(task)
  })

  return GROUP_ORDER.map((key) => ({
    key,
    tasks: sortTasks(buckets.get(key) ?? [], sort ?? (key === 'completed' ? 'created-desc' : 'date-asc')),
  })).filter((group) => group.tasks.length > 0)
}
