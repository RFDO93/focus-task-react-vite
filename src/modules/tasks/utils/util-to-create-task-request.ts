import type { CreateTaskRequest, TaskFormValues } from '@modules/tasks/types'
import { toUpdateTaskRequest } from './util-to-update-task-request'

/** Cuerpo de `POST /tasks` a partir del formulario (el servidor asigna los ids de subtareas). */
export function toCreateTaskRequest(values: TaskFormValues): CreateTaskRequest {
  const { subtasks, ...rest } = toUpdateTaskRequest(values)
  return { ...rest, subtasks: subtasks.map(({ title, completed, note }) => ({ title, completed, note })) }
}
