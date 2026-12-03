import type { Task, TaskFormValues } from '@modules/tasks/types'
import { toUpdateTaskRequest } from './util-to-update-task-request'

/** Tarea "como quedará" para la vista previa del formulario. */
export function buildPreviewTask(values: TaskFormValues, base: Task | null, nowIso: string): Task {
  const changes = toUpdateTaskRequest(values)
  return {
    id: base?.id ?? 'nueva',
    completed: base?.completed ?? false,
    completedAt: base?.completedAt ?? null,
    archived: base?.archived ?? false,
    observations: base?.observations ?? [],
    createdAt: base?.createdAt ?? nowIso,
    updatedAt: nowIso,
    ...changes,
    title: changes.title || 'Sin título',
  }
}
