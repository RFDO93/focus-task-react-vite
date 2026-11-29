import type { Task, TaskStatusCounts, TaskStatusFilter } from '@modules/tasks/types'
import { matchesStatusFilter } from './util-matches-status-filter'

/** Contadores de las pills de estado (sin archivadas). */
export function countTasksByStatus(tasks: readonly Task[], todayKey: string): TaskStatusCounts {
  const active = tasks.filter((task) => !task.archived)
  const count = (filter: TaskStatusFilter) =>
    active.filter((task) => matchesStatusFilter(task, filter, todayKey)).length

  return {
    all: count('all'),
    today: count('today'),
    upcoming: count('upcoming'),
    completed: count('completed'),
    overdue: count('overdue'),
  }
}
