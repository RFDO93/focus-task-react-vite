import type { TaskListFilters } from '@modules/tasks/types'

export const DEFAULT_TASK_LIST_FILTERS: TaskListFilters = {
  status: 'all',
  category: null,
  priority: null,
  q: '',
  sort: 'date-asc',
  archived: false,
}
