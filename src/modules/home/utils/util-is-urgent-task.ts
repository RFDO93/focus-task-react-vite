import type { Task } from '@modules/tasks/types'

/** Pendiente y de prioridad alta, o vencida. Es lo que se ve en modo Zen. */
export function isUrgentTask(task: Task, todayKey: string): boolean {
  if (task.completed) return false
  if (task.priority === 'high') return true
  return task.dueDate !== null && task.dueDate < todayKey
}
