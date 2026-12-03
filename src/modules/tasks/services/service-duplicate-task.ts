import { apiClient } from '@core/lib'
import { normalizeTask } from '@modules/tasks/utils'
import type { Task } from '@modules/tasks/types'

/** POST /tasks/:id/duplicate */
export function duplicateTask(id: string): Promise<Task> {
  return apiClient.post<Task>(`/tasks/${encodeURIComponent(id)}/duplicate`).then(normalizeTask)
}
