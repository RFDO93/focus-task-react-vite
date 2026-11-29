import type { TaskGroupKey } from '@modules/tasks/types'

export const MAP_TASK_GROUP_LABEL: Record<TaskGroupKey, string> = {
  overdue: 'Vencidas',
  today: 'Hoy',
  'this-week': 'Esta semana',
  later: 'Más adelante',
  someday: 'Sin fecha',
  completed: 'Completadas',
}
