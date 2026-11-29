import type { TaskSort } from '@modules/tasks/types'

export const MAP_TASK_SORT_LABEL: Record<TaskSort, string> = {
  'date-asc': 'Fecha (más cercana)',
  'priority-desc': 'Prioridad (mayor a menor)',
  'alpha-asc': 'Alfabético (A-Z)',
  'created-desc': 'Fecha de creación',
}
