import type { Task, UpdateTaskRequest } from '@modules/tasks/types'

/**
 * Aplica un `PATCH /tasks/:id`. Lo usa la actualización optimista del cliente,
 * con las mismas reglas de `completedAt` y `updatedAt` que el servidor.
 */
export function applyTaskChanges(task: Task, changes: UpdateTaskRequest, now: string): Task {
  const next: Task = { ...task, ...changes, updatedAt: now }
  if (changes.title !== undefined) next.title = changes.title.trim()
  if (changes.completed !== undefined && changes.completed !== task.completed) {
    next.completedAt = changes.completed ? now : null
  }
  return next
}
