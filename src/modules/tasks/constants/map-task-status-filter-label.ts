import type { TaskStatusFilter } from '@modules/tasks/types'

export const MAP_TASK_STATUS_FILTER_LABEL: Record<TaskStatusFilter, string> = {
  all: 'Todas',
  today: 'Hoy',
  upcoming: 'Próximas',
  completed: 'Completadas',
  overdue: 'Vencidas',
}
