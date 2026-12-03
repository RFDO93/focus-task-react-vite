import type { CreateTaskRequest, Task } from '@modules/tasks/types'

interface BuildTaskMeta {
  id: string
  now: string
  createId: () => string
}

/** Crea una `Task` completa a partir del body de `POST /tasks`. */
export function buildTask(input: CreateTaskRequest, { id, now, createId }: BuildTaskMeta): Task {
  return {
    id,
    title: input.title.trim(),
    description: input.description?.trim() ?? '',
    categories: [...new Set(input.categories ?? [])],
    priority: input.priority,
    dueDate: input.dueDate ?? null,
    dueTime: input.dueTime ?? null,
    completed: false,
    completedAt: null,
    subtasks: (input.subtasks ?? []).map((subtask) => ({
      id: createId(),
      title: subtask.title.trim(),
      completed: subtask.completed ?? false,
      note: subtask.note?.trim() ?? '',
      observations: [],
    })),
    observations: [],
    reminder: input.reminder ?? null,
    repeat: input.repeat ?? 'none',
    archived: false,
    createdAt: now,
    updatedAt: now,
  }
}
