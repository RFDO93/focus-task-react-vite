import type { TaskFilters } from './task-filters'

/** GET /tasks — query string. */
export interface GetTasksParams extends TaskFilters {
  includeArchived?: boolean
}
