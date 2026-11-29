import { DEFAULT_TASK_LIST_FILTERS } from '@modules/tasks/constants'
import type { TaskListFilters } from '@modules/tasks/types'

/** Hay algún filtro que reduce la lista (el orden no cuenta). */
export function hasActiveTaskFilters(filters: TaskListFilters): boolean {
  return (
    filters.status !== DEFAULT_TASK_LIST_FILTERS.status ||
    filters.category !== null ||
    filters.priority !== null ||
    filters.q.trim() !== '' ||
    filters.archived
  )
}
