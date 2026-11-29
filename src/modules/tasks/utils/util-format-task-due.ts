import { addDays, parseDateKey } from '@core/utils'
import type { Task } from '@modules/tasks/types'

const WEEKDAY_FORMAT = new Intl.DateTimeFormat('es', { weekday: 'short', day: 'numeric' })
const DATE_FORMAT = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' })

function formatDay(dateKey: string, todayKey: string): string {
  if (dateKey === todayKey) return 'Hoy'
  if (dateKey === addDays(todayKey, 1)) return 'Mañana'
  if (dateKey === addDays(todayKey, -1)) return 'Ayer'
  const date = parseDateKey(dateKey)
  const inNextWeek = dateKey > todayKey && dateKey <= addDays(todayKey, 6)
  const text = (inNextWeek ? WEEKDAY_FORMAT : DATE_FORMAT).format(date).replace('.', '')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** "Hoy, 10:30", "Mañana", "Vie 25, 15:30", "3 nov" o "Sin fecha". */
export function formatTaskDue(task: Pick<Task, 'dueDate' | 'dueTime'>, todayKey: string): string {
  if (!task.dueDate) return 'Sin fecha'
  const day = formatDay(task.dueDate, todayKey)
  return task.dueTime ? `${day}, ${task.dueTime}` : day
}
