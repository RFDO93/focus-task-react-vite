import type { CategoryFilter } from '@modules/categories/types'
import type { Priority } from './task'

/** Estado calculado de una tarea respecto a hoy. `someday` = sin fecha. */
export type TaskStatus = 'completed' | 'overdue' | 'today' | 'upcoming' | 'someday'

/** Pills de la vista Lista. `upcoming` incluye las tareas sin fecha. */
export type TaskStatusFilter = 'all' | 'today' | 'upcoming' | 'completed' | 'overdue'

export type TaskSort = 'date-asc' | 'priority-desc' | 'alpha-asc' | 'created-desc'

export interface TaskFilters {
  status?: TaskStatusFilter
  /** Id de categoría, o `'none'` = sin categoría. */
  category?: CategoryFilter
  priority?: Priority
  /** Búsqueda por texto en título y descripción. */
  q?: string
  sort?: TaskSort
}
