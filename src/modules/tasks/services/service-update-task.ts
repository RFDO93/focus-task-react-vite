import { apiClient } from '@core/lib'
import { normalizeTask } from '@modules/tasks/utils'
import type { Task, UpdateTaskRequest } from '@modules/tasks/types'

/** PATCH /tasks/:id */
export function updateTask(id: string, changes: UpdateTaskRequest): Promise<Task> {
  return apiClient.patch<Task>(`/tasks/${encodeURIComponent(id)}`, changes).then(normalizeTask)
}
