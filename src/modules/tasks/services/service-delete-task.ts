import { apiClient } from '@core/lib'

/** DELETE /tasks/:id */
export function deleteTask(id: string): Promise<void> {
  return apiClient.delete(`/tasks/${encodeURIComponent(id)}`)
}
