import { DEFAULT_TASK_LIST_FILTERS } from '@modules/tasks/constants'
import type { TaskListFilters } from '@modules/tasks/types'

/** Filtros → query string, omitiendo los valores por defecto para que la URL quede limpia. */
export function toTaskListSearchParams(filters: TaskListFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.status !== DEFAULT_TASK_LIST_FILTERS.status) params.set('estado', filters.status)
  if (filters.category) params.set('categoria', filters.category)
  if (filters.priority) params.set('prioridad', filters.priority)
  if (filters.q) params.set('q', filters.q)
  if (filters.sort !== DEFAULT_TASK_LIST_FILTERS.sort) params.set('orden', filters.sort)
  if (filters.archived) params.set('archivadas', '1')
  return params
}
