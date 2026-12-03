import type { Task } from './task'

/** PATCH /tasks/:id — body. `completedAt` y `updatedAt` los calcula el servidor. */
export type UpdateTaskRequest = Partial<
  Pick<
    Task,
    | 'title'
    | 'description'
    | 'categories'
    | 'priority'
    | 'dueDate'
    | 'dueTime'
    | 'completed'
    | 'subtasks'
    | 'observations'
    | 'reminder'
    | 'repeat'
    | 'archived'
  >
>
