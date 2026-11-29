import type { Task, TaskStatusFilter } from '@modules/tasks/types'
import { getTaskStatus } from './util-get-task-status'

export function matchesStatusFilter(task: Task, filter: TaskStatusFilter, todayKey: string): boolean {
  if (filter === 'all') return true
  const status = getTaskStatus(task, todayKey)
  if (filter === 'upcoming') return status === 'upcoming' || status === 'someday'
  return status === filter
}
