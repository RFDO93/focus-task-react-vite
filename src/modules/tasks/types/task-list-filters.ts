import type { Category, Priority } from './task'
import type { TaskSort, TaskStatusFilter } from './task-filters'

/** Filtros de la Lista, guardados en la URL. */
export interface TaskListFilters {
  status: TaskStatusFilter
  category: Category | null
  priority: Priority | null
  q: string
  sort: TaskSort
  /** Muestra solo las archivadas. */
  archived: boolean
}
