import { apiClient } from '@core/lib'
import type { Task } from '@modules/tasks/types'

/** GET /tasks/:id */
export function getTask(id: string): Promise<Task> {
  return apiClient.get<Task>(`/tasks/${encodeURIComponent(id)}`)
}
