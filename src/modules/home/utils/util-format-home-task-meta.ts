import type { HomeTaskMeta } from '@modules/home/types'
import type { Task } from '@modules/tasks/types'
import { formatTaskDue } from '@modules/tasks/utils'

const TIME_FORMAT = new Intl.DateTimeFormat('es', { hour: '2-digit', minute: '2-digit' })

/** Metadato de la tarjeta en Hoy: hora de completado, vencimiento u hora prevista. */
export function formatHomeTaskMeta(task: Task, todayKey: string): HomeTaskMeta {
  if (task.completed && task.completedAt) {
    return { icon: 'check_circle', text: `Completada ${TIME_FORMAT.format(new Date(task.completedAt))}`, overdue: false }
  }
  if (task.dueDate !== null && task.dueDate < todayKey) {
    return { icon: 'event_busy', text: `Vencida · ${formatTaskDue(task, todayKey)}`, overdue: true }
  }
  return { icon: 'schedule', text: task.dueTime ?? 'Sin hora', overdue: false }
}
