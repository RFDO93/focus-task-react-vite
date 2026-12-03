import type { CategoryFilter } from '@modules/categories/types'
import type { Priority } from './task'
import type { TaskSort, TaskStatusFilter } from './task-filters'

/** Filtros de la Lista, guardados en la URL. */
export interface TaskListFilters {
  status: TaskStatusFilter
  /** Id de categoría, `'none'` = sin categoría, null = todas. */
  category: CategoryFilter | null
  priority: Priority | null
  q: string
  sort: TaskSort
  /** Muestra solo las archivadas. */
  archived: boolean
}
