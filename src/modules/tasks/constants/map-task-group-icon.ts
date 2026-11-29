import type { TaskGroupKey } from '@modules/tasks/types'

/** Icono de cada sección de la Lista (Vencidas usa un punto rojo en su lugar). */
export const MAP_TASK_GROUP_ICON: Record<TaskGroupKey | 'archived', string> = {
  overdue: 'error',
  today: 'wb_sunny',
  'this-week': 'date_range',
  later: 'event_upcoming',
  someday: 'all_inclusive',
  completed: 'task_alt',
  archived: 'inventory_2',
}
