import { apiClient } from '@core/lib'
import type { Task, UpdateTaskRequest } from '@modules/tasks/types'

/** PATCH /tasks/:id */
export function updateTask(id: string, changes: UpdateTaskRequest): Promise<Task> {
  return apiClient.patch<Task>(`/tasks/${encodeURIComponent(id)}`, changes)
}
