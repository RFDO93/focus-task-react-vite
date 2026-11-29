import type { TaskFormValues, UpdateTaskRequest } from '@modules/tasks/types'

/** Cuerpo de `PATCH /tasks/:id` a partir del formulario (subtareas vacías descartadas). */
export function toUpdateTaskRequest(values: TaskFormValues): Required<Omit<UpdateTaskRequest, 'completed' | 'archived'>> {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    category: values.category,
    priority: values.priority,
    dueDate: values.dueDate || null,
    dueTime: values.dueDate && values.dueTime ? values.dueTime : null,
    subtasks: values.subtasks
      .map((subtask) => ({ ...subtask, title: subtask.title.trim() }))
      .filter((subtask) => subtask.title),
    reminder: values.reminderEnabled ? values.reminder : null,
    repeat: values.repeat,
  }
}
