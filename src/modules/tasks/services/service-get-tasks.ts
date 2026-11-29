import { apiClient } from '@core/lib'
import type { GetTasksParams, Task } from '@modules/tasks/types'

/** GET /tasks */
export function getTasks(params: GetTasksParams = {}): Promise<Task[]> {
  return apiClient.get<Task[]>('/tasks', {
    status: params.status,
    category: params.category,
    priority: params.priority,
    q: params.q || undefined,
    sort: params.sort,
    includeArchived: params.includeArchived ? 'true' : undefined,
  })
}
