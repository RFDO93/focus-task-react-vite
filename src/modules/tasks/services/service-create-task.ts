import { apiClient } from '@core/lib'
import type { CreateTaskRequest, Task } from '@modules/tasks/types'

/** POST /tasks */
export function createTask(input: CreateTaskRequest): Promise<Task> {
  return apiClient.post<Task>('/tasks', input)
}
