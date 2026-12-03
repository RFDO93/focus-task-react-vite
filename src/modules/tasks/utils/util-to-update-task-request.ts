import type { TaskFormValues, UpdateTaskRequest } from '@modules/tasks/types'

/** Cuerpo de `PATCH /tasks/:id` a partir del formulario (subtareas vacías descartadas). */
export function toUpdateTaskRequest(values: TaskFormValues): Required<Omit<UpdateTaskRequest, 'completed' | 'archived' | 'observations'>> {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    categories: values.categories,
    priority: values.priority,
    dueDate: values.dueDate || null,
    dueTime: values.dueDate && values.dueTime ? values.dueTime : null,
    subtasks: values.subtasks
      .map((subtask) => ({
        ...subtask,
        title: subtask.title.trim(),
        note: subtask.note.trim(),
        observations: subtask.observations ?? [],
      }))
      .filter((subtask) => subtask.title),
    reminder: values.reminderEnabled ? values.reminder : null,
    repeat: values.repeat,
  }
}
