import type { Task, TaskStatus } from '@modules/tasks/types'

export function getTaskStatus(task: Task, todayKey: string): TaskStatus {
  if (task.completed) return 'completed'
  if (!task.dueDate) return 'someday'
  if (task.dueDate < todayKey) return 'overdue'
  if (task.dueDate === todayKey) return 'today'
  return 'upcoming'
}
