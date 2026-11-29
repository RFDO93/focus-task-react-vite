import { parseDateKey } from '@core/utils'
import type { Task, TaskTimeRemaining } from '@modules/tasks/types'

function formatSpan(ms: number): string {
  const minutes = Math.max(1, Math.round(ms / 60_000))
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return minutes % 60 ? `${hours}h ${minutes % 60}m` : `${hours}h`
  const days = Math.round(hours / 24)
  return `${days} ${days === 1 ? 'día' : 'días'}`
}

/** "Quedan 3h 45m", "Vencida hace 2 días", "Completada" o "Sin fecha límite". */
export function formatTimeRemaining(task: Pick<Task, 'completed' | 'dueDate' | 'dueTime'>, now: Date): TaskTimeRemaining {
  if (task.completed) return { text: 'Completada', tone: 'success' }
  if (!task.dueDate) return { text: 'Sin fecha límite', tone: 'neutral' }

  const due = parseDateKey(task.dueDate)
  const [hours, minutes] = (task.dueTime ?? '23:59').split(':').map(Number)
  due.setHours(hours, minutes, 0, 0)
  const diff = due.getTime() - now.getTime()

  if (diff < 0) return { text: `Vencida hace ${formatSpan(-diff)}`, tone: 'danger' }
  return { text: `Quedan ${formatSpan(diff)}`, tone: diff < 3 * 3_600_000 ? 'warning' : 'success' }
}
