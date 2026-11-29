import { addDays, formatLongDate, getWeekStart, parseDateKey } from '@core/utils'
import type { TaskGroupKey } from '@modules/tasks/types'

const DAY_MONTH = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' })

/** Texto a la derecha de cada sección: fecha, rango de la semana, mes… */
export function formatTaskGroupCaption(key: TaskGroupKey | 'archived', todayKey: string): string {
  const weekEnd = addDays(getWeekStart(todayKey), 6)
  switch (key) {
    case 'overdue':
      return 'Atención urgente'
    case 'today':
      return formatLongDate(parseDateKey(todayKey))
    case 'this-week': {
      const from = addDays(todayKey, 1)
      return from > weekEnd ? '' : `${DAY_MONTH.format(parseDateKey(from)).replace('.', '')} – ${DAY_MONTH.format(parseDateKey(weekEnd)).replace('.', '')}`
    }
    case 'later':
      return `Desde el ${DAY_MONTH.format(parseDateKey(addDays(weekEnd, 1))).replace('.', '')}`
    case 'someday':
      return 'Cuando puedas'
    case 'completed':
      return 'Buen trabajo'
    case 'archived':
      return 'Fuera de la vista principal'
  }
}
